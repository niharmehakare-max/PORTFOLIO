/* ==========================================================================
   LAZY 3D WORLD ENGINE LOADER (js/lazy-3d-loader.js)
   Drastically cuts initial mobile page payload by ~1,000 KB and defers
   Three.js + OrbitControls + SpatialWorld3D execution until requested.
   ========================================================================== */

(function () {
  const isMobile =
    window.innerWidth <= 768 ||
    /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.maxTouchPoints > 1 && window.innerWidth <= 1024);

  window.__3dEngineStatus = 'idle';
  const status = document.getElementById('world-status');
  const notice = status.closest('.world-status');
  const container = document.getElementById('webgl-container');
  let loading = null;
  let requested = null;
  let statusTimer;

  function announce(message, duration) {
    clearTimeout(statusTimer);
    notice.classList.toggle('is-loading', Boolean(requested));
    status.textContent = message;
    if (duration) statusTimer = setTimeout(() => { status.textContent = ''; }, duration);
  }

  function loadScript(src) {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing?.dataset.loaded) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const script = existing || document.createElement('script');
      script.addEventListener('load', () => {
        script.dataset.loaded = 'true';
        resolve();
      }, { once: true });
      script.addEventListener('error', () => {
        script.remove();
        reject(new Error('Could not load ' + src));
      }, { once: true });
      if (!existing) {
        script.async = false;
        script.src = src;
        document.body.appendChild(script);
      }
    });
  }

  async function buildWorld() {
    window.__3dEngineStatus = 'loading';
    notice.classList.add('is-loading');
    // OrbitControls extends Three classes at evaluation time. A failed Three
    // request must not leave an unusable controls script cached for retries.
    await Promise.all([
      loadScript('js/three.min.js').then(() => loadScript('js/OrbitControls.js')),
      loadScript('js/photo-mode.js'), loadScript('js/crt-lab.js'), loadScript('js/garden-trail.js'),
      loadScript('js/garden-scenery.js'), loadScript('js/world3d.js')
    ]);
    if (!window.THREE?.OrbitControls || !window.SpatialWorld3D) throw new Error('Missing 3D engine');
    const world = new window.SpatialWorld3D();
    await world.ready;
    window.spatialWorld = world;
    window.__3dEngineStatus = 'loaded';
    return world;
  }

  // Background prefetch shows just the plane on the desktop preview.
  window.loadSpatial3DEngine = function (callback) {
    if (!loading) {
      loading = buildWorld().catch(error => {
        loading = null;
        window.__3dEngineStatus = 'failed';
        container.classList.remove('scene-ready');
        console.warn('3D preview unavailable', error);
        return null;
      }).finally(() => notice.classList.remove('is-loading'));
    }
    if (callback) loading.then(callback);
    return loading;
  };

  const triggers = '#mob-nav-3d-btn, #hero-3d-enter-btn, .return-to-3d-btn';
  document.addEventListener('click', async event => {
    const target = event.target.closest(triggers);
    if (!target) {
      // If the visitor has moved on, do not jump into 3D when a slow load completes.
      if (requested && event.target.closest('button, a, select')) {
        requested = null;
        announce('');
      }
      return;
    }
    if (window.spatialWorld && !window.spatialWorld.contextLost) return;
    event.preventDefault();
    event.stopPropagation();
    if (window.spatialWorld?.contextLost) {
      announce('3D is unavailable right now. You can still browse the chapters.', 5000);
      return;
    }
    if (requested) return;
    const visit = {};
    requested = visit;
    const chapter = target.closest('.about-overlay');
    window.closeMobileNav?.();
    announce('Preparing the 3D garden…');
    const world = await window.loadSpatial3DEngine();
    if (requested !== visit) return;
    requested = null;
    if (!world) {
      announce('Couldn’t load 3D. Try again or browse the chapters.', 5000);
      return;
    }
    announce('');
    if (document.querySelector('.about-overlay.active') !== chapter || document.querySelector('dialog[open]')) return;
    if (chapter) {
      chapter.classList.remove('active');
      document.body.style.overflow = '';
    }
    if (target.id === 'hero-3d-enter-btn') {
      world.openEntranceDoors();
    } else {
      world.toggleFull3DMode();
      if (chapter) world.navigateToZone(chapter.id.replace('-overlay', ''));
    }
  }, true);

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && requested) {
      requested = null;
      announce('');
    }
  });

  // An idle callback can run mid-scroll. Only build the desktop scene
  // when its hero is visible. Explicit 3D buttons still load immediately.
  if (!isMobile && !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData) {
    function prefetchWhenVisible() {
      if (window.__3dEngineStatus !== 'idle') return;
      if (!document.querySelector('.about-overlay.active')) {
        window.loadSpatial3DEngine();
        return;
      }
      const observer = new MutationObserver(() => {
        if (document.querySelector('.about-overlay.active')) return;
        observer.disconnect();
        schedulePrefetch();
      });
      document.querySelectorAll('.about-overlay').forEach(chapter => {
        observer.observe(chapter, { attributes: true, attributeFilter: ['class'] });
      });
    }

    function schedulePrefetch() {
      if ('requestIdleCallback' in window) {
        requestIdleCallback(prefetchWhenVisible, { timeout: 3500 });
      } else {
        setTimeout(prefetchWhenVisible, 2500);
      }
    }
    window.addEventListener('load', schedulePrefetch);
  }
})();
