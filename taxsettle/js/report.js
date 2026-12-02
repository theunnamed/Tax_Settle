/* Checklist lamang ang nilalaman ng PDF — hindi ang mga sagot. */
(function () {
  var sess = Auth.require(); if (!sess) return;
  var T = TS, p = new URLSearchParams(location.search);
  var rec = Store.get(sess.email, p.get('id'));
  var sheet = document.getElementById('sheet');
  var esc = function (t) { return String(t == null || t === '' ? '—' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  if (!rec) { sheet.innerHTML = '<h1>Hindi nahanap ang pagsusuri</h1><p><a href="assessment.html">Bumalik sa pagsusuri</a></p>'; return; }
  document.getElementById('backLink').href = 'assessment.html?id=' + rec.id;

  var S = rec.state, bp = S.businessProfile, det = T.evaluateLegalGrounds(S), items = T.generatePersonalizedChecklist(S, det);
  var SEC = { general: 'Pangkalahatang Kinakailangan', entity: 'Ayon sa Uri ng Nagbabayad', legal_ground: 'Ayon sa Legal na Batayan', financial: 'Pinansiyal na Dokumento', industry: 'Ayon sa Industriya', tax_type: 'Ayon sa Uri ng Buwis' };
  var groups = {}; items.forEach(function (it) { (groups[it.section] = groups[it.section] || []).push(it); });
  var date = new Date().toLocaleDateString('fil-PH', { year: 'numeric', month: 'long', day: 'numeric' });

  var h = '<div class="top"><div class="logo">TAXSETTLE</div><div class="ref">Ref. No. <b>' + esc(rec.referenceNumber) + '</b><br>' + date + '</div></div>' +
    '<h1>Checklist ng mga Kinakailangang Dokumento</h1><div class="sub">BIR Compromise Settlement · Section 204(A) NIRC at RR No. 30-2002</div>' +
    '<div class="info"><div><span>Aplikante</span>' + esc(bp.applicantName) + '</div><div><span>Negosyo</span>' + esc(bp.registeredBusinessName) + '</div><div><span>TIN</span>' + esc(bp.tin) + '</div><div><span>Napiling Batayan</span>' + esc(det.selectedGroundLabel) + '</div></div>';
  Object.keys(groups).forEach(function (k) {
    h += '<h2>' + (SEC[k] || k) + '</h2>' + groups[k].map(function (it) {
      var main = it.level === 'Pangunahing kinakailangan';
      return '<div class="ck-item"><span class="box"></span><div><b>' + esc(it.title) + '</b><span class="lvl' + (main ? '' : ' opt') + '">' + esc(it.level) + '</span>' +
        '<small>' + esc(it.descriptionFil) + '</small><small>Saan kukunin: ' + esc(it.whereToObtainFil) + ' · Batayan: ' + esc(it.legalBasis) + '</small></div></div>';
    }).join('');
  });
  h += '<p class="disc">Pang-edukasyon at paunang gabay lamang ito at hindi opisyal na desisyon o payong legal. Kumpirmahin ang pinal na listahan sa BIR RDO bago magsumite. Checklist version: ' + esc(T.CHECKLIST_VERSION) + '.</p>';
  sheet.innerHTML = h;
  document.title = 'TaxSettle-Checklist-' + rec.referenceNumber;
  document.getElementById('printBtn').onclick = function () { window.print(); };
  if (p.get('print') === '1') setTimeout(function () { window.print(); }, 500);
})();
