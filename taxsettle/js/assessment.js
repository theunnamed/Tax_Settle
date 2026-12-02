(function () {
  var sess = Auth.require(); if (!sess) return;
  document.getElementById('userChip').textContent = sess.name;
  document.getElementById('logoutBtn').onclick = Auth.logout;

  var T = TS, params = new URLSearchParams(location.search);
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var peso = function (n) { return 'PHP ' + (Number(n) || 0).toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };

  var STEPS = ['Paunang Pagsusuri', 'Negosyo', 'Legal na Batayan', 'Compromise', 'Checklist', 'I-download'];

  function newTax() {
    return { id: 'tax_' + Date.now() + Math.random().toString(36).slice(2, 5), taxType: '', otherTaxSpecify: '', periodKind: '', periodStart: '', periodEnd: '', assessmentYear: '', assessmentNumber: '', isIncrementsOnly: false, basicAssessedTax: 0, surchargesAndInterest: 0, withholdingExceptionClaimed: false, withholdingLegalBasis: '', customRatePercent: null };
  }
  function initial() {
    return {
      privacyConsentAccepted: false, privacyConsentTimestamp: '', screeningCircumstances: [],
      exclusionFollowUp: { involvesWithholdingTax: '', involvesFraud: '', criminalFiledInCourt: '', otherExcludedCase: '', withholdingLegalBasisNote: '' },
      businessProfile: { applicantName: sess.name || '', contactNumber: '', email: sess.email || '', businessSector: '', otherSectorSpecify: '', taxpayerType: '', businessOrganization: '', operationStatus: '', dateOperationsCeased: '', inactivityDurationYears: '', registeredBusinessName: '', tradeName: '', tin: '', registeredAddress: '', rdoNumber: '059', dateOfRegistration: '', dateOperationsCommenced: '', numberOfBranches: '', registrationStatus: '' },
      taxRecords: [newTax()], selectedSituations: [], otherSituationText: '',
      doubtfulValidity: { receivedFanOrFdda: '', dateReceived: '', protestFiledOnTime: '', assessmentStatus: '', hasMathErrors: '', wronglyIncludedTransactions: '', omittedDeductionsOrPayments: '', reliedOnIncompleteRecords: '', hasDocumentaryEvidence: '', identifiedLegalOrFactualBasis: '', basisCategory: '', availableEvidence: [] },
      financialIncapacity: { approximateMonthlyIncomeRange: '', otherIncomeSources: '', cannotPayWithoutAffectingEssentials: '', incurredLosses: '', consecutiveLossYears: '', lossCause: '', salesDeclined: '', unableToMeetOperatingExpenses: '', capitalImpaired: '', capitalImpairmentPercent: '', isOperational: '', netWorth: { rawTotalAssets: 0, appraisalIncreaseFixedAssets: 0, prepaidExpensesAndDeferredCharges: 0, preOperatingExpenses: 0, rawTotalLiabilities: 0, deferredCredits: 0, payablesToStockholdersOrOwners: 0, hasAuditedFinancialStatements: '' }, specialCategory: 'none', hasTccOnHandOrTransit: '', hasPendingRefundOrTaxCredit: '', hasEquityIncreaseProspect: '', willingBankSecrecyWaiver: '' },
      chosenDualGround: '', checklistConfirmed: false
    };
  }

  // ---- load / create record
  var rec;
  var id = params.get('id');
  var latest = Store.list(sess.email)[0];
  if (id && Store.get(sess.email, id)) { rec = Store.get(sess.email, id); }
  else if (!params.get('new') && latest) { rec = latest; }
  else { rec = { id: 'assess_' + Date.now(), referenceNumber: Store.newRef(), status: 'in_progress', currentStep: 1, downloadCount: 0, state: initial() }; }
  var S = rec.state, step = rec.currentStep || 1, det;
  $('refBadge').textContent = rec.referenceNumber;

  // ---- helpers para sa path binding
  function getP(path) { return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, S); }
  function setP(path, v) { var ks = path.split('.'), o = S; for (var i = 0; i < ks.length - 1; i++) o = o[ks[i]]; o[ks[ks.length - 1]] = v; }

  function radios(path, opts, cols) {
    var cur = getP(path);
    return '<div class="inline-opts">' + opts.map(function (o) {
      return '<label class="choice"><input type="radio" name="' + path + '" data-radio="' + path + '" value="' + o[0] + '"' + (cur === o[0] ? ' checked' : '') + '><span>' + esc(o[1]) + '</span></label>';
    }).join('') + '</div>';
  }
  function Q(path, text, opts) { return '<div class="q"><div class="qt">' + text + '</div>' + radios(path, opts) + '</div>'; }
  var YN = [['oo', 'Oo'], ['hindi', 'Hindi']];
  function txt(path, label, o) {
    o = o || {}; var v = getP(path);
    return '<div class="field"><label class="' + (o.req ? 'req' : '') + '">' + label + '</label><input type="' + (o.type || 'text') + '" data-bind="' + path + '"' + (o.num ? ' data-num="1" min="0" step="0.01"' : '') + ' value="' + esc(v == null ? '' : v) + '"' + (o.ph ? ' placeholder="' + o.ph + '"' : '') + '></div>';
  }
  function area(path, label, req) { return '<div class="field"><label class="' + (req ? 'req' : '') + '">' + label + '</label><textarea data-bind="' + path + '">' + esc(getP(path) || '') + '</textarea></div>'; }
  function sel(path, label, list, req, rawIdx) {
    var cur = getP(path);
    return '<div class="field"><label class="' + (req ? 'req' : '') + '">' + label + '</label><select data-select="' + path + '"><option value="">— Pumili —</option>' +
      list.map(function (x) { var v = typeof x === 'string' ? x : x[0], l = typeof x === 'string' ? x : x[1]; return '<option value="' + esc(v) + '"' + (cur === v ? ' selected' : '') + '>' + esc(l) + '</option>'; }).join('') + '</select></div>';
  }
  function checkList(arrPath, items) {
    var arr = getP(arrPath);
    return items.map(function (it) {
      return '<label class="choice"><input type="checkbox" data-arr="' + arrPath + '" value="' + it.id + '"' + (arr.indexOf(it.id) >= 0 ? ' checked' : '') + '><span>' + esc(it.label) + '</span></label>';
    }).join('');
  }

  // ---- STEP RENDERERS
  function step1() {
    var h = '<h2>Paunang Pagsusuri</h2><p class="lead">Alamin muna kung maaaring masuri ang iyong kaso.</p>';
    h += '<label class="choice" style="margin-top:14px"><input type="checkbox" data-bool="privacyConsentAccepted"' + (S.privacyConsentAccepted ? ' checked' : '') + '><span><b>Data Privacy (RA No. 10173)*</b> — Sumasang-ayon akong gamitin ang aking mga sagot para sa paunang pagsusuri. Nakaimbak lamang ito sa browser na ito.</span></label>';
    h += '<div class="q"><div class="qt">Alin sa mga ito ang naaangkop sa iyo? * (pumili ng isa o higit pa)</div>' + checkList('screeningCircumstances', T.SCREENING_CIRCUMSTANCES) + '</div>';
    h += '<div class="alert warn"><b>Mga kasong hindi saklaw / may limitasyon:</b><ul style="margin:6px 0 0 18px">' + T.EXCLUSION_WARNINGS.map(function (w) { return '<li><b>' + esc(w.title) + '</b> — ' + esc(w.detail) + '</li>'; }).join('') + '</ul></div>';
    h += Q('exclusionFollowUp.involvesWithholdingTax', '1. May kinalaman ba ang kaso sa Withholding Tax? *', [['hindi', 'Hindi'], ['oo_walang_duda', 'Oo, walang duda sa obligasyon'], ['oo_may_duda_sa_obligasyon', 'Oo, may duda sa mismong obligasyong mag-withhold']]);
    if (S.exclusionFollowUp.involvesWithholdingTax === 'oo_may_duda_sa_obligasyon') h += area('exclusionFollowUp.withholdingLegalBasisNote', 'Ipaliwanag ang legal na batayan ng duda *', true);
    h += Q('exclusionFollowUp.involvesFraud', '2. May pormal bang natuklasang pandaraya (fraud) sa assessment? *', [['hindi', 'Hindi'], ['oo_may_finding', 'Oo, may finding'], ['hindi_tiyak', 'Hindi tiyak']]);
    h += Q('exclusionFollowUp.criminalFiledInCourt', '3. May kasong kriminal bang naisampa na sa hukuman? *', [['hindi', 'Hindi'], ['oo', 'Oo']]);
    h += Q('exclusionFollowUp.otherExcludedCase', '4. May iba pa bang ipinagbabawal na kondisyon (hal. pinal na hatol ng hukuman)? *', [['hindi', 'Hindi'], ['oo', 'Oo']]);
    return h;
  }

  function taxRecordHtml(r, i) {
    var p = 'taxRecords.' + i + '.';
    var h = '<div class="rec"><div style="display:flex;justify-content:space-between;align-items:center"><b>Assessment #' + (i + 1) + '</b>' + (S.taxRecords.length > 1 ? '<button class="btn outline small" type="button" data-rmtax="' + i + '">Alisin</button>' : '') + '</div>';
    h += sel(p + 'taxType', 'Uri ng Buwis', T.COVERED_TAX_TYPES.map(function (t) { return t.value; }), true);
    if (r.taxType === 'Iba pang Internal Revenue Tax na Saklaw ng Regulasyon') h += txt(p + 'otherTaxSpecify', 'Tukuyin ang buwis', { req: 1 });
    if (r.taxType === 'Withholding Tax (May Espesyal na Restriksyon)') {
      h += '<label class="choice"><input type="checkbox" data-bool="' + p + 'withholdingExceptionClaimed"' + (r.withholdingExceptionClaimed ? ' checked' : '') + '><span>May legal na batayan na nagdududa sa obligasyong mag-withhold</span></label>';
      if (r.withholdingExceptionClaimed) h += area(p + 'withholdingLegalBasis', 'Legal na batayan *', true);
    }
    h += '<div class="grid2">' + sel(p + 'periodKind', 'Uri ng Panahon', ['Taon', 'Quarter', 'Buwan', 'Iba pa'], true) + txt(p + 'assessmentYear', 'Taon ng Assessment', { req: 1, ph: '2022' }) + '</div>';
    h += '<div class="grid2">' + txt(p + 'periodStart', 'Simula ng Panahon', { type: 'date', req: 1 }) + txt(p + 'periodEnd', 'Katapusan ng Panahon', { type: 'date', req: 1 }) + '</div>';
    h += txt(p + 'assessmentNumber', 'Bilang ng Assessment (FAN/FDDA/LN)', { req: 1 });
    return h + '</div>';
  }
  function step2() {
    var bp = S.businessProfile, h = '<h2>Impormasyon ng Negosyo at Assessment</h2>';
    h += '<div class="grid2">' + txt('businessProfile.applicantName', 'Buong Pangalan ng Aplikante', { req: 1 }) + txt('businessProfile.contactNumber', 'Contact Number') + '</div>';
    h += '<div class="grid2">' + txt('businessProfile.registeredBusinessName', 'Registered Business Name', { req: 1 }) + txt('businessProfile.tradeName', 'Trade Name') + '</div>';
    h += '<div class="grid2">' + txt('businessProfile.tin', 'TIN', { req: 1, ph: '000-000-000-000' }) + txt('businessProfile.rdoNumber', 'RDO Number', { req: 1 }) + '</div>';
    h += txt('businessProfile.registeredAddress', 'Rehistradong Address', { req: 1 });
    h += '<div class="grid2">' + sel('businessProfile.businessSector', 'Sektor ng Negosyo', T.BUSINESS_SECTORS, true) + sel('businessProfile.taxpayerType', 'Uri ng Nagbabayad ng Buwis', T.TAXPAYER_TYPES, true) + '</div>';
    if (bp.businessSector === 'Iba pang Industriya') h += txt('businessProfile.otherSectorSpecify', 'Tukuyin ang industriya', { req: 1 });
    h += '<div class="grid2">' + sel('businessProfile.businessOrganization', 'Organisasyon ng Negosyo', T.BUSINESS_ORGANIZATIONS, true) + sel('businessProfile.operationStatus', 'Estado ng Operasyon', T.OPERATION_STATUSES, true) + '</div>';
    if (bp.operationStatus && bp.operationStatus !== 'Aktibong Nagnenegosyo') h += '<div class="grid2">' + txt('businessProfile.dateOperationsCeased', 'Petsa ng pagtigil ng operasyon', { type: 'date', req: 1 }) + sel('businessProfile.inactivityDurationYears', 'Tagal ng hindi pag-o-operate', [['less_than_3_years', 'Wala pang tatlong (3) taon (20% rate rule)'], ['3_years_or_more', 'Tatlong (3) taon o higit pa']], true) + '</div>';
    h += '<h3 style="margin-top:22px">Mga Assessment Record</h3>' + S.taxRecords.map(taxRecordHtml).join('');
    h += '<p style="margin-top:12px"><button class="btn outline small" type="button" id="addTax">+ Magdagdag ng Assessment</button></p>';
    return h;
  }

  var DV_SIT = [['dv_wrong_computation', 'Hindi tama ang pagkalkula ng buwis na ipinataw sa akin.'], ['dv_excluded_transactions', 'May transaksiyong naisama sa assessment na hindi dapat isama.'], ['dv_omitted_payments', 'May binayarang buwis na hindi naisama sa pagkukuwenta.'], ['dv_disallowed_deductions', 'May gastos o kaltas na hindi wastong kinilala.'], ['dv_record_mismatch', 'May hindi pagkakatugma sa mga talaan at dokumentong ginamit sa assessment.'], ['dv_contrary_law', 'May legal na probisyon na maaaring sumalungat sa batayan ng assessment.'], ['dv_misclassified_taxable', 'May transaksiyong hindi wastong inuri bilang taxable.'], ['dv_supporting_docs_error', 'May dokumentong nagpapatunay na may pagkakamali sa assessment.'], ['dv_other_reasonable', 'May iba pang makatwirang dahilan upang kuwestiyunin ang assessment.']].map(function (x) { return { id: x[0], label: x[1] }; });
  var FI_SIT = [['fi_business_losses', 'Nalulugi ang aking negosyo.'], ['fi_liabilities_exceed_assets', 'Mas malaki ang pananagutan ko kaysa ari-arian.'], ['fi_no_income', 'Wala akong kasalukuyang pinagkakakitaan.'], ['fi_ceased_operations', 'Tumigil na ang aking negosyo sa operasyon.'], ['fi_dissolved_corp', 'Pormal nang nabuwag ang aking korporasyon.'], ['fi_sharp_income_drop', 'Malaki ang ibinaba ng aking kita.'], ['fi_capital_impaired', 'Malaki ang nabawas sa puhunan ng negosyo.'], ['fi_heavy_debt', 'May malaking pagkakautang ang negosyo.'], ['fi_declared_insolvent', 'Idineklara akong insolvent o bankrupt.'], ['fi_insufficient_resources', 'Hindi sapat ang kita at ari-arian ko upang bayaran nang buo ang buwis.'], ['other_situation', 'Iba pa']].map(function (x) { return { id: x[0], label: x[1] }; });
  var EVID = ['Kopya ng FAN/FDDA', 'Official receipts / patunay ng bayad', 'Books of accounts', 'Income tax returns / VAT returns', 'Contracts at invoices', 'Bank statements', 'Iba pang dokumento'].map(function (x) { return { id: x, label: x }; });
  var BASIS = [['arbitrary_lacking_basis', 'Arbitraryo / walang sapat na batayan'], ['jeopardy_assessment', 'Jeopardy assessment'], ['failure_to_receive_notice', 'Hindi natanggap ang notice'], ['defective_demand_notice', 'May depekto ang demand notice'], ['questionable_waiver_prescription', 'Kuwestiyonableng waiver / prescription'], ['arithmetic_or_payment_omission', 'Mali sa aritmetika / nakaligtaang bayad'], ['legal_interpretation_dispute', 'Hindi pagkakasundo sa interpretasyon ng batas']];
  var INCOME = [['wala', 'Walang kita'], ['below_10k', 'Mas mababa sa PHP 10,000 / buwan'], ['10k_to_25k', 'PHP 10,000 – 25,000'], ['25k_to_50k', 'PHP 25,000 – 50,000'], ['above_50k', 'Higit sa PHP 50,000']];

  function step3() {
    var h = '<h2>Pagsusuri ng Legal na Batayan</h2><p class="lead">Alin sa mga sumusunod ang naglalarawan sa iyong kalagayan? * (maaaring higit sa isa)</p>';
    h += '<div class="grid2"><div><h3 style="margin-top:12px">Doubtful Validity</h3>' + checkList('selectedSituations', DV_SIT) + '</div><div><h3 style="margin-top:12px">Financial Incapacity</h3>' + checkList('selectedSituations', FI_SIT) + '</div></div>';
    if (S.selectedSituations.indexOf('other_situation') >= 0) h += area('otherSituationText', 'Ipaliwanag ang "Iba pa" *', true);
    var dv = S.selectedSituations.some(function (s) { return s.indexOf('dv_') === 0; });
    var fi = S.selectedSituations.some(function (s) { return s.indexOf('fi_') === 0; });
    var d = 'doubtfulValidity.';
    if (dv) {
      h += '<h3 style="margin-top:26px;border-top:2px solid var(--navy);padding-top:14px">Mga Tanong — Doubtful Validity</h3>';
      h += Q(d + 'receivedFanOrFdda', '1. Nakatanggap ka ba ng FAN o FDDA? *', [['oo', 'Oo'], ['hindi', 'Hindi'], ['hindi_tiyak', 'Hindi tiyak']]);
      if (S.doubtfulValidity.receivedFanOrFdda === 'oo') h += txt(d + 'dateReceived', '2. Petsa ng pagtanggap ng notice *', { type: 'date' });
      h += Q(d + 'protestFiledOnTime', '3. Naghain ka ba ng protest sa takdang panahon? *', [['oo', 'Oo'], ['hindi', 'Hindi'], ['hindi_angkop', 'Hindi angkop']]);
      h += Q(d + 'assessmentStatus', '4. Estado ng assessment *', [['nakabinbin_disputed', 'Nakabinbin / disputed'], ['final_executory', 'Final at executory'], ['hindi_tiyak', 'Hindi tiyak']]);
      h += Q(d + 'hasMathErrors', '5. May mathematical error ba sa assessment? *', YN);
      h += Q(d + 'wronglyIncludedTransactions', '6. May maling naisamang transaksiyon? *', YN);
      h += Q(d + 'omittedDeductionsOrPayments', '7. May nakaligtaang deductions o bayad? *', YN);
      h += Q(d + 'reliedOnIncompleteRecords', '8. Gumamit ba ang BIR ng kulang / hindi tugmang talaan? *', YN);
      h += Q(d + 'hasDocumentaryEvidence', '9. May sumusuportang dokumento ka ba? *', [['oo', 'Oo'], ['bahagya', 'Bahagya'], ['hindi', 'Hindi']]);
      if (['oo', 'bahagya'].indexOf(S.doubtfulValidity.hasDocumentaryEvidence) >= 0) h += '<div class="q"><div class="qt">Mga hawak na ebidensiya *</div>' + checkList(d + 'availableEvidence', EVID) + '</div>';
      h += sel(d + 'basisCategory', '10. Kategorya ng batayan *', BASIS, true);
      h += area(d + 'identifiedLegalOrFactualBasis', 'Maikling paliwanag ng legal o factual na batayan *', true);
    }
    var f = 'financialIncapacity.';
    if (fi) {
      var nw = T.computeAdjustedNetWorth(S.financialIncapacity.netWorth);
      h += '<h3 style="margin-top:26px;border-top:2px solid var(--navy);padding-top:14px">Mga Tanong — Financial Incapacity</h3>';
      h += sel(f + 'approximateMonthlyIncomeRange', 'Tinatayang buwanang kita', INCOME, true);
      h += Q(f + 'otherIncomeSources', 'Ibang pinagkukunan ng kita *', [['wala', 'Wala'], ['mayroon_limitado', 'Mayroon, limitado'], ['mayroon_malaki', 'Mayroon, malaki']]);
      h += Q(f + 'cannotPayWithoutAffectingEssentials', 'Maaapektuhan ba ang pangunahing gastos kung babayaran nang buo? *', YN);
      h += Q(f + 'incurredLosses', 'Nalugi ba ang negosyo? *', [['oo', 'Oo'], ['hindi', 'Hindi'], ['hindi_angkop', 'Hindi angkop']]);
      if (S.financialIncapacity.incurredLosses === 'oo') {
        h += txt(f + 'consecutiveLossYears', 'Ilang sunud-sunod na taon nalugi? *', { num: 0, type: 'number' });
        h += sel(f + 'capitalImpairmentPercent', 'Antas ng Capital Impairment *', [['below_50', 'Mas mababa sa 50%'], ['at_least_50', '50% o higit pa'], ['hindi_tiyak', 'Hindi tiyak']], true);
        h += area(f + 'lossCause', 'Sanhi ng pagkalugi');
      }
      h += Q(f + 'salesDeclined', 'Bumaba ba ang benta?', YN);
      h += Q(f + 'unableToMeetOperatingExpenses', 'Hindi ba nakakayanan ang operating expenses?', YN);
      h += Q(f + 'isOperational', 'Nag-o-operate pa ba ang negosyo?', YN);
      h += '<h3 style="margin-top:20px">Net Worth (PHP)</h3><div class="grid2">' +
        txt(f + 'netWorth.rawTotalAssets', 'Kabuuang Assets', { type: 'number', num: 1 }) + txt(f + 'netWorth.rawTotalLiabilities', 'Kabuuang Liabilities', { type: 'number', num: 1 }) +
        txt(f + 'netWorth.appraisalIncreaseFixedAssets', 'Appraisal increase sa fixed assets', { type: 'number', num: 1 }) + txt(f + 'netWorth.deferredCredits', 'Deferred credits', { type: 'number', num: 1 }) +
        txt(f + 'netWorth.prepaidExpensesAndDeferredCharges', 'Prepaid expenses at deferred charges', { type: 'number', num: 1 }) + txt(f + 'netWorth.payablesToStockholdersOrOwners', 'Payables sa stockholders / owners', { type: 'number', num: 1 }) +
        txt(f + 'netWorth.preOperatingExpenses', 'Pre-operating expenses', { type: 'number', num: 1 }) + '</div>';
      h += '<div class="alert info" id="nwOut">Adjusted Net Worth: <b>' + peso(nw.adjustedNetWorth != null ? nw.adjustedNetWorth : (nw.adjustedAssets - nw.adjustedLiabilities)) + '</b></div>';
      h += Q(f + 'netWorth.hasAuditedFinancialStatements', 'May Audited Financial Statements (AFS) ka ba? *', YN);
      h += '<h3 style="margin-top:20px">Mga Restriksyon</h3>';
      h += Q(f + 'hasTccOnHandOrTransit', 'May TCC on hand o in transit? *', [['oo', 'Oo'], ['hindi', 'Hindi'], ['hindi_tiyak', 'Hindi tiyak']]);
      h += Q(f + 'hasPendingRefundOrTaxCredit', 'May nakabinbing tax refund / tax credit claim? *', [['oo', 'Oo'], ['hindi', 'Hindi'], ['hindi_tiyak', 'Hindi tiyak']]);
      h += Q(f + 'hasEquityIncreaseProspect', 'May kasunduang magpapataas ng equity? *', YN);
      h += Q(f + 'willingBankSecrecyWaiver', 'Handa ka bang pumirma ng bank-deposit secrecy waiver? *', [['oo', 'Oo'], ['hindi', 'Hindi'], ['nag_aalinlangan', 'Nag-aalinlangan']]);
    }
    det = T.evaluateLegalGrounds(S);
    if (det.requiresManualChoiceBetweenBoth) {
      h += '<div class="alert warn"><b>Pumili ng IISANG pangunahing batayan *</b>' + radios('chosenDualGround', [['doubtful_validity', 'Doubtful Validity'], ['financial_incapacity', 'Financial Incapacity']]) + '</div>';
      det = T.evaluateLegalGrounds(S);
    }
    h += '<div class="alert info" style="margin-top:20px"><b>Paunang resulta:</b> ' + esc(det.headline) + '<br>Batayan: ' + esc(det.selectedGroundLabel) + (det.applicableRatePercent != null ? ' · Rate: <b>' + det.applicableRatePercent + '%</b>' : '') + '</div>';
    return h;
  }

  function step4() {
    det = T.evaluateLegalGrounds(S);
    var h = '<h2>Pagkuwenta ng Compromise Amount</h2><div class="alert info">' + esc(det.headline) + ' · Batayan: <b>' + esc(det.selectedGroundLabel) + '</b>' + (det.applicableRatePercent != null ? ' · Default rate: <b>' + det.applicableRatePercent + '%</b>' : ' · Default rate: 40%') + '</div>';
    S.taxRecords.forEach(function (r, i) {
      var p = 'taxRecords.' + i + '.';
      h += '<div class="rec"><b>Assessment #' + (i + 1) + ' — ' + esc(r.taxType || 'Walang uri') + ' (' + esc(r.assessmentYear) + ')</b>';
      h += '<div class="grid3">' + txt(p + 'basicAssessedTax', 'Basic Assessed Tax (PHP) *', { type: 'number', num: 1 }) + txt(p + 'surchargesAndInterest', 'Surcharges, Interest & Penalties', { type: 'number', num: 1 }) + txt(p + 'customRatePercent', 'Ibang rate % (opsyonal)', { type: 'number', num: 1 }) + '</div>';
      h += '<label class="choice"><input type="checkbox" data-bool="' + p + 'isIncrementsOnly"' + (r.isIncrementsOnly ? ' checked' : '') + '><span>Ang assessment ay puro increments (surcharge/interest) lamang</span></label>';
      h += '<div id="calc' + i + '"></div></div>';
    });
    return h + '<div class="alert info" id="calcTotal"></div>';
  }
  function updateCalc() {
    var det2 = T.evaluateLegalGrounds(S), total = 0;
    S.taxRecords.forEach(function (r, i) {
      var c = T.calculateTaxCompromise(r, det2); total += c.computedAmount;
      var el = $('calc' + i); if (!el) return;
      el.innerHTML = '<table class="tbl"><tr><th>Batayan ng kuwenta</th><td class="num">' + peso(c.computationBase) + '</td></tr><tr><th>Rate</th><td class="num">' + c.activeRate + '%</td></tr><tr><th>Compromise Amount</th><td class="num"><b>' + peso(c.computedAmount) + '</b></td></tr><tr><th>Kabuuang obligasyon (basic + increments)</th><td class="num">' + peso(c.totalOutstandingWithIncrements) + '</td></tr></table>' +
        (c.rateMismatchWarning ? '<div class="alert warn">Mas mababa ang inilagay na rate kaysa minimum na rate ng napiling batayan. Maaaring hindi ito tanggapin ng BIR.</div>' : '');
    });
    var t = $('calcTotal'); if (t) t.innerHTML = 'Kabuuang Compromise Amount: <b>' + peso(total) + '</b>';
  }

  var SEC = { general: 'Pangkalahatang Kinakailangan', entity: 'Ayon sa Uri ng Nagbabayad', legal_ground: 'Ayon sa Legal na Batayan', financial: 'Pinansiyal na Dokumento', industry: 'Ayon sa Industriya', tax_type: 'Ayon sa Uri ng Buwis' };
  function step5() {
    det = T.evaluateLegalGrounds(S);
    var items = T.generatePersonalizedChecklist(S, det), groups = {};
    items.forEach(function (it) { (groups[it.section] = groups[it.section] || []).push(it); });
    var h = '<h2>Personalized na Checklist</h2><p class="lead">' + items.length + ' dokumento ang nakalista batay sa iyong mga sagot.</p>';
    Object.keys(groups).forEach(function (k) {
      h += '<h3 style="margin-top:24px;color:var(--primary)">' + (SEC[k] || k) + '</h3>' + groups[k].map(function (it) {
        return '<div class="ck-item"><span class="box"></span><div><b>' + esc(it.title) + '</b> <span class="badge' + (it.level === 'Pangunahing kinakailangan' ? '' : ' warn') + '">' + esc(it.level) + '</span><small>' + esc(it.descriptionFil) + '</small><small>Saan kukunin: ' + esc(it.whereToObtainFil) + '</small></div></div>';
      }).join('');
    });
    h += '<label class="choice" style="margin-top:20px"><input type="checkbox" data-bool="checklistConfirmed"' + (S.checklistConfirmed ? ' checked' : '') + '><span><b>Kinukumpirma kong nasuri ko ang checklist na ito. *</b></span></label>';
    return h;
  }
  function step6() {
    det = T.evaluateLegalGrounds(S);
    var n = T.generatePersonalizedChecklist(S, det).length;
    var h = '<h2>Handa na ang iyong Checklist</h2><p class="lead">Kumpleto na ang lahat ng hakbang. I-download ang listahan ng mga dokumentong kailangan mong ihanda.</p>';
    h += '<div class="alert info"><b>' + esc(det.headline) + '</b><br>Batayan: ' + esc(det.selectedGroundLabel) + '<br>' + n + ' dokumento sa iyong checklist · Ref: ' + esc(rec.referenceNumber) + '</div>';
    h += '<p style="margin-top:22px;display:flex;gap:10px;flex-wrap:wrap"><button class="btn" type="button" id="pdfBtn">⬇ I-download ang Checklist (PDF)</button><a class="btn outline" href="assessment.html?new=1" id="restartBtn">Magsimula ng Bagong Pagsusuri</a></p><p class="hint">Sa lalabas na print window, piliin ang “Save as PDF” bilang destination.</p>';
    return h;
  }

  var RENDER = [null, step1, step2, step3, step4, step5, step6];

  // ---- render + binding
  function render() {
    det = T.evaluateLegalGrounds(S);
    var highest = T.getHighestReachableStep(S, det);
    $('stepper').innerHTML = STEPS.map(function (l, i) {
      var n = i + 1, cls = n === step ? 'active' : (n < highest ? 'done' : '');
      return '<button type="button" class="' + cls + '" data-go="' + n + '">' + (n < highest && n !== step ? '✓ ' : n + '. ') + l + '</button>';
    }).join('');
    $('bar').style.width = Math.round(step / 6 * 100) + '%';
    $('stepBody').innerHTML = RENDER[step]();
    $('backBtn').style.visibility = step === 1 ? 'hidden' : 'visible';
    $('nextBtn').classList.toggle('hidden', step === 6);
    if (step === 4) updateCalc();
    bind();
  }
  function showErr(r) {
    var b = $('errBox');
    if (!r || r.valid) { b.classList.add('hidden'); return; }
    b.innerHTML = '<b>Hindi pa kumpleto:</b><ul style="margin:6px 0 0 18px">' + r.missingFields.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul>';
    b.classList.remove('hidden'); b.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  function toast(m) { var t = $('toast'); t.textContent = m; t.classList.remove('hidden'); setTimeout(function () { t.classList.add('hidden'); }, 2200); }

  function bind() {
    var body = $('stepBody');
    body.querySelectorAll('[data-bind]').forEach(function (el) {
      el.addEventListener('input', function () {
        var v = el.value;
        if (el.dataset.num) v = v === '' ? (el.dataset.bind.indexOf('customRate') >= 0 ? null : 0) : Math.max(0, parseFloat(v) || 0);
        setP(el.dataset.bind, v); showErr(null);
        if (step === 4) updateCalc();
        if (step === 3 && el.dataset.bind.indexOf('netWorth') >= 0) { var nw = T.computeAdjustedNetWorth(S.financialIncapacity.netWorth); var o = $('nwOut'); if (o) o.innerHTML = 'Adjusted Net Worth: <b>' + peso(nw.adjustedNetWorth != null ? nw.adjustedNetWorth : (nw.adjustedAssets - nw.adjustedLiabilities)) + '</b>'; }
      });
    });
    body.querySelectorAll('[data-select]').forEach(function (el) { el.onchange = function () { setP(el.dataset.select, el.value); showErr(null); render(); }; });
    body.querySelectorAll('[data-radio]').forEach(function (el) { el.onchange = function () { setP(el.dataset.radio, el.value); showErr(null); render(); }; });
    body.querySelectorAll('[data-bool]').forEach(function (el) {
      el.onchange = function () { setP(el.dataset.bool, el.checked); if (el.dataset.bool === 'privacyConsentAccepted') S.privacyConsentTimestamp = el.checked ? new Date().toISOString() : ''; showErr(null); render(); };
    });
    body.querySelectorAll('[data-arr]').forEach(function (el) {
      el.onchange = function () {
        var a = getP(el.dataset.arr), i = a.indexOf(el.value);
        if (el.checked && i < 0) a.push(el.value); if (!el.checked && i >= 0) a.splice(i, 1);
        showErr(null); render();
      };
    });
    var add = $('addTax'); if (add) add.onclick = function () { S.taxRecords.push(newTax()); render(); };
    body.querySelectorAll('[data-rmtax]').forEach(function (b) { b.onclick = function () { S.taxRecords.splice(+b.dataset.rmtax, 1); render(); }; });
    var rs = $('restartBtn'); if (rs) rs.onclick = function (e) { if (!confirm('Magsisimula ng bagong pagsusuri. Mananatili sa device na ito ang kasalukuyan. Ituloy?')) e.preventDefault(); };
    var pdf = $('pdfBtn'); if (pdf) pdf.onclick = function () { persist(true); rec.downloadCount = (rec.downloadCount || 0) + 1; persist(true); location.href = 'report.html?id=' + rec.id + '&print=1'; };
    $('stepper').querySelectorAll('[data-go]').forEach(function (b) { b.onclick = function () { go(+b.dataset.go); }; });
  }

  function go(target) {
    if (target > step) {
      var blocker = T.validateUpToStep(target, S, T.evaluateLegalGrounds(S));
      if (blocker) { showErr(blocker.result); return; }
    }
    showErr(null); step = target; rec.currentStep = step; if (touched) persist(false); render(); window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function persist(done) {
    var d = T.evaluateLegalGrounds(S);
    rec.status = done ? 'completed' : (rec.status === 'completed' ? 'completed' : 'in_progress');
    rec.currentStep = step; rec.state = S; rec.selectedGroundLabel = d.selectedGroundLabel;
    Store.put(sess.email, rec);
  }

  $('nextBtn').onclick = function () {
    var r = T.validatePhase(step, S, T.evaluateLegalGrounds(S));
    if (!r.valid) { showErr(r); return; }
    showErr(null); step = Math.min(6, step + 1);
    if (step === 6) { persist(true); } else persist(false);
    render(); window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  $('backBtn').onclick = function () { if (step > 1) go(step - 1); };
  $('saveBtn').onclick = function () { persist(false); toast('Na-save ang progreso ✓'); };
  var touched = !!Store.get(sess.email, rec.id);
  document.addEventListener('input', function () { touched = true; });
  document.addEventListener('change', function () { touched = true; });
  window.addEventListener('beforeunload', function () { if (touched) { try { persist(false); } catch (e) {} } });

  render();
})();
