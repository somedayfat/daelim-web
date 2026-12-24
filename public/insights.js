// Shared Insights Hub & Long-Form Article UX Engine (Runway.com Reading Experience)
(function initInsightsUX() {
  // 1. Adaptive Header on Transparent Dark Article Cover Hero
  const header = document.getElementById('siteHeader');
  if (header && header.classList.contains('is-transparent-hero')) {
    const syncHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 56);
    };
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  // 2. Reading Progress Bar (Articles)
  const progressBar = document.getElementById('readingProgress');
  const articleEl = document.querySelector('.article-prose');
  if (progressBar && articleEl) {
    const syncProgress = () => {
      const rect = articleEl.getBoundingClientRect();
      const total = Math.max(1, articleEl.offsetHeight - window.innerHeight * 0.55);
      const passed = Math.max(0, -rect.top + 120);
      const pct = Math.min(100, Math.max(0, (passed / total) * 100));
      progressBar.style.width = `${pct.toFixed(1)}%`;
    };
    syncProgress();
    window.addEventListener('scroll', syncProgress, { passive: true });
    window.addEventListener('resize', syncProgress, { passive: true });
  }

  // 3. Auto-Populate Sticky TOC & Mobile TOC + Live Scrollspy (Articles)
  const headings = Array.from(document.querySelectorAll('.article-prose h2[id]'));
  const desktopToc = document.getElementById('articleTocList');
  const mobileToc = document.getElementById('mobileTocList');
  if (headings.length && (desktopToc || mobileToc)) {
    const markup = headings
      .map((h) => `<li><a href="#${h.id}" class="toc-link" data-toc-id="${h.id}">${h.textContent.trim()}</a></li>`)
      .join('');
    if (desktopToc) desktopToc.innerHTML = markup;
    if (mobileToc) mobileToc.innerHTML = markup;

    const allLinks = Array.from(document.querySelectorAll('.toc-link'));
    const setActive = (id) => {
      allLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.tocId === id));
    };
    setActive(headings[0].id);

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          if (visible.length) {
            setActive(visible[0].target.id);
          }
        },
        { rootMargin: '-96px 0px -65% 0px', threshold: 0 }
      );
      headings.forEach((h) => io.observe(h));
    }

    // Close mobile TOC details when an anchor is clicked
    if (mobileToc) {
      mobileToc.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          const det = mobileToc.closest('details');
          if (det) det.open = false;
        });
      });
    }
  }

  // 4. Share Link & Copyable Spec Snippet Buttons (Articles)
  const copyLinkBtn = document.getElementById('shareCopyLink');
  const copyStatus = document.getElementById('shareCopyStatus');
  if (copyLinkBtn) {
    copyLinkBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        if (copyStatus) {
          copyStatus.textContent = 'Tautan disalin ✓';
          setTimeout(() => { copyStatus.textContent = ''; }, 2400);
        }
      } catch {
        if (copyStatus) copyStatus.textContent = window.location.href;
      }
    });
  }

  document.querySelectorAll('[data-copy-spec]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const box = btn.closest('.spec-callout');
      const text = box?.querySelector('.spec-callout-body')?.textContent?.trim();
      if (!text) return;
      const orig = btn.textContent;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = 'Tersalin ✓';
        setTimeout(() => { btn.textContent = orig; }, 2000);
      } catch {
        btn.textContent = orig;
      }
    });
  });

  // 5. Insights Hub Filtering & Search (/insights)
  const hubTabs = Array.from(document.querySelectorAll('[data-hub-cat]'));
  const hubCards = Array.from(document.querySelectorAll('[data-article-cat]'));
  const hubSearch = document.getElementById('hubSearchInput');
  const hubEmpty = document.getElementById('hubEmptyState');
  const featuredSection = document.getElementById('hubFeatured');

  if (hubTabs.length && hubCards.length) {
    let activeCat = 'all';
    let q = '';

    const applyFilter = () => {
      let visibleCount = 0;
      const term = q.trim().toLowerCase();
      const isDefault = activeCat === 'all' && !term;

      if (featuredSection) {
        featuredSection.hidden = !isDefault;
      }

      hubCards.forEach((card) => {
        const cat = card.dataset.articleCat || '';
        const text = card.textContent.toLowerCase();
        const matchCat = activeCat === 'all' || cat === activeCat;
        const matchText = !term || text.includes(term);
        const show = matchCat && matchText;
        card.hidden = !show;
        if (show) visibleCount += 1;
      });

      if (hubEmpty) hubEmpty.hidden = visibleCount > 0;
    };

    hubTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        activeCat = tab.dataset.hubCat;
        hubTabs.forEach((t) => {
          const isAct = t.dataset.hubCat === activeCat;
          t.classList.toggle('is-active', isAct);
          t.setAttribute('aria-selected', String(isAct));
        });
        applyFilter();
      });
    });

    if (hubSearch) {
      hubSearch.addEventListener('input', (e) => {
        q = e.target.value;
        applyFilter();
      });
    }
  }

  // 6. Bilingual EN/ID UI Support on Insights Hub
  const HUB_I18N = {
    en: {
      navCatalog: 'Catalog',
      navManufacturing: 'Manufacturing',
      navInsights: 'Insights',
      navCareers: 'Careers',
      navLocations: 'Contact',
      navContact: 'Contact Sales',
      hubEyebrow: 'Technical Library · Cikarang Plant',
      hubTitle: 'Manufacturing Insights & Buyer Guides',
      hubSub: 'Verified metallurgy references, SNI 8753:2020 compliance briefs, PVD coating specifications, and factory-direct flatware procurement guides from PT Daelim Indonesia.',
      tabAll: 'All Guides',
      tabMfg: 'Manufacturing & OEM',
      tabMetal: 'Metallurgy & SNI',
      tabHosp: 'Hospitality & PVD',
      searchPh: 'Search topic (e.g. SUS 304, PVD, SNI)...',
      featuredLabel: 'Featured Procurement Guide',
      prismTitle: 'Move forward with confidence.',
      prismSub: 'Partner directly with our Cikarang plant for 5-Star hospitality rollouts, private-label OEM manufacturing, and SNI 8753:2020 certified retail flatware.',
      prismBtn: 'Contact sales',
      prismBtn2: 'Browse 35 Catalog Models',
      ftTagline: 'Precision flatware manufacturing for the world’s finest tables.',
      ftColCatalog: 'Catalog & Solutions',
      ftAllModels: 'All 35 Flatware Models',
      ftTier5: '5-Star Fine Dining',
      ftTier4: '4-Star Hospitality',
      ftTier3: '3-Star Commercial',
      ftFinishes: 'Finishes & PVD Coating',
      ftColCompany: 'Library & Company',
      ftCap: '60M Capacity & 123 Machines',
      ftCert: 'ISO 9001:2015 & SNI 8753:2020',
      ftInsights: 'Insights & Buyer Guides',
      ftCareers: 'Careers & Talent Pool',
      ftColSales: 'Direct Sales',
      ftLocations: 'Cikarang Plant & Jakarta Showroom',
    },
    id: {
      navCatalog: 'Katalog',
      navManufacturing: 'Manufaktur',
      navInsights: 'Insights',
      navCareers: 'Karier',
      navLocations: 'Kontak',
      navContact: 'Hubungi Sales',
      hubEyebrow: 'Pustaka Teknis · Plant Cikarang',
      hubTitle: 'Insights & Panduan Teknis Flatware',
      hubSub: 'Referensi manufaktur resmi PT Daelim Indonesia seputar pengadaan langsung pabrik sendok stainless steel, metalurgi SUS 304/430/420, sertifikasi SNI 8753:2020, serta standar hotel bintang 5 dan PVD Coating.',
      tabAll: 'Semua Panduan',
      tabMfg: 'Manufaktur & OEM',
      tabMetal: 'Metalurgi & SNI',
      tabHosp: 'Hospitality & PVD',
      searchPh: 'Cari topik (mis. SUS 304, PVD, SNI)...',
      featuredLabel: 'Panduan Utama Pengadaan',
      prismTitle: 'Melangkah maju dengan kepastian.',
      prismSub: 'Bermitra langsung dengan pabrik Cikarang kami untuk pengadaan hotel bintang 5, manufaktur OEM, serta koleksi flatware retail bersertifikat SNI 8753:2020.',
      prismBtn: 'Hubungi sales',
      prismBtn2: 'Lihat 35 Model Katalog',
      ftTagline: 'Manufaktur flatware presisi untuk meja makan terbaik dunia.',
      ftColCatalog: 'Katalog & Solusi',
      ftAllModels: 'Semua 35 Model Flatware',
      ftTier5: '5 Stars — Fine Dining',
      ftTier4: '4 Stars — Hospitality',
      ftTier3: '3 Stars — Komersial',
      ftFinishes: 'Finishes & PVD Coating',
      ftColCompany: 'Pustaka & Perusahaan',
      ftCap: 'Kapasitas & 123 Mesin',
      ftCert: 'ISO 9001:2015 & SNI 8753:2020',
      ftInsights: 'Insights & Panduan Teknis',
      ftCareers: 'Karier & Talent Pool',
      ftColSales: 'Kontak Langsung',
      ftLocations: 'Plant Cikarang & Showroom Jakarta',
    },
  };

  const langBtns = Array.from(document.querySelectorAll('.lang-btn[data-hub-lang]'));
  if (langBtns.length) {
    const applyHubLang = (lang) => {
      const next = HUB_I18N[lang] ? lang : 'id';
      const dict = HUB_I18N[next];
      try {
        localStorage.setItem('daelim_lang', next);
      } catch {
        // Ignore storage errors
      }
      document.documentElement.lang = next;
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        if (dict[key]) el.textContent = dict[key];
      });
      if (hubSearch && dict.searchPh) hubSearch.placeholder = dict.searchPh;
      langBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.hubLang === next));
    };
    langBtns.forEach((btn) => {
      btn.addEventListener('click', () => applyHubLang(btn.dataset.hubLang));
    });
    try {
      const saved = localStorage.getItem('daelim_lang');
      if (saved && HUB_I18N[saved]) applyHubLang(saved);
    } catch {
      // Ignore storage errors
    }
  }
})();
