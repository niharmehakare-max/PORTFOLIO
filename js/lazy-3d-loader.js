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

  window.__3dEngineStatus = 'idle'; // 'idle', 'loading', 'loaded'
  const pendingCallbacks = [];

  function getLoadingIndicator() {
    let el = document.getElementById('spatial-lazy-indicator');
    if (!el) {
      el = document.createElement('div');
      el.id = 'spatial-lazy-indicator';
      el.className = 'spatial-lazy-indicator';
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = `
        <div class="lazy-badge-card">
          <span class="lazy-badge-kanji" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
              <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
              <line x1="12" y1="22.08" x2="12" y2="12"/>
            </svg>
          </span>
          <div class="lazy-badge-body">
            <span class="lazy-badge-title">INITIALIZING 3D WORLD</span>
            <span class="lazy-badge-sub">Loading Spatial Assets...</span>
          </div>
          <div class="lazy-badge-spinner"></div>
        </div>
      `;
      document.body.appendChild(el);
    }
    return el;
  }

  function showLoadingIndicator(show) {
    const el = getLoadingIndicator();
    if (show) {
      el.classList.add('active');
    } else {
      el.classList.remove('active');
    }
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      // Check if already injected
      const existing = document.querySelector(`script[src="${src}"]`);
      if (existing) {
        if (existing.dataset.loaded === 'true') {
          resolve();
          return;
        }
        existing.addEventListener('load', () => resolve());
        existing.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)));
        return;
      }

      const script = document.createElement('script');
      script.src = src;
      script.async = false;
      script.onload = () => {
        script.dataset.loaded = 'true';
        resolve();
      };
      script.onerror = (e) => reject(new Error(`Failed to load ${src}`));
      document.body.appendChild(script);
    });
  }

  window.loadSpatial3DEngine = function (callback) {
    if (window.spatialWorld) {
      if (typeof callback === 'function') callback(window.spatialWorld);
      return;
    }

    if (typeof callback === 'function') {
      pendingCallbacks.push(callback);
    }

    if (window.__3dEngineStatus === 'loading') {
      return;
    }

    window.__3dEngineStatus = 'loading';
    showLoadingIndicator(true);

    // async=false preserves execution order while the 3D scripts download together.
    Promise.all(['js/three.min.js', 'js/OrbitControls.js', 'js/photo-mode.js', 'js/crt-lab.js', 'js/world3d.js'].map(loadScript))
      .then(() => {
        window.__3dEngineStatus = 'loaded';
        showLoadingIndicator(false);

        // Ensure SpatialWorld3D instance is created
        if (!window.spatialWorld && typeof SpatialWorld3D !== 'undefined') {
          window.spatialWorld = new SpatialWorld3D();
        }

        while (pendingCallbacks.length > 0) {
          const cb = pendingCallbacks.shift();
          try {
            cb(window.spatialWorld);
          } catch (err) {
            console.error('Error executing 3D callback:', err);
          }
        }
      })
      .catch((err) => {
        console.error('Error loading 3D spatial engine:', err);
        window.__3dEngineStatus = 'idle';
        showLoadingIndicator(false);
      });
  };

  // Intercept 3D trigger buttons so they trigger on-demand loading
  function bind3DTriggers() {
    const triggerSelectors = [
      '#mob-nav-3d-btn',
      '#hero-3d-enter-btn',
      '.return-to-3d-btn'
    ];

    const zoneMap = {
      'about-return-3d': 'about',
      'projects-return-3d': 'projects',
      'experience-return-3d': 'experience',
      'contact-return-3d': 'contact',
      'gaming-return-3d': 'gaming',
      'spotify-return-3d': 'spotify'
    };

    document.addEventListener(
      'click',
      (e) => {
        const target = e.target.closest(triggerSelectors.join(','));
        if (!target) return;

        if (!window.spatialWorld) {
          e.preventDefault();
          e.stopPropagation();

          if (typeof window.closeMobileNav === 'function') window.closeMobileNav();
          document.querySelectorAll('.about-overlay.active').forEach(ov => ov.classList.remove('active'));
          document.body.style.overflow = '';

          window.loadSpatial3DEngine((world) => {
            if (world) {
              world.toggleFull3DMode();
              const zone = zoneMap[target.id];
              if (zone) {
                world.navigateToZone(zone);
              }
            }
          });
        }
      },
      true
    );
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind3DTriggers);
  } else {
    bind3DTriggers();
  }

  // An idle callback can run mid-scroll. Only build the desktop scene
  // when its hero is visible. Explicit 3D buttons still load immediately.
  if (!isMobile) {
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
