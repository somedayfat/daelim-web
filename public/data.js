// Official PT Daelim Indonesia Dataset — Verified against 2026 Company Profile PDFs
export const COMPANY = {
  name: 'PT Daelim Indonesia',
  domain: 'daelim.co.id',
  affiliateDomain: 'https://daelim.id',
  affiliateName: 'PT Daelim Dobidos Indonesia',
  address: 'Jl. Jababeka Raya No.6, RW.8 (Kawasan Industri Jababeka Blok E No. 6-7-8), Wangunharja, Kec. Cikarang Utara, Kabupaten Bekasi, Jawa Barat 17530',
  phone: '+62 851-2151-5217',
  whatsapp: '6285121515217',
  whatsappDisplay: '+62 851-2151-5217',
  whatsappUrl: 'https://wa.me/6285121515217',
  email: 'marketing@daelim.co.id',
  linkedinUrl: 'https://www.linkedin.com/company/pt-daelim-indonesia',
  instagramUrl: 'https://www.instagram.com/daelimlivingstore',
  affiliatePhone: '+62 811-2223-3001',
  affiliateEmail: 'cs@daelim.id',
  bsdAddress: 'Capital Cove Business Loft Unit 29 & 30, Jl. Boulevard BSD Timur, Tangerang Selatan 15310',
  jakartaShowroom: 'Harvia Place Lt. 1 & 2, Jl. Panglima Polim Raya No. 86, Jakarta Selatan 12160',
  sniBrand: 'bella cuisine',
};

export const HISTORY_TIMELINE = [
  { year: '1970', title: 'Daelim Group Founded', desc: 'Daelim Trading Co., Ltd. established in South Korea.' },
  { year: '1991', title: 'PT Daelim Indonesia', desc: 'Flatware manufacturing plant established in Jababeka, Cikarang.' },
  { year: '2007', title: 'Full Flatware Relocation', desc: 'Complete global flatware production relocated to Indonesia.' },
  { year: '2017', title: 'Sales Office Established', desc: 'PT Daelim Dobidos Indonesia commercial office and showroom opened.' },
  { year: '2025', title: 'BSD Head Office', desc: 'PT Daelim Dobidos Indonesia opened its new head office in BSD.' },
];

export const OPERATING_MACHINES = [
  { no: 1, process: 'Blanking', auto: 2, manual: 11, total: 13, speed: '37–39 cycles/min (1.5–3.0mm)', remark: '8 Manual Stamped, 3 Manual Hot Forged, 2 Automated (6,000 pcs in 2h 40m)' },
  { no: 2, process: 'Drop Hammer', auto: 0, manual: 5, total: 5, speed: 'Flexible by order', remark: '1 line S/F, 4 lines Knives (Hot Forged); scalable to order demand' },
  { no: 3, process: 'Rolling / Trimming', auto: 0, manual: 5, total: 5, speed: 'Horizontal Rolling', remark: 'Hot Forged items pass rolling and trimming prior to secondary rolling' },
  { no: 4, process: 'Rolling', auto: 10, manual: 14, total: 24, speed: 'High-precision gauge', remark: 'Automated and manual thickness grading across flatware blanks' },
  { no: 5, process: 'Surface Buffing', auto: 8, manual: 0, total: 8, speed: 'NO 1: 56s / NO 2B: 24.5s (16 pcs)', remark: 'Rotary 3, Robot 5 — 6,000 pcs in 3h 24m (NO 2B) to 7h 47m (NO 1)' },
  { no: 6, process: 'Annealing', auto: 0, manual: 6, total: 6, speed: 'Thermal treatment', remark: 'Controlled annealing for metallurgical durability and corrosion resistance' },
  { no: 7, process: 'Coining & Forming', auto: 5, manual: 4, total: 9, speed: 'S/F 24 cyc/m · Knife 20 pcs/m', remark: 'Robot 4, One Forming 1 — 7,800 S/F or 6,200 Knives per 6-hr shift' },
  { no: 8, process: 'Marking', auto: 1, manual: 5, total: 6, speed: 'OEM Logo Stamping', remark: 'Back-stamp branding and stainless grade marking (18/10, 18/0)' },
  { no: 9, process: 'T/P Shaping & Prong Cutting', auto: 4, manual: 15, total: 19, speed: 'Press Machine', remark: 'Robot 4 — Top part shaping and fork prong cutting for custom molds' },
  { no: 10, process: 'T/P Forming', auto: 4, manual: 5, total: 9, speed: 'Robotic Press', remark: 'Robot 4 — Ergonomic spoon bowl and handle contour forming' },
  { no: 11, process: 'Prong Grinding', auto: 5, manual: 0, total: 5, speed: '6.33 sec / pcs', remark: 'Full Automatic — 3,412 pcs per 6-hour shift' },
  { no: 12, process: 'Surface Handle & Bowl Grinding', auto: 6, manual: 0, total: 6, speed: '~1s/pcs (Blade ~20s/pcs)', remark: 'Rotary 3, Robot 3 — Includes Double Side Blade Grinding capability' },
  { no: 13, process: 'Ready Polishing Line', auto: 2, manual: 0, total: 2, speed: '1st: 3m 12s · 2nd+: 22s', remark: 'Robot 2 — Automated bowl and handle pre-polishing' },
  { no: 14, process: 'Final Polishing Line', auto: 4, manual: 2, total: 6, speed: '~2.68 sec / pcs', remark: 'Rotary 2, Robot 2 — Mirror-grade final luster inspection' },
];

export const SECTOR_TABS = [
  {
    id: 'oem',
    label: 'Global OEM & Private Label',
    title: 'Turnkey flatware manufacturing from Cikarang.',
    desc: 'Producing for European, American, and Asian tableware houses including Villeroy & Boch, Fortessa, Amefa, Picard & Wielpütz, Steelite, Oneida, and Crate&Barrel. Full in-house control from 1.5–3.0 mm coil blanking through OEM back-stamping and final polishing.',
    bullets: [
      '4,028,000 S/F and 972,000 Knives monthly capacity with ~79% headroom available',
      'Automated Blanking (37–39 cycles/min) and 8 Robotic Surface Buffing units',
      'Custom tooling for proprietary patterns and private-label back-stamping',
    ],
    ctaLabel: 'Contact Sales',
    ctaAction: 'modal:rfq',
    image: '/assets/images/plant-robotic-grinding.jpg',
  },
  {
    id: 'hospitality',
    label: '5-Star Hospitality & Hotels',
    title: 'bella cuisine cutlery built for daily hotel service.',
    desc: 'Supplied to Grand Hyatt, St. Regis Jakarta, Raffles, Marriott, Banyan Tree, Royal Tulip, and Crowne Plaza. Built in food-grade SUS 304 (18/10) with Mirror or Brushed finishes and vacuum PVD Gold, Rose Gold, Black, and Champagne lines.',
    bullets: [
      '35 bella cuisine patterns ready across 5-Star, 4-Star, and 3-Star tiers',
      'Dedicated PVD capacity of 308,000–330,000 pcs/month for hotel rollouts',
      'Hot-forged and double-side ground SUS 420 knives for fine dining balance',
    ],
    ctaLabel: 'View bella cuisine Catalog',
    ctaAction: 'link:/products',
    image: '/assets/images/hero-pvd-gold.jpg',
  },
  {
    id: 'retail',
    label: 'National Retail & bella cuisine',
    title: 'SNI-certified flatware at national retail scale.',
    desc: 'Supplying major Indonesian retail and F&B networks including Informa, MR.D.I.Y., AZKO, Vivere Group, Solaria, and CJ Foodville. Backed by SNI 8753:2020 (PRO-6226040028) under our registered bella cuisine brand.',
    bullets: [
      'SNI 8753:2020 certified (April 2026 – April 2031) via PT IAPMO / KAN',
      'Covers Spoons, Forks, Knives, Ladles, and Tongs across SUS 304, 430, and 420',
      'Two-tone Powder Coating and PVD options for retail product differentiation',
    ],
    ctaLabel: 'Inspect SNI 8753 Scope',
    ctaAction: 'modal:certifications',
    image: '/assets/images/daelim-showroom-real.jpg',
  },
];

export const SURFACE_FINISHES = [
  { id: 'mirror', name: 'Mirror', spec: 'High-gloss polish', desc: 'Reflective full-luster finish engineered for formal dining, 5-star banquet service, and classic tableware sets.' },
  { id: 'brushed', name: 'Brushed', spec: 'Directional satin matte', desc: 'Fine linear grain texture with a contemporary matte sheen that reduces visible fingerprints during service.' },
  { id: 'antique', name: 'Antique', spec: 'Refined muted finish', desc: 'Smooth, toned surface treatment designed for understated, minimalist dining concepts.' },
  { id: 'sandblasted', name: 'Sand Blasted', spec: 'Uniform micro-matte', desc: 'Evenly blasted matte texture delivering tactile warmth and subdued glare under restaurant lighting.' },
];

export const PVD_COLORS = [
  { id: 'gold', name: 'PVD Gold', spec: 'Titanium Nitride · Warm Gold', desc: 'Vacuum-deposited gold finish engineered for high-traffic hotel banquets and fine dining.' },
  { id: 'rosegold', name: 'PVD Rose Gold', spec: 'Copper-Gold Alloy Tone', desc: 'Warm rose-metallic hue bonded at the molecular level for lasting color uniformity.' },
  { id: 'black', name: 'PVD Black', spec: 'Deep Charcoal / Obsidian', desc: 'Contemporary dark metallic coating offering elevated scratch resistance for modern dining.' },
  { id: 'champagne', name: 'PVD Champagne', spec: 'Soft Brushed Champagne', desc: 'Restrained pale-gold tone balancing subtle warmth with everyday commercial durability.' },
];

export const SNI_PRODUCTS = [
  { no: 1, brand: 'bella cuisine', material: 'Bj TK D 430 (SUS 430)', product: 'Sendok (Spoon)' },
  { no: 2, brand: 'bella cuisine', material: 'Bj TK D 430 (SUS 430)', product: 'Garpu (Fork)' },
  { no: 3, brand: 'bella cuisine', material: 'Bj TK D 430 (SUS 430)', product: 'Centong / Irus (Ladle)' },
  { no: 4, brand: 'bella cuisine', material: 'Bj TK D 420 (SUS 420)', product: 'Pisau (Knife)' },
  { no: 5, brand: 'bella cuisine', material: 'Bj TK D 304 (SUS 304)', product: 'Sendok (Spoon)' },
  { no: 6, brand: 'bella cuisine', material: 'Bj TK D 304 (SUS 304)', product: 'Garpu (Fork)' },
  { no: 7, brand: 'bella cuisine', material: 'Bj TK D 304 (SUS 304)', product: 'Centong / Irus (Ladle)' },
  { no: 8, brand: 'bella cuisine', material: 'Bj TK D 304 (SUS 304)', product: 'Penjepit (Tongs)' },
];

export const CAREER_DIVISIONS = [
  {
    id: 'production',
    enTitle: 'Production & Automation Engineering',
    idTitle: 'Produksi & Rekayasa Otomasi',
    enDesc: 'Operating and maintaining 14 manufacturing processes across 51 automated/robotic units and 72 manual lines in Cikarang.',
    idDesc: 'Mengoperasikan dan memelihara 14 proses manufaktur pada 51 unit otomatis/robotik dan 72 lini manual di Cikarang.',
  },
  {
    id: 'qa',
    enTitle: 'Quality Assurance & Certification',
    idTitle: 'Quality Assurance & Sertifikasi',
    enDesc: 'Metallurgical inspection, ISO 9001:2015 quality management, and SNI 8753:2020 compliance for SUS 304, 430, and 420 flatware.',
    idDesc: 'Inspeksi metalurgi, sistem manajemen mutu ISO 9001:2015, dan kepatuhan SNI 8753:2020 untuk flatware SUS 304, 430, dan 420.',
  },
  {
    id: 'surface',
    enTitle: 'Surface Finishing & PVD Coating',
    idTitle: 'Finishing Permukaan & PVD Coating',
    enDesc: 'Mirror, Brushed, Antique, and Sand Blasted polishing lines, 308K–330K pcs/month PVD chambers, and powder coating.',
    idDesc: 'Lini poles Mirror, Brushed, Antique, Sand Blasted, chamber PVD berkapasitas 308K–330K pcs/bulan, serta powder coating.',
  },
  {
    id: 'commercial',
    enTitle: 'Sales, Supply Chain & Administration',
    idTitle: 'Sales, Rantai Pasok & Administrasi',
    enDesc: 'Serving international OEM tableware houses, hospitality groups, and national retail partners across USA, Europe, and Asia.',
    idDesc: 'Melayani mitra OEM internasional, grup perhotelan, dan jaringan retail nasional di USA, Eropa, dan Asia.',
  },
];
