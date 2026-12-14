// Contact links and return to the cover
function initContact() {
  const contactOverlay = document.getElementById('contact-overlay');
  const contactClose = document.getElementById('contact-close');
  const contactScroll = document.getElementById('contact-scroll');
  const aboutOverlay = document.getElementById('about-overlay');
  const projectsOverlay = document.getElementById('projects-overlay');
  const experienceOverlay = document.getElementById('experience-overlay');
  const journeyToHero = document.getElementById('journey-to-hero');
  const address = contactOverlay.querySelector('.letter-address span');
  const result = document.getElementById('copy-result');
  let feedbackTimer;

  document.getElementById('copy-email').addEventListener('click', async () => {
    clearTimeout(feedbackTimer);
    try {
      await navigator.clipboard.writeText(address.textContent);
      result.textContent = 'Email copied';
    } catch {
      // Some in-app browsers disallow clipboard writes.
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      result.textContent = 'Email selected. Use Copy to save it.';
    }
    feedbackTimer = setTimeout(() => { result.textContent = ''; }, 3500);
  });

  function openContact() {
    if (!contactOverlay) return;
    if (aboutOverlay) aboutOverlay.classList.remove('active');
    if (projectsOverlay) projectsOverlay.classList.remove('active');
    if (experienceOverlay) experienceOverlay.classList.remove('active');
    const gamingOverlay = document.getElementById('gaming-overlay');
    const spotifyOverlay = document.getElementById('spotify-overlay');
    if (gamingOverlay) gamingOverlay.classList.remove('active');
    if (spotifyOverlay) spotifyOverlay.classList.remove('active');
    contactOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (contactScroll) contactScroll.scrollTop = 0;
    if (window.spatialWorld && window.spatialWorld.isFull3DMode && typeof window.spatialWorld.navigateToZone === 'function') {
      window.spatialWorld.navigateToZone('contact');
    }

  }

  function closeContact(enter3D = false) {
    if (!contactOverlay) return;
    contactOverlay.classList.remove('active');
    document.body.style.overflow = '';
    if (window.spatialWorld && (enter3D || window.spatialWorld.isFull3DMode)) {
      if (enter3D && !window.spatialWorld.isFull3DMode && typeof window.spatialWorld.toggleFull3DMode === 'function') {
        window.spatialWorld.toggleFull3DMode();
      }
      if (typeof window.spatialWorld.navigateToZone === 'function') {
        window.spatialWorld.navigateToZone('contact');
      }
      if (window.spatialWorld.audioEngine) {
        window.spatialWorld.audioEngine.playTempleGong(160);
      }
    }
  }

  window.openContact = openContact;
  window.closeContact = closeContact;

  if (contactClose) {
    contactClose.addEventListener('click', (e) => {
      e.preventDefault();
      closeContact(false);
    });
  }

  const contactReturnBtn = document.getElementById('contact-return-3d');
  if (contactReturnBtn) {
    contactReturnBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeContact(true);
    });
  }

  if (journeyToHero) {
    journeyToHero.addEventListener('click', (e) => {
      e.preventDefault();
      closeContact(false);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && contactOverlay && contactOverlay.classList.contains('active')) {
      closeContact(false);
    }
  });

}
