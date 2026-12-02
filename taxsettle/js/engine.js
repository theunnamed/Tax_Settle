/* Awtomatikong ginawa mula sa orihinal na TypeScript (legalEngine, legalDatabase, phaseValidation, birFormsLibrary). */
(function(){
const CHECKLIST_VERSION = 'v2026.1-RR30-2002';
const LAST_LEGAL_VERIFICATION_DATE = 'Mayo 2026 (Beripikado laban sa RR No. 30-2002, RR No. 9-2013, at RR No. 8-2004)';
const OFFICIAL_BIR_LINKS = {
    homepage: 'https://www.bir.gov.ph/',
    formsDirectory: 'https://www.bir.gov.ph/bir-forms',
    paymentForms: 'https://www.bir.gov.ph/bir-forms#payment-forms',
    incomeTaxForms: 'https://www.bir.gov.ph/bir-forms#income-tax',
    vatForms: 'https://www.bir.gov.ph/bir-forms#vat',
    percentageTaxForms: 'https://www.bir.gov.ph/bir-forms#percentage-tax',
    exciseTaxForms: 'https://www.bir.gov.ph/bir-forms#excise-tax',
    withholdingTaxForms: 'https://www.bir.gov.ph/bir-forms#withholding-tax',
    dstForms: 'https://www.bir.gov.ph/bir-forms#doc-stamp-tax',
    revenueRegulations: 'https://www.bir.gov.ph/revenue-issuances-details',
    eAppointmentRdo59: 'https://web-services.bir.gov.ph/eappointment/',
    supremeCourtRr302002: 'https://elibrary.judiciary.gov.ph/',
};
const RDO_59_DIRECTORY = {
    officeName: 'BIR Revenue District Office No. 59 – Lipa City, East Batangas',
    address: 'BIR Building, Barangay Marawoy, Lipa City, Batangas, Philippines',
    email: 'rdo_59@bir.gov.ph',
    sourceNote: 'Pinagmulan: BIR 2025 Tax Calendar at Opisyal na Direktoryo ng BIR. Tiyaking beripikahin ang mga numero bago makipagtransaksiyon.',
    appointmentNote: 'Paalala sa eAppointment: Ang RDO 59 eAppointment portal ay may mga nakatakdang kategorya ng serbisyo lamang. Hindi awtomatikong nakalista ang Compromise Settlement sa appointment portal; makipag-ugnayan muna nang direkta sa RDO 59 upang makumpirma ang tamang tanggapan, proseso ng pagsusumite, at iskedyul.',
    contacts: [
        { label: 'RDO Office / ONETT', number: '(043) 756-3806' },
        { label: 'ARDO Office', number: '(043) 756-2454' },
        { label: 'Assessment Section', number: '(043) 756-6954' },
        { label: 'Client Support Services', number: '(043) 757-2657' },
        { label: 'Collection Section', number: '(043) 333-9443' },
    ],
};
const LEGAL_AUTHORITIES = {
    NIRC_204A: {
        issuance: 'Section 204(A), National Internal Revenue Code (NIRC), as amended',
        section: 'Section 204(A)',
        title: 'Authority of the Commissioner to Compromise Internal Revenue Taxes',
        summaryFil: 'Nagbibigay ng kapangyarihan sa Commissioner of Internal Revenue na makipag-kompromiso sa pagbabayad ng buwis kapag may makatwirang pagdududa sa bisa ng assessment (Doubtful Validity) o malinaw na kawalan ng kakayahang magbayad (Financial Incapacity).',
        officialUrl: OFFICIAL_BIR_LINKS.revenueRegulations,
        lastVerified: 'Mayo 2026',
    },
    RR_30_2002_SEC2: {
        issuance: 'Revenue Regulations No. 30-2002',
        section: 'Section 2',
        title: 'Cases Which May Be Compromised and Exceptions',
        summaryFil: 'Nagtatakda kung aling mga kaso sa buwis ang maaaring isailalim sa compromise settlement (gaya ng delinquent accounts, pending protests, civil at collection cases) at kung alin ang mga hindi pinahihintulutan (gaya ng withholding tax maliban sa tiyak na eksepsiyon, kasong may fraud, at mga kasong kriminal na naisampa na sa hukuman).',
        officialUrl: OFFICIAL_BIR_LINKS.revenueRegulations,
        lastVerified: 'Mayo 2026',
    },
    RR_30_2002_SEC3: {
        issuance: 'Revenue Regulations No. 30-2002',
        section: 'Section 3',
        title: 'Basis for Acceptance of Compromise Settlement',
        summaryFil: 'Naglalahad ng mga tiyak na legal at factual na batayan para sa Doubtful Validity (hal. arbitrary assessment, jeopardy assessment, hindi natanggap na notice, depektibong demand, kuwestiyonableng waiver) at Financial Incapacity (hal. dissolution, non-operation, capital impairment >= 50%, zero/negative net worth, insolvency).',
        officialUrl: OFFICIAL_BIR_LINKS.revenueRegulations,
        lastVerified: 'Mayo 2026',
    },
    RR_30_2002_SEC4: {
        issuance: 'Revenue Regulations No. 30-2002',
        section: 'Section 4',
        title: 'Prescribed Minimum Compromise Rates',
        summaryFil: 'Nagtatakda ng minimum na porsiyento ng basic assessed tax: 40% para sa Doubtful Validity, at 10%, 20%, o 40% para sa Financial Incapacity depende sa tiyak na kategorya ng kalagayan.',
        officialUrl: OFFICIAL_BIR_LINKS.revenueRegulations,
        lastVerified: 'Mayo 2026',
    },
    RR_30_2002_SEC5: {
        issuance: 'Revenue Regulations No. 30-2002',
        section: 'Section 5',
        title: 'Documentary Requirements for Financial Incapacity',
        summaryFil: 'Nag-uutos ng mga tiyak na dokumento tulad ng written waiver of bank-deposit secrecy, sworn statement na walang TCC o pending refund claim, audited financial statements, SEC Notice of Dissolution, employer salary certification, o court declaration ng insolvency.',
        officialUrl: OFFICIAL_BIR_LINKS.revenueRegulations,
        lastVerified: 'Mayo 2026',
    },
    RR_9_2013: {
        issuance: 'Revenue Regulations No. 9-2013',
        section: 'Amending Section 6 of RR No. 30-2002',
        title: 'Payment of Compromise Offer Upon Filing',
        summaryFil: 'Nag-aatas na ang buong halagang iniaalok sa compromise settlement ay dapat bayaran agad sa oras ng pagsusumite ng aplikasyon. Hindi ipoproseso ang aplikasyon kung walang buong bayad. Kung hindi maaprubahan, ibabawas ang ibinayad mula sa kabuuang utang sa buwis.',
        officialUrl: OFFICIAL_BIR_LINKS.revenueRegulations,
        lastVerified: 'Mayo 2026',
    },
    RR_8_2004: {
        issuance: 'Revenue Regulations No. 8-2004',
        section: 'Amending Approval Procedures of RR No. 30-2002',
        title: 'Evaluation Board and Approval Authority',
        summaryFil: 'Naglilinaw sa mga pamamaraan ng pag-apruba sa pamamagitan ng National Evaluation Board (NEB) o Regional Evaluation Board (REB) depende sa halaga ng basic tax at kung mas mababa sa minimum rate ang hinihiling.',
        officialUrl: OFFICIAL_BIR_LINKS.revenueRegulations,
        lastVerified: 'Mayo 2026',
    },
};
const SCREENING_CIRCUMSTANCES = [
    {
        id: 'has_fan',
        label: 'May natanggap akong Final Assessment Notice (FAN).',
        relevanceFil: 'Mahalaga ito dahil ang FAN ay nagtatakda ng pormal na pananagutan sa buwis at panimula ng reglementary period para sa protesta o posibleng compromise under Section 2 ng RR No. 30-2002.',
    },
    {
        id: 'has_fdda',
        label: 'May natanggap akong Final Decision on Disputed Assessment (FDDA).',
        relevanceFil: 'Ipinapakita nito ang pinal na desisyon ng BIR sa administrative protest at nakatutulong upang matukoy kung ang kaso ay sakop pa ng administrative remedy o delinquent account.',
    },
    {
        id: 'delinquent_account',
        label: 'Mayroon akong delinquent tax account.',
        relevanceFil: 'Sa ilalim ng Section 2 ng RR No. 30-2002, ang mga delinquent accounts ay kabilang sa mga kasong maaaring isaalang-alang para sa compromise settlement kung may sapat na legal na batayan.',
    },
    {
        id: 'pending_protest',
        label: 'May nakabinbing administrative protest matapos matanggap ang FAN.',
        relevanceFil: 'Ang mga kasong nasa ilalim ng administrative protest ay maaaring ipasuri para sa compromise settlement lalo na kung may makatwirang legal o factual na batayan (Doubtful Validity).',
    },
    {
        id: 'civil_case',
        label: 'May kasong sibil tungkol sa buwis na nakabinbin sa hukuman.',
        relevanceFil: 'Ang mga civil tax cases na dinidinig sa hukuman ay maaari ring saklawin ng compromise settlement bago maging pinal ang hatol, depende sa pagsusuri ng BIR at ng hukuman.',
    },
    {
        id: 'collection_case',
        label: 'May collection case na isinampa sa hukuman.',
        relevanceFil: 'Maaaring suriin ang collection case para sa compromise settlement upang mabayaran ang kwalipikadong halaga nang may pagsang-ayon ng BIR at kaukulang legal clearance.',
    },
    {
        id: 'non_excluded_criminal',
        label: 'May kaugnay na kasong kriminal na hindi pa saklaw ng mga ipinagbabawal na kaso.',
        relevanceFil: 'Kung hindi pa naisasampa sa hukuman at hindi kinasasangkutan ng criminal tax fraud, maaari pa itong isailalim sa paunang beripikasyon sa ilalim ng Section 2 ng RR No. 30-2002.',
    },
    {
        id: 'other_liability',
        label: 'May iba pang pananagutang buwis na nais kong ipasuri.',
        relevanceFil: 'Gagamitin ang karagdagang detalye ng iyong buwis upang matiyak kung saklaw ito ng internal revenue taxes na maaaring i-compromise.',
    },
];
const EXCLUSION_WARNINGS = [
    {
        title: 'Mga Kaso ng Withholding Tax',
        detail: 'Sa pangkalahatan, ang withholding tax ay hindi maaaring i-compromise dahil ito ay perang ipinagkatiwala lamang sa withholding agent. Eksepsiyon lamang kung may malinaw na legal na batayan na nagdududa sa mismong obligasyong mag-withhold (RR No. 30-2002, Sec. 2).',
    },
    {
        title: 'Mga Assessment na May Kinalaman sa Pandaraya (Fraud)',
        detail: 'Hindi pinapayagan ang compromise settlement kung may pormal na natuklasang pandaraya sa buwis o criminal tax fraud sa assessment.',
    },
    {
        title: 'Mga Kasong Kriminal na Naisampa na sa Hukuman',
        detail: 'Ang mga kasong kriminal sa buwis na naisampa na sa hukuman at iba pang ipinagbabawal na kasong kriminal ay hindi saklaw ng compromise settlement.',
    },
    {
        title: 'Iba Pang Kasong Hayagang Ipinagbabawal ng Batas at Regulasyon',
        detail: 'Kabilang dito ang mga kasong may pinal nang hatol ng hukuman, mga estate tax case na ibinabatay lamang sa financial incapacity (maliban kung pinapayagan ng tiyak na batas), at mga hindi internal revenue tax.',
    },
];
const BUSINESS_SECTORS = [
    'Agribusiness at Pagsasaka',
    'Pagtitingi at Pakyawan (Retail and Wholesale)',
    'Propesyonal na Serbisyo',
    'Pagmamanupaktura',
    'Konstruksyon',
    'Akomodasyon at Panuluyan',
    'Pagkain at Inumin',
    'Transportasyon at Logistics',
    'Kalusugan at Serbisyong Medikal',
    'Edukasyon at Pagsasanay',
    'Real Estate at Paupahang Negosyo',
    'Information Technology at Digital Services',
    'Iba pang Industriya',
];
const TAXPAYER_TYPES = [
    'Indibidwal',
    'Korporasyon',
    'Partnership',
    'Cooperative',
    'Iba pang hindi-indibidwal na entidad',
];
const BUSINESS_ORGANIZATIONS = [
    'Sole Proprietorship',
    'Partnership',
    'Corporation',
    'Cooperative',
    'Other',
];
const OPERATION_STATUSES = [
    'Aktibong Nagnenegosyo',
    'Pansamantalang Hindi Nag-o-operate',
    'Hindi na Nag-o-operate',
    'Pormal nang Nabuwag',
    'Nasa Proseso ng Pagsasara',
    'Idineklarang Insolvent o Bankrupt',
];
const COVERED_TAX_TYPES = [
    {
        value: 'Income Tax',
        note: 'Buwis sa kita ng indibidwal, korporasyon, o partnership (Section 204(A) NIRC).',
    },
    {
        value: 'Value-Added Tax (VAT)',
        note: 'Buwis sa pagbebenta ng mga produkto at serbisyo na saklaw ng VAT.',
    },
    {
        value: 'Percentage Tax',
        note: 'Buwis sa porsiyento para sa mga non-VAT registered taxpayers.',
    },
    {
        value: 'Excise Tax',
        note: 'Saklaw ng compromise settlement alinsunod sa mga espesyal na limitasyon at alituntunin ng RR No. 30-2002.',
    },
    {
        value: 'Documentary Stamp Tax',
        note: 'Buwis sa mga dokumento, instrumento, at kasunduan na sakop ng NIRC.',
    },
    {
        value: 'Iba pang Internal Revenue Tax na Saklaw ng Regulasyon',
        note: 'Ibang internal revenue tax na tuwirang sakop ng BIR compromise settlement rules (hindi kasama ang LGU local taxes o customs duties).',
    },
    {
        value: 'Withholding Tax (May Espesyal na Restriksyon)',
        note: 'Pangkalahatang EXCLUDED sa compromise settlement maliban kung may malinaw na legal na batayan na nagdududa sa mismong obligasyon na mag-withhold.',
        restricted: true,
    },
];
const FINANCIAL_INCAPACITY_CATEGORIES = [
    {
        id: 'employed_qualifying_salary',
        label: 'Indibidwal na may kita mula sa trabaho na pasok sa itinakdang salary threshold at walang ibang leviable o distrainable assets maliban sa family home',
        ratePercent: 10,
        legalNote: 'RR No. 30-2002, Sec. 4.1.1(a): Tiyakin sa BIR ang kasalukuyang itinakdang threshold dahil ang mga halagang nakasaad sa orihinal na regulasyon ay historical figures.',
    },
    {
        id: 'individual_no_income',
        label: 'Indibidwal na walang anumang pinagkukunan ng kita (No source of income)',
        ratePercent: 10,
        legalNote: 'RR No. 30-2002, Sec. 4.1.1(b) — 10% minimum compromise rate ng basic assessed tax.',
    },
    {
        id: 'zero_net_worth',
        label: 'Zero Net Worth (Pantay ang Adjusted Assets at Adjusted Liabilities)',
        ratePercent: 10,
        legalNote: 'RR No. 30-2002, Sec. 4.1.3.1 — 10% minimum compromise rate.',
    },
    {
        id: 'negative_net_worth',
        label: 'Negative Net Worth (Mas mataas ang Adjusted Liabilities kaysa Adjusted Assets)',
        ratePercent: 10,
        legalNote: 'RR No. 30-2002, Sec. 4.1.3.2 — 10% minimum compromise rate.',
    },
    {
        id: 'dissolved_corporation',
        label: 'Pormal nang nabuwag na korporasyon (Dissolved Corporation)',
        ratePercent: 20,
        legalNote: 'RR No. 30-2002, Sec. 4.1.2(a) — 20% minimum compromise rate.',
    },
    {
        id: 'non_operating_3_plus_years',
        label: 'Kompanyang hindi na nag-o-operate nang hindi bababa sa tatlong (3) taon',
        ratePercent: 10,
        legalNote: 'RR No. 30-2002, Sec. 4.1.2(c) — 10% minimum compromise rate.',
    },
    {
        id: 'non_operating_less_3_years',
        label: 'Kompanyang hindi na nag-o-operate nang wala pang tatlong (3) taon',
        ratePercent: 20,
        legalNote: 'RR No. 30-2002, Sec. 4.1.2(b) — 20% minimum compromise rate.',
    },
    {
        id: 'capital_impairment_50_plus',
        label: 'May pagkabawas sa orihinal na puhunan na hindi bababa sa 50% dahil sa surplus o earnings deficit (Capital Impairment >= 50%)',
        ratePercent: 40,
        legalNote: 'RR No. 30-2002, Sec. 4.1.2(d) — 40% minimum compromise rate.',
    },
    {
        id: 'insolvent_or_bankrupt',
        label: 'Idineklarang Insolvent o Bankrupt ng may kakayahang hukuman o awtoridad',
        ratePercent: 20,
        legalNote: 'RR No. 30-2002, Sec. 4.1.2(e) — 20% minimum rate, napapailalim sa mga tiyak na kondisyon ng pagiging insolvent.',
    },
];
const INDUSTRY_DOCUMENTS_MAP = {
    'Agribusiness at Pagsasaka': [
        {
            id: 'ind_agri_income',
            title: 'Farm Income and Expense Records (Talaan ng Kita at Gastos sa Sakahan)',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Nagpapakita ng aktwal na benta ng ani at mga gastos sa pagtatanim o pag-aalaga.',
            whereToObtainFil: 'Sariling talaan ng bookkeeping o accounting records ng sakahan.',
        },
        {
            id: 'ind_agri_harvest',
            title: 'Crop Production and Harvest Records (Talaan ng Produksiyon at Ani)',
            level: 'Karagdagang sumusuportang dokumento',
            descriptionFil: 'Nagpapatunay sa dami ng produksiyon at posibleng pagbaba ng ani o pagkalugi.',
            whereToObtainFil: 'Farm operations logbook o kooperatiba ng magsasaka.',
        },
        {
            id: 'ind_agri_invoices',
            title: 'Purchase and Sales Invoices',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Opisyal na resibo ng pagbili ng binhi/pataba at pagbebenta ng produkto.',
            whereToObtainFil: 'Kopya ng mga naibigay at natanggap na resibo ng negosyo.',
        },
        {
            id: 'ind_agri_inventory',
            title: 'Inventory of Agricultural Products',
            level: 'Karagdagang sumusuportang dokumento',
            descriptionFil: 'Listahan ng natitirang imbentaryo ng mga produktong agrikultural.',
            whereToObtainFil: 'Year-end o kasalukuyang inventory sheet ng negosyo.',
        },
        {
            id: 'ind_agri_equipment',
            title: 'Equipment and Machinery Schedules',
            level: 'Kinakailangan lamang kung naaangkop',
            descriptionFil: 'Listahan at halaga ng mga traktora at makinarya para sa pagtatasa ng ari-arian.',
            whereToObtainFil: 'Fixed asset register o accounting schedules.',
        },
        {
            id: 'ind_agri_land',
            title: 'Land Lease or Ownership Documents',
            level: 'Kinakailangan lamang kung naaangkop',
            descriptionFil: 'Kontrata ng upa sa lupa o titulo upang patunayan ang gastos o asset ownership.',
            whereToObtainFil: 'Kontrata mula sa may-ari ng lupa o Registry of Deeds.',
        },
        {
            id: 'ind_agri_permits',
            title: 'Production Cost Records at Kaugnay na Permits/Registrations',
            level: 'Kinakailangan lamang kung naaangkop',
            descriptionFil: 'Detalye ng gastos sa produksiyon at mga rehistro mula sa DA o LGU kung kinakailangan.',
            whereToObtainFil: 'Lokal na pamahalaan o Department of Agriculture.',
        },
    ],
    'Pagtitingi at Pakyawan (Retail and Wholesale)': [
        {
            id: 'ind_ret_sales',
            title: 'Sales Journals at Point-of-Sale (POS) Summaries',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Detalyadong tala ng araw-araw o buwanang benta ng tindahan o bodega.',
            whereToObtainFil: 'POS system reports o BIR-registered books of accounts.',
        },
        {
            id: 'ind_ret_purchase',
            title: 'Purchase Journals at Supplier Invoices',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Mga resibo mula sa mga supplier upang patunayan ang halaga ng pinamiling paninda.',
            whereToObtainFil: 'Accounting records at file ng mga supplier receipts.',
        },
        {
            id: 'ind_ret_inventory',
            title: 'Inventory Records at Stock Count Reports',
            level: 'Karagdagang sumusuportang dokumento',
            descriptionFil: 'Nagpapakita ng halaga ng natitirang paninda at posibleng pagbagal ng benta.',
            whereToObtainFil: 'Warehouse o store physical inventory count.',
        },
        {
            id: 'ind_ret_recon',
            title: 'Sales Reconciliation at Accounts Receivable/Payable Schedules',
            level: 'Karagdagang sumusuportang dokumento',
            descriptionFil: 'Pagtutugma ng deklaradong benta laban sa mga natitirang pautang at utang sa supplier.',
            whereToObtainFil: 'Bookkeeper o accountant ng negosyo.',
        },
    ],
    'Propesyonal na Serbisyo': [
        {
            id: 'ind_prof_contracts',
            title: 'Service Contracts at Billing Statements',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Nagpapatunay ng mga kasunduan at aktwal na sinisingil na bayad sa mga kliyente.',
            whereToObtainFil: 'Kopya ng mga pinirmahang kontrata at billing file.',
        },
        {
            id: 'ind_prof_fees',
            title: 'Professional Fee Records at Collection Reports',
            level: 'Karagdagang sumusuportang dokumento',
            descriptionFil: 'Talaan ng nakolektang professional fees laban sa mga hindi pa nababayarang singil.',
            whereToObtainFil: 'Cash receipts book at bank deposit records.',
        },
        {
            id: 'ind_prof_clients',
            title: 'Client Transaction Schedules at Expense Records',
            level: 'Karagdagang sumusuportang dokumento',
            descriptionFil: 'Buod ng bawat transaksiyon ng kliyente at mga operasyonal na gastos.',
            whereToObtainFil: 'Bookkeeping ledger at resibo ng mga gastos.',
        },
        {
            id: 'ind_prof_prc',
            title: 'Relevant Professional Registration or Accreditation (hal. PRC ID)',
            level: 'Kinakailangan lamang kung naaangkop',
            descriptionFil: 'Nagpapatunay ng propesyonal na pagkakakilanlan o lisensiya ng aplikante.',
            whereToObtainFil: 'Professional Regulation Commission (PRC) o kaukulang ahensiya.',
        },
    ],
    Pagmamanupaktura: [
        {
            id: 'ind_mfg_inv',
            title: 'Raw Material, Work-in-Process, at Finished Goods Inventory',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Kompletong tala ng imbentaryo sa iba’t ibang yugto ng pagmamanupaktura.',
            whereToObtainFil: 'Factory inventory system at year-end schedules.',
        },
        {
            id: 'ind_mfg_cogm',
            title: 'Cost of Goods Manufactured Schedules at Production Cost Statements',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Nagpapakita ng direktang materyales, sahod, at factory overhead.',
            whereToObtainFil: 'Cost accounting records ng kompanya.',
        },
        {
            id: 'ind_mfg_prod',
            title: 'Production Reports at Machinery/Equipment Records',
            level: 'Karagdagang sumusuportang dokumento',
            descriptionFil: 'Tala ng produksiyon at listahan ng mga makinarya para sa pagtatasa ng ari-arian.',
            whereToObtainFil: 'Plant operations at fixed asset schedule.',
        },
        {
            id: 'ind_mfg_invoices',
            title: 'Supplier and Customer Invoices',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Opisyal na dokumento ng pagbili ng hilaw na materyales at pagbenta ng yaring produkto.',
            whereToObtainFil: 'Sales at purchasing department files.',
        },
    ],
    Konstruksyon: [
        {
            id: 'ind_con_contracts',
            title: 'Construction Contracts at Subcontractor Agreements',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Mga kontrata sa proyekto na nagpapakita ng presyo, saklaw, at mga subcontractor.',
            whereToObtainFil: 'Legal o project management files.',
        },
        {
            id: 'ind_con_billing',
            title: 'Progress Billings at Project Accomplishment Reports',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Nagpapakita ng porsiyento ng natapos na proyekto at tamang panahon ng pagkilala sa kita.',
            whereToObtainFil: 'Engineering department at billing records.',
        },
        {
            id: 'ind_con_retention',
            title: 'Retention Money Schedules at Accounts Receivable Schedules',
            level: 'Karagdagang sumusuportang dokumento',
            descriptionFil: 'Tala ng mga pondong naka-hold pa ng kliyente at mga hindi pa nakokolektang bayad.',
            whereToObtainFil: 'Accounting schedule ng mga proyekto.',
        },
        {
            id: 'ind_con_materials',
            title: 'Materials Purchase Records at Project Expense Breakdowns',
            level: 'Karagdagang sumusuportang dokumento',
            descriptionFil: 'Mga resibo ng semento, bakal, at gastos sa paggawa para sa bawat proyekto.',
            whereToObtainFil: 'Project cost ledger.',
        },
    ],
    'Akomodasyon at Panuluyan': [
        {
            id: 'ind_acc_occ',
            title: 'Occupancy Reports at Booking Summaries',
            level: 'Karagdagang sumusuportang dokumento',
            descriptionFil: 'Nagpapakita ng aktwal na antas ng okupasyon at posibleng pagbaba ng bisita.',
            whereToObtainFil: 'Property management system (PMS) o front-desk logs.',
        },
        {
            id: 'ind_acc_billing',
            title: 'Guest Billing Records at Room Revenue Schedules',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Opisyal na tala ng kita mula sa mga kuwarto at singil sa bisita.',
            whereToObtainFil: 'Accounting department ng hotel o resort.',
        },
        {
            id: 'ind_acc_ota',
            title: 'Online Booking Platform Statements (hal. Agoda, Airbnb, Booking.com)',
            level: 'Kinakailangan lamang kung naaangkop',
            descriptionFil: 'Nagpapatunay ng mga benta at komisyon mula sa mga online travel platforms.',
            whereToObtainFil: 'Merchant dashboard ng kaukulang booking platform.',
        },
        {
            id: 'ind_acc_fb',
            title: 'Food and Beverage Sales Records at Operating Expense Records',
            level: 'Kinakailangan lamang kung naaangkop',
            descriptionFil: 'Karagdagang tala kung may kainan o serbisyong pagkain sa loob ng pasilidad.',
            whereToObtainFil: 'POS at accounting ledger ng pasilidad.',
        },
    ],
    'Pagkain at Inumin': [
        {
            id: 'ind_fb_sales',
            title: 'Daily Sales Summaries at POS Reports',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Buod ng pang-araw-araw na benta mula sa cash register o POS.',
            whereToObtainFil: 'BIR-accredited POS Z-reading reports.',
        },
        {
            id: 'ind_fb_inv',
            title: 'Food Inventory, Purchase Invoices, at Cost of Sales Schedules',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Tala ng biniling sangkap at halaga ng mga naibentang pagkain.',
            whereToObtainFil: 'Kitchen inventory at supplier receipts.',
        },
        {
            id: 'ind_fb_delivery',
            title: 'Delivery Platform Sales Reports (hal. GrabFood, foodpanda)',
            level: 'Kinakailangan lamang kung naaangkop',
            descriptionFil: 'Payout statements na nagpapakita ng gross sales at platform commissions.',
            whereToObtainFil: 'Merchant portal ng delivery partner.',
        },
        {
            id: 'ind_fb_spoilage',
            title: 'Waste and Spoilage Records',
            level: 'Kinakailangan lamang kung naaangkop',
            descriptionFil: 'Nagpapatunay ng pagkalugi dahil sa nasirang pagkain o imbentaryo.',
            whereToObtainFil: 'Daily kitchen wastage log.',
        },
    ],
    'Transportasyon at Logistics': [
        {
            id: 'ind_tr_trips',
            title: 'Trip and Delivery Records at Proof of Service',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Waybills, delivery receipts, at trip tickets na nagpapatunay ng biyahe.',
            whereToObtainFil: 'Dispatch office at operations file.',
        },
        {
            id: 'ind_tr_freight',
            title: 'Freight Billing Documents at Customer Contracts',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Mga kontrata at singil sa paghahatid ng kargamento.',
            whereToObtainFil: 'Billing department ng logistics company.',
        },
        {
            id: 'ind_tr_fuel',
            title: 'Fuel Expense Schedules at Vehicle Maintenance Records',
            level: 'Karagdagang sumusuportang dokumento',
            descriptionFil: 'Mga resibo ng krudo, toll, at pagkukumpuni ng mga sasakyan.',
            whereToObtainFil: 'Fleet management logs at resibo ng gastos.',
        },
        {
            id: 'ind_tr_vehicles',
            title: 'Vehicle Inventory (OR/CR at Asset Schedule)',
            level: 'Karagdagang sumusuportang dokumento',
            descriptionFil: 'Listahan ng mga sasakyan ng negosyo at kasalukuyang halaga nito.',
            whereToObtainFil: 'Asset register at LTO registration copies.',
        },
    ],
    'Kalusugan at Serbisyong Medikal': [
        {
            id: 'ind_med_billing',
            title: 'Service Billing Records at Collection Reports',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Tala ng mga singil sa pasyente at aktwal na nakolektang bayad.',
            whereToObtainFil: 'Clinic o hospital billing system.',
        },
        {
            id: 'ind_med_fees',
            title: 'Professional Fee Schedules',
            level: 'Karagdagang sumusuportang dokumento',
            descriptionFil: 'Paghihiwalay ng kita ng klinika at kita ng mga doktor.',
            whereToObtainFil: 'Accounting department ng klinika.',
        },
        {
            id: 'ind_med_inv',
            title: 'Medical Supply Inventory, Equipment Records, at Purchase Invoices',
            level: 'Karagdagang sumusuportang dokumento',
            descriptionFil: 'Tala ng gamot, kagamitang medikal, at mga resibo mula sa supplier.',
            whereToObtainFil: 'Pharmacy/supply log at fixed asset list.',
        },
    ],
    'Edukasyon at Pagsasanay': [
        {
            id: 'ind_edu_enroll',
            title: 'Enrollment Records at Tuition Billing Schedules',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Listahan ng mga estudyante at kaukulang matrikula bawat semestre.',
            whereToObtainFil: 'Registrar at accounting office ng paaralan.',
        },
        {
            id: 'ind_edu_collect',
            title: 'Collection Reports at Learning Service Revenue Records',
            level: 'Karagdagang sumusuportang dokumento',
            descriptionFil: 'Tala ng aktwal na bayad at mga diskwento o scholarship.',
            whereToObtainFil: 'Cashier at financial records ng paaralan.',
        },
        {
            id: 'ind_edu_contracts',
            title: 'Training Contracts at Expense Schedules',
            level: 'Kinakailangan lamang kung naaangkop',
            descriptionFil: 'Mga kasunduan sa pagsasanay at gastos sa mga guro o pasilidad.',
            whereToObtainFil: 'Administration files ng training center.',
        },
    ],
    'Real Estate at Paupahang Negosyo': [
        {
            id: 'ind_re_lease',
            title: 'Lease Contracts at Rental Schedules',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Mga pinirmahang kontrata ng upa at iskedyul ng buwanang singilin.',
            whereToObtainFil: 'Property administration office.',
        },
        {
            id: 'ind_re_ownership',
            title: 'Property Ownership Records (TCT / CCT / Tax Declaration)',
            level: 'Karagdagang sumusuportang dokumento',
            descriptionFil: 'Nagpapatunay ng pagmamay-ari ng lupa o gusali para sa tamang pagtatasa ng ari-arian.',
            whereToObtainFil: 'Registry of Deeds o City/Municipal Assessor’s Office.',
        },
        {
            id: 'ind_re_reports',
            title: 'Rental Collection Reports, Property Expense Schedules, at Sale/Lease Transaction Records',
            level: 'Karagdagang sumusuportang dokumento',
            descriptionFil: 'Nagpapakita ng aktwal na nakolektang upa, hindi nabayarang upa, at gastos sa pagpapanatili.',
            whereToObtainFil: 'Accounting ledger ng real estate business.',
        },
    ],
    'Information Technology at Digital Services': [
        {
            id: 'ind_it_contracts',
            title: 'Client Service Agreements at Software Service Billing Records',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Mga kontrata sa kliyente at tala ng paniningil sa mga serbisyong IT.',
            whereToObtainFil: 'Client management system at invoicing archive.',
        },
        {
            id: 'ind_it_subs',
            title: 'Subscription Revenue Reports at Platform Transaction Summaries',
            level: 'Karagdagang sumusuportang dokumento',
            descriptionFil: 'Buod ng kita mula sa SaaS subscriptions o digital platforms.',
            whereToObtainFil: 'Billing dashboard at platform analytics.',
        },
        {
            id: 'ind_it_gateway',
            title: 'Payment Gateway Statements at Operating Expense Schedules',
            level: 'Karagdagang sumusuportang dokumento',
            descriptionFil: 'Pahayag mula sa PayMongo, Stripe, PayPal, o bangko at gastos sa server/software.',
            whereToObtainFil: 'Payment gateway merchant dashboard at accounting records.',
        },
    ],
    'Iba pang Industriya': [
        {
            id: 'ind_other_sales',
            title: 'Pangunahing Talaan ng Benta, Resibo, at Kontrata ng Negosyo',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Mga dokumentong nagpapatunay sa operasyon at kita ng iyong tiyak na industriya.',
            whereToObtainFil: 'Opisyal na bookkeeping at operational files ng negosyo.',
        },
        {
            id: 'ind_other_exp',
            title: 'Talaan ng mga Gastos at Imbentaryo (kung naaangkop)',
            level: 'Kinakailangan lamang kung naaangkop',
            descriptionFil: 'Sumusuportang talaan ng mga gastusin o ari-arian ng negosyo.',
            whereToObtainFil: 'Accounting records ng negosyo.',
        },
    ],
};
const FILING_GUIDE_STEPS = [
    {
        step: 1,
        title: 'Suriin ang Paunang Pagsusuri at Napiling Legal na Batayan',
        description: 'Tiyaking malinaw kung ang iyong aplikasyon ay nakabatay lamang sa iisang prinsipal na batayan (Doubtful Validity o Financial Incapacity) at walang naaangkop na eksepsiyon.',
    },
    {
        step: 2,
        title: 'Tipunin ang Lahat ng Pangunahin at Sumusuportang Dokumento',
        description: 'Ihanda ang mga nakalistang dokumento sa iyong personalized checklist, kabilang ang mga mandatory affidavits at financial schedules kung kinakailangan.',
    },
    {
        step: 3,
        title: 'Ihanda ang Nakasulat na Alok (Written Offer for Compromise) at Paliwanag',
        description: 'Gumawa ng pormal na liham na nagsasaad ng mga pangyayari, legal na batayan sa ilalim ng Section 204(A) NIRC at RR No. 30-2002, at ang eksaktong halagang iniaalok.',
    },
    {
        step: 4,
        title: 'Kumpirmahin ang Tamang Tanggapan ng BIR at Awtoridad na Mag-aapruba',
        description: 'I-verify sa iyong RDO (hal. RDO No. 59 Lipa City) ang tamang receiving section. Ang pag-apruba ay hindi laging nasa lokal na RDO lamang—nakasalalay ito sa statutory approval structure ng Regional Evaluation Board (REB) o National Evaluation Board (NEB) sa ilalim ng RR No. 8-2004.',
        legalNote: 'RR No. 8-2004 / RR No. 30-2002',
    },
    {
        step: 5,
        title: 'Beripikahin ang Minimum na Halaga ng Compromise',
        description: 'Tiyaking tama ang pagkalkula para sa bawat uri ng buwis at panahon ng assessment gamit ang naaangkop na porsiyento (10%, 20%, o 40% ng basic assessed tax).',
    },
    {
        step: 6,
        title: 'Bayaran nang Buo ang Halagang Iniaalok sa Oras ng Pagsusumite',
        description: 'Alinsunod sa RR No. 9-2013, ang buong halagang iniaalok ay dapat bayaran agad upon filing sa Authorized Agent Bank (AAB) o Revenue Collection Officer gamit ang kaukulang payment form. Hindi ipoproseso ang aplikasyon nang walang buong bayad.',
        legalNote: 'RR No. 9-2013',
    },
    {
        step: 7,
        title: 'Isumite ang Aplikasyon at Kumpletong Dokumento sa Tamang Tanggapan ng BIR',
        description: 'Ipasa ang aplikasyon kasama ang opisyal na patunay ng pagbabayad at lahat ng kalakip na ebidensiya sa receiving unit ng RDO o kaukulang tanggapan ng BIR.',
    },
    {
        step: 8,
        title: 'Kumuha ng Opisyal na Patunay ng Pagtanggap (Receiving Copy / Acknowledgement)',
        description: 'Tiyaking may stamp ng BIR receiving unit ang iyong kopya ng liham at checklist kasama ang petsa ng pagtanggap. Itago ang buong kopya ng aplikasyon at resibo ng bayad.',
    },
    {
        step: 9,
        title: 'Tumugon sa Mga Hiling para sa Karagdagang Dokumento',
        description: 'Maging handa kung hihingi ang evaluating officer ng karagdagang paliwanag, reconciliation schedule, o beripikasyon ng bank waiver.',
    },
    {
        step: 10,
        title: 'Subaybayan ang Estado ng Aplikasyon sa Tamang Channel ng BIR',
        description: 'Makipag-ugnayan sa Collection o Assessment Section ng iyong RDO upang malaman ang progreso ng evaluation ng REB o NEB.',
    },
    {
        step: 11,
        title: 'Hintayin ang Opisyal na Desisyon ng BIR',
        description: 'Kung maaprubahan, ilalabas ang Certificate of Availment. Kung hindi maaprubahan, ang halagang ibinayad upon filing ay ibabawas sa iyong kabuuang natitirang pananagutan sa buwis (RR No. 9-2013).',
    },
];
const FAQ_ITEMS = [
    {
        question: 'Ano ang Compromise Settlement?',
        answer: 'Ang BIR Compromise Settlement ay isang legal na remedyo sa ilalim ng Section 204(A) ng National Internal Revenue Code (NIRC) at RR No. 30-2002 kung saan maaaring bayaran ng kwalipikadong nagbabayad ng buwis ang isang pananagutan sa halagang mas mababa kaysa sa buong assessed liability, kapag may makatwirang batayan sa batas at aprubado ng BIR.',
        legalBasis: 'Section 204(A), NIRC; RR No. 30-2002',
    },
    {
        question: 'Ano ang pagkakaiba ng dalawang legal na batayan?',
        answer: 'Sa Doubtful Validity, kinukuwestiyon ang mismong legal o factual na pagiging wasto ng assessment ng BIR (hal. arbitrary assessment, depektibong notice, o maling kuwenta na may dokumentadong ebidensiya). Sa Financial Incapacity, kinikilala ang buwis ngunit may sapat na ebidensiyang pinansiyal na walang kakayahan ang taxpayer na magbayad nang buo (hal. negative net worth, dissolution, o >=50% capital impairment). Isang pangunahing batayan lamang ang maaaring gamitin sa isang aplikasyon.',
        legalBasis: 'RR No. 30-2002, Section 3',
    },
    {
        question: 'Sino ang maaaring mag-apply?',
        answer: 'Maaaring mag-apply ang mga indibidwal at hindi-indibidwal na nagbabayad ng buwis (tulad ng korporasyon, partnership, o cooperative) na may kwalipikadong tax liability (hal. delinquent account, pending administrative protest, civil/collection case) at pumapasa sa mga kondisyon ng Section 2 at Section 3 ng RR No. 30-2002.',
        legalBasis: 'RR No. 30-2002, Sections 2 & 3',
    },
    {
        question: 'Ano ang mga kasong hindi maaaring isailalim?',
        answer: 'Hindi karaniwang pinapayagan ang mga kaso ng withholding tax (maliban kung may tiyak na legal na dudang sumasaklaw sa obligasyong mag-withhold), mga assessment na may natuklasang pandaraya (fraud), mga kasong kriminal na naisampa na sa hukuman, mga kasong may pinal nang hatol ng hukuman, at iba pang kasong hayagang ibinubukod ng batas at regulasyon.',
        legalBasis: 'RR No. 30-2002, Section 2',
    },
    {
        question: 'Paano kinakalkula ang compromise amount?',
        answer: 'Kinakalkula ito sa bawat uri ng buwis at panahon ng assessment gamit ang pormulang: Minimum Compromise Amount = Basic Assessed Tax × Applicable Minimum Rate. Sa Doubtful Validity, ang minimum rate ay 40%. Sa Financial Incapacity, ito ay 10%, 20%, o 40% depende sa tiyak na kategorya sa Section 4 ng RR No. 30-2002. Hindi isinasama ang surcharge at interest maliban kung ang assessment ay binubuo lamang ng increments.',
        legalBasis: 'RR No. 30-2002, Section 4',
    },
    {
        question: 'Kailan kailangang magbayad?',
        answer: 'Sa ilalim ng Revenue Regulations No. 9-2013, ang buong halagang iniaalok sa compromise settlement ay dapat bayaran agad sa oras ng pagsusumite (upon filing) ng aplikasyon. Hindi ipoproseso ng BIR ang aplikasyon kung walang patunay ng buong bayad ng iniaalok na halaga.',
        legalBasis: 'RR No. 9-2013',
    },
    {
        question: 'Ano ang mangyayari kung hindi maaprubahan?',
        answer: 'Kung hindi maaprubahan ng BIR, REB, o NEB ang iyong aplikasyon para sa compromise settlement, hindi mawawala ang perang iyong ibinayad—ito ay awtomatikong ibabawas mula sa iyong kabuuang natitirang pananagutan sa buwis alinsunod sa RR No. 9-2013.',
        legalBasis: 'RR No. 9-2013',
    },
    {
        question: 'Saan isusumite ang aplikasyon?',
        answer: 'Isinusumite ang aplikasyon at mga dokumento sa Revenue District Office (RDO) o tanggapan ng BIR kung saan nakarehistro ang taxpayer o kung saan nakabinbin ang assessment (hal. BIR RDO No. 59 sa Lipa City). Gayunpaman, ang pinal na pag-apruba ay nakasalalay sa Evaluation Board (REB o NEB) alinsunod sa RR No. 8-2004.',
        legalBasis: 'RR No. 30-2002 & RR No. 8-2004',
    },
    {
        question: 'Ano ang gagawin kung kulang ang dokumento?',
        answer: 'Huwag munang magsumite kung kulang ang pangunahing dokumentong hinihingi ng BIR dahil maaari itong maging dahilan ng pagkaantala o pagtanggi. Gamitin ang personalized checklist ng TaxSettle upang makita kung saan kukunin ang bawat dokumento at makipag-ugnayan sa iyong RDO bago mag-file.',
        legalBasis: 'RR No. 30-2002, Section 5',
    },
];


const BIR_FORM_CATEGORIES = [
    { index: 1, label: '1. Mga Form para sa Aplikasyon at Legal na Remedyo' },
    { index: 2, label: '2. Mga Form para sa Income Tax' },
    { index: 3, label: '3. Mga Form para sa VAT at Percentage Tax' },
    { index: 4, label: '4. Mga Form para sa Excise Tax, kung naaangkop' },
    {
        index: 5,
        label: '5. Mga Form para sa Withholding Tax (para sa reference at pagsusuri lamang kung hindi eligible sa compromise)',
    },
    { index: 6, label: '6. Mga Form para sa Documentary Stamp Tax' },
    { index: 7, label: '7. Mga Form para sa Pagbabayad' },
    { index: 8, label: '8. Iba Pang Kaugnay na BIR Forms' },
];
const BIR_FORMS_LIBRARY = [
    // Category 1: Application & Legal Remedies
    {
        id: 'form_written_offer',
        formNumber: 'Written Offer / Application',
        officialTitle: 'Written Application / Offer for Compromise Settlement',
        filipinoDescription: 'Pormal na nakasulat na aplikasyon at alok ng kompromiso. Walang nakatakdang iisang numbered BIR application form ang RR No. 30-2002 para sa mismong liham-aplikasyon.',
        purposeFil: 'Nagpapaliwanag ng mga pangyayari, legal na batayan (Doubtful Validity o Financial Incapacity), at iniaalok na halaga.',
        applicableTaxpayer: 'Lahat ng uri ng nagbabayad ng buwis',
        applicableTaxType: 'Lahat ng saklaw na internal revenue tax',
        whenNeededFil: 'Pangunahing kailangan sa unang pagsusumite ng aplikasyon.',
        requirementType: 'Mandatory',
        categoryIndex: 1,
        categoryLabel: '1. Mga Form para sa Aplikasyon at Legal na Remedyo',
        verificationStatus: 'Beripikadong Opisyal na Form',
        isDirectPdf: false,
        sourceName: 'RR No. 30-2002 (Walang downloadable template sa website ng BIR)',
        lastVerifiedDate: 'Mayo 2026',
    },
    {
        id: 'form_bank_waiver',
        formNumber: 'Written Waiver (Sec. 5)',
        officialTitle: 'Written Waiver of Secrecy of Bank Deposits (RA No. 1405)',
        filipinoDescription: 'Nakasulat na pahintulot upang masuri ng BIR ang mga bank deposit bilang patunay ng Financial Incapacity alinsunod sa Section 5 ng RR No. 30-2002.',
        purposeFil: 'Kinakailangan sa lahat ng aplikasyong nakabatay sa Financial Incapacity.',
        applicableTaxpayer: 'Indibidwal at Korporasyon na nag-a-apply sa Financial Incapacity',
        applicableTaxType: 'Lahat ng saklaw na buwis',
        whenNeededFil: 'Kapag ang napiling batayan ay Financial Incapacity.',
        requirementType: 'Conditional',
        categoryIndex: 1,
        categoryLabel: '1. Mga Form para sa Aplikasyon at Legal na Remedyo',
        verificationStatus: 'Beripikadong Opisyal na Form',
        isDirectPdf: false,
        sourceName: 'RR No. 30-2002, Sec. 5 (Walang downloadable template sa website ng BIR)',
        lastVerifiedDate: 'Mayo 2026',
    },
    // Category 7: Payment Forms (verified 0605 & 0608)
    {
        id: 'form_0605',
        formNumber: 'BIR Form No. 0605',
        officialTitle: 'Payment Form',
        filipinoDescription: 'Pangkalahatang form ng pagbabayad ng BIR para sa mga buwis, deficiency assessment, o bayaring hindi nangangailangan ng hiwalay na tax return.',
        purposeFil: 'Ginagamit sa pagbabayad ng deficiency tax, delinquency account, o itinakdang bayad kung hindi hiwalay na compromise-specific form ang iniatas ng tanggapan ng BIR.',
        applicableTaxpayer: 'Indibidwal at Hindi-Indibidwal na nagbabayad ng buwis',
        applicableTaxType: 'Lahat ng internal revenue taxes',
        whenNeededFil: 'Sa pagbabayad ng deficiency/delinquency assessments alinsunod sa tagubilin ng receiving RDO.',
        requirementType: 'Conditional',
        categoryIndex: 7,
        categoryLabel: '7. Mga Form para sa Pagbabayad',
        verificationStatus: 'Beripikadong Opisyal na Form',
        officialDownloadUrl: OFFICIAL_BIR_LINKS.paymentForms,
        isDirectPdf: false,
        sourceName: 'BIR Official Forms Directory (Payment Forms)',
        lastVerifiedDate: 'Mayo 2026',
    },
    {
        id: 'form_0608',
        formNumber: 'BIR Form No. 0608',
        officialTitle: 'Payment Form for Compromise Settlement',
        filipinoDescription: 'Espesyal na payment form para sa pagbabayad ng alok na compromise settlement alinsunod sa regulasyon ng BIR.',
        purposeFil: 'Tiyaking makumpirma sa RDO Collection Section kung BIR Form 0608 o BIR Form 0605 ang kasalukuyang gagamitin para sa pagbabayad upon filing sa ilalim ng RR No. 9-2013.',
        applicableTaxpayer: 'Aplikante ng Compromise Settlement',
        applicableTaxType: 'Saklaw na internal revenue taxes',
        whenNeededFil: 'Sa oras ng pagbabayad ng compromise offer upon filing (RR No. 9-2013).',
        requirementType: 'Conditional',
        categoryIndex: 7,
        categoryLabel: '7. Mga Form para sa Pagbabayad',
        verificationStatus: 'May Kondisyong Gagamitin',
        isDirectPdf: false,
        sourceName: 'Hindi matatagpuan sa kasalukuyang BIR Forms Directory — beripikahin sa RDO kung BIR Form 0605 ang gagamitin',
        lastVerifiedDate: 'Mayo 2026',
    },
    // Category 2: Income Tax Forms
    {
        id: 'form_1701',
        formNumber: 'BIR Form No. 1701 / 1701A',
        officialTitle: 'Annual Income Tax Return for Individuals (Self-Employed / Professionals)',
        filipinoDescription: 'Taunang Income Tax Return para sa mga indibidwal na may negosyo o propesyon.',
        purposeFil: 'Sumusuporta sa Income Tax assessment verification at patunay ng kita o pagkalugi.',
        applicableTaxpayer: 'Indibidwal / Sole Proprietor / Professional',
        applicableTaxType: 'Income Tax',
        whenNeededFil: 'Kapag may Income Tax assessment o patunay ng kawalan/pagbaba ng kita.',
        requirementType: 'Conditional',
        categoryIndex: 2,
        categoryLabel: '2. Mga Form para sa Income Tax',
        verificationStatus: 'Beripikadong Opisyal na Form',
        officialDownloadUrl: OFFICIAL_BIR_LINKS.incomeTaxForms,
        isDirectPdf: false,
        sourceName: 'BIR Official Forms Directory (Income Tax)',
        lastVerifiedDate: 'Mayo 2026',
    },
    {
        id: 'form_1702rt',
        formNumber: 'BIR Form No. 1702-RT / 1702-EX / 1702-MX',
        officialTitle: 'Annual Income Tax Return for Corporations, Partnerships and Other Non-Individual Taxpayers',
        filipinoDescription: 'Taunang Income Tax Return para sa mga korporasyon, partnership, at iba pang hindi-indibidwal na entidad.',
        purposeFil: 'Sumusuporta sa corporate assessment verification, financial incapacity, at capital impairment.',
        applicableTaxpayer: 'Korporasyon, Partnership, Cooperative',
        applicableTaxType: 'Income Tax',
        whenNeededFil: 'Para sa mga korporasyon o non-individual entities na may Income Tax o Financial Incapacity claim.',
        requirementType: 'Conditional',
        categoryIndex: 2,
        categoryLabel: '2. Mga Form para sa Income Tax',
        verificationStatus: 'Beripikadong Opisyal na Form',
        officialDownloadUrl: OFFICIAL_BIR_LINKS.incomeTaxForms,
        isDirectPdf: false,
        sourceName: 'BIR Official Forms Directory (Income Tax)',
        lastVerifiedDate: 'Mayo 2026',
    },
    // Category 3: VAT & Percentage Tax
    {
        id: 'form_2550q',
        formNumber: 'BIR Form No. 2550Q',
        officialTitle: 'Quarterly Value-Added Tax Return',
        filipinoDescription: 'Quarterly VAT Return na nagtatala ng output VAT, input VAT, at nabayarang VAT.',
        purposeFil: 'Ebidensiya para sa mga VAT assessment disputes o omitted tax credits/payments.',
        applicableTaxpayer: 'VAT-registered Taxpayers',
        applicableTaxType: 'Value-Added Tax (VAT)',
        whenNeededFil: 'Kapag ang saklaw na assessment ay Value-Added Tax (VAT).',
        requirementType: 'Conditional',
        categoryIndex: 3,
        categoryLabel: '3. Mga Form para sa VAT at Percentage Tax',
        verificationStatus: 'Beripikadong Opisyal na Form',
        officialDownloadUrl: OFFICIAL_BIR_LINKS.vatForms,
        isDirectPdf: false,
        sourceName: 'BIR Official Forms Directory (VAT)',
        lastVerifiedDate: 'Mayo 2026',
    },
    {
        id: 'form_2551q',
        formNumber: 'BIR Form No. 2551Q',
        officialTitle: 'Quarterly Percentage Tax Return',
        filipinoDescription: 'Quarterly Percentage Tax Return para sa mga non-VAT registered na negosyo.',
        purposeFil: 'Sumusuporta sa pagsusuri ng Percentage Tax assessment at patunay ng mga naunang bayad.',
        applicableTaxpayer: 'Non-VAT Individual o Corporate Taxpayers',
        applicableTaxType: 'Percentage Tax',
        whenNeededFil: 'Kapag ang assessment ay tumutukoy sa Percentage Tax.',
        requirementType: 'Conditional',
        categoryIndex: 3,
        categoryLabel: '3. Mga Form para sa VAT at Percentage Tax',
        verificationStatus: 'Beripikadong Opisyal na Form',
        officialDownloadUrl: OFFICIAL_BIR_LINKS.percentageTaxForms,
        isDirectPdf: false,
        sourceName: 'BIR Official Forms Directory (Percentage Tax)',
        lastVerifiedDate: 'Mayo 2026',
    },
    // Category 4: Excise Tax
    {
        id: 'form_2200',
        formNumber: 'BIR Form No. 2200 Series',
        officialTitle: 'Excise Tax Returns (2200-A, 2200-P, 2200-T, 2200-M, 2200-AN)',
        filipinoDescription: 'Mga return para sa Excise Tax depende sa produktong saklaw (alkohol, petrolyo, tabako, mineral, sasakyan).',
        purposeFil: 'Sumusuporta lamang kung ang assessment ay para sa Excise Tax at may legal na batayan.',
        applicableTaxpayer: 'Manufacturers / Importers ng excisable goods',
        applicableTaxType: 'Excise Tax',
        whenNeededFil: 'Kapag Excise Tax ang uri ng buwis sa assessment.',
        requirementType: 'Conditional',
        categoryIndex: 4,
        categoryLabel: '4. Mga Form para sa Excise Tax, kung naaangkop',
        verificationStatus: 'May Kondisyong Gagamitin',
        officialDownloadUrl: OFFICIAL_BIR_LINKS.exciseTaxForms,
        isDirectPdf: false,
        sourceName: 'BIR Official Forms Directory (Excise Tax)',
        lastVerifiedDate: 'Mayo 2026',
    },
    // Category 5: Withholding Tax (Reference only)
    {
        id: 'form_1601eq',
        formNumber: 'BIR Form No. 1601-EQ / 1601-C',
        officialTitle: 'Quarterly / Monthly Remittance Return of Creditable & Compensation Withholding Taxes',
        filipinoDescription: 'PAALALA: Para sa reference at pagsusuri lamang. Ang withholding tax ay karaniwang HINDI eligible sa compromise maliban kung may tiyak na legal na dudang sumasaklaw sa obligasyong mag-withhold.',
        purposeFil: 'Ginagamit sa pagsusuri ng withholding tax assessment kung iginigiit ang statutory exception.',
        applicableTaxpayer: 'Withholding Agents',
        applicableTaxType: 'Withholding Tax (Restricted)',
        whenNeededFil: 'Para sa reference lamang kung sinusuri ang withholding tax exception.',
        requirementType: 'Supplementary',
        categoryIndex: 5,
        categoryLabel: '5. Mga Form para sa Withholding Tax (para sa reference at pagsusuri lamang kung hindi eligible sa compromise)',
        verificationStatus: 'May Kondisyong Gagamitin',
        officialDownloadUrl: OFFICIAL_BIR_LINKS.withholdingTaxForms,
        isDirectPdf: false,
        sourceName: 'BIR Official Forms Directory (Withholding Tax)',
        lastVerifiedDate: 'Mayo 2026',
    },
    // Category 6: Documentary Stamp Tax
    {
        id: 'form_2000',
        formNumber: 'BIR Form No. 2000 / 2000-OT',
        officialTitle: 'Documentary Stamp Tax Declaration / Return',
        filipinoDescription: 'Deklarasyon at pagbabayad ng Documentary Stamp Tax (DST) para sa mga instrumento at transaksiyon.',
        purposeFil: 'Sumusuporta sa DST assessment disputes o patunay ng nakaraang bayad.',
        applicableTaxpayer: 'Mga partidong saklaw ng DST',
        applicableTaxType: 'Documentary Stamp Tax',
        whenNeededFil: 'Kapag Documentary Stamp Tax ang nasa assessment.',
        requirementType: 'Conditional',
        categoryIndex: 6,
        categoryLabel: '6. Mga Form para sa Documentary Stamp Tax',
        verificationStatus: 'Beripikadong Opisyal na Form',
        officialDownloadUrl: OFFICIAL_BIR_LINKS.dstForms,
        isDirectPdf: false,
        sourceName: 'BIR Official Forms Directory (DST)',
        lastVerifiedDate: 'Mayo 2026',
    },
    // Category 8: Other related & Unverified reference forms
    {
        id: 'form_1905',
        formNumber: 'BIR Form No. 1905',
        officialTitle: 'Application for Registration Information Update / Correction / Cancellation',
        filipinoDescription: 'Form para sa pag-update o pagkansela ng impormasyon ng rehistro (hal. pagtigil ng operasyon o pagsasara ng negosyo).',
        purposeFil: 'Pantulong na dokumento kung ang negosyo ay huminto sa operasyon o nasa proseso ng pagsasara.',
        applicableTaxpayer: 'Lahat ng nakarehistrong nagbabayad ng buwis',
        applicableTaxType: 'Lahat ng uri ng buwis',
        whenNeededFil: 'Kung ang batayan ng Financial Incapacity ay non-operation o pagkalusaw/pagsasara.',
        requirementType: 'Supplementary',
        categoryIndex: 8,
        categoryLabel: '8. Iba Pang Kaugnay na BIR Forms',
        verificationStatus: 'Beripikadong Opisyal na Form',
        officialDownloadUrl: OFFICIAL_BIR_LINKS.formsDirectory,
        isDirectPdf: false,
        sourceName: 'BIR Official Forms Directory',
        lastVerifiedDate: 'Mayo 2026',
    },
    {
        id: 'form_2110_unverified',
        formNumber: 'BIR Form No. 2110 (Reference)',
        officialTitle: 'Historical / Unverified Application Reference Form for Compromise Settlement',
        filipinoDescription: 'HINDI PA BERIPIKADO – PARA SA SANGGUNIAN LAMANG. Nakalista lamang bilang sanggunian at hindi dapat ituring na mandatory o opisyal na kasalukuyang form hangga’t hindi kinukumpirma ng BIR RDO.',
        purposeFil: 'Sanggunian lamang para sa mga lumang administratibong sanggunian ng compromise application.',
        applicableTaxpayer: 'Para sa sanggunian lamang',
        applicableTaxType: 'Hindi nakatakda',
        whenNeededFil: 'Huwag gamitin bilang mandatory requirement nang walang kumpirmasyon ng RDO.',
        requirementType: 'Reference Only',
        categoryIndex: 8,
        categoryLabel: '8. Iba Pang Kaugnay na BIR Forms',
        verificationStatus: 'Hindi Pa Beripikado',
        isDirectPdf: false,
        sourceName: 'Walang aktibong compromise form link sa BIR website (Kailangang i-beripika sa RDO)',
        lastVerifiedDate: 'Hindi pa beripikado',
    },
    {
        id: 'form_aif_unverified',
        formNumber: 'Audited Account Information Form (AIF / 1702 Attachments)',
        officialTitle: 'Account Information Form / Audited Financial Statement Schedules',
        filipinoDescription: 'HINDI PA BERIPIKADO – PARA SA SANGGUNIAN LAMANG. Ang mga detalye ng pormat ng AIF ay maaaring magbago ayon sa pinakabagong eAFS/BIR issuances; beripikahin sa iyong RDO.',
        purposeFil: 'Sumusuporta sa Zero o Negative Net Worth sa ilalim ng Section 5 ng RR No. 30-2002.',
        applicableTaxpayer: 'Korporasyon / Indibidwal na may Audited FS',
        applicableTaxType: 'Income Tax / Financial Incapacity',
        whenNeededFil: 'Reference para sa net worth verification.',
        requirementType: 'Reference Only',
        categoryIndex: 8,
        categoryLabel: '8. Iba Pang Kaugnay na BIR Forms',
        verificationStatus: 'Hindi Pa Beripikado',
        isDirectPdf: false,
        sourceName: 'Walang aktibong standalone download link sa BIR website (Kailangang i-beripika sa RDO)',
        lastVerifiedDate: 'Kailangang i-beripika sa RDO',
    },
];


function computeAdjustedNetWorth(nw) {
    const adjustedAssets = Math.max(0, (Number(nw.rawTotalAssets) || 0) -
        (Number(nw.appraisalIncreaseFixedAssets) || 0) -
        (Number(nw.prepaidExpensesAndDeferredCharges) || 0) -
        (Number(nw.preOperatingExpenses) || 0));
    const adjustedLiabilities = Math.max(0, (Number(nw.rawTotalLiabilities) || 0) -
        (Number(nw.deferredCredits) || 0) -
        (Number(nw.payablesToStockholdersOrOwners) || 0));
    const adjustedNetWorth = adjustedAssets - adjustedLiabilities;
    return {
        adjustedAssets,
        adjustedLiabilities,
        adjustedNetWorth,
    };
}
function getRateForFinancialCategory(category) {
    const found = FINANCIAL_INCAPACITY_CATEGORIES.find((c) => c.id === category);
    return found ? found.ratePercent : null;
}
function getCategoryLabel(category) {
    const found = FINANCIAL_INCAPACITY_CATEGORIES.find((c) => c.id === category);
    return found ? found.label : 'Hindi pa nakatakda ang tiyak na kategorya';
}
function evaluateLegalGrounds(state) {
    var _a;
    const exclusionWarnings = [];
    const restrictionFlags = [];
    const supportingFacts = [];
    const missingEvidence = [];
    const unmetConditions = [];
    const citations = [LEGAL_AUTHORITIES.NIRC_204A];
    // 1. Check Exclusions from Screening & Tax Types
    const hasWithholdingTaxRecord = state.taxRecords.some((r) => r.taxType === 'Withholding Tax (May Espesyal na Restriksyon)');
    if (state.exclusionFollowUp.involvesFraud === 'oo_may_finding') {
        exclusionWarnings.push('May pormal na natuklasang pandaraya (fraud) sa assessment — hindi pinapayagan ang compromise settlement sa ilalim ng Section 2 ng RR No. 30-2002.');
    }
    if (state.exclusionFollowUp.criminalFiledInCourt === 'oo') {
        exclusionWarnings.push('Ang kasong kriminal ay naisampa na sa hukuman — saklaw ito ng mga ipinagbabawal na kaso sa ilalim ng Section 2 ng RR No. 30-2002.');
    }
    if (state.exclusionFollowUp.otherExcludedCase === 'oo') {
        exclusionWarnings.push('May napiling kondisyon na kabilang sa mga hayagang ibinubukod ng batas at regulasyon.');
    }
    if (state.exclusionFollowUp.involvesWithholdingTax === 'oo_walang_duda') {
        exclusionWarnings.push('Ang kasong may kinalaman sa Withholding Tax ay karaniwang EXCLUDED maliban kung may matibay na legal na dudang sumasaklaw sa mismong obligasyong mag-withhold.');
    }
    else if (hasWithholdingTaxRecord &&
        !state.taxRecords.some((r) => r.withholdingExceptionClaimed && (r.withholdingLegalBasis || '').trim().length > 10)) {
        exclusionWarnings.push('May nakatalang Withholding Tax assessment ngunit hindi pa nakasaad ang tiyak na legal na batayang kumukuwestiyon sa obligasyong mag-withhold.');
    }
    if (exclusionWarnings.length > 0) {
        citations.push(LEGAL_AUTHORITIES.RR_30_2002_SEC2);
        return {
            outcomeCode: 'OUTCOME_5_POSSIBLE_EXCLUSION',
            headline: 'POSIBLENG SAKLAW NG EKSEPSIYON O LIMITASYON (OUTCOME 5)',
            selectedGround: 'none',
            selectedGroundLabel: 'Kinakailangan ng Manwal na Beripikasyon sa BIR (Possible Exclusion)',
            applicableRatePercent: null,
            specificCategoryLabel: 'May nakitang limitasyon sa ilalim ng RR No. 30-2002, Section 2',
            supportingFacts: [
                'May mga indikasyon na ang kaso ay maaaring kabilang sa mga kasong hindi pinapayagan o may mahigpit na limitasyon sa compromise settlement.',
            ],
            missingEvidence: [],
            unmetOrUnverifiedConditions: exclusionWarnings,
            exclusionWarnings,
            restrictionFlags,
            recommendedNextSteps: [
                'Itigil muna ang awtomatikong rekomendasyon at makipag-ugnayan nang direkta sa Assessment o Collection Section ng BIR RDO upang beripikahin kung may legal na eksepsiyong naaangkop.',
                'Kung Withholding Tax ang isyu, ihanda ang nakasulat na legal na paliwanag na nagdududa sa mismong obligasyong mag-withhold.',
            ],
            citations,
            requiresManualChoiceBetweenBoth: false,
        };
    }
    // 2. Check Financial Incapacity Restriction Flags
    const fi = state.financialIncapacity;
    if (fi.hasTccOnHandOrTransit === 'oo') {
        restrictionFlags.push('May Tax Credit Certificate (TCC) on hand o in transit — kailangang suriin ng BIR kung magagamit ang TCC sa pagbabayad ng buwis bago pumayag sa Financial Incapacity.');
    }
    if (fi.hasPendingRefundOrTaxCredit === 'oo') {
        restrictionFlags.push('May nakabinbing claim para sa tax refund o tax credit — sa ilalim ng RR No. 30-2002 Sec. 5, kailangan ng sworn statement kung wala o kung paano makaaapekto ang pending claim.');
    }
    if (fi.hasEquityIncreaseProspect === 'oo') {
        restrictionFlags.push('May kasalukuyan o tiyak na kasunduang maaaring magpataas ng equity ng negosyo — nangangailangan ng legal review ng BIR.');
    }
    if (fi.willingBankSecrecyWaiver === 'hindi') {
        restrictionFlags.push('Hindi handang pumirma sa written waiver of bank-deposit secrecy — ito ay mandatory requirement sa lahat ng aplikasyong Financial Incapacity (RR No. 30-2002, Sec. 5).');
    }
    // 3. Evaluate Plausible Doubtful Validity (Rule-based, not point-scoring)
    const dvSelected = state.selectedSituations.some((s) => s.startsWith('dv_'));
    const dv = state.doubtfulValidity;
    const dvHasRecognizedBasis = dv.basisCategory !== '' &&
        (dv.hasMathErrors === 'oo' ||
            dv.wronglyIncludedTransactions === 'oo' ||
            dv.omittedDeductionsOrPayments === 'oo' ||
            dv.reliedOnIncompleteRecords === 'oo' ||
            dv.identifiedLegalOrFactualBasis.trim().length >= 15);
    const dvHasNoticeAndEvidence = dv.receivedFanOrFdda === 'oo' &&
        (dv.hasDocumentaryEvidence === 'oo' || dv.hasDocumentaryEvidence === 'bahagya');
    const dvQualifies = dvSelected && dvHasRecognizedBasis && dvHasNoticeAndEvidence;
    // 4. Evaluate Plausible Financial Incapacity (Rule-based, verified Sec. 4 categories)
    const fiSelected = state.selectedSituations.some((s) => s.startsWith('fi_'));
    const nwCalc = computeAdjustedNetWorth(fi.netWorth);
    let derivedFiCategory = fi.specialCategory;
    if (derivedFiCategory === 'none') {
        if (state.businessProfile.taxpayerType === 'Indibidwal' &&
            state.selectedSituations.includes('fi_no_income')) {
            derivedFiCategory = 'individual_no_income';
        }
        else if (state.businessProfile.operationStatus === 'Pormal nang Nabuwag') {
            derivedFiCategory = 'dissolved_corporation';
        }
        else if (state.businessProfile.operationStatus === 'Idineklarang Insolvent o Bankrupt') {
            derivedFiCategory = 'insolvent_or_bankrupt';
        }
        else if (nwCalc.adjustedNetWorth < 0 && fi.netWorth.rawTotalLiabilities > 0) {
            derivedFiCategory = 'negative_net_worth';
        }
        else if (nwCalc.adjustedNetWorth === 0 &&
            fi.netWorth.rawTotalAssets > 0 &&
            fi.netWorth.rawTotalLiabilities > 0) {
            derivedFiCategory = 'zero_net_worth';
        }
        else if (fi.capitalImpairmentPercent === 'at_least_50') {
            derivedFiCategory = 'capital_impairment_50_plus';
        }
    }
    const fiHasVerifiedCategory = derivedFiCategory !== 'none';
    const fiHasFinancialData = fi.approximateMonthlyIncomeRange !== '' ||
        fi.netWorth.rawTotalAssets > 0 ||
        fi.netWorth.rawTotalLiabilities > 0 ||
        derivedFiCategory === 'individual_no_income' ||
        derivedFiCategory === 'dissolved_corporation' ||
        derivedFiCategory === 'insolvent_or_bankrupt';
    const fiQualifies = fiSelected && fiHasVerifiedCategory && fiHasFinancialData;
    // 5. Insufficient Information Check (Outcome 4)
    if (state.selectedSituations.length === 0 ||
        state.businessProfile.taxpayerType === '' ||
        state.taxRecords.length === 0 ||
        (!dvSelected && !fiSelected)) {
        return {
            outcomeCode: 'OUTCOME_4_INSUFFICIENT_INFO',
            headline: 'HINDI PA SAPAT ANG IMPORMASYON (OUTCOME 4)',
            selectedGround: 'none',
            selectedGroundLabel: 'Kailangang Kumpletuhin ang Pagsusuri',
            applicableRatePercent: null,
            specificCategoryLabel: 'Kulang ang mga pangunahing detalye',
            supportingFacts: [],
            missingEvidence: [
                'Pumili ng kahit isang sitwasyon sa Step 3, kumpletuhin ang uri ng taxpayer at uri ng buwis sa Step 2.',
            ],
            unmetOrUnverifiedConditions: [
                'Hindi pa sapat ang impormasyong ibinigay upang matukoy ang posibleng legal na batayan. Mangyaring kumpletuhin ang mga kinakailangang tanong o humingi ng pagsusuri mula sa kinauukulang tanggapan ng BIR.',
            ],
            exclusionWarnings,
            restrictionFlags,
            recommendedNextSteps: [
                'Bumalik sa nakaraang hakbang at kumpletuhin ang mga nawawalang sagot.',
            ],
            citations,
            requiresManualChoiceBetweenBoth: false,
        };
    }
    // 6. Both Grounds Appear Applicable (Outcome 3) -> Require User Choice
    if (dvQualifies && fiQualifies && state.chosenDualGround === '') {
        citations.push(LEGAL_AUTHORITIES.RR_30_2002_SEC3, LEGAL_AUTHORITIES.RR_30_2002_SEC4);
        return {
            outcomeCode: 'OUTCOME_3_BOTH_NEED_SELECTION',
            headline: 'PAREHONG POSIBLE ANG DALAWANG BATAYAN — PUMILI NG ISA (OUTCOME 3)',
            selectedGround: 'none',
            selectedGroundLabel: 'Kailangang pumili ng IISANG pangunahing batayan',
            applicableRatePercent: null,
            specificCategoryLabel: 'Alin sa dalawang pangunahing dahilan ang nais mong maging batayan ng iyong iisang aplikasyon?',
            supportingFacts: [
                'May mga nakitang impormasyon para sa Doubtful Validity at may sapat ding kategorya sa ilalim ng Financial Incapacity.',
            ],
            missingEvidence: [],
            unmetOrUnverifiedConditions: [
                'Sa iisang aplikasyon ng BIR Compromise Settlement, isang (1) legal na batayan lamang ang maaaring piliin at patunayan.',
            ],
            exclusionWarnings,
            restrictionFlags,
            recommendedNextSteps: [
                'Piliin sa ibaba kung alin sa Doubtful Validity o Financial Incapacity ang mas matibay mong nais gamitin.',
            ],
            citations,
            requiresManualChoiceBetweenBoth: true,
        };
    }
    // Determine final chosen ground if dual
    const finalUseDv = (dvQualifies && !fiQualifies) ||
        (dvQualifies && fiQualifies && state.chosenDualGround === 'doubtful_validity');
    const finalUseFi = (fiQualifies && !dvQualifies) ||
        (dvQualifies && fiQualifies && state.chosenDualGround === 'financial_incapacity');
    // Outcome 1: Potentially Supported by Doubtful Validity
    if (finalUseDv) {
        citations.push(LEGAL_AUTHORITIES.RR_30_2002_SEC3, LEGAL_AUTHORITIES.RR_30_2002_SEC4);
        supportingFacts.push(`May natanggap na opisyal na notice (FAN/FDDA) at may tinukoy na legal/factual na batayan (${dv.basisCategory}).`);
        if (dv.hasMathErrors === 'oo') {
            supportingFacts.push('May tinukoy na pagkakamali sa pagkalkula o arithmetic computation.');
        }
        if (dv.omittedDeductionsOrPayments === 'oo') {
            supportingFacts.push('May mga binayarang buwis o pinapayagang kaltas na hindi naisama.');
        }
        if (dv.wronglyIncludedTransactions === 'oo') {
            supportingFacts.push('May mga transaksiyong naisama o maling inuri bilang taxable.');
        }
        if (dv.hasDocumentaryEvidence === 'bahagya' || dv.availableEvidence.length === 0) {
            missingEvidence.push('Kailangang makumpleto ang mga opisyal na ebidensiyang dokumentaryo (hal. FAN/FDDA, resibo, general ledger, at computation schedule).');
        }
        if (dv.protestFiledOnTime === 'hindi') {
            unmetConditions.push('Hindi nakapagsumite ng protest sa itinakdang panahon — kailangang ipaliwanag kung bakit nananatiling may pagdududa sa bisa ng assessment.');
        }
        return {
            outcomeCode: 'OUTCOME_1_DOUBTFUL_VALIDITY',
            headline: 'PAUNANG RESULTA: POSIBLENG SUPORTADO NG DOUBTFUL VALIDITY (OUTCOME 1)',
            selectedGround: 'doubtful_validity',
            selectedGroundLabel: 'Doubtful Validity of the Assessment',
            applicableRatePercent: 40,
            specificCategoryLabel: 'Doubtful Validity — Minimum Rate: 40% ng Basic Assessed Tax',
            supportingFacts,
            missingEvidence,
            unmetOrUnverifiedConditions: unmetConditions,
            exclusionWarnings,
            restrictionFlags,
            recommendedNextSteps: [
                'Magpatuloy sa Pagkuwenta ng Compromise Amount (Step 4) gamit ang 40% minimum rate ng basic assessed tax.',
                'Ihanda ang detalyadong legal/factual explanation at lahat ng sumusuportang dokumento sa Step 5.',
                'Beripikahin sa iyong RDO kung may kinakailangang karagdagang ebidensiya o NEB justification kung hihiling ng halagang mas mababa sa 40%.',
            ],
            citations,
            requiresManualChoiceBetweenBoth: false,
        };
    }
    // Outcome 2: Potentially Supported by Financial Incapacity
    if (finalUseFi) {
        citations.push(LEGAL_AUTHORITIES.RR_30_2002_SEC3, LEGAL_AUTHORITIES.RR_30_2002_SEC4, LEGAL_AUTHORITIES.RR_30_2002_SEC5);
        const rate = (_a = getRateForFinancialCategory(derivedFiCategory)) !== null && _a !== void 0 ? _a : 20;
        const catLabel = getCategoryLabel(derivedFiCategory);
        if (nwCalc.adjustedNetWorth < 0) {
            supportingFacts.push(`Adjusted Net Worth ay negatibo (PHP ${nwCalc.adjustedNetWorth.toLocaleString('en-PH', {
                minimumFractionDigits: 2,
            })}) matapos ibawas ang mga excluded accounting items.`);
        }
        if (fi.incurredLosses === 'oo') {
            supportingFacts.push(`Nakaranas ang negosyo ng pagkalugi (${fi.consecutiveLossYears || 'hindi tinukoy'} taon).`);
        }
        supportingFacts.push(`Natukoy na kategorya sa ilalim ng Section 4: ${catLabel}.`);
        if (fi.willingBankSecrecyWaiver !== 'oo') {
            unmetConditions.push('Kinakailangang kumpirmahin ang kahandaang pumirma sa written waiver of bank-deposit secrecy (Section 5, RR No. 30-2002).');
        }
        if ((derivedFiCategory === 'zero_net_worth' || derivedFiCategory === 'negative_net_worth') &&
            fi.netWorth.hasAuditedFinancialStatements !== 'oo') {
            missingEvidence.push('Kailangan ng Latest Audited Financial Statements o Audited Account Information Form na isinumite sa BIR.');
        }
        return {
            outcomeCode: 'OUTCOME_2_FINANCIAL_INCAPACITY',
            headline: 'PAUNANG RESULTA: POSIBLENG SUPORTADO NG FINANCIAL INCAPACITY (OUTCOME 2)',
            selectedGround: 'financial_incapacity',
            selectedGroundLabel: 'Financial Incapacity to Pay',
            applicableRatePercent: rate,
            specificCategoryLabel: `${catLabel} — Minimum Rate: ${rate}%`,
            supportingFacts,
            missingEvidence,
            unmetOrUnverifiedConditions: unmetConditions,
            exclusionWarnings,
            restrictionFlags,
            recommendedNextSteps: [
                `Magpatuloy sa Pagkuwenta ng Compromise Amount (Step 4) gamit ang ${rate}% minimum rate para sa napiling kategorya.`,
                'Ihanda ang mga mandatory Financial Incapacity documents tulad ng bank-deposit secrecy waiver at sworn statement na walang TCC o pending refund.',
            ],
            citations,
            requiresManualChoiceBetweenBoth: false,
        };
    }
    // Outcome 6: Manual Review Recommended (inconsistent, missing evidence, uncertain category, general business difficulty without Sec. 4 match)
    citations.push(LEGAL_AUTHORITIES.RR_30_2002_SEC2, LEGAL_AUTHORITIES.RR_30_2002_SEC3);
    if (dvSelected && !dvQualifies) {
        unmetConditions.push('Napili ang pagkuwestiyon sa assessment ngunit kulang ang tiyak na legal/factual basis o opisyal na notice (FAN/FDDA) at ebidensiya.');
    }
    if (fiSelected && !fiQualifies) {
        unmetConditions.push('Ang pagkakaroon lamang ng pagkalugi o pagbaba ng benta ay hindi awtomatikong sapat kung hindi pasok sa mga tiyak na kategorya sa Section 4 ng RR No. 30-2002.');
    }
    return {
        outcomeCode: 'OUTCOME_6_MANUAL_REVIEW',
        headline: 'INIREREKOMENDA ANG MANWAL NA PAGSUSURI (OUTCOME 6)',
        selectedGround: 'none',
        selectedGroundLabel: 'Inirerekomenda ang Manwal na Pagsusuri ng BIR o Tax Professional',
        applicableRatePercent: null,
        specificCategoryLabel: 'Hindi pa tiyak ang legal classification o kulang ang ebidensiya para sa awtomatikong rekomendasyon',
        supportingFacts,
        missingEvidence: [
            'Maaaring kulang ang ebidensiyang magpapatunay sa alinman sa mga tiyak na kundisyon ng RR No. 30-2002.',
        ],
        unmetOrUnverifiedConditions: unmetConditions,
        exclusionWarnings,
        restrictionFlags,
        recommendedNextSteps: [
            'Kumonsulta sa Assessment o Collection Section ng BIR RDO (hal. RDO No. 59) o sa isang CPA/tax lawyer upang masuri ang iyong mga dokumento.',
            'Maaari ka pa ring magpatuloy sa Calculator at Checklist upang makapaghanda ng mga pangunahing dokumento para sa konsultasyon.',
        ],
        citations,
        requiresManualChoiceBetweenBoth: false,
    };
}
function calculateTaxCompromise(record, determination) {
    var _a;
    const basic = Math.max(0, Number(record.basicAssessedTax) || 0);
    const increments = Math.max(0, Number(record.surchargesAndInterest) || 0);
    const defaultRate = (_a = determination.applicableRatePercent) !== null && _a !== void 0 ? _a : 40;
    const activeRate = record.customRatePercent !== null &&
        record.customRatePercent !== undefined &&
        record.customRatePercent > 0
        ? record.customRatePercent
        : defaultRate;
    // RR No. 30-2002: Base is Basic Assessed Tax unless assessment consists solely of increments
    const computationBase = record.isIncrementsOnly ? increments : basic;
    const computedAmount = computationBase * (activeRate / 100);
    const remainingVsBasic = Math.max(0, computationBase - computedAmount);
    const rateMismatchWarning = determination.applicableRatePercent !== null &&
        activeRate < determination.applicableRatePercent;
    return {
        computationBase,
        defaultRate,
        activeRate,
        computedAmount,
        remainingVsBasic,
        totalOutstandingWithIncrements: basic + increments,
        rateMismatchWarning,
    };
}
function generatePersonalizedChecklist(state, determination) {
    const items = [];
    const tp = state.businessProfile.taxpayerType;
    const org = state.businessProfile.businessOrganization;
    const opStatus = state.businessProfile.operationStatus;
    const ground = determination.selectedGround;
    // 1. General Requirements (always applicable, tailored)
    items.push({
        id: 'gen_written_offer',
        title: 'Nakasulat na Aplikasyon o Alok para sa Compromise Settlement',
        section: 'general',
        level: 'Pangunahing kinakailangan',
        descriptionFil: 'Pormal na liham na humihiling ng compromise settlement at nagsasaad ng iniaalok na halaga.',
        whyRequiredFil: 'Walang iisang pre-numbered application form sa RR No. 30-2002 kaya ang nakasulat na alok ang pangunahing dokumento.',
        whereToObtainFil: 'Inihahanda at pinipirmahan ng nagbabayad ng buwis o awtorisadong kinatawan.',
        supportsGroundFil: 'Lahat ng aplikasyon sa ilalim ng Section 204(A) NIRC.',
        legalBasis: 'RR No. 30-2002, Sec. 2 & 6',
    }, {
        id: 'gen_liability_details',
        title: 'Kumpletong Detalye ng Pananagutan sa Buwis (FAN / FDDA / Assessment Details)',
        section: 'general',
        level: 'Pangunahing kinakailangan',
        descriptionFil: 'Kopya ng Final Assessment Notice (FAN), FDDA, o Statement of Delinquent Account.',
        whyRequiredFil: 'Upang matiyak ng BIR ang eksaktong halaga ng basic tax, uri ng buwis, at panahon ng assessment.',
        whereToObtainFil: 'Kopya mula sa iyong file o mula sa BIR Assessment/Collection Section.',
        supportsGroundFil: 'Lahat ng uri ng aplikasyon.',
        legalBasis: 'RR No. 30-2002, Sec. 2',
    }, {
        id: 'gen_facts_statement',
        title: 'Salaysay ng mga Pangyayari at Nakasulat na Paliwanag ng Legal na Batayan',
        section: 'general',
        level: 'Pangunahing kinakailangan',
        descriptionFil: 'Detalyadong salaysay kung paano at bakit naaangkop ang napiling legal na batayan.',
        whyRequiredFil: 'Tinutulungan nito ang Revenue Evaluation Board (REB/NEB) na suriin ang katotohanan ng kaso.',
        whereToObtainFil: 'Inihahanda ng aplikante o tagapayo sa buwis.',
        supportsGroundFil: determination.selectedGroundLabel,
        legalBasis: 'RR No. 30-2002, Sec. 3',
    }, {
        id: 'gen_payment_proof',
        title: 'Katibayan ng Buong Pagbabayad ng Iniaalok na Compromise Amount (RR No. 9-2013)',
        section: 'general',
        level: 'Pangunahing kinakailangan',
        descriptionFil: 'Validated BIR Payment Form (0605/0608) at opisyal na resibo ng bangko (AAB) o RCO.',
        whyRequiredFil: 'Hindi ipoproseso ng BIR ang aplikasyon kung hindi nabayaran nang buo ang iniaalok na halaga upon filing.',
        whereToObtainFil: 'Authorized Agent Bank (AAB) o Revenue Collection Officer (RCO) ng RDO.',
        supportsGroundFil: 'Mandatory requirement para sa lahat ng aplikasyon.',
        legalBasis: 'RR No. 9-2013',
    }, {
        id: 'gen_tin_reg',
        title: 'Impormasyon ng TIN at BIR Certificate of Registration (COR / Form 2303)',
        section: 'general',
        level: 'Pangunahing kinakailangan',
        descriptionFil: 'Patunay ng pagkakarehistro ng negosyo o indibidwal sa BIR.',
        whyRequiredFil: 'Kinakailangan upang matukoy ang tamang RDO at rehistro ng taxpayer.',
        whereToObtainFil: 'Kopya ng iyong BIR COR (Form 2303) o TIN ID.',
        supportsGroundFil: 'Lahat ng aplikasyon.',
        legalBasis: 'NIRC Registration Rules',
    }, {
        id: 'gen_spa',
        title: 'Authorization Letter o Special Power of Attorney (SPA) at ID ng Kinatawan',
        section: 'general',
        level: 'Kinakailangan lamang kung naaangkop',
        descriptionFil: 'Kinakailangan kung ibang tao o kinatawan ang magsusumite at mag-aasikaso ng aplikasyon.',
        whyRequiredFil: 'Proteksiyon sa seguridad ng taxpayer sa ilalim ng Data Privacy Act at BIR rules.',
        whereToObtainFil: 'Notaryadong SPA kasama ang dalawang valid ID ng aplikante at kinatawan.',
        supportsGroundFil: 'Kung may authorized representative.',
        legalBasis: 'BIR Administrative Procedures',
    });
    // 2. Entity-Specific Requirements (Individual vs Corporation vs Partnership vs Cooperative)
    if (tp === 'Indibidwal' || org === 'Sole Proprietorship') {
        items.push({
            id: 'ent_ind_id',
            title: 'Valid Government-Issued Identification ng Aplikante',
            section: 'entity',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Kopya ng pasaporte, driver’s license, PhilSys ID, o iba pang opisyal na ID.',
            whyRequiredFil: 'Pagpapatunay ng pagkakakilanlan ng indibidwal na nagbabayad ng buwis.',
            whereToObtainFil: 'Personal na dokumento ng aplikante.',
            supportsGroundFil: 'Individual taxpayer verification.',
            legalBasis: 'BIR Filing Rules',
        }, {
            id: 'ent_ind_itr',
            title: 'Income Tax Returns (BIR Form 1700 / 1701 / 1701A) at Financial Statements',
            section: 'entity',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Mga kopya ng isinumiteng ITR para sa mga kaugnay na taon.',
            whyRequiredFil: 'Nagpapatunay ng dineklarang kita, gastos, at buwis ng indibidwal.',
            whereToObtainFil: 'Personal tax file o eBIRForms archive.',
            supportsGroundFil: 'Doubtful Validity at Financial Incapacity.',
            legalBasis: 'RR No. 30-2002',
        });
    }
    else if (tp === 'Korporasyon' || org === 'Corporation') {
        items.push({
            id: 'ent_corp_sec',
            title: 'SEC Certificate of Incorporation, Articles of Incorporation, at By-Laws',
            section: 'entity',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Mga opisyal na dokumento ng pagkakatatag ng korporasyon.',
            whyRequiredFil: 'Nagpapatunay ng legal na pag-iral ng korporasyon at orihinal na kapital.',
            whereToObtainFil: 'Securities and Exchange Commission (SEC) / Corporate Secretary.',
            supportsGroundFil: 'Corporate authority at capital verification.',
            legalBasis: 'RR No. 30-2002',
        }, {
            id: 'ent_corp_gis',
            title: 'Pinakabagong General Information Sheet (GIS)',
            section: 'entity',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Listahan ng kasalukuyang mga direktor, opisyal, at stockholders.',
            whyRequiredFil: 'Upang makilala ang mga awtorisadong opisyal at pagmamay-ari.',
            whereToObtainFil: 'SEC filing records ng korporasyon.',
            supportsGroundFil: 'Corporate verification.',
            legalBasis: 'RR No. 30-2002',
        }, {
            id: 'ent_corp_board',
            title: 'Board Resolution at Secretary’s Certificate na Nag-aawtorisa sa Aplikasyon',
            section: 'entity',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Notaryadong resolusyon ng Board of Directors at ID ng mga awtorisadong signatory.',
            whyRequiredFil: 'Patunay na pinapayagan ng korporasyon ang aplikasyon ng compromise settlement.',
            whereToObtainFil: 'Corporate Secretary ng kompanya.',
            supportsGroundFil: 'Lahat ng corporate compromise applications.',
            legalBasis: 'Corporation Code & BIR Rules',
        }, {
            id: 'ent_corp_afs',
            title: 'Latest Audited Financial Statements (AFS) at Corporate ITR (BIR Form 1702)',
            section: 'entity',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Audited financial statements na may tatak ng pagtanggap ng BIR/SEC.',
            whyRequiredFil: 'Pangunahing basehan sa pagsusuri ng net worth, kita, at capital impairment.',
            whereToObtainFil: 'External CPA auditor o BIR eAFS system.',
            supportsGroundFil: 'Financial Incapacity & Doubtful Validity.',
            legalBasis: 'RR No. 30-2002, Sec. 5',
        });
    }
    else if (tp === 'Partnership' || org === 'Partnership') {
        items.push({
            id: 'ent_part_sec',
            title: 'SEC Certificate of Recording at Articles of Partnership',
            section: 'entity',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Opisyal na dokumento ng pagkakarehistro ng partnership sa SEC.',
            whyRequiredFil: 'Nagpapatunay ng mga kasosyo at kanilang bahagi sa kapital.',
            whereToObtainFil: 'SEC o managing partner.',
            supportsGroundFil: 'Partnership verification.',
            legalBasis: 'RR No. 30-2002',
        }, {
            id: 'ent_part_res',
            title: 'Partners’ Resolution na Nag-aawtorisa sa Aplikasyon at Valid IDs ng mga Kasosyo',
            section: 'entity',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Kasunduan ng mga partner na nagtatalaga ng kinatawan para sa compromise settlement.',
            whyRequiredFil: 'Kinakailangan upang maging may-bisa ang alok sa ngalan ng partnership.',
            whereToObtainFil: 'Pinirmahan ng mga kasosyo at notaryado.',
            supportsGroundFil: 'Lahat ng partnership applications.',
            legalBasis: 'BIR Administrative Rules',
        });
    }
    else if (tp === 'Cooperative' || org === 'Cooperative') {
        items.push({
            id: 'ent_coop_cda',
            title: 'CDA Certificate of Registration at Articles of Cooperation',
            section: 'entity',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Katibayan ng pagkakarehistro ng kooperatiba sa Cooperative Development Authority.',
            whyRequiredFil: 'Nagpapatunay ng legal na pagkakakilanlan at estado ng kooperatiba.',
            whereToObtainFil: 'Cooperative Development Authority (CDA).',
            supportsGroundFil: 'Cooperative verification.',
            legalBasis: 'BIR Rules on Cooperatives',
        }, {
            id: 'ent_coop_res',
            title: 'Board Resolution ng Kooperatiba at Certificate of Authority ng Kinatawan',
            section: 'entity',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Pormal na awtorisasyon mula sa Board of Directors ng kooperatiba.',
            whyRequiredFil: 'Nagpapahintulot sa pagsusumite at pagbabayad ng compromise offer.',
            whereToObtainFil: 'Board Secretary ng kooperatiba.',
            supportsGroundFil: 'Lahat ng cooperative applications.',
            legalBasis: 'BIR Administrative Rules',
        });
    }
    // 3. Legal-Ground-Specific Requirements
    if (ground === 'doubtful_validity' || determination.outcomeCode === 'OUTCOME_6_MANUAL_REVIEW') {
        const dv = state.doubtfulValidity;
        if (state.selectedSituations.some((s) => s.startsWith('dv_'))) {
            items.push({
                id: 'dv_protest',
                title: 'Letter of Protest at Katibayan ng Tamang Oras ng Paghahain (Proof of Timely Filing)',
                section: 'legal_ground',
                level: 'Kinakailangan lamang kung naaangkop',
                descriptionFil: 'Kopya ng inihaing protesta sa FAN/PAN na may receiving stamp ng BIR.',
                whyRequiredFil: 'Nagpapatunay na nasa tamang panahon at patuloy na pinagtatalunan ang assessment.',
                whereToObtainFil: 'Receiving copy ng taxpayer.',
                supportsGroundFil: 'Doubtful Validity of the Assessment.',
                legalBasis: 'RR No. 30-2002, Sec. 3.1',
            }, {
                id: 'dv_memo',
                title: 'Legal Memorandum / Written Explanation at Computation of Disputed Amounts',
                section: 'legal_ground',
                level: 'Pangunahing kinakailangan',
                descriptionFil: 'Paliwanag sa batas o katotohanan at pagkukumpara ng kuwenta ng BIR laban sa tamang kuwenta.',
                whyRequiredFil: 'Ito ang mismong nagpapakita ng makatwirang pagdududa sa bisa ng assessment.',
                whereToObtainFil: 'Inihahanda ng CPA o abugado ng nagbabayad ng buwis.',
                supportsGroundFil: 'Doubtful Validity of the Assessment.',
                legalBasis: 'RR No. 30-2002, Sec. 3.1',
            });
            if (dv.hasMathErrors === 'oo' || state.selectedSituations.includes('dv_wrong_computation')) {
                items.push({
                    id: 'dv_math_recomp',
                    title: 'Orihinal na Assessment Schedule at Corrected Tax Computation',
                    section: 'legal_ground',
                    level: 'Pangunahing kinakailangan',
                    descriptionFil: 'Side-by-side na paghahambing ng maling kalkulasyon sa FAN at ang tamang arithmetic computation.',
                    whyRequiredFil: 'Kinakailangan upang malinaw na makita ng evaluator ang eksaktong mathematical error.',
                    whereToObtainFil: 'Accounting reconciliation ng negosyo o CPA.',
                    supportsGroundFil: 'Pagkakamali sa pagkalkula (Doubtful Validity).',
                    legalBasis: 'RR No. 30-2002, Sec. 3.1',
                });
            }
            if (dv.omittedDeductionsOrPayments === 'oo' || state.selectedSituations.includes('dv_omitted_payments')) {
                items.push({
                    id: 'dv_omitted_pay',
                    title: 'Opisyal na Katibayan ng mga Nabayarang Buwis at Tax Returns na Hindi Naisama',
                    section: 'legal_ground',
                    level: 'Pangunahing kinakailangan',
                    descriptionFil: 'Mga validated BIR payment forms, eFPS confirmations, at tax credits na nakaligtaan sa audit.',
                    whyRequiredFil: 'Direktang nagpapatunay na nabayaran na o may kredito na ang buwis na sinisingil.',
                    whereToObtainFil: 'eFPS/eBIRForms payment confirmation at bangko.',
                    supportsGroundFil: 'Omitted tax payments (Doubtful Validity).',
                    legalBasis: 'RR No. 30-2002, Sec. 3.1',
                });
            }
            if (dv.wronglyIncludedTransactions === 'oo' ||
                state.selectedSituations.includes('dv_misclassified_taxable') ||
                state.selectedSituations.includes('dv_excluded_transactions')) {
                items.push({
                    id: 'dv_tx_records',
                    title: 'Transaction-Level Records (General Ledger, Sales/Purchase Journals, Official Receipts, Contracts)',
                    section: 'legal_ground',
                    level: 'Pangunahing kinakailangan',
                    descriptionFil: 'Detalyadong mga resibo at kontrata na nagpapatunay na exempt o hindi taxable ang transaksiyon.',
                    whyRequiredFil: 'Pinatutunayan nito na mali ang pagkaka-uri sa mga transaksiyon sa BIR audit.',
                    whereToObtainFil: 'Accounting files ng negosyo.',
                    supportsGroundFil: 'Misclassified o excluded transactions (Doubtful Validity).',
                    legalBasis: 'RR No. 30-2002, Sec. 3.1',
                });
            }
        }
    }
    // 4. Financial Incapacity Specific Requirements (Section 5 of RR No. 30-2002)
    if (ground === 'financial_incapacity' || state.selectedSituations.some((s) => s.startsWith('fi_'))) {
        const fi = state.financialIncapacity;
        items.push({
            id: 'fi_bank_waiver',
            title: 'Written Waiver of Secrecy of Bank Deposits (Mandatory sa Financial Incapacity)',
            section: 'financial',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Nakasulat na pagtalikod sa lihim ng mga bank deposit upang mapatunayan ang kawalan ng pondo.',
            whyRequiredFil: 'Tuwirang iniaatas ng Section 5 ng RR No. 30-2002 para sa lahat ng Financial Incapacity applications.',
            whereToObtainFil: 'Notaryadong dokumento na pinirmahan ng taxpayer o awtorisadong opisyal.',
            supportsGroundFil: 'Lahat ng Financial Incapacity cases.',
            legalBasis: 'RR No. 30-2002, Sec. 5',
        }, {
            id: 'fi_sworn_no_tcc',
            title: 'Sworn Statement na Walang Tax Credit Certificate (TCC) o Pending Refund Claim',
            section: 'financial',
            level: 'Pangunahing kinakailangan',
            descriptionFil: 'Sinumpaang salaysay na walang nakabinbing tax refund, TCC, o inaasahang equity infusion.',
            whyRequiredFil: 'Pinipigilan nito ang pagbibigay ng kompromiso kung may iba pang makukuha ang taxpayer mula sa gobyerno.',
            whereToObtainFil: 'Notaryadong affidavit ng aplikante.',
            supportsGroundFil: 'Lahat ng Financial Incapacity cases.',
            legalBasis: 'RR No. 30-2002, Sec. 5',
        });
        if (fi.specialCategory === 'employed_qualifying_salary') {
            items.push({
                id: 'fi_emp_cert',
                title: 'Employer Certification ng Kasalukuyang Buwanang Sahod (kasama ang Allowances)',
                section: 'financial',
                level: 'Pangunahing kinakailangan',
                descriptionFil: 'Opisyal na sertipikasyon mula sa employer na nagpapakita ng kabuuang suweldo at benepisyo.',
                whyRequiredFil: 'Pinatutunayan na pasok ang suweldo sa itinakdang salary threshold ng Section 4.',
                whereToObtainFil: 'Human Resources / Payroll Department ng employer.',
                supportsGroundFil: 'Qualifying Employed Individual.',
                legalBasis: 'RR No. 30-2002, Sec. 4 & 5',
            }, {
                id: 'fi_emp_no_other',
                title: 'Sworn Statement of No Other Income & Asset Declaration (Walang Ibang Leviable Assets Maliban sa Family Home)',
                section: 'financial',
                level: 'Pangunahing kinakailangan',
                descriptionFil: 'Sinumpaang pahayag na walang ibang kita at walang ibang ari-ariang maaaring samsamin.',
                whyRequiredFil: 'Mandatory condition ng Section 5 para sa employed individuals.',
                whereToObtainFil: 'Notaryadong affidavit kasama ang deklarasyon ng ari-arian.',
                supportsGroundFil: 'Qualifying Employed Individual.',
                legalBasis: 'RR No. 30-2002, Sec. 5',
            });
        }
        if (fi.specialCategory === 'individual_no_income' || state.selectedSituations.includes('fi_no_income')) {
            items.push({
                id: 'fi_no_income_sworn',
                title: 'Sworn Statement na Walang Anumang Pinagkukunan ng Kita (No Income from Any Source)',
                section: 'financial',
                level: 'Pangunahing kinakailangan',
                descriptionFil: 'Notaryadong salaysay na nagpapatunay na ang indibidwal ay walang anumang trabaho o negosyo.',
                whyRequiredFil: 'Direktang dokumentong hinihingi ng Section 5 para sa mga indibidwal na walang kita.',
                whereToObtainFil: 'Notaryadong affidavit kasama ang barangay certificate o patunay kung hinihingi ng RDO.',
                supportsGroundFil: 'Individual Without Source of Income (10% rate).',
                legalBasis: 'RR No. 30-2002, Sec. 5',
            });
        }
        if (fi.specialCategory === 'zero_net_worth' ||
            fi.specialCategory === 'negative_net_worth' ||
            computeAdjustedNetWorth(fi.netWorth).adjustedNetWorth <= 0) {
            items.push({
                id: 'fi_nw_afs',
                title: 'Latest Audited Financial Statements o Audited Account Information Form na Isinumite sa BIR',
                section: 'financial',
                level: 'Pangunahing kinakailangan',
                descriptionFil: 'Pinakabagong AFS at detalyadong Statement of Assets and Liabilities.',
                whyRequiredFil: 'Mandatory proof ng Zero o Negative Net Worth sa ilalim ng Section 5.',
                whereToObtainFil: 'External CPA Auditor at BIR eAFS.',
                supportsGroundFil: 'Zero / Negative Net Worth (10% rate).',
                legalBasis: 'RR No. 30-2002, Sec. 5',
            }, {
                id: 'fi_nw_comp',
                title: 'Computation of Adjusted Net Worth & Supporting Records ng Excluded Items',
                section: 'financial',
                level: 'Pangunahing kinakailangan',
                descriptionFil: 'Talaan ng pagbabawas ng deferred credits, stockholder payables, prepaid expenses, at appraisal increases.',
                whyRequiredFil: 'Tinitiyak na sumusunod sa espisipikong formula ng RR No. 30-2002 at hindi sa ordinaryong accounting net worth lamang.',
                whereToObtainFil: 'Inihahanda ng accountant o CPA ng negosyo.',
                supportsGroundFil: 'Zero / Negative Net Worth.',
                legalBasis: 'RR No. 30-2002, Sec. 3.2 & 4',
            });
        }
        if (fi.specialCategory === 'dissolved_corporation' || opStatus === 'Pormal nang Nabuwag') {
            items.push({
                id: 'fi_dissolved_sec',
                title: 'Notice of Dissolution na Isinumite sa SEC (o Katumbas na Opisyal na Dokumento) at Final Financial Statements',
                section: 'financial',
                level: 'Pangunahing kinakailangan',
                descriptionFil: 'SEC Certificate/Notice of Dissolution, Board Resolution ng pagbuwag, at mga dokumento ng pagsasara.',
                whyRequiredFil: 'Mandatory document sa Section 5 para sa mga nabuwag na korporasyon.',
                whereToObtainFil: 'Securities and Exchange Commission (SEC).',
                supportsGroundFil: 'Dissolved Corporation (20% rate).',
                legalBasis: 'RR No. 30-2002, Sec. 5',
            });
        }
        if (fi.specialCategory === 'non_operating_3_plus_years' ||
            fi.specialCategory === 'non_operating_less_3_years' ||
            opStatus === 'Hindi na Nag-o-operate' ||
            opStatus === 'Pansamantalang Hindi Nag-o-operate' ||
            opStatus === 'Nasa Proseso ng Pagsasara') {
            items.push({
                id: 'fi_non_op_proof',
                title: 'Patunay ng Pagtigil ng Operasyon at Eksaktong Petsa ng Pagsasara (BIR Form 1905 / LGU Closure / FS)',
                section: 'financial',
                level: 'Pangunahing kinakailangan',
                descriptionFil: 'Nagpapatunay kung kailan eksaktong tumigil ang negosyo (higit sa 3 taon = 10%, wala pang 3 taon = 20%).',
                whyRequiredFil: 'Ang tagal ng kawalan ng operasyon ang nagtatakda kung 10% o 20% ang naaangkop na rate.',
                whereToObtainFil: 'LGU Business Permit Office, BIR RDO, at Financial Statements.',
                supportsGroundFil: 'Non-operating Company.',
                legalBasis: 'RR No. 30-2002, Sec. 4.1.2',
            });
        }
        if (fi.specialCategory === 'capital_impairment_50_plus' || fi.capitalImpaired === 'oo') {
            items.push({
                id: 'fi_cap_impair',
                title: 'Original Capitalization Records, Current Capital, Retained Earnings/Deficit Schedules, at Computation ng >=50% Impairment',
                section: 'financial',
                level: 'Pangunahing kinakailangan',
                descriptionFil: 'Nagpapakita ng porsiyento ng pagkabawas ng orihinal na puhunan dulot ng surplus o earnings deficit.',
                whyRequiredFil: 'Kinakailangan upang mapatunayan ang hindi bababa sa 50% capital impairment.',
                whereToObtainFil: 'Articles of Incorporation at Audited Financial Statements.',
                supportsGroundFil: 'Capital Impairment >= 50% (40% rate).',
                legalBasis: 'RR No. 30-2002, Sec. 4.1.2(d)',
            });
        }
        if (fi.specialCategory === 'insolvent_or_bankrupt' || opStatus === 'Idineklarang Insolvent o Bankrupt') {
            items.push({
                id: 'fi_insolvent_order',
                title: 'Opisyal na Kautusan o Deklarasyon ng Pagiging Bankrupt o Insolvent mula sa Hukuman',
                section: 'financial',
                level: 'Pangunahing kinakailangan',
                descriptionFil: 'Certified true copy ng court order o tribunal declaration ng insolvency.',
                whyRequiredFil: 'Mandatory proof sa ilalim ng Section 5 ng RR No. 30-2002.',
                whereToObtainFil: 'Regional Trial Court (Commercial Court) o kaukulang hukuman.',
                supportsGroundFil: 'Declared Insolvent or Bankrupt (20% rate).',
                legalBasis: 'RR No. 30-2002, Sec. 5',
            });
        }
        if (fi.incurredLosses === 'oo') {
            items.push({
                id: 'fi_losses_docs',
                title: 'Income Statements, Cash Flow Statements, Sales Records, at Operating Expense Schedules',
                section: 'financial',
                level: 'Karagdagang sumusuportang dokumento',
                descriptionFil: 'Talaan ng sunud-sunod na pagkalugi at kawalan ng kakayahang tugunan ang gastusin.',
                whyRequiredFil: 'Pantulong na ebidensiya ng tunay na kahirapang pinansiyal ng negosyo.',
                whereToObtainFil: 'Accounting department o CPA ng negosyo.',
                supportsGroundFil: 'Business Losses verification.',
                legalBasis: 'RR No. 30-2002, Sec. 3.2',
            });
        }
    }
    // 5. Tax-Type-Specific Documents (based on entered taxRecords)
    const uniqueTaxTypes = Array.from(new Set(state.taxRecords.map((r) => r.taxType).filter(Boolean)));
    uniqueTaxTypes.forEach((taxType) => {
        if (taxType === 'Income Tax') {
            items.push({
                id: 'tax_it_returns',
                title: 'Mga Kaugnay na Income Tax Returns (BIR Form 1701/1702) at Alphalist / Schedules',
                section: 'tax_type',
                level: 'Pangunahing kinakailangan',
                descriptionFil: 'Mga isinumiteng Income Tax Return para sa saklaw na panahon ng assessment.',
                whyRequiredFil: 'Basehan sa pagsusuri ng kita, kaltas, at nakaraang bayad sa Income Tax.',
                whereToObtainFil: 'eBIRForms / eFPS file ng taxpayer.',
                supportsGroundFil: 'Income Tax Assessment.',
                legalBasis: 'NIRC Income Tax Provisions',
            });
        }
        else if (taxType === 'Value-Added Tax (VAT)') {
            items.push({
                id: 'tax_vat_returns',
                title: 'Quarterly VAT Returns (BIR Form 2550Q) at Summary Lists of Sales & Purchases (SLSP)',
                section: 'tax_type',
                level: 'Pangunahing kinakailangan',
                descriptionFil: 'Mga VAT return at schedule ng input/output VAT para sa sakop na panahon.',
                whyRequiredFil: 'Mahalaga upang patunayan ang input tax credits o tamang VAT base.',
                whereToObtainFil: 'eFPS/eBIRForms at Relief/SLSP submission files.',
                supportsGroundFil: 'VAT Assessment.',
                legalBasis: 'NIRC VAT Provisions',
            });
        }
        else if (taxType === 'Percentage Tax') {
            items.push({
                id: 'tax_pct_returns',
                title: 'Quarterly Percentage Tax Returns (BIR Form 2551Q) at Gross Receipts Schedule',
                section: 'tax_type',
                level: 'Pangunahing kinakailangan',
                descriptionFil: 'Mga return na nagpapakita ng gross sales o receipts para sa non-VAT business.',
                whyRequiredFil: 'Sumusuporta sa beripikasyon ng Percentage Tax liability.',
                whereToObtainFil: 'Tax file ng negosyo.',
                supportsGroundFil: 'Percentage Tax Assessment.',
                legalBasis: 'NIRC Percentage Tax Provisions',
            });
        }
        else if (taxType === 'Excise Tax') {
            items.push({
                id: 'tax_excise_returns',
                title: 'Excise Tax Returns (BIR Form 2200 Series) at Removal/Production Permits',
                section: 'tax_type',
                level: 'Kinakailangan lamang kung naaangkop',
                descriptionFil: 'Mga kaukulang dokumento ng excise tax removal at pagbabayad.',
                whyRequiredFil: 'Pinatutunayan ang dami at halaga ng mga produktong saklaw ng excise tax.',
                whereToObtainFil: 'BIR Excise LT/RDO records.',
                supportsGroundFil: 'Excise Tax Assessment.',
                legalBasis: 'NIRC Excise Tax Provisions',
            });
        }
        else if (taxType === 'Documentary Stamp Tax') {
            items.push({
                id: 'tax_dst_returns',
                title: 'Documentary Stamp Tax Returns (BIR Form 2000/2000-OT) at Kopya ng mga Instrumento',
                section: 'tax_type',
                level: 'Pangunahing kinakailangan',
                descriptionFil: 'Mga kontrata, loan agreements, o deed na pinatawan ng DST kasama ang returns.',
                whyRequiredFil: 'Upang masuri ang tamang tax base at pagkaka-uri ng instrumento.',
                whereToObtainFil: 'Legal/accounting files ng negosyo.',
                supportsGroundFil: 'Documentary Stamp Tax Assessment.',
                legalBasis: 'NIRC Title VII (DST)',
            });
        }
        else if (taxType === 'Withholding Tax (May Espesyal na Restriksyon)') {
            items.push({
                id: 'tax_wt_exception',
                title: 'Legal Memorandum sa Eksepsiyon ng Withholding Tax at Withholding Returns (1601-EQ/1601-C)',
                section: 'tax_type',
                level: 'Pangunahing kinakailangan',
                descriptionFil: 'Espesyal na legal na patunay na may makatwirang pagdududa sa mismong obligasyong mag-withhold.',
                whyRequiredFil: 'Ang withholding tax ay hindi eligible sa compromise kung walang matibay na statutory exception.',
                whereToObtainFil: 'Inihahanda ng tax lawyer/CPA kasama ng mga kontrata at returns.',
                supportsGroundFil: 'Statutory Exception para sa Withholding Tax.',
                legalBasis: 'RR No. 30-2002, Sec. 2',
            });
        }
    });
    // 6. Industry-Specific Conditional Supporting Documents
    const sector = state.businessProfile.businessSector;
    if (sector && INDUSTRY_DOCUMENTS_MAP[sector]) {
        INDUSTRY_DOCUMENTS_MAP[sector].forEach((docTmpl) => {
            items.push({
                id: docTmpl.id,
                title: docTmpl.title,
                section: 'industry',
                level: docTmpl.level,
                descriptionFil: docTmpl.descriptionFil,
                whyRequiredFil: `Sumusuportang dokumento batay sa sektor ng negosyo (${sector}). Hindi lahat ng halimbawa ay unibersal na sapilitan—gamitin ayon sa aktwal na operasyon.`,
                whereToObtainFil: docTmpl.whereToObtainFil,
                supportsGroundFil: `Patunay sa operasyon ng negosyo (${sector}).`,
                legalBasis: 'Supplementary Industry Evidence (RR No. 30-2002)',
            });
        });
    }
    return items;
}

function validatePhase(step, state, determination) {
    const missing = [];
    if (step === 1) {
        if (!state.privacyConsentAccepted) {
            missing.push('Pagsang-ayon sa Paunawa sa Data Privacy (RA No. 10173)');
        }
        if (state.screeningCircumstances.length === 0) {
            missing.push('Kahit isang sitwasyon sa Initial Eligibility Screening');
        }
        const ex = state.exclusionFollowUp;
        if (!ex.involvesWithholdingTax) {
            missing.push('Tanong #1 (Withholding Tax)');
        }
        else if (ex.involvesWithholdingTax === 'oo_may_duda_sa_obligasyon' &&
            !ex.withholdingLegalBasisNote.trim()) {
            missing.push('Paliwanag ng legal na batayan sa Withholding Tax');
        }
        if (!ex.involvesFraud) {
            missing.push('Tanong #2 (Finding ng Fraud)');
        }
        if (!ex.criminalFiledInCourt) {
            missing.push('Tanong #3 (Kasong kriminal sa hukuman)');
        }
        if (!ex.otherExcludedCase) {
            missing.push('Tanong #4 (Iba pang ipinagbabawal na kondisyon)');
        }
        return {
            valid: missing.length === 0,
            missingFields: missing,
            errorMessage: missing.length > 0
                ? `Kumpletuhin muna ang Hakbang 1 bago magpatuloy: ${missing.join(', ')}.`
                : '',
        };
    }
    if (step === 2) {
        const bp = state.businessProfile;
        if (!bp.businessSector)
            missing.push('Sektor ng Negosyo');
        if (bp.businessSector === 'Iba pang Industriya' && !bp.otherSectorSpecify.trim()) {
            missing.push('Pagtukoy sa Industriya');
        }
        if (!bp.taxpayerType)
            missing.push('Uri ng Nagbabayad ng Buwis');
        if (!bp.businessOrganization)
            missing.push('Organisasyon ng Negosyo');
        if (!bp.operationStatus) {
            missing.push('Estado ng Operasyon ng Negosyo');
        }
        else if (bp.operationStatus !== 'Aktibong Nagnenegosyo') {
            if (!bp.dateOperationsCeased.trim())
                missing.push('Petsa ng pagtigil ng operasyon');
            if (!bp.inactivityDurationYears)
                missing.push('Tagal ng hindi pag-o-operate');
        }
        if (!bp.applicantName.trim())
            missing.push('Buong Pangalan ng Aplikante');
        if (!bp.registeredBusinessName.trim())
            missing.push('Registered Business Name');
        if (!bp.tin.trim())
            missing.push('TIN');
        if (!bp.rdoNumber.trim())
            missing.push('RDO Number');
        if (!bp.registeredAddress.trim())
            missing.push('Rehistradong Address');
        if (state.taxRecords.length === 0) {
            missing.push('Kahit isang Assessment Record');
        }
        else {
            state.taxRecords.forEach((rec, idx) => {
                const prefix = state.taxRecords.length > 1 ? `Assessment #${idx + 1}: ` : '';
                if (!rec.taxType) {
                    missing.push(`${prefix}Uri ng Buwis`);
                }
                else {
                    if (rec.taxType === 'Iba pang Internal Revenue Tax na Saklaw ng Regulasyon' &&
                        !(rec.otherTaxSpecify || '').trim()) {
                        missing.push(`${prefix}Pagtukoy sa Internal Revenue Tax`);
                    }
                    if (rec.taxType === 'Withholding Tax (May Espesyal na Restriksyon)' &&
                        rec.withholdingExceptionClaimed &&
                        !(rec.withholdingLegalBasis || '').trim()) {
                        missing.push(`${prefix}Legal na batayan sa eksepsiyon ng Withholding Tax`);
                    }
                }
                if (!rec.periodKind)
                    missing.push(`${prefix}Uri ng Panahon`);
                if (!rec.periodStart)
                    missing.push(`${prefix}Simula ng Panahon`);
                if (!rec.periodEnd)
                    missing.push(`${prefix}Katapusan ng Panahon`);
                if (!rec.assessmentYear)
                    missing.push(`${prefix}Taon ng Assessment`);
                if (!rec.assessmentNumber)
                    missing.push(`${prefix}Bilang ng Assessment`);
            });
        }
        return {
            valid: missing.length === 0,
            missingFields: missing,
            errorMessage: missing.length > 0
                ? `Kumpletuhin muna ang lahat ng kinakailangang impormasyon sa Hakbang 2: ${missing.join(', ')}.`
                : '',
        };
    }
    if (step === 3) {
        if (state.selectedSituations.length === 0) {
            missing.push('Kahit isang sitwasyong naglalarawan sa iyong kalagayan');
        }
        if (state.selectedSituations.includes('other_situation') &&
            !state.otherSituationText.trim()) {
            missing.push('Paliwanag sa "Iba pa"');
        }
        const showDv = state.selectedSituations.some((s) => s.startsWith('dv_'));
        if (showDv) {
            const dv = state.doubtfulValidity;
            if (!dv.receivedFanOrFdda)
                missing.push('Doubtful Validity #1 (Pagtanggap ng FAN/FDDA)');
            if (dv.receivedFanOrFdda === 'oo' && !dv.dateReceived.trim()) {
                missing.push('Doubtful Validity #2 (Petsa ng pagtanggap ng notice)');
            }
            if (!dv.protestFiledOnTime)
                missing.push('Doubtful Validity #3 (Paghain ng protest)');
            if (!dv.assessmentStatus)
                missing.push('Doubtful Validity #4 (Estado ng assessment)');
            if (!dv.hasMathErrors)
                missing.push('Doubtful Validity #5 (Mathematical error)');
            if (!dv.wronglyIncludedTransactions) {
                missing.push('Doubtful Validity #6 (Maling naisamang transaksiyon)');
            }
            if (!dv.omittedDeductionsOrPayments) {
                missing.push('Doubtful Validity #7 (Kinaligtaang deductions/bayad)');
            }
            if (!dv.reliedOnIncompleteRecords) {
                missing.push('Doubtful Validity #8 (Kulang o hindi tugmang talaan)');
            }
            if (!dv.hasDocumentaryEvidence)
                missing.push('Doubtful Validity #9 (Sumusuportang dokumento)');
            if (!dv.basisCategory)
                missing.push('Doubtful Validity #10 (Kategorya ng Batayan)');
            if (!dv.identifiedLegalOrFactualBasis.trim()) {
                missing.push('Maikling paliwanag ng legal o factual na batayan');
            }
            if ((dv.hasDocumentaryEvidence === 'oo' || dv.hasDocumentaryEvidence === 'bahagya') &&
                dv.availableEvidence.length === 0) {
                missing.push('Mga hawak na sumusuportang ebidensiya');
            }
        }
        const showFi = state.selectedSituations.some((s) => s.startsWith('fi_'));
        if (showFi) {
            const fi = state.financialIncapacity;
            if (!fi.approximateMonthlyIncomeRange)
                missing.push('Tinatayang Buwanang Kita');
            if (!fi.otherIncomeSources)
                missing.push('Ibang Pinagkukunan ng Kita');
            if (!fi.cannotPayWithoutAffectingEssentials) {
                missing.push('Epekto ng buong bayad sa pangunahing gastos');
            }
            if (!fi.netWorth.hasAuditedFinancialStatements) {
                missing.push('Estado ng Audited Financial Statements (AFS)');
            }
            if (!fi.incurredLosses)
                missing.push('Tanong #5 (Pagkalugi ng negosyo)');
            if (fi.incurredLosses === 'oo') {
                if (!fi.consecutiveLossYears.trim())
                    missing.push('Bilang ng sunud-sunod na taong nalugi');
                if (!fi.capitalImpairmentPercent)
                    missing.push('Antas ng Capital Impairment');
            }
            if (!fi.hasTccOnHandOrTransit)
                missing.push('Restriksyon: TCC on hand o in transit');
            if (!fi.hasPendingRefundOrTaxCredit) {
                missing.push('Restriksyon: Nakabinbing tax refund o tax credit');
            }
            if (!fi.hasEquityIncreaseProspect)
                missing.push('Restriksyon: Kasunduan sa pagtaas ng equity');
            if (!fi.willingBankSecrecyWaiver) {
                missing.push('Restriksyon: Kahandaan sa bank-deposit secrecy waiver');
            }
        }
        if (determination.requiresManualChoiceBetweenBoth && !state.chosenDualGround) {
            missing.push('Pagpili ng IISANG pangunahing legal na batayan (Doubtful Validity o Financial Incapacity)');
        }
        return {
            valid: missing.length === 0,
            missingFields: missing,
            errorMessage: missing.length > 0
                ? `Kumpletuhin muna ang lahat ng kinakailangang sagot sa Hakbang 3: ${missing.join(', ')}.`
                : '',
        };
    }
    if (step === 4) {
        if (state.taxRecords.length === 0) {
            missing.push('Kahit isang Assessment Record');
        }
        else {
            state.taxRecords.forEach((rec, idx) => {
                const prefix = state.taxRecords.length > 1 ? `Assessment #${idx + 1}: ` : '';
                if (rec.isIncrementsOnly) {
                    if (!(Number(rec.surchargesAndInterest) > 0)) {
                        missing.push(`${prefix}Halaga ng Surcharges, Interest & Penalties (> PHP 0.00)`);
                    }
                }
                else if (!(Number(rec.basicAssessedTax) > 0)) {
                    missing.push(`${prefix}Halaga ng Basic Assessed Tax (> PHP 0.00)`);
                }
            });
        }
        return {
            valid: missing.length === 0,
            missingFields: missing,
            errorMessage: missing.length > 0
                ? `Ilagay muna ang wastong halaga sa Calculator (Hakbang 4) bago magpatuloy: ${missing.join(', ')}.`
                : '',
        };
    }
    if (step === 5) {
        if (!state.checklistConfirmed) {
            missing.push('Kumpirmasyon na nasuri na ang Personalized Documentary Checklist');
        }
        return {
            valid: missing.length === 0,
            missingFields: missing,
            errorMessage: missing.length > 0
                ? 'Lagyan muna ng tsek ang kumpirmasyon sa ibaba ng Checklist (Hakbang 5) bago magpatuloy sa PDF Preview at Pag-download.'
                : '',
        };
    }
    return { valid: true, missingFields: [], errorMessage: '' };
}
function validateUpToStep(targetStep, state, determination) {
    for (let s = 1; s < targetStep; s += 1) {
        const res = validatePhase(s, state, determination);
        if (!res.valid) {
            return { failedStep: s, result: res };
        }
    }
    return null;
}
function getHighestReachableStep(state, determination) {
    let highest = 1;
    for (let s = 1; s <= 5; s += 1) {
        if (validatePhase(s, state, determination).valid) {
            highest = s + 1;
        }
        else {
            break;
        }
    }
    return highest;
}

window.TS={BIR_FORMS_LIBRARY,BIR_FORM_CATEGORIES,BUSINESS_ORGANIZATIONS,BUSINESS_SECTORS,CHECKLIST_VERSION,COVERED_TAX_TYPES,EXCLUSION_WARNINGS,FAQ_ITEMS,FILING_GUIDE_STEPS,FINANCIAL_INCAPACITY_CATEGORIES,INDUSTRY_DOCUMENTS_MAP,LAST_LEGAL_VERIFICATION_DATE,LEGAL_AUTHORITIES,OFFICIAL_BIR_LINKS,OPERATION_STATUSES,RDO_59_DIRECTORY,SCREENING_CIRCUMSTANCES,TAXPAYER_TYPES,calculateTaxCompromise,computeAdjustedNetWorth,evaluateLegalGrounds,generatePersonalizedChecklist,getCategoryLabel,getHighestReachableStep,getRateForFinancialCategory,validatePhase,validateUpToStep};
})();
