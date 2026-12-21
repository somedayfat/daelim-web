import {
  COMPANY,
  HISTORY_TIMELINE,
  OPERATING_MACHINES,
  SECTOR_TABS,
  SURFACE_FINISHES,
  PVD_COLORS,
  SNI_PRODUCTS,
} from './data.js?v=202720';

import {
  PARTNER_LOGOS,
} from './catalog-data.js?v=202720';

import { initFlatwareStudio } from './flatware-studio.js?v=202720';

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
    heroBold: 'PT Daelim Indonesia manufactures stainless steel flatware at global scale through automation, robotics, and certified quality control.',
    heroSub: 'From our Jababeka plant in Cikarang, 51 automated and robotic lines work alongside 72 precision stations, delivering 60 million pieces of annual capacity for tableware brands, retail chains, and 5-star hotels across the USA, Europe, and Asia.',
    heroBtn1: 'View Flatware Catalog →',
    heroBtn3: 'Contact Sales',
    marqueeCaption: 'Trusted by 57 Global & Indonesian Hospitality, Retail, and OEM Partners',
    bellaBrandNote: 'Official Flatware Brand · SNI 8753:2020',
    catalogHeading: 'Flatware Collections',
    catalogSub: '35 stainless steel cutlery patterns under our proprietary bella cuisine brand — manufactured at our Cikarang plant across 5-Star, 4-Star, and 3-Star hospitality tiers.',
    viewCatalogBtn: 'View All 35 Models',
    tier5Title: '5-Star Fine Dining',
    tier5Desc: 'Heavy-gauge patterns including Batavia, Bolton, Cassiopeia, Claire, and Karina engineered for luxury hotels and resorts.',
    tier4Title: '4-Star Hospitality',
    tier4Desc: 'Balanced ergonomics and mirror luster across Beatrix, Camille, Celeste, Eira, Sienna, and Zoya for daily upscale service.',
    tier3Title: '3-Star Commercial',
    tier3Desc: 'Durable food-grade stainless patterns including Armesh, Bradford, Ivy, Jaime, Jambi, and Umbridge for multi-outlet dining.',
    tierLink: 'Browse 5-Star catalog →',
    tierLink4: 'Browse 4-Star catalog →',
    tierLink3: 'Browse 3-Star catalog →',
    finishesHeading: 'Surface finishing, PVD coating & powder coating',
    finishesSub: 'Four mechanical polishing standards paired with vacuum Physical Vapor Deposition (PVD) chambers producing 308,000–330,000 pieces per month and scratch-resistant powder coating.',
    pvdTitle: 'PVD Color Collection',
    pvdDesc: 'Vacuum-deposited titanium finishes engineered for color consistency, scratch resistance, and daily commercial dishwashing across every production batch.',
    powderTitle: 'Powder Coating + PVD Combination',
    powderDesc: 'Handle powder coating adds durable wear protection and tactile contrast. Paired with vacuum PVD coating, it enables two-tone hospitality and retail collections built for long-term service.',
    sectorsHeading: 'Manufacturing depth tailored to your sector',
    sectorsSub: 'From high-volume private-label containers to 5-star hotel rollouts and SNI-certified retail programs under bella cuisine.',
    storyTitle: 'Every table shapes the next.',
    storyBody: 'Established in Indonesia in 1991 with full flatware production relocated to Cikarang in 2007, PT Daelim Indonesia combines Korean engineering discipline with automated Indonesian manufacturing scale.',
    capHeading: '60 million pieces annual capacity, ready to scale',
    capTableBtn: 'View complete 123-machine operating table',
    capTableHide: 'Hide 123-machine operating table',
    certHeading: 'Quality assurance & certified compliance',
    certInspectBtn: 'Inspect 8 certified SNI 8753:2020 items',
    partnersHeading: 'Global and Indonesian partners we’ve worked with',
    heritageHeading: 'Manufacturing heritage since 1970',
    prismTitle: 'Move forward with confidence.',
    prismSub: 'Partner directly with our Cikarang plant for 5-Star hospitality rollouts, private-label OEM manufacturing, and SNI 8753:2020 certified retail flatware.',
    prismBtn: 'Contact us',
    prismWa: 'WhatsApp Sales',
    insightsHeading: 'Manufacturing Insights & Buyer Guides',
    insightsSub: 'Technical references from our Cikarang plant covering stainless steel grades (SUS 304, 430, 420), SNI 8753:2020 compliance, PVD coating, and factory-direct flatware procurement.',
    insightsAllBtn: 'View All Insights',
    ins1Meta: 'Manufacturing & OEM',
    ins1Title: 'Direct Cikarang Flatware Factory Procurement',
    ins1Desc: '60M pcs/year capacity, 123 operating machines, and ISO 9001:2015 & SNI 8753:2020 standards for OEM, hotel, and retail buyers.',
    ins2Meta: 'Metallurgy & SNI 8753:2020',
    ins2Title: 'Stainless Steel 304 vs 430 vs 420 Guide',
    ins2Desc: 'Technical breakdown of 18/10 vs 18/0 composition, magnetic test facts, commercial dishwasher resistance, and SNI 8753:2020 scope.',
    ins3Meta: 'Hospitality & PVD Coating',
    ins3Title: '5-Star Hotel Flatware & PVD Coating',
    ins3Desc: 'Comparing 5-Star, 4-Star, and 3-Star bella cuisine collections alongside 330K pcs/month PVD Gold, Rose Gold, Black, and Champagne lines.',
    ins4Meta: 'bella cuisine · Official Catalog',
    ins4Title: 'Explore All 35 Certified Flatware Patterns',
    ins4Desc: 'Filter 19 5-Star, 10 4-Star, and 6 3-Star stainless steel cutlery sets manufactured directly in Cikarang.',
    ins4Link: 'Open catalog ›',
    insRead: 'Read guide ›',
    labEyebrow: 'Daelim Surface & PVD Engineering',
    labLead: 'Precision robotic buffing and vacuum PVD chambers engineered for mirror luster, molecular color uniformity, and commercial dishwashing durability across every production batch.',
    labBtn: 'Inspect full specifications',
    facHeading: 'Direct from our Cikarang plant to your table',
    facSub: 'Speak directly with our sales and production teams for private-label manufacturing, hospitality rollouts, custom molds, or factory visits.',
    facCta1: 'Contact Sales',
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
    heroBold: 'PT Daelim Indonesia memproduksi flatware baja tahan karat berskala global melalui otomasi, robotik, dan kendali mutu tersertifikasi.',
    heroSub: 'Dari pabrik Jababeka Cikarang, 51 lini otomatis dan robotik beroperasi bersama 72 stasiun presisi, menghadirkan kapasitas 60 juta pcs per tahun bagi merek tableware, jaringan retail, dan hotel bintang 5 di USA, Eropa, dan Asia.',
    heroBtn1: 'Lihat Katalog Flatware →',
    heroBtn3: 'Hubungi Sales',
    marqueeCaption: 'Dipercaya 57 Mitra Hospitality, Retail, dan OEM Global & Indonesia',
    bellaBrandNote: 'Merek Flatware Resmi · SNI 8753:2020',
    catalogHeading: 'Koleksi Flatware',
    catalogSub: '35 pola sendok, garpu, dan pisau stainless steel merek bella cuisine produksi pabrik Cikarang kami — tersedia dalam kategori 5 Stars, 4 Stars, dan 3 Stars.',
    viewCatalogBtn: 'Lihat Semua 35 Model',
    tier5Title: '5 Stars — Fine Dining',
    tier5Desc: 'Pola SUS 304 (18/10) seperti Batavia, Bolton, Cassiopeia, Claire, dan Karina untuk hotel bintang 5 dan resor mewah.',
    tier4Title: '4 Stars — Hospitality',
    tier4Desc: 'Ergonomi seimbang dengan kilau mirror pada seri Beatrix, Camille, Celeste, Eira, Sienna, dan Zoya untuk layanan harian.',
    tier3Title: '3 Stars — Komersial',
    tier3Desc: 'Pola stainless food-grade tahan lama termasuk Armesh, Bradford, Ivy, Jaime, Jambi, dan Umbridge untuk jaringan F&B.',
    tierLink: 'Lihat katalog 5 Stars →',
    tierLink4: 'Lihat katalog 4 Stars →',
    tierLink3: 'Lihat katalog 3 Stars →',
    finishesHeading: 'Finishing permukaan, PVD coating & powder coating',
    finishesSub: 'Empat standar poles mekanis presisi dipadukan dengan chamber Physical Vapor Deposition (PVD) berkapasitas 308.000–330.000 pcs per bulan serta powder coating tahan gores.',
    pvdTitle: 'Koleksi Warna PVD',
    pvdDesc: 'Pelapisan vakum titanium yang dirancang untuk konsistensi warna, ketahanan gores, dan pencucian mesin pencuci piring komersial di setiap batch produksi.',
    powderTitle: 'Kombinasi Powder Coating + PVD',
    powderDesc: 'Powder coating pada gagang memberikan perlindungan terhadap goresan dan kontras visual. Dipadukan dengan PVD vakum, menghadirkan koleksi dua warna tahan lama bagi hotel dan retail.',
    sectorsHeading: 'Kapabilitas manufaktur sesuai sektor bisnis Anda',
    sectorsSub: 'Mulai dari suplai OEM bervolume besar hingga pengadaan hotel bintang 5 dan program retail ber-SNI di bawah merek bella cuisine.',
    storyTitle: 'Setiap meja membentuk standar berikutnya.',
    storyBody: 'Berdiri di Indonesia sejak 1991 dengan relokasi penuh produksi flatware ke Cikarang pada 2007, PT Daelim Indonesia memadukan disiplin rekayasa Korea dan skala otomasi Indonesia.',
    capHeading: 'Kapasitas 60 juta pcs per tahun, siap bertumbuh bersama Anda',
    capTableBtn: 'Buka tabel lengkap 123 mesin operasional',
    capTableHide: 'Tutup tabel 123 mesin operasional',
    certHeading: 'Kendali mutu & kepatuhan sertifikasi resmi',
    certInspectBtn: 'Lihat 8 item resmi bersertifikat SNI 8753:2020',
    partnersHeading: 'Mitra global dan Indonesia yang bekerja sama dengan kami',
    heritageHeading: 'Perjalanan manufaktur sejak 1970',
    prismTitle: 'Melangkah maju dengan kepastian.',
    prismSub: 'Bermitra langsung dengan pabrik Cikarang kami untuk pengadaan hotel bintang 5, manufaktur OEM, serta koleksi retail bersertifikat SNI 8753:2020.',
    prismBtn: 'Hubungi kami',
    prismWa: 'WhatsApp Sales',
    insightsHeading: 'Insights & Panduan Teknis Pabrik',
    insightsSub: 'Referensi resmi dari pabrik Cikarang seputar material stainless (SUS 304, 430, 420), standar SNI 8753:2020, PVD coating, dan pengadaan sendok langsung pabrik.',
    insightsAllBtn: 'Lihat Semua Artikel',
    ins1Meta: 'Manufaktur & OEM',
    ins1Title: 'Pengadaan Langsung Pabrik Sendok Cikarang',
    ins1Desc: 'Kapasitas 60 juta pcs/tahun, 123 mesin operasional, serta standar ISO 9001:2015 & SNI 8753:2020 untuk OEM, hotel, dan retail.',
    ins2Meta: 'Metalurgi & SNI 8753:2020',
    ins2Title: 'Perbedaan Stainless Steel 304, 430 & 420',
    ins2Desc: 'Tabel teknis komposisi 18/10 vs 18/0, fakta uji magnet, ketahanan dishwasher, dan 8 item resmi SNI 8753:2020.',
    ins3Meta: 'Hospitality & PVD Coating',
    ins3Title: 'Panduan Sendok Hotel Bintang 5 & PVD',
    ins3Desc: 'Perbandingan seri bella cuisine 5 Stars, 4 Stars, dan 3 Stars serta kapasitas PVD Gold, Rose Gold, Black & Champagne 330K pcs/bulan.',
    ins4Meta: 'bella cuisine · Katalog Resmi',
    ins4Title: 'Jelajahi 35 Pola Flatware Tersertifikasi',
    ins4Desc: 'Saring 19 model 5 Stars, 10 model 4 Stars, dan 6 model 3 Stars yang diproduksi langsung di pabrik Cikarang.',
    ins4Link: 'Buka katalog ›',
    insRead: 'Baca panduan ›',
    labEyebrow: 'Rekayasa Permukaan & PVD Daelim',
    labLead: 'Pemolesan robotik presisi dan chamber vakum PVD untuk kilau cermin, konsistensi warna molekuler, dan ketahanan mesin pencuci piring komersial di setiap batch.',
    labBtn: 'Lihat spesifikasi lengkap',
    facHeading: 'Langsung dari pabrik Cikarang ke meja Anda',
    facSub: 'Terhubung langsung dengan tim sales dan produksi kami untuk kebutuhan manufaktur OEM, pengadaan hotel, cetakan khusus, maupun kunjungan pabrik.',
    facCta1: 'Hubungi Sales',
  },
};

const HERO_SLIDE_COUNT = 5;

let currentLang = 'en';
let heroSlideIdx = 0;
let heroTimer = null;
let heroInView = true;
let machineFilter = 'all';
let activeSectorId = SECTOR_TABS[0].id;
let activePartnerWall = 'global';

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

// 3. Surface Finishes & PVD Spec Ledger (Clean Architectural Typography — Zero Fake Colored Dots)
function renderFinishesShowcase() {
  const finishGrid = document.getElementById('finishGrid');
  if (finishGrid) {
    finishGrid.innerHTML = SURFACE_FINISHES.map(
      (f) => `
        <div class="finish-item">
          <span class="finish-spec-meta">${f.spec}</span>
          <h3 class="heading-4">${f.name}</h3>
          <p>${f.desc}</p>
        </div>
      `
    ).join('');
  }

  const pvdLedger = document.getElementById('pvdLedger');
  if (pvdLedger) {
    pvdLedger.innerHTML = PVD_COLORS.map(
      (p) => `
        <div class="pvd-ledger-row">
          <div class="pvd-ledger-head">
            <strong>${p.name}</strong>
            <span>${p.spec}</span>
          </div>
          <p>${p.desc}</p>
        </div>
      `
    ).join('');
  }
}

// 4. Vertical Tabbed Sector Showcase (3 Non-Overlapping Pillars)
function renderSectors() {
  const nav = document.getElementById('sectorTabNav');
  const panel = document.getElementById('sectorTabPanel');
  const current = SECTOR_TABS.find((t) => t.id === activeSectorId) || SECTOR_TABS[0];

  nav.innerHTML = SECTOR_TABS.map(
    (t) => `
      <button type="button" class="rw-tab-btn ${t.id === current.id ? 'is-active' : ''}" role="tab" aria-selected="${t.id === current.id}" data-sector-id="${t.id}">
        ${t.label}
      </button>
    `
  ).join('');

  panel.innerHTML = `
    <div>
      <h3 class="vtab-title">${current.title}</h3>
      <p class="vtab-desc">${current.desc}</p>
      <ul class="vtab-bullets">
        ${current.bullets.map((b) => `<li>${b}</li>`).join('')}
      </ul>
      <button type="button" class="btn" id="sectorCtaBtn"><span>${current.ctaLabel}</span></button>
    </div>
    <div>
      <img src="${current.image}" alt="${current.label}" class="vtab-img" loading="lazy" decoding="async" />
    </div>
  `;

  nav.querySelectorAll('[data-sector-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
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
}

// 5. Polygonal Staggered World Dot-Map
function pointInPoly(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1];
    const xj = poly[j][0], yj = poly[j][1];
    const intersect = (yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function renderDotMap() {
  const svg = document.getElementById('globalDotMap');
  const continents = [
    [[110,65],[220,45],[360,55],[440,95],[405,155],[340,185],[285,220],[245,225],[215,180],[150,145],[95,110]],
    [[455,30],[535,28],[550,65],[495,92],[455,68]],
    [[340,235],[410,235],[490,280],[465,345],[415,405],[380,400],[365,330],[325,275]],
    [[680,58],[770,45],[880,55],[905,105],[860,152],[785,155],[725,162],[680,145],[665,102]],
    [[670,175],[775,168],[855,190],[905,245],[865,325],[805,382],[755,375],[730,300],[665,245]],
    [[895,58],[1080,45],[1270,58],[1415,85],[1385,148],[1320,185],[1260,232],[1185,245],[1115,215],[1045,250],[975,210],[895,185]],
    [[1315,135],[1375,130],[1385,175],[1330,188]],
    [[1135,268],[1215,264],[1275,276],[1345,280],[1340,304],[1255,304],[1175,296],[1128,288]],
    [[1255,318],[1375,312],[1435,348],[1415,398],[1320,396],[1250,368]],
  ];

  const hubs = [
    { x: 355, y: 138, label: 'NEW YORK · DLTECH', alignLeft: false },
    { x: 1245, y: 192, label: 'CHINA PLANTS', alignLeft: true },
    { x: 1318, y: 152, label: 'SEOUL HQ', alignLeft: true },
    { x: 1218, y: 288, label: 'CIKARANG PLANT (ID)', main: true, alignLeft: false },
  ];

  const step = 16;
  let markup = '';
  for (let row = 0; row < 25; row++) {
    const y = 24 + row * step;
    const offset = row % 2 === 0 ? 0 : step / 2;
    for (let x = 70 + offset; x < 1510; x += step) {
      if (!continents.some((poly) => pointInPoly(x, y, poly))) continue;
      const hash = ((x * 29 + y * 13) % 100) / 100;
      if (hash < 0.12) continue;
      const opacity = (0.2 + hash * 0.4).toFixed(2);
      const r = hash > 0.72 ? 3.2 : 2.4;
      markup += `<circle cx="${x}" cy="${y}" r="${r}" fill="#83B2F9" opacity="${opacity}" />`;
    }
  }

  for (const h of hubs) {
    const rOuter = h.main ? 18 : 12;
    const fill = h.main ? '#67D4E8' : '#FFFFFF';
    markup += `<circle cx="${h.x}" cy="${h.y}" r="${rOuter}" fill="${fill}" opacity="0.22" />`;
    markup += `<circle cx="${h.x}" cy="${h.y}" r="${h.main ? 6 : 4.5}" fill="${fill}" />`;
    const tx = h.alignLeft ? h.x - 16 : h.x + 16;
    const anchor = h.alignLeft ? 'end' : 'start';
    markup += `<text x="${tx}" y="${h.y + 4}" text-anchor="${anchor}" fill="#FFFFFF" font-size="11.5" font-weight="600" font-family="Plus Jakarta Sans, sans-serif" letter-spacing="0.05em">${h.label}</text>`;
  }
  svg.innerHTML = markup;
}

// 6. Operating Machines & Heritage Milestones
function renderMachines() {
  const rows = OPERATING_MACHINES.filter((m) => {
    if (machineFilter === 'auto') return m.auto > 0;
    if (machineFilter === 'manual') return m.manual > 0;
    return true;
  });

  document.getElementById('machineTableBody').innerHTML = rows
    .map(
      (m) => `
        <tr>
          <td class="tabular">${String(m.no).padStart(2, '0')}</td>
          <td><strong>${m.process}</strong></td>
          <td class="num" style="color:${m.auto > 0 ? '#67D4E8' : 'inherit'}; font-weight:${m.auto > 0 ? '700' : '400'}">${m.auto}</td>
          <td class="num">${m.manual}</td>
          <td class="num"><strong>${m.total}</strong></td>
          <td>${m.speed}</td>
          <td style="color:rgba(255,255,255,0.75)">${m.remark}</td>
        </tr>
      `
    )
    .join('');
}

function renderMilestones() {
  document.getElementById('milestoneGrid').innerHTML = HISTORY_TIMELINE.map(
    (item) => `
      <div>
        <div class="ms-year tabular">${item.year}</div>
        <h4 class="ms-title">${item.title}</h4>
        <p class="ms-desc">${item.desc}</p>
      </div>
    `
  ).join('');
}

// 7. Modals (Finishes Spec, ISO & SNI Compliance, Sales Inquiry)
function openModal(type, prefill = '') {
  const backdrop = document.getElementById('modalBackdrop');
  const title = document.getElementById('modalTitle');
  const body = document.getElementById('modalBody');

  if (type === 'finishes') {
    title.textContent = 'Surface Finishes, PVD Coating & Powder Coating';
    body.innerHTML = `
      <p style="margin-top:0;color:#525e70;">PT Daelim Indonesia Cikarang Plant — PVD monthly capacity: <strong>308,000 – 330,000 pcs</strong>.</p>
      <h4 style="margin:20px 0 12px;">Mechanical Surface Finishes</h4>
      <div class="modal-grid-2">
        ${SURFACE_FINISHES.map((f) => `<div class="modal-card"><h4>${f.name}</h4><p>${f.desc}</p></div>`).join('')}
      </div>
      <h4 style="margin:20px 0 12px;">PVD Color Collection</h4>
      <div class="pvd-ledger" style="margin-bottom:22px;">
        ${PVD_COLORS.map(
          (p) => `
            <div class="pvd-ledger-row">
              <div class="pvd-ledger-head">
                <strong>${p.name}</strong>
                <span>${p.spec}</span>
              </div>
              <p>${p.desc}</p>
            </div>
          `
        ).join('')}
      </div>
      <div class="modal-card" style="background:#f6f7f9;">
        <h4>Powder Coating + PVD Combination</h4>
        <p>Handle powder coating adds durable protection against scratches and wear. Combined with vacuum PVD coating, it enables two-tone hospitality and retail flatware built for daily commercial service.</p>
      </div>
    `;
  } else if (type === 'certifications') {
    title.textContent = 'ISO 9001:2015 & SNI 8753:2020 Compliance';
    body.innerHTML = `
      <div class="modal-grid-2">
        <div class="modal-card" style="display:grid;grid-template-columns:68px 1fr;gap:16px;align-items:start;">
          <img src="/assets/cert-iso-9001.svg" alt="ISO 9001:2015 Certified" style="width:68px;height:auto;" />
          <div>
            <h4>ISO 9001:2015 (Quality Management)</h4>
            <p><strong>Certificate No.:</strong> SIS111061Q021 (IAF Code 17)<br/>
            <strong>Accreditation:</strong> SIS Certifications (IAS &amp; IAF)<br/>
            <strong>Scope:</strong> Manufacture of Cutlery Products (Knives, Spoons, Forks)<br/>
            <strong>Validity:</strong> 05 June 2024 – 04 June 2027</p>
          </div>
        </div>
        <div class="modal-card" style="display:grid;grid-template-columns:68px 1fr;gap:16px;align-items:start;">
          <img src="/assets/cert-sni-8753.svg" alt="SNI 8753:2020 Certified" style="width:68px;height:auto;" />
          <div>
            <h4>SNI 8753:2020 — Conformity</h4>
            <p><strong>Registration No.:</strong> PRO-6226040028 (KAN LSPr-054-IDN)<br/>
            <strong>Issuer:</strong> PT IAPMO Group Indonesia<br/>
            <strong>Brand:</strong> bella cuisine · API/NIB: 8120011052187<br/>
            <strong>Validity:</strong> 02 April 2026 – 01 April 2031</p>
          </div>
        </div>
      </div>
      <h4>Appendix 1 of 1 — Certified Products (SNI 8753:2020)</h4>
      <table class="modal-table">
        <thead><tr><th>No</th><th>Brand</th><th>Material Grade</th><th>Product</th></tr></thead>
        <tbody>
          ${SNI_PRODUCTS.map((s) => `<tr><td>${s.no}</td><td><strong>${s.brand}</strong></td><td>${s.material}</td><td>${s.product}</td></tr>`).join('')}
        </tbody>
      </table>
    `;
  } else {
    title.textContent = 'Contact PT Daelim Indonesia Sales';
    const waText = encodeURIComponent(
      prefill
        ? `Hello PT Daelim Indonesia Sales, ${prefill}`
        : 'Hello PT Daelim Indonesia Sales, I would like to inquire about stainless steel flatware.'
    );
    body.innerHTML = `
      <p style="margin-top:0;color:#6b7280;font-size:14px;">WhatsApp: <strong><a href="${COMPANY.whatsappUrl}" target="_blank" rel="noopener noreferrer" style="color:#0a51bf;">${COMPANY.whatsappDisplay}</a></strong> · Email: <strong><a href="mailto:${COMPANY.email}" style="color:#0a51bf;">${COMPANY.email}</a></strong></p>
      <form class="modal-form" id="modalRfqForm">
        <div class="modal-grid-2" style="margin-bottom:0;">
          <div><label for="mName">Full Name</label><input id="mName" name="name" autocomplete="name" required placeholder="e.g. Budi Santoso" /></div>
          <div><label for="mComp">Company</label><input id="mComp" name="company" autocomplete="organization" required placeholder="e.g. Hotel / Distributor / Brand" /></div>
        </div>
        <div><label for="mContact">Email or WhatsApp</label><input id="mContact" name="contact" autocomplete="email" required placeholder="name@company.com or +62 812-xxxx-xxxx" /></div>
        <div><label for="mNotes">Inquiry Details</label><textarea id="mNotes" name="notes" rows="3" required placeholder="Product tier (5★ / 4★ / 3★), material (SUS 304 / 430), PVD finish, or estimated volume...">${prefill}</textarea></div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          <button type="submit" class="btn"><span>Send Sales Inquiry</span></button>
          <a href="${COMPANY.whatsappUrl}?text=${waText}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary"><span>Chat via WhatsApp</span></a>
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
      fb.innerHTML = `Email draft prepared for <strong>${COMPANY.email}</strong>. If your email app did not open, <a href="${mailtoUrl}" style="color:#0a51bf;text-decoration:underline;">click here to send</a> or chat via WhatsApp.`;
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
  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.lang === currentLang);
  });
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

  const drawer = document.getElementById('machineLedgerDrawer');
  const toggleBtn2 = document.getElementById('toggleMachineLedgerBtn2');
  const syncLedgerLabel = () => {
    const span = toggleBtn2?.querySelector('span');
    if (span) span.textContent = drawer.hidden ? I18N[currentLang].capTableBtn : I18N[currentLang].capTableHide;
  };
  const openLedger = (filter = null) => {
    if (filter) {
      machineFilter = filter;
      document.querySelectorAll('[data-machine-filter]').forEach((p) => {
        p.classList.toggle('is-active', p.dataset.machineFilter === machineFilter);
      });
      renderMachines();
      drawer.hidden = false;
    } else {
      drawer.hidden = !drawer.hidden;
    }
    syncLedgerLabel();
    if (!drawer.hidden) drawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  if (toggleBtn2) toggleBtn2.addEventListener('click', () => openLedger());
  document.querySelectorAll('[data-open-ledger]').forEach((a) => {
    a.addEventListener('click', (e) => { e.preventDefault(); openLedger(a.dataset.openLedger); });
  });
  document.querySelectorAll('[data-machine-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      machineFilter = btn.dataset.machineFilter;
      document.querySelectorAll('[data-machine-filter]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.machineFilter === machineFilter);
      });
      renderMachines();
    });
  });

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
renderDotMap();
renderMachines();
renderPartnerLogoWall();
renderMilestones();
initEvents();
