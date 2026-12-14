// The contents page uses the same chapter order and actions as the header.
function initBlueprintMap(chapters) {
  const dialog = document.getElementById('manuscript-map-modal');
  const links = dialog.querySelector('nav');
  const home = links.querySelector('button');
  const close = () => dialog.close();
  home.addEventListener('click', () => {
    close();
    document.querySelector('.about-overlay.active .paper-close')?.click();
  });

  chapters.forEach(([id, title, action], index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.mapDest = id;
    const number = document.createElement('small');
    number.textContent = String(index + 1).padStart(2, '0');
    const illustration = document.querySelector('#' + id + '-overlay .chapter-illustration');
    const art = new Image();
    art.src = illustration.dataset.contentsSrc || illustration.src;
    art.alt = '';
    button.append(number, title, art);
    button.addEventListener('click', () => {
      close();
      window[action]();
      document.getElementById(id + '-overlay').focus({ preventScroll: true });
    });
    links.append(button);
  });

  function openMap(event) {
    event?.preventDefault();
    window.closeMobileNav?.();
    const current = document.querySelector('.about-overlay.active')?.id.split('-')[0] || 'hero';
    links.querySelector('[aria-current]')?.removeAttribute('aria-current');
    links.querySelector('[data-map-dest="' + current + '"]').setAttribute('aria-current', 'page');
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  for (const id of ['nav-map-btn', 'mob-nav-map-btn', 'browse-chapters']) {
    document.getElementById(id)?.addEventListener('click', openMap);
  }
  document.getElementById('map-close-btn').addEventListener('click', close);
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) close();
  });
  window.openBlueprintMap = openMap;
  window.closeBlueprintMap = close;
}
