/* =====================================================================
   Protva Biotech JSC (АО «Протва Биотех») — Interactive EN/RU Web Application
   Zero external dependencies · WCAG AA · Full Cyrillic/Latin parity
   ===================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY_LANG = 'Protva Biotech_lang';
  const STORAGE_KEY_ALERTS = 'Protva Biotech_alerts_enabled';

  let currentLang = localStorage.getItem(STORAGE_KEY_LANG) === 'ru' ? 'ru' : 'en';
  let currentWing = 'A';
  let currentStage = 'all';
  let pipelineQuery = '';
  let lastFilterSnapshot = { stage: 'all', query: '' };
  let currentDept = 'exec';
  let currentIosTab = 'today';
  let lastBatchCode = null;
  let toastTimer = null;
  let undoCallback = null;

  /* -------------------------------------------------------------------
     1. FULL BILINGUAL DICTIONARY (EN / RU)
     ------------------------------------------------------------------- */
  const I18N = {
    en: {
      title: 'Protva Biotech — Obninsk Radiopharmaceuticals & Biologics',
      'nav.skip': 'Skip to main content',
      'brand.name': 'Protva Biotech',
      'nav.campus': 'Obninsk',
      'nav.pipeline': 'Pipeline',
      'nav.org': 'Organization',
      'nav.facilities': 'Manufacturing',
      'nav.portal': 'Clinical Portal',
      'nav.ux': 'Research',
      'hero.kicker': 'AO «Protva Biotech» · Obninsk Science City',
      'hero.title': 'Precision isotopes.<br>Engineered for oncology.',
      'hero.subtitle': 'Radiopharmaceutical synthesis, ISO Class 5 sterile biologics, and decay-calibrated delivery to oncology clinics in under four hours.',
      'hero.ctaPrimary': 'Explore pipeline →',
      'hero.ctaSecondary': 'Verify batch dose',
      'hero.noteTag': 'OBNINSK · 55.1078° N',
      'hero.noteText': 'EAEU GMP Decision No. 77 · 24 partner oncology centers',
      'hero.m1Label': 'Campus Area',
      'hero.m1Val': '38,400',
      'hero.m2Unit': 'm²',
      'hero.m2Label': 'Specialists',
      'hero.fte': 'FTE',
      'hero.m3Label': 'On-Time Target',
      'hero.m4Label': 'Regional Dispatch',
      'hero.hrs': 'hrs',
      'campus.eyebrow': 'Our Campus',
      'campus.stmtStrong': 'Built in Russia\'s First Science City,',
      'campus.stmtMuted': ' uniting cyclotron radiochemistry, sterile biologics, and four-hour cold-chain dispatch under one roof.',
      'pipe.stmtStrong': 'Six precision oncology programs,',
      'pipe.stmtMuted': ' from companion PET tracers to targeted alpha-therapy.',
      'org.stmtStrong': '642 specialists organized around',
      'org.stmtMuted': ' independent quality release and radiation safety veto authority.',
      'org.csoCaption': 'Prof. Elena Morozova, DSc · CSO',
      'fac.stmtStrong': 'Four gated stages,',
      'fac.stmtMuted': ' from cyclotron irradiation to calibrated clinical infusion.',
      'portal.stmtStrong': 'Verify any batch in one step,',
      'portal.stmtMuted': ' with live decay math and native iOS clinical tools.',
      'ux.stmtStrong': 'Tested assumptions,',
      'ux.stmtMuted': ' including features we invalidated and cut before launch.',
      'campus.title': 'Built in Obninsk.<br>Timed to every half-life.',
      'campus.lead': 'Located 100 km southwest of Moscow in Russia\'s historic First Science City, our four interconnected wings unify cyclotron radiochemistry, ISO Class 5 sterile fill-finish, and decay-aware cold-chain logistics under one quality system.',
      'campus.wingA.code': 'BLDG A',
      'campus.wingB.code': 'BLDG B',
      'campus.wingC.code': 'BLDG C',
      'campus.wingD.code': 'BLDG D',
      'campus.wingA.area': '9,200 m²',
      'campus.wingB.area': '8,600 m²',
      'campus.wingC.area': '12,400 m²',
      'campus.wingD.area': '8,200 m²',
      'campus.wingA.title': 'HQ & R&D Atrium',
      'campus.wingB.title': 'Cyclotron & Hot-Cells',
      'campus.wingC.title': 'ISO 5 Sterile Fill-Finish',
      'campus.wingD.title': 'QA/QC & Cold-Chain Hub',
      'campus.specArea': 'Floor Area',
      'campus.specTeams': 'Teams',
      'campus.specStandard': 'Standard',
      'campus.fig1Title': 'Grand Atrium & Molecular Lattice',
      'campus.fig1Cap': 'Honed travertine, acoustic Russian birch, and direct sightlines to the Obninsk pine forest.',
      'campus.fig2Title': 'Prof. Elena Morozova, DSc — CSO',
      'campus.fig2Cap': 'Leading 164 scientists across radiochemistry, targeted biologics, and preclinical oncology.',
      'pipe.eyebrow': 'Therapeutic & Diagnostic Pipeline',
      'pipe.title': 'Six precision programs.<br>From PET imaging to alpha-therapy.',
      'pipe.lead': 'Every candidate pairs a validated oncology target with strict EAEU GMP release controls. Filter by development stage or click any row for full molecular and clinical specifications.',
      'pipe.flagBadge': 'Flagship Theranostic · Concept Approved',
      'pipe.flagDesc': 'Targeted radioligand therapy for metastatic castration-resistant prostate cancer (mCRPC). Produced on-site with ≥ 95% radiochemical purity, sterile isolator fill-finish, and live decay-calibrated dosing per hospital infusion slot.',
      'pipe.halfLife': 'Half-Life (t½)',
      'pipe.flagHalf': '6.65 d',
      'pipe.purity': 'Purity Spec',
      'pipe.centers': 'Centers',
      'pipe.fAll': 'All (6)',
      'pipe.fApproved': 'Approved (2)',
      'pipe.fPhase3': 'Phase III (1)',
      'pipe.fPhase2': 'Phase II (2)',
      'pipe.fPhase1': 'Phase I (1)',
      'pipe.searchLabel': 'Filter compounds',
      'pipe.searchPh': 'Search code or indication…',
      'pipe.colCode': 'Compound',
      'pipe.colBrand': 'Program',
      'pipe.colIndication': 'Indication',
      'pipe.colModality': 'Modality',
      'pipe.colStage': 'Stage',
      'pipe.colCenters': 'Centers',
      'pipe.colAction': 'Details',
      'pipe.inspect': 'Inspect',
      'pipe.empty': 'No programs match your current filter.',
      'pipe.reset': 'Reset filters',
      'org.eyebrow': 'Governance & Structure',
      'org.title': '642 specialists.<br>Independent safety authority.',
      'org.lead': 'Both the Qualified Person (QP) and Radiation Safety Director hold independent batch-release and facility-halt veto power over manufacturing. Select any directorate to inspect sub-units and leadership.',
      'org.boardRole': 'Governance',
      'org.boardName': 'Board of Directors',
      'org.boardMeta': 'Strategic Oversight & Audit',
      'org.ceoRole': 'CEO · Executive Office',
      'org.ceoName': 'Dr. Alexey Voronov',
      'org.vetoTag': 'Safety Veto',
      'org.hseRole': 'Radiation Safety & HSE',
      'org.hseName': 'Andrei Petrov',
      'org.hseMeta': 'Independent Line · 12 FTE*',
      'org.footnote': '* Radiation Safety & HSE (12 FTE) is budgeted within Corporate Support (38 FTE total) with a direct dotted-line safety veto to the CEO. Exact total headcount: 18 + 164 + 196 + 82 + 88 + 56 + 38 = 642 FTE.',
      'fac.eyebrow': 'Manufacturing & Quality Assurance',
      'fac.title': 'ISO Class 5 purity.<br>Six gated quality steps.',
      'fac.lead': 'Every dose travels through closed hot-cell radiosynthesis, robotic isolator fill-finish, independent analytical release, and NFC-monitored shielded transport before reaching a hospital bay.',
      'fac.tag1': 'WING B · 14 HOT-CELLS',
      'fac.tag2': 'WING C · ISO CLASS 5',
      'fac.tag3': 'WING D · TYPE-A SHIELDED',
      'fac.c1Title': 'Automated Radiochemistry & Hot-Cell Suite',
      'fac.c1Desc': '18/9 MeV medical cyclotron coupled to closed cassette synthesis for ¹⁷⁷Lu, ⁶⁸Ga, ¹⁸F, and ²²⁵Ac with zero manual operator exposure.',
      'fac.c2Title': 'Single-Use Biologics & Isolators',
      'fac.c2Desc': '4 × 2,000 L single-use bioreactors, Grade A sterile fill-finish line, and automated lyophilization.',
      'fac.c3Title': 'Decay-Aware Cold-Chain Dispatch',
      'fac.c3Desc': 'Continuous NFC temperature and MBq tracking to Moscow oncology centers in under 4 hours.',
      'fac.s1': 'Irradiation',
      'fac.s1d': '18/9 MeV target extraction',
      'fac.s2': 'Synthesis',
      'fac.s2d': 'Closed leaded hot-cells',
      'fac.s3': 'Fill-Finish',
      'fac.s3d': 'ISO 5 Grade A isolators',
      'fac.s4': 'QP Release',
      'fac.s4d': 'HPLC-MS & sterility veto',
      'fac.s5': 'Dispatch',
      'fac.s5d': '< 4h regional · 14h air',
      'fac.s6': 'Verify',
      'fac.s6d': 'Live clinic MBq check',
      'portal.eyebrow': 'Clinical Ecosystem · Web & iOS',
      'portal.title': 'Verify any dose in one step.<br>Built for real hospitals.',
      'portal.lead': 'Designed around clinical safety: one-field starter lookup, honest error vs. timeout separation, and a native iOS Companion respecting Apple Human Interface Guidelines, Dynamic Type, and Dark Mode.',
      'portal.vTitle': 'Live Batch & Decay Verifier',
      'portal.demoTag': 'Interactive Demo',
      'portal.vSub': 'Enter a lot code or select a sample below to inspect live decay-corrected MBq activity and QP release status.',
      'portal.inputLabel': 'Batch ID (e.g., PB-177-2641)',
      'portal.checkBtn': 'Verify Lot',
      'portal.checking': 'Checking…',
      'portal.hint': 'Try a verified sample or simulate an offline timeout state.',
      'portal.chipHold': 'PB-225-0812 · Hold',
      'portal.simTimeout': 'Simulate Timeout',
      'portal.bayTitle': 'Hospital Dispatch Alerts',
      'portal.baySub': 'Event-only QP release notifications — zero marketing or guilt streaks.',
      'portal.errEmpty': 'Enter a batch ID such as PB-177-2641 to check release status.',
      'portal.errFormat': 'Format should look like PB-177-2641 (letters, isotope code, 4 digits). Your entry is kept above so you can edit it.',
      'portal.errNotFound': 'No demonstration lot matches "{id}". Try PB-177-2641, PB-068-1904, or PB-225-0812.',
      'portal.timeoutTitle': 'Connection timed out — status unknown',
      'portal.timeoutBody': 'No reply from the verification service. This does NOT mean the lot is invalid or rejected. Retry safely with the same lot ID.',
      'portal.retryBtn': 'Retry check',
      'portal.toastAlertsOn': 'Event-only QP release alerts enabled (local demo).',
      'portal.toastAlertsOff': 'Alerts turned off. No notifications will be sent.',
      'portal.toastFilterReset': 'Filters reset to show all 6 programs.',
      'ios.darkMode': 'Dark Mode',
      'ios.lightMode': 'Light Mode',
      'ios.largeType': 'Larger Text',
      'ios.stdType': 'Standard Text',
      'ios.tabToday': 'Today',
      'ios.tabBatches': 'Lots',
      'ios.tabCold': 'Transit',
      'ios.tabAlerts': 'Alerts',
      'ux.eyebrow': 'Evidence & Craft · All 11 UX Skills',
      'ux.title': 'Tested assumptions.<br>Zero dark patterns.',
      'ux.lead': 'Every design choice on this platform maps to a documented UX principle and Lean UX hypothesis—including a feature we deliberately invalidated and killed before shipping.',
      'ux.stripTitle': 'Applied Design Frameworks (11 / 11)',
      'ux.auditLink': 'Read full audit dossier →',
      'footer.address': '139 Lenina Ave, Bldg. A–D · Obninsk, Kaluga Region, 249035, Russia<br>55.1078° N, 36.6054° E · First Science City Cluster',
      'footer.col1': 'Platform',
      'footer.col2': 'Documentation',
      'footer.dossier': 'Corporate Dossier (MD)',
      'footer.audit': '11-Skill UX Audit (MD)',
      'footer.instLabel': 'Institutional Support Layout (Concept Demo)',
      'footer.inst1Title': 'Government of Kaluga Region',
      'footer.inst1Sub': 'admoblkaluga.ru · Regional authority',
      'footer.inst2Title': 'Moy Biznes · Kaluga',
      'footer.inst2Sub': 'mbkaluga.ru · SME Support Center',
      'footer.inst3Title': 'National Projects of Russia',
      'footer.inst3Sub': 'Ministry of Economic Development · Federal',
      'footer.legal': '© 2026 Protva Biotech JSC (АО «Протва Биотех»). Illustrative concept & architectural demonstration dossier — registration IDs and clinical approvals are prototype figures.',
      'search.title': 'Search Protva Biotech',
      'search.label': 'Search compounds, departments, or buildings',
      'search.ph': 'e.g. PSMA, Cyclotron, Morozova, Building C…',
      'search.empty': 'No matches found. Try "PSMA", "QP", or "Wing B".',
      'common.undo': 'Undo',
      'res.status': 'Release Status',
      'res.activity': 'Live Activity (calc.)',
      'res.purity': 'Radiochemical Purity',
      'res.temp': 'Cold-Chain Temp',
      'res.qp': 'QP Sign-Off',
      'res.eta': 'Dispatch Window',
      'res.formula': 'Calculated via exponential decay A(t) = A₀ · 2^(−t/t½) from calibration reference.'
    },
    ru: {
      title: 'Протва Биотех — Радиофармацевтика и биопрепараты, Обнинск',
      'nav.skip': 'Перейти к основному содержимому',
      'brand.name': 'Протва Биотех',
      'nav.campus': 'Обнинск',
      'nav.pipeline': 'Портфель',
      'nav.org': 'Структура',
      'nav.facilities': 'Производство',
      'nav.portal': 'Портал клиники',
      'nav.ux': 'Исследования',
      'hero.kicker': 'АО «Протва Биотех» · Наукоград Обнинск',
      'hero.title': 'Точные изотопы.<br>Для онкологии.',
      'hero.subtitle': 'Синтез радиофармпрепаратов, стерильный розлив ISO класс 5 и калиброванная доставка в онкоцентры менее чем за 4 часа.',
      'hero.ctaPrimary': 'Открыть портфель →',
      'hero.ctaSecondary': 'Проверить серию',
      'hero.noteTag': 'ОБНИНСК · 55.1078° с.ш.',
      'hero.noteText': 'GMP ЕАЭС № 77 · 24 онкоцентра-партнёра',
      'hero.m1Label': 'Площадь кампуса',
      'hero.m1Val': '38 400',
      'hero.m2Unit': 'м²',
      'hero.m2Label': 'Специалисты',
      'hero.fte': 'чел.',
      'hero.m3Label': 'Точность доставки',
      'hero.m4Label': 'Поставка в регион',
      'hero.hrs': 'ч',
      'campus.eyebrow': 'Кампус',
      'campus.stmtStrong': 'Создано в Первом наукограде России,',
      'campus.stmtMuted': ' объединяя циклотронную радиохимию, стерильные биопрепараты и 4-часовую холодную цепь под одной крышей.',
      'pipe.stmtStrong': 'Шесть программ в онкологии,',
      'pipe.stmtMuted': ' от ПЭТ-трейсеров до таргетной альфа-терапии.',
      'org.stmtStrong': '642 специалиста вокруг',
      'org.stmtMuted': ' независимого выпуска QP и права вето радиационной безопасности.',
      'org.csoCaption': 'Проф. Елена Морозова, д.х.н. · CSO',
      'fac.stmtStrong': 'Четыре контура контроля,',
      'fac.stmtMuted': ' от облучения на циклотроне до калиброванной инфузии в клинике.',
      'portal.stmtStrong': 'Проверка серии в один шаг,',
      'portal.stmtMuted': ' с расчётом распада и нативным iOS-приложением.',
      'ux.stmtStrong': 'Проверенные гипотезы,',
      'ux.stmtMuted': ' включая функции, которые мы отменили до запуска.',
      'campus.title': 'Создано в Обнинске.<br>С учётом периода полураспада.',
      'campus.lead': 'В 100 км к юго-западу от Москвы, в Первом наукограде России, четыре корпуса объединяют циклотронную радиохимию, стерильный розлив ISO 5 и холодную цепь под единой системой качества.',
      'campus.wingA.code': 'КОРПУС A',
      'campus.wingB.code': 'КОРПУС B',
      'campus.wingC.code': 'КОРПУС C',
      'campus.wingD.code': 'КОРПУС D',
      'campus.wingA.area': '9 200 м²',
      'campus.wingB.area': '8 600 м²',
      'campus.wingC.area': '12 400 м²',
      'campus.wingD.area': '8 200 м²',
      'campus.wingA.title': 'Штаб-квартира и R&D',
      'campus.wingB.title': 'Циклотрон и горячие камеры',
      'campus.wingC.title': 'Стерильный розлив ISO 5',
      'campus.wingD.title': 'QC и холодовая логистика',
      'campus.specArea': 'Площадь',
      'campus.specTeams': 'Команды',
      'campus.specStandard': 'Стандарт',
      'campus.fig1Title': 'Главный атриум и молекулярная решётка',
      'campus.fig1Cap': 'Травертин, акустические рейки из русской берёзы и вид на сосновый бор Обнинска.',
      'campus.fig2Title': 'Проф. Елена Морозова, д.х.н. — CSO',
      'campus.fig2Cap': 'Руководит 164 учёными в области радиохимии, биопрепаратов и доклинической онкологии.',
      'pipe.eyebrow': 'Клинический и коммерческий портфель',
      'pipe.title': 'Шесть программ.<br>От ПЭТ-диагностики до альфа-терапии.',
      'pipe.lead': 'Каждый препарат проходит строгий контроль качества GMP ЕАЭС. Фильтруйте по фазе разработки или откройте строку для полных характеристик.',
      'pipe.flagBadge': 'Флагманский тераностик · Концепт одобрен',
      'pipe.flagDesc': 'Таргетная радиолигандная терапия метастатического рака предстательной железы (мКРРПЖ). Радиохимическая чистота ≥ 95%, розлив в изоляторе и расчёт активности на время инфузии.',
      'pipe.halfLife': 'Полураспад (t½)',
      'pipe.flagHalf': '6,65 дн.',
      'pipe.purity': 'Чистота',
      'pipe.centers': 'Онкоцентры',
      'pipe.fAll': 'Все (6)',
      'pipe.fApproved': 'Одобрены (2)',
      'pipe.fPhase3': 'Фаза III (1)',
      'pipe.fPhase2': 'Фаза II (2)',
      'pipe.fPhase1': 'Фаза I (1)',
      'pipe.searchLabel': 'Фильтр препаратов',
      'pipe.searchPh': 'Поиск по коду или нозологии…',
      'pipe.colCode': 'Код',
      'pipe.colBrand': 'Программа',
      'pipe.colIndication': 'Показание',
      'pipe.colModality': 'Модальность',
      'pipe.colStage': 'Статус',
      'pipe.colCenters': 'Центры',
      'pipe.colAction': 'Детали',
      'pipe.inspect': 'Открыть',
      'pipe.empty': 'По текущему фильтру программы не найдены.',
      'pipe.reset': 'Сбросить фильтры',
      'org.eyebrow': 'Управление и оргструктура',
      'org.title': '642 специалиста.<br>Независимый контроль безопасности.',
      'org.lead': 'Уполномоченное лицо по качеству (QP) и главный инженер по радиационной безопасности имеют право независимого вето на выпуск серии и остановку линии.',
      'org.boardRole': 'Управление',
      'org.boardName': 'Совет директоров',
      'org.boardMeta': 'Стратегия и аудит',
      'org.ceoRole': 'Генеральный директор · Аппарат',
      'org.ceoName': 'Д-р Алексей Воронов',
      'org.vetoTag': 'Вето безопасности',
      'org.hseRole': 'Радиационная безопасность и ОТ',
      'org.hseName': 'Андрей Петров',
      'org.hseMeta': 'Независимая линия · 12 чел.*',
      'org.footnote': '* Служба радиационной безопасности (12 чел.) входит в бюджет корпоративной поддержки (38 чел.) с прямым правом вето перед генеральным директором. Итого: 18 + 164 + 196 + 82 + 88 + 56 + 38 = 642 чел.',
      'fac.eyebrow': 'Производство и контроль качества',
      'fac.title': 'Чистота ISO класс 5.<br>Шесть контуров контроля.',
      'fac.lead': 'Каждая доза проходит закрытый синтез в горячих камерах, роботизированный розлив, независимый выпуск QP и экранированную доставку с NFC-мониторингом.',
      'fac.tag1': 'КОРПУС B · 14 КАМЕР',
      'fac.tag2': 'КОРПУС C · ISO КЛАСС 5',
      'fac.tag3': 'КОРПУС D · ТИП A ЗАЩИТА',
      'fac.c1Title': 'Автоматизированная радиохимия и горячие камеры',
      'fac.c1Desc': 'Медицинский циклотрон 18/9 МэВ и закрытый кассетный синтез ¹⁷⁷Lu, ⁶⁸Ga, ¹⁸F и ²²⁵Ac без ручного облучения персонала.',
      'fac.c2Title': 'Одноразовые биореакторы и изоляторы',
      'fac.c2Desc': '4 × 2 000 л одноразовых биореактора, линия стерильного розлива класса А и лиофильная сушка.',
      'fac.c3Title': 'Холодовая цепь с учётом распада',
      'fac.c3Desc': 'Непрерывный NFC-контроль температуры и активности МБк с доставкой в онкоцентры Москвы менее чем за 4 ч.',
      'fac.s1': 'Облучение',
      'fac.s1d': 'Циклотрон 18/9 МэВ',
      'fac.s2': 'Синтез',
      'fac.s2d': 'Закрытые горячие камеры',
      'fac.s3': 'Розлив',
      'fac.s3d': 'Изоляторы ISO 5 (кл. A)',
      'fac.s4': 'Выпуск QP',
      'fac.s4d': 'ВЭЖХ-МС и стерильность',
      'fac.s5': 'Логистика',
      'fac.s5d': '< 4 ч регион · 14 ч авиа',
      'fac.s6': 'Приёмка',
      'fac.s6d': 'Проверка МБк в клинике',
      'portal.eyebrow': 'Цифровая экосистема · Web и iOS',
      'portal.title': 'Проверка дозы в один шаг.<br>Для реальных больниц.',
      'portal.lead': 'Спроектировано вокруг безопасности: поиск по одному полю, честное разделение ошибки и тайм-аута, а также нативный iOS-компаньон по гайдлайнам Apple HIG.',
      'portal.vTitle': 'Проверка серии и расчёт распада',
      'portal.demoTag': 'Интерактивное демо',
      'portal.vSub': 'Введите номер серии или выберите образец ниже, чтобы проверить активность (МБк) и статус выпуска QP.',
      'portal.inputLabel': 'Номер серии (например, PB-177-2641)',
      'portal.checkBtn': 'Проверить',
      'portal.checking': 'Проверка…',
      'portal.hint': 'Выберите проверенный образец или симуляцию тайм-аута сети.',
      'portal.chipHold': 'PB-225-0812 · Удерж.',
      'portal.simTimeout': 'Симулировать тайм-аут',
      'portal.bayTitle': 'Уведомления о выпуске QP',
      'portal.baySub': 'Только реальные события допуска серий — без спама и серий-стриков.',
      'portal.errEmpty': 'Введите номер серии, например PB-177-2641.',
      'portal.errFormat': 'Формат: PB-177-2641 (буквы, код изотопа, 4 цифры). Ваш ввод сохранён выше.',
      'portal.errNotFound': 'Демо-серия «{id}» не найдена. Попробуйте PB-177-2641, PB-068-1904 или PB-225-0812.',
      'portal.timeoutTitle': 'Превышено время ожидания — статус неизвестен',
      'portal.timeoutBody': 'Ответ от сервиса проверки не получен. Это НЕ означает, что серия забракована. Повторите запрос с тем же номером.',
      'portal.retryBtn': 'Повторить',
      'portal.toastAlertsOn': 'Уведомления о выпуске QP включены (локальное демо).',
      'portal.toastAlertsOff': 'Уведомления выключены.',
      'portal.toastFilterReset': 'Фильтры сброшены — показаны все 6 программ.',
      'ios.darkMode': 'Тёмная тема',
      'ios.lightMode': 'Светлая тема',
      'ios.largeType': 'Крупный шрифт',
      'ios.stdType': 'Обычный шрифт',
      'ios.tabToday': 'Сегодня',
      'ios.tabBatches': 'Серии',
      'ios.tabCold': 'Транзит',
      'ios.tabAlerts': 'События',
      'ux.eyebrow': 'Доказательный дизайн · Все 11 UX-скиллов',
      'ux.title': 'Проверенные гипотезы.<br>Без тёмных паттернов.',
      'ux.lead': 'Каждое решение опирается на документированный UX-принцип и гипотезу Lean UX — включая функцию, которую мы сознательно отменили после теста.',
      'ux.stripTitle': 'Применённые фреймворки (11 / 11)',
      'ux.auditLink': 'Открыть полный аудит →',
      'footer.address': '249035, Россия, Калужская обл., г. Обнинск, пр-кт Ленина, стр. 139<br>55.1078° с.ш., 36.6054° в.д. · Кластер «Обнинск»',
      'footer.col1': 'Платформа',
      'footer.col2': 'Документация',
      'footer.dossier': 'Корпоративное досье (MD)',
      'footer.audit': 'Аудит 11 UX-скиллов (MD)',
      'footer.instLabel': 'Блок государственной поддержки (демо-макет)',
      'footer.inst1Title': 'Правительство Калужской области',
      'footer.inst1Sub': 'admoblkaluga.ru · Региональный портал',
      'footer.inst2Title': 'мой бизнес',
      'footer.inst2Sub': 'mbkaluga.ru · Центр поддержки МСП',
      'footer.inst3Title': 'Национальные проекты России',
      'footer.inst3Sub': 'Минэкономразвития РФ · Федеральный проект',
      'footer.legal': '© 2026 АО «Протва Биотех». Иллюстративный концепт и демонстрационное досье — идентификаторы и клинические статусы являются прототипными данными.',
      'search.title': 'Поиск по Протва Биотех',
      'search.label': 'Поиск препаратов, подразделений или корпусов',
      'search.ph': 'Например: PSMA, Циклотрон, Морозова, Корпус C…',
      'search.empty': 'Совпадений нет. Попробуйте «PSMA», «QP» или «Корпус B».',
      'common.undo': 'Отменить',
      'res.status': 'Статус выпуска',
      'res.activity': 'Текущая активность (расч.)',
      'res.purity': 'Радиохим. чистота',
      'res.temp': 'Температура цепи',
      'res.qp': 'Подпись QP',
      'res.eta': 'Окно доставки',
      'res.formula': 'Рассчитано по закону распада A(t) = A₀ · 2^(−t/t½) от момента калибровки.'
    }
  };

  /* -------------------------------------------------------------------
     2. DOMAIN DATASETS (Synced 1:1 with docs/CORPORATE_DOSSIER.md)
     ------------------------------------------------------------------- */
  const WINGS = {
    A: {
      img: 'assets/images/hq-obninsk-doc.jpg',
      code: { en: 'BLDG A · 55.1078° N, 36.6054° E', ru: 'КОРПУС A · 55.1078° с.ш., 36.6054° в.д.' },
      area: { en: '9,200 m²', ru: '9 200 м²' },
      teams: { en: '182 FTE', ru: '182 чел.' },
      std: { en: 'LEED Gold eq.', ru: 'LEED Gold (экв.)' },
      title: { en: 'Building A — HQ & Translational R&D', ru: 'Корпус A — Штаб-квартира и R&D' },
      desc: {
        en: 'Concrete-and-glass research wing housing bioinformatics, molecular modeling, clinical command center, and executive governance in Obninsk.',
        ru: 'Исследовательский корпус с биоинформатикой, молекулярным моделированием, клиническим штабом и аппаратом управления в Обнинске.'
      }
    },
    B: {
      img: 'assets/images/hotcell-doc.jpg',
      code: { en: 'BLDG B · 18/9 MeV VAULT', ru: 'КОРПУС B · ЦИКЛОТРОН 18/9 МэВ' },
      area: { en: '8,600 m²', ru: '8 600 м²' },
      teams: { en: '110 FTE', ru: '110 чел.' },
      std: { en: 'NRB-99 / GMP', ru: 'НРБ-99 / GMP' },
      title: { en: 'Building B — Cyclotron & Hot-Cell Radiochemistry', ru: 'Корпус B — Циклотрон и радиохимический комплекс' },
      desc: {
        en: 'Self-shielded 18/9 MeV medical cyclotron connected to 14 leaded hot-cells for closed cassette synthesis of ¹⁷⁷Lu, ⁶⁸Ga, ¹⁸F, and ²²⁵Ac isotopes with continuous radiation monitoring.',
        ru: 'Защищённый циклотрон 18/9 МэВ и 14 свинцовых горячих камер для закрытого синтеза ¹⁷⁷Lu, ⁶⁸Ga, ¹⁸F и ²²⁵Ac под постоянным дозиметрическим контролем.'
      }
    },
    C: {
      img: 'assets/images/cleanroom-lab.jpg',
      code: { en: 'BLDG C · ISO CLASS 5', ru: 'КОРПУС C · ISO КЛАСС 5' },
      area: { en: '12,400 m²', ru: '12 400 м²' },
      teams: { en: '190 FTE', ru: '190 чел.' },
      std: { en: 'GMP EAEU #77', ru: 'GMP ЕАЭС № 77' },
      title: { en: 'Building C — Biologics & Sterile Fill-Finish (GMP)', ru: 'Корпус C — Биопрепараты и стерильный розлив (GMP)' },
      desc: {
        en: 'Four 2,000 L single-use bioreactors, Grade A closed isolator fill-finish lines, automated lyophilization tunnel, and 100% optical robotic vial inspection.',
        ru: 'Четыре одноразовых биореактора по 2 000 л, изоляторы класса A для стерильного розлива, лиофилизация и 100% оптический контроль флаконов.'
      }
    },
    D: {
      img: 'assets/images/coldchain-dispatch.jpg',
      code: { en: 'BLDG D · TYPE-A DISPATCH', ru: 'КОРПУС D · ДОСТАВКА ТИП A' },
      area: { en: '8,200 m²', ru: '8 200 м²' },
      teams: { en: '160 FTE', ru: '160 чел.' },
      std: { en: 'GDP / ISO 13485', ru: 'GDP / ISO 13485' },
      title: { en: 'Building D — QA/QC Labs & Shielded Cold-Chain Hub', ru: 'Корпус D — Лаборатории QC и холодовый хаб' },
      desc: {
        en: 'Independent HPLC-MS/MS and sterility labs, −80°C and 2–8°C vaults, plus shielded Type-A dispatch docks delivering doses to Moscow hospitals in under 4 hours.',
        ru: 'Независимые лаборатории ВЭЖХ-МС и стерильности, хранилища −80°C и 2–8°C, а также экранированные доки доставки в онкоцентры менее чем за 4 часа.'
      }
    }
  };

  const PIPELINE = [
    {
      code: 'PB-177Lu-PSMA', brand: 'PROTON-1', stage: 'approved', centers: 24,
      halfLife: { en: '6.65 d', ru: '6,65 дн.' }, purity: '≥ 95.0%', isotope: '¹⁷⁷Lu',
      indication: { en: 'mCRPC Prostate Cancer', ru: 'мКРРПЖ (рак простаты)' },
      modality: { en: 'Targeted Radioligand (¹⁷⁷Lu)', ru: 'Радиолиганд (¹⁷⁷Lu)' },
      stageLabel: { en: 'Approved (Concept)', ru: 'Одобрен (концепт)' },
      summary: {
        en: 'First-line radioligand therapy targeting PSMA-expressing metastatic prostate lesions. Delivered ready-to-infuse in calibrated Type-A shielded vials.',
        ru: 'Радиолигандная терапия PSMA-позитивных метастазов рака предстательной железы. Поставляется готовой к инфузии в экранированных флаконах типа A.'
      }
    },
    {
      code: 'PB-68Ga-DOTATATE', brand: 'NEUROSCAN', stage: 'approved', centers: 19,
      halfLife: { en: '68 min', ru: '68 мин' }, purity: '≥ 96.5%', isotope: '⁶⁸Ga',
      indication: { en: 'Neuroendocrine Tumors (NET)', ru: 'Нейроэндокринные опухоли' },
      modality: { en: 'PET/CT Diagnostic (⁶⁸Ga)', ru: 'ПЭТ/КТ диагностика (⁶⁸Ga)' },
      stageLabel: { en: 'Approved (Concept)', ru: 'Одобрен (концепт)' },
      summary: {
        en: 'High-affinity somatostatin receptor PET tracer paired with rapid morning cyclotron/generator dispatch inside Moscow and Kaluga regions.',
        ru: 'Высокоаффинный ПЭТ-трейсер рецепторов соматостатина с утренней экспресс-доставкой по Калужской области и Москве.'
      }
    },
    {
      code: 'PB-225Ac-HER2', brand: 'ALPHA-BREAST', stage: 'phase3', centers: 14,
      halfLife: { en: '9.92 d', ru: '9,92 дн.' }, purity: '≥ 94.0%', isotope: '²²⁵Ac',
      indication: { en: 'HER2+ Refractory Solid Tumors', ru: 'HER2+ рефрактерные опухоли' },
      modality: { en: 'Targeted Alpha-Therapy (²²⁵Ac)', ru: 'Альфа-терапия (²²⁵Ac)' },
      stageLabel: { en: 'Phase III', ru: 'Фаза III' },
      summary: {
        en: 'Ultra-short-range high-LET alpha emitter conjugated to an engineered HER2 nanobody, sparing healthy surrounding marrow and organ tissue.',
        ru: 'Альфа-эмиттер с коротким пробегом излучения, конъюгированный с нанотелом HER2 для защиты здоровых тканей.'
      }
    },
    {
      code: 'PB-401 mAb', brand: 'KASKAD-PD1', stage: 'phase2', centers: 9,
      halfLife: { en: '18 d', ru: '18 дн.' }, purity: '≥ 99.1%', isotope: 'mAb',
      indication: { en: 'Non-Small Cell Lung Cancer', ru: 'НМРЛ (рак лёгкого)' },
      modality: { en: 'Bispecific PD-1/LAG-3 mAb', ru: 'Биспецифическое антитело' },
      stageLabel: { en: 'Phase II', ru: 'Фаза II' },
      summary: {
        en: 'Humanized bispecific checkpoint inhibitor manufactured in Building C 2,000 L single-use bioreactors under ISO Class 5 sterility.',
        ru: 'Гуманизированный биспецифический ингибитор контрольных точек, производимый в биореакторах 2 000 л корпуса C.'
      }
    },
    {
      code: 'PB-18F-FAPI', brand: 'FIBROMAP', stage: 'phase2', centers: 8,
      halfLife: { en: '110 min', ru: '110 мин' }, purity: '≥ 97.2%', isotope: '¹⁸F',
      indication: { en: 'Pancreatic & Gastric Imaging', ru: 'Опухоли ПЖ и желудка' },
      modality: { en: 'CAF-Targeted PET Tracer (¹⁸F)', ru: 'ПЭТ-трейсер CAF (¹⁸F)' },
      stageLabel: { en: 'Phase II', ru: 'Фаза II' },
      summary: {
        en: 'Next-generation fibroblast activation protein inhibitor tracer offering high tumor-to-background contrast without fasting requirements.',
        ru: 'Ингибитор белка активации фибробластов нового поколения с высоким контрастом опухоль/фон без строгой диеты перед ПЭТ.'
      }
    },
    {
      code: 'PB-902 LNP', brand: 'NUKLEARNA', stage: 'phase1', centers: 3,
      halfLife: { en: 'Cold 2–8°C', ru: '2–8 °C' }, purity: '≥ 92.0%', isotope: 'mRNA',
      indication: { en: 'Glioblastoma Multiforme', ru: 'Мультиформная глиобластома' },
      modality: { en: 'LNP-mRNA Cytokine Therapy', ru: 'мРНК-цитокины в LNP' },
      stageLabel: { en: 'Phase I / Pre-IND', ru: 'Фаза I / Pre-IND' },
      summary: {
        en: 'Locally delivered lipid-nanoparticle mRNA construct designed to remodel the immunosuppressive glioblastoma microenvironment.',
        ru: 'Липидные наночастицы с мРНК для локального ремоделирования иммуносупрессивного микроокружения глиобластомы.'
      }
    }
  ];

  const DEPARTMENTS = {
    exec: {
      fte: 18,
      role: { en: 'CEO · Executive Office', ru: 'Генеральный директор · Аппарат' },
      lead: { en: 'Dr. Alexey Voronov', ru: 'Д-р Алексей Воронов' },
      title: { en: 'Executive Office & Governance', ru: 'Аппарат генерального директора' },
      desc: {
        en: '18 years leading nuclear medicine and GMP biopharma expansion. Coordinates board strategy, Kaluga cluster partnerships, and independent safety oversight.',
        ru: '18 лет опыта в ядерной медицине и GMP-производстве. Отвечает за стратегию, партнёрства в кластере и независимый контроль безопасности.'
      },
      subs: [
        { name: { en: 'Strategy & Alliances', ru: 'Стратегия и альянсы' }, count: 8 },
        { name: { en: 'Internal Audit', ru: 'Внутренний аудит' }, count: 6 },
        { name: { en: 'Board Secretariat', ru: 'Секретариат совета' }, count: 4 }
      ]
    },
    hse: {
      fte: 12,
      role: { en: 'Independent Safety Line', ru: 'Независимая линия безопасности' },
      lead: { en: 'Andrei Petrov', ru: 'Андрей Петров' },
      title: { en: 'Radiation Safety & HSE', ru: 'Радиационная безопасность и ОТ' },
      desc: {
        en: 'Holds direct veto authority over cyclotron and hot-cell operations. Budgeted inside Corporate Support (38 FTE) so production schedules never pressure safety.',
        ru: 'Обладает правом независимого вето на работу циклотрона и горячих камер. Финансируется в блоке поддержки (38 чел.) для исключения конфликта интересов.'
      },
      subs: [
        { name: { en: 'Dosimetry Control', ru: 'Дозиметрический контроль' }, count: 6 },
        { name: { en: 'Environmental Safety', ru: 'Экологическая служба' }, count: 4 },
        { name: { en: 'Emergency Drills', ru: 'Аварийное реагирование' }, count: 2 }
      ]
    },
    rd: {
      fte: 164,
      role: { en: 'CSO · Science Directorate', ru: 'Директор по науке (CSO)' },
      lead: { en: 'Prof. Elena Morozova, DSc', ru: 'Проф. Елена Морозова, д.х.н.' },
      title: { en: 'R&D & Translational Science', ru: 'R&D и трансляционная наука' },
      desc: {
        en: 'Discovers novel chelators, bispecific antibodies, and LNP-mRNA oncology candidates with in-house molecular dynamics and preclinical pharmacology.',
        ru: 'Разработка новых хелаторов, биспецифических антител и мРНК-платформ с собственной доклинической базой и биоинформатикой.'
      },
      subs: [
        { name: { en: 'Radiochemistry', ru: 'Радиохимия' }, count: 48 },
        { name: { en: 'Molecular Biologics', ru: 'Молекулярная биология' }, count: 56 },
        { name: { en: 'Preclinical & Bioinfo', ru: 'Доклиника и биоинфо' }, count: 60 }
      ]
    },
    ops: {
      fte: 196,
      role: { en: 'COO · GMP Operations', ru: 'Операционный директор (COO)' },
      lead: { en: 'Dmitry Sokolov', ru: 'Дмитрий Соколов' },
      title: { en: 'Manufacturing & GMP Operations', ru: 'Производство и GMP-комплекс' },
      desc: {
        en: 'Operates Buildings B and C round-the-clock: cyclotron irradiation, 14 hot-cells, 4×2,000 L bioreactors, and ISO Class 5 sterile fill-finish.',
        ru: 'Круглосуточная эксплуатация корпусов B и C: циклотрон, 14 горячих камер, биореакторы 4×2 000 л и стерильный розлив ISO 5.'
      },
      subs: [
        { name: { en: 'Cyclotron & Hot-Cells', ru: 'Циклотрон и камеры' }, count: 62 },
        { name: { en: 'Sterile Fill-Finish', ru: 'Стерильный розлив' }, count: 84 },
        { name: { en: 'Engineering & HVAC', ru: 'Инженерия и чистые зоны' }, count: 50 }
      ]
    },
    clin: {
      fte: 82,
      role: { en: 'CMO · Clinical & Safety', ru: 'Медицинский директор (CMO)' },
      lead: { en: 'Dr. Natalia Volkova', ru: 'Д-р Наталья Волкова' },
      title: { en: 'Clinical Development & PV', ru: 'Клинические исследования и ФН' },
      desc: {
        en: 'Executes Phase I–III multi-center oncology studies across 24 partner hospitals while running 24/7 pharmacovigilance signal detection.',
        ru: 'Проведение многоцентровых онкоисследований I–III фаз в 24 клиниках и круглосуточный мониторинг фармаконадзора.'
      },
      subs: [
        { name: { en: 'Clinical Operations', ru: 'Клинические операции' }, count: 44 },
        { name: { en: 'Medical Affairs', ru: 'Медицинский отдел' }, count: 22 },
        { name: { en: 'Pharmacovigilance', ru: 'Фармаконадзор' }, count: 16 }
      ]
    },
    qa: {
      fte: 88,
      role: { en: 'VP Quality · QP', ru: 'Директор по качеству (QP)' },
      lead: { en: 'Mikhail Lebedev', ru: 'Михаил Лебедев' },
      title: { en: 'QA, Analytical QC & Regulatory', ru: 'Качество, QC и регистрация' },
      desc: {
        en: 'Independent Qualified Person (QP) holding final batch-release signature under EAEU GMP Decision No. 77 and Federal Law 61-FZ.',
        ru: 'Независимое уполномоченное лицо (QP) с правом финального выпуска серий по GMP ЕАЭС № 77 и ФЗ № 61-ФЗ.'
      },
      subs: [
        { name: { en: 'QA / QMS Systems', ru: 'Система качества (QA)' }, count: 36 },
        { name: { en: 'Analytical QC Lab', ru: 'Аналитика (QC)' }, count: 34 },
        { name: { en: 'EAEU / GRLS Reg', ru: 'Регистрация ЕАЭС / ГРЛС' }, count: 18 }
      ]
    },
    comm: {
      fte: 56,
      role: { en: 'VP Cold-Chain & Digital', ru: 'Логистика и цифровые решения' },
      lead: { en: 'Irina Kuznetsova', ru: 'Ирина Кузнецова' },
      title: { en: 'Commercial, Cold-Chain & Digital', ru: 'Доступ, холодовая цепь и IT' },
      desc: {
        en: 'Manages oncology hospital partnerships, decay-aware shielded courier routing, and the Clinical Companion web/iOS ecosystem.',
        ru: 'Работа с онкоцентрами, экранированная логистика с учётом распада и цифровая экосистема Clinical Companion.'
      },
      subs: [
        { name: { en: 'Hospital Access', ru: 'Работа с онкоцентрами' }, count: 24 },
        { name: { en: 'Cold-Chain Dispatch', ru: 'Холодовая доставка' }, count: 20 },
        { name: { en: 'Digital Companion', ru: 'Цифровой продукт' }, count: 12 }
      ]
    },
    corp: {
      fte: 38,
      role: { en: 'CFO · Corporate Ops', ru: 'Финансовый директор (CFO)' },
      lead: { en: 'Sergey Orlov', ru: 'Сергей Орлов' },
      title: { en: 'Corporate Support & HSE Budget', ru: 'Финансы, право, HR и ОТ' },
      desc: {
        en: 'Oversees capital expenditure, legal compliance, Obninsk talent academy, and provides ring-fenced funding for the independent HSE team (12 FTE).',
        ru: 'Управляет финансами, правом, академией талантов в Обнинске и защищённым бюджетом службы радиационной безопасности (12 чел.).'
      },
      subs: [
        { name: { en: 'Finance & Legal', ru: 'Финансы и право' }, count: 16 },
        { name: { en: 'HR & Academy', ru: 'HR и академия' }, count: 10 },
        { name: { en: 'HSE (Indep. Line)*', ru: 'РБ и ОТ (незав.)*' }, count: 12 }
      ]
    }
  };

  /* Sample batches with REAL radioactive half-life calculation */
  const BATCHES = {
    'PB-177-2641': {
      compound: 'PB-177Lu-PSMA',
      status: 'released',
      refMbq: 7400,
      halfLifeHours: 6.65 * 24,
      elapsedHours: 14.2,
      purity: '97.4%',
      temp: '4.1 °C',
      qp: 'M. Lebedev · 06:18 MSK',
      eta: { en: 'Bay 3 · In Transit (ETA 10:15 MSK)', ru: 'Док 3 · В пути (прибытие 10:15 МСК)' }
    },
    'PB-068-1904': {
      compound: 'PB-68Ga-DOTATATE',
      status: 'released',
      refMbq: 1850,
      halfLifeHours: 68 / 60,
      elapsedHours: 0.72,
      purity: '98.1%',
      temp: '19.4 °C (Shielded)',
      qp: 'M. Lebedev · 08:52 MSK',
      eta: { en: 'Arrived · MRRC Receiving Desk', ru: 'Доставлен · Приёмный пункт МРНЦ' }
    },
    'PB-225-0812': {
      compound: 'PB-225Ac-HER2',
      status: 'hold',
      refMbq: 420,
      halfLifeHours: 9.92 * 24,
      elapsedHours: 5.0,
      purity: '91.8% (below 94% spec)',
      temp: '4.6 °C',
      qp: 'QP Auto-Hold · Pending re-assay',
      eta: { en: 'Dispatch blocked — replacement slot queued', ru: 'Отгрузка приостановлена — назначена замена' }
    }
  };

  const EXPERIMENTS = [
    {
      id: 'EXP-01',
      status: 'valid',
      badge: { en: 'Validated', ru: 'Подтверждена' },
      title: { en: '1-Field Batch Lookup vs. PDF Certificates', ru: 'Проверка серии по 1 полю вместо PDF' },
      body: {
        en: 'Hypothesis: Hospital pharmacists verify release status faster without manual PDF downloads.',
        ru: 'Гипотеза: провизоры быстрее проверяют допуск серии по коду, чем открывая PDF-сертификаты.'
      },
      rule: { en: 'Result: 16s median vs. 42s baseline (0 unit errors). Shipped.', ru: 'Итог: 16 с вместо 42 с (0 ошибок в ед.). Внедрено.' }
    },
    {
      id: 'EXP-02',
      status: 'killed',
      badge: { en: 'Invalidated · Cut', ru: 'Опровергнута · Удалено' },
      title: { en: 'Daily Login Streak Badges for Physicians', ru: 'Ежедневные «стрики» для врачей' },
      body: {
        en: 'Hypothesis: Gamified check-in streaks would raise weekly oncology protocol review rates.',
        ru: 'Гипотеза: игровые серии входов повысят частоту проверки протоколов.'
      },
      rule: { en: 'Result: Clinicians muted alerts as patronizing. Cut & replaced with event-only QP alerts.', ru: 'Итог: врачи отключали уведомления. Вырезано; оставлены только события QP.' }
    },
    {
      id: 'EXP-03',
      status: 'valid',
      badge: { en: 'Validated', ru: 'Подтверждена' },
      title: { en: 'In-Place Bilingual Switch Preserving State', ru: 'Переключение EN/РУ без потери состояния' },
      body: {
        en: 'Hypothesis: Keeping active filters and scroll position during EN/RU swaps improves comprehension.',
        ru: 'Гипотеза: сохранение фильтров и скролла при смене EN/РУ снижает отказ.'
      },
      rule: { en: 'Result: 100% of dynamic tables, org chart & iOS mock switch cleanly with zero reloads.', ru: 'Итог: 100% таблиц, оргструктуры и iOS-превью переключаются мгновенно.' }
    }
  ];

  /* -------------------------------------------------------------------
     3. HELPERS
     ------------------------------------------------------------------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  }

  function showToast(msg, onUndo = null) {
    const toast = $('#toast');
    const msgEl = $('#toast-msg');
    const undoBtn = $('#toast-undo');
    msgEl.textContent = msg;
    undoCallback = onUndo;
    undoBtn.hidden = !onUndo;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; undoCallback = null; }, 5200);
  }

  function calcDecay(refMbq, halfLifeHours, elapsedHours) {
    return Math.round(refMbq * Math.pow(2, -elapsedHours / halfLifeHours));
  }

  /* -------------------------------------------------------------------
     4. RENDER FUNCTIONS
     ------------------------------------------------------------------- */
  function renderStaticI18n() {
    document.documentElement.lang = currentLang;
    document.title = t('title');

    $$('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      const val = t(key);
      if (val.includes('<br>')) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    $$('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });

    $$('.lang-btn').forEach(btn => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    // Update iOS toggle button labels
    const frame = $('#iphone-frame');
    $('#ios-theme-btn').textContent = frame.dataset.iosTheme === 'dark' ? t('ios.lightMode') : t('ios.darkMode');
    $('#ios-type-btn').textContent = frame.dataset.iosType === 'large' ? t('ios.stdType') : t('ios.largeType');
  }

  function renderWing() {
    const w = WINGS[currentWing];
    const img = $('#campus-active-img');
    if (img.getAttribute('src') !== w.img) {
      img.style.opacity = '0.3';
      setTimeout(() => {
        img.src = w.img;
        img.alt = w.title[currentLang];
        img.style.opacity = '1';
      }, 120);
    }
    $('#campus-active-code').textContent = w.code[currentLang];
    $('#campus-active-area').textContent = w.area[currentLang];
    $('#wing-detail-title').textContent = w.title[currentLang];
    $('#wing-detail-desc').textContent = w.desc[currentLang];
    $('#wing-specs').innerHTML = `
      <div><dt>${t('campus.specArea')}</dt><dd class="tabular">${w.area[currentLang]}</dd></div>
      <div><dt>${t('campus.specTeams')}</dt><dd class="tabular">${w.teams[currentLang]}</dd></div>
      <div><dt>${t('campus.specStandard')}</dt><dd>${w.std[currentLang]}</dd></div>
    `;
    $$('.u-tab').forEach(btn => {
      const active = btn.dataset.wing === currentWing;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function stageDotClass(stage) {
    if (stage === 'approved') return 'stage-approved';
    if (stage === 'phase3') return 'stage-phase3';
    if (stage === 'phase2') return 'stage-phase2';
    return 'stage-phase1';
  }

  function renderPipeline() {
    const q = pipelineQuery.trim().toLowerCase();
    const rows = PIPELINE.filter(item => {
      const stageOk = currentStage === 'all' || item.stage === currentStage;
      const hay = `${item.code} ${item.brand} ${item.indication.en} ${item.indication.ru} ${item.modality.en} ${item.modality.ru}`.toLowerCase();
      return stageOk && (!q || hay.includes(q));
    });

    const tbody = $('#pipeline-tbody');
    const empty = $('#pipeline-empty');

    if (rows.length === 0) {
      tbody.innerHTML = '';
      empty.hidden = false;
    } else {
      empty.hidden = true;
      tbody.innerHTML = rows.map(item => `
        <tr data-code="${item.code}" tabindex="0">
          <td class="cell-code">${item.code}</td>
          <td>${item.indication[currentLang]}</td>
          <td>${item.modality[currentLang]}</td>
          <td><span class="stage-dot ${stageDotClass(item.stage)}">${item.stageLabel[currentLang]}</span></td>
          <td class="num-col">${item.centers}</td>
          <td><button type="button" class="row-open-btn" data-open-compound="${item.code}">${t('pipe.inspect')} →</button></td>
        </tr>
      `).join('');
    }

    $$('.q-filter[data-stage]').forEach(btn => {
      const active = btn.dataset.stage === currentStage;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function renderOrg() {
    const directorateKeys = ['rd', 'ops', 'clin', 'qa', 'comm', 'corp'];
    $('#org-grid').innerHTML = directorateKeys.map(k => {
      const d = DEPARTMENTS[k];
      const selected = currentDept === k;
      return `
        <button type="button" class="org-item ${selected ? 'is-selected' : ''}" data-dept="${k}" aria-pressed="${selected}">
          <span class="mono-micro">${d.role[currentLang]}</span>
          <strong>${d.lead[currentLang]}</strong>
          <span class="org-fte tabular">${d.title[currentLang]} · ${d.fte} ${t('hero.fte')}</span>
        </button>
      `;
    }).join('');

    $$('.org-top-row .org-item').forEach(btn => {
      const selected = currentDept === btn.dataset.dept;
      btn.classList.toggle('is-selected', selected);
      btn.setAttribute('aria-pressed', String(selected));
    });

    const active = DEPARTMENTS[currentDept];
    $('#org-detail-panel').innerHTML = `
      <div>
        <span class="mono-micro accent-text">${active.role[currentLang]} · <span class="tabular">${active.fte} ${t('hero.fte')}</span></span>
        <h3>${active.title[currentLang]}</h3>
        <p style="margin-bottom:6px;color:var(--ink);font-weight:600;">${active.lead[currentLang]}</p>
        <p>${active.desc[currentLang]}</p>
      </div>
      <ul class="subunits-minimal">
        ${active.subs.map(s => `
          <li>
            <span>${s.name[currentLang]}</span>
            <strong class="tabular">${s.count} ${t('hero.fte')}</strong>
          </li>
        `).join('')}
      </ul>
    `;
  }

  function renderExperiments() {
    $('#exp-grid').innerHTML = EXPERIMENTS.map(exp => `
      <article class="exp-row">
        <span class="mono-micro">${exp.id}</span>
        <div>
          <h3>${exp.title[currentLang]}</h3>
          <p>${exp.body[currentLang]}</p>
          <p class="exp-outcome">${exp.rule[currentLang]}</p>
        </div>
        <span class="exp-status ${exp.status === 'valid' ? 'exp-status-ok' : 'exp-status-cut'}">${exp.badge[currentLang]}</span>
      </article>
    `).join('');
  }

  function renderIosScreen() {
    const ru = currentLang === 'ru';
    const b177 = calcDecay(BATCHES['PB-177-2641'].refMbq, BATCHES['PB-177-2641'].halfLifeHours, BATCHES['PB-177-2641'].elapsedHours);
    const b068 = calcDecay(BATCHES['PB-068-1904'].refMbq, BATCHES['PB-068-1904'].halfLifeHours, BATCHES['PB-068-1904'].elapsedHours);

    const views = {
      today: `
        <h3 class="ios-large-title">${ru ? 'Сегодня' : 'Today'}</h3>
        <div class="ios-group-label">${ru ? 'СЛОТЫ ИНФУЗИИ · МРНЦ' : 'INFUSION SLOTS · MRRC'}</div>
        <div class="ios-grouped-card">
          <div class="ios-row">
            <div><strong>PB-177Lu-PSMA</strong><span>${ru ? '10:30 МСК · Док 3' : '10:30 MSK · Bay 3'}</span></div>
            <span class="ios-pill ios-pill-ok tabular">${b177.toLocaleString(ru ? 'ru-RU' : 'en-US')} ${ru ? 'МБк' : 'MBq'}</span>
          </div>
          <div class="ios-row">
            <div><strong>PB-68Ga-DOTATATE</strong><span>${ru ? '11:00 МСК · Приёмка' : '11:00 MSK · Desk A'}</span></div>
            <span class="ios-pill ios-pill-ok tabular">${b068.toLocaleString(ru ? 'ru-RU' : 'en-US')} ${ru ? 'МБк' : 'MBq'}</span>
          </div>
        </div>
        <div class="ios-group-label">${ru ? 'СОСТОЯНИЕ СЕТИ' : 'CONFIRMED STATUS'}</div>
        <div class="ios-grouped-card">
          <div class="ios-row">
            <div><strong>${ru ? 'Обнинск → Москва' : 'Obninsk → Moscow'}</strong><span>${ru ? 'Обновлено 2 мин назад' : 'Confirmed 2 min ago'}</span></div>
            <span class="ios-pill ios-pill-blue">4.1 °C</span>
          </div>
        </div>
      `,
      batches: `
        <h3 class="ios-large-title">${ru ? 'Серии' : 'Lots'}</h3>
        <div class="ios-group-label">${ru ? 'ПОСЛЕДНИЕ ВЫПУСКИ QP' : 'RECENT QP RELEASES'}</div>
        <div class="ios-grouped-card">
          <div class="ios-row">
            <div><strong class="mono-code">PB-177-2641</strong><span>${ru ? 'Чистота 97.4%' : 'Purity 97.4%'}</span></div>
            <span class="ios-pill ios-pill-ok">${ru ? 'Допуск' : 'Released'}</span>
          </div>
          <div class="ios-row">
            <div><strong class="mono-code">PB-068-1904</strong><span>${ru ? 'Чистота 98.1%' : 'Purity 98.1%'}</span></div>
            <span class="ios-pill ios-pill-ok">${ru ? 'Допуск' : 'Released'}</span>
          </div>
          <div class="ios-row">
            <div><strong class="mono-code">PB-225-0812</strong><span>${ru ? 'Повторный тест' : 'Pending re-assay'}</span></div>
            <span class="ios-pill" style="background:rgba(166,27,27,0.14);color:#C9352B;">${ru ? 'Удерж.' : 'Hold'}</span>
          </div>
        </div>
      `,
      cold: `
        <h3 class="ios-large-title">${ru ? 'Транзит' : 'Transit'}</h3>
        <div class="ios-group-label">${ru ? 'АКТИВНАЯ ДОСТАВКА · TYPE-A' : 'ACTIVE COURIER · TYPE-A'}</div>
        <div class="ios-grouped-card">
          <div class="ios-row">
            <div><strong>${ru ? 'Ван #OBN-04' : 'Van #OBN-04'}</strong><span>${ru ? 'Киевское ш., 42 км' : 'M3 Highway · 42 km'}</span></div>
            <span class="ios-pill ios-pill-blue tabular">ETA 10:15</span>
          </div>
          <div class="ios-row">
            <div><strong>${ru ? 'NFC-термодатчик' : 'NFC Sensor'}</strong><span>${ru ? 'Норма 2.0–8.0 °C' : 'Range 2.0–8.0 °C'}</span></div>
            <span class="ios-pill ios-pill-ok tabular">4.1 °C</span>
          </div>
        </div>
      `,
      alerts: `
        <h3 class="ios-large-title">${ru ? 'События' : 'Alerts'}</h3>
        <div class="ios-group-label">${ru ? 'ТОЛЬКО РЕАЛЬНЫЕ СОБЫТИЯ QP' : 'EVENT-ONLY QP LOG'}</div>
        <div class="ios-grouped-card">
          <div class="ios-row">
            <div><strong>${ru ? 'PB-177-2641 допущена' : 'PB-177-2641 released'}</strong><span>${ru ? '06:18 МСК · М. Лебедев' : '06:18 MSK · M. Lebedev'}</span></div>
            <span class="ios-pill ios-pill-ok">QP</span>
          </div>
          <div class="ios-row">
            <div><strong>${ru ? 'PB-225-0812 удержана' : 'PB-225-0812 held'}</strong><span>${ru ? '07:05 МСК · Смена слота' : '07:05 MSK · Replacement queued'}</span></div>
            <span class="ios-pill" style="background:rgba(166,27,27,0.14);color:#C9352B;">QC</span>
          </div>
        </div>
      `
    };

    $('#ios-screen').innerHTML = views[currentIosTab];
    $$('.ios-tab').forEach(btn => {
      const active = btn.dataset.iosTab === currentIosTab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function renderAll() {
    renderStaticI18n();
    renderWing();
    renderPipeline();
    renderOrg();
    renderExperiments();
    renderIosScreen();
    if (lastBatchCode) renderBatchResult(lastBatchCode);
  }

  function renderBatchResult(clean) {
    const resEl = $('#batch-result');
    const inputEl = $('#batch-input');
    const ru = currentLang === 'ru';
    const unit = ru ? 'МБк' : 'MBq';

    if (clean === 'TIMEOUT-TEST') {
      resEl.hidden = false;
      resEl.innerHTML = `
        <p class="mono-micro" style="color:var(--warn);margin:0 0 8px;">${t('portal.timeoutTitle')}</p>
        <p style="margin:0 0 14px;color:var(--ink-secondary);font-size:0.9rem;">${t('portal.timeoutBody')}</p>
        <button type="button" class="ghost-btn ghost-btn-dark" id="retry-batch-btn">${t('portal.retryBtn')}</button>
      `;
      $('#retry-batch-btn').addEventListener('click', () => {
        inputEl.value = 'PB-177-2641';
        verifyBatch('PB-177-2641');
      });
      return;
    }

    const data = BATCHES[clean];
    if (!data) {
      resEl.hidden = false;
      resEl.innerHTML = `<p style="margin:0;color:var(--ink-secondary);">${t('portal.errNotFound').replace('{id}', clean)}</p>`;
      return;
    }

    const liveMbq = calcDecay(data.refMbq, data.halfLifeHours, data.elapsedHours);
    const isHold = data.status === 'hold';
    const purityLabel = isHold && ru ? '91,8% (ниже спецификации 94%)' : (ru ? data.purity.replace('.', ',') : data.purity);
    const qpLabel = isHold
      ? (ru ? 'Авто-удержание QP · Повторный анализ' : 'QP Auto-Hold · Pending re-assay')
      : (ru ? data.qp.replace('M. Lebedev', 'М. Лебедев').replace('MSK', 'МСК') : data.qp);
    const tempLabel = ru ? data.temp.replace('(Shielded)', '(экранир.)').replace('.', ',') : data.temp;

    resEl.hidden = false;
    resEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap;">
        <strong class="mono-code" style="font-size:0.96rem;color:var(--ink);">${clean} · ${data.compound}</strong>
        <span class="mono-micro" style="color:${isHold ? 'var(--err)' : 'var(--ok)'};">
          ${isHold ? (ru ? 'Удержана QC' : 'QP Hold') : (ru ? 'Выпущена QP' : 'QP Released')}
        </span>
      </div>
      <dl class="batch-result-grid">
        <div><dt>${t('res.activity')}</dt><dd class="tabular">${liveMbq.toLocaleString(ru ? 'ru-RU' : 'en-US')} ${unit}</dd></div>
        <div><dt>${t('res.purity')}</dt><dd class="tabular">${purityLabel}</dd></div>
        <div><dt>${t('res.temp')}</dt><dd class="tabular">${tempLabel}</dd></div>
        <div><dt>${t('res.qp')}</dt><dd>${qpLabel}</dd></div>
      </dl>
      <p style="margin:14px 0 0;font-size:0.86rem;color:var(--accent);font-weight:500;">${t('res.eta')}: ${data.eta[currentLang]}</p>
      <p style="margin:4px 0 0;font-size:0.75rem;color:var(--ink-secondary);">${t('res.formula')}</p>
    `;
  }

  /* -------------------------------------------------------------------
     5. BATCH VERIFIER (Microinteractions + Design of Everyday Things)
     ------------------------------------------------------------------- */
  function verifyBatch(rawInput) {
    const clean = rawInput.trim().toUpperCase().replace(/\s+/g, '');
    const inputEl = $('#batch-input');
    const errEl = $('#batch-error');
    const resEl = $('#batch-result');
    const btn = $('#batch-submit-btn');
    const spinner = $('.btn-spinner', btn);
    const btnText = $('.btn-text', btn);

    errEl.hidden = true;
    inputEl.classList.remove('is-invalid');

    if (!clean) {
      inputEl.classList.add('is-invalid');
      errEl.textContent = t('portal.errEmpty');
      errEl.hidden = false;
      resEl.hidden = true;
      inputEl.focus();
      return;
    }

    if (clean !== 'TIMEOUT-TEST' && !/^[A-Z]{2}-\d{3}-\d{4}$/.test(clean)) {
      inputEl.classList.add('is-invalid');
      errEl.textContent = t('portal.errFormat');
      errEl.hidden = false;
      resEl.hidden = true;
      return;
    }

    // Loading state
    btn.disabled = true;
    spinner.hidden = false;
    btnText.textContent = t('portal.checking');

    setTimeout(() => {
      btn.disabled = false;
      spinner.hidden = true;
      btnText.textContent = t('portal.checkBtn');
      lastBatchCode = clean;
      renderBatchResult(clean);
    }, 380);
  }

  /* -------------------------------------------------------------------
     6. MODALS (Compound Details + Global Search)
     ------------------------------------------------------------------- */
  function openCompoundModal(code) {
    const item = PIPELINE.find(p => p.code === code);
    if (!item) return;
    $('#compound-modal-code').textContent = `${item.code} · ${item.isotope}`;
    $('#compound-modal-title').textContent = item.brand;
    $('#compound-modal-body').innerHTML = `
      <span class="stage-dot ${stageDotClass(item.stage)}">${item.stageLabel[currentLang]}</span>
      <p>${item.summary[currentLang]}</p>
      <dl class="modal-spec-grid">
        <div><dt>${t('pipe.colIndication')}</dt><dd>${item.indication[currentLang]}</dd></div>
        <div><dt>${t('pipe.colModality')}</dt><dd>${item.modality[currentLang]}</dd></div>
        <div><dt>${t('pipe.halfLife')}</dt><dd class="tabular">${item.halfLife[currentLang]}</dd></div>
        <div><dt>${t('pipe.purity')}</dt><dd class="tabular">${item.purity}</dd></div>
        <div><dt>${t('pipe.centers')}</dt><dd class="tabular">${item.centers}</dd></div>
        <div><dt>${currentLang === 'ru' ? 'Площадка GMP' : 'GMP Site'}</dt><dd>${currentLang === 'ru' ? 'Обнинск, корп. B/C' : 'Obninsk, Bldg. B/C'}</dd></div>
      </dl>
    `;
    $('#compound-modal').showModal();
  }

  function renderGlobalSearch(query) {
    const q = query.trim().toLowerCase();
    const list = [];

    PIPELINE.forEach(p => {
      list.push({
        label: `${p.code} — ${p.brand} (${p.indication[currentLang]})`,
        meta: currentLang === 'ru' ? 'Портфель' : 'Pipeline',
        action: () => { $('#search-modal').close(); openCompoundModal(p.code); }
      });
    });
    Object.entries(DEPARTMENTS).forEach(([k, d]) => {
      list.push({
        label: `${d.title[currentLang]} — ${d.lead[currentLang]}`,
        meta: `${d.fte} ${t('hero.fte')}`,
        action: () => {
          $('#search-modal').close();
          currentDept = k;
          renderOrg();
          $('#organization').scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
    Object.entries(WINGS).forEach(([k, w]) => {
      list.push({
        label: w.title[currentLang],
        meta: `BLDG ${k}`,
        action: () => {
          $('#search-modal').close();
          currentWing = k;
          renderWing();
          $('#campus').scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    const filtered = q ? list.filter(x => x.label.toLowerCase().includes(q) || x.meta.toLowerCase().includes(q)) : list.slice(0, 7);
    const ul = $('#search-results');
    if (filtered.length === 0) {
      ul.innerHTML = `<li style="color:var(--ink-dark-muted);padding:12px 0;">${t('search.empty')}</li>`;
      return;
    }
    ul.innerHTML = '';
    filtered.forEach(item => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'search-result-btn';
      btn.innerHTML = `<span>${item.label}</span><span class="search-result-meta">${item.meta}</span>`;
      btn.addEventListener('click', item.action);
      li.appendChild(btn);
      ul.appendChild(li);
    });
  }

  /* -------------------------------------------------------------------
     7. EVENT BINDINGS
     ------------------------------------------------------------------- */
  function bindEvents() {
    // Language Switch (preserves state & scroll)
    $$('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (currentLang === btn.dataset.lang) return;
        currentLang = btn.dataset.lang;
        localStorage.setItem(STORAGE_KEY_LANG, currentLang);
        renderAll();
        window.dispatchEvent(new Event('scroll'));
      });
    });

    // Mobile drawer
    const mobileBtn = $('#mobile-menu-btn');
    const drawer = $('#mobile-drawer');
    mobileBtn.addEventListener('click', () => {
      const open = drawer.hidden;
      drawer.hidden = !open;
      mobileBtn.setAttribute('aria-expanded', String(open));
    });
    $$('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        drawer.hidden = true;
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Campus Wing Tabs
    $$('.u-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        currentWing = btn.dataset.wing;
        renderWing();
      });
    });

    // Pipeline filters
    $$('.q-filter[data-stage]').forEach(btn => {
      btn.addEventListener('click', () => {
        currentStage = btn.dataset.stage;
        renderPipeline();
      });
    });
    $('#pipeline-search').addEventListener('input', e => {
      pipelineQuery = e.target.value;
      renderPipeline();
    });
    $('#pipeline-reset-btn').addEventListener('click', () => {
      lastFilterSnapshot = { stage: currentStage, query: pipelineQuery };
      currentStage = 'all';
      pipelineQuery = '';
      $('#pipeline-search').value = '';
      renderPipeline();
      showToast(t('portal.toastFilterReset'), () => {
        currentStage = lastFilterSnapshot.stage;
        pipelineQuery = lastFilterSnapshot.query;
        $('#pipeline-search').value = pipelineQuery;
        renderPipeline();
      });
    });
    $('#pipeline-tbody').addEventListener('click', e => {
      const tr = e.target.closest('tr[data-code]');
      if (tr) openCompoundModal(tr.dataset.code);
    });
    $('#pipeline-tbody').addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        const tr = e.target.closest('tr[data-code]');
        if (tr) { e.preventDefault(); openCompoundModal(tr.dataset.code); }
      }
    });

    // Org chart selection (delegated)
    $('#organization').addEventListener('click', e => {
      const btn = e.target.closest('button[data-dept]');
      if (!btn) return;
      currentDept = btn.dataset.dept;
      renderOrg();
    });

    // Batch Verifier
    $('#batch-form').addEventListener('submit', e => {
      e.preventDefault();
      verifyBatch($('#batch-input').value);
    });
    $$('.sample-link').forEach(btn => {
      btn.addEventListener('click', () => {
        const sample = btn.dataset.sample;
        $('#batch-input').value = sample;
        verifyBatch(sample);
      });
    });

    // Alerts toggle
    const alertToggle = $('#alert-toggle');
    const savedAlerts = localStorage.getItem(STORAGE_KEY_ALERTS) === 'true';
    alertToggle.setAttribute('aria-checked', String(savedAlerts));
    alertToggle.addEventListener('click', () => {
      const next = alertToggle.getAttribute('aria-checked') !== 'true';
      alertToggle.setAttribute('aria-checked', String(next));
      localStorage.setItem(STORAGE_KEY_ALERTS, String(next));
      showToast(next ? t('portal.toastAlertsOn') : t('portal.toastAlertsOff'));
    });

    // iOS Companion Controls
    const frame = $('#iphone-frame');
    $('#ios-theme-btn').addEventListener('click', e => {
      const dark = frame.dataset.iosTheme === 'dark';
      frame.dataset.iosTheme = dark ? 'light' : 'dark';
      e.currentTarget.setAttribute('aria-pressed', String(!dark));
      e.currentTarget.textContent = !dark ? t('ios.lightMode') : t('ios.darkMode');
    });
    $('#ios-type-btn').addEventListener('click', e => {
      const large = frame.dataset.iosType === 'large';
      frame.dataset.iosType = large ? 'regular' : 'large';
      e.currentTarget.setAttribute('aria-pressed', String(!large));
      e.currentTarget.textContent = !large ? t('ios.stdType') : t('ios.largeType');
    });
    $$('.ios-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        currentIosTab = btn.dataset.iosTab;
        renderIosScreen();
      });
    });

    // Search modal & dialog closing
    $('#search-open-btn').addEventListener('click', () => {
      const dlg = $('#search-modal');
      dlg.showModal();
      const inp = $('#global-search-input');
      inp.value = '';
      renderGlobalSearch('');
      setTimeout(() => inp.focus(), 40);
    });
    $('#global-search-input').addEventListener('input', e => renderGlobalSearch(e.target.value));

    $$('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', () => {
        const dlg = document.getElementById(btn.dataset.closeModal);
        if (dlg) dlg.close();
      });
    });
    $$('dialog.modal').forEach(dlg => {
      dlg.addEventListener('click', e => {
        if (e.target === dlg) dlg.close();
      });
    });

    // Toast Undo
    $('#toast-undo').addEventListener('click', () => {
      if (typeof undoCallback === 'function') undoCallback();
      $('#toast').hidden = true;
      undoCallback = null;
    });

    // Sticky header & Live Chapter Telemetry Bar (Colossal-inspired)
    const header = $('#site-header');
    const telemetrySec = $('#telemetry-section');
    const sections = ['hero', 'campus', 'pipeline', 'organization', 'facilities', 'portal', 'ux-lab']
      .map(id => document.getElementById(id)).filter(Boolean);

    const chapterLabels = {
      hero: { en: 'SECTION: 00 CRYOGENIC ONCOLOGY', ru: 'РАЗДЕЛ: 00 КРИОГЕННАЯ ОНКОЛОГИЯ' },
      campus: { en: 'SECTION: 01 OBNINSK SCIENCE CITY', ru: 'РАЗДЕЛ: 01 НАУКОГРАД ОБНИНСК' },
      pipeline: { en: 'SECTION: 02 THERAPEUTIC PIPELINE', ru: 'РАЗДЕЛ: 02 КЛИНИЧЕСКИЙ ПОРТФЕЛЬ' },
      organization: { en: 'SECTION: 03 LEADERSHIP & 642 FTE', ru: 'РАЗДЕЛ: 03 СТРУКТУРА · 642 ЧЕЛ.' },
      facilities: { en: 'SECTION: 04 GMP & COLD CHAIN', ru: 'РАЗДЕЛ: 04 GMP И ХОЛОДОВАЯ ЦЕПЬ' },
      portal: { en: 'SECTION: 05 CLINICAL PORTAL & iOS', ru: 'РАЗДЕЛ: 05 ПОРТАЛ КЛИНИКИ И iOS' },
      'ux-lab': { en: 'SECTION: 06 LEAN UX & 11 SKILLS', ru: 'РАЗДЕЛ: 06 UX-ЛАБОРАТОРИЯ' }
    };

    const updateTelemetry = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 36);
      const scrollMid = window.scrollY + 200;
      let activeId = 'hero';
      for (const sec of sections) {
        if (sec.offsetTop <= scrollMid) activeId = sec.id;
      }
      $$('.nav-link').forEach(a => a.classList.toggle('is-active', a.dataset.section === activeId));
      if (telemetrySec && chapterLabels[activeId]) {
        telemetrySec.textContent = chapterLabels[activeId][currentLang];
      }
      header.classList.toggle('is-light-chapter', activeId === 'campus' || activeId === 'organization' || activeId === 'ux-lab');
    };

    window.addEventListener('scroll', updateTelemetry, { passive: true });
    updateTelemetry();

    // Scroll reveal IntersectionObserver
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    $$('.reveal-scroll').forEach(el => observer.observe(el));

    // Pre-populate search with initial results & keyboard shortcut Ctrl/Cmd+K
    document.addEventListener('keydown', e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        $('#search-open-btn').click();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const heroVideo = $('#hero-video');
    if (heroVideo) {
      const revealVideo = () => heroVideo.classList.add('is-ready');
      if (heroVideo.readyState >= 2) {
        revealVideo();
      } else {
        heroVideo.addEventListener('loadeddata', revealVideo, { once: true });
        heroVideo.addEventListener('canplay', revealVideo, { once: true });
      }
    }
    renderAll();
    bindEvents();
  });
})();
