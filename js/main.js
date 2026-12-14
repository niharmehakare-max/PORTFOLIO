/* ============================================
   MAIN - DOMContentLoaded Shell
   Optimized with Lazy & Deferred Section Modular Loading
   for high-efficiency Mobile Chrome performance
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Critical Above-The-Fold Path: Hero, Micro-Interactions, and About
  if (typeof initHero === 'function') initHero();
  if (typeof initMicroInteractions === 'function') initMicroInteractions();
  if (typeof initAbout === 'function') initAbout();

  // 2. Secondary Modules: Defer execution to idle time or first user interaction
  let deferredLoaded = false;
  function initDeferredModules() {
    if (deferredLoaded) return;
    deferredLoaded = true;

    if (typeof initProjects === 'function') initProjects();
    if (typeof initExperience === 'function') initExperience();
    if (typeof initContact === 'function') initContact();
    if (typeof initGaming === 'function') initGaming();
    if (typeof initSpotify === 'function') initSpotify();
    if (typeof initBlueprintMap === 'function') initBlueprintMap(chapters);
  }

  // All six chapters share the same navigation and existing opening actions.
  const chapters = [
    ['about', 'About', 'openAbout'], ['projects', 'Projects', 'openProjects'],
    ['experience', 'Experience', 'openExperience'], ['gaming', 'Gaming', 'openGamingOverlay'],
    ['spotify', 'Music', 'openSpotifyOverlay'], ['contact', 'Contact', 'openContact']
  ];
  for (const [index, [current, title]] of chapters.entries()) {
    const overlay = document.getElementById(current + '-overlay');
    overlay.tabIndex = -1;
    const header = document.createElement('header');
    header.className = 'chapter-bar';
    const nav = document.createElement('nav');
    nav.setAttribute('aria-label', 'Portfolio chapters');
    const select = document.createElement('select');
    select.setAttribute('aria-label', 'Switch chapter');
    for (const [id, label, action] of chapters) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      if (id === current) button.setAttribute('aria-current', 'page');
      button.onclick = () => {
        initDeferredModules();
        if (current === id) {
          overlay.querySelector('.parchment-scroll-container').scrollTop = 0;
          return;
        }
        window[action]();
        document.getElementById(id + '-overlay').focus({ preventScroll: true });
      };
      nav.append(button);
      select.add(new Option(label, id, false, id === current));
    }
    select.onchange = () => {
      nav.children[select.selectedIndex].click();
      select.value = current;
    };
    header.append(overlay.querySelector('.return-to-3d-btn'), nav, select, overlay.querySelector('.paper-close'));
    overlay.prepend(header);
    // Follow the same order as the chapter bar. Contact returns to the cover.
    if (index + 1 < chapters.length) {
      overlay.querySelector('.turn-page').onclick = () => nav.children[index + 1].click();
    }
    overlay.setAttribute('aria-label', title);
  }

  // Pre-emptively initialize if user taps any nav or hero dock trigger before idle fires
  const navTriggers = [
    '#nav-projects-btn', '#mob-nav-projects-btn', '#cover-projects',
    '#nav-experience-btn', '#mob-nav-experience-btn',
    '#nav-contact-btn', '#mob-nav-contact-btn',
    '#nav-gaming-btn', '#mob-nav-gaming-btn', '#hero-gaming-dock-btn',
    '#nav-spotify-btn', '#mob-nav-spotify-btn', '#hero-spotify-dock-btn',
    '#nav-map-btn', '#mob-nav-map-btn', '#browse-chapters'
  ];

  function onFirstNavInteraction(e) {
    if (e.target.closest(navTriggers.join(','))) {
      initDeferredModules();
      document.removeEventListener('pointerdown', onFirstNavInteraction, true);
      document.removeEventListener('click', onFirstNavInteraction, true);
    }
  }
  document.addEventListener('pointerdown', onFirstNavInteraction, true);
  document.addEventListener('click', onFirstNavInteraction, true);

  // Initialize during browser idle time so main thread remains 100% fluid
  if ('requestIdleCallback' in window) {
    requestIdleCallback(() => initDeferredModules(), { timeout: 1800 });
  } else {
    setTimeout(initDeferredModules, 800);
  }
});