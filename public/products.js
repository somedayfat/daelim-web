import { COMPANY, SURFACE_FINISHES, PVD_COLORS } from './data.js?v=202733';
import { DAELIM_CATALOG } from './catalog-data.js?v=202733';

const TIER_ORDER = ['5stars', '4stars', '3stars'];

const I18N = {
  en: {
    navHome: 'Home',
    navCatalog: 'Catalog',
    navManufacturing: 'Manufacturing',
    navInsights: 'Insights',
    navCareers: 'Careers',
    navLocations: 'Contact',
    navContact: 'Contact Sales',
    heroBrandMeta: 'Manufactured by PT Daelim Indonesia · SNI 8753:2020',
    pageTitle: 'Flatware Collections',
    pageSub: '35 stainless steel cutlery patterns by bella cuisine across 5-Star, 4-Star, and 3-Star hospitality tiers (SUS 304, SUS 430 & SUS 420).',
    searchPlaceholder: 'Search pattern (e.g. Batavia, Beatrix)...',
    finishesBtn: 'Surface Finishes & PVD →',
    ctaTitle: 'Need samples, custom molds, or volume pricing?',
    ctaSub: 'Connect directly with our sales team for bella cuisine 5-Star, 4-Star, or 3-Star quotations, PVD finishes, or custom OEM back-stamping.',
    ctaSales: 'Request Sales Quote',
    ctaWa: 'WhatsApp +62 851-2151-5217',
    allLabel: 'All bella cuisine',
    ftTagline: 'Precision flatware manufacturing for the world’s finest tables.',
    ftColCatalog: 'Catalog',
    ftAllModels: 'All 35 Flatware Models',
    ftTier5: '5-Star Fine Dining',
    ftTier4: '4-Star Hospitality',
    ftTier3: '3-Star Commercial',
    ftFinishes: 'Surface Finishes & PVD',
    ftColCompany: 'Company & Resources',
    ftCap: '60M Capacity & 123 Machines',
    ftInsights: 'Insights & Buyer Guides',
    ftCareers: 'Careers & Talent Pool',
    ftColSales: 'Direct Sales',
  },
  id: {
    navHome: 'Beranda',
    navCatalog: 'Katalog',
    navManufacturing: 'Manufaktur',
    navInsights: 'Insights',
    navCareers: 'Karier',
    navLocations: 'Kontak',
    navContact: 'Hubungi Sales',
    heroBrandMeta: 'Diproduksi oleh PT Daelim Indonesia · SNI 8753:2020',
    pageTitle: 'Koleksi Flatware',
    pageSub: '35 pola sendok, garpu, dan pisau stainless steel merek bella cuisine kategori 5 Stars, 4 Stars, dan 3 Stars (SUS 304, SUS 430 & SUS 420). Klik pola mana saja untuk spesifikasi lengkap dan penawaran sales.',
    searchPlaceholder: 'Cari pola (mis. Batavia, Beatrix)...',
    finishesBtn: 'Surface Finish & PVD →',
    ctaTitle: 'Butuh sampel, cetakan khusus, atau penawaran volume?',
    ctaSub: 'Hubungi langsung tim sales kami untuk penawaran bella cuisine 5 Stars, 4 Stars, 3 Stars, pilihan warna PVD, atau OEM back-stamping.',
    ctaSales: 'Ajukan Penawaran Sales',
    ctaWa: 'WhatsApp +62 851-2151-5217',
    allLabel: 'Semua bella cuisine',
    ftTagline: 'Manufaktur flatware presisi untuk meja makan terbaik dunia.',
    ftColCatalog: 'Katalog',
    ftAllModels: 'Semua 35 Model Flatware',
    ftTier5: '5 Stars — Fine Dining',
    ftTier4: '4 Stars — Hospitality',
    ftTier3: '3 Stars — Komersial',
    ftFinishes: 'Surface Finish & PVD',
    ftColCompany: 'Perusahaan & Pustaka',
    ftCap: 'Kapasitas 60 Juta & 123 Mesin',
    ftInsights: 'Insights & Panduan Teknis',
    ftCareers: 'Karier & Talent Pool',
    ftColSales: 'Kontak Sales',
  },
};

const params = new URLSearchParams(window.location.search);
const initialTier = params.get('tier');
let activeTier = TIER_ORDER.includes(initialTier) ? initialTier : 'all';
let query = params.get('q') || '';
let currentLang = 'en';

if (query) {
  const sEl = document.getElementById('catalogSearch');
  if (sEl) sEl.value = query;
}

function getAllItems() {
  return TIER_ORDER.flatMap((k) => (DAELIM_CATALOG[k] ? DAELIM_CATALOG[k].items : []));
}

function renderTabs() {
  const tabsEl = document.getElementById('catalogTabs');
  const allTotal = getAllItems().length;
  const allBtn = `
    <button type="button" class="cat-tab ${!query && activeTier === 'all' ? 'is-active' : ''}" role="tab" aria-selected="${!query && activeTier === 'all'}" data-tier="all">
      <span>${I18N[currentLang].allLabel}</span>
      <span class="cat-count tabular">${allTotal}</span>
    </button>
  `;
  const tierBtns = TIER_ORDER.filter((k) => DAELIM_CATALOG[k])
    .map((k) => {
      const cat = DAELIM_CATALOG[k];
      const active = !query && activeTier === k;
      return `
        <button type="button" class="cat-tab ${active ? 'is-active' : ''}" role="tab" aria-selected="${active}" data-tier="${k}">
          <span>${cat.label}</span>
          <span class="cat-count tabular">${cat.count}</span>
        </button>
      `;
    })
    .join('');

  tabsEl.innerHTML = allBtn + tierBtns;
  tabsEl.querySelectorAll('[data-tier]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTier = btn.dataset.tier;
      query = '';
      document.getElementById('catalogSearch').value = '';
      const url = activeTier === 'all' ? '/products' : `/products?tier=${activeTier}`;
      window.history.replaceState({}, '', url);
      renderTabs();
      renderGrid();
    });
  });
}

function renderGrid() {
  let items = [];
  let label = '';
  const isId = currentLang === 'id';

  const unit = (n) => (isId ? 'model' : n === 1 ? 'model' : 'models');
  if (query.trim()) {
    const q = query.trim().toLowerCase();
    items = getAllItems().filter(
      (it) => it.name.toLowerCase().includes(q) || it.categoryLabel.toLowerCase().includes(q)
    );
    label = isId
      ? `Hasil pencarian "${query.trim()}" (${items.length} ${unit(items.length)})`
      : `Search results for "${query.trim()}" (${items.length} ${unit(items.length)})`;
  } else if (activeTier === 'all') {
    items = getAllItems();
    label = `${I18N[currentLang].allLabel} — 5 Stars, 4 Stars & 3 Stars (${items.length} ${unit(items.length)})`;
  } else {
    const cat = DAELIM_CATALOG[activeTier];
    items = cat ? cat.items : [];
    label = isId
      ? `Koleksi Flatware ${cat.label} (${items.length} ${unit(items.length)})`
      : `${cat.label} Flatware (${items.length} ${unit(items.length)})`;
  }

  document.getElementById('catalogCountLabel').textContent = label;
  const grid = document.getElementById('catalogGrid');

  if (!items.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;color:#525e70;">${
      isId
        ? `Tidak ada pola flatware yang cocok dengan "${query.trim()}". Coba "Batavia", "Beatrix", "Cassiopeia", atau "Armesh".`
        : `No flatware pattern matched "${query.trim()}". Try "Batavia", "Beatrix", "Cassiopeia", or "Armesh".`
    }</p>`;
    return;
  }

  grid.innerHTML = items
    .map(
      (it, i) => `
        <button type="button" class="product-card" data-prod-idx="${i}">
          <div class="product-thumb">
            <img src="${it.image}" alt="bella cuisine ${it.name} (${it.categoryLabel} Flatware)" class="product-img" width="960" height="640" loading="${i < 8 ? 'eager' : 'lazy'}" ${i < 4 ? 'fetchpriority="high"' : ''} decoding="async" />
          </div>
          <div class="product-meta">
            <span class="product-name">${it.name}</span>
            <span class="product-cat">bella cuisine · ${it.categoryLabel}</span>
          </div>
        </button>
      `
    )
    .join('');

  grid.querySelectorAll('[data-prod-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const prod = items[Number(btn.dataset.prodIdx)];
      if (prod) openProductModal(prod);
    });
  });
}

function openProductModal(prod) {
  const backdrop = document.getElementById('modalBackdrop');
  const title = document.getElementById('modalTitle');
  const body = document.getElementById('modalBody');
  const isId = currentLang === 'id';
  const waText = encodeURIComponent(
    isId
      ? `Halo Sales PT Daelim Indonesia, saya ingin menanyakan pola flatware bella cuisine: ${prod.name} (${prod.categoryLabel}).`
      : `Hello PT Daelim Indonesia Sales, I would like to inquire about bella cuisine flatware pattern: ${prod.name} (${prod.categoryLabel}).`
  );

  title.textContent = `bella cuisine ${prod.name} — ${prod.categoryLabel}`;
  body.innerHTML = `
    <div class="modal-grid-2" style="align-items:center;">
      <div style="background:#ffffff;border:1px solid #dce2ea;border-radius:4px;overflow:hidden;">
        <img src="${prod.image}" alt="bella cuisine ${prod.name}" style="width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;" />
      </div>
      <div>
        <img src="/assets/bella-cuisine-dark.png" alt="bella cuisine KOREA" style="height:24px;width:auto;margin-bottom:12px;" />
        <h4 style="margin:0 0 10px;font-size:22px;font-weight:600;font-family:var(--font-heading);">${prod.name} · ${prod.categoryLabel}</h4>
        <p style="margin:0 0 18px;font-size:15px;color:#525e70;line-height:1.62;">
          ${
            isId
              ? 'Diproduksi langsung oleh PT Daelim Indonesia (Plant Cikarang) di bawah merek resmi bersertifikat SNI 8753:2020 <strong>bella cuisine</strong> dengan material food-grade SUS 304 (18/10) atau SUS 430 (18/0) serta opsi pisau SUS 420 stamped maupun hot-forged. Tersedia dalam finishing Mirror, Brushed, Antique, Sand Blasted, PVD, maupun Powder Coating.'
              : 'Manufactured by PT Daelim Indonesia (Cikarang Plant) under our official SNI 8753:2020 certified <strong>bella cuisine</strong> brand in food-grade SUS 304 (18/10) or SUS 430 (18/0) with SUS 420 stamped or hot-forged knife options. Available in Mirror, Brushed, Antique, Sand Blasted, PVD, or Powder Coating finishes.'
          }
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          <button type="button" class="btn" id="prodRfqBtn"><span>${isId ? 'Ajukan Penawaran Sales' : 'Request Sales Quote'}</span></button>
          <a href="${COMPANY.whatsappUrl}?text=${waText}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark"><span>${isId ? 'Chat WhatsApp Sales' : 'Chat WhatsApp Sales'}</span></a>
        </div>
      </div>
    </div>
  `;

  document.getElementById('prodRfqBtn').addEventListener('click', () => {
    openModal(
      'rfq',
      isId
        ? `Permintaan Penawaran bella cuisine: ${prod.name} (${prod.categoryLabel})`
        : `bella cuisine Flatware Inquiry: ${prod.name} (${prod.categoryLabel})`
    );
  });
  backdrop.hidden = false;
  document.body.style.overflow = 'hidden';
}

function openModal(type, prefill = '') {
  const backdrop = document.getElementById('modalBackdrop');
  const title = document.getElementById('modalTitle');
  const body = document.getElementById('modalBody');
  const isId = currentLang === 'id';

  if (type === 'finishes') {
    title.textContent = isId
      ? 'Finishing Permukaan, PVD Coating & Powder Coating'
      : 'Surface Finishes, PVD Coating & Powder Coating';
    body.innerHTML = `
      <p style="margin-top:0;color:#525e70;">${
        isId
          ? 'PT Daelim Indonesia Plant Cikarang — Kapasitas PVD bulanan: <strong>308.000 – 330.000 pcs</strong>.'
          : 'PT Daelim Indonesia Cikarang Plant — PVD monthly capacity: <strong>308,000 – 330,000 pcs</strong>.'
      }</p>
      <h4 style="margin:20px 0 12px;">${isId ? '4 Standar Poles Mekanis' : 'Mechanical Surface Finishes'}</h4>
      <div class="modal-grid-2">
        ${SURFACE_FINISHES.map((f) => `<div class="modal-card"><h4>${f.name}</h4><p>${isId && f.desc_id ? f.desc_id : f.desc}</p></div>`).join('')}
      </div>
      <h4 style="margin:20px 0 12px;">${isId ? 'Koleksi Warna PVD' : 'PVD Color Collection'}</h4>
      <div class="pvd-ledger" style="margin-bottom:22px;">
        ${PVD_COLORS.map(
          (p) => `
            <div class="pvd-ledger-row">
              <div class="pvd-ledger-head">
                <strong>${p.name}</strong>
                <span>${isId && p.spec_id ? p.spec_id : p.spec}</span>
              </div>
              <p>${isId && p.desc_id ? p.desc_id : p.desc}</p>
            </div>
          `
        ).join('')}
      </div>
      <div class="modal-card" style="background:#f6f7f9;">
        <h4>${isId ? 'Kombinasi Powder Coating + PVD' : 'Powder Coating + PVD Combination'}</h4>
        <p>${
          isId
            ? 'Pelapisan powder coating pada gagang menambah perlindungan tahan gores dan aus. Dipadukan dengan PVD vakum, menghadirkan koleksi flatware dua warna untuk layanan hotel dan retail harian.'
            : 'Handle powder coating adds durable protection against scratches and wear. Combined with vacuum PVD coating, it enables two-tone hospitality and retail flatware built for daily commercial service.'
        }</p>
      </div>
    `;
  } else {
    title.textContent = isId ? 'Hubungi Sales PT Daelim Indonesia' : 'Contact PT Daelim Indonesia Sales';
    const waText = encodeURIComponent(
      prefill
        ? `${isId ? 'Halo Sales PT Daelim Indonesia,' : 'Hello PT Daelim Indonesia Sales,'} ${prefill}`
        : isId
          ? 'Halo Sales PT Daelim Indonesia, saya ingin meminta penawaran koleksi flatware.'
          : 'Hello PT Daelim Indonesia Sales, I would like to request a flatware quotation.'
    );
    body.innerHTML = `
      <p style="margin-top:0;color:#6b7280;font-size:14px;">WhatsApp: <strong><a href="${COMPANY.whatsappUrl}" target="_blank" rel="noopener noreferrer" style="color:#0a51bf;">${COMPANY.whatsappDisplay}</a></strong> · Email: <strong><a href="mailto:${COMPANY.email}" style="color:#0a51bf;">${COMPANY.email}</a></strong></p>
      <form class="modal-form" id="modalRfqForm">
        <div class="modal-grid-2" style="margin-bottom:0;">
          <div><label for="mName">${isId ? 'Nama Lengkap' : 'Full Name'}</label><input id="mName" name="name" autocomplete="name" required placeholder="${isId ? 'mis. Budi Santoso' : 'e.g. Budi Santoso'}" /></div>
          <div><label for="mComp">${isId ? 'Perusahaan' : 'Company'}</label><input id="mComp" name="company" autocomplete="organization" required placeholder="${isId ? 'mis. Hotel / Distributor / Brand' : 'e.g. Hotel / Distributor / Brand'}" /></div>
        </div>
        <div><label for="mContact">${isId ? 'Email atau WhatsApp' : 'Email or WhatsApp'}</label><input id="mContact" name="contact" autocomplete="email" required placeholder="${isId ? 'nama@perusahaan.com atau +62 812-xxxx-xxxx' : 'name@company.com or +62 812-xxxx-xxxx'}" /></div>
        <div><label for="mNotes">${isId ? 'Detail Kebutuhan' : 'Inquiry Details'}</label><textarea id="mNotes" name="notes" rows="3" required placeholder="${isId ? 'Nama pola, grade stainless (SUS 304 / 430), warna PVD, atau estimasi jumlah...' : 'Pattern name, stainless grade (SUS 304 / 430), PVD finish, or estimated volume...'}">${prefill}</textarea></div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          <button type="submit" class="btn"><span>${isId ? 'Kirim Permintaan Penawaran' : 'Send Sales Inquiry'}</span></button>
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
  document.getElementById('catalogSearch').placeholder = dict.searchPlaceholder;
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.lang === currentLang);
  });
  renderTabs();
  renderGrid();
}

document.getElementById('catalogSearch').addEventListener('input', (e) => {
  query = e.target.value;
  renderTabs();
  renderGrid();
});

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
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

renderTabs();
renderGrid();
try {
  const savedLang = localStorage.getItem('daelim_lang');
  if (savedLang && I18N[savedLang] && savedLang !== 'en') applyLang(savedLang);
} catch {
  // Ignore storage errors
}
