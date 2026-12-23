// Minimalist Commercial Flatware Motion Studio
// Uses 3 studio-isolated photorealistic cutlery photographs (/assets/studio/*.jpg)
// blended seamlessly via full-stage color-grading + smooth GPU macro camera choreography

const SHOTS = [
  {
    id: 'trio',
    label: '01 · Set',
    label_id: '01 · Set',
    title: 'Balanced 3-piece silhouette',
    title_id: 'Siluet 3 bagian yang seimbang',
    sub: 'SUS 304 (18/10) spoon & fork paired with a hot-forged SUS 420 dinner knife.',
    sub_id: 'Sendok & garpu SUS 304 (18/10) dipadukan dengan pisau makan SUS 420 hot-forged.',
  },
  {
    id: 'spoon',
    label: '02 · Spoon',
    label_id: '02 · Sendok',
    title: 'Concave bowl mirror luster',
    title_id: 'Kilau cermin cekungan sendok',
    sub: 'Robotic buffing and final mirror polishing eliminate ripples inside the spoon bowl.',
    sub_id: 'Pemolesan robotik dan final mirror polishing menghilangkan gelombang di cekungan sendok.',
  },
  {
    id: 'fork',
    label: '03 · Fork',
    label_id: '03 · Garpu',
    title: 'Precision inner-tine bevels',
    title_id: 'Presisi sudut sela gigi garpu',
    sub: '5 full-automatic prong grinding lines finish every tine wall for refined mouthfeel.',
    sub_id: '5 lini prong grinding otomatis menghaluskan setiap dinding sela garpu agar nyaman digunakan.',
  },
  {
    id: 'knife',
    label: '04 · Knife',
    label_id: '04 · Pisau',
    title: 'Hot-forged bolster & edge',
    title_id: 'Bolster & bilah tempa panas (hot-forged)',
    sub: 'Drop-hammer forged bolster with double-side blade grinding and thermal annealing.',
    sub_id: 'Bolster tempa drop-hammer dengan pengasahan bilah dua sisi serta perlakuan panas annealing.',
  },
];

const FINISHES = [
  { id: 'mirror', label: 'Mirror', group: 'mechanical', note: 'Mirror · High-gloss formal shine', note_id: 'Mirror · Kilau cermin formal' },
  { id: 'brushed', label: 'Brushed', group: 'mechanical', note: 'Brushed · Directional linear satin matte', note_id: 'Brushed · Tekstur satin linear tahan sidik jari' },
  { id: 'antique', label: 'Antique', group: 'mechanical', note: 'Antique · Smooth vintage mottled patina', note_id: 'Antique · Permukaan patina klasik minimalis' },
  { id: 'sandblasted', label: 'Sand Blasted', group: 'mechanical', note: 'Sand Blasted · Uniform micro-matte surface', note_id: 'Sand Blasted · Permukaan micro-matte lembut' },
  { id: 'gold', label: 'PVD Gold', group: 'pvd', note: 'PVD Gold · Titanium-bonded warm gold', note_id: 'PVD Gold · Lapisan vakum titanium emas hangat' },
  { id: 'rosegold', label: 'PVD Rose Gold', group: 'pvd', note: 'PVD Rose Gold · Warm copper-gold alloy tone', note_id: 'PVD Rose Gold · Rona tembaga-emas molekuler' },
  { id: 'black', label: 'PVD Black', group: 'pvd', note: 'PVD Black · Deep obsidian metallic coating', note_id: 'PVD Black · Lapisan metalik hitam obsidian' },
  { id: 'champagne', label: 'PVD Champagne', group: 'pvd', note: 'PVD Champagne · Soft brushed pale-gold luster', note_id: 'PVD Champagne · Rona emas champagne lembut' },
];

const SHOT_INTERVAL_MS = 4800;

export function initFlatwareStudio() {
  const root = document.getElementById('flatwareStudio');
  if (!root) return;

  let activeShotIdx = 0;
  let activeFinishId = FINISHES[0].id;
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

  const mechanicalFinishes = FINISHES.filter((f) => f.group === 'mechanical');
  const pvdFinishes = FINISHES.filter((f) => f.group === 'pvd');
  const renderFinishBtn = (f, isActive) => `
                <button type="button" class="cutlery-finish-btn ${isActive ? 'is-active' : ''}" data-finish="${f.id}" aria-pressed="${isActive}">
                  ${f.label}
                </button>
              `;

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
      </div>

      <div class="cutlery-footer">
        <div class="cutlery-caption" aria-live="polite">
          <strong id="cutleryTitle">${studioLang === 'id' ? SHOTS[0].title_id : SHOTS[0].title}</strong>
          <span id="cutlerySub">${studioLang === 'id' ? SHOTS[0].sub_id : SHOTS[0].sub}</span>
          <span class="cutlery-finish-note" id="cutleryFinishNote">${studioLang === 'id' ? FINISHES[0].note_id : FINISHES[0].note}</span>
        </div>

        <div class="cutlery-bar">
          <div class="cutlery-tabs" role="tablist" aria-label="Cutlery macro shots">
            ${SHOTS.map(
              (s, i) => `
                <button type="button" class="cutlery-tab ${i === 0 ? 'is-active' : ''}" role="tab" aria-selected="${i === 0}" data-shot-idx="${i}">
                  <span class="cutlery-tab-label">${studioLang === 'id' ? s.label_id : s.label}</span>
                  <span class="cutlery-track" aria-hidden="true">
                    <span class="cutlery-progress"></span>
                  </span>
                </button>
              `
            ).join('')}
          </div>

          <div class="cutlery-finishes" role="group" aria-label="Surface finish preview">
            ${mechanicalFinishes.map((f, i) => renderFinishBtn(f, i === 0)).join('')}
            <span class="cutlery-finish-sep" aria-hidden="true"></span>
            ${pvdFinishes.map((f) => renderFinishBtn(f, false)).join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  const studio = document.getElementById('cutleryStudio');
  const stage = document.getElementById('cutleryStage');
  const camera = document.getElementById('cutleryCamera');
  const titleEl = document.getElementById('cutleryTitle');
  const subEl = document.getElementById('cutlerySub');
  const finishNoteEl = document.getElementById('cutleryFinishNote');
  const tabs = Array.from(root.querySelectorAll('.cutlery-tab'));
  const finishBtns = Array.from(root.querySelectorAll('.cutlery-finish-btn'));

  function syncStudioCopy() {
    const shot = SHOTS[activeShotIdx];
    const finish = FINISHES.find((f) => f.id === activeFinishId) || FINISHES[0];
    titleEl.textContent = studioLang === 'id' ? shot.title_id : shot.title;
    subEl.textContent = studioLang === 'id' ? shot.sub_id : shot.sub;
    if (finishNoteEl) finishNoteEl.textContent = studioLang === 'id' ? finish.note_id : finish.note;
    tabs.forEach((btn, i) => {
      const lbl = btn.querySelector('.cutlery-tab-label');
      if (lbl && SHOTS[i]) lbl.textContent = studioLang === 'id' ? SHOTS[i].label_id : SHOTS[i].label;
    });
  }

  function setShot(idx) {
    activeShotIdx = ((idx % SHOTS.length) + SHOTS.length) % SHOTS.length;
    const shot = SHOTS[activeShotIdx];
    studio.dataset.shot = shot.id;
    titleEl.textContent = studioLang === 'id' ? shot.title_id : shot.title;
    subEl.textContent = studioLang === 'id' ? shot.sub_id : shot.sub;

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
    if (finishNoteEl) finishNoteEl.textContent = studioLang === 'id' ? finish.note_id : finish.note;
    finishBtns.forEach((btn) => {
      const isAct = btn.dataset.finish === finish.id;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });
    window.dispatchEvent(new CustomEvent('daelim:finishchange', { detail: { finish: finish.id } }));
  }

  function stopAuto() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    studio.classList.add('is-paused');
  }

  function startAuto() {
    if (reducedMotion || isHovered || !inView) return;
    if (timer) clearInterval(timer);
    studio.classList.remove('is-paused');
    timer = setInterval(() => setShot(activeShotIdx + 1), SHOT_INTERVAL_MS);
  }

  tabs.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const targetBtn = e.currentTarget;
      setShot(Number(targetBtn.dataset.shotIdx));
      startAuto();
    });
  });

  root.querySelectorAll('[data-pick-shot]').forEach((piece) => {
    piece.addEventListener('click', (e) => {
      const targetPiece = e.currentTarget;
      setShot(Number(targetPiece.dataset.pickShot));
      startAuto();
    });
  });

  finishBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const targetBtn = e.currentTarget;
      setFinish(targetBtn.dataset.finish);
    });
  });

  window.addEventListener('daelim:langchange', (e) => {
    const next = e.detail && e.detail.lang === 'id' ? 'id' : 'en';
    studioLang = next;
    syncStudioCopy();
  });

  window.addEventListener('daelim:setfinish', (e) => {
    if (e.detail && e.detail.finish) {
      setFinish(e.detail.finish);
    }
  });

  studio.addEventListener('mouseenter', () => {
    isHovered = true;
    stopAuto();
  });
  studio.addEventListener('mouseleave', () => {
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
