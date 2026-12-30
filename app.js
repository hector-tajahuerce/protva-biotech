/* =====================================================================
   Protva Biotech JSC (АО «Протва Биотех») — Bilingual EN/RU App
   Clean, zero-dependency, supports both index.html and story.html
   ===================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY_LANG = 'protva_lang';

  let currentLang = localStorage.getItem(STORAGE_KEY_LANG) === 'ru' ? 'ru' : 'en';
  let currentStudy = 'alpha';
  let currentStage = 'all';
  let pipelineQuery = '';
  let lastFilterSnapshot = { stage: 'all', query: '' };
  let openOrgKey = 'rd';
  let toastTimer = null;
  let undoCallback = null;

  /* -------------------------------------------------------------------
     1. BILINGUAL DICTIONARY (EN / RU)
     ------------------------------------------------------------------- */
  const I18N = {
    en: {
      title: 'Protva Biotech — Obninsk Radiopharmaceuticals & Biologics',
      storyTitle: 'Our Story — Protva Biotech',
      'nav.skip': 'Skip to main content',
      'brand.name': 'Protva Biotech',
      'nav.innovation': 'Science',
      'nav.pipeline': 'Pipeline',
      'nav.org': 'Organization',
      'nav.facilities': 'Manufacturing',
      'nav.publications': 'Research',
      'nav.story': 'Our Story',
      'hero.title': 'Precision isotopes.<br>Engineered for oncology.',
      'hero.subtitle': 'Radiopharmaceutical synthesis, ISO Class 5 sterile biologics, and decay-calibrated delivery to oncology clinics in under four hours.',
      'hero.ctaPrimary': 'Explore pipeline →',
      'hero.ctaSecondary': 'Our story',
      'hero.m1New': 'Oncology programs',
      'hero.m2New': 'Partner cancer centers',
      'hero.m4Label': 'Regional dispatch',
      'hero.hrs': 'hrs',
      'hero.fte': 'FTE',
      'innov.eyebrow': 'Our Science',
      'innov.stmtStrong': 'Built around precision radiochemistry,',
      'innov.stmtMuted': ' turning short-lived isotopes and targeted biologics into calibrated oncology therapies.',
      'innov.t1': 'Targeted Alpha-Therapy',
      'innov.t2': 'Closed Cassette Synthesis',
      'innov.t3': 'Bispecific Engineering',
      'innov.t4': 'Decay-Aware Delivery',
      'innov.specTarget': 'Target',
      'innov.specStage': 'Status',
      'innov.specMetric': 'Key Metric',
      'pipe.eyebrow': 'Pipeline',
      'pipe.stmtStrong': 'Six precision oncology programs,',
      'pipe.stmtMuted': ' from companion PET tracers to targeted alpha-therapy.',
      'pipe.flagBadge': 'PB-177Lu-PSMA · Concept Approved',
      'pipe.flagDesc': 'Targeted radioligand therapy for metastatic castration-resistant prostate cancer (mCRPC). Produced on-site with ≥ 95% radiochemical purity and live decay-calibrated dosing across 24 centers.',
      'pipe.halfLife': 'Half-life',
      'pipe.flagHalf': '6.65 d',
      'pipe.purity': 'Purity',
      'pipe.centers': 'Centers',
      'pipe.fAll': 'All',
      'pipe.fApproved': 'Approved',
      'pipe.fPhase3': 'Phase III',
      'pipe.fPhase2': 'Phase II',
      'pipe.fPhase1': 'Phase I',
      'pipe.searchLabel': 'Filter compounds',
      'pipe.searchPh': 'Filter by code or indication…',
      'pipe.colCode': 'Compound',
      'pipe.colIndication': 'Indication',
      'pipe.colModality': 'Modality',
      'pipe.colStage': 'Stage',
      'pipe.colCenters': 'Centers',
      'pipe.colAction': 'Details',
      'pipe.inspect': 'Details',
      'pipe.empty': 'No programs match your current filter.',
      'pipe.reset': 'Reset filters',
      'org.eyebrow': 'Organization',
      'org.stmtStrong': '642 specialists structured around',
      'org.stmtMuted': ' independent quality release and radiation safety veto authority.',
      'org.lead': 'Both the Qualified Person (QP) and Radiation Safety Director can halt manufacturing or batch release independently of commercial schedules. Select any division to expand its mandate and teams.',
      'org.footnote': '* Radiation Safety & HSE (12 FTE) is funded inside Corporate Support (38 FTE) with an independent veto line to the CEO. Total headcount: 642 FTE.',
      'fac.eyebrow': 'Manufacturing',
      'fac.stmtStrong': 'Four gated stages,',
      'fac.stmtMuted': ' from cyclotron irradiation to calibrated clinical infusion.',
      'fac.s1': 'Irradiation & Closed Hot-Cell Synthesis',
      'fac.c1Desc': '18/9 MeV medical cyclotron coupled to 14 leaded hot-cells for closed cassette synthesis of ¹⁷⁷Lu, ⁶⁸Ga, ¹⁸F, and ²²⁵Ac.',
      'fac.s3': 'ISO Class 5 Biologics & Sterile Fill-Finish',
      'fac.c2Desc': 'Four 2,000 L single-use bioreactors, Grade A closed isolator fill-finish lines, and automated lyophilization.',
      'fac.s4': 'Independent QP Analytical Release',
      'fac.s4d': 'HPLC-MS/MS radiochemical purity, endotoxin, and sterility sign-off with unilateral hold authority.',
      'fac.s5': 'Decay-Aware Cold-Chain Dispatch',
      'fac.c3Desc': 'Continuous NFC temperature and MBq tracking to Moscow oncology centers in under 4 hours.',
      'fac.tag1': 'Hot-cell radiochemistry',
      'fac.tag2': 'ISO Class 5 cleanroom',
      'fac.tag3': 'Shielded Type-A dispatch',
      'pub.eyebrow': 'Research & News',
      'pub.stmtStrong': 'Recent scientific notes,',
      'pub.stmtMuted': ' clinical readouts, and oncology center collaborations.',
      'pub.collabLabel': 'Collaborating Clinical & Research Ecosystem',
      'pub.collabNames': 'Obninsk Medical Radiological Research Cluster · Kaluga Pharmaceutical Cluster · EAEU Oncology Trial Network · MEPhI Nuclear Medicine Faculty',
      'pub.ctaTitle': 'Clinical & Research Partnerships',
      'pub.ctaSub': 'For investigator-initiated trials, isotope supply agreements, or institutional inquiries.',
      'pub.ctaBtn': 'Read our story →',
      'footer.address': '139 Lenina Ave · Obninsk, Kaluga Region, 249035, Russia<br>55.1078° N, 36.6054° E · First Science City Cluster',
      'footer.dossier': 'Dossier',
      'footer.instLabel': 'Co-funded by',
      'footer.inst1Title': 'Government of Kaluga Region',
      'footer.inst1Sub': 'admoblkaluga.ru · Regional authority',
      'footer.legal': '© 2026 Protva Biotech JSC.',
      'search.title': 'Search Protva Biotech',
      'search.label': 'Search',
      'search.ph': 'PSMA, Alpha-therapy, GMP, Story…',
      'search.empty': 'No matches found. Try "PSMA", "Alpha", or "GMP".',
      'common.undo': 'Undo',
      'portal.toastFilterReset': 'Filters reset to show all 6 programs.',
      'story.back': '← Back to overview',
      'story.eyebrowHero': 'Origin · Plate No. 4 · 1913',
      'story.title': 'One plate.<br>Every isotope after.',
      'story.lead': 'In 1913, two faint parabolas of neon proved that a single element could carry two masses. More than a century later, that plate still explains why Protva Biotech exists.',
      'story.scrollCue': 'Scroll to trace the parabola',
      'story.plateCaption': 'J. J. Thomson · "4. The Parabolas of Neon" · 1913',
      'story.plateSub': 'First photographic separation of Ne²⁰ and Ne²² isotopes',
      'story.railLabel': 'Story chapters',

      'story.c1Eyebrow': 'Prologue · 1913',
      'story.c1Year': '1913',
      'story.c1Title': 'Two streaks in the dark',
      'story.c1Body': 'When electric and magnetic fields bent a beam of neon ions onto a silver-halide plate, two distinct arcs appeared side by side: Ne²⁰ and Ne²². It was the first time science saw an isotope—proof that invisible differences in atomic mass could be separated, verified, and trusted.',
      'story.c1MetricLabel': 'Discovery',
      'story.c1MetricVal': 'Ne²⁰ / Ne²² separation',
      'story.c1Cap': 'Plate No. 4 — The original parabola of neon',

      'story.c2Eyebrow': 'Chapter 01 · Obninsk',
      'story.c2Year': '1954–2018',
      'story.c2Title': 'A river town inherits the arc',
      'story.c2Body': 'Decades later, along the quiet banks of the Protva river in Kaluga Region, Obninsk became a city built around nuclear physics and radiochemistry. A framed print of Thomson’s neon plate hung in a small dosimetry room on Lenina Avenue—a daily reminder that precision begins before the clinic ever sees a vial.',
      'story.c2MetricLabel': 'Coordinates',
      'story.c2MetricVal': '55.1078° N, 36.6054° E',
      'story.c2Cap': 'Obninsk Science City — Kaluga Region',

      'story.c3Eyebrow': 'Chapter 02 · Founding',
      'story.c3Year': '2019',
      'story.c3Title': 'Three founders, one question',
      'story.c3Body': 'Radiochemist Prof. Elena Morozova, nuclear physicist Dr. Alexey Voronov, and quality specialist Mikhail Lebedev founded Protva Biotech JSC around a single premise: if physics can isolate two masses of neon, medicine can isolate a therapeutic dose from every lost minute of radioactive decay.',
      'story.c3MetricLabel': 'Founding charter',
      'story.c3MetricVal': 'Independent QP veto',
      'story.c3Cap': 'Protva Biotech leadership & founding science',

      'story.c4Eyebrow': 'Chapter 03 · Hot-Cells',
      'story.c4Year': '2021',
      'story.c4Title': 'From open glass to sealed certainty',
      'story.c4Body': 'Our first engineering breakthrough happened inside a leaded vault in Building B. By replacing manual fluid transfers with automated, closed-cassette synthesis for ¹⁷⁷Lu and ⁶⁸Ga, the team turned complex radiochemistry into a repeatable clinical process—verifying ≥ 95% purity on every single batch.',
      'story.c4MetricLabel': 'Batch purity',
      'story.c4MetricVal': '≥ 95% radiochemical',
      'story.c4Cap': 'Building B — Automated cassette synthesis hot-cells',

      'story.c5Eyebrow': 'Chapter 04 · Campus',
      'story.c5Year': '2024',
      'story.c5Title': 'Four wings built around time',
      'story.c5Body': 'Phase II unified the entire journey under one 38,400 m² footprint: an 18/9 MeV medical cyclotron, 14 hot-cells, ISO Class 5 closed isolators, and 4 × 2,000 L single-use bioreactors. Bringing radionuclides and bispecific biologics side by side cut weeks of handoffs into hours.',
      'story.c5MetricLabel': 'Campus footprint',
      'story.c5MetricVal': '38,400 m² · 4 GMP wings',
      'story.c5Cap': 'Obninsk HQ & GMP manufacturing campus',

      'story.c6Eyebrow': 'Chapter 05 · Network',
      'story.c6Year': '2026',
      'story.c6Title': 'Racing the half-life',
      'story.c6Body': 'Isotopes decay on nature’s clock, not a courier’s schedule. Today, 642 specialists coordinate shielded Type-A dispatch across 24 partner oncology centers—monitoring temperature and remaining MBq in real time so every dose arrives calibrated for its exact infusion window in under four hours.',
      'story.c6MetricLabel': 'Regional dispatch',
      'story.c6MetricVal': '< 4 h · 24 oncology centers',
      'story.c6Cap': 'Shielded cold-chain dispatch corridor',

      'story.c7Eyebrow': 'Epilogue · 2028',
      'story.c7Year': '2028',
      'story.c7Title': 'Beyond the parabola',
      'story.c7Body': 'The plate on the wall hasn’t changed, but the beam has grown sharper. With Phase III alpha-therapy (PB-225Ac-HER2), bispecific antibodies (PB-401 mAb), and a domestic hub scaling toward 110,000 calibrated doses per year, the next arc is already taking shape.',
      'story.c7MetricLabel': '2028 capacity target',
      'story.c7MetricVal': '110,000 doses / yr',
      'story.c7Cap': 'Next-generation targeted oncology vials',

      'story.prinEyebrow': 'Principles',
      'story.prinHeading': 'Three rules carried forward',
      'story.prinHeadingMuted': ' from a single photographic plate.',
      'story.p1Title': 'Measure before assuming',
      'story.p1Body': 'Every isotope has a real half-life and a real mass signature. We release doses on verified analytical data, never on estimates or schedule pressure.',
      'story.p2Title': 'Independent veto authority',
      'story.p2Body': 'Our Qualified Person and Radiation Safety head report independently to halt any batch or cell—protecting patients before output targets.',
      'story.p3Title': 'Design for the clock',
      'story.p3Body': 'Because ⁶⁸Ga halves in 68 minutes, logistics is pharmacology. Our labs, QC, and dispatch docks are architected as one continuous instrument.',

      'story.quoteText': '“Everything we build is a descendant of two white lines on a dark glass plate: see the mass clearly, separate what matters, and deliver it before it fades.”',
      'story.quoteAttr': 'Dr. Alexey Voronov · Co-founder & CEO, Protva Biotech JSC',

      'story.nextTitle': 'Continue into the lab',
      'story.nextSub': 'Explore the six oncology programs and four-wing GMP facility built on this history.',
      'story.nextBtnSecondary': 'See facilities'
    },
    ru: {
      title: 'Протва Биотех — Радиофармацевтика и биопрепараты, Обнинск',
      storyTitle: 'Наша история — Протва Биотех',
      'nav.skip': 'Перейти к основному содержимому',
      'brand.name': 'Протва Биотех',
      'nav.innovation': 'Наука',
      'nav.pipeline': 'Портфель',
      'nav.org': 'Структура',
      'nav.facilities': 'Производство',
      'nav.publications': 'Публикации',
      'nav.story': 'Наша история',
      'hero.title': 'Точные изотопы.<br>Для онкологии.',
      'hero.subtitle': 'Синтез радиофармпрепаратов, стерильный розлив ISO класс 5 и калиброванная доставка в онкоцентры менее чем за 4 часа.',
      'hero.ctaPrimary': 'Открыть портфель →',
      'hero.ctaSecondary': 'Наша история',
      'hero.m1New': 'Программ в онкологии',
      'hero.m2New': 'Онкоцентров-партнёров',
      'hero.m4Label': 'Поставка в регион',
      'hero.hrs': 'ч',
      'hero.fte': 'чел.',
      'innov.eyebrow': 'Наша наука',
      'innov.stmtStrong': 'В основе — точная радиохимия,',
      'innov.stmtMuted': ' превращающая короткоживущие изотопы и биопрепараты в калиброванную терапию.',
      'innov.t1': 'Альфа-терапия',
      'innov.t2': 'Кассетный синтез',
      'innov.t3': 'Биспецифики',
      'innov.t4': 'Холодовая кинетика',
      'innov.specTarget': 'Мишень',
      'innov.specStage': 'Статус',
      'innov.specMetric': 'Показатель',
      'pipe.eyebrow': 'Портфель',
      'pipe.stmtStrong': 'Шесть программ в онкологии,',
      'pipe.stmtMuted': ' от ПЭТ-трейсеров до таргетной альфа-терапии.',
      'pipe.flagBadge': 'PB-177Lu-PSMA · Концепт одобрен',
      'pipe.flagDesc': 'Таргетная радиолигандная терапия мКРРПЖ. Радиохимическая чистота ≥ 95%, калибровка активности под слот инфузии в 24 центрах.',
      'pipe.halfLife': 'Полураспад',
      'pipe.flagHalf': '6,65 дн.',
      'pipe.purity': 'Чистота',
      'pipe.centers': 'Центры',
      'pipe.fAll': 'Все',
      'pipe.fApproved': 'Одобрены',
      'pipe.fPhase3': 'Фаза III',
      'pipe.fPhase2': 'Фаза II',
      'pipe.fPhase1': 'Фаза I',
      'pipe.searchLabel': 'Фильтр препаратов',
      'pipe.searchPh': 'Поиск по коду или нозологии…',
      'pipe.colCode': 'Код',
      'pipe.colIndication': 'Показание',
      'pipe.colModality': 'Модальность',
      'pipe.colStage': 'Статус',
      'pipe.colCenters': 'Центры',
      'pipe.colAction': 'Детали',
      'pipe.inspect': 'Детали',
      'pipe.empty': 'По текущему фильтру программы не найдены.',
      'pipe.reset': 'Сбросить фильтры',
      'org.eyebrow': 'Структура',
      'org.stmtStrong': '642 специалиста вокруг',
      'org.stmtMuted': ' независимого выпуска QP и права вето радиационной безопасности.',
      'org.lead': 'Уполномоченное лицо по качеству (QP) и служба радиационной безопасности могут остановить выпуск серии независимо от графика. Нажмите на направление, чтобы раскрыть команды.',
      'org.footnote': '* Служба радиационной безопасности (12 чел.) финансируется в блоке корпоративной поддержки (38 чел.) с независимым правом вето перед генеральным директором. Всего: 642 чел.',
      'fac.eyebrow': 'Производство',
      'fac.stmtStrong': 'Четыре контура контроля,',
      'fac.stmtMuted': ' от облучения на циклотроне до калиброванной инфузии в клинике.',
      'fac.s1': 'Облучение и синтез в горячих камерах',
      'fac.c1Desc': 'Медицинский циклотрон 18/9 МэВ и 14 свинцовых камер для закрытого синтеза ¹⁷⁷Lu, ⁶⁸Ga, ¹⁸F и ²²⁵Ac.',
      'fac.s3': 'Стерильные биопрепараты ISO класс 5',
      'fac.c2Desc': 'Четыре одноразовых биореактора по 2 000 л, изоляторы класса A и лиофильная сушка.',
      'fac.s4': 'Независимый аналитический выпуск QP',
      'fac.s4d': 'Контроль чистоты ВЭЖХ-МС, эндотоксинов и стерильности с правом блокировки серии.',
      'fac.s5': 'Логистика с учётом распада',
      'fac.c3Desc': 'Непрерывный NFC-контроль температуры и активности МБк с доставкой в клиники менее чем за 4 часа.',
      'fac.tag1': 'Горячие камеры',
      'fac.tag2': 'Чистая зона ISO 5',
      'fac.tag3': 'Экранированная доставка',
      'pub.eyebrow': 'Публикации',
      'pub.stmtStrong': 'Научные заметки,',
      'pub.stmtMuted': ' клинические результаты и сотрудничество с онкоцентрами.',
      'pub.collabLabel': 'Партнёрская клиническая и научная экосистема',
      'pub.collabNames': 'Медико-радиологический кластер Обнинска · Калужский фармкластер · Сеть клинических исследований ЕАЭС · Факультет ядерной медицины НИЯУ МИФИ',
      'pub.ctaTitle': 'Клинические и научные партнёрства',
      'pub.ctaSub': 'По вопросам инициативных исследований, поставок изотопов и сотрудничества.',
      'pub.ctaBtn': 'Наша история →',
      'footer.address': '249035, Россия, Калужская обл., г. Обнинск, пр-кт Ленина, 139<br>55.1078° с.ш., 36.6054° в.д. · Кластер «Обнинск»',
      'footer.dossier': 'Досье',
      'footer.instLabel': 'Софинансируется',
      'footer.inst1Title': 'Правительство Калужской области',
      'footer.inst1Sub': 'admoblkaluga.ru · Региональный портал',
      'footer.legal': '© 2026 АО «Протва Биотех».',
      'search.title': 'Поиск по Протва Биотех',
      'search.label': 'Поиск',
      'search.ph': 'PSMA, Альфа-терапия, GMP, История…',
      'search.empty': 'Совпадений нет. Попробуйте «PSMA», «Альфа» или «GMP».',
      'common.undo': 'Отменить',
      'portal.toastFilterReset': 'Фильтры сброшены — показаны все 6 программ.',
      'story.back': '← На главную',
      'story.eyebrowHero': 'Истоки · Пластина № 4 · 1913',
      'story.title': 'Одна пластина.<br>За ней — все изотопы.',
      'story.lead': 'В 1913 году две тонкие параболы неона доказали, что один элемент может иметь две массы. Спустя более века эта пластина всё ещё объясняет, зачем существует Протва Биотех.',
      'story.scrollCue': 'Листайте, чтобы проследить параболу',
      'story.plateCaption': 'Дж. Дж. Томсон · «4. Параболы неона» · 1913',
      'story.plateSub': 'Первое фотодоказательство разделения изотопов Ne²⁰ и Ne²²',
      'story.railLabel': 'Главы истории',

      'story.c1Eyebrow': 'Пролог · 1913',
      'story.c1Year': '1913',
      'story.c1Title': 'Две линии в темноте',
      'story.c1Body': 'Когда электрическое и магнитное поля отклонили пучок ионов неона на фотопластину, рядом проявились две чёткие дуги: Ne²⁰ и Ne²². Наука впервые увидела изотоп — доказательство того, что невидимую разницу атомных масс можно разделить, измерить и подтвердить.',
      'story.c1MetricLabel': 'Открытие',
      'story.c1MetricVal': 'Разделение Ne²⁰ / Ne²²',
      'story.c1Cap': 'Пластина № 4 — Оригинальная парабола неона',

      'story.c2Eyebrow': 'Глава 01 · Обнинск',
      'story.c2Year': '1954–2018',
      'story.c2Title': 'Город на реке наследует дугу',
      'story.c2Body': 'Десятилетия спустя на тихих берегах реки Протвы в Калужской области вырос Обнинск — город ядерной физики и радиохимии. Репродукция пластины Томсона висела в небольшой лаборатории дозиметрии на проспекте Ленина, напоминая: точность начинается задолго до того, как флакон попадёт в клинику.',
      'story.c2MetricLabel': 'Координаты',
      'story.c2MetricVal': '55.1078° с.ш., 36.6054° в.д.',
      'story.c2Cap': 'Наукоград Обнинск — Калужская область',

      'story.c3Eyebrow': 'Глава 02 · Основание',
      'story.c3Year': '2019',
      'story.c3Title': 'Трое основателей, один вопрос',
      'story.c3Body': 'Радиохимик проф. Елена Морозова, физик-ядерщик д-р Алексей Воронов и специалист по качеству Михаил Лебедев основали АО «Протва Биотех» с простой идеей: если физика умеет разделить две массы неона, медицина способна отделить лечебную дозу от каждой потерянной минуты распада.',
      'story.c3MetricLabel': 'Принцип устава',
      'story.c3MetricVal': 'Независимое вето QP',
      'story.c3Cap': 'Руководство и научные истоки Протва Биотех',

      'story.c4Eyebrow': 'Глава 03 · Горячие камеры',
      'story.c4Year': '2021',
      'story.c4Title': 'От открытого стекла к закрытой точности',
      'story.c4Body': 'Первый инженерный прорыв случился в свинцовом боксе корпуса Б. Заменив ручные линии на автоматизированный кассетный синтез ¹⁷⁷Lu и ⁶⁸Ga, команда превратила сложную радиохимию в воспроизводимый клинический процесс с чистотой ≥ 95% в каждой серии.',
      'story.c4MetricLabel': 'Чистота серии',
      'story.c4MetricVal': '≥ 95% радиохимическая',
      'story.c4Cap': 'Корпус Б — Автоматизированный кассетный синтез',

      'story.c5Eyebrow': 'Глава 04 · Кампус',
      'story.c5Year': '2024',
      'story.c5Title': 'Четыре корпуса вокруг времени',
      'story.c5Body': 'Вторая очередь объединила весь цикл на площади 38 400 м²: медицинский циклотрон 18/9 МэВ, 14 горячих камер, закрытые изоляторы ISO класс 5 и 4 биореактора по 2 000 л. Соседство радиохимии и биспецифических биопрепаратов сократило недели передачи до часов.',
      'story.c5MetricLabel': 'Площадь кампуса',
      'story.c5MetricVal': '38 400 м² · 4 корпуса GMP',
      'story.c5Cap': 'Штаб-квартира и GMP-комплекс в Обнинске',

      'story.c6Eyebrow': 'Глава 05 · Сеть',
      'story.c6Year': '2026',
      'story.c6Title': 'Наперегонки с полураспадом',
      'story.c6Body': 'Изотопы распадаются по законам физики, а не по графику курьера. Сегодня 642 специалиста координируют экранированную доставку Type-A в 24 онкоцентра, отслеживая температуру и остаточную активность МБк в реальном времени, чтобы доза прибывала менее чем за 4 часа.',
      'story.c6MetricLabel': 'Доставка в регион',
      'story.c6MetricVal': '< 4 ч · 24 онкоцентра',
      'story.c6Cap': 'Экранированный коридор холодовой цепи',

      'story.c7Eyebrow': 'Эпилог · 2028',
      'story.c7Year': '2028',
      'story.c7Title': 'За пределами параболы',
      'story.c7Body': 'Пластина на стене не изменилась, но луч стал точнее. С альфа-терапией фазы III (PB-225Ac-HER2), биспецифическими антителами (PB-401 mAb) и масштабированием до 110 000 калиброванных доз в год следующая дуга уже обретает форму.',
      'story.c7MetricLabel': 'Цель на 2028 год',
      'story.c7MetricVal': '110 000 доз / год',
      'story.c7Cap': 'Новое поколение таргетных препаратов',

      'story.prinEyebrow': 'Принципы',
      'story.prinHeading': 'Три правила, вынесенные',
      'story.prinHeadingMuted': ' из одной фотопластины.',
      'story.p1Title': 'Измерять до предположений',
      'story.p1Body': 'У каждого изотопа есть реальный полураспад и спектр масс. Мы выпускаем серии только по подтверждённым аналитическим данным.',
      'story.p2Title': 'Независимое право вето',
      'story.p2Body': 'Уполномоченное лицо (QP) и служба радиационной безопасности могут остановить любую серию или камеру независимо от плана.',
      'story.p3Title': 'Архитектура под время',
      'story.p3Body': 'Когда ⁶⁸Ga распадается вдвое за 68 минут, логистика становится фармакологией. Лаборатории, QC и отгрузка работают как единый прибор.',

      'story.quoteText': '«Всё, что мы строим, восходит к двум белым линиям на тёмной стеклянной пластине: точно видеть массу, отделять главное и успеть до того, как сигнал угаснет».',
      'story.quoteAttr': 'Д-р Алексей Воронов · Сооснователь и генеральный директор, АО «Протва Биотех»',

      'story.nextTitle': 'Перейти в лабораторию',
      'story.nextSub': 'Изучите шесть программ в онкологии и четырёхкорпусный GMP-комплекс, выросшие из этой истории.',
      'story.nextBtnSecondary': 'О производстве'
    }
  };

  /* -------------------------------------------------------------------
     2. DOMAIN DATASETS
     ------------------------------------------------------------------- */
  const STUDIES = {
    alpha: {
      img: 'assets/images/alpha-therapy-petct.jpg',
      code: { en: 'PB-225Ac-HER2 · PHASE III', ru: 'PB-225Ac-HER2 · ФАЗА III' },
      stat: { en: 't½ 9.92 d', ru: 't½ 9,92 дн.' },
      title: { en: 'Targeted Alpha-Therapy for Solid Tumors', ru: 'Таргетная альфа-терапия солидных опухолей' },
      desc: {
        en: 'High-LET ²²⁵Ac conjugated to an engineered HER2 nanobody concentrates energy inside tumor lesions over a <100 μm path length, sparing surrounding marrow and healthy tissue.',
        ru: 'Высоколинейный альфа-эмиттер ²²⁵Ac, конъюгированный с нанотелом HER2, доставляет энергию в очаг опухоли с пробегом <100 мкм, защищая здоровые ткани.'
      },
      specs: [
        { k: 'innov.specTarget', v: { en: 'HER2+ refractory', ru: 'HER2+ рефрактерные' } },
        { k: 'innov.specStage', v: { en: 'Phase III (14 sites)', ru: 'Фаза III (14 центров)' } },
        { k: 'innov.specMetric', v: { en: '≥ 94.0% purity', ru: 'Чистота ≥ 94,0%' } }
      ]
    },
    synthesis: {
      img: 'assets/images/hotcell-doc.jpg',
      code: { en: 'CLOSED-LOOP · 14 HOT-CELLS', ru: 'ЗАКРЫТЫЙ ЦИКЛ · 14 КАМЕР' },
      stat: { en: '18/9 MeV', ru: '18/9 МэВ' },
      title: { en: 'Automated Closed Cassette Radiochemistry', ru: 'Автоматизированный кассетный синтез' },
      desc: {
        en: 'Single-use sterile synthesis cassettes inside leaded hot-cells enable rapid switching between ¹⁷⁷Lu, ⁶⁸Ga, and ¹⁸F batches with reproducible yield and near-zero manual exposure.',
        ru: 'Одноразовые стерильные кассеты в свинцовых горячих камерах позволяют быстро переключаться между ¹⁷⁷Lu, ⁶⁸Ga и ¹⁸F с минимальным облучением персонала.'
      },
      specs: [
        { k: 'innov.specTarget', v: { en: '¹⁷⁷Lu / ⁶⁸Ga / ¹⁸F', ru: '¹⁷⁷Lu / ⁶⁸Ga / ¹⁸F' } },
        { k: 'innov.specStage', v: { en: 'GMP Production', ru: 'Серия GMP' } },
        { k: 'innov.specMetric', v: { en: '≥ 95.0% yield spec', ru: 'Чистота ≥ 95,0%' } }
      ]
    },
    bispecific: {
      img: 'assets/images/bispecific-antibody.jpg',
      code: { en: 'PB-401 mAb · PHASE II', ru: 'PB-401 mAb · ФАЗА II' },
      stat: { en: '≥ 99.1%', ru: '≥ 99,1%' },
      title: { en: 'Dual Checkpoint Bispecific Antibodies', ru: 'Биспецифические антитела двойной блокады' },
      desc: {
        en: 'Humanized PD-1/LAG-3 bispecific construct engineered to restore T-cell activity in non-small cell lung cancer while maintaining predictable Grade A sterile bioprocessing.',
        ru: 'Гуманизированное антитело PD-1/LAG-3 для восстановления Т-клеточного ответа при раке лёгкого с воспроизводимым стерильным биопроцессом.'
      },
      specs: [
        { k: 'innov.specTarget', v: { en: 'NSCLC (PD-1/LAG-3)', ru: 'НМРЛ (PD-1/LAG-3)' } },
        { k: 'innov.specStage', v: { en: 'Phase II (9 sites)', ru: 'Фаза II (9 центров)' } },
        { k: 'innov.specMetric', v: { en: 't½ 18 d PK', ru: 't½ 18 дн. ФК' } }
      ]
    },
    kinetics: {
      img: 'assets/images/coldchain-dispatch.jpg',
      code: { en: 'HALF-LIFE LOGISTICS · TYPE-A', ru: 'ЛОГИСТИКА ПОЛУРАСПАДА · ТИП A' },
      stat: { en: '< 4 hrs', ru: '< 4 ч' },
      title: { en: 'Decay-Aware Shielded Delivery Protocol', ru: 'Экранированная доставка с учётом распада' },
      desc: {
        en: 'Every Type-A shipment is pre-calibrated backward from the hospital infusion window using exponential decay A(t) = A₀·2^(−t/t½), safeguarding accurate patient dosing.',
        ru: 'Каждая партия типа A калибруется от точного времени инфузии в клинике по закону распада A(t) = A₀·2^(−t/t½) для точного дозирования.'
      },
      specs: [
        { k: 'innov.specTarget', v: { en: 'Short-lived PET/RLT', ru: 'Короткие ПЭТ/РЛТ' } },
        { k: 'innov.specStage', v: { en: 'Active Network', ru: 'Действующая сеть' } },
        { k: 'innov.specMetric', v: { en: '99.4% on-time SLA', ru: '99,4% вовремя' } }
      ]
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
        en: 'High-affinity somatostatin receptor PET tracer paired with rapid morning dispatch inside Moscow and Kaluga regions.',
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
        en: 'Humanized bispecific checkpoint inhibitor manufactured in 2,000 L single-use bioreactors under ISO Class 5 sterility.',
        ru: 'Гуманизированный биспецифический ингибитор контрольных точек, производимый в одноразовых биореакторах 2 000 л (ISO 5).'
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
      halfLife: { en: '2–8 °C', ru: '2–8 °C' }, purity: '≥ 92.0%', isotope: 'mRNA',
      indication: { en: 'Glioblastoma Multiforme', ru: 'Мультиформная глиобластома' },
      modality: { en: 'LNP-mRNA Cytokine Therapy', ru: 'мРНК-цитокины в LNP' },
      stageLabel: { en: 'Phase I / Pre-IND', ru: 'Фаза I / Pre-IND' },
      summary: {
        en: 'Locally delivered lipid-nanoparticle mRNA construct designed to remodel the immunosuppressive glioblastoma microenvironment.',
        ru: 'Липидные наночастицы с мРНК для локального ремоделирования иммуносупрессивного микроокружения глиобластомы.'
      }
    }
  ];

  const ORG_ROWS = [
    {
      key: 'exec', fte: '18', veto: false,
      title: { en: 'Executive Office & Governance', ru: 'Аппарат генерального директора' },
      lead: { en: 'Chief Executive Officer · Board Oversight', ru: 'Генеральный директор · Совет директоров' },
      desc: {
        en: 'Sets long-term scientific strategy, oversees capital allocation, and protects the independent veto lines for quality and radiation safety.',
        ru: 'Определяет научную стратегию, распределение инвестиций и независимость контуров качества и радиационной безопасности.'
      },
      subs: [
        { name: { en: 'Strategy & Alliances', ru: 'Стратегия и альянсы' }, count: 8 },
        { name: { en: 'Internal Audit', ru: 'Внутренний аудит' }, count: 6 },
        { name: { en: 'Board Secretariat', ru: 'Секретариат совета' }, count: 4 }
      ]
    },
    {
      key: 'rd', fte: '164', veto: false,
      title: { en: 'R&D & Translational Science', ru: 'R&D и трансляционная наука' },
      lead: { en: 'Chief Scientific Officer', ru: 'Директор по науке (CSO)' },
      desc: {
        en: 'Discovers novel chelators, bispecific antibodies, and LNP-mRNA oncology candidates with in-house bioinformatics and preclinical pharmacology.',
        ru: 'Разработка новых хелаторов, биспецифических антител и мРНК-платформ с собственной доклинической базой и биоинформатикой.'
      },
      subs: [
        { name: { en: 'Radiochemistry', ru: 'Радиохимия' }, count: 48 },
        { name: { en: 'Molecular Biologics', ru: 'Молекулярная биология' }, count: 56 },
        { name: { en: 'Preclinical & Bioinfo', ru: 'Доклиника и биоинфо' }, count: 60 }
      ]
    },
    {
      key: 'ops', fte: '196', veto: false,
      title: { en: 'Manufacturing & GMP Operations', ru: 'Производство и GMP-комплекс' },
      lead: { en: 'Chief Operating Officer', ru: 'Операционный директор (COO)' },
      desc: {
        en: 'Runs continuous medical cyclotron irradiation, closed leaded hot-cells, 4×2,000 L bioreactors, and ISO Class 5 sterile fill-finish.',
        ru: 'Круглосуточная работа циклотрона, закрытых горячих камер, биореакторов 4×2 000 л и линии стерильного розлива ISO 5.'
      },
      subs: [
        { name: { en: 'Cyclotron & Hot-Cells', ru: 'Циклотрон и камеры' }, count: 62 },
        { name: { en: 'Sterile Fill-Finish', ru: 'Стерильный розлив' }, count: 84 },
        { name: { en: 'Engineering & HVAC', ru: 'Инженерия и чистые зоны' }, count: 50 }
      ]
    },
    {
      key: 'clin', fte: '82', veto: false,
      title: { en: 'Clinical Development & Pharmacovigilance', ru: 'Клинические исследования и ФН' },
      lead: { en: 'Chief Medical Officer', ru: 'Медицинский директор (CMO)' },
      desc: {
        en: 'Leads Phase I–III multi-center oncology trials across 24 partner clinics with continuous safety signal monitoring.',
        ru: 'Многоцентровые онкоисследования I–III фаз в 24 клиниках с круглосуточным фармаконадзором.'
      },
      subs: [
        { name: { en: 'Clinical Operations', ru: 'Клинические операции' }, count: 44 },
        { name: { en: 'Medical Affairs', ru: 'Медицинский отдел' }, count: 22 },
        { name: { en: 'Pharmacovigilance', ru: 'Фармаконадзор' }, count: 16 }
      ]
    },
    {
      key: 'qa', fte: '88', veto: true,
      title: { en: 'Quality Assurance, QC & Regulatory', ru: 'Качество, QC и регистрация' },
      lead: { en: 'Qualified Person (QP)', ru: 'Уполномоченное лицо (QP)' },
      desc: {
        en: 'Independent final batch-release authority under EAEU GMP Decision No. 77 and Federal Law 61-FZ with unilateral hold power.',
        ru: 'Независимый выпуск серий по правилам GMP ЕАЭС № 77 и ФЗ № 61-ФЗ с правом односторонней блокировки.'
      },
      subs: [
        { name: { en: 'QA / QMS Systems', ru: 'Система качества (QA)' }, count: 36 },
        { name: { en: 'Analytical QC Lab', ru: 'Аналитика (QC)' }, count: 34 },
        { name: { en: 'EAEU / GRLS Reg', ru: 'Регистрация ЕАЭС / ГРЛС' }, count: 18 }
      ]
    },
    {
      key: 'comm', fte: '56', veto: false,
      title: { en: 'Hospital Access, Cold-Chain & Digital', ru: 'Доступ, холодовая цепь и IT' },
      lead: { en: 'VP Commercial & Logistics', ru: 'Директор по логистике и развитию' },
      desc: {
        en: 'Coordinates oncology center supply schedules, decay-aware shielded couriers, and hospital dossier integration.',
        ru: 'Координация графиков поставок в онкоцентры, экранированная курьерская сеть и цифровые протоколы.'
      },
      subs: [
        { name: { en: 'Hospital Access', ru: 'Работа с онкоцентрами' }, count: 24 },
        { name: { en: 'Cold-Chain Dispatch', ru: 'Холодовая доставка' }, count: 20 },
        { name: { en: 'Digital Systems', ru: 'Цифровые системы' }, count: 12 }
      ]
    },
    {
      key: 'corp', fte: '38', veto: true,
      title: { en: 'Corporate Support & Radiation Safety (HSE)*', ru: 'Финансы, право, HR и РБ*' },
      lead: { en: 'CFO & Independent HSE Director', ru: 'CFO и главный инженер по РБ' },
      desc: {
        en: 'Manages finance, legal, talent academy, and ring-fenced funding for the independent Radiation Safety & HSE line (12 FTE) reporting directly to the CEO.',
        ru: 'Финансы, право, академия кадров и защищённый бюджет независимой службы радиационной безопасности (12 чел.) с прямым вето перед CEO.'
      },
      subs: [
        { name: { en: 'Finance & Legal', ru: 'Финансы и право' }, count: 16 },
        { name: { en: 'HR & Academy', ru: 'HR и академия' }, count: 10 },
        { name: { en: 'Radiation Safety & HSE*', ru: 'РБ и охрана труда*' }, count: 12 }
      ]
    }
  ];

  const PUBLICATIONS = [
    {
      date: 'DEC 2026',
      href: 'docs/papers/alpha-breast-dosimetry.pdf',
      pages: { en: '20 pp. PDF', ru: '20 стр. PDF' },
      tag: { en: 'Clinical Readout', ru: 'Клинические данные' },
      title: { en: 'ALPHA-BREAST Phase III crosses interim dosimetry review milestone', ru: 'Фаза III ALPHA-BREAST прошла промежуточный аудит дозиметрии' },
      body: {
        en: 'Multi-center dosimetry modeling across 14 partner oncology centers confirms reproducible kidney-sparing margins for PB-225Ac-HER2.',
        ru: 'Многоцентровая дозиметрия в 14 онкоцентрах подтвердила воспроизводимый профиль безопасности для PB-225Ac-HER2.'
      }
    },
    {
      date: 'OCT 2026',
      href: 'docs/papers/lu177-closed-cassette.pdf',
      pages: { en: '30 pp. PDF', ru: '30 стр. PDF' },
      tag: { en: 'Preprint · Radiochemistry', ru: 'Препринт · Радиохимия' },
      title: { en: 'Closed-cassette ¹⁷⁷Lu purification exceeding 97% radiochemical purity', ru: 'Закрытый кассетный синтез ¹⁷⁷Lu с чистотой выше 97%' },
      body: {
        en: 'Comparative run log across 64 consecutive synthesis cycles showing automated stabilization of pH and reduced operator dose.',
        ru: 'Анализ 64 последовательных циклов синтеза: автоматическая стабилизация pH и снижение дозовой нагрузки персонала.'
      }
    },
    {
      date: 'AUG 2026',
      href: 'docs/papers/obninsk-moscow-coldchain.pdf',
      pages: { en: '50 pp. PDF', ru: '50 стр. PDF' },
      tag: { en: 'Partnership', ru: 'Партнёрство' },
      title: { en: 'Obninsk–Moscow express cold-chain expands to 24 partner clinics', ru: 'Экспресс-доставка Обнинск–Москва расширена до 24 клиник' },
      body: {
        en: 'Dedicated Type-A shielded dispatch lanes cut median transit time for short-lived ⁶⁸Ga and ¹⁸F tracers under 3.6 hours.',
        ru: 'Выделенные маршруты доставки типа A сократили медианное время пути для ⁶⁸Ga и ¹⁸F ниже 3,6 часа.'
      }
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
    if (!toast) return;
    $('#toast-msg').textContent = msg;
    undoCallback = onUndo;
    $('#toast-undo').hidden = !onUndo;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; undoCallback = null; }, 5200);
  }

  /* -------------------------------------------------------------------
     4. RENDER FUNCTIONS (safe on both index.html and story.html)
     ------------------------------------------------------------------- */
  function renderStaticI18n() {
    document.documentElement.lang = currentLang;
    const isStory = document.body.dataset.page === 'story';
    document.title = isStory ? t('storyTitle') : t('title');

    $$('[data-i18n]').forEach(el => {
      const val = t(el.dataset.i18n);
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
  }

  function renderStudy() {
    const img = $('#study-active-img');
    if (!img) return;
    const s = STUDIES[currentStudy];
    if (img.getAttribute('src') !== s.img) {
      img.style.opacity = '0.3';
      setTimeout(() => {
        img.src = s.img;
        img.alt = s.title[currentLang];
        img.style.opacity = '1';
      }, 120);
    }
    const codeEl = $('#study-active-code');
    const statEl = $('#study-active-stat');
    if (codeEl) codeEl.textContent = s.code[currentLang];
    if (statEl) statEl.textContent = s.stat[currentLang];
    $('#study-detail-title').textContent = s.title[currentLang];
    $('#study-detail-desc').textContent = s.desc[currentLang];
    $('#study-specs').innerHTML = s.specs.map(sp =>
      `<div><dt>${t(sp.k)}</dt><dd>${sp.v[currentLang]}</dd></div>`
    ).join('');

    $$('.u-tab[data-study]').forEach(btn => {
      const active = btn.dataset.study === currentStudy;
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
    const tbody = $('#pipeline-tbody');
    if (!tbody) return;
    const q = pipelineQuery.trim().toLowerCase();
    const rows = PIPELINE.filter(item => {
      const stageOk = currentStage === 'all' || item.stage === currentStage;
      const hay = `${item.code} ${item.brand} ${item.indication.en} ${item.indication.ru} ${item.modality.en} ${item.modality.ru}`.toLowerCase();
      return stageOk && (!q || hay.includes(q));
    });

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
          <td><span class="stage-dot ${stageDotClass(item.stage)}">${item.stageLabel[currentLang]}</span></td>
          <td class="num-col"><button type="button" class="row-open-btn" data-open-compound="${item.code}" aria-label="${t('pipe.inspect')} ${item.code}">→</button></td>
        </tr>
      `).join('');
    }

    $$('.q-filter[data-stage]').forEach(btn => {
      const active = btn.dataset.stage === currentStage;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function renderOrgDirectory() {
    const container = $('#org-directory');
    if (!container) return;
    container.innerHTML = ORG_ROWS.map(row => {
      const isOpen = openOrgKey === row.key;
      const vetoTag = row.veto ? `<span class="org-row-tag">${currentLang === 'ru' ? 'Независимое вето' : 'Independent Veto'}</span>` : '';
      return `
        <div class="org-row-wrap" role="listitem">
          <button type="button" class="org-row-btn" data-org-key="${row.key}" aria-expanded="${isOpen}">
            <span>
              <span class="org-row-title">${row.title[currentLang]}${vetoTag}</span>
            </span>
            <span class="org-row-lead">${row.lead[currentLang]}</span>
            <span class="org-row-fte tabular">${row.fte} ${t('hero.fte')}</span>
            <span class="org-row-plus" aria-hidden="true">${isOpen ? '−' : '+'}</span>
          </button>
          <div class="org-row-panel" ${isOpen ? '' : 'hidden'}>
            <p>${row.desc[currentLang]}</p>
            <ul class="subunits-minimal">
              ${row.subs.map(s => `<li><span>${s.name[currentLang]}</span><strong class="tabular">${s.count} ${t('hero.fte')}</strong></li>`).join('')}
            </ul>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderPublications() {
    const list = $('#pub-list');
    if (!list) return;
    list.innerHTML = PUBLICATIONS.map(pub => `
      <article class="pub-row">
        <span class="mono-micro">${pub.date}</span>
        <div>
          <h3>${pub.title[currentLang]}</h3>
          <p>${pub.body[currentLang]}</p>
          <a href="${pub.href}" target="_blank" rel="noopener noreferrer" class="pub-paper-link">${currentLang === 'ru' ? `Открыть PDF (${pub.pages.ru}) ↗` : `Read full paper (${pub.pages.en}) ↗`}</a>
        </div>
        <span class="pub-tag">${pub.tag[currentLang]}</span>
      </article>
    `).join('');
  }

  function renderAll() {
    renderStaticI18n();
    renderStudy();
    renderPipeline();
    renderOrgDirectory();
    renderPublications();
  }

  /* -------------------------------------------------------------------
     5. MODALS
     ------------------------------------------------------------------- */
  function openCompoundModal(code) {
    const item = PIPELINE.find(p => p.code === code);
    if (!item || !$('#compound-modal')) return;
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
        <div><dt>${currentLang === 'ru' ? 'Площадка GMP' : 'GMP Site'}</dt><dd>${currentLang === 'ru' ? 'Обнинск' : 'Obninsk'}</dd></div>
      </dl>
    `;
    $('#compound-modal').showModal();
  }

  function renderGlobalSearch(query) {
    const ul = $('#search-results');
    if (!ul) return;
    const q = query.trim().toLowerCase();
    const list = [];

    PIPELINE.forEach(p => {
      list.push({
        label: `${p.code} — ${p.brand} (${p.indication[currentLang]})`,
        meta: currentLang === 'ru' ? 'Портфель' : 'Pipeline',
        action: () => { $('#search-modal').close(); openCompoundModal(p.code); }
      });
    });
    Object.entries(STUDIES).forEach(([k, s]) => {
      list.push({
        label: s.title[currentLang],
        meta: currentLang === 'ru' ? 'Наука' : 'Science',
        action: () => {
          $('#search-modal').close();
          currentStudy = k;
          renderStudy();
          $('#innovation').scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
    ORG_ROWS.forEach(row => {
      list.push({
        label: row.title[currentLang],
        meta: `${row.fte} ${t('hero.fte')}`,
        action: () => {
          $('#search-modal').close();
          openOrgKey = row.key;
          renderOrgDirectory();
          $('#organization').scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
    list.push({
      label: currentLang === 'ru' ? 'Наша история (отдельная страница)' : 'Our Story (dedicated page)',
      meta: 'story.html',
      action: () => { window.location.href = 'story.html'; }
    });

    const filtered = q ? list.filter(x => x.label.toLowerCase().includes(q) || x.meta.toLowerCase().includes(q)) : list.slice(0, 7);
    if (filtered.length === 0) {
      ul.innerHTML = `<li style="color:var(--ink-secondary);padding:12px 0;">${t('search.empty')}</li>`;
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
     6. EVENT BINDINGS
     ------------------------------------------------------------------- */
  function bindEvents() {
    $$('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (currentLang === btn.dataset.lang) return;
        currentLang = btn.dataset.lang;
        localStorage.setItem(STORAGE_KEY_LANG, currentLang);
        renderAll();
      });
    });

    const mobileBtn = $('#mobile-menu-btn');
    const drawer = $('#mobile-drawer');
    if (mobileBtn && drawer) {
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
    }

    // Science/Innovation Tabs
    $$('.u-tab[data-study]').forEach(btn => {
      btn.addEventListener('click', () => {
        currentStudy = btn.dataset.study;
        renderStudy();
      });
    });

    // Pipeline filters
    $$('.q-filter[data-stage]').forEach(btn => {
      btn.addEventListener('click', () => {
        currentStage = btn.dataset.stage;
        renderPipeline();
      });
    });
    const pipeSearch = $('#pipeline-search');
    if (pipeSearch) {
      pipeSearch.addEventListener('input', e => {
        pipelineQuery = e.target.value;
        renderPipeline();
      });
    }
    const pipeReset = $('#pipeline-reset-btn');
    if (pipeReset) {
      pipeReset.addEventListener('click', () => {
        lastFilterSnapshot = { stage: currentStage, query: pipelineQuery };
        currentStage = 'all';
        pipelineQuery = '';
        if (pipeSearch) pipeSearch.value = '';
        renderPipeline();
        showToast(t('portal.toastFilterReset'), () => {
          currentStage = lastFilterSnapshot.stage;
          pipelineQuery = lastFilterSnapshot.query;
          if (pipeSearch) pipeSearch.value = pipelineQuery;
          renderPipeline();
        });
      });
    }
    const pipeBody = $('#pipeline-tbody');
    if (pipeBody) {
      pipeBody.addEventListener('click', e => {
        const tr = e.target.closest('tr[data-code]');
        if (tr) openCompoundModal(tr.dataset.code);
      });
      pipeBody.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          const tr = e.target.closest('tr[data-code]');
          if (tr) { e.preventDefault(); openCompoundModal(tr.dataset.code); }
        }
      });
    }

    // Expandable Org Directory
    const orgDir = $('#org-directory');
    if (orgDir) {
      orgDir.addEventListener('click', e => {
        const btn = e.target.closest('button[data-org-key]');
        if (!btn) return;
        const key = btn.dataset.orgKey;
        openOrgKey = openOrgKey === key ? null : key;
        renderOrgDirectory();
      });
    }

    // Search Modal
    const searchOpenBtn = $('#search-open-btn');
    if (searchOpenBtn && $('#search-modal')) {
      searchOpenBtn.addEventListener('click', () => {
        const dlg = $('#search-modal');
        dlg.showModal();
        const inp = $('#global-search-input');
        inp.value = '';
        renderGlobalSearch('');
        setTimeout(() => inp.focus(), 40);
      });
      $('#global-search-input').addEventListener('input', e => renderGlobalSearch(e.target.value));
      document.addEventListener('keydown', e => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          searchOpenBtn.click();
        }
      });
    }

    $$('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', () => {
        const dlg = document.getElementById(btn.dataset.closeModal);
        if (dlg) dlg.close();
      });
    });
    $$('dialog.modal').forEach(dlg => {
      dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    });

    const toastUndo = $('#toast-undo');
    if (toastUndo) {
      toastUndo.addEventListener('click', () => {
        if (typeof undoCallback === 'function') undoCallback();
        $('#toast').hidden = true;
        undoCallback = null;
      });
    }

    // Manufacturing 4-Card Carousel controls
    const carousel = $('#fac-carousel');
    if (carousel) {
      const cards = $$('.fac-card', carousel);
      const dots = $$('.fac-dot');
      const setDot = idx => dots.forEach((d, i) => {
        const active = i === idx;
        d.classList.toggle('is-active', active);
        d.setAttribute('aria-selected', String(active));
      });
      const goToSlide = idx => {
        const clamped = Math.max(0, Math.min(cards.length - 1, idx));
        const card = cards[clamped];
        if (card) carousel.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
        setDot(clamped);
      };
      dots.forEach(d => d.addEventListener('click', () => goToSlide(Number(d.dataset.slide))));
      const activeIndex = () => {
        const sl = carousel.scrollLeft + 24;
        let best = 0;
        cards.forEach((c, i) => { if (c.offsetLeft <= sl) best = i; });
        return best;
      };
      $('#fac-prev')?.addEventListener('click', () => goToSlide(activeIndex() - 1));
      $('#fac-next')?.addEventListener('click', () => goToSlide(activeIndex() + 1));
      carousel.addEventListener('scroll', () => setDot(activeIndex()), { passive: true });
    }

    // Sticky header border + Scroll-spy
    const header = $('#site-header');
    const sections = ['innovation', 'pipeline', 'organization', 'facilities', 'publications']
      .map(id => document.getElementById(id)).filter(Boolean);

    window.addEventListener('scroll', () => {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
      if (sections.length === 0) return;
      const scrollMid = window.scrollY + 180;
      let activeId = '';
      for (const sec of sections) {
        if (sec.offsetTop <= scrollMid) activeId = sec.id;
      }
      $$('.nav-link[data-section]').forEach(a => a.classList.toggle('is-active', a.dataset.section === activeId));
    }, { passive: true });

    // Scroll reveals
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    $$('.reveal-scroll').forEach(el => observer.observe(el));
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
