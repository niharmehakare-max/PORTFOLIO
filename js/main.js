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
  for (const [index, [current, title, open]] of chapters.entries()) {
    const overlay = document.getElementById(current + '-overlay');
    const links = document.querySelectorAll('#nav-' + current + '-btn, #mob-nav-' + current + '-btn, #hero-' + current + '-dock-btn');
    links.forEach(link => {
      link.addEventListener('click', event => {
        if (link.matches('a') && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) return;
        event.preventDefault();
        initDeferredModules();
        window.closeMobileNav();
        window[open]();
      });
    });
    overlay.tabIndex = -1;
    overlay.setAttribute('role', 'region');
    const header = document.createElement('header');
    header.className = 'chapter-bar';
    const nav = document.createElement('nav');
    nav.setAttribute('aria-label', 'Portfolio chapters');
    const select = document.createElement('select');
    select.setAttribute('aria-label', 'Switch chapter');
    for (const [number, [id, label, action]] of chapters.entries()) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.setAttribute('aria-keyshortcuts', String(number + 1));
      button.title = label + ' (' + (number + 1) + ')';
      if (id === current) button.setAttribute('aria-current', 'page');
      button.onclick = () => {
        initDeferredModules();
        if (current === id) {
          overlay.querySelector('.parchment-scroll-container').scrollTop = 0;
          return;
        }
        window[action]();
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

  initChapterHistory(chapters, initDeferredModules);

  window.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.repeat || event.isComposing ||
        event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const chapter = chapters[Number(event.key) - 1];
    if (!chapter || document.body.classList.contains('mode-3d-fullscreen') ||
        document.querySelector('dialog[open]') || event.target.isContentEditable ||
        event.target.matches('input, textarea, select')) return;
    event.preventDefault();
    initDeferredModules();
    window[chapter[2]]();
  });

  // Pre-emptively initialize if user taps any nav or hero dock trigger before idle fires
  const navTriggers = ['#cover-projects', '#nav-map-btn', '#mob-nav-map-btn', '#browse-chapters'];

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

// Keep all entry points (cover, contents, chapter links and 3D) in sync.
function initChapterHistory(chapters, initModules) {
  const coverTitle = document.title;
  const routes = chapters.map(([id, title, action]) => ({
    hash: document.getElementById('nav-' + id + '-btn').hash,
    title: title + ' — Nihar Mehakare',
    open: action,
    overlay: document.getElementById(id + '-overlay'),
    scroll: document.getElementById(id + '-scroll')
  }));
  const positions = new Map();
  let current;
  let entry = history.state?.chapterEntry;
  let opener;
  const background = document.querySelectorAll('#main-nav, #hero, #webgl-container, #webgl-minimap-modal');

  function setChapter(next) {
    if (next && !current) {
      opener = document.activeElement;
    }
    const previous = current;
    current = next;
    document.title = next?.title ?? coverTitle;
    background.forEach(element => { element.inert = Boolean(next); });
    if (next) {
      next.overlay.focus({ preventScroll: true });
    } else if (previous && !document.body.classList.contains('mode-3d-fullscreen')) {
      const target = opener && opener !== document.body && opener.getClientRects().length
        ? opener : document.querySelector('.nav-logo');
      target.focus({ preventScroll: true });
    }
  }

  function rememberPosition() {
    if (current) positions.set(entry ?? current.hash, current.scroll.scrollTop);
  }

  function restore() {
    const next = routes.find(route => route.hash === location.hash);
    rememberPosition();
    entry = history.state?.chapterEntry;
    document.querySelector('#paper-exp-modal[open]')?.close();
    document.querySelector('#manuscript-map-modal[open]')?.close();
    if (next) {
      initModules();
      window.closeMobileNav?.();
      window[next.open]();
      next.scroll.scrollTop = positions.get(entry ?? next.hash) ?? 0;
    } else if (current) {
      current.overlay.querySelector('.paper-close').click();
    }
    setChapter(next);
  }

  // Observe the completed swap so removing one chapter and showing the next
  // produces one history entry. A popstate has already set current in restore().
  const observer = new MutationObserver(() => {
    const next = routes.find(route => route.overlay.classList.contains('active'));
    if (next === current) return;
    rememberPosition();
    setChapter(next);
    entry = performance.timeOrigin + performance.now();
    history.pushState({ chapterEntry: entry }, '', location.pathname + location.search + (next?.hash ?? ''));
  });
  routes.forEach(({ overlay }) => observer.observe(overlay, { attributes: true, attributeFilter: ['class'] }));
  window.addEventListener('popstate', restore);
  if (location.hash) restore();
}
