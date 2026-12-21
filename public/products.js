import { COMPANY, SURFACE_FINISHES, PVD_COLORS } from './data.js?v=202714';
import { DAELIM_CATALOG } from './catalog-data.js?v=202714';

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
    finishesBtn: 'Surface Finishes & PVD Specifications',
    ctaTitle: 'Need samples, custom molds, or volume pricing?',
    ctaSub: 'Connect directly with our sales team for bella cuisine 5-Star, 4-Star, or 3-Star quotations, PVD finishes, or custom OEM back-stamping.',
    ctaSales: 'Request Sales Quote',
    ctaWa: 'WhatsApp +62 851-2151-5217',
    allLabel: 'All bella cuisine',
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
    pageSub: '35 pola sendok, garpu, dan pisau stainless steel merek bella cuisine kategori 5 Stars, 4 Stars, dan 3 Stars (SUS 304, SUS 430 & SUS 420).',
    searchPlaceholder: 'Cari pola (mis. Batavia, Beatrix)...',
    finishesBtn: 'Spesifikasi Surface Finish & PVD',
    ctaTitle: 'Butuh sampel, cetakan khusus, atau penawaran volume?',
    ctaSub: 'Hubungi langsung tim sales kami untuk penawaran bella cuisine 5 Stars, 4 Stars, 3 Stars, pilihan warna PVD, atau OEM back-stamping.',
    ctaSales: 'Ajukan Penawaran Sales',
    ctaWa: 'WhatsApp +62 851-2151-5217',
    allLabel: 'Semua bella cuisine',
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

  if (query.trim()) {
    const q = query.trim().toLowerCase();
    items = getAllItems().filter(
      (it) => it.name.toLowerCase().includes(q) || it.categoryLabel.toLowerCase().includes(q)
    );
    label = `Search results for "${query.trim()}" (${items.length} models)`;
  } else if (activeTier === 'all') {
    items = getAllItems();
    label = `${I18N[currentLang].allLabel} — 5 Stars, 4 Stars & 3 Stars (${items.length} models)`;
  } else {
    const cat = DAELIM_CATALOG[activeTier];
    items = cat ? cat.items : [];
    label = `${cat.label} Flatware (${items.length} models)`;
  }

  document.getElementById('catalogCountLabel').textContent = label;
  const grid = document.getElementById('catalogGrid');

  if (!items.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;color:#525e70;">No flatware pattern matched "${query.trim()}". Try "Batavia", "Beatrix", "Cassiopeia", or "Armesh".</p>`;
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
  const waText = encodeURIComponent(
    `Hello PT Daelim Indonesia Sales, I would like to inquire about bella cuisine flatware pattern: ${prod.name} (${prod.categoryLabel}).`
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
          Manufactured by PT Daelim Indonesia (Cikarang Plant) under our official SNI 8753:2020 certified <strong>bella cuisine</strong> brand in food-grade SUS 304 (18/10) or SUS 430 (18/0) with SUS 420 stamped or hot-forged knife options. Available in Mirror, Brushed, Antique, Sand Blasted, PVD, or Powder Coating finishes.
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          <button type="button" class="btn" id="prodRfqBtn"><span>Request Sales Quote</span></button>
          <a href="${COMPANY.whatsappUrl}?text=${waText}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark"><span>Chat WhatsApp Sales</span></a>
        </div>
      </div>
    </div>
  `;

  document.getElementById('prodRfqBtn').addEventListener('click', () => {
    openModal('rfq', `bella cuisine Flatware Inquiry: ${prod.name} (${prod.categoryLabel})`);
  });
  backdrop.hidden = false;
  document.body.style.overflow = 'hidden';
}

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
  } else {
    title.textContent = 'Contact PT Daelim Indonesia Sales';
    const waText = encodeURIComponent(
      prefill
        ? `Hello PT Daelim Indonesia Sales, ${prefill}`
        : 'Hello PT Daelim Indonesia Sales, I would like to request a flatware quotation.'
    );
    body.innerHTML = `
      <p style="margin-top:0;color:#525e70;">Jl. Jababeka Raya No.6, Cikarang Utara, Bekasi 17530 · WhatsApp: <strong><a href="${COMPANY.whatsappUrl}" target="_blank" rel="noopener noreferrer" style="color:#0a51bf;">${COMPANY.whatsappDisplay}</a></strong> · Email: <strong><a href="mailto:${COMPANY.email}" style="color:#0a51bf;">${COMPANY.email}</a></strong></p>
      <form class="modal-form" id="modalRfqForm">
        <div class="modal-grid-2" style="margin-bottom:0;">
          <div><label for="mName">Full Name &amp; Role</label><input id="mName" name="name" autocomplete="name" required placeholder="e.g. Procurement Director" /></div>
          <div><label for="mComp">Company &amp; Country</label><input id="mComp" name="company" autocomplete="organization" required placeholder="e.g. Hospitality Group (USA / EU / ID)" /></div>
        </div>
        <div class="modal-grid-2" style="margin-bottom:0;">
          <div>
            <label for="mGrade">Stainless Grade</label>
            <select id="mGrade" name="grade">
              <option>SUS 304 (18/10) — Bj TK D 304</option>
              <option>SUS 430 (18/0) — Bj TK D 430</option>
              <option>SUS 420 (Knife) — Bj TK D 420</option>
            </select>
          </div>
          <div>
            <label for="mFinish">Finish / Coating</label>
            <select id="mFinish" name="finish">
              <option>Mirror / Brushed / Antique / Sand Blasted</option>
              <option>PVD Coating (Gold / Rose Gold / Black / Champagne)</option>
              <option>Powder Coating + PVD Combo</option>
            </select>
          </div>
        </div>
        <div><label for="mNotes">Volume &amp; Specification Notes</label><textarea id="mNotes" name="notes" rows="3" placeholder="Estimated order volume (pcs), star tier, stamped or hot forged knife, custom molds...">${prefill}</textarea></div>
        <div style="display:flex;flex-wrap:wrap;gap:12px;">
          <button type="submit" class="btn"><span>Send Sales Inquiry</span></button>
          <a href="${COMPANY.whatsappUrl}?text=${waText}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark"><span>Chat via WhatsApp</span></a>
        </div>
        <div id="modalFeedback" class="modal-feedback" hidden></div>
      </form>
    `;
    const form = document.getElementById('modalRfqForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const fb = document.getElementById('modalFeedback');
      fb.hidden = false;
      fb.textContent = `Inquiry received — Thank you, ${fd.get('name')} (${fd.get('company')}). Our sales team (${COMPANY.email}) will respond shortly.`;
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
