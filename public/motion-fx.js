// Lightweight Framer-Grade Motion & Scroll Choreography Engine
// Zero-dependency, GPU-composited, progressive enhancement with full prefers-reduced-motion support.

export function initMotionFx() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // 1. Top Scroll Progress Bar
  let progressBar = document.getElementById('scrollProgressBar');
  if (!progressBar) {
    progressBar = document.createElement('div');
    progressBar.id = 'scrollProgressBar';
    progressBar.className = 'scroll-progress-bar';
    progressBar.setAttribute('aria-hidden', 'true');
    document.body.prepend(progressBar);
  }

  // 2. Cursor-Tracking Specular Spotlight (works even on reduced motion as static hover feel)
  if (finePointer) {
    document.querySelectorAll('[data-spotlight]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
        el.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
      }, { passive: true });
    });
  }

  if (reducedMotion) {
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  // Enable scroll-reveal initial hidden state only when motion is active
  document.documentElement.classList.add('has-motion');

  // 3. Choreographed Scroll Reveals
  const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = Number(el.dataset.revealDelay || 0);
          if (delay > 0) {
            el.style.setProperty('--reveal-delay', `${delay}ms`);
          }
          el.classList.add('is-revealed');
          revealObs.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
    );

    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
  }

  // 4. Tabular Count-Up Counters
  const countEls = Array.from(document.querySelectorAll('[data-count-to]'));
  if ('IntersectionObserver' in window && countEls.length) {
    const animateCount = (el) => {
      const target = Number(el.dataset.countTo);
      if (!Number.isFinite(target)) return;
      const decimals = Number(el.dataset.countDecimals || 0);
      const suffix = el.dataset.countSuffix || '';
      const prefix = el.dataset.countPrefix || '';
      const duration = Number(el.dataset.countDuration || 1150);
      const start = performance.now();

      const step = (now) => {
        const t = Math.min((now - start) / duration, 1);
        // Expo ease-out for crisp Framer deceleration
        const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        const val = target * eased;
        const formatted = decimals > 0
          ? val.toFixed(decimals)
          : Math.round(val).toLocaleString('en-US');
        el.textContent = `${prefix}${formatted}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      };

      requestAnimationFrame(step);
    };

    const countObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCount(entry.target);
          countObs.unobserve(entry.target);
        });
      },
      { threshold: 0.25 }
    );

    countEls.forEach((el) => countObs.observe(el));
  }

  // 5. Scroll-Linked Parallax + Progress Bar (single rAF loop)
  const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
  let rafPending = false;

  const updateScrollFx = () => {
    rafPending = false;
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
    progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;

    if (window.innerWidth <= 860 || !parallaxEls.length) {
      parallaxEls.forEach((el) => el.style.setProperty('--parallax-y', '0px'));
      return;
    }

    const vh = window.innerHeight;
    for (let i = 0; i < parallaxEls.length; i++) {
      const el = parallaxEls[i];
      const speed = Number(el.dataset.parallax || 0);
      if (!speed) continue;
      const rect = el.getBoundingClientRect();
      // Skip elements far offscreen
      if (rect.bottom < -160 || rect.top > vh + 160) continue;
      // Normalized progress from -1 (below viewport) to +1 (above viewport)
      const center = rect.top + rect.height * 0.5;
      const norm = Math.max(-1, Math.min(1, (vh * 0.5 - center) / (vh * 0.65)));
      const offset = norm * speed;
      el.style.setProperty('--parallax-y', `${offset.toFixed(2)}px`);
    }
  };

  const onScroll = () => {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(updateScrollFx);
  };

  updateScrollFx();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
}
