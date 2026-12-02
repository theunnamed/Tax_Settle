/* TaxSettle — Authentication (localStorage). Walang server kaya ang mga account ay nasa browser na ito lamang. */
(function () {
  var USERS_KEY = 'taxsettle_users_v1';
  var SESSION_KEY = 'taxsettle_session_v1';
  var LOCK_KEY = 'taxsettle_lock_v1';
  var MAX_TRIES = 5, LOCK_MS = 60000;

  function load(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function save(k, v) { localStorage.setItem(k, JSON.stringify(v)); }

  function randomSalt() {
    var a = new Uint8Array(16);
    (window.crypto || window.msCrypto).getRandomValues(a);
    return Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
  }
  function fallbackHash(str) {
    var h = 5381; for (var i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
    return 'f' + (h >>> 0).toString(16);
  }
  function hash(password, salt) {
    var text = salt + ':' + password;
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buf) {
        return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
      });
    }
    return Promise.resolve(fallbackHash(text));
  }

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var Auth = {
    validateEmail: function (v) {
      v = (v || '').trim();
      if (!v) return 'Ilagay ang iyong email address.';
      if (!EMAIL_RE.test(v)) return 'Hindi wasto ang format ng email (hal. pangalan@email.com).';
      return '';
    },
    validatePassword: function (v) {
      if (!v) return 'Ilagay ang iyong password.';
      if (v.length < 8) return 'Dapat hindi bababa sa 8 karakter ang password.';
      if (!/[A-Za-z]/.test(v) || !/[0-9]/.test(v)) return 'Dapat may titik at numero ang password.';
      return '';
    },
    lockRemaining: function () {
      var l = load(LOCK_KEY, { tries: 0, until: 0 });
      return Math.max(0, Math.ceil((l.until - Date.now()) / 1000));
    },
    register: function (name, email, password, confirm) {
      var errors = {};
      name = (name || '').trim();
      email = (email || '').trim().toLowerCase();
      if (name.length < 2) errors.name = 'Ilagay ang buong pangalan (hindi bababa sa 2 titik).';
      var e1 = Auth.validateEmail(email); if (e1) errors.email = e1;
      var e2 = Auth.validatePassword(password); if (e2) errors.password = e2;
      if (!errors.password && password !== confirm) errors.confirm = 'Hindi magkapareho ang password at kumpirmasyon.';
      var users = load(USERS_KEY, {});
      if (!errors.email && users[email]) errors.email = 'May account na gamit ang email na ito. Mag-login na lamang.';
      if (Object.keys(errors).length) return Promise.resolve({ ok: false, errors: errors });
      var salt = randomSalt();
      return hash(password, salt).then(function (h) {
        users[email] = { name: name, email: email, salt: salt, hash: h, createdAt: new Date().toISOString() };
        save(USERS_KEY, users);
        Auth.setSession(users[email]);
        return { ok: true };
      });
    },
    login: function (email, password) {
      var errors = {};
      email = (email || '').trim().toLowerCase();
      var wait = Auth.lockRemaining();
      if (wait > 0) return Promise.resolve({ ok: false, errors: { form: 'Masyadong maraming maling subok. Subukan muli sa loob ng ' + wait + ' segundo.' } });
      var e1 = Auth.validateEmail(email); if (e1) errors.email = e1;
      if (!password) errors.password = 'Ilagay ang iyong password.';
      if (Object.keys(errors).length) return Promise.resolve({ ok: false, errors: errors });
      var users = load(USERS_KEY, {});
      var u = users[email];
      var lock = load(LOCK_KEY, { tries: 0, until: 0 });
      function fail() {
        lock.tries = (lock.tries || 0) + 1;
        if (lock.tries >= MAX_TRIES) { lock = { tries: 0, until: Date.now() + LOCK_MS }; }
        save(LOCK_KEY, lock);
        var left = MAX_TRIES - lock.tries;
        var msg = 'Mali ang email o password.';
        if (lock.until > Date.now()) msg = 'Masyadong maraming maling subok. Naka-lock ang login nang 60 segundo.';
        else if (left <= 2) msg += ' May ' + left + ' subok pa bago pansamantalang ma-lock.';
        return { ok: false, errors: { form: msg } };
      }
      if (!u) return Promise.resolve(fail());
      return hash(password, u.salt).then(function (h) {
        if (h !== u.hash) return fail();
        save(LOCK_KEY, { tries: 0, until: 0 });
        Auth.setSession(u);
        return { ok: true };
      });
    },
    setSession: function (u) {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({ email: u.email, name: u.name, at: Date.now() }));
    },
    current: function () { try { return JSON.parse(sessionStorage.getItem(SESSION_KEY)); } catch (e) { return null; } },
    /* Ilagay sa itaas ng bawat protektadong pahina */
    require: function () {
      var s = Auth.current();
      if (!s) {
        var back = location.pathname.split('/').pop() + location.search;
        location.replace('login.html?next=' + encodeURIComponent(back));
        return null;
      }
      return s;
    },
    logout: function () { sessionStorage.removeItem(SESSION_KEY); location.href = 'login.html'; }
  };
  window.Auth = Auth;
})();
