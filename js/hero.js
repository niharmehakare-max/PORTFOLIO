function initHero() {
  document.getElementById('cover-projects').addEventListener('click', () => window.openProjects());

  // ---------- Mobile Navigation Drawer Controller ----------
  const navMobileToggle = document.getElementById('nav-mobile-toggle');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
  const mobileNavBackdrop = document.getElementById('mobile-nav-backdrop');
  const mobNavAbout = document.getElementById('mob-nav-about-btn');
  const mobNavExperience = document.getElementById('mob-nav-experience-btn');

  function openMobileNav() {
    if (navMobileToggle && mobileNavDrawer) {
      navMobileToggle.classList.add('active');
      navMobileToggle.setAttribute('aria-expanded', 'true');
      mobileNavDrawer.classList.add('active');
      mobileNavDrawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeMobileNav() {
    if (navMobileToggle && mobileNavDrawer) {
      navMobileToggle.classList.remove('active');
      navMobileToggle.setAttribute('aria-expanded', 'false');
      mobileNavDrawer.classList.remove('active');
      mobileNavDrawer.setAttribute('aria-hidden', 'true');
      if (!document.querySelector('.about-overlay.active')) {
        document.body.style.overflow = '';
      }
    }
  }

  if (navMobileToggle) {
    navMobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (mobileNavDrawer.classList.contains('active')) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });
  }

  if (mobileNavBackdrop) {
    mobileNavBackdrop.addEventListener('click', closeMobileNav);
  }

  // Hook mobile drawer buttons whose modules don't bind mob-* directly
  if (mobNavAbout) {
    mobNavAbout.addEventListener('click', (e) => {
      e.preventDefault();
      closeMobileNav();
      const aboutBtn = document.getElementById('nav-about-btn');
      if (aboutBtn) aboutBtn.click();
    });
  }

  if (mobNavExperience) {
    mobNavExperience.addEventListener('click', (e) => {
      e.preventDefault();
      closeMobileNav();
      const expBtn = document.getElementById('nav-experience-btn');
      if (expBtn) expBtn.click();
    });
  }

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
