(function () {
  var $ = function (id) { return document.getElementById(id); };
  var params = new URLSearchParams(location.search);
  var next = params.get('next') || 'assessment.html';
  if (!/^[\w\-]+\.html(\?[\w=&\-]*)?$/.test(next)) next = 'assessment.html'; // iwas open-redirect
  if (Auth.current()) { location.replace(next); return; }

  var loginForm = $('loginForm'), regForm = $('registerForm');

  function setTab(mode) {
    var isLogin = mode === 'login';
    loginForm.classList.toggle('hidden', !isLogin);
    regForm.classList.toggle('hidden', isLogin);
    $('tabLogin').setAttribute('aria-selected', isLogin);
    $('tabRegister').setAttribute('aria-selected', !isLogin);
    $('formTitle').textContent = isLogin ? 'Mag-login upang simulan ang iyong pagsusuri' : 'Gumawa ng account — libre at mabilis';
    clearAll();
  }
  function clearAll() {
    $('formAlert').classList.add('hidden');
    document.querySelectorAll('.err').forEach(function (e) { e.textContent = ''; });
    document.querySelectorAll('.invalid').forEach(function (e) { e.classList.remove('invalid'); });
  }
  function showErrors(errors, map) {
    Object.keys(errors).forEach(function (k) {
      if (k === 'form') { var a = $('formAlert'); a.textContent = errors.form; a.classList.remove('hidden'); return; }
      var m = map[k]; if (!m) return;
      $(m.err).textContent = errors[k];
      if (m.input) $(m.input).classList.add('invalid');
    });
    var first = document.querySelector('.invalid'); if (first) first.focus();
  }
  $('tabLogin').onclick = function () { setTab('login'); };
  $('tabRegister').onclick = function () { setTab('register'); };
  if (params.get('mode') === 'register') setTab('register');

  document.querySelectorAll('[data-toggle]').forEach(function (b) {
    b.onclick = function () {
      var i = $(b.dataset.toggle); var show = i.type === 'password';
      i.type = show ? 'text' : 'password'; b.textContent = show ? 'Itago' : 'Ipakita';
    };
  });

  // live validation (kapag umalis sa field)
  $('lEmail').addEventListener('blur', function () {
    var m = Auth.validateEmail(this.value); $('lEmailErr').textContent = m; this.classList.toggle('invalid', !!m);
  });
  $('rEmail').addEventListener('blur', function () {
    var m = Auth.validateEmail(this.value); $('rEmailErr').textContent = m; this.classList.toggle('invalid', !!m);
  });
  $('rPass').addEventListener('blur', function () {
    var m = Auth.validatePassword(this.value); $('rPassErr').textContent = m; this.classList.toggle('invalid', !!m);
  });

  loginForm.addEventListener('submit', function (e) {
    e.preventDefault(); clearAll();
    var btn = $('loginBtn'); btn.disabled = true;
    Auth.login($('lEmail').value, $('lPass').value).then(function (r) {
      btn.disabled = false;
      if (r.ok) { location.href = next; return; }
      showErrors(r.errors, { email: { err: 'lEmailErr', input: 'lEmail' }, password: { err: 'lPassErr', input: 'lPass' } });
    });
  });

  regForm.addEventListener('submit', function (e) {
    e.preventDefault(); clearAll();
    if (!$('rPrivacy').checked) {
      $('rPrivacyErr').textContent = 'Kailangang sumang-ayon sa Paunawa sa Data Privacy.'; $('rPrivacy').focus(); return;
    }
    var btn = $('registerBtn'); btn.disabled = true;
    Auth.register($('rName').value, $('rEmail').value, $('rPass').value, $('rConfirm').value).then(function (r) {
      btn.disabled = false;
      if (r.ok) { location.href = next; return; }
      showErrors(r.errors, {
        name: { err: 'rNameErr', input: 'rName' }, email: { err: 'rEmailErr', input: 'rEmail' },
        password: { err: 'rPassErr', input: 'rPass' }, confirm: { err: 'rConfirmErr', input: 'rConfirm' }
      });
    });
  });
})();
