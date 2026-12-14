// Photo mode uses the live orbit camera. Only the WebGL frame is exported.
class PhotoMode {
  constructor(world) {
    this.world = world;
    this.panel = document.getElementById('photo-mode');
    this.trigger = document.getElementById('webgl-photo-btn');
    this.title = document.getElementById('photo-title');
    this.looks = document.getElementById('photo-looks');
    this.tools = document.getElementById('photo-tools');
    this.actions = document.getElementById('photo-actions');
    this.status = document.getElementById('photo-status');
    this.shutter = document.getElementById('photo-shutter');
    this.avatar = document.getElementById('photo-avatar');
    this.detail = document.getElementById('photo-detail');
    this.gridButton = document.getElementById('photo-grid');
    this.grid = this.panel.querySelector('.photo-grid');
    this.preview = this.panel.querySelector('.photo-preview');
    this.save = document.getElementById('photo-save');
    this.share = document.getElementById('photo-share');

    this.trigger.addEventListener('click', () => this.open());
    this.panel.addEventListener('click', event => event.stopPropagation());
    document.getElementById('photo-close').addEventListener('click', () => this.close());
    document.getElementById('photo-retake').addEventListener('click', () => this.retake());
    this.shutter.addEventListener('click', () => this.capture());
    this.share.addEventListener('click', () => this.sharePhoto());
    this.looks.addEventListener('click', event => {
      const look = event.target.dataset.look;
      if (look) this.selectLook(look);
    });
    this.avatar.addEventListener('click', () => this.showAvatar(!world.playerAvatar.visible));
    this.detail.addEventListener('click', () => {
      const full = !this.fullPreview;
      this.detail.setAttribute('aria-pressed', String(full));
      world.updateSceneBudget(true);
      this.status.textContent = full ? 'Full scenery shown' : 'Lighter preview · Photos still include full scenery';
    });
    this.gridButton.addEventListener('click', () => {
      this.grid.hidden = !this.grid.hidden;
      this.gridButton.setAttribute('aria-pressed', String(!this.grid.hidden));
    });
  }

  get active() {
    return !this.panel.hidden;
  }

  get fullPreview() {
    return this.active && this.detail.getAttribute('aria-pressed') === 'true';
  }

  open() {
    const world = this.world;
    if (this.active || !world.isFull3DMode || world.minimapActive ||
        document.querySelector('.webgl-diegetic-modal.active, .about-overlay.active')) return;

    world.exitFreeLookMode();
    world.resetJoystick?.();
    if (world.trail?.markers) world.trail.markers.visible = false;
    world.planes.group.visible = false;
    for (const key in world.keys) world.keys[key] = false;
    const controls = world.controls;
    controls.saveState();
    this.playDistance = controls.maxDistance;
    controls.maxDistance = 120;
    this.playScale = world.resolutionScale;
    controls.enablePan = true;
    controls.mouseButtons.RIGHT = THREE.MOUSE.PAN;
    controls.enableDamping = false;
    world.canvas.style.cursor = '';
    document.getElementById('webgl-shortcuts').open = false;
    document.getElementById('webgl-interaction-reticle').classList.remove('visible');
    document.body.classList.add('photo-active');
    this.panel.hidden = false;
    world.loadDojoArt?.();
    world.updateSceneBudget(true);
    this.retake();
  }

  showAvatar(visible) {
    this.world.playerAvatar.visible = visible;
    this.avatar.setAttribute('aria-pressed', String(visible));
    this.world.renderer.shadowMap.needsUpdate = true;
  }

  close() {
    if (!this.active) return;
    clearTimeout(this.pending?.timer);
    this.pending = null;
    this.clearPreview();
    this.showAvatar(true);
    const trail = this.world.trail;
    this.world.planes.group.visible = true;
    if (trail?.markers) trail.markers.visible = Boolean(trail.id && trail.markers.count);
    const controls = this.world.controls;
    controls.enabled = true;
    controls.maxDistance = this.playDistance;
    controls.reset();
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.mouseButtons.RIGHT = THREE.MOUSE.ROTATE;
    this.panel.hidden = true;
    if (this.world.resolutionScale !== this.playScale && !this.world.contextLost) {
      this.world.resolutionScale = this.playScale;
      this.world.setRenderResolution();
    }
    this.world.lastSampleFrame = this.world.sampleFrames = this.world.fastWindows = 0;
    this.world.updateSceneBudget(true);
    this.world.syncAnimation();
    document.body.classList.remove('photo-active');
    const dock = document.getElementById('webgl-hud-dock-toggle');
    (dock.getAttribute('aria-expanded') === 'true' ? this.trigger : dock).focus({ preventScroll: true });
  }

  clearPreview() {
    this.stopProcessing();
    this.looks.hidden = true;
    this.title.hidden = false;
    this.preview.hidden = true;
    this.preview.removeAttribute('src');
    for (const version of Object.values(this.versions || {})) URL.revokeObjectURL(version.url);
    this.versions = null;
    this.save.removeAttribute('href');
    if (this.file) {
      this.file = null;
      this.world.syncAnimation();
    }
  }

  retake() {
    this.clearPreview();
    this.actions.hidden = true;
    this.tools.hidden = false;
    this.grid.hidden = this.gridButton.getAttribute('aria-pressed') !== 'true';
    this.title.textContent = 'Photo mode';
    this.detail.hidden = this.detail.disabled = false;
    this.status.textContent = matchMedia('(pointer: coarse)').matches
      ? 'Drag to orbit · Pinch to zoom · Two fingers to pan'
      : 'Drag to orbit · Scroll to zoom · Right-drag to pan';
    this.world.controls.enabled = true;
    this.shutter.disabled = false;
    this.avatar.disabled = false;
    this.shutter.focus({ preventScroll: true });
  }

  async capture() {
    if (!this.active || this.pending || this.file) return;
    const world = this.world;
    const { renderer, scene, camera, canvas, isMobile, controls } = world;
    const request = this.pending = {};
    this.shutter.disabled = this.avatar.disabled = this.detail.disabled = true;
    controls.enabled = false;
    world.pauseAnimation();
    this.status.textContent = 'Preparing full scenery…';
    const ready = await Promise.race([
      Promise.all([world.skyLoads[world.timeOfDay], world.dojoArtReady]).then(([sky]) => sky),
      new Promise(resolve => { request.timer = setTimeout(() => resolve(false), 12000); })
    ]);
    clearTimeout(request.timer);
    if (this.pending !== request) return;
    if (!ready) return this.captureFailed('Background still unavailable. Try again.');
    this.status.textContent = 'Capturing…';
    const ratio = renderer.getPixelRatio();
    const size = renderer.getSize(new THREE.Vector2());
    // Raise just this frame above the adaptive gameplay resolution.
    const scale = Math.max(ratio, Math.min((isMobile ? 1600 : 2048) / Math.max(size.x, size.y),
      Math.sqrt((isMobile ? 1600000 : 3000000) / (size.x * size.y))));
    try {
      world.updateSceneBudget(true, true);
      renderer.setPixelRatio(scale);
      this.world.skyDome.position.copy(camera.position);
      renderer.render(scene, camera);
      // Snapshot immediately, before the browser discards the WebGL drawing buffer.
      canvas.toBlob(blob => {
        if (this.pending !== request) return;
        this.pending = null;
        if (!blob) return this.captureFailed();
        this.showPreview(blob);
      }, 'image/png');
    } catch {
      this.captureFailed();
    } finally {
      world.updateSceneBudget(true);
      renderer.setPixelRatio(ratio);
      if (!world.contextLost) renderer.render(scene, camera);
    }
  }

  captureFailed(message = 'Couldn’t take the photo. Try again.') {
    this.pending = null;
    this.retake();
    this.world.syncAnimation();
    this.status.textContent = message;
  }

  showPreview(blob) {
    this.basename = `sanctuary-${this.world.currentZone}-${Date.now()}`;
    this.versions = { original: this.makeVersion(blob, 'original') };
    // Hold the world on the captured frame while a separate worker develops it.
    this.file = this.versions.original.file;
    this.world.syncAnimation();
    this.preview.src = this.versions.original.url;
    this.preview.hidden = false;
    this.tools.hidden = this.grid.hidden = true;
    this.detail.hidden = true;
    this.actions.hidden = false;
    this.save.hidden = this.share.hidden = true;
    this.title.textContent = 'Photo preview';
    this.status.textContent = 'Developing cinematic photo…';

    const versions = this.versions;
    const finish = result => {
      if (versions !== this.versions) return;
      this.stopProcessing();
      if (result) {
        versions.cinematic = this.makeVersion(result, 'cinematic');
        this.title.hidden = true;
        this.looks.hidden = false;
        this.selectLook('cinematic');
      } else {
        this.selectLook('original');
        this.status.textContent = 'Cinematic processing unavailable. Your original is ready.';
      }
      this.save.focus({ preventScroll: true });
    };
    try {
      this.worker = new Worker('js/photo-worker.js');
      this.worker.onmessage = event => finish(event.data);
      this.worker.onerror = () => finish(null);
      this.workerTimeout = setTimeout(() => finish(null), 15000);
      this.worker.postMessage(blob);
    } catch {
      finish(null);
    }
  }

  stopProcessing() {
    clearTimeout(this.workerTimeout);
    this.worker?.terminate();
    this.worker = null;
  }

  makeVersion(blob, look) {
    const file = new File([blob], `${this.basename}-${look}.png`, { type: 'image/png' });
    return { file, url: URL.createObjectURL(file) };
  }

  selectLook(look) {
    const { file, url } = this.versions[look];
    this.file = file;
    this.preview.src = this.save.href = url;
    this.save.download = file.name;
    this.save.hidden = false;
    for (const button of this.looks.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.dataset.look === look));
    }
    this.status.textContent = '';
    this.share.hidden = !(navigator.share && navigator.canShare?.({ files: [file] }));
  }

  async sharePhoto() {
    const file = this.file;
    try {
      await navigator.share({ files: [file], title: 'Sanctuary' });
    } catch (error) {
      if (file === this.file && error.name !== 'AbortError') {
        this.status.textContent = 'Sharing is unavailable. Save the PNG to share it manually.';
      }
    }
  }
}
