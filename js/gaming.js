/* ============================================
   GAMING DOJO OVERLAY MODULE (js/gaming.js)
   Standalone Parchment Overlay for Chapter 06
   ============================================ */

function initGaming() {
  const gamingOverlay = document.getElementById('gaming-overlay');
  const gamingCloseBtn = document.getElementById('gaming-close');
  const gamingReturn3dBtn = document.getElementById('gaming-return-3d');
  const journeyToSpotifyBtn = document.getElementById('journey-to-spotify');

  function openGaming() {
    // Close other overlays first for seamless transition
    const allOverlays = [
      document.getElementById('about-overlay'),
      document.getElementById('projects-overlay'),
      document.getElementById('experience-overlay'),
      document.getElementById('contact-overlay'),
      document.getElementById('spotify-overlay')
    ];
    allOverlays.forEach(ol => {
      if (ol && ol.classList.contains('active')) {
        ol.classList.remove('active');
      }
    });

    if (gamingOverlay) {
      gamingOverlay.querySelectorAll('img[data-src]').forEach(image => {
        image.src = image.dataset.src;
        image.removeAttribute('data-src');
      });
      gamingOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      gamingOverlay.scrollTop = 0;
      const scrollCont = document.getElementById('gaming-scroll');
      if (scrollCont) scrollCont.scrollTop = 0;
    }

    // Sound effect
    if (window.audioEngine && typeof window.audioEngine.playPaperRustle === 'function') {
      window.audioEngine.playPaperRustle();
    } else if (typeof window.playFurinChime === 'function') {
      window.playFurinChime();
    }
  }

  function closeGaming(enter3D = false) {
    if (gamingOverlay) {
      gamingOverlay.classList.remove('active');
    }
    document.body.style.overflow = '';
    if (window.spatialWorld && (enter3D || window.spatialWorld.isFull3DMode)) {
      if (enter3D && !window.spatialWorld.isFull3DMode && typeof window.spatialWorld.toggleFull3DMode === 'function') {
        window.spatialWorld.toggleFull3DMode();
      }
      if (typeof window.spatialWorld.navigateToZone === 'function') {
        window.spatialWorld.navigateToZone('gaming');
      }
    }
  }

  // Wire up desktop nav, hero dock, and mobile drawer triggers
  ['nav-gaming-btn', 'hero-gaming-dock-btn', 'mob-nav-gaming-btn'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (typeof window.closeMobileNav === 'function') window.closeMobileNav();
        openGaming();
      });
    }
  });

  if (gamingCloseBtn) {
    gamingCloseBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeGaming(false);
    });
  }

  if (gamingReturn3dBtn) {
    gamingReturn3dBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeGaming(true);
    });
  }

  // Journey bridge to Spotify
  if (journeyToSpotifyBtn) {
    journeyToSpotifyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeGaming(false);
      setTimeout(() => {
        if (typeof window.openSpotifyOverlay === 'function') {
          window.openSpotifyOverlay();
        }
      }, 200);
    });
  }

  // Keyboard shortcut (ESC)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && gamingOverlay && gamingOverlay.classList.contains('active')) {
      closeGaming(false);
    }
  });

  // Global exports
  window.openGamingOverlay = openGaming;
  window.closeGamingOverlay = closeGaming;
  window.openGamingSection = openGaming;
}

// Make initGaming available globally
window.initGaming = initGaming;
