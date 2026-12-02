/* TaxSettle — Imbakan ng mga pagsusuri bawat user (localStorage). */
(function () {
  function key(email) { return 'taxsettle_assessments_v1:' + email; }
  function all(email) { try { return JSON.parse(localStorage.getItem(key(email))) || []; } catch (e) { return []; } }
  function write(email, list) { localStorage.setItem(key(email), JSON.stringify(list)); }
  window.Store = {
    list: function (email) { return all(email).sort(function (a, b) { return b.updatedAt.localeCompare(a.updatedAt); }); },
    get: function (email, id) { return all(email).filter(function (r) { return r.id === id; })[0] || null; },
    put: function (email, rec) {
      var list = all(email), i = list.findIndex(function (r) { return r.id === rec.id; });
      rec.updatedAt = new Date().toISOString();
      if (i >= 0) list[i] = rec; else { rec.createdAt = rec.updatedAt; list.push(rec); }
      write(email, list);
    },
    remove: function (email, id) { write(email, all(email).filter(function (r) { return r.id !== id; })); },
    newRef: function () { return 'TS-' + new Date().getFullYear() + '-' + Math.random().toString(36).slice(2, 7).toUpperCase(); }
  };
})();
