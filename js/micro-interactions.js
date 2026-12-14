/* ==========================================================================
   MICRO-INTERACTIONS & CREATIVE PHYSICS ENGINE
   Inspired by: ollivere.webflow.io, danilodemarco.com, www.thibaut.cool,
                bulbs.simondupety.com, niccolomiranda.com, 2xa.studio, bleibtgleich.dev
   ========================================================================== */

function initMicroInteractions() {
  // ============================================
  // 1. WEB AUDIO AMBIANCE SYNTHESIZER (Bulbs style)
  // ============================================
  let audioCtx = null;
  let soundEnabled = false;

  function initAudioContext() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  // Acoustic Soroban / Mechanical Typewriter key clack
  function playClickSound(freq = 480) {
    if (!soundEnabled || !audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(120, audioCtx.currentTime + 0.045);

      gain.gain.setValueAtTime(0.065, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.045);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.045);
    } catch (e) {
      // Audio autoplay policy fallback
    }
  }

  // Soft calligraphic brush glide / paper rustle
  function playHoverSound() {
    if (!soundEnabled || !audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(620, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(740, audioCtx.currentTime + 0.035);

      gain.gain.setValueAtTime(0.018, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0008, audioCtx.currentTime + 0.035);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.035);
    } catch (e) { }
  }

  // Shishi-Odoshi (Bamboo Water Drop / Ceramic Ring) for section opening transitions
  function playShishiOdoshiSound() {
    if (!soundEnabled || !audioCtx) return;
    try {
      const now = audioCtx.currentTime;
      // Primary resonance
      const osc1 = audioCtx.createOscillator();
      const gain1 = audioCtx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(520, now);
      osc1.frequency.exponentialRampToValueAtTime(320, now + 0.12);
      gain1.gain.setValueAtTime(0.08, now);
      gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
      osc1.connect(gain1);
      gain1.connect(audioCtx.destination);
      osc1.start();
      osc1.stop(now + 0.12);

      // Ceramic harmonic shimmer
      const osc2 = audioCtx.createOscillator();
      const gain2 = audioCtx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(1040, now);
      osc2.frequency.exponentialRampToValueAtTime(840, now + 0.08);
      gain2.gain.setValueAtTime(0.03, now);
      gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
      osc2.connect(gain2);
      gain2.connect(audioCtx.destination);
      osc2.start();
      osc2.stop(now + 0.08);
    } catch (e) { }
  }

  // Sound toggle button wiring
  const soundToggles = document.querySelectorAll('.sound-toggle');
  soundToggles.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      initAudioContext();
      soundEnabled = !soundEnabled;
      soundToggles.forEach(b => {
        b.classList.toggle('active', soundEnabled);
        b.setAttribute('aria-pressed', String(soundEnabled));
        const label = b.querySelector('.sound-label');
        if (label) label.textContent = soundEnabled ? 'SFX ON' : 'SFX';
      });
      if (soundEnabled) playClickSound(560);
    });
  });

  // ============================================
  // 4. Update only the progress bar, once per frame, for the visible chapter.
  // ============================================
  const progress = document.getElementById('global-scroll-progress');
  if (progress && !CSS.supports('(timeline-scope: --chapter) and (animation-timeline: scroll())')) {
    let frame = 0;
    function updateProgress() {
      frame = 0;
      const scroller = document.querySelector('.about-overlay.active .parchment-scroll-container')
        || document.scrollingElement;
      const range = scroller.scrollHeight - scroller.clientHeight;
      const ratio = range > 0 ? Math.min(1, Math.max(0, scroller.scrollTop / range)) : 0;
      progress.style.transform = 'scaleX(' + ratio + ')';
    }
    function scheduleProgress() {
      if (!frame) frame = requestAnimationFrame(updateProgress);
    }
    const chapters = new MutationObserver(scheduleProgress);
    document.querySelectorAll('.about-overlay').forEach(overlay => {
      chapters.observe(overlay, { attributes: true, attributeFilter: ['class'] });
      overlay.querySelector('.parchment-scroll-container')?.addEventListener('scroll', scheduleProgress, { passive: true });
    });
    window.addEventListener('scroll', scheduleProgress, { passive: true });
    window.addEventListener('resize', scheduleProgress);
    scheduleProgress();
  }

  // ============================================
  // 6. KEYBOARD CHAPTER SHORTCUTS
  // ============================================
  window.addEventListener('keydown', (e) => {
    // When in 3D exploration mode, NEVER intercept movement keys (WASD, arrows) or letters
    if (document.body.classList.contains('mode-3d-fullscreen')) return;

    if (document.querySelector('dialog[open]') || document.activeElement?.matches('input, textarea, select')) {
      return;
    }

    const key = e.key.toLowerCase();

    if (key === '1') {
      e.preventDefault();
      playShishiOdoshiSound();
      const btn = document.getElementById('nav-about-btn');
      if (btn) btn.click();
    } else if (key === '2') {
      e.preventDefault();
      playShishiOdoshiSound();
      const btn = document.getElementById('nav-projects-btn');
      if (btn) btn.click();
    } else if (key === '3') {
      e.preventDefault();
      playShishiOdoshiSound();
      const btn = document.getElementById('nav-experience-btn');
      if (btn) btn.click();
    } else if (key === '4') {
      e.preventDefault();
      playShishiOdoshiSound();
      const btn = document.getElementById('nav-contact-btn');
      if (btn) btn.click();
    }
  });

  // ============================================
  // 7. HERO WHEEL SCROLL BRIDGE (Ollivere style)
  // ============================================
  const heroSection = document.getElementById('hero');

  if (heroSection) {
    // Wheel down on Hero transitions to About (strictly in 2D mode only)
    heroSection.addEventListener('wheel', (e) => {
      if (document.body.classList.contains('mode-3d-fullscreen')) return;
      if (e.deltaY > 60) {
        const noActiveOverlay = !document.querySelector('.about-overlay.active, .manuscript-map-modal[open]');
        if (noActiveOverlay) {
          playShishiOdoshiSound();
          const aboutBtn = document.getElementById('nav-about-btn');
          if (aboutBtn) aboutBtn.click();
        }
      }
    }, { passive: true });
  }

  // Bind acoustic chime to main navigation links
  ['nav-about-btn', 'nav-projects-btn', 'nav-experience-btn', 'nav-contact-btn', 'nav-gaming-btn', 'nav-spotify-btn'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', () => {
        playShishiOdoshiSound();
      });
    }
  });

  // ============================================
  // Global Audio Bridge for Overlays & Cards
  window.playPortfolioClick = playClickSound;
  window.playPortfolioHover = playHoverSound;
  window.playShishiOdoshi = playShishiOdoshiSound;
}

