import {
  COMPANY,
  HISTORY_TIMELINE,
  SECTOR_TABS,
  SURFACE_FINISHES,
  PVD_COLORS,
} from './data.js?v=202736';

import {
  PARTNER_LOGOS,
} from './catalog-data.js?v=202736';

import { initFlatwareStudio } from './flatware-studio.js?v=202736';
import { initGlobalGlobe } from './global-globe.js?v=202736';

const I18N = {
  en: {
    navCatalog: 'Catalog',
    navManufacturing: 'Manufacturing',
    navInsights: 'Insights',
    navCareers: 'Careers',
    navLocations: 'Contact',
    navContact: 'Contact Sales',
    heroKicker: 'Cikarang Plant · ISO 9001:2015 & SNI 8753:2020 · 60M pcs/yr',
    heroH1: 'Flatware, perfected.',
    heroLead: 'Automated stainless steel flatware manufacturing from Cikarang — 60 million pieces of annual capacity for global brands and 5-star hotels.',
    heroBtn1: 'View Flatware Catalog →',
    heroBtn3: 'Contact Sales',
    marqueeCaption: 'Trusted by 57 Global & Indonesian Hospitality, Retail, and OEM Partners',
    bellaBrandNote: 'Official Flatware Brand · SNI 8753:2020',
    catalogHeading: 'Flatware Collections',
    catalogSub: '35 stainless steel cutlery patterns under our proprietary bella cuisine brand — manufactured at our Cikarang plant across 5-Star, 4-Star, and 3-Star hospitality tiers.',
    viewCatalogBtn: 'View All 35 Models',
    tier5Count: '19 models',
    tier5Title: '5-Star Fine Dining',
    tier5Desc: 'Heavy-gauge SUS 304 (18/10) patterns including Batavia, Bolton, Cassiopeia, Claire, and Karina for luxury hotels and resorts.',
    tier4Count: '10 models',
    tier4Title: '4-Star Hospitality',
    tier4Desc: 'Balanced ergonomics and mirror luster across Beatrix, Camille, Celeste, Eira, Sienna, and Zoya for daily upscale service.',
    tier3Count: '6 models',
    tier3Title: '3-Star Commercial',
    tier3Desc: 'Durable food-grade stainless patterns including Armesh, Bradford, Ivy, Jaime, Jambi, and Umbridge for multi-outlet dining.',
    tierLink: 'Browse 5-Star catalog →',
    tierLink4: 'Browse 4-Star catalog →',
    tierLink3: 'Browse 3-Star catalog →',
    finishesHeading: 'Surface finishing, PVD coating & powder coating',
    finishesSub: 'Four mechanical polishing standards paired with vacuum Physical Vapor Deposition (PVD) chambers producing 308,000–330,000 pieces per month and scratch-resistant powder coating.',
    labEyebrow: 'Daelim Surface & PVD Engineering',
    labLead: 'Precision robotic buffing and vacuum PVD chambers engineered for mirror luster, molecular color uniformity, and commercial dishwashing durability across every production batch.',
    labBtn: 'Explore Flatware Catalog',
    labRow1Title: '4 Mechanical Polishing Standards',
    labRow1Desc: 'Mirror, Brushed, Antique, and Sand Blasted finishes calibrated across 8 robotic buffing & 6 final polishing lines.',
    labRow2Title: 'Vacuum PVD Coating · 308K–330K pcs/mo',
    labRow2Desc: 'Titanium-bonded PVD Gold, Rose Gold, Black, and Champagne finishes built for 5-star hotels and banquet service.',
    labRow3Title: 'Powder Coating + PVD Combination',
    labRow3Desc: 'Scratch-resistant handle powder coating paired with vacuum PVD to create distinctive two-tone hospitality collections.',
    pvdEyebrow: 'In-House Vacuum Titanium Chamber · Cikarang',
    pvdTitle: 'PVD Color Collection',
    pvdCapMeta: '308,000 – 330,000 pcs / month',
    pvdDesc: 'Vacuum-deposited titanium finishes engineered for color consistency, scratch resistance, and daily commercial dishwashing across every production batch.',
    pvdFig1: 'Hammered PVD Gold 5-piece hospitality set',
    pvdFig2: 'Vacuum PVD chamber hanging jigs at Cikarang plant',
    powderTag: 'Two-Tone Architecture',
    powderTitle: 'Powder Coating + PVD Combination',
    powderDesc: 'Handle powder coating adds durable wear protection and tactile contrast. Paired with vacuum PVD coating, it enables two-tone hospitality and retail collections built for long-term service.',
    powderLink: 'Explore 35 catalog patterns →',
    sectorsHeading: 'Manufacturing depth tailored to your sector',
    sectorsSub: 'From high-volume private-label containers to 5-star hotel rollouts and SNI-certified retail programs under bella cuisine.',
    globeEyebrow: 'Global Manufacturing Network',
    globeTitle: 'Four hubs, one manufacturing standard.',
    globeSub: 'Headquartered in South Korea with our 60M-piece Cikarang flatware plant, China production lines, and New York commercial office.',
    hubIdName: 'Indonesia',
    hubIdDesc: 'Cikarang Flatware Plant · BSD Head Office · Jakarta Showroom',
    hubKrName: 'South Korea',
    hubKrDesc: 'Seoul Headquarters · Korea Faucet & Bidet Plants',
    hubUsName: 'USA',
    hubUsDesc: 'DLTECH New York',
    hubCnName: 'China',
    hubCnDesc: 'Guangdong Faucet & Sanitaryware Plants',
    storyTitle: 'Every table shapes the next.',
    storyBody: 'Established in Indonesia in 1991 with full flatware production relocated to Cikarang in 2007, PT Daelim Indonesia combines Korean engineering discipline with automated Indonesian manufacturing scale.',
    capHeading: '60 million pieces annual capacity, ready to scale',
    capRow1Title: 'Spoon & Fork (S/F) Stamped and Automated Production — 4,028,000 pcs/month capacity',
    capRow1Val: '48,336,000 pcs / yr',
    capRow2Title: 'Knife Stamped and Hot Forged Production — 972,000 pcs/month capacity',
    capRow2Val: '11,664,000 pcs / yr',
    capRow3Title: 'Automated Blanking (37–39 cycles/min), Robotic Buffing (8 units), Coining (24 cycles/min) & Final Polishing',
    capRow3Val: '51 Auto / 72 Manual',
    capRow4Title: 'PVD Coating in Gold, Rose Gold, Black & Champagne plus Two-Tone Powder Coating',
    capRow4Val: '308K – 330K / mo',
    certHeading: 'Quality assurance & certified compliance',
    isoTitle: 'ISO 9001:2015 — Quality Management System',
    isoLbl1: 'Accreditation:',
    isoVal1: 'SIS Certifications (IAS & IAF · Code 17)',
    isoLbl2: 'Scope:',
    isoVal2: 'Manufacture of Cutlery Products — Knives, Spoons, and Forks from Stainless Steel',
    isoLbl3: 'Validity:',
    isoVal3: '05 June 2024 – 04 June 2027',
    sniTitle: 'SNI 8753:2020 — Certificate of Conformity',
    sniLbl1: 'Certification Body:',
    sniVal1: 'PT IAPMO Group Indonesia (KAN LSPr-054-IDN)',
    sniLbl2: 'Registered Brand:',
    sniVal2: 'bella cuisine · 8 certified items across SUS 304, SUS 430 & SUS 420',
    sniLbl3: 'Validity:',
    sniVal3: '02 April 2026 – 01 April 2031',
    partnersHeading: 'Global and Indonesian partners we’ve worked with',
    partnerGlobalBtn: 'Global Partners (26)',
    partnerIdBtn: 'Top-Tier Indonesia (31)',
    heritageHeading: 'Manufacturing heritage since 1970',
    prismTitle: 'Move forward with confidence.',
    prismSub: 'Partner directly with our Cikarang plant for 5-Star hospitality rollouts, private-label OEM manufacturing, and SNI 8753:2020 certified retail flatware.',
    prismBtn: 'Contact us',
    prismWa: 'WhatsApp Sales',
    insightsHeading: 'Manufacturing Insights & Buyer Guides',
    insightsSub: 'Technical references from our Cikarang plant covering stainless steel grades (SUS 304, 430, 420), SNI 8753:2020 compliance, PVD coating, and factory-direct flatware procurement.',
    insightsAllBtn: 'View All Insights',
    read5Min: '5 min read',
    read4Min: '4 min read',
    ins1Meta: 'Manufacturing & OEM',
    ins1Title: 'Direct Cikarang Flatware Factory Procurement',
    ins1Desc: '60M pcs/year capacity, 123 operating machines, and ISO 9001:2015 & SNI 8753:2020 standards for OEM, hotel, and retail buyers.',
    ins2Meta: 'Metallurgy & SNI 8753:2020',
    ins2Title: 'Stainless Steel 304 vs 430 vs 420 Guide',
    ins2Desc: 'Technical breakdown of 18/10 vs 18/0 composition, magnetic test facts, commercial dishwasher resistance, and SNI 8753:2020 scope.',
    ins3Meta: 'Hospitality & PVD Coating',
    ins3Title: '5-Star Hotel Flatware & PVD Coating',
    ins3Desc: 'Comparing 5-Star, 4-Star, and 3-Star bella cuisine collections alongside 330K pcs/month PVD Gold, Rose Gold, Black, and Champagne lines.',
    facEyebrow: 'Direct Factory & Showroom Access',
    facHeading: 'Direct from our Cikarang plant to your table',
    facSub: 'Speak directly with our sales and production teams for private-label manufacturing, hospitality rollouts, custom molds, or factory visits.',
    facCta1: 'Contact Sales',
    facCapMain: 'Jababeka Industrial Estate Block E · Cikarang Flatware Plant',
    off1Badge: 'Primary Plant & B2B Sales',
    off1Title: 'Manufacturing Plant & Sales',
    off2Badge: 'Corporate HQ',
    off2Title: 'BSD Headquarter & Commercial Office',
    off3Badge: 'Display Gallery',
    off3Title: 'Jakarta Showroom',
    offMapLink: 'Maps ↗',
    ftTagline: 'Precision flatware manufacturing for the world’s finest tables.',
    ftColCatalog: 'Catalog',
    ftAllModels: 'All 35 Flatware Models',
    ftTier5: '5-Star Fine Dining',
    ftTier4: '4-Star Hospitality',
    ftTier3: '3-Star Commercial',
    ftFinishes: 'Finishes & PVD Coating',
    ftColCompany: 'Company & Resources',
    ftCap: 'Manufacturing Capabilities',
    ftCert: 'Quality & Certifications',
    ftInsights: 'Insights & Buyer Guides',
    ftCareers: 'Careers & Talent Pool',
    ftColSales: 'Direct Sales',
    ftQuoteBtn: 'Request OEM / Hotel Quote',
  },
  id: {
    navCatalog: 'Katalog',
    navManufacturing: 'Manufaktur',
    navInsights: 'Insights',
    navCareers: 'Karier',
    navLocations: 'Kontak',
    navContact: 'Hubungi Sales',
    heroKicker: 'Plant Cikarang · ISO 9001:2015 & SNI 8753:2020 · 60 Juta pcs/thn',
    heroH1: 'Flatware, sempurna.',
    heroLead: 'Manufaktur flatware stainless steel berbasis otomasi dari Cikarang — kapasitas 60 juta pcs per tahun untuk merek global dan hotel bintang 5.',
    heroBtn1: 'Lihat Katalog Flatware →',
    heroBtn3: 'Hubungi Sales',
    marqueeCaption: 'Dipercaya 57 Mitra Hospitality, Retail, dan OEM Global & Indonesia',
    bellaBrandNote: 'Merek Flatware Resmi · SNI 8753:2020',
    catalogHeading: 'Koleksi Flatware',
    catalogSub: '35 pola sendok, garpu, dan pisau stainless steel merek bella cuisine produksi pabrik Cikarang kami — tersedia dalam kategori 5 Stars, 4 Stars, dan 3 Stars.',
    viewCatalogBtn: 'Lihat Semua 35 Model',
    tier5Count: '19 model',
    tier5Title: '5 Stars — Fine Dining',
    tier5Desc: 'Pola SUS 304 (18/10) seperti Batavia, Bolton, Cassiopeia, Claire, dan Karina untuk hotel bintang 5 dan resor mewah.',
    tier4Count: '10 model',
    tier4Title: '4 Stars — Hospitality',
    tier4Desc: 'Ergonomi seimbang dengan kilau mirror pada seri Beatrix, Camille, Celeste, Eira, Sienna, dan Zoya untuk layanan harian.',
    tier3Count: '6 model',
    tier3Title: '3 Stars — Komersial',
    tier3Desc: 'Pola stainless food-grade tahan lama termasuk Armesh, Bradford, Ivy, Jaime, Jambi, dan Umbridge untuk jaringan F&B.',
    tierLink: 'Lihat katalog 5 Stars →',
    tierLink4: 'Lihat katalog 4 Stars →',
    tierLink3: 'Lihat katalog 3 Stars →',
    finishesHeading: 'Finishing permukaan, PVD coating & powder coating',
    finishesSub: 'Empat standar poles mekanis presisi dipadukan dengan chamber Physical Vapor Deposition (PVD) berkapasitas 308.000–330.000 pcs per bulan serta powder coating tahan gores.',
    labEyebrow: 'Rekayasa Permukaan & PVD Daelim',
    labLead: 'Pemolesan robotik presisi dan chamber vakum PVD untuk kilau cermin, konsistensi warna molekuler, dan ketahanan mesin pencuci piring komersial di setiap batch.',
    labBtn: 'Lihat Katalog Flatware',
    labRow1Title: '4 Standar Poles Mekanis',
    labRow1Desc: 'Finishing Mirror, Brushed, Antique, dan Sand Blasted terkalibrasi melalui 8 lini robotic buffing & 6 lini poles akhir.',
    labRow2Title: 'Vacuum PVD Coating · 308K–330K pcs/bln',
    labRow2Desc: 'Lapisan titanium PVD Gold, Rose Gold, Black, dan Champagne untuk standar operasional hotel bintang 5 dan banquet.',
    labRow3Title: 'Kombinasi Powder Coating + PVD',
    labRow3Desc: 'Pelapisan powder coating tahan gores pada gagang dipadukan dengan PVD vakum untuk koleksi dua warna yang khas.',
    pvdEyebrow: 'Chamber Vakum Titanium In-House · Cikarang',
    pvdTitle: 'Koleksi Warna PVD',
    pvdCapMeta: '308.000 – 330.000 pcs / bulan',
    pvdDesc: 'Pelapisan vakum titanium yang dirancang untuk konsistensi warna, ketahanan gores, dan pencucian mesin pencuci piring komersial di setiap batch produksi.',
    pvdFig1: 'Set perhotelan 5 bagian PVD Gold motif hammered',
    pvdFig2: 'Rak gantung chamber vakum PVD di pabrik Cikarang',
    powderTag: 'Arsitektur Dua Warna',
    powderTitle: 'Kombinasi Powder Coating + PVD',
    powderDesc: 'Powder coating pada gagang memberikan perlindungan terhadap goresan dan kontras visual. Dipadukan dengan PVD vakum, menghadirkan koleksi dua warna tahan lama bagi hotel dan retail.',
    powderLink: 'Lihat 35 pola katalog →',
    sectorsHeading: 'Kapabilitas manufaktur sesuai sektor bisnis Anda',
    sectorsSub: 'Mulai dari suplai OEM bervolume besar hingga pengadaan hotel bintang 5 dan program retail ber-SNI di bawah merek bella cuisine.',
    globeEyebrow: 'Jaringan Manufaktur Global',
    globeTitle: 'Empat pusat operasional, satu standar manufaktur.',
    globeSub: 'Berkantor pusat di Korea Selatan dengan pabrik flatware 60 juta pcs/tahun di Cikarang, lini produksi Tiongkok, dan kantor komersial New York.',
    hubIdName: 'Indonesia',
    hubIdDesc: 'Pabrik Flatware Cikarang · Kantor Pusat BSD · Showroom Jakarta',
    hubKrName: 'Korea Selatan',
    hubKrDesc: 'Kantor Pusat Seoul · Pabrik Faucet & Bidet Korea',
    hubUsName: 'Amerika Serikat',
    hubUsDesc: 'DLTECH New York',
    hubCnName: 'Tiongkok',
    hubCnDesc: 'Pabrik Faucet & Sanitaryware Guangdong',
    storyTitle: 'Setiap meja membentuk standar berikutnya.',
    storyBody: 'Berdiri di Indonesia sejak 1991 dengan relokasi penuh produksi flatware ke Cikarang pada 2007, PT Daelim Indonesia memadukan disiplin rekayasa Korea dan skala otomasi Indonesia.',
    capHeading: 'Kapasitas 60 juta pcs per tahun, siap bertumbuh bersama Anda',
    capRow1Title: 'Produksi Sendok & Garpu (S/F) Stamped & Otomasi — kapasitas 4.028.000 pcs/bulan',
    capRow1Val: '48.336.000 pcs / thn',
    capRow2Title: 'Produksi Pisau Stamped & Hot Forged — kapasitas 972.000 pcs/bulan',
    capRow2Val: '11.664.000 pcs / thn',
    capRow3Title: 'Automated Blanking (37–39 siklus/mnt), Robotic Buffing (8 unit), Coining (24 siklus/mnt) & Poles Akhir',
    capRow3Val: '51 Otomatis / 72 Manual',
    capRow4Title: 'Pelapisan PVD Gold, Rose Gold, Black & Champagne serta Kombinasi Powder Coating Dua Warna',
    capRow4Val: '308K – 330K / bln',
    certHeading: 'Kendali mutu & kepatuhan sertifikasi resmi',
    isoTitle: 'ISO 9001:2015 — Sistem Manajemen Mutu',
    isoLbl1: 'Akreditasi:',
    isoVal1: 'SIS Certifications (IAS & IAF · Kode 17)',
    isoLbl2: 'Ruang Lingkup:',
    isoVal2: 'Manufaktur Produk Alat Makan — Pisau, Sendok, dan Garpu dari Stainless Steel',
    isoLbl3: 'Masa Berlaku:',
    isoVal3: '05 Juni 2024 – 04 Juni 2027',
    sniTitle: 'SNI 8753:2020 — Sertifikat Kesesuaian',
    sniLbl1: 'Lembaga Sertifikasi:',
    sniVal1: 'PT IAPMO Group Indonesia (KAN LSPr-054-IDN)',
    sniLbl2: 'Merek Terdaftar:',
    sniVal2: 'bella cuisine · 8 produk tersertifikasi pada SUS 304, SUS 430 & SUS 420',
    sniLbl3: 'Masa Berlaku:',
    sniVal3: '02 April 2026 – 01 April 2031',
    partnersHeading: 'Mitra global dan Indonesia yang bekerja sama dengan kami',
    partnerGlobalBtn: 'Mitra Global (26)',
    partnerIdBtn: 'Mitra Utama Indonesia (31)',
    heritageHeading: 'Perjalanan manufaktur sejak 1970',
    prismTitle: 'Melangkah maju dengan kepastian.',
    prismSub: 'Bermitra langsung dengan pabrik Cikarang kami untuk pengadaan hotel bintang 5, manufaktur OEM, serta koleksi retail bersertifikat SNI 8753:2020.',
    prismBtn: 'Hubungi kami',
    prismWa: 'WhatsApp Sales',
    insightsHeading: 'Insights & Panduan Teknis Pabrik',
    insightsSub: 'Referensi resmi dari pabrik Cikarang seputar material stainless (SUS 304, 430, 420), standar SNI 8753:2020, PVD coating, dan pengadaan sendok langsung pabrik.',
    insightsAllBtn: 'Lihat Semua Artikel',
    read5Min: '5 mnt baca',
    read4Min: '4 mnt baca',
    ins1Meta: 'Manufaktur & OEM',
    ins1Title: 'Pengadaan Langsung Pabrik Sendok Cikarang',
    ins1Desc: 'Kapasitas 60 juta pcs/tahun, 123 mesin operasional, serta standar ISO 9001:2015 & SNI 8753:2020 untuk OEM, hotel, dan retail.',
    ins2Meta: 'Metalurgi & SNI 8753:2020',
    ins2Title: 'Perbedaan Stainless Steel 304, 430 & 420',
    ins2Desc: 'Tabel teknis komposisi 18/10 vs 18/0, fakta uji magnet, ketahanan dishwasher, dan 8 item resmi SNI 8753:2020.',
    ins3Meta: 'Hospitality & PVD Coating',
    ins3Title: 'Panduan Sendok Hotel Bintang 5 & PVD',
    ins3Desc: 'Perbandingan seri bella cuisine 5 Stars, 4 Stars, dan 3 Stars serta kapasitas PVD Gold, Rose Gold, Black & Champagne 330K pcs/bulan.',
    facEyebrow: 'Akses Langsung Pabrik & Showroom',
    facHeading: 'Langsung dari pabrik Cikarang ke meja Anda',
    facSub: 'Terhubung langsung dengan tim sales dan produksi kami untuk kebutuhan manufaktur OEM, pengadaan hotel, cetakan khusus, maupun kunjungan pabrik.',
    facCta1: 'Hubungi Sales',
    facCapMain: 'Kawasan Industri Jababeka Blok E · Pabrik Flatware Cikarang',
    off1Badge: 'Pabrik Utama & Sales B2B',
    off1Title: 'Pabrik Manufaktur & Sales',
    off2Badge: 'Kantor Pusat',
    off2Title: 'Kantor Pusat & Komersial BSD',
    off3Badge: 'Galeri Display',
    off3Title: 'Showroom Jakarta',
    offMapLink: 'Peta ↗',
    ftTagline: 'Manufaktur flatware presisi untuk meja makan terbaik dunia.',
    ftColCatalog: 'Katalog',
    ftAllModels: 'Semua 35 Model Flatware',
    ftTier5: '5 Stars — Fine Dining',
    ftTier4: '4 Stars — Hospitality',
    ftTier3: '3 Stars — Komersial',
    ftFinishes: 'Finishing & PVD Coating',
    ftColCompany: 'Perusahaan & Pustaka',
    ftCap: 'Kapabilitas Manufaktur',
    ftCert: 'Kualitas & Sertifikasi',
    ftInsights: 'Insights & Panduan Teknis',
    ftCareers: 'Karier & Talent Pool',
    ftColSales: 'Kontak Sales',
    ftQuoteBtn: 'Ajukan Penawaran OEM / Hotel',
  },
};

const HERO_SLIDE_COUNT = 5;

let currentLang = 'en';
let heroSlideIdx = 0;
let heroTimer = null;
let heroInView = true;
let activeSectorId = SECTOR_TABS[0].id;
let activePartnerWall = 'global';
let activeStudioFinish = 'mirror';

// 0. Auto-Crossfade Hero Slideshow (No Pagination, Pauses Automatically When Offscreen)
function setHeroSlide(idx) {
  heroSlideIdx = ((idx % HERO_SLIDE_COUNT) + HERO_SLIDE_COUNT) % HERO_SLIDE_COUNT;
  document.querySelectorAll('.hero-slide').forEach((el) => {
    el.classList.toggle('is-active', Number(el.dataset.slideIdx) === heroSlideIdx);
  });
}

function startHeroAutoplay() {
  if (heroTimer || !heroInView) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  heroTimer = setInterval(() => setHeroSlide(heroSlideIdx + 1), 5500);
}

function stopHeroAutoplay() {
  if (heroTimer) {
    clearInterval(heroTimer);
    heroTimer = null;
  }
}

// 1. Official Partner Logo Marquee (57 PNG Logos from Company Profile 2026)
function renderMarquee() {
  const logosOnly = [...PARTNER_LOGOS.global, ...PARTNER_LOGOS.indonesia].filter((p) => p.logo);
  const doubled = [...logosOnly, ...logosOnly];
  document.getElementById('marqueeTrack').innerHTML = doubled
    .map(
      (p) => `
        <span class="marquee-logo-wrap" title="${p.name}">
          <img src="${p.logo}" alt="${p.name}" class="marquee-logo-img" loading="lazy" decoding="async" />
        </span>
      `
    )
    .join('');
}

// 2. Official Partner Logo Wall on Deep Navy (26 Global + 31 Indonesia)
function renderPartnerLogoWall() {
  const list = PARTNER_LOGOS[activePartnerWall] || PARTNER_LOGOS.global;
  document.getElementById('partnerLogoWall').innerHTML = list
    .map(
      (p) => `
        <div class="logo-tile" title="${p.name}">
          <img src="${p.logo}" alt="${p.name}" loading="lazy" decoding="async" />
        </div>
      `
    )
    .join('');
}

// 3. Interactive Surface Finishes & PVD Swatch Cards (Two-Way Synced with #flatwareStudio)
function syncFinishCardSelection() {
  document.querySelectorAll('[data-pick-finish]').forEach((card) => {
    const isAct = card.dataset.pickFinish === activeStudioFinish;
    card.classList.toggle('is-active', isAct);
    card.setAttribute('aria-pressed', String(isAct));
  });
}

function bindFinishCards(container) {
  container.querySelectorAll('[data-pick-finish]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const fin = btn.dataset.pickFinish;
      activeStudioFinish = fin;
      syncFinishCardSelection();
      window.dispatchEvent(new CustomEvent('daelim:setfinish', { detail: { finish: fin } }));
      const studioEl = document.getElementById('flatwareStudio');
      if (studioEl) {
        const rect = studioEl.getBoundingClientRect();
        if (rect.top < -120 || rect.bottom < 140) {
          studioEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    });
  });
}

function renderFinishesShowcase() {
  const isId = currentLang === 'id';
  const previewLabel = isId ? 'Pratinjau ↗' : 'Preview ↗';

  const finishGrid = document.getElementById('finishGrid');
  if (finishGrid) {
    finishGrid.innerHTML = SURFACE_FINISHES.map((f) => {
      const isAct = f.id === activeStudioFinish;
      return `
        <button type="button" class="finish-item ${isAct ? 'is-active' : ''}" data-pick-finish="${f.id}" aria-pressed="${isAct}">
          <span class="finish-metal-bar is-${f.id}" aria-hidden="true"></span>
          <div class="finish-item-head">
            <span class="finish-spec-meta">${isId && f.spec_id ? f.spec_id : f.spec}</span>
            <span class="finish-preview-hint">${previewLabel}</span>
          </div>
          <h3 class="heading-4">${f.name}</h3>
          <p>${isId && f.desc_id ? f.desc_id : f.desc}</p>
        </button>
      `;
    }).join('');
    bindFinishCards(finishGrid);
  }

  const pvdLedger = document.getElementById('pvdLedger');
  if (pvdLedger) {
    pvdLedger.innerHTML = PVD_COLORS.map((p) => {
      const isAct = p.id === activeStudioFinish;
      return `
        <button type="button" class="pvd-swatch-card ${isAct ? 'is-active' : ''}" data-pick-finish="${p.id}" aria-pressed="${isAct}">
          <span class="pvd-metal-bar is-${p.id}" aria-hidden="true"></span>
          <div class="pvd-swatch-top">
            <strong>${p.name}</strong>
            <span class="finish-preview-hint">${previewLabel}</span>
          </div>
          <span class="pvd-swatch-spec">${isId && p.spec_id ? p.spec_id : p.spec}</span>
          <p>${isId && p.desc_id ? p.desc_id : p.desc}</p>
        </button>
      `;
    }).join('');
    bindFinishCards(pvdLedger);
  }
}

// 4. Architectural 3-Column Sector Showcase
function renderSectors() {
  const isId = currentLang === 'id';
  const nav = document.getElementById('sectorTabNav');
  const panel = document.getElementById('sectorTabPanel');
  const current = SECTOR_TABS.find((t) => t.id === activeSectorId) || SECTOR_TABS[0];

  nav.innerHTML = SECTOR_TABS.map((t) => {
    const isAct = t.id === current.id;
    const tagText = isId && t.tag_id ? t.tag_id : t.tag;
    const labelText = isId && t.label_id ? t.label_id : t.label;
    return `
      <button type="button" class="sector-tab-btn ${isAct ? 'is-active' : ''}" role="tab" aria-selected="${isAct}" data-sector-id="${t.id}">
        <span class="sector-tab-kicker tabular">${t.num} · ${tagText}</span>
        <span class="sector-tab-label">${labelText}</span>
      </button>
    `;
  }).join('');

  const metrics = current.metrics || [];
  const titleText = isId && current.title_id ? current.title_id : current.title;
  const descText = isId && current.desc_id ? current.desc_id : current.desc;
  const ctaText = isId && current.ctaLabel_id ? current.ctaLabel_id : current.ctaLabel;
  const talkText = isId ? 'Diskusi Kebutuhan →' : 'Discuss Requirements →';
  const partnersPrefix = isId ? 'Referensi Mitra' : 'Selected Partners';

  panel.innerHTML = `
    <div class="vtab-copy">
      <div class="vtab-copy-top">
        <div class="vtab-partners-line">
          <span class="vtab-partners-tag">${partnersPrefix}</span>
          <span class="vtab-partners-list">${current.partners}</span>
        </div>
        <h3 class="vtab-title">${titleText}</h3>
        <p class="vtab-desc">${descText}</p>
      </div>

      <div class="vtab-metrics">
        ${metrics
          .map(
            (m) => `
              <div class="vtab-metric">
                <strong class="vtab-metric-val tabular">${isId && m.val_id ? m.val_id : m.val}</strong>
                <span class="vtab-metric-lbl">${isId && m.label_id ? m.label_id : m.label}</span>
              </div>
            `
          )
          .join('')}
      </div>

      <div class="vtab-actions">
        <button type="button" class="btn" id="sectorCtaBtn"><span>${ctaText}</span></button>
        <button type="button" class="vtab-secondary-link" data-sector-rfq="${isId && current.label_id ? current.label_id : current.label}">${talkText}</button>
      </div>
    </div>
    <div class="vtab-media">
      <img src="${current.image}" alt="${isId && current.label_id ? current.label_id : current.label}" class="vtab-img" loading="lazy" decoding="async" />
    </div>
  `;

  nav.querySelectorAll('[data-sector-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (activeSectorId === btn.dataset.sectorId) return;
      activeSectorId = btn.dataset.sectorId;
      renderSectors();
    });
  });

  document.getElementById('sectorCtaBtn').addEventListener('click', () => {
    const [kind, ...rest] = current.ctaAction.split(':');
    const target = rest.join(':');
    if (kind === 'external') window.open(target, '_blank', 'noopener');
    else if (kind === 'link') window.location.href = target;
    else if (kind === 'modal') openModal(target);
    else if (kind === 'scroll') document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
  });

  const rfqBtn = panel.querySelector('[data-sector-rfq]');
  if (rfqBtn) {
    rfqBtn.addEventListener('click', () => {
      openModal('rfq', `${isId ? 'Sektor' : 'Sector'}: ${rfqBtn.dataset.sectorRfq}`);
    });
  }
}

// 5. Heritage Milestones
function renderMilestones() {
  const isId = currentLang === 'id';
  document.getElementById('milestoneGrid').innerHTML = HISTORY_TIMELINE.map(
    (item) => `
      <div>
        <div class="ms-year tabular">${item.year}</div>
        <h4 class="ms-title">${isId && item.title_id ? item.title_id : item.title}</h4>
        <p class="ms-desc">${isId && item.desc_id ? item.desc_id : item.desc}</p>
      </div>
    `
  ).join('');
}

// 7. Sales Inquiry Modal
function openModal(type, prefill = '') {
  const backdrop = document.getElementById('modalBackdrop');
  const title = document.getElementById('modalTitle');
  const body = document.getElementById('modalBody');
  const isId = currentLang === 'id';

  if (type === 'rfq') {
    title.textContent = isId ? 'Hubungi Sales PT Daelim Indonesia' : 'Contact PT Daelim Indonesia Sales';
    const waText = encodeURIComponent(
      prefill
        ? `${isId ? 'Halo Sales PT Daelim Indonesia,' : 'Hello PT Daelim Indonesia Sales,'} ${prefill}`
        : isId
          ? 'Halo Sales PT Daelim Indonesia, saya ingin menanyakan pengadaan flatware stainless steel.'
          : 'Hello PT Daelim Indonesia Sales, I would like to inquire about stainless steel flatware.'
    );
    body.innerHTML = `
      <p style="margin-top:0;color:#6b7280;font-size:14px;">WhatsApp: <strong><a href="${COMPANY.whatsappUrl}" target="_blank" rel="noopener noreferrer" style="color:#0a51bf;">${COMPANY.whatsappDisplay}</a></strong> · Email: <strong><a href="mailto:${COMPANY.email}" style="color:#0a51bf;">${COMPANY.email}</a></strong></p>
      <form class="modal-form" id="modalRfqForm">
        <div class="modal-grid-2" style="margin-bottom:0;">
          <div><label for="mName">${isId ? 'Nama Lengkap' : 'Full Name'}</label><input id="mName" name="name" autocomplete="name" required placeholder="${isId ? 'mis. Budi Santoso' : 'e.g. Budi Santoso'}" /></div>
          <div><label for="mComp">${isId ? 'Perusahaan' : 'Company'}</label><input id="mComp" name="company" autocomplete="organization" required placeholder="${isId ? 'mis. Hotel / Distributor / Brand' : 'e.g. Hotel / Distributor / Brand'}" /></div>
        </div>
        <div><label for="mContact">${isId ? 'Email atau WhatsApp' : 'Email or WhatsApp'}</label><input id="mContact" name="contact" autocomplete="email" required placeholder="${isId ? 'nama@perusahaan.com atau +62 812-xxxx-xxxx' : 'name@company.com or +62 812-xxxx-xxxx'}" /></div>
        <div><label for="mNotes">${isId ? 'Detail Kebutuhan' : 'Inquiry Details'}</label><textarea id="mNotes" name="notes" rows="3" required placeholder="${isId ? 'Kelas produk (5★ / 4★ / 3★), material (SUS 304 / 430), warna PVD, atau estimasi jumlah...' : 'Product tier (5★ / 4★ / 3★), material (SUS 304 / 430), PVD finish, or estimated volume...'}">${prefill}</textarea></div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          <button type="submit" class="btn"><span>${isId ? 'Kirim Permintaan Penawaran' : 'Send Sales Inquiry'}</span></button>
          <a href="${COMPANY.whatsappUrl}?text=${waText}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary"><span>${isId ? 'Chat via WhatsApp' : 'Chat via WhatsApp'}</span></a>
        </div>
        <div id="modalFeedback" class="modal-feedback" hidden></div>
      </form>
    `;
    const form = document.getElementById('modalRfqForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = fd.get('name');
      const company = fd.get('company');
      const contact = fd.get('contact');
      const notes = fd.get('notes');
      const subject = encodeURIComponent(`[Sales Inquiry] ${company} — ${name}`);
      const mailBody = encodeURIComponent(
        `Name: ${name}\nCompany: ${company}\nContact: ${contact}\n\nInquiry Details:\n${notes}\n`
      );
      const mailtoUrl = `mailto:${COMPANY.email}?subject=${subject}&body=${mailBody}`;
      window.location.href = mailtoUrl;

      const fb = document.getElementById('modalFeedback');
      fb.hidden = false;
      fb.innerHTML = isId
        ? `Draf email ke <strong>${COMPANY.email}</strong> telah disiapkan. Jika aplikasi email tidak terbuka otomatis, <a href="${mailtoUrl}" style="color:#0a51bf;text-decoration:underline;">klik di sini untuk mengirim</a> atau hubungi via WhatsApp.`
        : `Email draft prepared for <strong>${COMPANY.email}</strong>. If your email app did not open, <a href="${mailtoUrl}" style="color:#0a51bf;text-decoration:underline;">click here to send</a> or chat via WhatsApp.`;
      form.reset();
    });
  }

  backdrop.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalBackdrop').hidden = true;
  document.body.style.overflow = '';
}

function applyLang(lang) {
  currentLang = I18N[lang] ? lang : 'en';
  try {
    localStorage.setItem('daelim_lang', currentLang);
  } catch {
    // Ignore storage errors
  }
  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  window.addEventListener('daelim:finishchange', (e) => {
    if (e.detail && e.detail.finish) {
      activeStudioFinish = e.detail.finish;
      syncFinishCardSelection();
    }
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.lang === currentLang);
  });
  renderFinishesShowcase();
  renderSectors();
  renderMilestones();
  window.dispatchEvent(new CustomEvent('daelim:langchange', { detail: { lang: currentLang } }));
}

function initEvents() {
  const header = document.getElementById('siteHeader');
  if (header && header.classList.contains('is-home-hero')) {
    const syncHomeHeader = () => {
      header.classList.toggle('is-fixed', window.scrollY > 80);
    };
    syncHomeHeader();
    window.addEventListener('scroll', syncHomeHeader, { passive: true });
  }

  window.addEventListener('daelim:finishchange', (e) => {
    if (e.detail && e.detail.finish) {
      activeStudioFinish = e.detail.finish;
      syncFinishCardSelection();
    }
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });

  document.querySelectorAll('[data-partner-wall]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activePartnerWall = btn.dataset.partnerWall;
      document.querySelectorAll('[data-partner-wall]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.partnerWall === activePartnerWall);
      });
      renderPartnerLogoWall();
    });
  });

  // Pause offscreen animations (Hero & Marquee) to keep scroll locked at 60fps
  const heroSection = document.getElementById('heroSection');
  const marqueeRow = document.querySelector('.row-marquee');
  if ('IntersectionObserver' in window) {
    if (heroSection) {
      new IntersectionObserver(
        (entries) => {
          heroInView = entries[0].isIntersecting;
          if (heroInView) startHeroAutoplay();
          else stopHeroAutoplay();
        },
        { threshold: 0.05 }
      ).observe(heroSection);
    }
    if (marqueeRow) {
      new IntersectionObserver(
        (entries) => {
          marqueeRow.classList.toggle('is-offscreen', !entries[0].isIntersecting);
        },
        { threshold: 0.01 }
      ).observe(marqueeRow);
    }
  }

  document.querySelectorAll('[data-open-modal]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (el.tagName === 'A') e.preventDefault();
      openModal(el.dataset.openModal);
    });
  });
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'modalBackdrop') closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

setHeroSlide(0);
startHeroAutoplay();
renderMarquee();
initFlatwareStudio();
renderFinishesShowcase();
renderSectors();
initGlobalGlobe();
renderPartnerLogoWall();
renderMilestones();
initEvents();
try {
  const savedLang = localStorage.getItem('daelim_lang');
  if (savedLang && I18N[savedLang] && savedLang !== 'en') applyLang(savedLang);
} catch {
  // Ignore storage errors
}
