// Minimalist Commercial Flatware Motion Studio — Tight Architectural Gallery Bento
// Zero empty whitespace, zero slop badges, preserves floating cutlery choreography,
// macro camera zoom, 3D hover tilt, and live per-silhouette metallic/PVD shaders.

const SHOTS = [
  {
    id: 'trio',
    label: 'Set',
    label_id: 'Set',
    title: 'Balanced 3-piece silhouette',
    title_id: 'Siluet 3 bagian yang seimbang',
    sub: 'SUS 304 (18/10) spoon & fork paired with a hot-forged SUS 420 dinner knife.',
    sub_id: 'Sendok & garpu SUS 304 (18/10) dipadukan dengan pisau makan SUS 420 hot-forged.',
  },
  {
    id: 'spoon',
    label: 'Spoon',
    label_id: 'Sendok',
    title: 'Concave bowl mirror luster',
    title_id: 'Kilau cermin cekungan sendok',
    sub: 'Robotic buffing and final mirror polishing eliminate ripples inside the spoon bowl.',
    sub_id: 'Pemolesan robotik dan poles akhir menghilangkan gelombang di cekungan sendok.',
  },
  {
    id: 'fork',
    label: 'Fork',
    label_id: 'Garpu',
    title: 'Precision inner-tine bevels',
    title_id: 'Presisi sudut sela gigi garpu',
    sub: '5 full-automatic prong grinding lines finish every tine wall for refined mouthfeel.',
    sub_id: '5 lini prong grinding otomatis menghaluskan setiap dinding sela garpu agar nyaman digunakan.',
  },
  {
    id: 'knife',
    label: 'Knife',
    label_id: 'Pisau',
    title: 'Hot-forged bolster & edge',
    title_id: 'Bolster & bilah tempa panas (hot-forged)',
    sub: 'Drop-hammer forged bolster with double-side blade grinding and thermal annealing.',
    sub_id: 'Bolster tempa drop-hammer dengan pengasahan bilah dua sisi serta perlakuan panas annealing.',
  },
];

const FINISHES = [
  {
    id: 'mirror',
    label: 'Mirror',
    group: 'mechanical',
    meta: 'High-gloss stainless polish',
    meta_id: 'Poles kilau cermin penuh',
    desc: 'Reflective full-luster finish engineered for formal dining, 5-star banquet service, and classic tableware sets.',
    desc_id: 'Permukaan reflektif berkilau penuh untuk jamuan formal, layanan banquet hotel bintang 5, dan koleksi meja makan klasik.',
  },
  {
    id: 'brushed',
    label: 'Brushed',
    group: 'mechanical',
    meta: 'Directional satin matte',
    meta_id: 'Tekstur satin matte searah',
    desc: 'Fine linear grain texture with a contemporary matte sheen that reduces visible fingerprints during service.',
    desc_id: 'Tekstur serat linear halus dengan tampilan matte modern yang menyamarkan bekas sidik jari saat operasional.',
  },
  {
    id: 'antique',
    label: 'Antique',
    group: 'mechanical',
    meta: 'Refined muted finish',
    meta_id: 'Nuansa patina redup halus',
    desc: 'Smooth, toned surface treatment designed for understated, minimalist dining concepts.',
    desc_id: 'Perlakuan permukaan halus bernuansa klasik yang dirancang untuk konsep ruang makan modern dan minimalis.',
  },
  {
    id: 'sandblasted',
    label: 'Sand Blasted',
    group: 'mechanical',
    meta: 'Uniform micro-matte',
    meta_id: 'Tekstur micro-matte merata',
    desc: 'Evenly blasted matte texture delivering tactile warmth and subdued glare under restaurant lighting.',
    desc_id: 'Tekstur matte lembut dan merata yang nyaman digenggam serta meredam pantulan silau lampu restoran.',
  },
  {
    id: 'gold',
    label: 'PVD Gold',
    group: 'pvd',
    meta: 'Titanium Nitride · 308K–330K pcs/mo',
    meta_id: 'Titanium Nitrida · 308K–330K pcs/bln',
    desc: 'Vacuum-deposited gold finish engineered for high-traffic hotel banquets and fine dining.',
    desc_id: 'Pelapisan emas vakum yang dirancang tahan pakai untuk banquet hotel berfrekuensi tinggi dan fine dining.',
  },
  {
    id: 'rosegold',
    label: 'PVD Rose Gold',
    group: 'pvd',
    meta: 'Copper-Gold Alloy · 308K–330K pcs/mo',
    meta_id: 'Paduan Tembaga-Emas · 308K–330K pcs/bln',
    desc: 'Warm rose-metallic hue bonded at the molecular level for lasting color uniformity.',
    desc_id: 'Nuansa metalik rose-gold hangat yang terikat secara molekuler untuk keseragaman warna jangka panjang.',
  },
  {
    id: 'black',
    label: 'PVD Black',
    group: 'pvd',
    meta: 'Deep Obsidian · 308K–330K pcs/mo',
    meta_id: 'Hitam Obsidian · 308K–330K pcs/bln',
    desc: 'Contemporary dark metallic coating offering elevated scratch resistance for modern dining.',
    desc_id: 'Lapisan metalik gelap kontemporer dengan ketahanan gores tinggi untuk konsep meja makan modern.',
  },
  {
    id: 'champagne',
    label: 'PVD Champagne',
    group: 'pvd',
    meta: 'Soft Champagne · 308K–330K pcs/mo',
    meta_id: 'Champagne Lembut · 308K–330K pcs/bln',
    desc: 'Restrained pale-gold tone balancing subtle warmth with everyday commercial durability.',
    desc_id: 'Rona emas pucat yang lembut, memadukan kesan hangat elegan dengan daya tahan pencucian komersial harian.',
  },
];

const SHOT_INTERVAL_MS = 4800;

export function initFlatwareStudio() {
  const root = document.getElementById('flatwareStudio');
  if (!root) return;

  let activeShotIdx = 0;
  let activeFinishId = FINISHES[0].id;
  let userInteracted = false;
  let studioLang = 'en';
  try {
    const saved = localStorage.getItem('daelim_lang');
    if (saved === 'id' || saved === 'en') studioLang = saved;
  } catch {
    // Ignore storage access errors
  }
  let timer = null;
  let isHovered = false;
  let inView = true;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const isIdInit = studioLang === 'id';
  const mechanicalFinishes = FINISHES.filter((f) => f.group === 'mechanical');
  const pvdFinishes = FINISHES.filter((f) => f.group === 'pvd');

  const renderSwatchTile = (f) => {
    const isAct = f.id === activeFinishId;
    const barClass = f.group === 'pvd' ? `pvd-metal-bar is-${f.id}` : `finish-metal-bar is-${f.id}`;
    return `
      <button type="button" class="swatch-tile ${isAct ? 'is-active' : ''}" data-finish="${f.id}" aria-pressed="${isAct}">
        <span class="swatch-tile-bar ${barClass}" aria-hidden="true"></span>
        <span class="swatch-tile-name">${f.label}</span>
      </button>
    `;
  };

  root.innerHTML = `
    <div class="cutlery-studio" id="cutleryStudio" data-shot="trio" data-finish="mirror">
      <svg class="cutlery-svg-defs" aria-hidden="true" focusable="false">
        <defs>
          <filter id="daelim-finish-brushed" color-interpolation-filters="sRGB" x="0%" y="0%" width="100%" height="100%">
            <feComponentTransfer in="SourceGraphic" result="base">
              <feFuncR type="linear" slope="0.82" intercept="0.11" />
              <feFuncG type="linear" slope="0.82" intercept="0.11" />
              <feFuncB type="linear" slope="0.82" intercept="0.11" />
            </feComponentTransfer>
            <feTurbulence type="fractalNoise" baseFrequency="0.014 0.55" numOctaves="2" seed="3" result="grainRaw" />
            <feColorMatrix type="saturate" values="0" in="grainRaw" result="grainMono" />
            <feComponentTransfer in="grainMono" result="grainSoft">
              <feFuncR type="linear" slope="0.22" intercept="0.39" />
              <feFuncG type="linear" slope="0.22" intercept="0.39" />
              <feFuncB type="linear" slope="0.22" intercept="0.39" />
            </feComponentTransfer>
            <feBlend in="base" in2="grainSoft" mode="overlay" result="textured" />
            <feComposite in="textured" in2="SourceAlpha" operator="in" />
          </filter>

          <filter id="daelim-finish-antique" color-interpolation-filters="sRGB" x="0%" y="0%" width="100%" height="100%">
            <feComponentTransfer in="SourceGraphic" result="base">
              <feFuncR type="linear" slope="0.80" intercept="0.08" />
              <feFuncG type="linear" slope="0.80" intercept="0.08" />
              <feFuncB type="linear" slope="0.80" intercept="0.08" />
            </feComponentTransfer>
            <feTurbulence type="fractalNoise" baseFrequency="0.032" numOctaves="4" seed="7" result="patinaRaw" />
            <feColorMatrix type="saturate" values="0" in="patinaRaw" result="patinaMono" />
            <feComponentTransfer in="patinaMono" result="patinaSoft">
              <feFuncR type="linear" slope="0.34" intercept="0.33" />
              <feFuncG type="linear" slope="0.34" intercept="0.33" />
              <feFuncB type="linear" slope="0.34" intercept="0.33" />
            </feComponentTransfer>
            <feBlend in="base" in2="patinaSoft" mode="overlay" result="mottled" />
            <feColorMatrix type="matrix" in="mottled" values="1.02 0 0 0 0  0 1.00 0 0 0  0 0 0.96 0 0  0 0 0 1 0" result="warmPewter" />
            <feComposite in="warmPewter" in2="SourceAlpha" operator="in" />
          </filter>

          <filter id="daelim-finish-sandblasted" color-interpolation-filters="sRGB" x="0%" y="0%" width="100%" height="100%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="0.4" result="diffused" />
            <feComponentTransfer in="diffused" result="matteBase">
              <feFuncR type="linear" slope="0.68" intercept="0.20" />
              <feFuncG type="linear" slope="0.68" intercept="0.20" />
              <feFuncB type="linear" slope="0.68" intercept="0.20" />
            </feComponentTransfer>
            <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" seed="11" result="sandRaw" />
            <feColorMatrix type="saturate" values="0" in="sandRaw" result="sandMono" />
            <feComponentTransfer in="sandMono" result="sandSoft">
              <feFuncR type="linear" slope="0.16" intercept="0.42" />
              <feFuncG type="linear" slope="0.16" intercept="0.42" />
              <feFuncB type="linear" slope="0.16" intercept="0.42" />
            </feComponentTransfer>
            <feBlend in="matteBase" in2="sandSoft" mode="overlay" result="frosted" />
            <feComposite in="frosted" in2="SourceAlpha" operator="in" />
          </filter>
        </defs>
      </svg>

      <div class="cutlery-bento">
        <div class="cutlery-stage" id="cutleryStage">
          <div class="cutlery-camera" id="cutleryCamera">
            <div class="cutlery-trio">
              <button type="button" class="cutlery-piece piece-knife" data-pick-shot="3" aria-label="Focus dinner knife">
                <img src="/assets/studio/knife.png" alt="Mirror-polished stainless steel dinner knife" width="135" height="1248" decoding="async" />
              </button>
              <button type="button" class="cutlery-piece piece-fork" data-pick-shot="2" aria-label="Focus dinner fork">
                <img src="/assets/studio/fork.png" alt="Mirror-polished stainless steel dinner fork" width="167" height="1248" decoding="async" />
              </button>
              <button type="button" class="cutlery-piece piece-spoon" data-pick-shot="1" aria-label="Focus dinner spoon">
                <img src="/assets/studio/spoon.png" alt="Mirror-polished stainless steel dinner spoon" width="232" height="1248" decoding="async" />
              </button>
            </div>
          </div>

          <div class="cutlery-shot-dock" role="tablist" aria-label="Cutlery camera angles">
            ${SHOTS.map(
              (s, i) => `
                <button type="button" class="cutlery-dock-btn ${i === 0 ? 'is-active' : ''}" role="tab" aria-selected="${i === 0}" data-shot-idx="${i}">
                  <span class="cutlery-dock-lbl">${isIdInit ? s.label_id : s.label}</span>
                  <span class="cutlery-dock-bar" aria-hidden="true"><span class="cutlery-progress"></span></span>
                </button>
              `
            ).join('')}
          </div>
        </div>

        <aside class="cutlery-inspector" aria-label="Surface finish selector">
          <div class="cutlery-readout" aria-live="polite">
            <h3 class="stripe-lead cutlery-stripe-lead">
              <span class="stripe-ink" id="cutleryReadoutTitle">${FINISHES[0].label}.</span>
              <span class="stripe-muted" id="cutleryReadoutMeta">${isIdInit ? FINISHES[0].meta_id : FINISHES[0].meta}.</span>
            </h3>
            <p class="cutlery-readout-desc" id="cutleryReadoutDesc">${isIdInit ? FINISHES[0].desc_id : FINISHES[0].desc}</p>
          </div>

          <div class="cutlery-swatch-sections">
            <div class="cutlery-swatch-group">
              <div class="cutlery-panel-heading" id="cutleryMechHeading">${isIdInit ? 'Poles Mekanis' : 'Mechanical Polishing'}</div>
              <div class="swatch-grid">
                ${mechanicalFinishes.map(renderSwatchTile).join('')}
              </div>
            </div>

            <div class="cutlery-swatch-group">
              <div class="cutlery-panel-heading" id="cutleryPvdHeading">${isIdInit ? 'Pelapisan Vakum PVD' : 'Vacuum PVD Coating'}</div>
              <div class="swatch-grid">
                ${pvdFinishes.map(renderSwatchTile).join('')}
              </div>
            </div>
          </div>

          <div class="cutlery-shot-note" aria-live="polite">
            <p class="stripe-inline-p is-compact">
              <strong id="cutleryTitle">${isIdInit ? SHOTS[0].title_id : SHOTS[0].title}.</strong>
              <span id="cutlerySub">${isIdInit ? SHOTS[0].sub_id : SHOTS[0].sub}</span>
            </p>
          </div>
        </aside>
      </div>
    </div>
  `;

  const studio = document.getElementById('cutleryStudio');
  const stage = document.getElementById('cutleryStage');
  const camera = document.getElementById('cutleryCamera');
  const titleEl = document.getElementById('cutleryTitle');
  const subEl = document.getElementById('cutlerySub');
  const readoutMetaEl = document.getElementById('cutleryReadoutMeta');
  const readoutTitleEl = document.getElementById('cutleryReadoutTitle');
  const readoutDescEl = document.getElementById('cutleryReadoutDesc');
  const mechHeadingEl = document.getElementById('cutleryMechHeading');
  const pvdHeadingEl = document.getElementById('cutleryPvdHeading');
  const tabs = Array.from(root.querySelectorAll('.cutlery-dock-btn'));
  const swatchBtns = Array.from(root.querySelectorAll('.swatch-tile'));

  function syncActiveFinishCopy() {
    const finish = FINISHES.find((f) => f.id === activeFinishId) || FINISHES[0];
    const isId = studioLang === 'id';
    if (readoutMetaEl) readoutMetaEl.textContent = `${isId ? finish.meta_id : finish.meta}.`;
    if (readoutTitleEl) readoutTitleEl.textContent = `${finish.label}.`;
    if (readoutDescEl) readoutDescEl.textContent = isId ? finish.desc_id : finish.desc;
  }

  function syncStudioCopy() {
    const isId = studioLang === 'id';
    const shot = SHOTS[activeShotIdx];
    titleEl.textContent = `${isId ? shot.title_id : shot.title}.`;
    subEl.textContent = isId ? shot.sub_id : shot.sub;
    if (mechHeadingEl) mechHeadingEl.textContent = isId ? 'Poles Mekanis' : 'Mechanical Polishing';
    if (pvdHeadingEl) pvdHeadingEl.textContent = isId ? 'Pelapisan Vakum PVD' : 'Vacuum PVD Coating';

    tabs.forEach((btn, i) => {
      const lbl = btn.querySelector('.cutlery-dock-lbl');
      if (lbl && SHOTS[i]) lbl.textContent = isId ? SHOTS[i].label_id : SHOTS[i].label;
    });

    syncActiveFinishCopy();
  }

  function setShot(idx) {
    activeShotIdx = ((idx % SHOTS.length) + SHOTS.length) % SHOTS.length;
    const shot = SHOTS[activeShotIdx];
    const isId = studioLang === 'id';
    studio.dataset.shot = shot.id;
    titleEl.textContent = `${isId ? shot.title_id : shot.title}.`;
    subEl.textContent = isId ? shot.sub_id : shot.sub;

    tabs.forEach((btn, i) => {
      const isAct = i === activeShotIdx;
      btn.classList.remove('is-active');
      btn.setAttribute('aria-selected', String(isAct));
      if (isAct) {
        void btn.offsetWidth;
        btn.classList.add('is-active');
      }
    });
  }

  function setFinish(id) {
    const finish = FINISHES.find((f) => f.id === id) || FINISHES[0];
    activeFinishId = finish.id;
    studio.dataset.finish = finish.id;
    syncActiveFinishCopy();
    swatchBtns.forEach((btn) => {
      const isAct = btn.dataset.finish === finish.id;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });
  }

  function stopAuto() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    studio.classList.add('is-paused');
  }

  function startAuto() {
    if (reducedMotion || userInteracted || isHovered || !inView) return;
    if (timer) clearInterval(timer);
    studio.classList.remove('is-paused');
    timer = setInterval(() => setShot(activeShotIdx + 1), SHOT_INTERVAL_MS);
  }

  tabs.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      userInteracted = true;
      stopAuto();
      setShot(Number(e.currentTarget.dataset.shotIdx));
    });
  });

  root.querySelectorAll('[data-pick-shot]').forEach((piece) => {
    piece.addEventListener('click', (e) => {
      userInteracted = true;
      stopAuto();
      setShot(Number(e.currentTarget.dataset.pickShot));
    });
  });

  swatchBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      setFinish(e.currentTarget.dataset.finish);
    });
  });

  window.addEventListener('daelim:langchange', (e) => {
    studioLang = e.detail && e.detail.lang === 'id' ? 'id' : 'en';
    syncStudioCopy();
  });

  stage.addEventListener('mouseenter', () => {
    isHovered = true;
    stopAuto();
  });
  stage.addEventListener('mouseleave', () => {
    isHovered = false;
    camera.style.setProperty('--tilt-x', '0deg');
    camera.style.setProperty('--tilt-y', '0deg');
    startAuto();
  });

  if (finePointer && !reducedMotion) {
    stage.addEventListener('mousemove', (e) => {
      const r = stage.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      camera.style.setProperty('--tilt-x', `${(-ny * 3.2).toFixed(2)}deg`);
      camera.style.setProperty('--tilt-y', `${(nx * 4.2).toFixed(2)}deg`);
    });
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries) => {
        inView = entries[0].isIntersecting;
        if (inView) startAuto();
        else stopAuto();
      },
      { threshold: 0.1 }
    ).observe(studio);
  }

  if (reducedMotion) studio.classList.add('is-paused');
  else startAuto();
}
