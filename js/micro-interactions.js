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

  // Fountain pen nib / typewriter carriage tick
  function playScrambleTick() {
    if (!soundEnabled || !audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(780 + Math.random() * 320, audioCtx.currentTime);

      gain.gain.setValueAtTime(0.012, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.018);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.018);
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
        const label = b.querySelector('.sound-label');
        if (label) label.textContent = soundEnabled ? 'SFX ON' : 'SFX';
      });
      if (soundEnabled) playClickSound(560);
    });
  });

  // ============================================
  // 2. KINETIC TEXT SCRAMBLE / MONOSPACE SHIMMER
  // ============================================
  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+-*/=_';

  function scrambleElement(el, targetText, duration = 650) {
    if (el._isScrambling) return;
    el._isScrambling = true;

    const originalText = targetText || el.dataset.scramble || el.textContent.trim();
    const length = originalText.length;
    const startTime = performance.now();

    function updateFrame(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const revealedCount = Math.floor(progress * length);

      let output = '';
      for (let i = 0; i < length; i++) {
        if (originalText[i] === ' ' || originalText[i] === '\n') {
          output += originalText[i];
        } else if (i < revealedCount) {
          output += originalText[i];
        } else {
          output += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }

      el.textContent = output;

      if (Math.random() < 0.25) {
        playScrambleTick();
      }

      if (progress < 1) {
        requestAnimationFrame(updateFrame);
      } else {
        el.textContent = originalText;
        el._isScrambling = false;
      }
    }

    requestAnimationFrame(updateFrame);
  }

  // IntersectionObserver to automatically trigger text scramble on scroll entry
  const scrambleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const targetText = el.dataset.scramble || el.textContent.trim();
        scrambleElement(el, targetText, 600);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.text-scramble, [data-scramble]').forEach(el => {
    scrambleObserver.observe(el);
    // Also scramble on hover for an interactive micro-delight
    el.addEventListener('mouseenter', () => {
      scrambleElement(el, el.dataset.scramble || el.textContent.trim(), 450);
      playHoverSound();
    });
  });

  // ============================================
  // 3. 3D CARD PERSPECTIVE TILT & SPECULAR GLARE (Thibaut Crépelle style)
  // ============================================
  const tiltSelectors = [
    '.paper-card',
    '.paper-project-card',
    '.project-card-body-grid',
    '.paper-lead-card',
    '.paper-edu-card',
    '.contact-right-hub',
    '.journey-next-card'
  ];

  const tiltCards = document.querySelectorAll(tiltSelectors.join(', '));

  tiltCards.forEach(card => {
    card.classList.add('has-glare');
    if (!card.querySelector('.specular-glare')) {
      const glare = document.createElement('div');
      glare.className = 'specular-glare';
      card.appendChild(glare);
    }

    let isHovered = false;

    card.addEventListener('mouseenter', () => {
      isHovered = true;
      card.style.transition = 'transform 0.1s ease-out, box-shadow 0.25s ease';
      playHoverSound();
    });

    card.addEventListener('mousemove', (e) => {
      if (!isHovered || window.innerWidth <= 1024) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      const tiltX = -y * 9; // degrees
      const tiltY = x * 9;

      card.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateZ(4px)`;

      const glareX = ((x + 0.5) * 100).toFixed(1);
      const glareY = ((y + 0.5) * 100).toFixed(1);
      card.style.setProperty('--glare-x', `${glareX}%`);
      card.style.setProperty('--glare-y', `${glareY}%`);
    });

    card.addEventListener('mouseleave', () => {
      isHovered = false;
      card.style.transition = 'transform 0.5s var(--power-2-ease-out), box-shadow 0.3s ease';
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    });
  });

  // ============================================
  // 4. SCROLL-VELOCITY PHYSICS & INERTIA SKEW (Niccolò Miranda style)
  // ============================================
  const scrollContainers = [
    window,
    document.getElementById('about-scroll'),
    document.getElementById('projects-scroll'),
    document.getElementById('experience-scroll'),
    document.getElementById('contact-scroll'),
    document.getElementById('gaming-scroll'),
    document.getElementById('spotify-scroll')
  ].filter(Boolean);

  let lastScrollTop = 0;
  let lastScrollTime = performance.now();
  let currentVelocity = 0;
  let targetVelocity = 0;
  let isScrollDecaying = false;

  const globalProgress = document.getElementById('global-scroll-progress');

  function updateScrollPhysics(scrollTop, scrollHeight, clientHeight) {
    const now = performance.now();
    const dt = Math.max(10, now - lastScrollTime);
    const delta = scrollTop - lastScrollTop;

    targetVelocity = (delta / dt) * 100; // px/sec equivalent
    lastScrollTop = scrollTop;
    lastScrollTime = now;

    // Progress bar calculation
    if (scrollHeight > clientHeight && globalProgress) {
      const progressPercent = Math.min(100, Math.max(0, (scrollTop / (scrollHeight - clientHeight)) * 100));
      globalProgress.style.width = `${progressPercent.toFixed(1)}%`;
      document.documentElement.style.setProperty('--scroll-progress', `${progressPercent.toFixed(1)}%`);
    }

    if (!isScrollDecaying) {
      isScrollDecaying = true;
      requestAnimationFrame(decayVelocity);
    }
  }

  function decayVelocity() {
    // Lerp velocity toward 0
    currentVelocity += (targetVelocity - currentVelocity) * 0.18;
    targetVelocity *= 0.88;

    // Clamp skew degrees (-1.4deg to +1.4deg)
    const skewDeg = Math.max(-1.4, Math.min(1.4, currentVelocity * 0.007));
    document.documentElement.style.setProperty('--scroll-velocity-skew', `${skewDeg.toFixed(2)}deg`);

    if (Math.abs(currentVelocity) > 0.05 || Math.abs(targetVelocity) > 0.05) {
      requestAnimationFrame(decayVelocity);
    } else {
      currentVelocity = 0;
      targetVelocity = 0;
      isScrollDecaying = false;
      document.documentElement.style.setProperty('--scroll-velocity-skew', '0deg');
    }
  }

  // Bind scroll listeners
  scrollContainers.forEach(container => {
    if (container === window) {
      window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight;
        const clientHeight = window.innerHeight;
        updateScrollPhysics(scrollTop, scrollHeight, clientHeight);
      }, { passive: true });
    } else {
      container.addEventListener('scroll', () => {
        updateScrollPhysics(container.scrollTop, container.scrollHeight, container.clientHeight);
      }, { passive: true });
    }
  });

  // ============================================
  // 5. GLOBAL ADAPTIVE INK CURSOR (Miranda / Bleibtgleich style)
  // ============================================
  const inkDot = document.getElementById('ink-cursor-dot');
  const inkCircle = document.getElementById('ink-cursor-circle');
  const inkIcon = document.getElementById('ink-cursor-icon');

  if (inkDot && inkCircle && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = -100, mouseY = -100;
    let circleX = -100, circleY = -100;
    let activeMagneticTarget = null;
    let cursorFrame = 0;

    function scheduleCursor() {
      if (!cursorFrame) cursorFrame = requestAnimationFrame(renderPaperCursor);
    }

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      inkDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      scheduleCursor();
    }, { passive: true });

    function renderPaperCursor() {
      cursorFrame = 0;
      let targetX = mouseX;
      let targetY = mouseY;

      // Magnetic pull when hovering over primary buttons
      if (activeMagneticTarget) {
        const rect = activeMagneticTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        targetX = centerX + (mouseX - centerX) * 0.28;
        targetY = centerY + (mouseY - centerY) * 0.28;
      }

      circleX += (targetX - circleX) * 0.22;
      circleY += (targetY - circleY) * 0.22;
      inkCircle.style.transform = `translate3d(${circleX.toFixed(1)}px, ${circleY.toFixed(1)}px, 0) translate(-50%, -50%)`;

      if (Math.abs(targetX - circleX) + Math.abs(targetY - circleY) > 0.1) scheduleCursor();
    }
    scheduleCursor();

    // Magnetic and Contextual Hover Events
    const interactiveTargetSel = 'a, button, [role="button"], .paper-card, .paper-project-card, .paper-lead-card, .paper-edu-card, .journey-next-card, .radial-badge';
    document.addEventListener('mouseover', (e) => {
      const target = e.target.closest(interactiveTargetSel);
      if (!target) return;

      if (target.matches('.nav-cta a, .nav-logo, .paper-close, .sound-toggle, .timeline-nav-btn')) {
        activeMagneticTarget = target;
        scheduleCursor();
      }

      if (target.classList.contains('project-ext-link') || target.tagName === 'A' && target.target === '_blank') {
        inkCircle.className = 'ink-cursor-circle link';
        if (inkIcon) inkIcon.textContent = 'EXPLORE ↗';
      } else if (target.closest('.journey-next-card')) {
        inkCircle.className = 'ink-cursor-circle link';
        if (inkIcon) inkIcon.textContent = 'TURN PAGE ↗';
      } else if (target.closest('.parchment-spotify-overlay') || target.closest('.track-row') || target.closest('.rank-row')) {
        inkCircle.className = 'ink-cursor-circle spotify';
        if (inkIcon) inkIcon.textContent = 'LISTEN';
      } else if (target.closest('.paper-timeline-viewport')) {
        inkCircle.className = 'ink-cursor-circle drag';
        if (inkIcon) inkIcon.textContent = 'DRAG';
      } else if (target.closest('.paper-project-card, .project-card-body-grid')) {
        inkCircle.className = 'ink-cursor-circle active';
        if (inkIcon) inkIcon.textContent = '3D TILT';
      } else {
        inkCircle.className = 'ink-cursor-circle active';
        if (inkIcon) inkIcon.textContent = '';
      }
    });

    document.addEventListener('mouseout', (e) => {
      const target = e.target.closest(interactiveTargetSel);
      if (target) {
        activeMagneticTarget = null;
        scheduleCursor();
        inkCircle.className = 'ink-cursor-circle';
        if (inkIcon) inkIcon.textContent = '';
      }
    });

    // Japanese Hanko Vermilion Ink Click Ripple
    window.addEventListener('click', (e) => {
      playClickSound(480);
      const ripple = document.createElement('div');
      ripple.className = 'ink-click-ripple';
      ripple.style.position = 'fixed';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      ripple.style.width = '6px';
      ripple.style.height = '6px';
      ripple.style.borderRadius = '50%';
      ripple.style.pointerEvents = 'none';
      ripple.style.zIndex = '99998';
      ripple.style.background = 'radial-gradient(circle, rgba(140,42,34,0.65) 0%, rgba(140,42,34,0.18) 45%, rgba(140,42,34,0) 75%)';
      ripple.style.transform = 'translate(-50%, -50%) scale(1)';
      ripple.style.transition = 'transform 0.45s var(--power-2-ease-out), opacity 0.45s ease';
      document.body.appendChild(ripple);

      requestAnimationFrame(() => {
        ripple.style.transform = 'translate(-50%, -50%) scale(9)';
        ripple.style.opacity = '0';
      });

      setTimeout(() => ripple.remove(), 500);
    });
  }

  // ============================================
  // 6. KEYBOARD CHAPTER SHORTCUTS
  // ============================================
  window.addEventListener('keydown', (e) => {
    // When in 3D exploration mode, NEVER intercept movement keys (WASD, arrows) or letters
    if (document.body.classList.contains('mode-3d-fullscreen')) return;

    if (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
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
        const noActiveOverlay = !document.querySelector('.about-overlay.active, .manuscript-map-modal.active');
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
  // 8. ABOUT SECTION SPINE PROGRESS THREAD
  // ============================================
  const aboutScrollContainer = document.getElementById('about-scroll');
  const journalSections = document.querySelectorAll('.journal-section');

  if (aboutScrollContainer && journalSections.length > 0) {
    aboutScrollContainer.addEventListener('scroll', () => {
      const containerTop = aboutScrollContainer.getBoundingClientRect().top;

      journalSections.forEach((section) => {
        const secRect = section.getBoundingClientRect();
        const secRelativeTop = secRect.top - containerTop;

        if (secRelativeTop >= -100 && secRelativeTop <= 350) {
          section.classList.add('active-spine-sec');
        } else {
          section.classList.remove('active-spine-sec');
        }
      });
    }, { passive: true });
  }

  // ============================================
  // 9. SPOTIFY PLAYER TOGGLE
  // ============================================
  const spotifyPauseBtn = document.querySelector('.pause-btn');
  const spotifyWaveform = document.querySelector('.equalizer-waveform');

  if (spotifyPauseBtn && spotifyWaveform) {
    let isPlaying = true;
    spotifyPauseBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      playClickSound(600);
      if (isPlaying) {
        spotifyWaveform.classList.remove('paused');
        spotifyPauseBtn.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
      } else {
        spotifyWaveform.classList.add('paused');
        spotifyPauseBtn.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
      }
    });
  }

  // Global Audio Bridge for Overlays & Cards
  window.playPortfolioClick = playClickSound;
  window.playPortfolioHover = playHoverSound;
  window.playShishiOdoshi = playShishiOdoshiSound;
  window.scrambleElement = scrambleElement;
}

