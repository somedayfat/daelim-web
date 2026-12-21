// Interactive Commercial-Style Flatware Motion Studio (Spoon, Fork & Knife Detailing Reel)
// Zero-dependency GPU-composited motion with real-time finish shader switching & camera macro shots

const FINISH_PRESETS = {
  mirror: {
    label: 'Mirror',
    spec: 'Final Mirror Polish · SUS 304 (18/10)',
    stageBg: '#F6F7F9',
    metalStops: ['#7B8596', '#DCE2EC', '#FFFFFF', '#A9B3C4', '#EEF2F8', '#6B7484'],
    bowlStops: ['#C7D0DE', '#FFFFFF', '#8D98AA', '#E5EAF2'],
    edgeStroke: '#596273',
    shadowColor: 'rgba(14, 17, 94, 0.16)',
    sheenColor: 'rgba(255, 255, 255, 0.88)',
    brushedOpacity: 0,
  },
  brushed: {
    label: 'Brushed',
    spec: 'Directional Satin Matte · Anti-Fingerprint',
    stageBg: '#F4F5F7',
    metalStops: ['#8C94A0', '#CBD1DB', '#E4E8EE', '#9EA6B3', '#D6DCE5', '#7F8794'],
    bowlStops: ['#B8C0CC', '#E2E6EC', '#959DA9', '#CFD5DE'],
    edgeStroke: '#6B7280',
    shadowColor: 'rgba(17, 24, 39, 0.14)',
    sheenColor: 'rgba(255, 255, 255, 0.45)',
    brushedOpacity: 0.34,
  },
  gold: {
    label: 'PVD Gold',
    spec: 'Vacuum Titanium Nitride · 308K–330K pcs/mo',
    stageBg: '#F8F6F1',
    metalStops: ['#8F6A20', '#E5C36A', '#FFF2BE', '#B68A32', '#F2D585', '#7D5B18'],
    bowlStops: ['#D4AF52', '#FFF1BC', '#9B7424', '#E8CA76'],
    edgeStroke: '#7A5917',
    shadowColor: 'rgba(92, 65, 14, 0.18)',
    sheenColor: 'rgba(255, 250, 224, 0.86)',
    brushedOpacity: 0.06,
  },
  rosegold: {
    label: 'PVD Rose Gold',
    spec: 'Vacuum Copper-Gold Alloy · Molecular Bond',
    stageBg: '#F8F5F4',
    metalStops: ['#8F5647', '#E3AC9C', '#FFE6DC', '#B97867', '#F0C0B1', '#7A4639'],
    bowlStops: ['#D49584', '#FFE5DB', '#9C6253', '#E7B5A6'],
    edgeStroke: '#7B483B',
    shadowColor: 'rgba(96, 48, 36, 0.17)',
    sheenColor: 'rgba(255, 242, 236, 0.84)',
    brushedOpacity: 0.06,
  },
  black: {
    label: 'PVD Black',
    spec: 'Deep Obsidian Titanium · Elevated Scratch Resistance',
    stageBg: '#F3F4F6',
    metalStops: ['#17191F', '#4B5262', '#8B95A8', '#232730', '#586072', '#101217'],
    bowlStops: ['#353B47', '#7F889B', '#1B1E25', '#49505E'],
    edgeStroke: '#0B0D12',
    shadowColor: 'rgba(11, 13, 20, 0.24)',
    sheenColor: 'rgba(220, 232, 255, 0.56)',
    brushedOpacity: 0.1,
  },
  champagne: {
    label: 'PVD Champagne',
    spec: 'Soft Pale Champagne-Gold · Everyday Hospitality',
    stageBg: '#F7F6F3',
    metalStops: ['#948367', '#DDD1B8', '#FAF3E3', '#B4A284', '#E7DCC4', '#85755A'],
    bowlStops: ['#CFC2A7', '#FAF3E2', '#9C8B6E', '#E3D7BE'],
    edgeStroke: '#7A6B52',
    shadowColor: 'rgba(82, 70, 50, 0.16)',
    sheenColor: 'rgba(255, 252, 240, 0.78)',
    brushedOpacity: 0.12,
  },
};

const CAMERA_SHOTS = [
  {
    id: 'overview',
    label: '01 · Studio Trio',
    tag: 'SUS 304 (18/10) & Forged SUS 420',
    title: 'Balanced 3-piece silhouette',
    detail: '1.5–3.0 mm blanking gauge across knife, fork, and spoon with synchronized studio polish.',
  },
  {
    id: 'spoon',
    label: '02 · Spoon Bowl',
    tag: 'Final Polishing · ~2.68 sec / pcs',
    title: 'Concave bowl mirror luster',
    detail: 'Robotic surface buffing and bowl grinding eliminate micro-ripples for distortion-free reflection.',
  },
  {
    id: 'fork',
    label: '03 · Fork Tines',
    tag: 'Prong Grinding · 6.33 sec / pcs',
    title: 'Precision inner-tine bevels',
    detail: '5 full-automatic prong grinding lines smooth every inner tine wall for refined mouthfeel.',
  },
  {
    id: 'knife',
    label: '04 · Forged Knife',
    tag: 'Hot Forged SUS 420 · Double-Side Ground',
    title: 'Weighted bolster & sharp edge',
    detail: 'Drop-hammer forged bolster balanced with double-side blade grinding and thermal annealing.',
  },
];

export function initFlatwareStudio() {
  const root = document.getElementById('flatwareStudio');
  if (!root) return;

  let activeFinish = 'mirror';
  let activeShotIdx = 0;
  let isPlaying = true;
  let inView = true;
  let reelTimer = null;

  root.innerHTML = `
    <div class="studio-stage" id="studioStage" data-shot="overview" data-finish="mirror">
      <div class="studio-stage-top">
        <div class="studio-live-badge">
          <span class="studio-rec-dot" aria-hidden="true"></span>
          <span id="studioShotTag">${CAMERA_SHOTS[0].tag}</span>
        </div>
        <button type="button" class="studio-play-btn" id="studioPlayToggle" aria-label="Pause showcase animation">
          <span id="studioPlayLabel">Pause Reel</span>
        </button>
      </div>

      <div class="studio-viewport" id="studioViewport">
        <div class="studio-camera" id="studioCamera">
          <svg class="studio-cutlery-svg" viewBox="0 0 920 460" role="img" aria-label="Interactive animated stainless steel dinner knife, fork, and spoon showcasing surface finish detailing">
            <defs>
              <!-- Dynamic Metallic Linear Gradient -->
              <linearGradient id="fwMetalGrad" x1="0%" y1="0%" x2="100%" y2="20%">
                <stop id="fwM0" offset="0%" stop-color="#7B8596"/>
                <stop id="fwM1" offset="22%" stop-color="#DCE2EC"/>
                <stop id="fwM2" offset="42%" stop-color="#FFFFFF"/>
                <stop id="fwM3" offset="60%" stop-color="#A9B3C4"/>
                <stop id="fwM4" offset="80%" stop-color="#EEF2F8"/>
                <stop id="fwM5" offset="100%" stop-color="#6B7484"/>
              </linearGradient>

              <!-- Dynamic Concave Spoon Bowl Gradient -->
              <radialGradient id="fwBowlGrad" cx="38%" cy="32%" r="68%">
                <stop id="fwB0" offset="0%" stop-color="#FFFFFF"/>
                <stop id="fwB1" offset="38%" stop-color="#C7D0DE"/>
                <stop id="fwB2" offset="74%" stop-color="#8D98AA"/>
                <stop id="fwB3" offset="100%" stop-color="#E5EAF2"/>
              </radialGradient>

              <!-- Travelling Commercial Softbox Sheen -->
              <linearGradient id="fwSheenGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0"/>
                <stop offset="46%" stop-color="#FFFFFF" stop-opacity="0.06"/>
                <stop id="fwSheenPeak" offset="50%" stop-color="#FFFFFF" stop-opacity="0.88"/>
                <stop offset="54%" stop-color="#FFFFFF" stop-opacity="0.06"/>
                <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
              </linearGradient>

              <!-- Fine Directional Brushed Grain Pattern -->
              <pattern id="fwBrushedPattern" width="6" height="6" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="6" stroke="#111827" stroke-width="0.65" opacity="0.22"/>
                <line x1="3" y1="0" x2="3" y2="6" stroke="#FFFFFF" stroke-width="0.6" opacity="0.3"/>
              </pattern>

              <filter id="fwDropShadow" x="-25%" y="-12%" width="150%" height="130%">
                <feDropShadow id="fwShadowNode" dx="12" dy="18" stdDeviation="10" flood-color="rgba(14, 17, 94, 0.16)"/>
              </filter>

              <clipPath id="fwCutleryClip">
                <!-- Dinner Knife Silhouette -->
                <path d="M 244,44 C 254,44 261,56 261,76 L 261,218 C 261,232 254,240 250,247 C 254,255 256,268 256,282 L 254,398 C 254,412 248,420 241,420 C 234,420 228,412 228,398 L 229,276 C 229,264 231,254 234,246 C 231,238 228,226 228,208 L 228,84 C 228,58 235,44 244,44 Z"/>
                <!-- Dinner Fork Silhouette -->
                <path d="M 432,54 C 435,54 437,57 437,62 L 438,144 C 438,149 444,149 444,144 L 445,62 C 445,57 447,54 450,54 C 453,54 455,57 455,62 L 456,144 C 456,149 462,149 462,144 L 463,62 C 463,57 465,54 468,54 C 471,54 473,57 473,62 L 474,144 C 474,149 480,149 480,144 L 481,62 C 481,57 483,54 486,54 C 489,54 491,58 491,66 L 490,158 C 489,182 477,196 467,204 L 465,244 C 465,254 471,270 472,300 L 474,396 C 474,412 467,420 459,420 C 451,420 444,412 444,396 L 446,300 C 447,270 453,254 453,244 L 451,204 C 441,196 429,182 428,158 L 427,66 C 427,58 429,54 432,54 Z"/>
                <!-- Dinner Spoon Silhouette -->
                <path d="M 678,48 C 708,48 728,80 726,126 C 724,166 706,192 686,204 L 684,244 C 684,256 690,274 691,304 L 693,396 C 693,412 686,420 678,420 C 670,420 663,412 663,396 L 665,304 C 666,274 672,256 672,244 L 670,204 C 650,192 632,166 630,126 C 628,80 648,48 678,48 Z"/>
              </clipPath>
            </defs>

            <!-- Subtle Studio Floor Hairline & Scale Ticks -->
            <g opacity="0.28" stroke="#9CA3AF" stroke-width="1">
              <line x1="90" y1="432" x2="830" y2="432" stroke-dasharray="2 6"/>
            </g>

            <!-- PIECE 1: HOT-FORGED DINNER KNIFE (SUS 420) -->
            <g class="fw-piece fw-knife" filter="url(#fwDropShadow)" data-pick-shot="3">
              <path class="fw-body" d="M 244,44 C 254,44 261,56 261,76 L 261,218 C 261,232 254,240 250,247 C 254,255 256,268 256,282 L 254,398 C 254,412 248,420 241,420 C 234,420 228,412 228,398 L 229,276 C 229,264 231,254 234,246 C 231,238 228,226 228,208 L 228,84 C 228,58 235,44 244,44 Z" fill="url(#fwMetalGrad)" stroke="#596273" stroke-width="1.2"/>
              <!-- Blade Cutting Edge Bevel Highlight -->
              <path d="M 233,76 L 233,212 C 233,222 235,231 238,238" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.72" stroke-linecap="round"/>
              <!-- Forged Bolster Contour Ring -->
              <path d="M 233,247 Q 242,251 251,247" fill="none" stroke="#374151" stroke-width="1.4" opacity="0.48"/>
              <!-- Handle Spine Specular -->
              <path d="M 242,262 L 241,404" fill="none" stroke="#FFFFFF" stroke-width="2.4" opacity="0.52" stroke-linecap="round"/>
              <!-- Brushed Texture Overlay -->
              <path class="fw-brushed-layer" d="M 244,44 C 254,44 261,56 261,76 L 261,218 C 261,232 254,240 250,247 C 254,255 256,268 256,282 L 254,398 C 254,412 248,420 241,420 C 234,420 228,412 228,398 L 229,276 C 229,264 231,254 234,246 C 231,238 228,226 228,208 L 228,84 C 228,58 235,44 244,44 Z" fill="url(#fwBrushedPattern)" opacity="0"/>
            </g>

            <!-- PIECE 2: DINNER FORK (SUS 304 18/10) -->
            <g class="fw-piece fw-fork" filter="url(#fwDropShadow)" data-pick-shot="2">
              <path class="fw-body" d="M 432,54 C 435,54 437,57 437,62 L 438,144 C 438,149 444,149 444,144 L 445,62 C 445,57 447,54 450,54 C 453,54 455,57 455,62 L 456,144 C 456,149 462,149 462,144 L 463,62 C 463,57 465,54 468,54 C 471,54 473,57 473,62 L 474,144 C 474,149 480,149 480,144 L 481,62 C 481,57 483,54 486,54 C 489,54 491,58 491,66 L 490,158 C 489,182 477,196 467,204 L 465,244 C 465,254 471,270 472,300 L 474,396 C 474,412 467,420 459,420 C 451,420 444,412 444,396 L 446,300 C 447,270 453,254 453,244 L 451,204 C 441,196 429,182 428,158 L 427,66 C 427,58 429,54 432,54 Z" fill="url(#fwMetalGrad)" stroke="#596273" stroke-width="1.2"/>
              <!-- Tine Rim Highlights -->
              <g stroke="#FFFFFF" stroke-width="1.2" opacity="0.68" stroke-linecap="round">
                <line x1="432" y1="62" x2="432.5" y2="152"/>
                <line x1="450" y1="62" x2="450" y2="152"/>
                <line x1="468" y1="62" x2="468" y2="152"/>
                <line x1="486" y1="62" x2="485.5" y2="152"/>
              </g>
              <!-- Fork Shoulder Concave Shadow & Handle Highlight -->
              <path d="M 437,164 Q 459,184 481,164" fill="none" stroke="#374151" stroke-width="2" opacity="0.22"/>
              <path d="M 459,212 L 459,404" fill="none" stroke="#FFFFFF" stroke-width="2.6" opacity="0.54" stroke-linecap="round"/>
              <path class="fw-brushed-layer" d="M 432,54 C 435,54 437,57 437,62 L 438,144 C 438,149 444,149 444,144 L 445,62 C 445,57 447,54 450,54 C 453,54 455,57 455,62 L 456,144 C 456,149 462,149 462,144 L 463,62 C 463,57 465,54 468,54 C 471,54 473,57 473,62 L 474,144 C 474,149 480,149 480,144 L 481,62 C 481,57 483,54 486,54 C 489,54 491,58 491,66 L 490,158 C 489,182 477,196 467,204 L 465,244 C 465,254 471,270 472,300 L 474,396 C 474,412 467,420 459,420 C 451,420 444,412 444,396 L 446,300 C 447,270 453,254 453,244 L 451,204 C 441,196 429,182 428,158 L 427,66 C 427,58 429,54 432,54 Z" fill="url(#fwBrushedPattern)" opacity="0"/>
            </g>

            <!-- PIECE 3: DINNER SPOON (SUS 304 18/10) -->
            <g class="fw-piece fw-spoon" filter="url(#fwDropShadow)" data-pick-shot="1">
              <path class="fw-body" d="M 678,48 C 708,48 728,80 726,126 C 724,166 706,192 686,204 L 684,244 C 684,256 690,274 691,304 L 693,396 C 693,412 686,420 678,420 C 670,420 663,412 663,396 L 665,304 C 666,274 672,256 672,244 L 670,204 C 650,192 632,166 630,126 C 628,80 648,48 678,48 Z" fill="url(#fwMetalGrad)" stroke="#596273" stroke-width="1.2"/>
              <!-- Concave Inner Spoon Bowl Dish Reflection -->
              <ellipse cx="678" cy="126" rx="37" ry="66" fill="url(#fwBowlGrad)" opacity="0.92"/>
              <path d="M 654,88 C 660,72 674,64 686,68" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="0.82" stroke-linecap="round"/>
              <path d="M 678,214 L 678,404" fill="none" stroke="#FFFFFF" stroke-width="2.6" opacity="0.54" stroke-linecap="round"/>
              <path class="fw-brushed-layer" d="M 678,48 C 708,48 728,80 726,126 C 724,166 706,192 686,204 L 684,244 C 684,256 690,274 691,304 L 693,396 C 693,412 686,420 678,420 C 670,420 663,412 663,396 L 665,304 C 666,274 672,256 672,244 L 670,204 C 650,192 632,166 630,126 C 628,80 648,48 678,48 Z" fill="url(#fwBrushedPattern)" opacity="0"/>
            </g>

            <!-- Travelling Commercial Studio Light Reflection Sweep Clipped Strictly to Steel -->
            <g clip-path="url(#fwCutleryClip)" class="fw-sheen-group">
              <rect class="fw-sheen-bar" x="-260" y="-80" width="220" height="620" transform="skewX(-22)" fill="url(#fwSheenGrad)"/>
            </g>

            <!-- Architectural Precision Callout Pins (Reveal per Active Macro Shot) -->
            <g class="fw-callout fw-callout-knife" aria-hidden="true">
              <circle cx="244" cy="166" r="5" fill="#0E115E"/>
              <circle cx="244" cy="166" r="11" fill="none" stroke="#0E115E" stroke-width="1.4" opacity="0.45"/>
              <line x1="255" y1="166" x2="345" y2="166" stroke="#0E115E" stroke-width="1.2"/>
              <text x="354" y="162" fill="#0C0C0C" font-family="Montserrat, sans-serif" font-size="13" font-weight="600">Hot-Forged SUS 420</text>
              <text x="354" y="179" fill="#525E70" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5">Double-side blade grinding</text>
            </g>

            <g class="fw-callout fw-callout-fork" aria-hidden="true">
              <circle cx="468" cy="108" r="5" fill="#0E115E"/>
              <circle cx="468" cy="108" r="11" fill="none" stroke="#0E115E" stroke-width="1.4" opacity="0.45"/>
              <line x1="479" y1="108" x2="565" y2="108" stroke="#0E115E" stroke-width="1.2"/>
              <text x="574" y="104" fill="#0C0C0C" font-family="Montserrat, sans-serif" font-size="13" font-weight="600">Prong Grinding</text>
              <text x="574" y="121" fill="#525E70" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5">5 full-auto units · 6.33s / pcs</text>
            </g>

            <g class="fw-callout fw-callout-spoon" aria-hidden="true">
              <circle cx="678" cy="126" r="5" fill="#0E115E"/>
              <circle cx="678" cy="126" r="11" fill="none" stroke="#0E115E" stroke-width="1.4" opacity="0.45"/>
              <line x1="667" y1="126" x2="578" y2="126" stroke="#0E115E" stroke-width="1.2"/>
              <text x="568" y="122" text-anchor="end" fill="#0C0C0C" font-family="Montserrat, sans-serif" font-size="13" font-weight="600">Final Mirror Polish</text>
              <text x="568" y="139" text-anchor="end" fill="#525E70" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5">Robotic buffing · 2.68s / pcs</text>
            </g>
          </svg>
        </div>
      </div>

      <!-- Studio Caption + Interactive Camera Shots & Finish Swatches -->
      <div class="studio-hud">
        <div class="studio-caption">
          <strong id="studioShotTitle">${CAMERA_SHOTS[0].title}</strong>
          <span id="studioShotDetail">${CAMERA_SHOTS[0].detail}</span>
        </div>

        <div class="studio-controls-row">
          <div class="studio-shot-tabs" role="tablist" aria-label="Detail camera shots">
            ${CAMERA_SHOTS.map(
              (s, i) => `
                <button type="button" class="studio-shot-btn ${i === 0 ? 'is-active' : ''}" role="tab" aria-selected="${i === 0}" data-shot-idx="${i}">
                  <span>${s.label}</span>
                  <span class="studio-shot-bar" aria-hidden="true"></span>
                </button>
              `
            ).join('')}
          </div>

          <div class="studio-finish-bar" role="group" aria-label="Surface Finish Preview">
            ${Object.entries(FINISH_PRESETS)
              .map(
                ([key, f]) => `
                  <button type="button" class="studio-swatch-btn ${key === 'mirror' ? 'is-active' : ''}" data-finish-key="${key}">
                    <span class="studio-swatch-dot studio-swatch-${key}" aria-hidden="true"></span>
                    <span>${f.label}</span>
                  </button>
                `
              )
              .join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  const stage = document.getElementById('studioStage');
  const camera = document.getElementById('studioCamera');
  const shotTag = document.getElementById('studioShotTag');
  const shotTitle = document.getElementById('studioShotTitle');
  const shotDetail = document.getElementById('studioShotDetail');
  const playToggle = document.getElementById('studioPlayToggle');
  const playLabel = document.getElementById('studioPlayLabel');

  function applyFinish(key) {
    const preset = FINISH_PRESETS[key] || FINISH_PRESETS.mirror;
    activeFinish = key;
    stage.dataset.finish = key;
    stage.style.setProperty('--studio-bg', preset.stageBg);

    preset.metalStops.forEach((c, idx) => {
      const stop = document.getElementById(`fwM${idx}`);
      if (stop) stop.setAttribute('stop-color', c);
    });
    preset.bowlStops.forEach((c, idx) => {
      const stop = document.getElementById(`fwB${idx}`);
      if (stop) stop.setAttribute('stop-color', c);
    });
    root.querySelectorAll('.fw-body').forEach((p) => p.setAttribute('stroke', preset.edgeStroke));
    root.querySelectorAll('.fw-brushed-layer').forEach((p) => p.setAttribute('opacity', String(preset.brushedOpacity)));

    const shadowNode = document.getElementById('fwShadowNode');
    if (shadowNode) shadowNode.setAttribute('flood-color', preset.shadowColor);

    const sheenPeak = document.getElementById('fwSheenPeak');
    if (sheenPeak) sheenPeak.setAttribute('stop-color', preset.sheenColor);

    root.querySelectorAll('[data-finish-key]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.finishKey === key);
    });
  }

  function applyShot(idx) {
    activeShotIdx = ((idx % CAMERA_SHOTS.length) + CAMERA_SHOTS.length) % CAMERA_SHOTS.length;
    const shot = CAMERA_SHOTS[activeShotIdx];
    stage.dataset.shot = shot.id;
    shotTag.textContent = shot.tag;
    shotTitle.textContent = shot.title;
    shotDetail.textContent = shot.detail;

    root.querySelectorAll('[data-shot-idx]').forEach((btn) => {
      const active = Number(btn.dataset.shotIdx) === activeShotIdx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function startReel() {
    if (reelTimer || !isPlaying || !inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    stage.classList.remove('is-paused');
    reelTimer = setInterval(() => applyShot(activeShotIdx + 1), 4200);
  }

  function stopReel() {
    if (reelTimer) {
      clearInterval(reelTimer);
      reelTimer = null;
    }
  }

  // Event Listeners
  root.querySelectorAll('[data-shot-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyShot(Number(btn.dataset.shotIdx));
      if (isPlaying) {
        stopReel();
        startReel();
      }
    });
  });

  root.querySelectorAll('[data-pick-shot]').forEach((piece) => {
    piece.addEventListener('click', () => {
      applyShot(Number(piece.dataset.pickShot));
      if (isPlaying) {
        stopReel();
        startReel();
      }
    });
  });

  root.querySelectorAll('[data-finish-key]').forEach((btn) => {
    btn.addEventListener('click', () => applyFinish(btn.dataset.finishKey));
  });

  playToggle.addEventListener('click', () => {
    isPlaying = !isPlaying;
    playLabel.textContent = isPlaying ? 'Pause Reel' : 'Play Reel';
    playToggle.setAttribute('aria-label', isPlaying ? 'Pause showcase animation' : 'Play showcase animation');
    if (isPlaying) {
      stage.classList.remove('is-paused');
      startReel();
    } else {
      stage.classList.add('is-paused');
      stopReel();
    }
  });

  // Interactive Subtle Studio Light & 3D Tilt Tracking (Desktop Hover Only)
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const viewport = document.getElementById('studioViewport');
    viewport.addEventListener('mousemove', (e) => {
      const rect = viewport.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      camera.style.setProperty('--tilt-x', `${(-ny * 3.5).toFixed(2)}deg`);
      camera.style.setProperty('--tilt-y', `${(nx * 4.5).toFixed(2)}deg`);
      camera.style.setProperty('--light-shift', `${(nx * 18).toFixed(1)}%`);
    });
    viewport.addEventListener('mouseleave', () => {
      camera.style.setProperty('--tilt-x', '0deg');
      camera.style.setProperty('--tilt-y', '0deg');
      camera.style.setProperty('--light-shift', '0%');
    });
  }

  // Pause automatically when offscreen to stay locked at 60fps
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries) => {
        inView = entries[0].isIntersecting;
        stage.classList.toggle('is-offscreen', !inView);
        if (inView && isPlaying) startReel();
        else stopReel();
      },
      { threshold: 0.08 }
    ).observe(stage);
  }

  applyFinish('mirror');
  applyShot(0);
  startReel();
}
