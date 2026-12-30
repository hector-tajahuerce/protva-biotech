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
      investorsTitle: 'Investor Letter — Protva Biotech',
      'nav.skip': 'Skip to main content',
      'brand.name': 'Protva Biotech',
      'nav.innovation': 'Science',
      'nav.pipeline': 'Pipeline',
      'nav.org': 'Organization',
      'nav.facilities': 'Manufacturing',
      'nav.publications': 'Research',
      'nav.story': 'Our Story',
      'nav.investors': 'Investors',
      'nav.contact': 'Contact',
      'pub.ctaInvestors': 'Investor letter',
      'pub.ctaContact': 'Contact us →',
      'contact.eyebrow': 'Protva Biotech · Obninsk',
      'contact.title': 'Get in touch',
      'contact.name': 'Full name',
      'contact.namePh': 'Dr. Anna Petrova',
      'contact.email': 'Institutional email',
      'contact.emailPh': 'a.petrova@center.org',
      'contact.topic': 'Inquiry topic',
      'contact.tClinical': 'Clinical Trials & Oncology Centers',
      'contact.tSupply': 'Isotope & Cold-Chain Supply',
      'contact.tInvestors': 'Investor Relations & Data Room',
      'contact.tGeneral': 'Regulatory, Press & General',
      'contact.message': 'Message',
      'contact.msgPh': 'Share your clinic, trial protocol, or inquiry details…',
      'contact.send': 'Send inquiry →',
      'contact.errFields': 'Please complete your name, a valid email, and message.',
      'contact.sentDemo': 'Inquiry saved locally for preview. Connect a form endpoint to deliver live.',
      'inv.floatLabel': 'Investor letter',
      'inv.eyebrow': 'Q4 2026 Private Investor Update · December 2026',
      'inv.title': 'Turning fleeting physics into repeatable clinical capacity.',
      'inv.subtitle': 'An update for our private investors on clinical milestones, GMP lab throughput, capital discipline, and our modeled FY2026 financial position.',
      'inv.m1': 'FY2026E Revenue (+69% YoY)',
      'inv.m2': 'Operating EBITDA Margin',
      'inv.m3': 'Cash & Reserves (~18 mo runway)',
      'inv.m4': 'On-Time Cold-Chain SLA',
      'inv.from': 'From the Desk of',
      'inv.ceoRole': 'Chief Executive Officer',
      'inv.cfoRole': 'Chief Financial Officer',
      'inv.date': 'Obninsk · 30 Dec 2026',
      'inv.salutation': 'Dear Private Investors and Partners,',
      'inv.p1': '2026 was the year our small Obninsk team shifted from proving our synthesis lines to delivering predictable clinical batches every week. Disciplined execution lowered per-batch cost, expanded our reach to 24 partner clinics, and kept every operational schedule subordinate to one charter rule: Quality and Radiation Safety hold an independent veto.',
      'inv.h1': 'Scientific & Clinical Execution',
      'inv.p2': 'Our lead targeted alpha-therapy candidate, PB-225Ac-HER2, completed its Phase I/IIa interim dosimetry and safety milestone across 6 partner oncology centers—confirming reproducible renal cortex absorbed-dose margins below the cumulative 23 Gy threshold. Meanwhile, our automated closed-cassette ¹⁷⁷Lu process logged 64 consecutive GMP validation runs above 95% radiochemical purity while cutting whole-body operator dose by more than 60%. Secondary programs remain appropriately staged in advanced preclinical (PB-401 mAb) and investigator-initiated pilot studies (PB-18F-FAPI IIT).',
      'inv.h2': 'Obninsk Supply Chain & Dispatch Physics',
      'inv.p3': 'Locating inside Obninsk gives us direct feedstock supply agreements for no-carrier-added ¹⁷⁷Lu and ²²⁵Ac through Rosatom structures (including the Isotope JSC / IPPE and Karpov NIFKhI ecosystem), keeping our capital focused on closed synthesis, QP release, and clinical logistics. Dedicated M3 road lanes serve ¹⁸F tracers (t½ 110 min) in under 3.6 hours to Moscow, while shorter-lived ⁶⁸Ga (t½ 68 min) is supplied via local generators or road dispatch strictly inside a < 90-minute radius (Kaluga and southern Moscow). Long-lived ¹⁷⁷Lu (6.7 d) and ²²⁵Ac (9.9 d) extend nationally via air freight.',
      'inv.h3': 'Financial Position & 2027 Outlook',
      'inv.p4': 'Full-year FY2026 revenue closed at ₽ 1,040.0 million (+69.1% year-over-year), driven by four recurring lines: routine PB-177Lu-PSMA therapeutic doses (₽ 600.0M across 1,250 vials at ₽ 480k avg.), PB-68Ga-DOTATATE diagnostic doses and generator kits (₽ 204.0M across 3,400 doses at ₽ 60k avg.), contract radiochemistry and stability assays (₽ 154.0M), and regional R&D co-funding grants (₽ 82.0M).',
      'inv.p5': 'Direct cost of goods—Rosatom-sourced isotope feedstock, ⁶⁸Ge/⁶⁸Ga generators, single-use synthesis cassettes, and sterile PVDF consumables—totaled ₽ 328.0 million, delivering a 68.5% gross margin (₽ 712.0M). Operating expenses covered GMP lab, hot-cell maintenance, Rosatom/Rostechnadzor licensing, QP release, and cold-chain fleet (₽ 224.0M); net R&D, CRO, insurance, and Phase I/IIa clinical coordination (₽ 318.0M); and regulatory/HSE administration (₽ 54.0M). Operating EBITDA reached ₽ 116.0 million (11.2% margin), up from break-even in 2025 (₽ 10.0M).',
      'inv.p6': 'We closed December with ₽ 715.0 million in cash and short-term treasury deposits against ₽ 118.0 million in remaining equipment leases (hot-cell isolators and analytical HPLC-MS), leaving a net cash position of ₽ 597.0 million. At our planned 2027 clinical burn commitment (~₽ 40M/month gross), existing liquidity supports roughly 18 months of execution without near-term dilution.',
      'inv.rCogs': 'Direct COGS (Isotopes & Cassettes)',
      'inv.rGross': 'Gross Profit',
      'inv.rGa': 'G&A, Regulatory & HSE',
      'inv.rDebt': 'Equipment Leases (Hot-Cells / HPLC)',
      'inv.rNet': 'Net Cash Position',
      'inv.mixCol1': 'FY2026E Revenue Mix',
      'inv.mixCol2': 'Volume',
      'inv.mixCol3': 'Avg. Price',
      'inv.mixCol4': '₽M',
      'inv.mix3': 'Contract Synthesis & QC Assays',
      'inv.mix4': 'Regional R&D Grants (Kaluga)',
      'inv.finEyebrow': 'Financial Summary',
      'inv.finStrong': 'Disciplined growth,',
      'inv.finMuted': ' funding Phase I/IIa science from operating cash flow.',
      'inv.colMetric': 'Metric (₽ millions)',
      'inv.r1': 'Total Revenue',
      'inv.r2': 'R&D & Clinical Trials',
      'inv.r3': 'GMP Ops & Cold-Chain',
      'inv.r4': 'Operating EBITDA',
      'inv.r5': 'EBITDA Margin',
      'inv.r6': 'Cash & Equivalents',
      'inv.pr1Title': 'Complete Phase I/IIa dosimetry',
      'inv.pr1Body': 'Finalize ALPHA-BREAST renal Gy safety cohort across 6 accredited centers with harmonized NEMA phantom calibration.',
      'inv.pr2Title': 'Expand regional air-freight lanes',
      'inv.pr2Body': 'Scale longer-lived ¹⁷⁷Lu and ²²⁵Ac dispatches beyond Moscow via Vnukovo and Sheremetyevo cargo hubs.',
      'inv.pr3Title': 'Advance IIT & IND-enabling work',
      'inv.pr3Body': 'Read out initial investigator-initiated ¹⁸F-FAPI pilot scans and finalize preclinical toxicology for PB-401 mAb.',
      'inv.ctaTitle': 'Investor Relations & Data Room',
      'inv.ctaSub': 'Request the modeled financial appendix, QP audit summary, or institutional briefing.',
      'inv.ctaBtn': 'Contact Investor Relations →',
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
      'pipe.flagBadge': 'PB-177Lu-PSMA · Approved',
      'pipe.flagDesc': 'Targeted radioligand therapy for metastatic castration-resistant prostate cancer (mCRPC). Produced on-site with ≥ 95% radiochemical purity and live decay-calibrated dosing across 24 centers.',
      'pipe.halfLife': 'Half-life',
      'pipe.flagHalf': '6.65 d',
      'pipe.purity': 'Purity',
      'pipe.centers': 'Centers',
      'pipe.fAll': 'All',
      'pipe.fApproved': 'Approved',
      'pipe.fPhase3': 'Phase I/IIa',
      'pipe.fPhase2': 'IIT Pilot',
      'pipe.fPhase1': 'Preclinical',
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
      'org.stmtStrong': '96 specialists structured around',
      'org.stmtMuted': ' independent quality release and radiation safety veto authority.',
      'org.lead': 'Both the Qualified Person (QP) and Radiation Safety Director can halt manufacturing or batch release independently of commercial schedules. Select any division to expand its mandate and teams.',
      'org.footnote': '* Radiation Safety & HSE (4 FTE) is funded inside Corporate Support (6 FTE) with an independent veto line to the CEO. Total headcount: 96 FTE.',
      'fac.eyebrow': 'Manufacturing',
      'fac.stmtStrong': 'Four gated stages,',
      'fac.stmtMuted': ' from cyclotron irradiation to calibrated clinical infusion.',
      'fac.s1': 'Irradiation & Closed Hot-Cell Synthesis',
      'fac.c1Desc': 'Eight leaded hot-cells for closed-cassette synthesis of ¹⁷⁷Lu, ⁶⁸Ga, ¹⁸F, and ²²⁵Ac using Rosatom / Isotope JSC feedstock.',
      'fac.s3': 'ISO Class 5 Biologics & Sterile Fill-Finish',
      'fac.c2Desc': 'Two 200 L single-use clinical bioreactors, Grade A closed isolator fill-finish lines, and automated lyophilization.',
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
      'footer.address': '139 Lenina Ave · Obninsk, Kaluga Region, 249035, Russia<br>55.1354° N, 36.6086° E · First Science City Cluster',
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
      'story.plateCaption': 'J. J. Thomson · 4. The Parabolas of Neon · 1913',
      'story.scrollCue': 'Scroll',

      'story.a1Tag': '1913 · Cambridge',
      'story.a1Title': 'Two lines changed what matter meant.',
      'story.a1Body': 'For centuries, chemists believed every atom of an element was identical. Then J. J. Thomson bent a beam of neon through a magnetic field onto a glass plate. Two faint parabolas appeared side by side: Ne²⁰ and Ne²². The isotope was born—not as a theory, but as a picture.',

      'story.a2Tag': '2018 · Moscow',
      'story.a2Title': 'A century later, a dose ran out of time.',
      'story.a2Body': 'The idea for Protva Biotech didn’t start in a boardroom. It started in a nuclear medicine corridor where a patient’s infusion was canceled for the third time that month. The ⁶⁸Ga dose had been made cleanly that morning. Traffic, paperwork, and distance simply let its half-life expire before it reached the room.',

      'story.a3Tag': '2019 · Obninsk',
      'story.a3Title': 'We already knew how to split the atom. We hadn’t learned to beat its clock.',
      'story.a3Body': 'That night, radiochemist Elena Morozova and physicist Alexey Voronov stood beneath a framed print of Thomson’s neon plate in her father’s dosimetry lab on Lenina Avenue. They wrote one sentence on the back of a notepad: the cyclotron, the isolator, and the courier have to become a single instrument.',

      'story.a4Tag': '2019 · The Charter',
      'story.a4Title': 'One condition before anything was built.',
      'story.a4Body': 'GMP quality engineer Mikhail Lebedev agreed to join only if the company wrote an independent veto into its charter. Any batch that failed purity, sterility, or timing would stop—even if it meant delaying a shipment. A missed dose is a tragedy; an unverified dose is unforgivable.',

      'story.a5Tag': 'Named after a river',
      'story.a5Title': 'Always moving. Never waiting.',
      'story.a5Body': 'They called it Protva—after the river that runs past Obninsk Science City. Not to celebrate a place on the map, but to remember what the work actually is: turning fleeting physics into a calm, reliable morning for a patient who cannot wait.',

      'story.closeHeading': 'Everything started with two white curves.',
      'story.closeMuted': ' Today it runs across four wings in Obninsk and twenty-four oncology centers.',
      'story.essayTag': 'From a canceled morning to a living network',
      'story.c1Tag': 'Chapter 01 · The Clock',
      'story.c1Title': 'When the medicine itself is made of time.',
      'story.c1P1': 'In conventional pharmacy, a tablet can wait on a shelf for two years. In nuclear medicine, a diagnostic isotope like gallium-68 loses half its strength every sixty-eight minutes. Every red light on the M3 highway, every delayed signature, and every extra transfer quietly steals part of a patient’s scan.',
      'story.c1P2': 'In 2018, watching that morning cancelation in Moscow made one truth impossible to ignore: synthesizing a clean molecule inside a hospital or lab is only half the work. The real engineering problem is building a system where decay is treated as a first-class design constraint—counted backward from the exact minute of infusion.',
      'story.c1Cap': 'Axial PET/CT imaging — where timing determines diagnostic contrast and dose accuracy.',
      'story.c2Tag': 'Chapter 02 · Why Obninsk',
      'story.c2Title': 'A city built by physicists, turned toward oncology.',
      'story.c2P1': 'Obninsk sits along a quiet bend of the Protva river, ninety minutes southwest of Moscow’s major oncology centers. For seventy years, its institutes trained generations of nuclear physicists, dosimetrists, and radiochemists who understood radiation not as an abstraction, but as a daily craft.',
      'story.c2P2': 'Putting Protva Biotech here meant building four focused wings around a single corridor and direct feedstock access to Rosatom’s Obninsk isotope ecosystem: analytical R&D, closed hot-cell synthesis, ISO Class 5 clinical fill-finish, and dedicated Type-A cold-chain bays facing the highway east.',
      'story.c2Cap': 'Buildings A–D · 139 Lenina Ave, Obninsk Science City, Kaluga Region.',
      'story.c3Tag': 'Chapter 03 · Behind Lead Glass',
      'story.c3Title': 'Automation bought back both purity and safety.',
      'story.c3P1': 'Early radiochemistry relied on manual glass rigs, practiced hands, and unavoidable operator exposure. One tired wrist or slight pH drift could spoil an entire day’s run and push a clinic’s morning schedule into chaos.',
      'story.c3P2': 'Inside Building B, eight leaded hot-cells were redesigned around closed, single-use sterile cassettes. Between batches, the system switches cleanly between ¹⁷⁷Lu, ⁶⁸Ga, and ¹⁸F without opening the line—holding radiochemical purity above 95% while cutting whole-body operator dose by more than sixty percent across sixty-four consecutive validation runs.',
      'story.c3Cap': 'Building B · Eight leaded hot-cells for closed-cassette ¹⁷⁷Lu, ⁶⁸Ga, and ¹⁸F synthesis.',
      'story.c4Tag': 'Chapter 04 · The Charter',
      'story.c4Title': 'The right to say no is written into the wall.',
      'story.c4P1': 'When urgency rises, laboratories face a quiet temptation: shave a minute off review, relax a threshold, ship first and document later. Protva Biotech’s founders refused to leave that tension to personal courage alone.',
      'story.c4P2': 'Under the company’s operating charter, both the Qualified Person (QP) and the Radiation Safety Director hold unilateral veto authority funded outside commercial operations. If endotoxin, pH, sterility, or integrity falls outside specification, the release locks automatically. No hospital call or schedule pressure can reopen it.',
      'story.c4Cap': 'Single-use closed synthesis cassette inside shielded isolation.',
      'story.c5Tag': 'Chapter 05 · Precision at the Edge',
      'story.c5Title': 'Delivering energy across a few cell diameters.',
      'story.c5P1': 'As the pipeline matured beyond diagnostics, the same discipline expanded into therapy: lutetium-177 ligands for metastatic prostate cancer, bispecific checkpoint antibodies engineered in ISO Class 5 bioreactors, and actinium-225 alpha-therapy built for refractory HER2-positive solid tumors.',
      'story.c5P2': 'Alpha particles travel less than a hundred micrometers through soft tissue—roughly three to five cells. Paired with a targeting nanobody, that short physical range concentrates ionization inside the tumor core while helping spare bone marrow and healthy organs nearby.',
      'story.c5Cap': 'High-LET alpha track — ionizing energy deposited directly across a single cell nucleus.',
      'story.c6Tag': 'Chapter 06 · Every Morning',
      'story.c6Title': 'Turning fleeting physics into a calm morning.',
      'story.c6P1': 'Before dawn, the M3 corridor is still dark when the first shielded vans leave Obninsk. Passive NFC loggers record temperature every sixty seconds inside each Type-A drum. By the time a hospital pharmacist breaks the serialized seal, the vial matches the exact activity calculated hours earlier—down to the infusion chair.',
      'story.c6P2': 'Ninety-six people work here so that a patient sitting quietly in a clinic room never has to think about hot-cells, decay constants, or road traffic. Like the river Protva beside the campus, the promise is simple: keep moving, stay clear, arrive on time.',
      'story.c6Cap': 'The Protva River, Kaluga Region — the quiet current that gave the laboratory its name.',
      'story.ch2Eyebrow': 'Today in Obninsk',
      'story.closeLead': 'What began as a single notebook sentence on Lenina Avenue became an integrated radiopharmaceutical campus where isotope irradiation, closed cassette synthesis, sterile biologics, and decay-aware dispatch share one clock.',
      'story.m1Val': '4 wings',
      'story.m1Lab': 'One continuous instrument',
      'story.m2Val': '< 4 h',
      'story.m2Lab': 'Cyclotron to clinic',
      'story.m3Val': '96',
      'story.m3Lab': 'People holding the line',
      'story.cap1': 'Bldg. A–D · Obninsk, Kaluga Region',
      'story.cap2': 'Radiochemistry & hot-cell laboratory · Bldg. B',
      'story.viewerTag': 'At the cellular scale',
      'story.viewerTitle': 'Every countdown ends inside a single lesion.',
      'story.viewerDesc': 'Before a batch leaves Obninsk, it is designed to cross membranes, reach the tumor core, and release its energy across a few cell diameters—sparing the tissue around it.',
      'story.viewerNote': 'Short-lived emitters leave zero room for guesswork: calibrating chemistry, shielding, and transit ensures the activity that reaches the cell membrane matches the plan drawn hours earlier.',
      'story.viewerInteract': 'Interact in 3D',
      'story.viewerBackVideo': 'Back to lightweight video',
      'story.tlEyebrow': 'Chronology · 2019–2026',
      'story.tlTitle': 'Seven years building around a half-life.',
      'story.tl1Place': 'Obninsk · Charter',
      'story.tl1Title': 'Protva Biotech founded on Lenina Avenue',
      'story.tl1Body': 'Elena Morozova, Alexey Voronov, and Mikhail Lebedev incorporate Protva Biotech with one non-negotiable rule written into the charter: Quality (QP) and Radiation Safety hold unilateral veto authority over every batch.',
      'story.tl2Place': 'Kaluga Cluster',
      'story.tl2Title': 'Eight leaded hot-cells and Rosatom feedstock line commissioned',
      'story.tl2Body': 'Closed-loop cassette radiochemistry begins qualification runs with direct n.c.a. ¹⁷⁷Lu and ²²⁵Ac supply agreements in Obninsk.',
      'story.tl3Place': 'GMP Qualification',
      'story.tl3Title': 'First consecutive ¹⁷⁷Lu and ⁶⁸Ga GMP validation series',
      'story.tl3Body': 'Automated solid-phase purification stabilizes pH and radiochemical purity above 95%, cutting whole-body operator dose by more than half across 64 validation cycles.',
      'story.tl4Place': 'M3 Corridor',
      'story.tl4Title': 'Dedicated Type-A cold-chain lanes to Moscow',
      'story.tl4Body': 'Backward decay calibration replaces shared couriers—bringing ¹⁸F transit below 3.6 hours on M3 while ⁶⁸Ga serves clinics within < 90 min or via generators.',
      'story.tl5Place': '24 Oncology Centers',
      'story.tl5Title': 'ALPHA-BREAST Phase I/IIa and multi-center expansion',
      'story.tl5Body': 'Six oncology programs spanning approved ¹⁷⁷Lu/⁶⁸Ga supply, Phase I/IIa alpha-therapy (PB-225Ac-HER2), an ¹⁸F-FAPI pilot (IIT), and preclinical biologics.',
      'story.prEyebrow': 'Operating Charter',
      'story.prTitle': 'Three rules that have never changed.',
      'story.pr1Title': 'Physics sets the schedule',
      'story.pr1Body': 'Every batch starts from the patient’s infusion window and counts backward—never the other way around.',
      'story.pr2Title': 'Quality holds an independent veto',
      'story.pr2Body': 'Both the Qualified Person and Radiation Safety Director can halt release independently of commercial schedules.',
      'story.pr3Title': 'Clarity at the bedside',
      'story.pr3Body': 'Sealed Type-A containment, verified telemetry, and honest release records so clinicians never have to guess.',
      'story.nextTitle': 'See what that promise became',
      'story.nextSub': 'Explore the oncology pipeline and the facility built around the clock.',
      'story.nextBtnSecondary': 'Manufacturing'
    },
    ru: {
      title: 'Протва Биотех — Радиофармацевтика и биопрепараты, Обнинск',
      storyTitle: 'Наша история — Протва Биотех',
      investorsTitle: 'Письмо инвесторам — Протва Биотех',
      'nav.skip': 'Перейти к основному содержимому',
      'brand.name': 'Протва Биотех',
      'nav.innovation': 'Наука',
      'nav.pipeline': 'Портфель',
      'nav.org': 'Структура',
      'nav.facilities': 'Производство',
      'nav.publications': 'Публикации',
      'nav.story': 'Наша история',
      'nav.investors': 'Инвесторам',
      'nav.contact': 'Контакты',
      'pub.ctaInvestors': 'Письмо инвесторам',
      'pub.ctaContact': 'Связаться с нами →',
      'contact.eyebrow': 'Протва Биотех · Обнинск',
      'contact.title': 'Связаться с нами',
      'contact.name': 'Имя и фамилия',
      'contact.namePh': 'Д-р Анна Петрова',
      'contact.email': 'Корпоративный e-mail',
      'contact.emailPh': 'a.petrova@center.org',
      'contact.topic': 'Тема обращения',
      'contact.tClinical': 'Клинические исследования и онкоцентры',
      'contact.tSupply': 'Поставки изотопов и логистика',
      'contact.tInvestors': 'Отношения с инвесторами и дата-рум',
      'contact.tGeneral': 'Регуляторика, пресса и общие вопросы',
      'contact.message': 'Сообщение',
      'contact.msgPh': 'Опишите вашу клинику, протокол исследования или вопрос…',
      'contact.send': 'Отправить запрос →',
      'contact.errFields': 'Пожалуйста, укажите имя, корректный e-mail и сообщение.',
      'contact.sentDemo': 'Запрос сохранён локально для предпросмотра. Подключите почтовый сервис для отправки.',
      'inv.floatLabel': 'Письмо инвесторам',
      'inv.eyebrow': 'Письмо частным инвесторам · IV кв. 2026',
      'inv.title': 'Превращая физику полураспада в воспроизводимую клиническую мощность.',
      'inv.subtitle': 'Обзор для наших частных инвесторов: клинические вехи, производительность GMP-лаборатории, дисциплина капитала и модельные показатели 2026 года.',
      'inv.m1': 'Выручка 2026E (+69% г/г)',
      'inv.m2': 'Рентабельность EBITDA',
      'inv.m3': 'Резервы (~18 мес. работы)',
      'inv.m4': 'SLA холодовой цепи вовремя',
      'inv.from': 'От руководства',
      'inv.ceoRole': 'Генеральный директор',
      'inv.cfoRole': 'Финансовый директор',
      'inv.date': 'Обнинск · 30 дек 2026',
      'inv.salutation': 'Уважаемые частные инвесторы и партнёры,',
      'inv.p1': '2026 год стал для нашей небольшой команды в Обнинске переходом от проверки линий синтеза к еженедельному выпуску предсказуемых клинических серий. Дисциплина снизила себестоимость партии, расширила сеть до 24 клиник и сохранила главное правило устава: качество и радиационная безопасность имеют независимое право вето.',
      'inv.h1': 'Научные и клинические результаты',
      'inv.p2': 'Флагманский кандидат таргетной альфа-терапии PB-225Ac-HER2 завершил промежуточный этап дозиметрии и безопасности Фазы I/IIa в 6 центрах-партнёрах — подтвердив воспроизводимый запас по поглощённой дозе в корковом слое почек ниже порога 23 Гр (Gy). Параллельно кассетный процесс ¹⁷⁷Lu прошёл 64 последовательные серии валидации GMP с чистотой выше 95% при снижении дозы на персонал более чем на 60%. Вторичные программы находятся на реалистичных стадиях: расширенная доклиника (PB-401 mAb) и пилотное инициативное исследование (PB-18F-FAPI IIT).',
      'inv.h2': 'Снабжение в Обнинске и физика логистики',
      'inv.p3': 'Размещение в Обнинске обеспечивает прямые контракты на поставку сырья (¹⁷⁷Lu без носителя и ²²⁵Ac) через структуры «Росатома» (экосистема АО «Изотоп», ФЭИ им. Лейпунского и НИФХИ им. Карпова), позволяя нам концентрировать капитал на закрытом синтезе, выпуске QP и логистике. Выделенные маршруты М3 обслуживают трейсеры ¹⁸F (t½ 110 мин) менее чем за 3,6 часа до Москвы, тогда как ⁶⁸Ga (t½ 68 мин) поставляется через генераторы или в радиусе < 90 минут (Калуга и юг Москвы). Долгоживущие ¹⁷⁷Lu (6,7 дн.) и ²²⁵Ac (9,9 дн.) отправляются по стране авиагрузом.',
      'inv.h3': 'Финансовое положение и прогноз на 2027 год',
      'inv.p4': 'Совокупная выручка за 2026 год составила 1 040,0 млн ₽ (+69,1% г/г): терапевтические дозы PB-177Lu-PSMA (600,0 млн ₽ за 1 250 флаконов по 480 тыс. ₽), диагностические дозы и киты PB-68Ga-DOTATATE (204,0 млн ₽ за 3 400 доз по 60 тыс. ₽), контрактный синтез и аналитика QC (154,0 млн ₽) и региональные гранты R&D (82,0 млн ₽).',
      'inv.p5': 'Прямая себестоимость (сырьё изотопов от структур «Росатома», генераторы ⁶⁸Ge/⁶⁸Ga, одноразовые кассеты и фильтры PVDF) составила 328,0 млн ₽, дав валовую маржу 68,5% (712,0 млн ₽). Операционные расходы включали GMP-лабораторию, лицензии Росатома/Ростехнадзора, выпуск QP и логистику (224,0 млн ₽), чистые затраты на R&D, CRO, страхование и Фазу I/IIa (318,0 млн ₽), а также регуляторику и РБ (54,0 млн ₽). Операционная EBITDA — 116,0 млн ₽ (11,2%) против 10,0 млн ₽ в 2025 году.',
      'inv.p6': 'На конец декабря на счетах и краткосрочных депозитах находилось 715,0 млн ₽ при остатке лизинга оборудования (горячие камеры и ВЭЖХ-МС) в 118,0 млн ₽ — чистая денежная позиция 597,0 млн ₽. При плановом темпе клинических затрат 2027 года (~40 млн ₽/мес.) ликвидности хватает примерно на 18 месяцев без размытия долей.',
      'inv.rCogs': 'Прямая себестоимость (изотопы и кассеты)',
      'inv.rGross': 'Валовая прибыль',
      'inv.rGa': 'Адм. расходы, регуляторика и РБ',
      'inv.rDebt': 'Лизинг оборудования (камеры / ВЭЖХ)',
      'inv.rNet': 'Чистая денежная позиция',
      'inv.mixCol1': 'Структура выручки 2026E',
      'inv.mixCol2': 'Объём',
      'inv.mixCol3': 'Ср. цена',
      'inv.mixCol4': 'млн ₽',
      'inv.mix3': 'Контрактный синтез и аналитика QC',
      'inv.mix4': 'Региональные гранты R&D (Калуга)',
      'inv.finEyebrow': 'Финансовая сводка',
      'inv.finStrong': 'Дисциплинированный рост,',
      'inv.finMuted': ' финансирующий науку Фазы I/IIa из операционного потока.',
      'inv.colMetric': 'Показатель (млн ₽)',
      'inv.r1': 'Совокупная выручка',
      'inv.r2': 'R&D и клинические исследования',
      'inv.r3': 'GMP-операции и холодовая цепь',
      'inv.r4': 'Операционная EBITDA',
      'inv.r5': 'Рентабельность EBITDA',
      'inv.r6': 'Денежные средства',
      'inv.pr1Title': 'Завершить дозиметрию Фазы I/IIa',
      'inv.pr1Body': 'Завершить когорту почечной безопасности (Gy) ALPHA-BREAST в 6 аккредитованных центрах с калибровкой NEMA.',
      'inv.pr2Title': 'Расширить авиадоставку в регионы',
      'inv.pr2Body': 'Масштабировать отправку ¹⁷⁷Lu и ²²⁵Ac за пределы Москвы через карго-хабы Внуково и Шереметьево.',
      'inv.pr3Title': 'Продвинуть IIT и доклинику',
      'inv.pr3Body': 'Получить первые данные пилотного исследования ¹⁸F-FAPI и завершить токсикологию PB-401 mAb.',
      'inv.ctaTitle': 'Инвесторам и дата-рум',
      'inv.ctaSub': 'Запросить модельное финансовое приложение, сводку аудита QP или брифинг.',
      'inv.ctaBtn': 'Связаться с отделом инвесторов →',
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
      'pipe.flagBadge': 'PB-177Lu-PSMA · Одобрен',
      'pipe.flagDesc': 'Таргетная радиолигандная терапия мКРРПЖ. Радиохимическая чистота ≥ 95%, калибровка активности под слот инфузии в 24 центрах.',
      'pipe.halfLife': 'Полураспад',
      'pipe.flagHalf': '6,65 дн.',
      'pipe.purity': 'Чистота',
      'pipe.centers': 'Центры',
      'pipe.fAll': 'Все',
      'pipe.fApproved': 'Одобрены',
      'pipe.fPhase3': 'Фаза I/IIa',
      'pipe.fPhase2': 'Пилот IIT',
      'pipe.fPhase1': 'Доклиника',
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
      'org.stmtStrong': '96 специалистов вокруг',
      'org.stmtMuted': ' независимого выпуска QP и права вето радиационной безопасности.',
      'org.lead': 'Уполномоченное лицо по качеству (QP) и служба радиационной безопасности могут остановить выпуск серии независимо от графика. Нажмите на направление, чтобы раскрыть команды.',
      'org.footnote': '* Служба радиационной безопасности (4 чел.) финансируется в блоке корпоративной поддержки (6 чел.) с независимым правом вето перед генеральным директором. Всего: 96 чел.',
      'fac.eyebrow': 'Производство',
      'fac.stmtStrong': 'Четыре контура контроля,',
      'fac.stmtMuted': ' от поставки сырья Росатома до калиброванной инфузии в клинике.',
      'fac.s1': 'Синтез в закрытых горячих камерах',
      'fac.c1Desc': 'Восемь свинцовых камер для закрытого синтеза ¹⁷⁷Lu, ⁶⁸Ga, ¹⁸F и ²²⁵Ac из сырья структур Росатома / АО «Изотоп».',
      'fac.s3': 'Стерильные биопрепараты ISO класс 5',
      'fac.c2Desc': 'Два одноразовых клинических биореактора по 200 л, изоляторы класса A и лиофильная сушка.',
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
      'footer.address': '249035, Россия, Калужская обл., г. Обнинск, пр-кт Ленина, 139<br>55.1354° с.ш., 36.6086° в.д. · Кластер «Обнинск»',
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
      'story.plateCaption': 'Дж. Дж. Томсон · 4. Параболы неона · 1913',
      'story.scrollCue': 'Листайте',

      'story.a1Tag': '1913 · Кембридж',
      'story.a1Title': 'Две линии изменили смысл слова «материя».',
      'story.a1Body': 'Веками химики считали, что все атомы одного элемента одинаковы. Затем Дж. Дж. Томсон отклонил пучок неона магнитным полем на стеклянную пластину. Рядом проявились две тонкие параболы: Ne²⁰ и Ne²². Так родился изотоп — не как теория, а как фотография.',

      'story.a2Tag': '2018 · Москва',
      'story.a2Title': 'Спустя век одной дозе не хватило времени.',
      'story.a2Body': 'Протва Биотех началась не в переговорной, а в коридоре отделения ядерной медицины, где пациенту отменили инфузию в третий раз за месяц. Препарат ⁶⁸Ga синтезировали идеально ещё утром. Пробки, бумаги и расстояние просто позволили периоду полураспада истечь раньше, чем флакон доехал до палаты.',

      'story.a3Tag': '2019 · Обнинск',
      'story.a3Title': 'Мы уже умели расщеплять атом. Но не научились обгонять его часы.',
      'story.a3Body': 'Тем вечером радиохимик Елена Морозова и физик Алексей Воронов стояли под репродукцией пластины Томсона в старой лаборатории дозиметрии на проспекте Ленина. На обороте блокнота они записали одну фразу: циклотрон, изолятор и курьер должны стать единым прибором.',

      'story.a4Tag': '2019 · Устав',
      'story.a4Title': 'Одно условие до начала строительства.',
      'story.a4Body': 'Специалист по качеству GMP Михаил Лебедев согласился присоединиться лишь с условием независимого права вето. Любая серия с отклонением по чистоте, стерильности или времени останавливается — даже если это сорвёт отгрузку. Сорванная доза — трагедия; непроверенная доза недопустима.',

      'story.a5Tag': 'Имя в честь реки',
      'story.a5Title': 'Всегда в движении. Никогда не ждать.',
      'story.a5Body': 'Компанию назвали Протвой — в честь реки, текущей мимо Обнинска. Не ради красивой географии, а как напоминание о сути работы: превращать мимолётную физику в спокойное, надёжное утро для пациента, который не может ждать.',

      'story.closeHeading': 'Всё началось с двух белых дуг.',
      'story.closeMuted': ' Сегодня это четыре корпуса в Обнинске и двадцать четыре онкоцентра.',
      'story.essayTag': 'От отменённого утра до живой сети',
      'story.c1Tag': 'Глава 01 · Часы',
      'story.c1Title': 'Когда само лекарство состоит из времени.',
      'story.c1P1': 'В обычной фармации таблетка может ждать на полке два года. В ядерной медицине диагностический изотоп вроде галлия-68 теряет половину силы каждые шестьдесят восемь минут. Каждый красный светофор на трассе М3, каждая задержанная подпись и каждая перегрузка незаметно крадут часть будущего снимка.',
      'story.c1P2': 'В 2018 году та отменённая инфузия в Москве сделала очевидной одну вещь: синтезировать чистую молекулу в лаборатории — лишь половина дела. Настоящая инженерная задача — построить систему, где распад задаёт расписание с точностью до минуты введения.',
      'story.c1Cap': 'Аксиальный ПЭТ/КТ-снимок — где время напрямую определяет контраст и точность дозы.',
      'story.c2Tag': 'Глава 02 · Почему Обнинск',
      'story.c2Title': 'Город физиков, обращённый к онкологии.',
      'story.c2P1': 'Обнинск стоит на тихом изгибе реки Протвы, в полутора часах к юго-западу от ключевых онкоцентров Москвы. Семьдесят лет его институты готовили поколения ядерщиков, дозиметристов и радиохимиков, для которых радиация была не абстракцией, а точным ремеслом.',
      'story.c2P2': 'Разместить Протва Биотех здесь означало объединить четыре корпуса вокруг единого коридора: вычислительную разработку, циклотрон с горячими камерами, стерильный розлив ISO 5 и выделенные ворота отправки контейнеров типа A прямо на восточную трассу.',
      'story.c2Cap': 'Корпуса А–Д · Обнинск, проспект Ленина, 139, Калужская область.',
      'story.c3Tag': 'Глава 03 · За свинцовым стеклом',
      'story.c3Title': 'Автоматизация вернула и чистоту, и безопасность.',
      'story.c3P1': 'Ранняя радиохимия держалась на ручных стеклянных установках, опыте рук и неизбежной дозе на персонал. Одно неточное движение или сдвиг pH могли сорвать всю серию и сломать утреннее расписание клиники.',
      'story.c3P2': 'В корпусе Б четырнадцать свинцовых камер перестроили вокруг закрытых одноразовых стерильных кассет. Система чисто переключается между ¹⁷⁷Lu, ⁶⁸Ga и ¹⁸F без разгерметизации линии — удерживая чистоту выше 95% и снижая дозу на оператора более чем на 60% за 64 валидационных цикла.',
      'story.c3Cap': 'Корпус Б · Четырнадцать горячих камер, напрямую связанных с циклотроном 18/9 МэВ.',
      'story.c4Tag': 'Глава 04 · Устав',
      'story.c4Title': 'Право сказать «нет» записано в правилах.',
      'story.c4P1': 'Когда сроки горят, у любой лаборатории возникает соблазн срезать минуту проверки, ослабить порог или отправить партию раньше документов. Основатели Протва Биотех отказались оставлять это на усмотрение одной смелости.',
      'story.c4P2': 'По уставу компании уполномоченное лицо (QP) и директор по радиационной безопасности имеют одностороннее право вето, финансируемое вне коммерческих служб. При любом отклонении по эндотоксинам, pH или стерильности выпуск блокируется автоматически — никакой звонок не откроет его.',
      'story.c4Cap': 'Одноразовая закрытая кассета синтеза внутри экранированного изолятора.',
      'story.c5Tag': 'Глава 05 · Точность на краю клетки',
      'story.c5Title': 'Энергия, доставленная на глубину нескольких клеток.',
      'story.c5P1': 'Когда портфель вырос за пределы диагностики, та же дисциплина пришла в терапию: лиганды лютеция-177 при раке простаты, биспецифические антитела из биореакторов ISO 5 и альфа-терапия актинием-225 для рефрактерных HER2+ опухолей.',
      'story.c5P2': 'Альфа-частицы проходят менее ста микрометров в мягкой ткани — примерно три–пять клеток. В паре с таргетным нанотелом такой короткий пробег концентрирует энергию в ядре опухоли, щадя костный мозг и здоровые органы.',
      'story.c5Cap': 'Трек высоколинейной альфа-частицы — ионизирующая энергия, переданная напрямую в ядро клетки.',
      'story.c6Tag': 'Глава 06 · Каждое утро',
      'story.c6Title': 'Превращая физику полураспада в спокойное утро.',
      'story.c6P1': 'До рассвета трасса М3 ещё пуста, когда первые экранированные машины выходят из Обнинска. Пассивные NFC-регистраторы каждые 60 секунд пишут температуру внутри каждого барабана типа A. Когда фармацевт вскрывает номерную пломбу, активность флакона совпадает с расчётом с точностью до кресла инфузии.',
      'story.c6P2': 'Здесь работают 96 человек, чтобы пациент в палате никогда не думал о горячих камерах, константах распада и пробках. Как река Протва рядом с кампусом, обещание простое: двигаться вперёд, быть прозрачными, приходить вовремя.',
      'story.c6Cap': 'Река Протва, Калужская область — спокойное течение, давшее лаборатории её имя.',
      'story.ch2Eyebrow': 'Сегодня в Обнинске',
      'story.closeLead': 'Одна фраза из блокнота на проспекте Ленина выросла в единый радиофармацевтический комплекс, где облучение мишени, кассетный синтез, стерильные биопрепараты и логистика живут по общим часам.',
      'story.m1Val': '4 корпуса',
      'story.m1Lab': 'Единый инструмент',
      'story.m2Val': '< 4 ч',
      'story.m2Lab': 'От циклотрона до клиники',
      'story.m3Val': '96',
      'story.m3Lab': 'Человека в команде',
      'story.cap1': 'Корпуса А–Д · Обнинск, Калужская обл.',
      'story.cap2': 'Радиохимическая лаборатория и горячие камеры · Корпус Б',
      'story.viewerTag': 'На клеточном уровне',
      'story.viewerTitle': 'Каждый отсчёт заканчивается внутри одного очага.',
      'story.viewerDesc': 'Прежде чем партия покинет Обнинск, она рассчитана пройти сквозь мембраны, достичь ядра опухоли и отдать энергию на глубине нескольких клеток — щадя здоровые ткани.',
      'story.viewerNote': 'Короткоживущие изотопы не оставляют места для догадок: точная химия, защита и логистика гарантируют, что у мембраны клетки окажется именно рассчитанная активность.',
      'story.viewerInteract': 'Открыть в 3D',
      'story.viewerBackVideo': 'Вернуться к лёгкому видео',
      'story.tlEyebrow': 'Хронология · 2019–2026',
      'story.tlTitle': 'Семь лет, выстроенных вокруг периода полураспада.',
      'story.tl1Place': 'Обнинск · Устав',
      'story.tl1Title': 'Основание Протва Биотех на проспекте Ленина',
      'story.tl1Body': 'Елена Морозова, Алексей Воронов и Михаил Лебедев учреждают компанию с непреложным правилом в уставе: отдел качества (QP) и служба радиационной безопасности имеют право вето на любую серию.',
      'story.tl2Place': 'Калужский кластер',
      'story.tl2Title': 'Запуск восьми горячих камер и линии сырья Росатома',
      'story.tl2Body': 'Начинается квалификация закрытого кассетного синтеза с прямыми контрактами на поставку ¹⁷⁷Lu и ²²⁵Ac в Обнинске.',
      'story.tl3Place': 'Квалификация GMP',
      'story.tl3Title': 'Первые серии валидации GMP для ¹⁷⁷Lu и ⁶⁸Ga',
      'story.tl3Body': 'Автоматизированная очистка стабилизирует pH и радиохимическую чистоту выше 95%, снижая дозу на персонал более чем на 60% за 64 цикла.',
      'story.tl4Place': 'Трасса М3',
      'story.tl4Title': 'Выделенные маршруты типа A в Москву',
      'story.tl4Body': 'Калибровка от момента инфузии держит доставку ¹⁸F ниже 3,6 ч по М3, а ⁶⁸Ga поставляется в радиусе < 90 мин или через генераторы.',
      'story.tl5Place': '24 онкоцентра',
      'story.tl5Title': 'Фаза I/IIa ALPHA-BREAST и расширение сети',
      'story.tl5Body': 'Шесть программ онкологии: одобренные поставки ¹⁷⁷Lu/⁶⁸Ga, альфа-терапия Фазы I/IIa (PB-225Ac-HER2), пилот ¹⁸F-FAPI (IIT) и доклиника.',
      'story.prEyebrow': 'Принципы устава',
      'story.prTitle': 'Три правила, которые не менялись.',
      'story.pr1Title': 'График задаёт физика',
      'story.pr1Body': 'Каждая серия начинается от времени инфузии пациента и считается назад — никогда наоборот.',
      'story.pr2Title': 'Независимое право вето качества',
      'story.pr2Body': 'Уполномоченное лицо (QP) и директор по радиационной безопасности могут остановить выпуск независимо от коммерческого плана.',
      'story.pr3Title': 'Ясность у постели пациента',
      'story.pr3Body': 'Экранированная тара типа A, телеметрия и прозрачные протоколы выпуска, чтобы врачам не приходилось гадать.',
      'story.nextTitle': 'Во что превратилось это обещание',
      'story.nextSub': 'Изучите онкологический портфель и комплекс, построенный вокруг времени.',
      'story.nextBtnSecondary': 'Производство'
    }
  };

  /* -------------------------------------------------------------------
     2. DOMAIN DATASETS
     ------------------------------------------------------------------- */
  const STUDIES = {
    alpha: {
      img: 'assets/images/alpha-therapy-petct.jpg',
      code: { en: 'PB-225Ac-HER2 · PHASE I/IIa', ru: 'PB-225Ac-HER2 · ФАЗА I/IIa' },
      stat: { en: 't½ 9.92 d', ru: 't½ 9,92 дн.' },
      title: { en: 'Targeted Alpha-Therapy for Solid Tumors', ru: 'Таргетная альфа-терапия солидных опухолей' },
      desc: {
        en: 'High-LET ²²⁵Ac conjugated to an engineered HER2 nanobody concentrates energy inside tumor lesions over a <100 μm path length, sparing surrounding marrow and healthy tissue.',
        ru: 'Высоколинейный альфа-эмиттер ²²⁵Ac, конъюгированный с нанотелом HER2, доставляет энергию в очаг опухоли с пробегом <100 мкм, защищая здоровые ткани.'
      },
      specs: [
        { k: 'innov.specTarget', v: { en: 'HER2+ refractory', ru: 'HER2+ рефрактерные' } },
        { k: 'innov.specStage', v: { en: 'Phase I/IIa (6 sites)', ru: 'Фаза I/IIa (6 центров)' } },
        { k: 'innov.specMetric', v: { en: '≥ 94.0% purity', ru: 'Чистота ≥ 94,0%' } }
      ]
    },
    synthesis: {
      img: 'assets/images/closed-cassette-synthesis.webp',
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
      code: { en: 'PB-401 mAb · PRECLINICAL', ru: 'PB-401 mAb · ДОКЛИНИКА' },
      stat: { en: '≥ 99.1%', ru: '≥ 99,1%' },
      title: { en: 'Dual Checkpoint Bispecific Antibodies', ru: 'Биспецифические антитела двойной блокады' },
      desc: {
        en: 'Humanized PD-1/LAG-3 bispecific construct engineered to restore T-cell activity in non-small cell lung cancer while maintaining predictable Grade A sterile bioprocessing.',
        ru: 'Гуманизированное антитело PD-1/LAG-3 для восстановления Т-клеточного ответа при раке лёгкого с воспроизводимым стерильным биопроцессом.'
      },
      specs: [
        { k: 'innov.specTarget', v: { en: 'NSCLC (PD-1/LAG-3)', ru: 'НМРЛ (PD-1/LAG-3)' } },
        { k: 'innov.specStage', v: { en: 'Advanced Preclinical', ru: 'Расширенная доклиника' } },
        { k: 'innov.specMetric', v: { en: 't½ 18 d PK', ru: 't½ 18 дн. ФК' } }
      ]
    },
    kinetics: {
      img: 'assets/images/decay-curve.png',
      code: { en: 'HALF-LIFE LOGISTICS · TYPE-A', ru: 'ЛОГИСТИКА ПОЛУРАСПАДА · ТИП A' },
      stat: { en: '< 4 hrs', ru: '< 4 ч' },
      title: { en: 'Decay-Aware Shielded Delivery Protocol', ru: 'Экранированная доставка с учётом распада' },
      desc: {
        en: 'Every Type-A shipment is pre-calibrated backward from the hospital infusion window using each isotope\'s half-life curve, safeguarding accurate patient dosing.',
        ru: 'Каждая партия типа A калибруется от точного времени инфузии в клинике с учётом кривой полураспада изотопа для точного дозирования.'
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
      stageLabel: { en: 'Approved', ru: 'Одобрен' },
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
      stageLabel: { en: 'Approved', ru: 'Одобрен' },
      summary: {
        en: 'High-affinity somatostatin receptor PET tracer paired with rapid morning dispatch inside Moscow and Kaluga regions.',
        ru: 'Высокоаффинный ПЭТ-трейсер рецепторов соматостатина с утренней экспресс-доставкой по Калужской области и Москве.'
      }
    },
    {
      code: 'PB-225Ac-HER2', brand: 'ALPHA-BREAST', stage: 'phase3', centers: 6,
      halfLife: { en: '9.92 d', ru: '9,92 дн.' }, purity: '≥ 94.0%', isotope: '²²⁵Ac',
      indication: { en: 'HER2+ Refractory Solid Tumors', ru: 'HER2+ рефрактерные опухоли' },
      modality: { en: 'Targeted Alpha-Therapy (²²⁵Ac)', ru: 'Альфа-терапия (²²⁵Ac)' },
      stageLabel: { en: 'Phase I/IIa', ru: 'Фаза I/IIa' },
      summary: {
        en: 'Ultra-short-range high-LET alpha emitter conjugated to an engineered HER2 nanobody, sparing healthy surrounding marrow and organ tissue.',
        ru: 'Альфа-эмиттер с коротким пробегом излучения, конъюгированный с нанотелом HER2 для защиты здоровых тканей.'
      }
    },
    {
      code: 'PB-401 mAb', brand: 'KASKAD-PD1', stage: 'phase1', centers: 0,
      halfLife: { en: '18 d', ru: '18 дн.' }, purity: '≥ 99.1%', isotope: 'mAb',
      indication: { en: 'Non-Small Cell Lung Cancer', ru: 'НМРЛ (рак лёгкого)' },
      modality: { en: 'Bispecific PD-1/LAG-3 mAb', ru: 'Биспецифическое антитело' },
      stageLabel: { en: 'Advanced Preclinical', ru: 'Доклиника (IND)' },
      summary: {
        en: 'Humanized bispecific checkpoint inhibitor manufactured in 200 L single-use clinical bioreactors under ISO Class 5 sterility.',
        ru: 'Гуманизированный биспецифический ингибитор контрольных точек, производимый в одноразовых биореакторах 200 л (ISO 5).'
      }
    },
    {
      code: 'PB-18F-FAPI', brand: 'FIBROMAP', stage: 'phase2', centers: 4,
      halfLife: { en: '110 min', ru: '110 мин' }, purity: '≥ 97.2%', isotope: '¹⁸F',
      indication: { en: 'Pancreatic & Gastric Imaging', ru: 'Опухоли ПЖ и желудка' },
      modality: { en: 'CAF-Targeted PET Tracer (¹⁸F)', ru: 'ПЭТ-трейсер CAF (¹⁸F)' },
      stageLabel: { en: 'IIT Pilot', ru: 'Пилот IIT' },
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
      stageLabel: { en: 'Preclinical', ru: 'Доклиника' },
      summary: {
        en: 'Locally delivered lipid-nanoparticle mRNA construct designed to remodel the immunosuppressive glioblastoma microenvironment.',
        ru: 'Липидные наночастицы с мРНК для локального ремоделирования иммуносупрессивного микроокружения глиобластомы.'
      }
    }
  ];

  const ORG_ROWS = [
    {
      key: 'exec', fte: '6', veto: false,
      title: { en: 'Executive Office & Governance', ru: 'Аппарат генерального директора' },
      lead: { en: 'Chief Executive Officer · Board Oversight', ru: 'Генеральный директор · Совет директоров' },
      desc: {
        en: 'Sets long-term scientific strategy, oversees capital allocation, and protects the independent veto lines for quality and radiation safety.',
        ru: 'Определяет научную стратегию, распределение инвестиций и независимость контуров качества и радиационной безопасности.'
      },
      subs: [
        { name: { en: 'Strategy & Rosatom Alliances', ru: 'Стратегия и партнёрства' }, count: 3 },
        { name: { en: 'Governance & Audit', ru: 'Аудит и совет' }, count: 3 }
      ]
    },
    {
      key: 'rd', fte: '22', veto: false,
      title: { en: 'R&D & Translational Science', ru: 'R&D и трансляционная наука' },
      lead: { en: 'Chief Scientific Officer', ru: 'Директор по науке (CSO)' },
      desc: {
        en: 'Develops chelators, preclinical biologics, and radiotracer synthesis protocols aligned with Obninsk isotope supply.',
        ru: 'Разработка хелаторов, доклинических биопрепаратов и протоколов синтеза под обнинскую сырьевую базу.'
      },
      subs: [
        { name: { en: 'Radiochemistry', ru: 'Радиохимия' }, count: 9 },
        { name: { en: 'Biologics & Formulations', ru: 'Биопрепараты' }, count: 7 },
        { name: { en: 'Preclinical & Dosimetry', ru: 'Доклиника и дозиметрия' }, count: 6 }
      ]
    },
    {
      key: 'ops', fte: '28', veto: false,
      title: { en: 'Manufacturing & GMP Operations', ru: 'Производство и GMP-комплекс' },
      lead: { en: 'Chief Operating Officer', ru: 'Операционный директор (COO)' },
      desc: {
        en: 'Runs eight closed leaded hot-cells, two 200 L single-use clinical bioreactors, and ISO Class 5 sterile fill-finish.',
        ru: 'Работа восьми закрытых горячих камер, двух клинических биореакторов по 200 л и линии стерильного розлива ISO 5.'
      },
      subs: [
        { name: { en: 'Hot-Cells & Synthesis', ru: 'Горячие камеры' }, count: 10 },
        { name: { en: 'Sterile Fill-Finish', ru: 'Стерильный розлив' }, count: 11 },
        { name: { en: 'Engineering & HVAC', ru: 'Инженерия и чистые зоны' }, count: 7 }
      ]
    },
    {
      key: 'clin', fte: '12', veto: false,
      title: { en: 'Clinical Development & Pharmacovigilance', ru: 'Клинические исследования и ФН' },
      lead: { en: 'Chief Medical Officer', ru: 'Медицинский директор (CMO)' },
      desc: {
        en: 'Coordinates Phase I/IIa dosimetry trials across 6 partner clinics and investigator-initiated ¹⁸F-FAPI pilot studies.',
        ru: 'Координация дозиметрии Фазы I/IIa в 6 центрах и пилотных инициативных исследований ¹⁸F-FAPI.'
      },
      subs: [
        { name: { en: 'Clinical Operations', ru: 'Клинические операции' }, count: 6 },
        { name: { en: 'Medical & Dosimetry', ru: 'Медицина и дозиметрия' }, count: 4 },
        { name: { en: 'Pharmacovigilance', ru: 'Фармаконадзор' }, count: 2 }
      ]
    },
    {
      key: 'qa', fte: '14', veto: true,
      title: { en: 'Quality Assurance, QC & Regulatory', ru: 'Качество, QC и регистрация' },
      lead: { en: 'Qualified Person (QP)', ru: 'Уполномоченное лицо (QP)' },
      desc: {
        en: 'Independent final batch-release authority under EAEU GMP Decision No. 77 and Federal Law 61-FZ with unilateral hold power.',
        ru: 'Независимый выпуск серий по правилам GMP ЕАЭС № 77 и ФЗ № 61-ФЗ с правом односторонней блокировки.'
      },
      subs: [
        { name: { en: 'QA / QMS Systems', ru: 'Система качества (QA)' }, count: 5 },
        { name: { en: 'Analytical QC Lab', ru: 'Аналитика (QC)' }, count: 6 },
        { name: { en: 'EAEU / GRLS Reg', ru: 'Регистрация ЕАЭС / ГРЛС' }, count: 3 }
      ]
    },
    {
      key: 'comm', fte: '8', veto: false,
      title: { en: 'Hospital Access, Cold-Chain & Digital', ru: 'Доступ, холодовая цепь и IT' },
      lead: { en: 'VP Commercial & Logistics', ru: 'Директор по логистике и развитию' },
      desc: {
        en: 'Coordinates ¹⁸F (< 3.6 h M3), ⁶⁸Ga (< 90 min / generators), and ¹⁷⁷Lu/²²⁵Ac air-freight schedules for 24 partner clinics.',
        ru: 'Координация ¹⁸F (< 3,6 ч по М3), ⁶⁸Ga (< 90 мин / генераторы) и авиадоставки ¹⁷⁷Lu/²²⁵Ac в 24 клиники.'
      },
      subs: [
        { name: { en: 'Hospital Access', ru: 'Работа с онкоцентрами' }, count: 3 },
        { name: { en: 'Cold-Chain Dispatch', ru: 'Холодовая доставка' }, count: 3 },
        { name: { en: 'Digital Systems', ru: 'Цифровые системы' }, count: 2 }
      ]
    },
    {
      key: 'corp', fte: '6', veto: true,
      title: { en: 'Corporate Support & Radiation Safety (HSE)*', ru: 'Финансы, право и РБ*' },
      lead: { en: 'CFO & Independent HSE Director', ru: 'CFO и главный инженер по РБ' },
      desc: {
        en: 'Manages finance, legal, and ring-fenced funding for the independent Radiation Safety & HSE line (4 FTE) reporting directly to the CEO.',
        ru: 'Финансы, право и защищённый бюджет независимой службы радиационной безопасности (4 чел.) с прямым вето перед CEO.'
      },
      subs: [
        { name: { en: 'Finance & Legal', ru: 'Финансы и право' }, count: 2 },
        { name: { en: 'Radiation Safety & HSE*', ru: 'РБ и охрана труда*' }, count: 4 }
      ]
    }
  ];

  const PUBLICATIONS = [
    {
      date: 'DEC 2026',
      tag: { en: 'Clinical Readout', ru: 'Клинические данные' },
      title: { en: 'ALPHA-BREAST Phase I/IIa completes interim renal dosimetry review', ru: 'Фаза I/IIa ALPHA-BREAST завершила промежуточную почечную дозиметрию' },
      body: {
        en: 'Dosimetry across 6 partner oncology centers confirms reproducible kidney-sparing margins below 23 Gy for PB-225Ac-HER2.',
        ru: 'Дозиметрия в 6 онкоцентрах подтвердила воспроизводимый запас по почкам ниже порога 23 Гр (Gy) для PB-225Ac-HER2.'
      }
    },
    {
      date: 'OCT 2026',
      tag: { en: 'Radiochemistry', ru: 'Радиохимия' },
      title: { en: 'Closed-cassette ¹⁷⁷Lu purification exceeding 95% radiochemical purity', ru: 'Закрытый кассетный синтез ¹⁷⁷Lu с чистотой выше 95%' },
      body: {
        en: 'Comparative run log across 64 consecutive synthesis cycles showing automated stabilization of pH and >60% lower operator dose.',
        ru: 'Анализ 64 последовательных циклов синтеза: автоматическая стабилизация pH и снижение дозы персонала более чем на 60%.'
      }
    },
    {
      date: 'AUG 2026',
      tag: { en: 'Logistics', ru: 'Логистика' },
      title: { en: 'Obninsk–Moscow express lanes expand across 24 partner clinics', ru: 'Экспресс-маршруты Обнинск–Москва расширены до 24 клиник' },
      body: {
        en: 'Dedicated Type-A lanes keep ¹⁸F transit below 3.6 hours on M3, while ⁶⁸Ga serves clinics within 90 minutes or via generators.',
        ru: 'Выделенные маршруты типа A держат доставку ¹⁸F ниже 3,6 ч по М3, а ⁶⁸Ga поставляется в радиусе 90 мин или через генераторы.'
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
    const page = document.body.dataset.page;
    document.title = page === 'story' ? t('storyTitle') : page === 'investors' ? t('investorsTitle') : t('title');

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

    // Contact modal triggers + honest client-side form handling
    const contactModal = $('#contact-modal');
    const contactForm = $('#contact-form');
    const contactStatus = $('#contact-status');
    const contactTopic = $('#contact-topic');

    $$('[data-open-contact]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!contactModal) return;
        const topic = btn.dataset.openContact || 'general';
        if (contactTopic) contactTopic.value = topic;
        if (contactStatus) { contactStatus.textContent = ''; contactStatus.classList.remove('is-error'); }
        contactModal.showModal();
      });
    });

    if (contactForm) {
      contactForm.addEventListener('submit', e => {
        e.preventDefault();
        const data = new FormData(contactForm);
        const name = String(data.get('name') || '').trim();
        const email = String(data.get('email') || '').trim();
        const message = String(data.get('message') || '').trim();
        if (!name || !email.includes('@') || !message) {
          if (contactStatus) {
            contactStatus.textContent = t('contact.errFields');
            contactStatus.classList.add('is-error');
          }
          return;
        }
        if (contactStatus) {
          contactStatus.textContent = t('contact.sentDemo');
          contactStatus.classList.remove('is-error');
        }
        contactForm.reset();
        showToast(t('contact.sentDemo'));
      });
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

    // Lightweight looping video by default; lazy-load WebGL2 3D sphere only when requested
    const sphereFrameWrap = $('#sphere-viewer-frame');
    const sphereToggle = $('#sphere-3d-toggle');
    const sphereVideo = $('#sphere-video');
    let sphereIframe = null;
    let sphereObs = null;

    if (sphereFrameWrap && sphereToggle && sphereVideo) {
      sphereToggle.addEventListener('click', () => {
        const labelSpan = sphereToggle.querySelector('span');
        if (sphereToggle.dataset.mode === 'video') {
          sphereVideo.pause();
          sphereVideo.hidden = true;
          sphereIframe = document.createElement('iframe');
          sphereIframe.id = 'sphere-iframe';
          sphereIframe.src = 'assets/embeds/esfera-3d.html?v=orange2';
          sphereIframe.title = 'Interactive 3D volumetric sphere';
          sphereIframe.setAttribute('allowtransparency', 'true');
          sphereFrameWrap.insertBefore(sphereIframe, sphereToggle);

          if ('IntersectionObserver' in window) {
            sphereObs = new IntersectionObserver(entries => {
              entries.forEach(entry => {
                try {
                  sphereIframe?.contentWindow?.postMessage({ type: entry.isIntersecting ? 'resume' : 'pause' }, '*');
                } catch {}
              });
            }, { threshold: 0.05 });
            sphereObs.observe(sphereIframe);
          }

          sphereToggle.dataset.mode = '3d';
          if (labelSpan) {
            labelSpan.dataset.i18n = 'story.viewerBackVideo';
            labelSpan.textContent = t('story.viewerBackVideo');
          }
        } else {
          if (sphereObs) { sphereObs.disconnect(); sphereObs = null; }
          if (sphereIframe) { sphereIframe.remove(); sphereIframe = null; }
          sphereVideo.hidden = false;
          sphereVideo.play().catch(() => {});
          sphereToggle.dataset.mode = 'video';
          if (labelSpan) {
            labelSpan.dataset.i18n = 'story.viewerInteract';
            labelSpan.textContent = t('story.viewerInteract');
          }
        }
      });
    }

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
      heroVideo.muted = true;
      heroVideo.defaultMuted = true;
      heroVideo.playsInline = true;
      heroVideo.loop = true;

      const revealVideo = () => heroVideo.classList.add('is-ready');
      const tryPlay = () => {
        const p = heroVideo.play();
        if (p && typeof p.then === 'function') {
          p.then(revealVideo).catch(() => {
            const resume = () => {
              heroVideo.muted = true;
              heroVideo.play().then(revealVideo).catch(() => {});
            };
            ['pointerdown', 'touchstart', 'keydown', 'scroll'].forEach(ev => {
              window.addEventListener(ev, resume, { once: true, passive: true });
            });
          });
        }
      };

      if (heroVideo.readyState >= 1) revealVideo();
      ['loadedmetadata', 'loadeddata', 'canplay', 'playing'].forEach(ev => {
        heroVideo.addEventListener(ev, revealVideo, { once: true });
      });
      heroVideo.addEventListener('canplay', tryPlay, { once: true });
      tryPlay();
    }
    renderAll();
    bindEvents();
  });
})();
