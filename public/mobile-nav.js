// Shared Mobile Navigation Drawer — Consistent across all PT Daelim Indonesia pages
(function initMobileDrawer() {
  const drawer = document.getElementById('mobileDrawer');
  const openBtn = document.getElementById('mobileMenuBtn');
  const closeBtn = document.getElementById('mobileDrawerClose');
  if (!drawer || !openBtn) return;

  const open = () => {
    drawer.hidden = false;
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    if (drawer.hidden) return;
    drawer.hidden = true;
    openBtn.setAttribute('aria-expanded', 'false');
    const modal = document.getElementById('modalBackdrop');
    if (!modal || modal.hidden) {
      document.body.style.overflow = '';
    }
  };

  openBtn.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) close();
  });
  drawer.querySelectorAll('a, button').forEach((el) => {
    if (el !== closeBtn) el.addEventListener('click', close);
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
})();
