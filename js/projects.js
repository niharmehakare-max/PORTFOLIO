/* ============================================
   PROJECTS OVERLAY - Toggle
   ============================================ */

function initProjects() {
  const projectsOverlay = document.getElementById('projects-overlay');
  const projectsClose = document.getElementById('projects-close');
  const projectsScroll = document.getElementById('projects-scroll');
  const aboutOverlay = document.getElementById('about-overlay');
  const experienceOverlay = document.getElementById('experience-overlay');
  const contactOverlay = document.getElementById('contact-overlay');

  // Index once, including tools and notes inside collapsed disclosures.
  const search = projectsScroll.querySelector('#project-query');
  const clear = projectsScroll.querySelector('.project-search button');
  const count = projectsScroll.querySelector('.project-count');
  const shortcuts = projectsScroll.querySelector('.project-index details');
  const archive = projectsScroll.querySelector('.additional-builds-section');
  const empty = projectsScroll.querySelector('.project-empty');
  const normalize = text => text.toLowerCase().replace(/[.\-]/g, '');
  const builds = Array.from(projectsScroll.querySelectorAll('article'), card => {
    const fields = card.querySelectorAll('summary, .project-card-left, .archive-build-desc, .archive-build-tags');
    const topic = card.id ? shortcuts.querySelector('a[href="#' + card.id + '"] span') : null;
    const text = Array.from(fields, node => node.textContent).join(' ') + ' ' + (topic?.textContent || '');
    return { card, text: normalize(text) };
  });

  function filterBuilds() {
    const terms = normalize(search.value).split(/\s+/).filter(Boolean);
    const searching = terms.length > 0;
    let matches = 0;
    for (const { card, text } of builds) {
      card.hidden = !terms.every(term => text.includes(term));
      if (!card.hidden) matches++;
    }
    archive.hidden = !archive.querySelector('article:not([hidden])');
    shortcuts.hidden = searching;
    clear.hidden = !searching;
    empty.hidden = matches > 0;
    count.textContent = searching ? matches + (matches === 1 ? ' result' : ' results') : '';
  }

  function clearSearch() {
    search.value = '';
    filterBuilds();
    search.focus({ preventScroll: true });
  }

  search.addEventListener('input', filterBuilds);
  clear.addEventListener('click', clearSearch);
  search.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !search.value) return;
    event.preventDefault();
    event.stopPropagation();
    clearSearch();
  });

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

  if (projectsOverlay) {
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
