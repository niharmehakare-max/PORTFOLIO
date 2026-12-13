// Game library
function initGaming() {
  const gamingOverlay = document.getElementById('gaming-overlay');
  const gamingCloseBtn = document.getElementById('gaming-close');
  const gamingReturn3dBtn = document.getElementById('gaming-return-3d');

  const selector = gamingOverlay.querySelector('.game-select');
  const games = [...gamingOverlay.querySelectorAll('[data-game-id]')];
  let selectedGame = 0;
  function selectGame(index) {
    selectedGame = index;
    games.forEach((game, i) => {
      game.hidden = i !== index;
      selector.children[i].setAttribute('aria-pressed', i === index);
    });
    const image = games[index].querySelector('img');
    if (image.dataset.src) {
      image.src = image.dataset.src;
      image.removeAttribute('data-src');
    }
  }
  games.forEach((game, index) => {
    const choice = document.createElement('button');
    choice.type = 'button';
    choice.textContent = game.querySelector('.game-title').textContent;
    choice.addEventListener('click', () => selectGame(index));
    choice.addEventListener('keydown', event => {
      const delta = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[event.key];
      if (!delta) return;
      event.preventDefault();
      const next = (index + delta + games.length) % games.length;
      selectGame(next);
      selector.children[next].focus();
    });
    selector.append(choice);
  });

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
      selectGame(selectedGame);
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
