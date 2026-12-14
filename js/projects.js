/* ============================================
   PROJECTS OVERLAY - Toggle
   ============================================ */

function initProjects() {
  const projectsBtn = document.getElementById('nav-projects-btn');
  const mobNavProjects = document.getElementById('mob-nav-projects-btn');
  const projectsOverlay = document.getElementById('projects-overlay');
  const projectsClose = document.getElementById('projects-close');
  const projectsScroll = document.getElementById('projects-scroll');
  const aboutOverlay = document.getElementById('about-overlay');
  const experienceOverlay = document.getElementById('experience-overlay');
  const contactOverlay = document.getElementById('contact-overlay');

  // Keep shortcuts within the scrollable chapter without changing the page URL.
  projectsScroll?.querySelectorAll('.project-index a').forEach(link => {
    link.addEventListener('click', event => {
      const project = document.getElementById(link.hash.slice(1))?.querySelector('details');
      if (!project) return;
      event.preventDefault();
      link.closest('details').open = false;
      project.open = true;
      project.querySelector('summary').focus({ preventScroll: true });
      project.scrollIntoView({
        block: 'start',
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
      });
    });
  });

  function openProjects() {
    if (!projectsOverlay) return;
    if (aboutOverlay) aboutOverlay.classList.remove('active');
    if (experienceOverlay) experienceOverlay.classList.remove('active');
    if (contactOverlay) contactOverlay.classList.remove('active');
    const gamingOverlay = document.getElementById('gaming-overlay');
    const spotifyOverlay = document.getElementById('spotify-overlay');
    if (gamingOverlay) gamingOverlay.classList.remove('active');
    if (spotifyOverlay) spotifyOverlay.classList.remove('active');
    projectsOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (projectsScroll) projectsScroll.scrollTop = 0;

    if (window.spatialWorld && window.spatialWorld.isFull3DMode && typeof window.spatialWorld.navigateToZone === 'function') {
      window.spatialWorld.navigateToZone('projects');
    }
  }

  function closeProjects(enter3D = false) {
    if (!projectsOverlay) return;
    projectsOverlay.classList.remove('active');
    document.body.style.overflow = '';
    if (window.spatialWorld && (enter3D || window.spatialWorld.isFull3DMode)) {
      if (enter3D && !window.spatialWorld.isFull3DMode && typeof window.spatialWorld.toggleFull3DMode === 'function') {
        window.spatialWorld.toggleFull3DMode();
      }
      if (typeof window.spatialWorld.navigateToZone === 'function') {
        window.spatialWorld.navigateToZone('projects');
      }
      if (window.spatialWorld.audioEngine) {
        window.spatialWorld.audioEngine.playTempleGong(150);
      }
    }
  }

  window.openProjects = openProjects;
  window.closeProjects = closeProjects;

  if (projectsBtn && projectsOverlay) {
    projectsBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openProjects();
    });

    if (mobNavProjects) {
      mobNavProjects.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (typeof window.closeMobileNav === 'function') window.closeMobileNav();
        openProjects();
      });
    }

    if (projectsClose) {
      projectsClose.addEventListener('click', (e) => {
        e.preventDefault();
        closeProjects(false);
      });
    }

    const prjReturnBtn = document.getElementById('projects-return-3d');
    if (prjReturnBtn) {
      prjReturnBtn.addEventListener('click', (e) => {
        e.preventDefault();
        closeProjects(true);
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && projectsOverlay.classList.contains('active')) {
        closeProjects(false);
      }
    });
  }
}
