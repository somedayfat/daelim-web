// Minimalist Commercial Flatware Motion Studio
// Uses 3 studio-isolated photorealistic cutlery photographs (/assets/studio/*.jpg)
// blended seamlessly via full-stage color-grading + smooth GPU macro camera choreography

const SHOTS = [
  {
    id: 'trio',
    label: '01 · Trio',
    title: 'Balanced 3-piece silhouette',
    sub: 'SUS 304 (18/10) spoon & fork paired with a hot-forged SUS 420 dinner knife.',
  },
  {
    id: 'spoon',
    label: '02 · Spoon',
    title: 'Concave bowl mirror luster',
    sub: 'Robotic buffing and final mirror polishing eliminate ripples inside the spoon bowl.',
  },
  {
    id: 'fork',
    label: '03 · Fork',
    title: 'Precision inner-tine bevels',
    sub: '5 full-automatic prong grinding lines finish every tine wall for refined mouthfeel.',
  },
  {
    id: 'knife',
    label: '04 · Knife',
    title: 'Hot-forged bolster & edge',
    sub: 'Drop-hammer forged bolster with double-side blade grinding and thermal annealing.',
  },
];

const FINISHES = [
  { id: 'mirror', label: 'Mirror' },
  { id: 'gold', label: 'PVD Gold' },
  { id: 'rosegold', label: 'PVD Rose Gold' },
  { id: 'black', label: 'PVD Black' },
];

const SHOT_INTERVAL_MS = 4800;

export function initFlatwareStudio() {
  const root = document.getElementById('flatwareStudio');
  if (!root) return;

  let activeShotIdx = 0;
  let timer = null;
  let isHovered = false;
  let inView = true;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  root.innerHTML = `
    <div class="cutlery-studio" id="cutleryStudio" data-shot="trio" data-finish="mirror">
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

        <!-- Travelling diagonal studio softbox sheen -->
        <div class="cutlery-sheen" aria-hidden="true"></div>
      </div>

      <div class="cutlery-footer">
        <div class="cutlery-caption" aria-live="polite">
          <strong id="cutleryTitle">${SHOTS[0].title}</strong>
          <span id="cutlerySub">${SHOTS[0].sub}</span>
        </div>

        <div class="cutlery-bar">
          <div class="cutlery-tabs" role="tablist" aria-label="Cutlery macro shots">
            ${SHOTS.map(
              (s, i) => `
                <button type="button" class="cutlery-tab ${i === 0 ? 'is-active' : ''}" role="tab" aria-selected="${i === 0}" data-shot-idx="${i}">
                  <span class="cutlery-tab-label">${s.label}</span>
                  <span class="cutlery-track" aria-hidden="true">
                    <span class="cutlery-progress"></span>
                  </span>
                </button>
              `
            ).join('')}
          </div>

          <div class="cutlery-finishes" role="group" aria-label="Surface finish preview">
            ${FINISHES.map(
              (f, i) => `
                <button type="button" class="cutlery-finish-btn ${i === 0 ? 'is-active' : ''}" data-finish="${f.id}">
                  ${f.label}
                </button>
              `
            ).join('')}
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
  const tabs = Array.from(root.querySelectorAll('.cutlery-tab'));
  const finishBtns = Array.from(root.querySelectorAll('.cutlery-finish-btn'));

  function setShot(idx) {
    activeShotIdx = ((idx % SHOTS.length) + SHOTS.length) % SHOTS.length;
    const shot = SHOTS[activeShotIdx];
    studio.dataset.shot = shot.id;
    titleEl.textContent = shot.title;
    subEl.textContent = shot.sub;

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
    studio.dataset.finish = id;
    finishBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.finish === id);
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
    if (reducedMotion || isHovered || !inView) return;
    if (timer) clearInterval(timer);
    studio.classList.remove('is-paused');
    timer = setInterval(() => setShot(activeShotIdx + 1), SHOT_INTERVAL_MS);
  }

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      setShot(Number(btn.dataset.shotIdx));
      startAuto();
    });
  });

  root.querySelectorAll('[data-pick-shot]').forEach((piece) => {
    piece.addEventListener('click', () => {
      setShot(Number(piece.dataset.pickShot));
      startAuto();
    });
  });

  finishBtns.forEach((btn) => {
    btn.addEventListener('click', () => setFinish(btn.dataset.finish));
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
