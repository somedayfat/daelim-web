// Interactive Cloudflare-Style Cropped 3D Dotted Globe
// Zero-dependency HTML5 Canvas globe for PT Daelim Indonesia's global manufacturing network.

const DEG2RAD = Math.PI / 180;
const TAU = Math.PI * 2;

const HUBS = [
  { id: 'indonesia', lat: -6.28, lon: 107.15, label: 'CIKARANG PLANT (ID)', main: true, labelAlign: 'left', dy: 4 },
  { id: 'korea', lat: 37.56, lon: 126.98, label: 'SEOUL HQ', main: false, labelAlign: 'right', dy: -2 },
  { id: 'china', lat: 23.13, lon: 113.26, label: 'GUANGDONG', main: false, labelAlign: 'left', dy: 2 },
  { id: 'usa', lat: 40.71, lon: -74.01, label: 'NEW YORK · DLTECH', main: false, labelAlign: 'right', dy: 2 },
];

const ARCS = [
  { from: 'indonesia', to: 'korea', lift: 0.2, speed: 0.16, phase: 0.0 },
  { from: 'indonesia', to: 'china', lift: 0.12, speed: 0.21, phase: 0.35 },
  { from: 'korea', to: 'usa', lift: 0.24, speed: 0.11, phase: 0.68 },
];

const BASE_PITCH = 9 * DEG2RAD;

// Clean simplified world land polygons in [lon, lat] degrees
const LAND_POLYGONS = [
  // North America
  [[-168,66],[-162,70],[-140,70],[-124,70],[-110,69],[-94,69],[-80,66],[-64,60],[-56,52],[-62,45],[-70,42],[-76,35],[-81,25],[-84,30],[-97,26],[-96,19],[-88,21],[-83,10],[-78,8],[-84,9],[-92,15],[-106,20],[-112,28],[-117,33],[-124,41],[-124,49],[-136,58],[-148,61],[-160,56],[-166,60]],
  // Greenland
  [[-52,60],[-42,60],[-24,70],[-18,78],[-26,83],[-54,82],[-66,76],[-58,68]],
  // Cuba & Caribbean suggestion
  [[-85,22],[-78,22],[-74,20],[-79,19],[-84,21]],
  // South America
  [[-78,10],[-68,12],[-52,5],[-35,-6],[-38,-15],[-42,-23],[-50,-30],[-58,-38],[-66,-46],[-68,-55],[-74,-52],[-73,-40],[-71,-18],[-81,-5],[-78,3]],
  // Europe (mainland)
  [[-9,37],[-9,43],[-2,43],[2,51],[8,54],[9,58],[5,62],[15,69],[28,71],[32,66],[22,60],[16,56],[28,58],[38,65],[58,68],[60,50],[46,45],[36,44],[28,41],[22,38],[16,40],[13,45],[5,43],[-2,36]],
  // UK & Ireland
  [[-6,50],[2,51],[1,54],[-3,59],[-6,57],[-5,53]],
  [[-10,52],[-6,52],[-6,55],[-10,54]],
  // Iceland
  [[-24,64],[-14,64],[-14,66],[-23,66]],
  // Africa
  [[-17,15],[-12,27],[-6,35],[10,37],[16,32],[32,31],[42,13],[51,11],[43,-2],[40,-15],[33,-26],[25,-34],[18,-34],[12,-18],[9,-2],[1,6],[-8,5],[-15,10]],
  // Madagascar
  [[44,-25],[48,-24],[50,-13],[46,-15],[44,-21]],
  // Asia (mainland incl. Arabia, India, SE Asia, China, Korea, Siberia)
  [[26,40],[36,36],[35,28],[43,13],[54,17],[59,23],[50,30],[58,25],[67,25],[73,17],[77,8],[82,16],[89,22],[95,16],[99,10],[103,2],[105,10],[109,12],[108,21],[115,22],[121,25],[122,32],[120,38],[125,40],[126,35],[129,35],[130,41],[136,44],[141,53],[144,59],[157,52],[162,60],[178,66],[168,70],[140,73],[108,76],[82,73],[62,70],[58,50],[46,45],[36,44]],
  // Sri Lanka
  [[79,6],[82,6],[81,10],[79,8]],
  // Japan
  [[130,31],[132,33],[136,34],[141,36],[142,41],[145,44],[141,45],[139,39],[134,35],[130,33]],
  // Taiwan
  [[120,22],[122,22.5],[122,25],[120.5,24.5]],
  // Philippines
  [[120,14],[124,13],[122,19],[120,18]],
  [[123,7],[126,7],[126,11],[123,10]],
  // Indonesia — Sumatra
  [[95.5,5.5],[99,3.5],[103,-1],[106,-5.8],[104.5,-6],[101,-3],[97,1]],
  // Indonesia — Java
  [[105.5,-6.2],[111,-6.8],[114.6,-8.2],[114,-8.8],[109,-7.8],[105.8,-6.9]],
  // Indonesia — Kalimantan (Borneo)
  [[109,1.5],[115,5],[119,1],[117,-3],[111,-3.2],[109.5,-1]],
  // Indonesia — Sulawesi
  [[119,-5],[121.5,-4.5],[124.5,1],[122,0],[119.5,-1.5]],
  // Indonesia — Papua & New Guinea
  [[131,-1.5],[141,-2.6],[148,-7],[150,-10],[142,-8.5],[135,-4.5],[131.5,-3]],
  // Australia
  [[114,-22],[122,-17],[132,-12],[142,-11],[150,-22],[153.5,-28],[150,-37],[140,-38],[132,-32],[122,-34],[115,-34],[113.5,-26]],
  // Tasmania
  [[144.5,-41],[148,-41],[147.5,-43.5],[145,-43]],
  // New Zealand
  [[172.5,-35],[178,-37.5],[175,-41],[173,-39]],
  [[167,-46],[174,-41.5],[171,-44.5]],
];

function wrapPi(angle) {
  let a = angle % TAU;
  if (a > Math.PI) a -= TAU;
  if (a < -Math.PI) a += TAU;
  return a;
}

function pointInPoly(lon, lat, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect = (yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function latLonToVec(latDeg, lonDeg) {
  const phi = latDeg * DEG2RAD;
  const lam = lonDeg * DEG2RAD;
  const cp = Math.cos(phi);
  return {
    x: cp * Math.sin(lam),
    y: Math.sin(phi),
    z: cp * Math.cos(lam),
  };
}

function rotatePoint(p, sinYaw, cosYaw, sinPitch, cosPitch) {
  const x1 = p.x * cosYaw + p.z * sinYaw;
  const z1 = -p.x * sinYaw + p.z * cosYaw;
  const y2 = p.y * cosPitch - z1 * sinPitch;
  const z2 = p.y * sinPitch + z1 * cosPitch;
  return { x: x1, y: y2, z: z2 };
}

function slerpVec(a, b, t) {
  const dot = Math.max(-1, Math.min(1, a.x * b.x + a.y * b.y + a.z * b.z));
  const omega = Math.acos(dot);
  if (omega < 0.0001) return { x: a.x, y: a.y, z: a.z };
  const sinO = Math.sin(omega);
  const wA = Math.sin((1 - t) * omega) / sinO;
  const wB = Math.sin(t * omega) / sinO;
  return {
    x: a.x * wA + b.x * wB,
    y: a.y * wA + b.y * wB,
    z: a.z * wA + b.z * wB,
  };
}

function buildLandDots(totalSamples = 6800) {
  const dots = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < totalSamples; i++) {
    const y = 1 - (i / (totalSamples - 1)) * 2;
    const lat = Math.asin(Math.max(-1, Math.min(1, y))) / DEG2RAD;
    if (lat < -58 || lat > 84) continue;
    const theta = goldenAngle * i;
    const lon = (((theta / DEG2RAD) + 180) % 360) - 180;
    let onLand = false;
    for (let p = 0; p < LAND_POLYGONS.length; p++) {
      if (pointInPoly(lon, lat, LAND_POLYGONS[p])) {
        onLand = true;
        break;
      }
    }
    if (!onLand) continue;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    dots.push({
      x: r * Math.sin(lon * DEG2RAD),
      y,
      z: r * Math.cos(lon * DEG2RAD),
    });
  }
  return dots;
}

function buildGraticules() {
  const lines = [];
  for (let lat = -60; lat <= 60; lat += 30) {
    const pts = [];
    for (let lon = -180; lon <= 180; lon += 6) pts.push(latLonToVec(lat, lon));
    lines.push(pts);
  }
  for (let lon = -180; lon < 180; lon += 30) {
    const pts = [];
    for (let lat = -84; lat <= 84; lat += 6) pts.push(latLonToVec(lat, lon));
    lines.push(pts);
  }
  return lines;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function initGlobalGlobe() {
  const canvas = document.getElementById('globalGlobeCanvas');
  const stage = document.getElementById('globeStage');
  if (!canvas || !stage) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const legendBtns = Array.from(document.querySelectorAll('[data-globe-hub]'));

  const landDots = buildLandDots(6800);
  const graticules = buildGraticules();
  const hubVecs = HUBS.map((h) => ({ ...h, vec: latLonToVec(h.lat, h.lon) }));
  const hubById = Object.fromEntries(hubVecs.map((h) => [h.id, h]));

  const arcCurves = ARCS.map((arc) => {
    const a = hubById[arc.from].vec;
    const b = hubById[arc.to].vec;
    const steps = 48;
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const v = slerpVec(a, b, t);
      const lift = 1 + Math.sin(Math.PI * t) * arc.lift;
      pts.push({ x: v.x * lift, y: v.y * lift, z: v.z * lift });
    }
    return { ...arc, pts };
  });

  // Start centered over Asia-Pacific so Indonesia, China & Korea are immediately visible
  let yaw = -114 * DEG2RAD;
  let pitch = BASE_PITCH;
  let targetYaw = null;
  let targetPitch = null;
  let activeLegendId = 'indonesia';

  let width = 1200;
  let height = 420;
  let dpr = 1;
  let inView = true;
  let rafId = null;
  let lastTime = performance.now();
  let pulseTime = 0;

  let isDragging = false;
  let lastPtrX = 0;
  let lastPtrY = 0;
  let pauseUntil = 0;

  function setActiveLegend(id) {
    if (id === activeLegendId) return;
    activeLegendId = id;
    legendBtns.forEach((btn) => {
      const act = btn.dataset.globeHub === id;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-pressed', String(act));
    });
  }

  function focusHub(id) {
    const hub = hubById[id];
    if (!hub) return;
    setActiveLegend(id);
    const nextYaw = -hub.lon * DEG2RAD;
    const nextPitch = Math.max(4 * DEG2RAD, Math.min(18 * DEG2RAD, hub.lat * 0.38 * DEG2RAD));
    if (reducedMotion) {
      yaw = nextYaw;
      pitch = nextPitch;
      draw();
      return;
    }
    targetYaw = nextYaw;
    targetPitch = nextPitch;
    pauseUntil = performance.now() + 4500;
    ensureLoop();
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    width = Math.max(300, rect.width || stage.clientWidth || 1200);
    height = Math.max(240, rect.height || stage.clientHeight || 420);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    const isCompact = width < 640;
    const cx = width * 0.5;
    const topPad = isCompact ? 28 : 42;
    const radius = isCompact
      ? Math.min(width * 0.43, (height - topPad) / 1.56)
      : Math.min(width * 0.32, (height - topPad) / 1.54);
    const cy = topPad + radius;

    const sinYaw = Math.sin(yaw);
    const cosYaw = Math.cos(yaw);
    const sinPitch = Math.sin(pitch);
    const cosPitch = Math.cos(pitch);

    // 1. Soft atmospheric outer halo
    const halo = ctx.createRadialGradient(cx, cy, radius * 0.82, cx, cy, radius * 1.18);
    halo.addColorStop(0, 'rgba(103, 212, 232, 0.14)');
    halo.addColorStop(0.55, 'rgba(59, 141, 242, 0.06)');
    halo.addColorStop(1, 'rgba(14, 17, 94, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.18, 0, TAU);
    ctx.fill();

    // Subtle deep-navy sphere shading
    const sphereFill = ctx.createRadialGradient(cx - radius * 0.25, cy - radius * 0.35, radius * 0.08, cx, cy, radius);
    sphereFill.addColorStop(0, 'rgba(26, 40, 128, 0.65)');
    sphereFill.addColorStop(0.68, 'rgba(14, 17, 94, 0.88)');
    sphereFill.addColorStop(1, 'rgba(9, 12, 68, 0.96)');
    ctx.fillStyle = sphereFill;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, TAU);
    ctx.fill();

    // 2. Wireframe latitude/longitude graticules
    ctx.lineWidth = 0.8;
    for (let i = 0; i < graticules.length; i++) {
      const line = graticules[i];
      let prev = null;
      for (let j = 0; j < line.length; j++) {
        const rp = rotatePoint(line[j], sinYaw, cosYaw, sinPitch, cosPitch);
        const sx = cx + rp.x * radius;
        const sy = cy - rp.y * radius;
        if (prev) {
          const front = rp.z > 0 && prev.z > 0;
          ctx.strokeStyle = front ? 'rgba(131, 178, 249, 0.09)' : 'rgba(131, 178, 249, 0.025)';
          ctx.beginPath();
          ctx.moveTo(prev.sx, prev.sy);
          ctx.lineTo(sx, sy);
          ctx.stroke();
        }
        prev = { sx, sy, z: rp.z };
      }
    }

    // 3. Back-hemisphere ghost dots for translucent globe depth
    ctx.fillStyle = 'rgba(131, 178, 249, 0.08)';
    for (let i = 0; i < landDots.length; i++) {
      const rp = rotatePoint(landDots[i], sinYaw, cosYaw, sinPitch, cosPitch);
      if (rp.z >= 0) continue;
      ctx.fillRect(cx + rp.x * radius - 0.8, cy - rp.y * radius - 0.8, 1.6, 1.6);
    }

    // 4. Front-hemisphere land dots
    for (let i = 0; i < landDots.length; i++) {
      const rp = rotatePoint(landDots[i], sinYaw, cosYaw, sinPitch, cosPitch);
      if (rp.z < 0) continue;
      const depth = rp.z;
      const alpha = (0.24 + depth * 0.68).toFixed(2);
      const r = isCompact ? 0.95 + depth * 0.85 : 1.15 + depth * 1.1;
      ctx.fillStyle = `rgba(131, 178, 249, ${alpha})`;
      ctx.beginPath();
      ctx.arc(cx + rp.x * radius, cy - rp.y * radius, r, 0, TAU);
      ctx.fill();
    }

    // Crisp rim outline
    ctx.strokeStyle = 'rgba(131, 178, 249, 0.28)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, TAU);
    ctx.stroke();

    // 5. Elevated 3D great-circle network arcs & travelling light pulse
    for (let i = 0; i < arcCurves.length; i++) {
      const arc = arcCurves[i];
      const projected = arc.pts.map((pt) => {
        const rp = rotatePoint(pt, sinYaw, cosYaw, sinPitch, cosPitch);
        return { sx: cx + rp.x * radius, sy: cy - rp.y * radius, z: rp.z };
      });

      ctx.lineWidth = 1.25;
      for (let j = 1; j < projected.length; j++) {
        const a = projected[j - 1];
        const b = projected[j];
        if (a.z < -0.05 && b.z < -0.05) continue;
        const vis = Math.max(0, Math.min(1, ((a.z + b.z) * 0.5 + 0.06) / 0.35));
        ctx.strokeStyle = `rgba(103, 212, 232, ${(vis * 0.44).toFixed(2)})`;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }

      if (!reducedMotion) {
        const t = (pulseTime * arc.speed + arc.phase) % 1;
        const idx = Math.min(projected.length - 1, Math.floor(t * (projected.length - 1)));
        const p = projected[idx];
        if (p.z > 0.02) {
          ctx.fillStyle = 'rgba(103, 212, 232, 0.35)';
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 6.5, 0, TAU);
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 2.4, 0, TAU);
          ctx.fill();
        }
      }
    }

    // 6. Hub pins & crisp pill labels (sorted back-to-front)
    const visibleHubs = hubVecs
      .map((hub) => {
        const rp = rotatePoint(hub.vec, sinYaw, cosYaw, sinPitch, cosPitch);
        return { ...hub, rp, sx: cx + rp.x * radius, sy: cy - rp.y * radius };
      })
      .filter((h) => h.rp.z > 0.04)
      .sort((a, b) => a.rp.z - b.rp.z);

    const pulsePhase = (Math.sin(pulseTime * 3.1) + 1) * 0.5;
    ctx.font = `600 ${isCompact ? 9.5 : 10.5}px "Plus Jakarta Sans", -apple-system, sans-serif`;
    ctx.textBaseline = 'middle';

    for (const h of visibleHubs) {
      const fade = Math.max(0, Math.min(1, (h.rp.z - 0.04) / 0.24));
      if (fade <= 0.02) continue;

      const pinColor = h.main ? '#67D4E8' : '#FFFFFF';
      const ringRadius = h.main ? 10 + pulsePhase * 8 : 9;

      ctx.save();
      ctx.globalAlpha = fade;

      // Halo ring
      ctx.fillStyle = h.main ? `rgba(103, 212, 232, ${(0.28 - pulsePhase * 0.14).toFixed(2)})` : 'rgba(255, 255, 255, 0.2)';
      ctx.beginPath();
      ctx.arc(h.sx, h.sy, ringRadius, 0, TAU);
      ctx.fill();

      // Solid core pin
      ctx.fillStyle = pinColor;
      ctx.beginPath();
      ctx.arc(h.sx, h.sy, h.main ? 5 : 3.8, 0, TAU);
      ctx.fill();

      // Pill badge positioned cleanly beside pin
      const padX = 9;
      const pillH = isCompact ? 20 : 22;
      const textW = ctx.measureText(h.label).width;
      const pillW = textW + padX * 2;
      const gap = 12;
      let px = h.labelAlign === 'left' ? h.sx - gap - pillW : h.sx + gap;
      if (px < 10) px = h.sx + gap;
      if (px + pillW > width - 10) px = h.sx - gap - pillW;
      const py = Math.max(10, Math.min(height - pillH - 12, h.sy - pillH / 2 + h.dy));

      ctx.fillStyle = h.main ? 'rgba(14, 17, 94, 0.94)' : 'rgba(14, 17, 94, 0.88)';
      ctx.strokeStyle = h.main ? 'rgba(103, 212, 232, 0.72)' : 'rgba(131, 178, 249, 0.45)';
      ctx.lineWidth = 1;
      drawRoundedRect(ctx, px, py, pillW, pillH, pillH / 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'left';
      ctx.fillText(h.label, px + padX, py + pillH / 2 + 0.5);

      ctx.restore();
    }
  }

  function tick(now) {
    rafId = null;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    pulseTime += dt;

    let keepRunning = !reducedMotion && inView;

    if (targetYaw !== null && targetPitch !== null && !isDragging) {
      const dYaw = wrapPi(targetYaw - yaw);
      const dPitch = targetPitch - pitch;
      const ease = 1 - Math.exp(-dt * 5.2);
      yaw = wrapPi(yaw + dYaw * ease);
      pitch += dPitch * ease;
      if (Math.abs(dYaw) < 0.002 && Math.abs(dPitch) < 0.002) {
        yaw = targetYaw;
        pitch = targetPitch;
        targetYaw = null;
        targetPitch = null;
      }
      keepRunning = true;
    } else if (!reducedMotion && !isDragging && now >= pauseUntil) {
      yaw = wrapPi(yaw - dt * 0.28);
      pitch += (BASE_PITCH - pitch) * (1 - Math.exp(-dt * 1.4));

      // Sync active legend card to the front-most visible hub while auto-spinning
      const sinY = Math.sin(yaw);
      const cosY = Math.cos(yaw);
      const sinP = Math.sin(pitch);
      const cosP = Math.cos(pitch);
      let frontHub = null;
      let bestZ = 0.35;
      for (let i = 0; i < hubVecs.length; i++) {
        const hv = hubVecs[i];
        const z = rotatePoint(hv.vec, sinY, cosY, sinP, cosP).z;
        if (z > bestZ) {
          bestZ = z;
          frontHub = hv;
        }
      }
      if (frontHub) setActiveLegend(frontHub.id);
    }

    draw();

    if (keepRunning) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function ensureLoop() {
    if (rafId !== null) return;
    lastTime = performance.now();
    rafId = requestAnimationFrame(tick);
  }

  // Pointer drag rotation
  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true;
    targetYaw = null;
    targetPitch = null;
    lastPtrX = e.clientX;
    lastPtrY = e.clientY;
    stage.classList.add('is-dragging');
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unsupported
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastPtrX;
    const dy = e.clientY - lastPtrY;
    lastPtrX = e.clientX;
    lastPtrY = e.clientY;
    yaw = wrapPi(yaw + dx * 0.0055);
    pitch = Math.max(-40 * DEG2RAD, Math.min(40 * DEG2RAD, pitch + dy * 0.0045));
    draw();
  });

  const endDrag = (e) => {
    if (!isDragging) return;
    isDragging = false;
    pauseUntil = performance.now() + 1800;
    stage.classList.remove('is-dragging');
    try {
      if (e && e.pointerId !== undefined) canvas.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
    if (!reducedMotion && inView) ensureLoop();
  };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', endDrag);

  // Legend hub buttons
  legendBtns.forEach((btn) => {
    btn.addEventListener('click', () => focusHub(btn.dataset.globeHub));
  });

  if ('ResizeObserver' in window) {
    new ResizeObserver(() => resize()).observe(stage);
  } else {
    window.addEventListener('resize', resize);
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries) => {
        inView = entries[0].isIntersecting;
        if (inView && !reducedMotion) ensureLoop();
      },
      { threshold: 0.05 }
    ).observe(stage);
  }

  resize();
  if (!reducedMotion) ensureLoop();
}
