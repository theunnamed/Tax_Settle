TAXSETTLE — BIR Compromise Settlement Assessment (HTML + CSS + JavaScript)

PAANO BUKSAN
  I-double-click ang index.html (o gamitin ang anumang simpleng web server).
  Walang kailangang i-install.

MGA PAHINA
  index.html       Home / landing page
  login.html       HIWALAY na Login at Gumawa ng Account (may validation); diretso sa pagsusuri pagkatapos
  assessment.html  Ang pagsusuri (6 na hakbang, may validation bawat hakbang)
  report.html      Checklist na ida-download bilang PDF

MGA FOLDER
  css/   landing.css, app.css, report.css (print / PDF styles)
  js/    engine.js (legal engine mula sa orihinal na TypeScript), auth.js, store.js,
         login.js, assessment.js, report.js

PAG-DOWNLOAD NG PDF
  Hakbang 6 -> "I-download ang Checklist (PDF)" -> sa print window, piliin ang "Save as PDF".

PAALALA
  Ang mga account at pagsusuri ay nakaimbak sa localStorage ng browser (walang server),
  kaya device-lamang ang mga ito. Para sa totoong multi-device na login, kailangan ng backend.
