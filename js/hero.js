function initHero() {
  document.getElementById('cover-projects').addEventListener('click', () => window.openProjects());

  // ---------- Mobile Navigation Drawer Controller ----------
  const navMobileToggle = document.getElementById('nav-mobile-toggle');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
  function openMobileNav() {
    if (!mobileNavDrawer.open) {
      navMobileToggle.setAttribute('aria-expanded', 'true');
      mobileNavDrawer.showModal();
      mobileNavDrawer.scrollTop = 0;
    }
  }

  function closeMobileNav() {
    if (mobileNavDrawer.open) {
      navMobileToggle.setAttribute('aria-expanded', 'false');
      mobileNavDrawer.close();
    }
  }

  navMobileToggle.addEventListener('click', openMobileNav);
  document.getElementById('mobile-nav-close').addEventListener('click', closeMobileNav);
  mobileNavDrawer.addEventListener('cancel', closeMobileNav);
  mobileNavDrawer.addEventListener('click', event => {
    if (event.target === mobileNavDrawer && event.clientX < mobileNavDrawer.getBoundingClientRect().left) {
      closeMobileNav();
    }
  });
  matchMedia('(min-width: 1025px)').addEventListener('change', event => {
    if (event.matches) closeMobileNav();
  });

  const mobNav3d = document.getElementById('mob-nav-3d-btn');
  if (mobNav3d) {
    mobNav3d.addEventListener('click', (e) => {
      e.preventDefault();
      closeMobileNav();
      if (window.spatialWorld) {
        window.spatialWorld.toggleFull3DMode();
      }
    });
  }

  window.closeMobileNav = closeMobileNav;

}
