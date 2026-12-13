/* ============================================
   HERO - Preloader, Character Intro, Ink System
   ============================================ */

function initHero() {
  // ---------- Loading Sequence ----------
  const loader = document.querySelector('.loader');
  const loaderFill = document.querySelector('.loader-bar-fill');
  const loaderPercent = document.querySelector('.loader-percent');
  // The HTML and styles are ready at DOMContentLoaded. Let the bar finish
  // while the optional 3D background loads independently.
  loaderFill.style.width = '100%';
  loaderPercent.textContent = '100%';
  setTimeout(() => {
    loader.classList.add('hidden');
    startIntroSequence();
  }, 300);

  // ============================================
  // DYNAMIC INK SPLATTER SYSTEM
  // ============================================
  const inkSystem = document.getElementById('ink-system');
  let inkReady = false;

  // ---- 1. Ink Blobs (organic floating shapes) ----
  function createInkBlobs() {
    const blobConfigs = [
      { w: 80, h: 70, x: '62%', y: '20%', opacity: 0.07, morph: 'blob-morph-1', float: 'blob-float', dur1: '8s', dur2: '12s' },
      { w: 50, h: 55, x: '72%', y: '65%', opacity: 0.05, morph: 'blob-morph-2', float: 'blob-float-reverse', dur1: '10s', dur2: '14s' },
      { w: 35, h: 30, x: '35%', y: '75%', opacity: 0.08, morph: 'blob-morph-1', float: 'blob-float-reverse', dur1: '7s', dur2: '11s' },
      { w: 100, h: 90, x: '68%', y: '40%', opacity: 0.04, morph: 'blob-morph-2', float: 'blob-float', dur1: '12s', dur2: '16s' },
      { w: 25, h: 28, x: '75%', y: '25%', opacity: 0.09, morph: 'blob-morph-1', float: 'blob-float', dur1: '6s', dur2: '9s' },
      { w: 45, h: 40, x: '30%', y: '45%', opacity: 0.06, morph: 'blob-morph-2', float: 'blob-float-reverse', dur1: '9s', dur2: '13s' },
      { w: 60, h: 65, x: '25%', y: '20%', opacity: 0.05, morph: 'blob-morph-1', float: 'blob-float', dur1: '11s', dur2: '15s' },
      { w: 20, h: 22, x: '45%', y: '80%', opacity: 0.1, morph: 'blob-morph-2', float: 'blob-float-reverse', dur1: '5s', dur2: '8s' },
    ];

    blobConfigs.forEach((cfg, i) => {
      const blob = document.createElement('div');
      blob.className = 'ink-blob';
      blob.style.width = cfg.w + 'px';
      blob.style.height = cfg.h + 'px';
      blob.style.left = cfg.x;
      blob.style.top = cfg.y;
      blob.style.animation = `${cfg.morph} ${cfg.dur1} ease-in-out infinite, ${cfg.float} ${cfg.dur2} ease-in-out infinite`;
      blob.style.animationDelay = `${i * 0.3}s`;
      inkSystem.appendChild(blob);

      // Staggered fade-in
      setTimeout(() => {
        blob.style.transition = 'opacity 1.5s ease';
        blob.style.opacity = cfg.opacity;
      }, 800 + i * 200);
    });
  }

  // ---- 2. Ink Burst (radial explosion on character reveal) ----
  function createInkBurst() {
    const centerX = window.innerWidth * 0.5;
    const centerY = window.innerHeight * 0.5;
    const count = 24;

    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'ink-burst-particle';
      const size = Math.random() * 6 + 2;
      const angle = (Math.PI * 2 / count) * i + (Math.random() - 0.5) * 0.5;
      const distance = 80 + Math.random() * 180;
      const bx = Math.cos(angle) * distance;
      const by = Math.sin(angle) * distance;

      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      particle.style.left = centerX + 'px';
      particle.style.top = centerY + 'px';
      particle.style.setProperty('--bx', bx + 'px');
      particle.style.setProperty('--by', by + 'px');
      particle.style.animation = `burst-out ${1 + Math.random() * 0.8}s cubic-bezier(0.16, 1, 0.3, 1) forwards`;
      particle.style.animationDelay = `${Math.random() * 0.2}s`;

      inkSystem.appendChild(particle);

      // Cleanup
      setTimeout(() => particle.remove(), 2500);
    }
  }

  // ---- 3. Recurring Ink Drops ----
  function startInkDrops() {
    function spawnDrop() {
      if (!inkReady) return;
      const drop = document.createElement('div');
      drop.className = 'ink-drop';
      const size = Math.random() * 8 + 3;
      drop.style.width = size + 'px';
      drop.style.height = size + 'px';
      // Scatter around the center of the screen
      drop.style.left = (25 + Math.random() * 50) + '%';
      drop.style.top = (5 + Math.random() * 85) + '%';
      drop.style.animation = `drop-appear ${1.5 + Math.random() * 2}s ease-out forwards`;

      inkSystem.appendChild(drop);

      const lifetime = 2000 + Math.random() * 2500;
      setTimeout(() => drop.remove(), lifetime);

      // Next drop
      setTimeout(spawnDrop, 600 + Math.random() * 1500);
    }
    spawnDrop();
  }

  // ---- 4. Ink Streaks ----
  function startInkStreaks() {
    function spawnStreak() {
      if (!inkReady) return;
      const streak = document.createElement('div');
      streak.className = 'ink-streak';
      const width = 30 + Math.random() * 80;
      const height = 1 + Math.random() * 2;
      const angle = (Math.random() - 0.5) * 40;

      streak.style.width = width + 'px';
      streak.style.height = height + 'px';
      streak.style.left = (20 + Math.random() * 60) + '%';
      streak.style.top = (10 + Math.random() * 80) + '%';
      streak.style.setProperty('--streak-angle', angle + 'deg');
      streak.style.animation = `streak-draw ${2 + Math.random() * 2}s ease-out forwards`;
      streak.style.borderRadius = '2px';

      inkSystem.appendChild(streak);

      setTimeout(() => streak.remove(), 4500);
      setTimeout(spawnStreak, 3000 + Math.random() * 5000);
    }
    spawnStreak();
  }

  // ---- 5. Ink Drips (gravity) ----
  function startInkDrips() {
    function spawnDrip() {
      if (!inkReady) return;
      const drip = document.createElement('div');
      drip.className = 'ink-drip';
      const height = 20 + Math.random() * 40;
      drip.style.height = height + 'px';
      drip.style.left = (30 + Math.random() * 40) + '%';
      drip.style.top = (15 + Math.random() * 50) + '%';
      drip.style.animation = `drip-fall ${2 + Math.random() * 1.5}s ease-in forwards`;

      inkSystem.appendChild(drip);

      setTimeout(() => drip.remove(), 4000);
      setTimeout(spawnDrip, 4000 + Math.random() * 6000);
    }
    spawnDrip();
  }

  // ---- 6. Splatter Rings (periodic) ----
  function startSplatterRings() {
    function spawnRing() {
      if (!inkReady) return;
      const ring = document.createElement('div');
      ring.className = 'splatter-ring';
      const size = 60 + Math.random() * 140;
      ring.style.width = size + 'px';
      ring.style.height = size + 'px';
      ring.style.left = (35 + Math.random() * 30) + '%';
      ring.style.top = (20 + Math.random() * 60) + '%';
      ring.style.animation = `ring-expand ${2 + Math.random() * 1}s ease-out forwards`;

      inkSystem.appendChild(ring);

      setTimeout(() => ring.remove(), 3500);
      setTimeout(spawnRing, 5000 + Math.random() * 8000);
    }
    spawnRing();
  }

  // ---- Master ink init (called from intro sequence) ----
  function initInkSystem() {
    if (!inkSystem) return;
    inkReady = true;
    createInkBlobs();
    createInkBurst();

    // Stagger the recurring systems
    setTimeout(() => startInkDrops(), 500);
    setTimeout(() => startInkStreaks(), 1200);
    setTimeout(() => startInkDrips(), 2000);
    setTimeout(() => startSplatterRings(), 3000);
  }


  // ---------- Intro Animation Sequence ----------
  function startIntroSequence() {
    // Slice reveal
    const slices = document.querySelectorAll('.intro-overlay .slice');
    slices.forEach((slice, i) => {
      setTimeout(() => {
        slice.style.transition = `transform 0.8s cubic-bezier(0.76, 0, 0.24, 1)`;
        slice.style.transform = 'scaleY(0)';
        slice.style.transformOrigin = i % 2 === 0 ? 'top' : 'bottom';
      }, i * 120);
    });

    // Navigation
    setTimeout(() => {
      const logo = document.querySelector('.nav-logo');
      if (logo) {
        logo.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        logo.style.opacity = '1';
        logo.style.transform = 'translateY(0)';
      }
    }, 500);

    setTimeout(() => {
      document.querySelectorAll('.nav-links li').forEach((li, i) => {
        setTimeout(() => {
          li.style.transition = 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
          li.style.opacity = '1';
          li.style.transform = 'translateY(0)';
        }, i * 80);
      });
    }, 600);

    setTimeout(() => {
      const cta = document.querySelector('.nav-cta');
      if (cta) {
        cta.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        cta.style.opacity = '1';
        cta.style.transform = 'translateY(0)';
      }
    }, 900);

    // Title lines
    setTimeout(() => {
      document.querySelectorAll('.hero-title .line-inner').forEach((line, i) => {
        setTimeout(() => {
          line.style.transition = 'transform 1s cubic-bezier(0.16, 1, 0.3, 1)';
          line.style.transform = 'translateY(0)';
        }, i * 120);
      });
    }, 850);

    // Subtitle
    setTimeout(() => {
      const sub = document.querySelector('.hero-subtitle');
      if (sub) {
        sub.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        sub.style.opacity = '1';
        sub.style.transform = 'translateY(0)';
      }
    }, 1150);

    // Sound toggle
    setTimeout(() => {
      const st = document.querySelector('.sound-toggle');
      if (st) {
        st.style.transition = 'opacity 0.8s ease';
        st.style.opacity = '1';
      }
    }, 1800);

    // Ink overlay (static)
    setTimeout(() => {
      const ink = document.querySelector('.ink-overlay');
      if (ink) {
        ink.style.transition = 'opacity 2s ease';
        ink.style.opacity = '1';
      }
    }, 1500);

    // Dynamic ink system
    setTimeout(() => {
      initInkSystem();
    }, 800);

    // Cursor follower
    setTimeout(() => {
      const cf = document.querySelector('.cursor-follower');
      if (cf) cf.classList.add('active');
    }, 1500);

    // Glitch effect
    setTimeout(() => {
      const title = document.querySelector('.hero-title');
      if (title) title.classList.add('glitch-active');
    }, 2500);
  }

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

  // ---------- Mouse Follower ----------
  const follower = document.querySelector('.cursor-follower');
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  if (follower && window.matchMedia('(pointer: fine)').matches) {
    let following = false;
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!following) {
        following = true;
        requestAnimationFrame(updateFollower);
      }
    });

    function updateFollower() {
      followerX += (mouseX - followerX) * 0.08;
      followerY += (mouseY - followerY) * 0.08;
      follower.style.transform = `translate3d(${followerX}px, ${followerY}px, 0) translate(-50%, -50%)`;
      following = Math.abs(mouseX - followerX) + Math.abs(mouseY - followerY) > 0.1;
      if (following) requestAnimationFrame(updateFollower);
    }

    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', () => follower && follower.classList.add('hovering'));
      el.addEventListener('mouseleave', () => follower && follower.classList.remove('hovering'));
    });
  }

  // ---------- Subtle Parallax on Mouse Move ----------
  document.addEventListener('mousemove', (e) => {
    if (document.body.classList.contains('mode-3d-fullscreen') || e.target.closest('.about-overlay') ||
        !window.matchMedia('(pointer: fine)').matches || window.innerWidth <= 1024) return;

    const cx = (e.clientX / window.innerWidth - 0.5) * 2;
    const cy = (e.clientY / window.innerHeight - 0.5) * 2;

    // Parallax ink blobs slightly
    document.querySelectorAll('.ink-blob').forEach((blob, i) => {
      const factor = (i % 2 === 0 ? 1 : -1) * (3 + i);
      blob.style.marginLeft = (cx * factor) + 'px';
      blob.style.marginTop = (cy * factor * 0.6) + 'px';
    });
  });

  // ---------- Subtle Title Hover Distortion ----------
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    heroTitle.addEventListener('mouseenter', () => {
      heroTitle.style.transition = 'letter-spacing 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
      heroTitle.style.letterSpacing = '-0.015em';
    });
    heroTitle.addEventListener('mouseleave', () => {
      heroTitle.style.letterSpacing = '-0.025em';
    });
  }
}
