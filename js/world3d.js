/* ==========================================================================
   TRUE 3D SPATIAL WORLD ENGINE (Three.js WebGL Spatial Atelier)
   Aesthetic: Japanese Sumi-e Ink, Sukiya-zukuri Architecture, Echizen Washi Paper
   Features: Grand Weeping Sakura, Bamboo Grove, Stone Pagoda, Tsukubai Basin,
             Sukiya Pavilion with Tatami & Kakejiku, Shimenawa & Torii Gate,
             Clothesline Blueprint Gallery, Retro CRT Lab with Mechanical Keyboard & Steam,
             Zen Garden with Sanzon Ishigumi & Shishi-odoshi Splash,
             Curved Vermilion Moon Bridge (Taiko-bashi) & Swimming Koi Fish,
             Carved Wooden Guideposts (Michishirube) & Path Energy Beacons,
             Real-time Spatial Compass Rose (方位磁石) & Azimuth Tracking,
             Diegetic In-Scene Inspection Modal (Seamless in-world dossier preview),
             Day / Dusk / Night Illumination Atmosphere Switcher,
             Procedural Web Audio Synthesizer (Temple Bell, Bamboo Clack, Furin, Washi),
             OrbitControls 360°, WASD 6-DOF Flight, Scroll Flythrough, Auto-Tour
   ========================================================================== */

/* ============================================
   1. PROCEDURAL SPATIAL AUDIO SYNTHESIZER
   ============================================ */
class ProceduralSpatialAudio {
  constructor() {
    this.ctx = null;
    this.enabled = localStorage.getItem('spatial_audio_enabled') !== 'false';
  }

  ensureContext() {
    if (!this.ctx && typeof AudioContext !== 'undefined') {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    localStorage.setItem('spatial_audio_enabled', this.enabled ? 'true' : 'false');
    const sBtn = document.getElementById('webgl-sound-btn');
    if (sBtn) {
      const icon = sBtn.querySelector('.sound-icon');
      const label = sBtn.querySelector('.sound-label');
      if (this.enabled) {
        if (icon) {
          icon.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
        }
        if (label) label.textContent = 'SOUND';
        sBtn.classList.remove('muted');
        this.playTempleGong(130);
      } else {
        if (icon) {
          icon.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
        }
        if (label) label.textContent = 'MUTED';
        sBtn.classList.add('muted');
      }
    }
    return this.enabled;
  }

  // Sacred Temple Bell (Bonshō 梵鐘)
  playTempleGong(freq = 110) {
    if (!this.enabled) return;
    try {
      this.ensureContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const harmonics = [1.0, 1.98, 3.02, 4.05];
      const gains = [0.55, 0.22, 0.12, 0.06];

      harmonics.forEach((h, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq * h, now);
        osc.detune.setValueAtTime((Math.random() - 0.5) * 8, now);

        gain.gain.setValueAtTime(gains[i] * 0.38, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 3.2);
      });
    } catch (e) { }
  }

  // Acoustic Bamboo Clack (Shishi-odoshi)
  playBambooClack() {
    if (!this.enabled) return;
    try {
      this.ensureContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(460, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.09);

      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    } catch (e) { }
  }

  // Crystalline Wind Chime (Fūrin 風鈴)
  playFurinChime() {
    if (!this.enabled) return;
    try {
      this.ensureContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const notes = [880, 987, 1046, 1318, 1396, 1760];
      const pitch = notes[Math.floor(Math.random() * notes.length)];
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(pitch, now);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 1.8);
    } catch (e) { }
  }

  // Breathy Paper Rustle (Washi Swish)
  playPaperRustle() {
    if (!this.enabled) return;
    try {
      this.ensureContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const bufferSize = this.ctx.sampleRate * 0.15;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.4));
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1400, now);
      filter.Q.setValueAtTime(1.5, now);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(now);
    } catch (e) { }
  }

  // Retro Terminal Chirp
  playTerminalBeep() {
    if (!this.enabled) return;
    try {
      this.ensureContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(960, now);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    } catch (e) { }
  }

  // Dynamic Spatial Footstep on Surfaces
  playFootstep(surface = 'wood') {
    if (!this.enabled) return;
    try {
      this.ensureContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      if (surface === 'wood') {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(110 + (Math.random() - 0.5) * 20, now);
        osc.frequency.exponentialRampToValueAtTime(45, now + 0.08);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (surface === 'stone') {
        const bufferSize = Math.floor(this.ctx.sampleRate * 0.06);
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.2));
        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1200 + (Math.random() - 0.5) * 200, now);
        filter.Q.setValueAtTime(3.0, now);
        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        noise.start(now);
      } else if (surface === 'water') {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(480 + (Math.random() - 0.5) * 80, now);
        osc.frequency.exponentialRampToValueAtTime(160, now + 0.09);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.09);
      }
    } catch (e) { }
  }

  // Cast Iron Tea Kettle Boil & Sizzle
  playKettleSizzle() {
    if (!this.enabled) return;
    try {
      this.ensureContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const bufferSize = Math.floor(this.ctx.sampleRate * 1.2);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - (i / bufferSize) * 0.8);
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(2400, now);
      filter.frequency.exponentialRampToValueAtTime(1800, now + 1.2);
      filter.Q.setValueAtTime(4.0, now);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.18, now + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(now);

      const whistle = this.ctx.createOscillator();
      const wGain = this.ctx.createGain();
      whistle.type = 'sine';
      whistle.frequency.setValueAtTime(880, now);
      whistle.frequency.linearRampToValueAtTime(940, now + 0.8);
      wGain.gain.setValueAtTime(0.001, now);
      wGain.gain.linearRampToValueAtTime(0.06, now + 0.3);
      wGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
      whistle.connect(wGain);
      wGain.connect(this.ctx.destination);
      whistle.start(now + 0.1);
      whistle.stop(now + 1.2);
    } catch (e) { }
  }

  // Zen Meditation Singing Bowl (Rin 鈴)
  playSingingBowl(freq = 432) {
    if (!this.enabled) return;
    try {
      this.ensureContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      [1.0, 2.01, 3.03].forEach((mult, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq * mult, now);
        osc.detune.setValueAtTime((Math.random() - 0.5) * 4, now);
        const initialGain = 0.28 / (idx + 1);
        gain.gain.setValueAtTime(initialGain, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.0);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 4.0);
      });
    } catch (e) { }
  }

  // Crystalline Water Drop
  playWaterDrop() {
    if (!this.enabled) return;
    try {
      this.ensureContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1400, now);
      osc.frequency.exponentialRampToValueAtTime(600, now + 0.12);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
    } catch (e) { }
  }

  // Retro 8-Bit Arcade Synthesizer Arpeggio
  playArcadeChirp() {
    if (!this.enabled) return;
    try {
      this.ensureContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const notes = [440, 554.37, 659.25, 880, 1108.73, 1318.5];
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, now + idx * 0.035);
        gain.gain.setValueAtTime(0.09, now + idx * 0.035);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.035 + 0.06);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.035);
        osc.stop(now + idx * 0.035 + 0.065);
      });
    } catch (e) { }
  }

  // Warm Analog Vinyl Minor-7th Chord & Needle Needle Drop
  playVinylChord() {
    if (!this.enabled) return;
    try {
      this.ensureContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      // Gentle vinyl needle dust pop
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.04);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.1));
      const pop = this.ctx.createBufferSource();
      pop.buffer = buffer;
      const pGain = this.ctx.createGain();
      pGain.gain.setValueAtTime(0.12, now);
      pGain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      pop.connect(pGain);
      pGain.connect(this.ctx.destination);
      pop.start(now);

      // Lush Lo-Fi D Minor 7th chord (D3, F3, A3, C4)
      const freqs = [146.83, 174.61, 220.00, 261.63, 349.23];
      freqs.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + 0.02);
        osc.detune.setValueAtTime((Math.random() - 0.5) * 6, now + 0.02);
        const gVal = 0.16 / (idx + 1);
        gain.gain.setValueAtTime(0.001, now + 0.02);
        gain.gain.linearRampToValueAtTime(gVal, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + 0.02);
        osc.stop(now + 2.8);
      });
    } catch (e) { }
  }

  // Shimmering Golden Grace Bell Chime (Elden Ring Site of Grace)
  playGraceChime() {
    if (!this.enabled) return;
    try {
      this.ensureContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const goldenFreqs = [528, 792, 1056, 1584, 2112];
      goldenFreqs.forEach((f, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, now);
        osc.detune.setValueAtTime((i - 2) * 5, now);
        const amp = 0.22 / (i + 1);
        gain.gain.setValueAtTime(amp, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.8);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 3.8);
      });
    } catch (e) { }
  }
}

// Global audio helper bindings
window.spatialAudio = new ProceduralSpatialAudio();
window.playPaperSound = () => window.spatialAudio.playPaperRustle();
window.playSorobanBead = () => window.spatialAudio.playBambooClack();
window.playTempleGong = (f) => window.spatialAudio.playTempleGong(f);
window.playArcadeChirp = () => window.spatialAudio.playArcadeChirp();
window.playVinylChord = () => window.spatialAudio.playVinylChord();
window.playGraceChime = () => window.spatialAudio.playGraceChime();

/* ============================================
   2. MAIN 3D SPATIAL WORLD CLASS
   ============================================ */
class SpatialWorld3D {
  constructor() {
    this.container = document.getElementById('webgl-container');
    this.canvas = document.getElementById('webgl-canvas');
    if (!this.canvas || typeof THREE === 'undefined') {
      console.warn('Three.js or WebGL canvas not found. Retrying on load.');
      return;
    }

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.controls = null;
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2(-1000, -1000);
    this.normalizedMouse = { x: 0, y: 0 };
    
    // Mobile Detection & Render Throttling
    this.isMobile =
      window.innerWidth <= 768 ||
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (navigator.maxTouchPoints > 1 && window.innerWidth <= 1024);
    this.isPaused = this.isMobile ? true : false;
    this.animationFrameId = null;
    this.isHeroInView = true;

    // Mobile Virtual Touch Movement Joystick
    this.touchJoystick = {
      active: false,
      touchId: null,
      x: 0,
      y: 0,
      sprint: false
    };

    // Spatial Zones & Waypoints
    this.zoneOrder = ['hero', 'about', 'projects', 'gaming', 'studio', 'spotify', 'experience', 'contact'];
    this.waypoints = {
      hero: { pos: new THREE.Vector3(0, 1.85, 18), look: new THREE.Vector3(0, 1.65, 0), zone: 'SANCTUARY TIMELINE' },
      about: { pos: new THREE.Vector3(-22, 1.85, -12), look: new THREE.Vector3(-28, 1.65, -16), zone: 'ATELIER DESK' },
      projects: { pos: new THREE.Vector3(22, 1.85, -12), look: new THREE.Vector3(28, 1.65, -16), zone: 'PROJECT GALLERY' },
      gaming: { pos: new THREE.Vector3(44, 1.85, -22.5), look: new THREE.Vector3(44, 1.55, -29), zone: 'CYBER SANCTUARY' },
      studio: { pos: new THREE.Vector3(30, 1.85, -42), look: new THREE.Vector3(36, 1.65, -48), zone: 'CRT STUDIO LAB' },
      spotify: { pos: new THREE.Vector3(-42, 1.85, -22.5), look: new THREE.Vector3(-42, 1.55, -29), zone: 'SOUND PAVILION' },
      experience: { pos: new THREE.Vector3(-28, 1.85, -42), look: new THREE.Vector3(-34, 1.65, -48), zone: 'CHRONICLE GARDEN' },
      contact: { pos: new THREE.Vector3(0, 1.85, -81.2), look: new THREE.Vector3(0, 1.55, -90.5), zone: 'OCEAN DOCK' }
    };

    this.currentZone = 'hero';
    this.targetCameraPos = this.waypoints.hero.pos.clone();
    this.targetCameraLook = this.waypoints.hero.look.clone();
    this.currentCameraLook = this.waypoints.hero.look.clone();
    this.isTransitioning = false;
    this.transitionProgress = 1.0;

    // 3D Interactive State
    this.doorsOpen = false;
    this.leftDoor = null;
    this.rightDoor = null;
    this.isFull3DMode = false;
    this.autoTourActive = false;
    this.autoTourTimer = 0;
    this.autoTourIndex = 0;
    this.timeOfDay = 'day'; // 'day', 'dusk', 'night'
    this.audioEngine = window.spatialAudio;

    // Keyboard Ground Movement & Camera Orbit Controls (WASD, Arrows, Q/E Turn & Space Jump)
    this.keys = {
      KeyW: false, KeyS: false, KeyA: false, KeyD: false,
      KeyQ: false, KeyE: false,
      ShiftLeft: false, ShiftRight: false,
      ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false,
      Space: false
    };
    this.isFreeLookActive = false;
    this._lastPointerLockExitAt = 0;
    this.flightVelocity = new THREE.Vector3();

    // Solid Physics, Surface Elevation, Collision & 3rd-Person Avatar State
    this.staticColliders = [];
    this.walkableMounds = [];
    this.steppingStonePads = [];
    this.elevatedTerraces = [];
    this.playerRadius = 0.42;
    this.playerEyeHeight = 1.85;
    this.playerPos = new THREE.Vector3(0, 0.14, 18);
    this.playerYaw = Math.PI;
    this.playerVy = 0;
    this.isGrounded = true;
    this.walkPhase = 0;
    this.playerAvatar = null;
    this.avatarParts = null;

    // Interactive 3D Objects & Dynamic Groups
    this.clickableObjects = [];
    this.hangingCanvases = [];
    this.crtMonitors = [];
    this.sakuraParticles = null;
    this.hotaruParticles = null;
    this.incenseSmoke = null;
    this.coffeeSteam = null;
    this.waterSplash = null;
    this.waterMesh = null;
    this.connectBoat = null;
    this.origamiBoat = null;
    this.origamiCrane = null;
    this.floatingLanterns = [];
    this.floatingKanjis = [];
    this.orbitingPolyhedra = [];
    this.windChimes = [];
    this.norenCurtains = [];
    this.bambooCulms = [];
    this.shideStreamers = [];
    this.sanctuaryTimeRings = [];
    this.timelineOrbNodes = [];
    this.ribbons = [];
    this.koiFish = [];
    this.pathBeacons = [];
    this.shishiOdoshi = null;
    this.oscilloscope = null;
    this.candleLights = [];
    this.glowHalos = [];
    this.waterTimeUniform = { value: 0 };
    this.ambientLight = null;
    this.sunLight = null;

    // Scratch math objects & throttle caches to keep animate() zero-allocation
    this._tmpFwd = new THREE.Vector3();
    this._tmpRight = new THREE.Vector3();
    this._tmpMove = new THREE.Vector3();
    this._tmpUp = new THREE.Vector3(0, 1, 0);
    this._compassNeedle = null;
    this._compassDeg = null;
    this._lastHeadingDeg = -1;
    this._lastShadowUpdate = 0;
    this._lastOscUpdate = 0;
    this._lastArcadeUpdate = 0;
    this._lastRaycastTime = 0;
    this._lastReticleLabel = '';
    this._lastReticleVisible = false;

    // Dynamic 3D Elements for Spotify Sound Pavilion & Gaming Dojo
    this.spotifyEqualizerBars = [];
    this.spinningVinyl = null;
    this.holographicVinyl = null;
    this.floatingMusicNotes = [];
    this.pulsingWoofers = [];
    this.tubeFilaments = [];
    this.spotifyDisplayBoard = null;
    this.arcadeCRT = null;
    this.valorantSpike = null;
    this.spikeCrystals = [];
    this.eldenGraceParticles = null;
    this.cyberpunkHolo = null;
    this.gamingNeonRings = [];
    this.procTextures = {};

    // Advanced Detailing & Spatial Connectivity Elements
    this.waypointPortals = [];
    this.tapeReels = [];
    this.blinkingLeds = [];
    this.craneFlock = [];
    this.hangingBronzeLanterns = [];
    this.teaSteam = null;
    this.minimapActive = false;
    this.stepTimer = 0;

    // Scroll throttle
    this.lastScrollTime = 0;

    // Animation & Clock
    this.clock = new THREE.Clock();
    this.isInitialized = false;

    this.init();
  }

  init() {
    this.setupRenderer();
    this.setupScene();
    this.setupLights();
    this.setupControls();

    // Procedural 3D Japanese Architectural World
    this.buildGroundAndEngawa();
    this.buildEntranceDoors();
    this.buildTimelinePathCorridor();
    this.buildGrandSakuraTree();
    this.buildBambooGroves();
    this.buildAtelierPavilionAndDesk();
    this.buildTsukubaiWaterBasin();
    this.buildMountainStreamAndAqueduct();
    this.buildConnectingBoardwalks();
    this.buildAzumayaTeaGazebo();
    this.buildTeaHearthAndBrazier();
    this.buildClotheslineGallery();
    this.buildSpotifySoundPavilion();
    this.buildGamingDojo();
    this.buildRetroTerminalLab();
    this.buildZenChronicleGarden();
    this.buildStonePagoda();
    this.buildTaikoBridgeAndKoi();
    this.buildKasugaLanternTrails();
    this.buildSakuraAndPineGroves();
    this.buildElevatedOverlooks();
    this.buildGuideposts();
    this.buildPlayerAvatar();
    this.buildWaypointPortals();
    this.buildContactWaterDock();
    this.buildHorizonCranes();

    // Dynamic Particle FX & Physical Connectivity
    this.buildSakuraParticles();
    this.buildHotaruParticles();
    this.buildIncenseSmokeParticles();
    this.buildCoffeeSteamParticles();
    this.buildTeaSteamParticles();
    this.buildWaterSplashParticles();
    this.buildPathEnergyBeacons();

    this.bindEvents();
    this.isPaused = false;
    this.animate();
    if (this.isMobile && !this.isFull3DMode) {
      this.pauseAnimation();
    }
    this.isInitialized = true;
    console.log('✓ SpatialWorld3D: Museum-Grade Connected Japanese Atelier Engine Ready.');
  }

  /* ============================================
     PROCEDURAL PBR TEXTURE GENERATION SUITE
     Ultra-fine materials: Hinoki, Walnut, Yakisugi, Vinyl Grooves,
     Acoustic Grill, Brushed Brass/Steel, Arcade Side-Art, Volcanic Rock, Cyberpunk HUDs
     ============================================ */
  getHinokiWoodTexture() {
    if (this.procTextures['hinoki']) return this.procTextures['hinoki'];
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Base warm honey Hinoki wood tone
    const grad = ctx.createLinearGradient(0, 0, 512, 0);
    grad.addColorStop(0.0, '#78563c');
    grad.addColorStop(0.25, '#8e694b');
    grad.addColorStop(0.5, '#7e5b3e');
    grad.addColorStop(0.75, '#9a7352');
    grad.addColorStop(1.0, '#78563c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    // Fine organic wood grain waves
    for (let y = 0; y < 512; y += 2) {
      const wave = Math.sin(y * 0.08) * 8 + Math.sin(y * 0.02) * 16;
      const alpha = 0.04 + Math.sin(y * 0.15) * 0.03;
      ctx.strokeStyle = `rgba(50, 30, 16, ${alpha})`;
      ctx.lineWidth = 1 + (y % 6 === 0 ? 1.5 : 0.5);
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= 512; x += 16) {
        const ny = y + Math.sin((x + wave) * 0.04) * 3 + Math.sin(x * 0.1) * 1.5;
        ctx.lineTo(x, ny);
      }
      ctx.stroke();
    }

    // Micro wood fibers / pores
    ctx.fillStyle = 'rgba(40, 24, 12, 0.035)';
    for (let i = 0; i < 1800; i++) {
      const rx = Math.random() * 512;
      const ry = Math.random() * 512;
      ctx.fillRect(rx, ry, Math.random() * 8 + 4, 1);
    }

    const map = new THREE.CanvasTexture(canvas);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(2, 2);

    // Bump Map
    const bCanvas = document.createElement('canvas');
    bCanvas.width = 256;
    bCanvas.height = 256;
    const bctx = bCanvas.getContext('2d');
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 4) {
      bctx.strokeStyle = y % 8 === 0 ? '#555555' : '#aaaaaa';
      bctx.lineWidth = 1;
      bctx.beginPath();
      bctx.moveTo(0, y);
      bctx.lineTo(256, y);
      bctx.stroke();
    }
    const bumpMap = new THREE.CanvasTexture(bCanvas);
    bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
    bumpMap.repeat.set(2, 2);

    const res = { map, bumpMap };
    this.procTextures['hinoki'] = res;
    return res;
  }

  getWalnutWoodTexture() {
    if (this.procTextures['walnut']) return this.procTextures['walnut'];
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Rich dark chocolate / umber walnut base
    ctx.fillStyle = '#3a2216';
    ctx.fillRect(0, 0, 512, 512);

    // Flowing cathedral grain arches
    for (let i = 0; i < 40; i++) {
      const yCenter = (i * 24) % 600 - 50;
      const alpha = 0.08 + (i % 3) * 0.04;
      ctx.strokeStyle = `rgba(24, 12, 6, ${alpha})`;
      ctx.lineWidth = 2 + (i % 4);
      ctx.beginPath();
      for (let x = 0; x <= 512; x += 8) {
        const dx = (x - 256) / 256;
        const arch = (1 - dx * dx) * 45;
        const wave = Math.sin(x * 0.05 + i) * 6;
        const y = yCenter + arch + wave;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Warm amber grain highlights
    for (let i = 0; i < 20; i++) {
      const y = (i * 32) % 512;
      ctx.strokeStyle = 'rgba(165, 108, 62, 0.06)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y + Math.sin(y * 0.05) * 12);
      ctx.stroke();
    }

    const map = new THREE.CanvasTexture(canvas);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(1.5, 1.5);

    const bCanvas = document.createElement('canvas');
    bCanvas.width = 256;
    bCanvas.height = 256;
    const bctx = bCanvas.getContext('2d');
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 4) {
      bctx.strokeStyle = y % 6 === 0 ? '#444' : '#999';
      bctx.lineWidth = 1;
      bctx.beginPath();
      bctx.moveTo(0, y);
      bctx.lineTo(256, y);
      bctx.stroke();
    }
    const bumpMap = new THREE.CanvasTexture(bCanvas);
    bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
    bumpMap.repeat.set(1.5, 1.5);

    const res = { map, bumpMap };
    this.procTextures['walnut'] = res;
    return res;
  }

  getYakisugiTexture() {
    if (this.procTextures['yakisugi']) return this.procTextures['yakisugi'];
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Deep charred obsidian carbon base
    ctx.fillStyle = '#0e0d11';
    ctx.fillRect(0, 0, 512, 512);

    // Alligator crackle grid blocks
    const cellW = 32;
    const cellH = 16;
    for (let y = 0; y < 512; y += cellH) {
      for (let x = 0; x < 512; x += cellW) {
        const jitterX = (Math.random() - 0.5) * 4;
        const jitterY = (Math.random() - 0.5) * 3;
        const shade = Math.floor(14 + Math.random() * 12);
        ctx.fillStyle = `rgb(${shade}, ${shade - 2}, ${shade + 4})`;
        ctx.fillRect(x + 1 + jitterX, y + 1 + jitterY, cellW - 2, cellH - 2);

        // Crack fissure borders
        ctx.strokeStyle = '#050406';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + jitterX, y + jitterY, cellW, cellH);

        // Subtle burnt amber glimmer deep in the fissure
        if (Math.random() < 0.12) {
          ctx.strokeStyle = 'rgba(215, 95, 30, 0.28)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x + jitterX, y + jitterY);
          ctx.lineTo(x + jitterX + cellW * 0.5, y + jitterY + cellH);
          ctx.stroke();
        }
      }
    }

    const map = new THREE.CanvasTexture(canvas);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(3, 3);

    // High-contrast crackle bump map
    const bCanvas = document.createElement('canvas');
    bCanvas.width = 256;
    bCanvas.height = 256;
    const bctx = bCanvas.getContext('2d');
    bctx.fillStyle = '#999999';
    bctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 8) {
      for (let x = 0; x < 256; x += 16) {
        bctx.fillStyle = '#333333';
        bctx.strokeRect(x, y, 16, 8);
      }
    }
    const bumpMap = new THREE.CanvasTexture(bCanvas);
    bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
    bumpMap.repeat.set(3, 3);

    const res = { map, bumpMap };
    this.procTextures['yakisugi'] = res;
    return res;
  }

  getSpeakerGrillTexture() {
    if (this.procTextures['speaker_grill']) return this.procTextures['speaker_grill'];
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#141416';
    ctx.fillRect(0, 0, 256, 256);

    // Acoustic cross-hatch fabric weave
    for (let y = 0; y < 256; y += 4) {
      for (let x = 0; x < 256; x += 4) {
        if ((x + y) % 8 === 0) {
          ctx.fillStyle = '#222226';
          ctx.fillRect(x, y, 3, 3);
        } else {
          ctx.fillStyle = '#101012';
          ctx.fillRect(x, y, 3, 3);
        }
      }
    }

    const map = new THREE.CanvasTexture(canvas);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(4, 4);
    this.procTextures['speaker_grill'] = map;
    return map;
  }

  getBrushedMetalTexture(type = 'brass') {
    const key = `metal_${type}`;
    if (this.procTextures[key]) return this.procTextures[key];

    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    let baseColor = '#c89e43';
    let highlightColor = 'rgba(255, 245, 180, 0.12)';
    let shadowColor = 'rgba(100, 70, 20, 0.15)';

    if (type === 'steel') {
      baseColor = '#9fa4ab';
      highlightColor = 'rgba(255, 255, 255, 0.14)';
      shadowColor = 'rgba(50, 55, 60, 0.15)';
    } else if (type === 'gunmetal') {
      baseColor = '#24272c';
      highlightColor = 'rgba(120, 130, 140, 0.15)';
      shadowColor = 'rgba(10, 12, 15, 0.25)';
    }

    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, 512, 256);

    // Fine linear horizontal brush striations
    for (let y = 0; y < 256; y++) {
      const isHigh = Math.random() > 0.5;
      ctx.strokeStyle = isHigh ? highlightColor : shadowColor;
      ctx.lineWidth = Math.random() * 1.5 + 0.5;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    const map = new THREE.CanvasTexture(canvas);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    this.procTextures[key] = map;
    return map;
  }

  getVinylRecordTexture() {
    if (this.procTextures['vinyl_record']) return this.procTextures['vinyl_record'];
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    // Deep high-sheen black vinyl disc
    ctx.fillStyle = '#080808';
    ctx.beginPath();
    ctx.arc(512, 512, 506, 0, Math.PI * 2);
    ctx.fill();

    // 1. Dual Anisotropic Butterfly Specular Sheen (45° and 225°)
    const angles = [Math.PI / 4, (5 * Math.PI) / 4];
    angles.forEach(baseAngle => {
      const aGrad = ctx.createRadialGradient(512, 512, 140, 512, 512, 500);
      aGrad.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
      aGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.05)');
      aGrad.addColorStop(1, 'rgba(255, 255, 255, 0.01)');

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(512, 512);
      ctx.arc(512, 512, 500, baseAngle - 0.35, baseAngle + 0.35);
      ctx.closePath();
      ctx.fillStyle = aGrad;
      ctx.fill();
      ctx.restore();
    });

    // 2. Over 140 micro-groove tracks with dynamic track separation bands
    for (let r = 165; r < 496; r += 2) {
      const isGap = (r > 260 && r < 268) || (r > 360 && r < 368) || (r > 430 && r < 436);
      if (isGap) {
        ctx.strokeStyle = 'rgba(20, 20, 20, 0.8)';
        ctx.lineWidth = 1.5;
      } else {
        const sheen = (r % 14 === 0) ? 0.22 : ((r % 4 === 0) ? 0.08 : 0.03);
        ctx.strokeStyle = `rgba(255, 255, 255, ${sheen})`;
        ctx.lineWidth = (r % 14 === 0) ? 1.2 : 0.6;
      }
      ctx.beginPath();
      ctx.arc(512, 512, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Outer lead-in groove
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(512, 512, 500, 0, Math.PI * 2);
    ctx.stroke();

    // 3. Spotify Emerald Center Paper Label with Gold Foil Trim
    ctx.fillStyle = '#1db954';
    ctx.beginPath();
    ctx.arc(512, 512, 160, 0, Math.PI * 2);
    ctx.fill();

    // Outer gold foil ring
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(512, 512, 156, 0, Math.PI * 2);
    ctx.stroke();

    // Inner gold accent ring
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(512, 512, 148, 0, Math.PI * 2);
    ctx.stroke();

    // Label Typography
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 36px "Cinzel", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('NIHAR ATELIER', 512, 440);

    ctx.font = 'bold 20px monospace';
    ctx.fillStyle = '#0a0a0a';
    ctx.fillText('HI-FI ANALOG // 33⅓ RPM', 512, 475);

    ctx.font = '15px monospace';
    ctx.fillStyle = '#121212';
    ctx.fillText('PARANOID ANDROID · MASTER RES', 512, 508);

    // Calligraphy Seal "音"
    ctx.font = 'bold 54px serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('音', 512, 580);

    // Spindle hole with brass rim
    ctx.strokeStyle = '#c99b42';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(512, 512, 24, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#111111';
    ctx.beginPath();
    ctx.arc(512, 512, 22, 0, Math.PI * 2);
    ctx.fill();

    const map = new THREE.CanvasTexture(canvas);
    map.generateMipmaps = true;

    // Bump Map for grooves
    const bCanvas = document.createElement('canvas');
    bCanvas.width = 512;
    bCanvas.height = 512;
    const bctx = bCanvas.getContext('2d');
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, 512, 512);
    for (let r = 80; r < 250; r += 2) {
      bctx.strokeStyle = r % 4 === 0 ? '#b0b0b0' : '#505050';
      bctx.lineWidth = 1;
      bctx.beginPath();
      bctx.arc(256, 256, r, 0, Math.PI * 2);
      bctx.stroke();
    }
    const bumpMap = new THREE.CanvasTexture(bCanvas);

    const res = { map, bumpMap };
    this.procTextures['vinyl_record'] = res;
    return res;
  }

  getArcadeSideArtTexture(side = 'left') {
    const key = `arcade_side_${side}`;
    if (this.procTextures[key]) return this.procTextures[key];

    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    // Deep dark cyber gradient base
    const grad = ctx.createLinearGradient(0, 0, 512, 1024);
    grad.addColorStop(0, '#0c0d18');
    grad.addColorStop(0.5, '#07080e');
    grad.addColorStop(1, '#05060a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 1024);

    // Carbon-fiber micro-grid background pattern
    ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
    for (let y = 0; y < 1024; y += 8) {
      for (let x = 0; x < 512; x += 8) {
        if ((x + y) % 16 === 0) ctx.fillRect(x, y, 4, 4);
      }
    }

    // High-voltage diagonal neon cyber speed stripes
    ctx.save();
    ctx.rotate(-0.25);
    const stripeGrad = ctx.createLinearGradient(0, 0, 500, 0);
    stripeGrad.addColorStop(0, '#00f0ff');
    stripeGrad.addColorStop(0.5, '#ff007f');
    stripeGrad.addColorStop(1, '#ffd700');
    ctx.fillStyle = stripeGrad;
    ctx.fillRect(-100, 420, 800, 24);
    ctx.fillRect(-100, 460, 800, 10);
    ctx.fillRect(-100, 480, 800, 4);
    ctx.restore();

    // Geometric circuit traces & cyber shards
    ctx.strokeStyle = side === 'left' ? 'rgba(0, 240, 255, 0.45)' : 'rgba(255, 0, 127, 0.45)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(40, 120);
    ctx.lineTo(180, 120);
    ctx.lineTo(240, 180);
    ctx.lineTo(440, 180);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(80, 880);
    ctx.lineTo(220, 880);
    ctx.lineTo(280, 820);
    ctx.lineTo(460, 820);
    ctx.stroke();

    if (side === 'left') {
      ctx.fillStyle = '#00f0ff';
      ctx.font = '900 130px "Yu Mincho", "Hiragino Mincho ProN", serif';
      ctx.textAlign = 'center';
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 24;
      ctx.fillText('昇', 256, 320);
      ctx.fillText('格', 256, 460);
      ctx.shadowBlur = 0;

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 28px monospace';
      ctx.fillText('ASCENDANT 1', 256, 540);

      ctx.font = '16px monospace';
      ctx.fillStyle = '#ff007f';
      ctx.fillText('VALORANT CLUTCH PROTOCOL', 256, 580);

      ctx.font = '14px monospace';
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('TACTICAL 240Hz ESPORTS DOJO', 256, 610);
      ctx.fillText('NHR // TOKYO CYBERWORKS', 256, 640);
    } else {
      ctx.fillStyle = '#ff007f';
      ctx.font = '900 130px "Yu Mincho", "Hiragino Mincho ProN", serif';
      ctx.textAlign = 'center';
      ctx.shadowColor = '#ff007f';
      ctx.shadowBlur = 24;
      ctx.fillText('不', 256, 320);
      ctx.fillText('敗', 256, 460);
      ctx.shadowBlur = 0;

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 28px monospace';
      ctx.fillText('IMMORTAL MIND', 256, 540);

      ctx.font = '16px monospace';
      ctx.fillStyle = '#00f0ff';
      ctx.fillText('1,400+ HRS COMPETITIVE', 256, 580);

      ctx.font = '14px monospace';
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('SPLIT-SECOND UTILITY TIMING', 256, 610);
      ctx.fillText('HESITATION IS DEFEAT // 2026', 256, 640);
    }

    // Outer neon border
    ctx.strokeStyle = side === 'left' ? '#00f0ff' : '#ff007f';
    ctx.lineWidth = 12;
    ctx.strokeRect(6, 6, 500, 1012);

    const tex = new THREE.CanvasTexture(canvas);
    this.procTextures[key] = tex;
    return tex;
  }

  getArcadeControlPanelTexture() {
    if (this.procTextures['arcade_panel']) return this.procTextures['arcade_panel'];
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    // Carbon-fiber weave deck
    ctx.fillStyle = '#121318';
    ctx.fillRect(0, 0, 512, 256);

    for (let y = 0; y < 256; y += 6) {
      for (let x = 0; x < 512; x += 6) {
        ctx.fillStyle = ((x / 6 + y / 6) % 2 === 0) ? '#1a1b22' : '#0c0d12';
        ctx.fillRect(x, y, 6, 6);
      }
    }

    // Player 1 (Cyan) Section
    ctx.strokeStyle = '#00f0ff';
    ctx.lineWidth = 3;
    ctx.strokeRect(20, 20, 220, 216);

    ctx.fillStyle = '#00f0ff';
    ctx.font = 'bold 16px monospace';
    ctx.fillText('PLAYER 1 // 1P', 40, 52);
    ctx.font = '11px monospace';
    ctx.fillText('CLUTCH STICK', 40, 72);

    ctx.beginPath();
    ctx.arc(85, 145, 36, 0, Math.PI * 2);
    ctx.stroke();

    // Player 2 (Magenta) Section
    ctx.strokeStyle = '#ff007f';
    ctx.lineWidth = 3;
    ctx.strokeRect(272, 20, 220, 216);

    ctx.fillStyle = '#ff007f';
    ctx.font = 'bold 16px monospace';
    ctx.fillText('PLAYER 2 // 2P', 292, 52);
    ctx.font = '11px monospace';
    ctx.fillText('RIVAL STICK', 292, 72);

    ctx.beginPath();
    ctx.arc(337, 145, 36, 0, Math.PI * 2);
    ctx.stroke();

    const tex = new THREE.CanvasTexture(canvas);
    this.procTextures['arcade_panel'] = tex;
    return tex;
  }

  getVolcanicRockTexture() {
    if (this.procTextures['volcanic_rock']) return this.procTextures['volcanic_rock'];
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Volcanic basalt charcoal base
    ctx.fillStyle = '#262426';
    ctx.fillRect(0, 0, 512, 512);

    // Dark porous pits and ash mottling
    for (let i = 0; i < 4000; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const r = Math.random() * 3.5 + 0.5;
      const isDark = Math.random() > 0.3;
      ctx.fillStyle = isDark ? 'rgba(12, 10, 14, 0.45)' : 'rgba(80, 75, 70, 0.25)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Weathered fissures
    for (let i = 0; i < 14; i++) {
      ctx.strokeStyle = 'rgba(10, 8, 12, 0.6)';
      ctx.lineWidth = Math.random() * 2 + 1;
      ctx.beginPath();
      let cx = Math.random() * 512;
      let cy = Math.random() * 512;
      ctx.moveTo(cx, cy);
      for (let s = 0; s < 6; s++) {
        cx += (Math.random() - 0.5) * 60;
        cy += (Math.random() - 0.5) * 60;
        ctx.lineTo(cx, cy);
      }
      ctx.stroke();
    }

    const map = new THREE.CanvasTexture(canvas);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;

    // Bump Map
    const bCanvas = document.createElement('canvas');
    bCanvas.width = 256;
    bCanvas.height = 256;
    const bctx = bCanvas.getContext('2d');
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1500; i++) {
      bctx.fillStyle = Math.random() > 0.5 ? '#555555' : '#aaaaaa';
      bctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
    }
    const bumpMap = new THREE.CanvasTexture(bCanvas);
    bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;

    const res = { map, bumpMap };
    this.procTextures['volcanic_rock'] = res;
    return res;
  }

  getCyberpunkMonitorTexture(index = 0) {
    const key = `cyber_mon_${index}`;
    if (this.procTextures[key]) return this.procTextures[key];

    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 320;
    const ctx = canvas.getContext('2d');

    // Deep terminal background
    ctx.fillStyle = '#060810';
    ctx.fillRect(0, 0, 512, 320);

    // Subtle scanlines
    ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
    for (let y = 0; y < 320; y += 3) {
      ctx.fillRect(0, y, 512, 1);
    }

    if (index === 0) {
      // Main Display: Neovim / VSCode High-Performance WebGL Engine
      ctx.fillStyle = '#0f1322';
      ctx.fillRect(0, 0, 512, 28);
      ctx.fillStyle = '#00f0ff';
      ctx.font = 'bold 12px monospace';
      ctx.fillText('● main.rs [NVIM]  |  VIT PUNE CS & AI ATELIER', 14, 19);

      // File Tree Sidebar
      ctx.fillStyle = '#0a0d18';
      ctx.fillRect(0, 28, 110, 292);
      ctx.font = '10px monospace';
      ctx.fillStyle = '#64748b';
      ctx.fillText('▾ src/', 10, 50);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('  ▸ engine.rs', 10, 68);
      ctx.fillStyle = '#4ade80';
      ctx.fillText('  ▸ shader.glsl', 10, 86);
      ctx.fillStyle = '#f43f5e';
      ctx.fillText('  ▸ neural.cu', 10, 104);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText('  ▸ audio.ts', 10, 122);

      // Code editor area with syntax highlighting
      const codeLines = [
        { text: 'pub struct SpatialWorld {', color: '#c084fc' },
        { text: '    renderer: Arc<WebGLRenderer>,', color: '#38bdf8' },
        { text: '    sanctuary: JapaneseAtelier,', color: '#38bdf8' },
        { text: '    fps_target: u32 = 165,', color: '#f59e0b' },
        { text: '}', color: '#c084fc' },
        { text: 'impl SpatialWorld {', color: '#c084fc' },
        { text: '    pub fn render_frame(&mut self) {', color: '#4ade80' },
        { text: '        self.simulate_radiant_spike();', color: '#38bdf8' },
        { text: '        self.audio.stream_spotify_hifi();', color: '#4ade80' },
        { text: '        self.draw_vector_minimap();', color: '#38bdf8' },
        { text: '    }', color: '#c084fc' },
        { text: '}', color: '#c084fc' }
      ];

      ctx.font = '11px monospace';
      codeLines.forEach((cl, i) => {
        ctx.fillStyle = '#334155';
        ctx.fillText(`${i + 1}`, 120, 50 + i * 18);
        ctx.fillStyle = cl.color;
        ctx.fillText(cl.text, 142, 50 + i * 18);
      });

      // Terminal Footer
      ctx.fillStyle = '#020617';
      ctx.fillRect(110, 275, 402, 45);
      ctx.fillStyle = '#22c55e';
      ctx.font = '11px monospace';
      ctx.fillText('[OK] BUILD PASSING // Latency: 0.4ms // 0 Errors // VRAM: 14.2 GB', 125, 302);
    } else {
      // Secondary Display: Night City Wireframe & Neural Telemetry
      ctx.fillStyle = '#0f1322';
      ctx.fillRect(0, 0, 512, 28);
      ctx.fillStyle = '#ff007f';
      ctx.font = 'bold 12px monospace';
      ctx.fillText('NIGHT CITY TELEMETRY // SECTOR 04 PROTOCOL', 14, 19);

      // 3D Wireframe Grid Perspective
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.35)';
      ctx.lineWidth = 1;
      for (let x = 30; x < 240; x += 25) {
        ctx.beginPath();
        ctx.moveTo(x, 240);
        ctx.lineTo(135 + (x - 135) * 0.25, 90);
        ctx.stroke();
      }
      for (let y = 90; y <= 240; y += 22) {
        ctx.beginPath();
        ctx.moveTo(30, y);
        ctx.lineTo(240, y);
        ctx.stroke();
      }

      // Glowing Map Nodes
      ctx.fillStyle = '#ff007f';
      ctx.beginPath();
      ctx.arc(135, 150, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = 'bold 11px monospace';
      ctx.fillText('● CLUTCH RADAR', 50, 80);

      // System Performance Diagnostics (Right Column)
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(265, 40, 230, 260);

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 12px monospace';
      ctx.fillText('RIG HARDWARE TELEMETRY', 280, 68);

      const metrics = [
        { label: 'GPU ENGINE', val: 'RTX 4090 24GB', color: '#22c55e' },
        { label: 'RAY TRACING', val: 'OVERDRIVE ON', color: '#38bdf8' },
        { label: 'FRAME RATE', val: '165.2 FPS AVG', color: '#4ade80' },
        { label: 'GPU TEMP', val: '43.8°C COOLED', color: '#06b6d4' },
        { label: 'AUDIO BITRATE', val: '320 KBPS MASTER', color: '#a855f7' },
        { label: 'REFLEX LATENCY', val: '1.4 MS ULTRALOW', color: '#f59e0b' }
      ];

      metrics.forEach((m, i) => {
        ctx.font = '10px monospace';
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(m.label, 280, 102 + i * 32);
        ctx.font = 'bold 11px monospace';
        ctx.fillStyle = m.color;
        ctx.fillText(m.val, 280, 118 + i * 32);
      });
    }

    // Outer cyber bezel glow
    ctx.strokeStyle = index === 0 ? '#00f0ff' : '#ff007f';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 508, 316);

    const tex = new THREE.CanvasTexture(canvas);
    this.procTextures[key] = tex;
    return tex;
  }

  getTatamiTexture() {
    if (this.procTextures['tatami']) return this.procTextures['tatami'];
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Natural Igusa rush straw green/straw base
    ctx.fillStyle = '#c7b282';
    ctx.fillRect(0, 0, 512, 512);

    // Fine woven rushes
    for (let y = 0; y < 512; y += 3) {
      const varCol = Math.sin(y * 0.1) * 15;
      const r = Math.floor(190 + varCol);
      const g = Math.floor(175 + varCol);
      const b = Math.floor(125 + varCol * 0.8);
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      ctx.fillRect(0, y, 512, 2);

      for (let x = (y % 6 === 0 ? 0 : 3); x < 512; x += 6) {
        ctx.fillStyle = 'rgba(70, 60, 35, 0.18)';
        ctx.fillRect(x, y, 2, 2);
      }
    }

    const map = new THREE.CanvasTexture(canvas);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(4, 4);

    const bCanvas = document.createElement('canvas');
    bCanvas.width = 256;
    bCanvas.height = 256;
    const bctx = bCanvas.getContext('2d');
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 3) {
      bctx.fillStyle = y % 6 === 0 ? '#555' : '#aaa';
      bctx.fillRect(0, y, 256, 1);
    }
    const bumpMap = new THREE.CanvasTexture(bCanvas);
    bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
    bumpMap.repeat.set(4, 4);

    const res = { map, bumpMap };
    this.procTextures['tatami'] = res;
    return res;
  }

  getJapaneseRoofTileTexture() {
    if (this.procTextures['roof_tiles']) return this.procTextures['roof_tiles'];
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Deep slate ceramic base with Rick-and-Morty graphic ink linework
    ctx.fillStyle = '#25242d';
    ctx.fillRect(0, 0, 512, 512);

    const rowH = 32;
    for (let y = 0; y < 512; y += rowH) {
      const xOffset = (y / rowH) % 2 === 0 ? 0 : 16;
      for (let x = -16; x < 512; x += 32) {
        // Cel highlight band + base tile
        ctx.fillStyle = '#2f2e3b';
        ctx.fillRect(x + xOffset + 2, y + 2, 28, rowH - 5);
        ctx.fillStyle = '#474558';
        ctx.fillRect(x + xOffset + 6, y + 4, 8, rowH - 10);

        // Bold dark cartoon ink border & curved lower lip
        ctx.strokeStyle = '#0e0d12';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(x + xOffset + 1, y + 1, 30, rowH - 2);
      }
    }

    const map = new THREE.CanvasTexture(canvas);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(4, 4);

    const res = { map };
    this.procTextures['roof_tiles'] = res;
    return res;
  }

  getToonGradientMap() {
    if (this.procTextures['toon_grad']) return this.procTextures['toon_grad'];
    // 4-band Rick & Morty / animated cel shading ramp
    const data = new Uint8Array([
      92, 92, 92, 255,
      152, 152, 152, 255,
      212, 212, 212, 255,
      255, 255, 255, 255
    ]);
    const tex = new THREE.DataTexture(data, 4, 1, THREE.RGBAFormat);
    tex.minFilter = THREE.NearestFilter;
    tex.magFilter = THREE.NearestFilter;
    tex.generateMipmaps = false;
    tex.needsUpdate = true;
    this.procTextures['toon_grad'] = tex;
    return tex;
  }

  createToonMat(opts = {}) {
    return new THREE.MeshToonMaterial({
      gradientMap: this.getToonGradientMap(),
      ...opts
    });
  }

  getOutlineMaterial(width = 0.028) {
    const key = `outline_${width.toFixed(3)}`;
    if (this.procTextures[key]) return this.procTextures[key];
    const mat = new THREE.MeshBasicMaterial({
      color: 0x171310,
      side: THREE.BackSide
    });
    mat.customProgramCacheKey = () => 'cartoon_outline_v1';
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uOutlineWidth = { value: width };
      shader.vertexShader = 'uniform float uOutlineWidth;\n' + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         vec3 outDir = normalize(normal + normalize(position + vec3(0.0001)) * 0.25);
         transformed += outDir * uOutlineWidth;`
      );
    };
    this.procTextures[key] = mat;
    return mat;
  }

  addCartoonOutline(mesh, width = 0.026) {
    const outline = new THREE.Mesh(mesh.geometry, this.getOutlineMaterial(width));
    outline.castShadow = false;
    outline.receiveShadow = false;
    mesh.add(outline);
    return outline;
  }

  addInstancedOutline(instMesh, parentGroup, width = 0.028) {
    const outline = new THREE.InstancedMesh(instMesh.geometry, this.getOutlineMaterial(width), instMesh.count);
    outline.instanceMatrix = instMesh.instanceMatrix;
    outline.frustumCulled = instMesh.frustumCulled;
    outline.castShadow = false;
    outline.receiveShadow = false;
    parentGroup.add(outline);
    return outline;
  }

  getCartoonSkyTexture(mode = 'day') {
    const key = `cartoon_sky_${mode}`;
    if (this.procTextures[key]) return this.procTextures[key];

    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 512;
    const ctx = c.getContext('2d');

    const SKY_THEMES = {
      day: {
        stops: [
          [0.0, '#3e8ede'],
          [0.26, '#6ab3f2'],
          [0.44, '#b3dcfb'],
          [0.495, '#eef3f6'],
          [0.57, '#e7dfd1'],
          [1.0, '#d2c7b3']
        ],
        orbColor: 'rgba(255, 248, 214, 0.94)',
        orbHalo: 'rgba(255, 232, 168, 0.32)',
        orbPos: [0.22, 0.24],
        stars: false
      },
      dusk: {
        stops: [
          [0.0, '#2a2e5c'],
          [0.24, '#6d4b75'],
          [0.41, '#d47c70'],
          [0.50, '#f0be93'],
          [0.64, '#d9a480'],
          [1.0, '#7a5a4d']
        ],
        orbColor: 'rgba(255, 198, 130, 0.95)',
        orbHalo: 'rgba(255, 118, 74, 0.32)',
        orbPos: [0.5, 0.41],
        stars: false
      },
      night: {
        stops: [
          [0.0, '#070b18'],
          [0.26, '#101b36'],
          [0.44, '#1b2d50'],
          [0.52, '#223556'],
          [0.68, '#162238'],
          [1.0, '#0b101d']
        ],
        orbColor: 'rgba(235, 242, 255, 0.96)',
        orbHalo: 'rgba(140, 180, 245, 0.24)',
        orbPos: [0.74, 0.22],
        stars: true
      }
    };

    const pal = SKY_THEMES[mode] || SKY_THEMES.day;
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    pal.stops.forEach(([pos, col]) => grad.addColorStop(pos, col));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 512);

    // Subtle crisp starfield for night sky
    if (pal.stars) {
      for (let i = 0; i < 220; i++) {
        const sx = (i * 197 + 43) % 1024;
        const sy = ((i * 89 + 17) % 210) + 12;
        const sr = i % 9 === 0 ? 1.9 : (i % 3 === 0 ? 1.3 : 0.9);
        ctx.fillStyle = i % 5 === 0 ? 'rgba(255, 244, 214, 0.9)' : 'rgba(220, 234, 255, 0.78)';
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Sun / Moon glow halo + crisp disk
    const ox = pal.orbPos[0] * 1024;
    const oy = pal.orbPos[1] * 512;
    const orbGrad = ctx.createRadialGradient(ox, oy, 10, ox, oy, 76);
    orbGrad.addColorStop(0, pal.orbHalo);
    orbGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = orbGrad;
    ctx.beginPath();
    ctx.arc(ox, oy, 76, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = pal.orbColor;
    ctx.beginPath();
    ctx.arc(ox, oy, mode === 'night' ? 18 : 24, 0, Math.PI * 2);
    ctx.fill();

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    this.procTextures[key] = tex;
    return tex;
  }

  getCartoonWashiGroundTexture(repeatX = 48, repeatY = 48) {
    const key = `washi_ground_${repeatX}_${repeatY}`;
    if (this.procTextures[key]) return this.procTextures[key];

    let baseTex = this.procTextures['washi_ground_base'];
    if (!baseTex) {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 512;
      const ctx = c.getContext('2d');

      ctx.fillStyle = '#e5dac4';
      ctx.fillRect(0, 0, 512, 512);

      // Rich organic tonal earth / moss dapples for stylized painterly surface
      for (let i = 0; i < 48; i++) {
        const cx = (i * 137 + 29) % 512;
        const cy = (i * 211 + 53) % 512;
        const rad = 20 + (i % 5) * 9;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(202, 186, 158, 0.42)' : 'rgba(248, 241, 228, 0.36)';
        ctx.beginPath();
        ctx.ellipse(cx, cy, rad, rad * 0.65, (i * 0.7) % Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }

      // Crisp hand-inked courtyard pebbles & mineral flagstones
      for (let i = 0; i < 180; i++) {
        const px = (i * 73 + 19) % 512;
        const py = (i * 149 + 37) % 512;
        const rx = 2.4 + (i % 4) * 1.4;
        const ry = 1.8 + (i % 3) * 1.1;
        ctx.fillStyle = i % 3 === 0 ? '#cbb99b' : (i % 3 === 1 ? '#bba787' : '#d8cab0');
        ctx.beginPath();
        ctx.ellipse(px, py, rx, ry, (i * 0.9) % Math.PI, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(38, 30, 22, 0.42)';
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }

      // Stylized ink grass/foliage tufts (blend cleanly over meadows & stones)
      for (let i = 0; i < 42; i++) {
        const gx = (i * 113 + 41) % 512;
        const gy = (i * 173 + 61) % 512;
        ctx.strokeStyle = 'rgba(54, 86, 36, 0.55)';
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx - 4, gy - 9);
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx + 1, gy - 11);
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx + 6, gy - 8);
        ctx.stroke();
      }

      // Subtle raked gravel & comic surface contour strokes
      ctx.strokeStyle = 'rgba(64, 52, 38, 0.18)';
      ctx.lineWidth = 1.4;
      for (let y = 16; y < 512; y += 32) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        for (let x = 0; x <= 512; x += 32) {
          ctx.lineTo(x, y + Math.sin(x * 0.04 + y) * 3.5);
        }
        ctx.stroke();
      }

      baseTex = c;
      this.procTextures['washi_ground_base'] = baseTex;
    }

    const tex = new THREE.CanvasTexture(baseTex);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    if (this.renderer && this.renderer.capabilities) {
      tex.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());
    }
    this.procTextures[key] = tex;
    return tex;
  }

  getCartoonWoodTexture(variant = 'cedar') {
    const key = `cartoon_wood_${variant}`;
    if (this.procTextures[key]) return this.procTextures[key];

    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');

    const palettes = {
      cedar: { base: '#6e4e35', band: '#7d5b40', hi: '#916c4d', ink: '#1a130e' },
      vermilion: { base: '#b0221b', band: '#c42b22', hi: '#d93f34', ink: '#1f0b09' },
      dark: { base: '#362a21', band: '#44362b', hi: '#544336', ink: '#0e0b08' }
    };
    const pal = palettes[variant] || palettes.cedar;

    ctx.fillStyle = pal.base;
    ctx.fillRect(0, 0, 512, 512);

    // Stylized vertical/horizontal planks with highlight strip and bold ink seams
    const plankCount = 4;
    const pw = 512 / plankCount;
    for (let p = 0; p < plankCount; p++) {
      const x0 = p * pw;
      ctx.fillStyle = p % 2 === 0 ? pal.base : pal.band;
      ctx.fillRect(x0, 0, pw, 512);

      // Highlight edge beside plank seam (classic animated cel bevel)
      ctx.fillStyle = pal.hi;
      ctx.globalAlpha = 0.35;
      ctx.fillRect(x0 + 4, 0, 6, 512);
      ctx.globalAlpha = 1;

      // Expressive hand-inked wood grain lines & knots
      ctx.strokeStyle = pal.ink;
      ctx.globalAlpha = 0.42;
      ctx.lineWidth = 1.8;
      for (let g = 0; g < 6; g++) {
        const gx = x0 + 18 + g * 19;
        ctx.beginPath();
        for (let y = 0; y <= 512; y += 24) {
          const wobble = Math.sin(y * 0.03 + g * 1.4 + p) * 5;
          if (y === 0) ctx.moveTo(gx + wobble, y);
          else ctx.lineTo(gx + wobble, y);
        }
        ctx.stroke();
      }

      // Stylized wood knot ellipse
      const ky = 110 + ((p * 137) % 280);
      const kx = x0 + pw * 0.55;
      ctx.beginPath();
      ctx.ellipse(kx, ky, 9, 22, 0.08, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(kx, ky, 4, 10, 0.08, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Bold ink plank border
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x0, 0);
      ctx.lineTo(x0, 512);
      ctx.stroke();
    }

    const map = new THREE.CanvasTexture(c);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    this.procTextures[key] = map;
    return map;
  }

  getCartoonStoneTexture(variant = 'stone') {
    const key = `cartoon_stone_${variant}`;
    if (this.procTextures[key]) return this.procTextures[key];

    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');

    ctx.fillStyle = variant === 'monolith' ? '#2c2722' : '#736c61';
    ctx.fillRect(0, 0, 512, 512);

    // Graphic cel color patches
    for (let i = 0; i < 36; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const w = 30 + Math.random() * 70;
      const h = 24 + Math.random() * 55;
      ctx.fillStyle = variant === 'monolith'
        ? (i % 2 === 0 ? '#37302a' : '#231f1b')
        : (i % 2 === 0 ? '#857d71' : '#635c52');
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(x, y, w, h, 8) : ctx.fillRect(x, y, w, h);
      ctx.fill();
    }

    // Comic mineral speckles
    for (let i = 0; i < 320; i++) {
      ctx.fillStyle = i % 3 === 0 ? 'rgba(255,250,240,0.2)' : 'rgba(20,16,12,0.32)';
      ctx.fillRect(Math.random() * 512, Math.random() * 512, 2.5, 2.5);
    }

    // Hand-inked angular rock cracks (signature Rick & Morty prop detailing)
    ctx.strokeStyle = '#181411';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (let i = 0; i < 16; i++) {
      let cx = Math.random() * 512;
      let cy = Math.random() * 512;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      for (let s = 0; s < 4; s++) {
        cx += (Math.random() - 0.5) * 65;
        cy += (Math.random() - 0.5) * 65;
        ctx.lineTo(cx, cy);
      }
      ctx.stroke();
    }

    // Cartoon moss clusters on mossy stone variant
    if (variant === 'mossy') {
      for (let i = 0; i < 14; i++) {
        const mx = Math.random() * 512;
        const my = Math.random() * 512;
        const mr = 14 + Math.random() * 20;
        ctx.fillStyle = '#4e7a2b';
        ctx.beginPath();
        ctx.arc(mx, my, mr, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#6da13d';
        ctx.beginPath();
        ctx.arc(mx - 4, my - 4, mr * 0.55, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#1b2b10';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(mx, my, mr, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    const map = new THREE.CanvasTexture(c);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    this.procTextures[key] = map;
    return map;
  }

  getCartoonBambooTexture() {
    if (this.procTextures['cartoon_bamboo']) return this.procTextures['cartoon_bamboo'];
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 512;
    const ctx = c.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 256, 0);
    grad.addColorStop(0.0, '#466b27');
    grad.addColorStop(0.35, '#6a9c3d');
    grad.addColorStop(0.55, '#82b84c');
    grad.addColorStop(1.0, '#466b27');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 512);

    // Bold dark-ink node bands
    for (let y = 64; y < 512; y += 96) {
      ctx.fillStyle = '#2c4717';
      ctx.fillRect(0, y - 4, 256, 8);
      ctx.strokeStyle = '#141f0b';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y);
      ctx.stroke();
    }

    // Stylized vertical bamboo fibers
    ctx.strokeStyle = 'rgba(20, 32, 10, 0.28)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 42; i++) {
      const fx = Math.random() * 256;
      const fy = Math.random() * 480;
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.lineTo(fx, fy + 24 + Math.random() * 36);
      ctx.stroke();
    }

    const map = new THREE.CanvasTexture(c);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    this.procTextures['cartoon_bamboo'] = map;
    return map;
  }

  getCartoonFoliageTexture(variant = 'sakura') {
    const key = `cartoon_foliage_${variant}`;
    if (this.procTextures[key]) return this.procTextures[key];

    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');

    const palettes = {
      sakura: { base: '#f09dae', mid: '#f8c3ce', hi: '#ffeaf0', shadow: '#c7697d', ink: '#572230' },
      pine: { base: '#214526', mid: '#2f6135', hi: '#468249', shadow: '#162b19', ink: '#0b140c' },
      moss: { base: '#3d6323', mid: '#528230', hi: '#72a844', shadow: '#284216', ink: '#14210a' },
      maple: { base: '#b02d24', mid: '#cf4234', hi: '#ed6a52', shadow: '#781912', ink: '#290705' }
    };
    const pal = palettes[variant] || palettes.sakura;

    ctx.fillStyle = pal.base;
    ctx.fillRect(0, 0, 512, 512);

    // Layered comic scalloped tuft clouds with ink arcs
    for (let i = 0; i < 85; i++) {
      const cx = Math.random() * 512;
      const cy = Math.random() * 512;
      const r = 18 + Math.random() * 26;
      ctx.fillStyle = i % 3 === 0 ? pal.shadow : (i % 3 === 1 ? pal.mid : pal.hi);
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = pal.ink;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0.2, Math.PI * 1.15);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    const map = new THREE.CanvasTexture(c);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(2, 2);
    this.procTextures[key] = map;
    return map;
  }

  createGlowHalo(colorHex = 0xffa834, size = 1.0, opacity = 0.28) {
    const key = `glow_${colorHex}`;
    let tex = this.procTextures[key];
    if (!tex) {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 64;
      const ctx = c.getContext('2d');
      const col = new THREE.Color(colorHex);
      const r = Math.round(col.r * 255);
      const g = Math.round(col.g * 255);
      const b = Math.round(col.b * 255);
      const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, `rgba(255, 250, 235, 0.95)`);
      grad.addColorStop(0.28, `rgba(${r}, ${g}, ${b}, 0.55)`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
      tex = new THREE.CanvasTexture(c);
      this.procTextures[key] = tex;
    }
    const mat = new THREE.SpriteMaterial({
      map: tex,
      transparent: true,
      opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(size, size, 1);
    sprite.userData.baseOpacity = opacity;
    this.glowHalos.push(sprite);
    return sprite;
  }

  getResponsiveFov() {
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    return aspect < 0.85 ? 68 : 52;
  }

  getFollowDistance() {
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    return aspect < 0.85 ? 5.9 : 4.5;
  }

  updateResponsiveCamera() {
    if (!this.camera) return;
    const width = window.innerWidth;
    const height = Math.max(1, window.innerHeight);
    this.camera.aspect = width / height;
    this.camera.fov = this.getResponsiveFov();
    this.camera.updateProjectionMatrix();
  }

  /* ============================================
     RENDERER & SCENE SETUP
     ============================================ */
  setupRenderer() {
    const width = window.innerWidth;
    const height = Math.max(1, window.innerHeight);

    this.camera = new THREE.PerspectiveCamera(this.getResponsiveFov(), width / height, 0.1, 950);
    this.camera.position.copy(this.waypoints.hero.pos);
    this.camera.lookAt(this.waypoints.hero.look);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: !this.isMobile,
      alpha: true,
      powerPreference: this.isMobile ? 'default' : 'high-performance',
      precision: this.isMobile ? 'mediump' : 'highp'
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(
      this.isMobile ? Math.min(window.devicePixelRatio, 1.15) : Math.min(window.devicePixelRatio, 1.35)
    );
    if (!this.isMobile) {
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFShadowMap;
      this.renderer.shadowMap.autoUpdate = false;
      this.renderer.shadowMap.needsUpdate = true;
    } else {
      this.renderer.shadowMap.enabled = false;
    }
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
  }

  setupScene() {
    this.scene = new THREE.Scene();
    // Stylized painted sky dome + matching horizon atmosphere fog
    this.scene.fog = new THREE.FogExp2(0xeef3f6, 0.0044);
    const skyGeo = new THREE.SphereGeometry(420, 32, 20);
    const skyMat = new THREE.MeshBasicMaterial({
      map: this.getCartoonSkyTexture('day'),
      side: THREE.BackSide,
      fog: false,
      depthWrite: false
    });
    this.skyDome = new THREE.Mesh(skyGeo, skyMat);
    this.skyDome.position.set(0, -10, -30);
    this.scene.add(this.skyDome);

    this.buildSkyClouds();
  }

  buildSkyClouds() {
    this.skyClouds = [];
    // Shared flat-bottom fluffy puff geometry shaded vertically (white crown -> cool sky underside)
    const puffGeo = new THREE.IcosahedronGeometry(1, 2);
    const pos = puffGeo.attributes.position;
    const cols = new Float32Array(pos.count * 3);
    const colTop = new THREE.Color(0xffffff);
    const colMid = new THREE.Color(0xebf4fd);
    const colBot = new THREE.Color(0xbcd7f0);
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      let y = pos.getY(i);
      if (y < -0.18) {
        y = -0.18 + (y + 0.18) * 0.22;
        pos.setY(i, y);
      }
      const t = Math.max(0, Math.min(1, (y + 0.35) / 1.35));
      if (t < 0.45) tmp.copy(colBot).lerp(colMid, t / 0.45);
      else tmp.copy(colMid).lerp(colTop, (t - 0.45) / 0.55);
      cols[i * 3] = tmp.r;
      cols[i * 3 + 1] = tmp.g;
      cols[i * 3 + 2] = tmp.b;
    }
    puffGeo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    puffGeo.computeVertexNormals();

    this.skyCloudMat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      color: 0xffffff,
      fog: false
    });

    const cloudConfigs = [
      [-145, 29, -155, 4.6, 2.2], [-65, 34, -185, 5.4, 2.6], [30, 31, -170, 5.0, 2.4],
      [125, 36, -165, 4.8, 2.1], [195, 28, -125, 4.2, 2.9], [-195, 32, -95, 4.5, 2.5],
      [-105, 42, -90, 3.8, 3.2], [78, 44, -105, 4.1, 2.8], [-15, 46, -130, 4.4, 2.3],
      [-160, 27, -25, 4.0, 2.7], [160, 30, -35, 4.3, 2.4], [-80, 38, 15, 3.7, 3.1],
      [95, 35, 25, 3.9, 2.6], [-25, 40, -55, 3.6, 3.4], [140, 41, -70, 4.0, 2.2],
      [-135, 37, -225, 6.2, 1.9], [15, 43, -240, 6.6, 1.8], [165, 39, -220, 5.8, 2.0]
    ];

    const puffSpecs = [
      [0, 0.15, 0, 2.5, 1.45, 1.75],
      [-2.1, -0.05, 0.25, 1.75, 1.05, 1.35],
      [2.2, -0.08, -0.2, 1.85, 1.0, 1.4],
      [-0.95, 0.72, -0.2, 1.65, 1.25, 1.35],
      [1.05, 0.58, 0.3, 1.5, 1.1, 1.25]
    ];

    cloudConfigs.forEach(([x, y, z, s, speed], idx) => {
      const group = new THREE.Group();
      group.position.set(x, y, z);
      group.scale.setScalar(s);
      group.rotation.y = (idx % 5) * 0.25 - 0.5;

      puffSpecs.forEach(([px, py, pz, sx, sy, sz]) => {
        const puff = new THREE.Mesh(puffGeo, this.skyCloudMat);
        puff.position.set(px, py, pz);
        puff.scale.set(sx, sy, sz);
        group.add(puff);
      });

      this.scene.add(group);
      this.skyClouds.push({
        group,
        baseY: y,
        speed,
        phase: idx * 1.13
      });
    });
  }

  setupLights() {
    // 1. Balanced Ambient Light for punchy cel-shaded shadow separation
    this.ambientLight = new THREE.AmbientLight(0xfcf6eb, 0.74);
    this.scene.add(this.ambientLight);

    // 2. Sunlight with Optimized Soft Shadows over Full Estate
    this.sunLight = new THREE.DirectionalLight(0xfff5e4, 1.15);
    this.sunLight.position.set(40, 60, 30);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.width = 1024;
    this.sunLight.shadow.mapSize.height = 1024;
    this.sunLight.shadow.camera.near = 0.5;
    this.sunLight.shadow.camera.far = 280;
    this.sunLight.shadow.camera.left = -70;
    this.sunLight.shadow.camera.right = 70;
    this.sunLight.shadow.camera.top = 70;
    this.sunLight.shadow.camera.bottom = -70;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);

    // 3. Torii Entrance Warm Point Light
    const entranceLight = new THREE.PointLight(0xe85338, 2.4, 25, 1.2);
    entranceLight.position.set(0, 4.0, 1.0);
    this.scene.add(entranceLight);

    // 4. Lab CRT Green Phosphor Point Light
    const crtLight = new THREE.PointLight(0x4ee068, 2.2, 22, 1.4);
    crtLight.position.set(36, 3.2, -47);
    this.scene.add(crtLight);

    // 5. Atelier Golden Reading Lamp Spotlight
    const deskSpot = new THREE.SpotLight(0xffea9f, 2.5, 18, Math.PI / 4, 0.4);
    deskSpot.position.set(-28, 5.0, -16);
    deskSpot.target.position.set(-28, 1.4, -16);
    this.scene.add(deskSpot);
    this.scene.add(deskSpot.target);

    // 6. Ocean Dock Cyan Moonlight
    const dockLight = new THREE.PointLight(0x64b5f6, 2.0, 30, 1.2);
    dockLight.position.set(0, 3.2, -76);
    this.scene.add(dockLight);
  }

  setupControls() {
    if (typeof THREE.OrbitControls !== 'undefined') {
      this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
      this.controls.enableDamping = true;
      this.controls.dampingFactor = 0.08;
      this.controls.rotateSpeed = 0.48; // Calibrated low look sensitivity (preventing jerky swings)
      this.controls.panSpeed = 0.5;
      this.controls.zoomSpeed = 0.6;
      this.controls.maxPolarAngle = Math.PI / 2 + 0.02;
      this.controls.minPolarAngle = Math.PI / 4;
      this.controls.minDistance = 0.5;
      this.controls.maxDistance = 120.0;
      this.controls.target.copy(this.waypoints.hero.look);
      this.controls.enabled = false; // Initially false so 2D hero interactions are never blocked!
    }
  }

  /* ============================================
     PLAYABLE 3RD-PERSON ROBLOX-STYLE AVATAR (Nihar Character)
     Styled with messy black hair, clear square glasses, beard/mustache,
     burgundy button shirt, loose crimson tie & navy blue wristwatch.
     ============================================ */
  buildPlayerAvatar() {
    const avatar = new THREE.Group();
    avatar.position.copy(this.playerPos);
    avatar.rotation.y = this.playerYaw;
    avatar.visible = false; // Shown when entering 3D Exploration Mode

    const skinMat = this.createToonMat({ color: 0xcf936b });
    const hairMat = this.createToonMat({ color: 0x17151a });
    const shirtMat = this.createToonMat({ color: 0x5d192b });
    const darkCrimsonMat = this.createToonMat({ color: 0x45111f });
    const tieMat = this.createToonMat({ color: 0xb12438 });
    const pantsMat = this.createToonMat({ color: 0x242730 });
    const shoeMat = this.createToonMat({ color: 0x2b2f2c });
    const soleMat = this.createToonMat({ color: 0xd9d2c5 });
    const watchStrapMat = this.createToonMat({ color: 0x213769 });
    const watchFaceMat = this.createToonMat({ color: 0x10131c });
    const glassesFrameMat = new THREE.MeshBasicMaterial({
      color: 0xeaf4ff,
      transparent: true,
      opacity: 0.72
    });
    const glassesLensMat = new THREE.MeshBasicMaterial({
      color: 0xd8ecff,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide
    });

    // Ground Contact Shadow Ring
    const shadowDisc = new THREE.Mesh(
      new THREE.CircleGeometry(0.4, 16),
      new THREE.MeshBasicMaterial({ color: 0x120f0d, transparent: true, opacity: 0.34, depthWrite: false })
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = 0.025;
    avatar.add(shadowDisc);

    // 1. Articulated Left & Right Legs (Hip pivots at y = 0.68)
    const createLeg = (ox) => {
      const hipPivot = new THREE.Group();
      hipPivot.position.set(ox, 0.68, 0);

      const legMesh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.56, 0.24), pantsMat);
      legMesh.position.y = -0.28;
      legMesh.castShadow = true;
      this.addCartoonOutline(legMesh, 0.014);
      hipPivot.add(legMesh);

      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.11, 0.31), shoeMat);
      shoe.position.set(0, -0.59, 0.035);
      shoe.castShadow = true;
      this.addCartoonOutline(shoe, 0.012);
      hipPivot.add(shoe);

      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.245, 0.035, 0.315), soleMat);
      sole.position.set(0, -0.66, 0.035);
      hipPivot.add(sole);

      avatar.add(hipPivot);
      return hipPivot;
    };

    const leftLeg = createLeg(-0.13);
    const rightLeg = createLeg(0.13);

    // 2. Torso Block with Burgundy Collared Shirt & Loose Crimson Necktie
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 1.01, 0);

    // Front button-up shirt canvas texture (placket, chest pocket, crimson tie dot pattern)
    const shirtCanvas = document.createElement('canvas');
    shirtCanvas.width = 256;
    shirtCanvas.height = 256;
    const shctx = shirtCanvas.getContext('2d');
    shctx.fillStyle = '#5d192b';
    shctx.fillRect(0, 0, 256, 256);
    // Darker placket & buttons
    shctx.fillStyle = '#420f1d';
    shctx.fillRect(118, 0, 20, 256);
    shctx.fillStyle = '#180c10';
    [48, 96, 148, 200].forEach(by => {
      shctx.beginPath();
      shctx.arc(128, by, 5, 0, Math.PI * 2);
      shctx.fill();
    });
    // Left chest pocket
    shctx.strokeStyle = '#360c17';
    shctx.lineWidth = 4;
    shctx.strokeRect(160, 62, 54, 62);
    // Warm skin open V-collar reveal at top center
    shctx.fillStyle = '#cf936b';
    shctx.beginPath();
    shctx.moveTo(92, 0);
    shctx.lineTo(128, 52);
    shctx.lineTo(164, 0);
    shctx.closePath();
    shctx.fill();

    const shirtFrontMat = this.createToonMat({ map: new THREE.CanvasTexture(shirtCanvas) });
    const torsoMaterials = [shirtMat, shirtMat, shirtMat, shirtMat, shirtFrontMat, shirtMat];
    const torsoMesh = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.66, 0.28), torsoMaterials);
    torsoMesh.castShadow = true;
    this.addCartoonOutline(torsoMesh, 0.016);
    torsoGroup.add(torsoMesh);

    // Shirt collar lapels
    [-1, 1].forEach(side => {
      const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.05), darkCrimsonMat);
      lapel.position.set(side * 0.11, 0.30, 0.145);
      lapel.rotation.z = side * 0.35;
      torsoGroup.add(lapel);
    });

    // Loosened Crimson Necktie draped over shirt front
    const tieKnot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.085, 0.055), tieMat);
    tieKnot.position.set(0, 0.20, 0.155);
    this.addCartoonOutline(tieKnot, 0.01);
    torsoGroup.add(tieKnot);

    const tieLoopL = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.16, 0.04), tieMat);
    tieLoopL.position.set(-0.075, 0.27, 0.15);
    tieLoopL.rotation.z = -0.45;
    torsoGroup.add(tieLoopL);

    const tieLoopR = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.16, 0.04), tieMat);
    tieLoopR.position.set(0.075, 0.27, 0.15);
    tieLoopR.rotation.z = 0.45;
    torsoGroup.add(tieLoopR);

    const tieTail = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.36, 0.03), tieMat);
    tieTail.position.set(0, -0.02, 0.152);
    this.addCartoonOutline(tieTail, 0.009);
    torsoGroup.add(tieTail);

    // Subtle Neck Cylinder
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.12, 10), skinMat);
    neck.position.set(0, 0.36, 0);
    torsoGroup.add(neck);

    avatar.add(torsoGroup);

    // 3. Articulated Left & Right Arms (Rolled sleeves + Navy Blue Watch on Right Wrist!)
    const createArm = (ox, isRight) => {
      const shoulderPivot = new THREE.Group();
      shoulderPivot.position.set(ox, 1.30, 0);

      const upperSleeve = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.34, 0.22), shirtMat);
      upperSleeve.position.y = -0.17;
      upperSleeve.castShadow = true;
      this.addCartoonOutline(upperSleeve, 0.013);
      shoulderPivot.add(upperSleeve);

      const cuff = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.24), darkCrimsonMat);
      cuff.position.y = -0.33;
      shoulderPivot.add(cuff);

      const forearmHand = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.32, 0.20), skinMat);
      forearmHand.position.y = -0.50;
      forearmHand.castShadow = true;
      this.addCartoonOutline(forearmHand, 0.012);
      shoulderPivot.add(forearmHand);

      if (isRight) {
        // Chunky Navy Silicone Wristwatch on Right Wrist matching photo
        const watchBand = new THREE.Mesh(new THREE.BoxGeometry(0.205, 0.075, 0.225), watchStrapMat);
        watchBand.position.y = -0.52;
        this.addCartoonOutline(watchBand, 0.008);
        shoulderPivot.add(watchBand);

        const watchDial = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.085, 0.12), watchFaceMat);
        watchDial.position.set(0.105, -0.52, 0);
        shoulderPivot.add(watchDial);
      }

      avatar.add(shoulderPivot);
      return shoulderPivot;
    };

    const leftArm = createArm(-0.37, false);
    const rightArm = createArm(0.37, true);

    // 4. Classic Roblox Head with Selfie Portrait, Clear Eyeglasses & Messy Black Hair
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 1.40, 0);

    const headCore = new THREE.Group();
    headCore.position.set(0, 0.24, 0);

    const headCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.34, 16), skinMat);
    headCyl.castShadow = true;
    this.addCartoonOutline(headCyl, 0.016);
    headCore.add(headCyl);

    const headTopDome = new THREE.Mesh(new THREE.SphereGeometry(0.23, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), skinMat);
    headTopDome.scale.set(1, 0.32, 1);
    headTopDome.position.y = 0.17;
    headCore.add(headTopDome);

    const headBotDome = new THREE.Mesh(new THREE.SphereGeometry(0.23, 16, 10, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), skinMat);
    headBotDome.scale.set(1, 0.26, 1);
    headBotDome.position.y = -0.17;
    headCore.add(headBotDome);

    // Comic Face Canvas Wrap (Expressive Brows, Eyes, Mustache, Short Beard & Smirk)
    const fCanvas = document.createElement('canvas');
    fCanvas.width = 256;
    fCanvas.height = 256;
    const fctx = fCanvas.getContext('2d');
    fctx.fillStyle = '#cf936b';
    fctx.fillRect(0, 0, 256, 256);

    // Subtle beard & jaw stubble zone
    fctx.fillStyle = 'rgba(26, 21, 19, 0.35)';
    fctx.beginPath();
    fctx.ellipse(128, 215, 92, 54, 0, 0, Math.PI * 2);
    fctx.fill();
    fctx.fillStyle = '#cf936b';
    fctx.beginPath();
    fctx.ellipse(128, 178, 42, 22, 0, 0, Math.PI * 2);
    fctx.fill();

    // Mustache
    fctx.fillStyle = '#1b1615';
    fctx.beginPath();
    fctx.moveTo(86, 166);
    fctx.quadraticCurveTo(128, 146, 170, 166);
    fctx.quadraticCurveTo(148, 176, 128, 170);
    fctx.quadraticCurveTo(108, 176, 86, 166);
    fctx.fill();

    // Trim Beard Dots & Chin Shadow
    fctx.fillStyle = '#1d1816';
    for (let s = 0; s < 140; s++) {
      const sx = 46 + (s * 17) % 164;
      const sy = 178 + ((s * 29) % 68);
      if (Math.hypot((sx - 128) * 0.85, sy - 208) < 78) {
        fctx.fillRect(sx, sy, 3, 3);
      }
    }

    // Mouth Smirk
    fctx.strokeStyle = '#161110';
    fctx.lineWidth = 6;
    fctx.lineCap = 'round';
    fctx.beginPath();
    fctx.moveTo(102, 184);
    fctx.quadraticCurveTo(132, 194, 156, 180);
    fctx.stroke();

    // Expressive Furrowed Eyebrows (matching photo expression!)
    fctx.strokeStyle = '#141112';
    fctx.lineWidth = 9;
    fctx.beginPath();
    fctx.moveTo(64, 72);
    fctx.quadraticCurveTo(88, 62, 108, 76);
    fctx.stroke();
    fctx.beginPath();
    fctx.moveTo(148, 78);
    fctx.quadraticCurveTo(168, 64, 194, 74);
    fctx.stroke();

    // Bold Cartoon Eyes
    [[86, 106], [170, 106]].forEach(([ex, ey]) => {
      fctx.fillStyle = '#ffffff';
      fctx.beginPath();
      fctx.ellipse(ex, ey, 16, 13, 0, 0, Math.PI * 2);
      fctx.fill();
      fctx.strokeStyle = '#141112';
      fctx.lineWidth = 4;
      fctx.stroke();

      fctx.fillStyle = '#171312';
      fctx.beginPath();
      fctx.arc(ex + 2, ey, 8, 0, Math.PI * 2);
      fctx.fill();

      fctx.fillStyle = '#ffffff';
      fctx.beginPath();
      fctx.arc(ex + 5, ey - 3, 3, 0, Math.PI * 2);
      fctx.fill();
    });

    const faceWrap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.233, 0.233, 0.34, 16, 1, true, -Math.PI * 0.36, Math.PI * 0.72),
      this.createToonMat({ map: new THREE.CanvasTexture(fCanvas) })
    );
    headCore.add(faceWrap);

    // Translucent Clear Square-Aviator Eyeglasses (matching selfie!)
    const glassesGroup = new THREE.Group();
    glassesGroup.position.set(0, 0.02, 0.245);
    [-0.105, 0.105].forEach((gx) => {
      const topR = new THREE.Mesh(new THREE.BoxGeometry(0.165, 0.024, 0.022), glassesFrameMat);
      topR.position.set(gx, 0.06, 0);
      const botR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.022, 0.022), glassesFrameMat);
      botR.position.set(gx, -0.06, 0);
      const inR = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.12, 0.022), glassesFrameMat);
      inR.position.set(gx + (gx < 0 ? 0.072 : -0.072), 0, 0);
      const outR = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.12, 0.022), glassesFrameMat);
      outR.position.set(gx + (gx < 0 ? -0.075 : 0.075), 0, 0);
      const lens = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.10), glassesLensMat);
      lens.position.set(gx, 0, 0);
      const temple = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.02, 0.24), glassesFrameMat);
      temple.position.set(gx < 0 ? -0.19 : 0.19, 0.04, -0.11);
      glassesGroup.add(topR, botR, inR, outR, lens, temple);
    });
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.024, 0.022), glassesFrameMat);
    bridge.position.set(0, 0.048, 0);
    glassesGroup.add(bridge);
    headCore.add(glassesGroup);

    // Messy Fluffy Jet-Black Hair Crown, Bangs & Side/Back Locks
    const hairGroup = new THREE.Group();
    const hairCrown = new THREE.Mesh(new THREE.SphereGeometry(0.255, 14, 10), hairMat);
    hairCrown.scale.set(1.04, 0.62, 1.06);
    hairCrown.position.set(0, 0.19, -0.02);
    this.addCartoonOutline(hairCrown, 0.014);
    hairGroup.add(hairCrown);

    const hairBack = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.32, 0.20), hairMat);
    hairBack.position.set(0, 0.06, -0.16);
    this.addCartoonOutline(hairBack, 0.012);
    hairGroup.add(hairBack);

    // Messy Swept Fringe Tufts across Forehead
    [
      { x: -0.12, y: 0.22, z: 0.18, s: [0.16, 0.09, 0.14], rz: 0.28 },
      { x: 0.02, y: 0.24, z: 0.19, s: [0.18, 0.10, 0.15], rz: -0.18 },
      { x: 0.14, y: 0.21, z: 0.16, s: [0.14, 0.08, 0.14], rz: -0.35 },
      { x: -0.06, y: 0.30, z: 0.05, s: [0.22, 0.11, 0.20], rz: 0.15 },
      { x: 0.08, y: 0.31, z: -0.04, s: [0.20, 0.10, 0.18], rz: -0.22 }
    ].forEach((t) => {
      const tuft = new THREE.Mesh(new THREE.BoxGeometry(t.s[0], t.s[1], t.s[2]), hairMat);
      tuft.position.set(t.x, t.y, t.z);
      tuft.rotation.z = t.rz;
      this.addCartoonOutline(tuft, 0.01);
      hairGroup.add(tuft);
    });
    headCore.add(hairGroup);

    headPivot.add(headCore);
    avatar.add(headPivot);

    this.scene.add(avatar);
    this.playerAvatar = avatar;
    this.avatarParts = { leftLeg, rightLeg, leftArm, rightArm, torsoGroup, headPivot, shadowDisc };
  }

  updatePlayerAvatarAnimation(delta, horizMoveSq, sprint, time) {
    if (!this.playerAvatar || !this.avatarParts) return;

    this.playerAvatar.position.copy(this.playerPos);

    // Smoothly turn Roblox avatar toward movement heading using shortest angular arc
    let diff = ((this.playerYaw - this.playerAvatar.rotation.y + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (diff < -Math.PI) diff += Math.PI * 2;
    this.playerAvatar.rotation.y += diff * Math.min(1, 14 * delta);

    const { leftLeg, rightLeg, leftArm, rightArm, torsoGroup, headPivot, shadowDisc } = this.avatarParts;
    const isAirborne = !this.isGrounded;

    if (isAirborne) {
      // Classic Roblox Mid-Air Jump Pose (arms raised outward, strided legs)
      const airRate = Math.min(1, 14 * delta);
      leftArm.rotation.x = THREE.MathUtils.lerp(leftArm.rotation.x, -2.35, airRate);
      rightArm.rotation.x = THREE.MathUtils.lerp(rightArm.rotation.x, -2.35, airRate);
      leftArm.rotation.z = THREE.MathUtils.lerp(leftArm.rotation.z, 0.34, airRate);
      rightArm.rotation.z = THREE.MathUtils.lerp(rightArm.rotation.z, -0.34, airRate);
      leftLeg.rotation.x = THREE.MathUtils.lerp(leftLeg.rotation.x, 0.36, airRate);
      rightLeg.rotation.x = THREE.MathUtils.lerp(rightLeg.rotation.x, -0.28, airRate);
      torsoGroup.rotation.x = THREE.MathUtils.lerp(torsoGroup.rotation.x, 0.08, airRate);
      torsoGroup.position.y = 1.01;
      headPivot.position.y = 1.40;
      shadowDisc.scale.setScalar(0.75);
    } else if (horizMoveSq > 0.00001) {
      const rate = sprint > 1 ? 13.5 : 9.2;
      this.walkPhase += delta * rate;
      const swing = Math.sin(this.walkPhase) * (sprint > 1 ? 0.88 : 0.64);
      const bob = Math.abs(Math.sin(this.walkPhase)) * (sprint > 1 ? 0.065 : 0.042);

      leftLeg.rotation.x = swing;
      rightLeg.rotation.x = -swing;
      leftArm.rotation.x = -swing * 0.92;
      rightArm.rotation.x = swing * 0.92;
      leftArm.rotation.z = THREE.MathUtils.lerp(leftArm.rotation.z, 0.07, Math.min(1, 12 * delta));
      rightArm.rotation.z = THREE.MathUtils.lerp(rightArm.rotation.z, -0.07, Math.min(1, 12 * delta));
      torsoGroup.rotation.x = THREE.MathUtils.lerp(torsoGroup.rotation.x, sprint > 1 ? 0.14 : 0.06, Math.min(1, 10 * delta));
      torsoGroup.position.y = 1.01 + bob;
      headPivot.position.y = 1.40 + bob;
      shadowDisc.scale.setScalar(1.0);
    } else {
      // Relaxed Idle Breathing Pose
      const relax = Math.min(1, 10 * delta);
      leftLeg.rotation.x = THREE.MathUtils.lerp(leftLeg.rotation.x, 0, relax);
      rightLeg.rotation.x = THREE.MathUtils.lerp(rightLeg.rotation.x, 0, relax);
      leftArm.rotation.x = THREE.MathUtils.lerp(leftArm.rotation.x, Math.sin(time * 2.0) * 0.04, relax);
      rightArm.rotation.x = THREE.MathUtils.lerp(rightArm.rotation.x, -Math.sin(time * 2.0) * 0.04, relax);
      leftArm.rotation.z = THREE.MathUtils.lerp(leftArm.rotation.z, 0.06, relax);
      rightArm.rotation.z = THREE.MathUtils.lerp(rightArm.rotation.z, -0.06, relax);
      torsoGroup.rotation.x = THREE.MathUtils.lerp(torsoGroup.rotation.x, 0, relax);
      torsoGroup.position.y = 1.01 + Math.sin(time * 2.2) * 0.012;
      headPivot.position.y = 1.40 + Math.sin(time * 2.2) * 0.012;
      headPivot.rotation.y = Math.sin(time * 0.9) * 0.07;
      shadowDisc.scale.setScalar(1.0);
    }
  }

  /* ============================================
     SOLID COLLISION & TERRAIN ELEVATION ENGINE
     Walkable terrain heightmap, stepped platforms, jump & sliding wall colliders
     ============================================ */
  addCircleCollider(x, z, radius, minY = 0, maxY = 4.0) {
    this.staticColliders.push({ type: 'circle', x, z, radius, minY, maxY });
  }

  addBoxCollider(x, z, hx, hz, minY = 0, maxY = 4.0) {
    this.staticColliders.push({ type: 'box', x, z, hx, hz, minY, maxY });
  }

  getTerrainElevation(x, z) {
    const smoothstep = (e0, e1, v) => {
      const t = Math.max(0, Math.min(1, (v - e0) / (e1 - e0)));
      return t * t * (3 - 2 * t);
    };

    // Mask architectural footprints, central walkway, boardwalks, river & ocean cleanly to 0m
    let mask = smoothstep(3.8, 6.6, Math.abs(x));
    if (z > -19.5 && z < -12.5 && Math.abs(x) < 28.5) {
      mask *= smoothstep(1.8, 3.6, Math.abs(z + 16));
    }
    if (z > -58.5 && z < -41.5 && Math.abs(x) < 26.5) {
      mask *= smoothstep(4.6, 8.2, Math.abs(z + 50));
    }
    mask *= smoothstep(-76.5, -70.5, z);

    const flatCircles = [
      [-5.2, -7.5, 3.8, 2.2],
      [-6.5, 4.5, 2.6, 2.0],
      [0, -34, 4.8, 2.4],
      [-16, -27, 2.4, 2.0],
      [-28, -16, 6.2, 2.8],
      [28, -16, 6.6, 2.8],
      [-42, -29, 5.4, 2.6],
      [44, -29, 5.6, 2.6],
      [36, -48, 5.8, 2.6],
      [-34, -48, 7.2, 2.8]
    ];
    for (let i = 0; i < flatCircles.length; i++) {
      const [cx, cz, rFlat, rFade] = flatCircles[i];
      const d = Math.hypot(x - cx, z - cz);
      if (d < rFlat) return 0;
      if (d < rFlat + rFade) mask *= smoothstep(rFlat, rFlat + rFade, d);
    }

    if (mask <= 0.001) return 0;

    // 6 Sculpted Japanese Tsukiyama Courtyard Hills + Flat Scenic Summits
    const hills = [
      { x: -16, z: 10.5, r: 9.2, h: 2.2, p: 2.6 },
      { x: 16, z: 10.5, r: 9.2, h: 2.2, p: 2.6 },
      { x: -12.5, z: -36.5, r: 6.4, h: 1.7, p: 1.6 },
      { x: 12.5, z: -36.5, r: 6.4, h: 1.7, p: 1.6 },
      { x: -14, z: -64, r: 8.6, h: 2.35, p: 2.6 },
      { x: 14, z: -64, r: 8.6, h: 2.35, p: 2.6 }
    ];

    let hillY = 0;
    for (let i = 0; i < hills.length; i++) {
      const hill = hills[i];
      const d = Math.hypot(x - hill.x, z - hill.z);
      if (d < hill.r) {
        let u = 0;
        if (d <= hill.p) {
          u = 1;
        } else {
          const norm = (d - hill.p) / (hill.r - hill.p);
          u = 0.5 * (1 + Math.cos(norm * Math.PI));
        }
        const hVal = hill.h * u;
        if (hVal > hillY) hillY = hVal;
      }
    }

    // Surrounding valley rim hills outside playable perimeter (visual skyline cradle)
    if (z > -70 && (Math.abs(x) > 52 || z > 25)) {
      const rimX = Math.max(0, Math.abs(x) - 52) / 14;
      const rimZ = Math.max(0, z - 25) / 14;
      const rim = Math.min(1, Math.max(rimX, rimZ));
      hillY = Math.max(hillY, rim * 4.2);
    }

    return hillY * mask;
  }

  getWalkableHeightAt(x, z, footY = 0) {
    let bestY = this.getTerrainElevation(x, z);
    const maxStep = footY + 0.56;

    const consider = (h) => {
      if (h > bestY && h <= maxStep) bestY = h;
    };

    // 1. Walkable Tsukiyama Moss Mounds (natural springy elevation domes)
    for (let i = 0; i < this.walkableMounds.length; i++) {
      const m = this.walkableMounds[i];
      const nx = (x - m.x) / m.rx;
      const nz = (z - m.z) / m.rz;
      const d2 = nx * nx + nz * nz;
      if (d2 < 1.0) {
        const domeY = m.baseY + m.h * Math.sqrt(1.0 - d2);
        consider(domeY);
      }
    }

    // 2. Elevated Hilltop Scenic Overlook Terraces
    for (let i = 0; i < this.elevatedTerraces.length; i++) {
      const t = this.elevatedTerraces[i];
      if (Math.hypot(x - t.x, z - t.z) <= t.r) consider(t.y);
    }

    // 3. Individual Tobi-ishi Stepping Stones
    for (let i = 0; i < this.steppingStonePads.length; i++) {
      const s = this.steppingStonePads[i];
      if (Math.hypot(x - s.x, z - s.z) <= s.r + 0.12) consider(s.y);
    }

    // 4. Grand Promenade, Entrance Threshold & East/West Boardwalks
    if (Math.abs(x) <= 2.02 && z >= -77.3 && z <= 18.5) consider(0.14);
    if (Math.abs(x) <= 2.85 && Math.abs(z - 0.1) <= 0.72) consider(0.09);
    if (Math.abs(z + 16) <= 1.38 && Math.abs(x) >= 1.8 && Math.abs(x) <= 26.2) consider(0.14);

    // 5. Tsukubai Stone Terrace
    if (Math.hypot(x + 5.2, z + 7.5) <= 2.55) consider(0.09);

    // 6. Azumaya Tea Gazebo & N/S Granite Steps (0, -34)
    if (Math.hypot(x, z + 34) <= 3.72) consider(0.30);
    if (Math.abs(x) <= 0.95 && (Math.abs(z + 30.4) <= 0.42 || Math.abs(z + 37.6) <= 0.42)) consider(0.14);

    // 7. Atelier Sukiya Pavilion (-28, -16)
    if (x >= -28.4 && x <= -26.0 && z >= -13.0 && z <= -12.15) consider(0.12);
    if (x >= -32.25 && x <= -23.75 && z >= -19.25 && z <= -12.75) consider(0.14);
    if (x >= -31.55 && x <= -24.45 && z >= -18.65 && z <= -13.35) consider(0.265);

    // 8. Clothesline Blueprint Gallery (28, -16)
    if (x >= 25.55 && x <= 28.05 && z >= -14.0 && z <= -13.28) consider(0.10);
    if (x >= 22.65 && x <= 33.35 && z >= -18.55 && z <= -13.85) consider(0.22);

    // 9. Spotify Sound Pavilion (-42, -29)
    if (x >= -43.25 && x <= -40.75 && z >= -26.15 && z <= -25.35) consider(0.10);
    if (x >= -45.65 && x <= -38.35 && z >= -32.15 && z <= -25.85) consider(0.14);
    if (x >= -45.32 && x <= -38.68 && z >= -31.82 && z <= -26.18) consider(0.258);

    // 10. Gaming Cyber-Dojo (44, -29)
    if (x >= 42.65 && x <= 45.35 && z >= -26.15 && z <= -25.35) consider(0.10);
    if (x >= 40.3 && x <= 47.7 && z >= -32.2 && z <= -25.8) consider(0.12);
    if (x >= 40.58 && x <= 47.42 && z >= -31.92 && z <= -26.08) consider(0.24);

    // 11. Retro CRT Lab (36, -48)
    if (x >= 33.35 && x <= 35.85 && z >= -45.35 && z <= -44.55) consider(0.10);
    if (x >= 31.85 && x <= 40.15 && z >= -50.95 && z <= -45.25) consider(0.18);

    // 12. Zen Chronicle Garden (-34, -48)
    if (x >= -39.45 && x <= -28.35 && z >= -56.35 && z <= -47.02) consider(0.08);

    // 13. Taiko Moon Bridge Exact Quadratic Bezier Deck
    if (Math.abs(x) <= 2.05 && z >= -54.85 && z <= -45.15) {
      const u = Math.max(0, Math.min(1, (-45.2 - z) / 9.6));
      const bridgeY = 0.12 + 2 * u * (1 - u) * (1.65 - 0.12) + 0.12;
      consider(bridgeY);
    }

    // 14. Ocean Harbor Pier & Expanded Waterfront Dispatch Terrace (0, -78..-92.6)
    const onNarrowPier = Math.abs(x) <= 2.05 && z <= -76.2 && z >= -92.6;
    const onWideTerrace = Math.abs(x) <= 3.85 && z <= -85.1 && z >= -92.6;
    if (onNarrowPier || onWideTerrace) {
      if (z > -77.9) {
        const rampT = Math.max(0, Math.min(1, (-76.2 - z) / 1.7));
        consider(0.14 + rampT * (0.645 - 0.14));
      } else {
        consider(0.645);
      }
    }

    return bestY;
  }

  resolvePlayerCollisions(pos, footY = 0) {
    const r = this.playerRadius;

    for (let iter = 0; iter < 3; iter++) {
      // A. Dynamic Entrance Shoji Doors (solid until opened)
      if (!this.doorsOpen && pos.x > -2.35 - r && pos.x < 2.35 + r && pos.z > -0.25 - r && pos.z < 0.25 + r) {
        const dzNeg = Math.abs(pos.z - (-0.25 - r));
        const dzPos = Math.abs(pos.z - (0.25 + r));
        pos.z = dzPos < dzNeg ? (0.25 + r) : (-0.25 - r);
      }

      // B. Koi Pond River Water & Bridge Side Railings
      if (pos.z > -56.5 && pos.z < -43.5) {
        if (Math.abs(pos.x) <= 2.15 && pos.z >= -54.9 && pos.z <= -45.1) {
          // Keep player inside bridge deck vermilion handrails
          const maxBridgeX = 1.82 - r;
          if (pos.x < -maxBridgeX) pos.x = -maxBridgeX;
          if (pos.x > maxBridgeX) pos.x = maxBridgeX;
        } else if (Math.abs(pos.x) > 1.85 && Math.abs(pos.x) < 24.6) {
          // River banks stop walking onto river water outside the bridge
          if (pos.z > -50.0) pos.z = -43.5;
          else pos.z = -56.5;
        }
      }

      // C. Deep Ocean Shoreline, Pier Corridor & Waterfront Terrace Bounds
      if (pos.z < -77.25) {
        if (pos.z <= -85.35) {
          if (pos.x < -3.42) pos.x = -3.42;
          if (pos.x > 3.42) pos.x = 3.42;
          if (pos.z < -92.1) pos.z = -92.1;
        } else if (Math.abs(pos.x) <= 1.62) {
          if (pos.z < -78.2) {
            if (pos.x < -1.35) pos.x = -1.35;
            if (pos.x > 1.35) pos.x = 1.35;
          }
        } else if (pos.z < -81.2) {
          if (pos.x < -3.42) pos.x = -3.42;
          if (pos.x > 3.42) pos.x = 3.42;
          pos.z = -85.35;
        } else {
          pos.z = -77.25;
        }
      }

      // D. Registered Static World Object Colliders
      for (let i = 0; i < this.staticColliders.length; i++) {
        const c = this.staticColliders[i];
        if (c.maxY <= footY + 0.44 || c.minY >= footY + 1.82) continue;

        if (c.type === 'circle') {
          const dx = pos.x - c.x;
          const dz = pos.z - c.z;
          const minD = c.radius + r;
          const distSq = dx * dx + dz * dz;
          if (distSq < minD * minD) {
            const dist = Math.sqrt(distSq) || 0.0001;
            const push = (minD - dist) / dist;
            pos.x += dx * push;
            pos.z += dz * push;
          }
        } else {
          const nearX = Math.max(c.x - c.hx, Math.min(pos.x, c.x + c.hx));
          const nearZ = Math.max(c.z - c.hz, Math.min(pos.z, c.z + c.hz));
          const dx = pos.x - nearX;
          const dz = pos.z - nearZ;
          const distSq = dx * dx + dz * dz;
          if (distSq < r * r) {
            if (distSq > 0.00001) {
              const dist = Math.sqrt(distSq);
              const push = (r - dist) / dist;
              pos.x += dx * push;
              pos.z += dz * push;
            } else {
              // Deep inside AABB: push along shallowest edge
              const penLeft = Math.abs(pos.x - (c.x - c.hx));
              const penRight = Math.abs((c.x + c.hx) - pos.x);
              const penBack = Math.abs(pos.z - (c.z - c.hz));
              const penFront = Math.abs((c.z + c.hz) - pos.z);
              const minP = Math.min(penLeft, penRight, penBack, penFront);
              if (minP === penLeft) pos.x = c.x - c.hx - r;
              else if (minP === penRight) pos.x = c.x + c.hx + r;
              else if (minP === penBack) pos.z = c.z - c.hz - r;
              else pos.z = c.z + c.hz + r;
            }
          }
        }
      }
    }
  }

  /* ============================================
     PROCEDURAL PROCEDURES: ARCHITECTURE & GROUNDS
     ============================================ */
  buildGroundAndEngawa() {
    const dummy = new THREE.Object3D();

    // 1. Sculpted Elevated Terrain Mesh with Biome Vertex Shading & Inked Ground Texture
    const groundGeo = new THREE.PlaneGeometry(260, 260, 104, 104);
    groundGeo.rotateX(-Math.PI / 2);
    const gPos = groundGeo.attributes.position;
    const gColors = new Float32Array(gPos.count * 3);
    const sandCol = new THREE.Color(0xf7efe0);
    const grassCol = new THREE.Color(0xa6d174);
    const hillCol = new THREE.Color(0x88b856);
    const shoreCol = new THREE.Color(0xdfd2ba);
    const tmpCol = new THREE.Color();
    const smoothstep = (e0, e1, v) => {
      const t = Math.max(0, Math.min(1, (v - e0) / (e1 - e0)));
      return t * t * (3 - 2 * t);
    };

    for (let i = 0; i < gPos.count; i++) {
      const wx = gPos.getX(i);
      const wz = gPos.getZ(i) - 30;
      const elev = this.getTerrainElevation(wx, wz);
      gPos.setY(i, elev);

      // Keep walkways, plazas, and architectural footprints sandy gravel; transition outer lawns & hills to green
      let pathClear = smoothstep(4.2, 8.2, Math.abs(wx));
      if (wz > -21 && wz < -11 && Math.abs(wx) < 31) {
        pathClear *= smoothstep(2.0, 4.8, Math.abs(wz + 16));
      }
      if (wz > -56 && wz < -42 && Math.abs(wx) < 28) {
        pathClear *= smoothstep(4.5, 8.5, Math.abs(wz + 49));
      }
      const shoreFade = smoothstep(-74, -64, wz);
      const meadowFactor = Math.max(smoothstep(0.06, 0.55, elev), pathClear * 0.85) * shoreFade;

      tmpCol.copy(sandCol).lerp(grassCol, meadowFactor);
      if (elev > 0.35) {
        tmpCol.lerp(hillCol, smoothstep(0.35, 2.2, elev) * 0.8);
      }
      if (wz < -68) {
        tmpCol.lerp(shoreCol, smoothstep(-68, -78, wz));
      }
      gColors[i * 3] = tmpCol.r;
      gColors[i * 3 + 1] = tmpCol.g;
      gColors[i * 3 + 2] = tmpCol.b;
    }
    groundGeo.setAttribute('color', new THREE.BufferAttribute(gColors, 3));
    groundGeo.computeVertexNormals();

    const groundMat = this.createToonMat({
      color: 0xffffff,
      vertexColors: true,
      map: this.getCartoonWashiGroundTexture(48, 48)
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.position.set(0, -0.01, -30);
    ground.receiveShadow = true;
    this.scene.add(ground);

    // 2. Sumi-e Courtyard Concentric Rings (subtle courtyard plaza accents)
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x3b2e22,
      transparent: true,
      opacity: 0.11,
      side: THREE.DoubleSide
    });
    for (let r = 12; r <= 88; r += 14) {
      const ringGeo = new THREE.RingGeometry(r, r + 0.18, 48);
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(0, 0.01, -30);
      this.scene.add(ring);
    }

    // 3. Sukiya Engawa Grand Promenade (Walkway from z=18 to z=-78) with Cartoon Cedar Wood
    const cedarWoodTex = this.getCartoonWoodTexture('cedar');
    const cedarMat = this.createToonMat({ color: 0xffffff, map: cedarWoodTex });
    const walkwayGeo = new THREE.BoxGeometry(3.8, 0.12, 96);
    const walkway = new THREE.Mesh(walkwayGeo, cedarMat);
    walkway.position.set(0, 0.06, -30);
    walkway.receiveShadow = true;
    this.scene.add(walkway);

    // Instanced wooden deck planks along the grand promenade (161 planks -> 1 draw call)
    const plankZs = [];
    for (let z = 18; z >= -78; z -= 0.6) plankZs.push(z);
    const plankGeo = new THREE.BoxGeometry(3.75, 0.02, 0.55);
    const plankInst = new THREE.InstancedMesh(plankGeo, cedarMat, plankZs.length);
    plankInst.receiveShadow = true;
    plankInst.frustumCulled = false;
    plankZs.forEach((z, idx) => {
      dummy.position.set(0, 0.13, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      plankInst.setMatrixAt(idx, dummy.matrix);
    });
    plankInst.instanceMatrix.needsUpdate = true;
    this.scene.add(plankInst);

    // 4. TOBI-ISHI (飛び石) NATURAL STEPPING STONE PATHWAYS (Instanced + Ink Outlined)
    const stoneMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('mossy') });
    const mossRimMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonFoliageTexture('moss') });
    const steppingStones = [];
    const pushPath = (pts, baseR, modR, spanR, rotStep) => {
      pts.forEach(([x, z], i) => {
        steppingStones.push({ x, z, radius: baseR + (i % modR) * spanR, rotation: i * rotStep });
      });
    };

    pushPath([
      [-2.4, 4.0], [-4.8, 2.0], [-7.5, 0.0], [-10.8, -2.2], [-14.5, -4.8],
      [-18.2, -7.5], [-21.8, -10.5], [-25.2, -13.5], [-27.5, -15.5]
    ], 0.45, 3, 0.04, 0.5);
    pushPath([
      [2.4, 4.0], [4.8, 2.0], [7.5, 0.0], [10.8, -2.2], [14.5, -4.8],
      [18.2, -7.5], [21.8, -10.5], [25.2, -13.5], [27.5, -15.5]
    ], 0.46, 2, 0.04, 0.7);
    pushPath([
      [28.5, -18.5], [29.8, -22.0], [31.2, -26.0], [32.6, -30.5],
      [33.8, -35.0], [34.8, -39.5], [35.5, -44.0]
    ], 0.48, 1, 0, 0.6);
    pushPath([
      [-28.5, -18.5], [-29.8, -22.0], [-31.0, -26.0], [-32.0, -30.5],
      [-32.8, -35.0], [-33.4, -39.5], [-33.8, -44.0]
    ], 0.48, 1, 0, 0.4);
    pushPath([
      [-31.0, -52.0], [-26.5, -57.0], [-21.5, -62.0], [-16.0, -66.5],
      [-10.5, -70.5], [-5.5, -74.0], [-2.4, -76.5]
    ], 0.48, 1, 0, 0.5);
    pushPath([
      [33.0, -52.0], [28.5, -57.0], [23.5, -62.0], [18.0, -66.5],
      [12.5, -70.5], [6.5, -74.0], [2.4, -76.5]
    ], 0.48, 1, 0, 0.7);
    pushPath([
      [-2.8, -24.0], [-6.5, -24.8], [-11.0, -25.5], [-16.0, -26.2],
      [-21.0, -26.8], [-26.0, -27.4], [-31.0, -27.9], [-36.0, -28.3], [-40.0, -28.7]
    ], 0.48, 2, 0.04, 0.55);
    pushPath([
      [2.8, -24.0], [6.5, -24.8], [11.0, -25.5], [16.0, -26.2],
      [21.0, -26.8], [26.0, -27.4], [31.0, -27.9], [36.0, -28.3], [41.0, -28.7]
    ], 0.48, 2, 0.04, 0.65);

    const slabGeo = new THREE.CylinderGeometry(1, 1.15, 0.1, 8);
    const mossRimGeo = new THREE.TorusGeometry(0.95, 0.08, 5, 8, Math.PI);
    const slabInst = new THREE.InstancedMesh(slabGeo, stoneMat, steppingStones.length);
    const mossInst = new THREE.InstancedMesh(mossRimGeo, mossRimMat, steppingStones.length);
    slabInst.receiveShadow = true;
    slabInst.frustumCulled = false;
    mossInst.frustumCulled = false;

    steppingStones.forEach((st, idx) => {
      const groundY = this.getTerrainElevation(st.x, st.z);
      dummy.position.set(st.x, groundY + 0.05, st.z);
      dummy.rotation.set(0, st.rotation, 0);
      dummy.scale.set(st.radius, 1, st.radius);
      dummy.updateMatrix();
      slabInst.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(st.x, groundY + 0.06, st.z);
      dummy.rotation.set(Math.PI / 2, 0, st.rotation + 0.4);
      dummy.scale.set(st.radius, st.radius, 0.5);
      dummy.updateMatrix();
      mossInst.setMatrixAt(idx, dummy.matrix);

      this.steppingStonePads.push({ x: st.x, z: st.z, r: st.radius, y: groundY + 0.1 });
    });
    slabInst.instanceMatrix.needsUpdate = true;
    mossInst.instanceMatrix.needsUpdate = true;
    this.scene.add(slabInst, mossInst);
    this.addInstancedOutline(slabInst, this.scene, 0.025);

    // 5. ORGANIC MOSS MOUNDS (Tsukiyama 築山) - Walkable Elevated Domes + Cartoon Moss
    const mossTex = this.getCartoonFoliageTexture('moss');
    const mossMaterials = [0x92b870, 0xa8cf82, 0xbfe396].map(
      color => this.createToonMat({ color, map: mossTex })
    );
    const sharedMoundGeo = new THREE.SphereGeometry(1, 10, 8);
    const moundLocations = [
      [-38.0, -52.0, 3.2, 0.9], [-42.5, -45.0, 2.8, 0.8], // Zen Pagoda Flank
      [-12.5, 8.0, 3.4, 0.9], [-8.0, 12.0, 2.6, 0.7],     // Entrance Sakura Base
      [32.5, -14.0, 3.0, 0.8], [24.5, -18.0, 2.5, 0.6],    // Gallery Poles
      [-32.5, -14.0, 2.9, 0.8],                            // Atelier Border
      [42.0, -46.0, 3.1, 0.9],                             // CRT Lab Flank
      [-46.0, -32.0, 3.2, 0.9], [-44.0, -24.0, 2.7, 0.8], // Spotify Sound Pavilion Border
      [48.0, -32.0, 3.2, 0.9], [46.0, -24.0, 2.7, 0.8],   // Gaming Dojo Flank
      [-6.0, -42.0, 2.8, 0.7], [6.0, -42.0, 2.8, 0.7],     // Azumaya surroundings
      [-6.0, -62.0, 2.6, 0.6], [6.0, -62.0, 2.6, 0.6]      // Dock approach
    ];

    moundLocations.forEach(([x, z, radius, height], idx) => {
      const baseY = this.getTerrainElevation(x, z);
      const rx = radius * 1.4;
      const rz = radius * 1.2;
      const mound = new THREE.Mesh(sharedMoundGeo, mossMaterials[idx % mossMaterials.length]);
      mound.scale.set(rx, height, rz);
      mound.position.set(x, baseY, z);
      mound.receiveShadow = true;
      this.scene.add(mound);
      this.walkableMounds.push({ x, z, rx, rz, h: height, baseY });
    });
  }

  /* ============================================
     SCENIC ELEVATED HILLTOP OVERLOOK TERRACES (高台展望台)
     ============================================ */
  buildElevatedOverlooks() {
    const stoneMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('mossy') });
    const cedarMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('cedar') });
    const darkWoodMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('dark') });
    const brassMat = this.createToonMat({ color: 0xd4af37 });

    const overlookConfigs = [
      { x: -16, z: 10.5, rotY: 0.75, label: 'NW Torii Vista' },
      { x: 16, z: 10.5, rotY: -0.75, label: 'NE Torii Vista' },
      { x: -14, z: -64, rotY: 0.45, label: 'SW Harbor Cliff' },
      { x: 14, z: -64, rotY: -0.45, label: 'SE Harbor Cliff' }
    ];

    overlookConfigs.forEach((ov) => {
      const yBase = this.getTerrainElevation(ov.x, ov.z);
      const group = new THREE.Group();
      group.position.set(ov.x, yBase, ov.z);

      // Walkable carved stone summit pad
      const terrace = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.85, 0.24, 12), stoneMat);
      terrace.position.y = 0.08;
      terrace.receiveShadow = true;
      this.addCartoonOutline(terrace, 0.025);
      group.add(terrace);
      this.elevatedTerraces.push({ x: ov.x, z: ov.z, r: 2.65, y: yBase + 0.20 });

      // Stone viewing bench on back rim facing outward toward center vista
      const sinR = Math.sin(ov.rotY);
      const cosR = Math.cos(ov.rotY);
      const bx = -sinR * 1.45;
      const bz = -cosR * 1.45;
      const benchGroup = new THREE.Group();
      benchGroup.position.set(bx, 0.2, bz);
      benchGroup.rotation.y = ov.rotY;
      const bTop = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.1, 0.55), cedarMat);
      bTop.position.y = 0.42;
      this.addCartoonOutline(bTop, 0.018);
      benchGroup.add(bTop);
      [-0.65, 0.65].forEach(lx => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.38, 0.44), darkWoodMat);
        leg.position.set(lx, 0.19, 0);
        benchGroup.add(leg);
      });
      group.add(benchGroup);
      this.addCircleCollider(ov.x + bx, ov.z + bz, 0.72, yBase, yBase + 1.2);

      // Summit Stone Beacon Lantern (zero extra PointLight)
      const lx = cosR * 1.85;
      const lz = -sinR * 1.85;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 1.05, 6), stoneMat);
      post.position.set(lx, 0.72, lz);
      this.addCartoonOutline(post, 0.02);
      group.add(post);

      const box = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.32), new THREE.MeshBasicMaterial({ color: 0xffd275 }));
      box.position.set(lx, 1.4, lz);
      this.addCartoonOutline(box, 0.016);
      group.add(box);

      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.24, 6), brassMat);
      cap.position.set(lx, 1.68, lz);
      this.addCartoonOutline(cap, 0.018);
      group.add(cap);

      const halo = this.createGlowHalo(0xffaa33, 1.0, 0.4);
      halo.position.set(lx, 1.4, lz);
      group.add(halo);
      this.addCircleCollider(ov.x + lx, ov.z + lz, 0.34, yBase, yBase + 2.2);

      this.scene.add(group);
    });
  }

  /* ============================================
     GRAND WEEPING SAKURA TREE (Entrance)
     ============================================ */
  buildGrandSakuraTree() {
    const treeGroup = new THREE.Group();
    treeGroup.position.set(-6.5, 0, 4.5);

    const barkMat = this.createToonMat({ color: 0x6b503c, map: this.getCartoonWoodTexture('dark') });
    const sakuraTex = this.getCartoonFoliageTexture('sakura');
    const petalMat1 = this.createToonMat({ color: 0xffffff, map: sakuraTex });
    const petalMat2 = this.createToonMat({ color: 0xffeef2, map: sakuraTex });
    const petalMat3 = this.createToonMat({ color: 0xf7cdd6, map: sakuraTex });

    // Gnarled Trunk with Buttress Roots
    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.2, 1.6, -0.1),
      new THREE.Vector3(-0.3, 3.2, 0.2),
      new THREE.Vector3(0.1, 4.6, 0)
    ]);
    const trunkGeo = new THREE.TubeGeometry(trunkCurve, 20, 0.45, 10, false);
    const trunk = new THREE.Mesh(trunkGeo, barkMat);
    trunk.castShadow = true;
    this.addCartoonOutline(trunk, 0.032);
    treeGroup.add(trunk);

    // Root buttresses
    for (let i = 0; i < 5; i++) {
      const ang = (i * Math.PI * 2) / 5 + 0.2;
      const root = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.24, 1.6, 6), barkMat);
      root.position.set(Math.cos(ang) * 0.6, 0.35, Math.sin(ang) * 0.6);
      root.rotation.z = Math.PI / 4;
      treeGroup.add(root);
    }

    // Arching Branches extending toward Torii
    const branchCurve1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.1, 4.2, 0),
      new THREE.Vector3(1.6, 4.9, -0.4),
      new THREE.Vector3(3.2, 4.6, -0.8)
    ]);
    const branch1 = new THREE.Mesh(new THREE.TubeGeometry(branchCurve1, 12, 0.16, 6, false), barkMat);
    this.addCartoonOutline(branch1, 0.024);
    treeGroup.add(branch1);

    const branchCurve2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.1, 4.0, 0.1),
      new THREE.Vector3(-1.8, 4.5, 0.8),
      new THREE.Vector3(-2.8, 3.8, 1.2)
    ]);
    const branch2 = new THREE.Mesh(new THREE.TubeGeometry(branchCurve2, 12, 0.15, 6, false), barkMat);
    this.addCartoonOutline(branch2, 0.024);
    treeGroup.add(branch2);

    // Billowing Cherry Blossom Foliage Clouds
    const foliageClouds = [
      { x: 0, y: 5.2, z: 0, rx: 2.0, ry: 1.2, rz: 2.0, mat: petalMat1 },
      { x: -1.4, y: 4.6, z: 0.9, rx: 1.6, ry: 1.0, rz: 1.5, mat: petalMat2 },
      { x: 1.8, y: 4.8, z: -0.7, rx: 1.8, ry: 1.1, rz: 1.7, mat: petalMat1 },
      { x: 3.2, y: 4.5, z: -0.9, rx: 1.4, ry: 0.9, rz: 1.3, mat: petalMat3 },
      { x: 0.5, y: 6.2, z: 0.3, rx: 1.5, ry: 0.9, rz: 1.4, mat: petalMat2 }
    ];

    const cloudGeo = new THREE.SphereGeometry(1, 12, 10);
    foliageClouds.forEach(fc => {
      const cloud = new THREE.Mesh(cloudGeo, fc.mat);
      cloud.position.set(fc.x, fc.y, fc.z);
      cloud.scale.set(fc.rx, fc.ry, fc.rz);
      cloud.castShadow = true;
      this.addCartoonOutline(cloud, 0.025);
      treeGroup.add(cloud);
    });

    // Fallen Sakura Petals Carpet (Hanaikada 花筏) - Instanced
    const fallenPetalCount = 45;
    const petalGeo = new THREE.CircleGeometry(0.08, 5);
    const petalInst = new THREE.InstancedMesh(petalGeo, this.createToonMat({ color: 0xf4a8b8 }), fallenPetalCount);
    const petalDummy = new THREE.Object3D();
    for (let i = 0; i < fallenPetalCount; i++) {
      const pr = 0.4 + Math.random() * 2.8;
      const pa = Math.random() * Math.PI * 2;
      const ps = 0.75 + Math.random() * 0.65;
      petalDummy.position.set(Math.cos(pa) * pr, 0.02, Math.sin(pa) * pr);
      petalDummy.rotation.set(-Math.PI / 2, 0, Math.random() * Math.PI);
      petalDummy.scale.set(ps, ps, 1);
      petalDummy.updateMatrix();
      petalInst.setMatrixAt(i, petalDummy.matrix);
    }
    petalInst.instanceMatrix.needsUpdate = true;
    treeGroup.add(petalInst);

    this.addCircleCollider(-6.5, 4.5, 0.72, 0, 5.0);
    this.scene.add(treeGroup);
  }

  /* ============================================
     BAMBOO GROVES (Chikurin 竹林)
     ============================================ */
  buildBambooGroves() {
    const bambooGroup = new THREE.Group();
    const bambooGreenMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonBambooTexture() });
    const jointMat = this.createToonMat({ color: 0x2a4d1f });
    const leafMat = this.createToonMat({
      color: 0xbde08b,
      map: this.getCartoonFoliageTexture('moss'),
      side: THREE.DoubleSide
    });

    // Shared geometries across all 23 bamboo culms
    const sharedStemGeo = new THREE.CylinderGeometry(0.065, 0.08, 1, 8);
    const sharedRingGeo = new THREE.TorusGeometry(0.08, 0.015, 5, 10);
    const sharedLeafGeo = new THREE.ConeGeometry(0.65, 1.4, 4);

    const culmPositions = [
      [-17, -14], [-18, -17], [-16.5, -20], [-19, -23], [-17.5, -26], [-19.5, -29], [-16, -32],
      [-15, -12], [-14, -15],
      [-10, -32], [-6, -33], [-2, -34], [4, -34], [8, -33], [12, -32],
      [19, -14], [21, -17], [18.5, -21], [21.5, -25], [19, -29], [22, -32],
      [17, -12], [20, -15]
    ];

    culmPositions.forEach(([x, z], idx) => {
      const height = 7.5 + Math.random() * 3.5;
      const cx = x + (Math.random() - 0.5) * 0.8;
      const cz = z + (Math.random() - 0.5) * 0.8;
      const cy = this.getTerrainElevation(cx, cz);
      const culm = new THREE.Group();
      culm.position.set(cx, cy, cz);
      this.addCircleCollider(cx, cz, 0.2, cy, cy + 5.0);

      const stem = new THREE.Mesh(sharedStemGeo, bambooGreenMat);
      stem.scale.y = height;
      stem.position.y = height / 2;
      stem.castShadow = true;
      culm.add(stem);

      // Segmented Node Rings
      for (let y = 1.2; y < height; y += 1.5) {
        const ring = new THREE.Mesh(sharedRingGeo, jointMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = y;
        culm.add(ring);
      }

      // Branching Top Leaves
      const leafCluster = new THREE.Mesh(sharedLeafGeo, leafMat);
      leafCluster.position.set(0, height + 0.5, 0);
      leafCluster.rotation.y = Math.random() * Math.PI;
      culm.add(leafCluster);

      bambooGroup.add(culm);
      this.bambooCulms.push({ group: culm, baseAngle: 0, phase: idx * 0.45 });
    });

    this.scene.add(bambooGroup);
  }

  /* ============================================
     TSUKUBAI STONE WATER BASIN (蹲踞)
     ============================================ */
  buildTsukubaiWaterBasin() {
    const basinGroup = new THREE.Group();
    basinGroup.position.set(-6.2, 0, -7.5);

    const stoneMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('mossy') });
    const bambooMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonBambooTexture() });
    const waterMat = new THREE.MeshStandardMaterial({ color: 0x283618, roughness: 0.15, metalness: 0.8 });

    // Cohesive stone terrace pad linking Tsukubai & merged Entrance Tea Alcove
    const terracePad = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.55, 0.1, 10), stoneMat);
    terracePad.position.set(1.0, 0.04, 0);
    terracePad.receiveShadow = true;
    this.addCartoonOutline(terracePad, 0.024);
    basinGroup.add(terracePad);

    // Hollowed Stone Basin
    const basinOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 0.5, 12), stoneMat);
    basinOuter.position.y = 0.25;
    basinOuter.receiveShadow = true;
    this.addCartoonOutline(basinOuter, 0.025);
    basinGroup.add(basinOuter);

    // Reflective Water Pool Inside
    const waterSurface = new THREE.Mesh(new THREE.CircleGeometry(0.42, 16), waterMat);
    waterSurface.rotation.x = -Math.PI / 2;
    waterSurface.position.y = 0.46;
    basinGroup.add(waterSurface);

    // Bamboo Ladle (Hishaku) balanced across rim
    const ladle = new THREE.Group();
    ladle.position.set(0, 0.52, 0);
    ladle.rotation.y = 0.4;

    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.9, 8), bambooMat);
    handle.rotation.z = Math.PI / 2;
    ladle.add(handle);

    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.08, 12), bambooMat);
    cup.position.x = 0.42;
    cup.position.y = 0.04;
    ladle.add(cup);

    basinGroup.add(ladle);
    this.addCircleCollider(-6.2, -7.5, 0.65, 0, 1.5);
    this.scene.add(basinGroup);
  }

  /* ============================================
     CONNECTING FEATURE 1: MOUNTAIN STREAM & BAMBOO AQUEDUCT (小川 & 筧)
     ============================================ */
  buildMountainStreamAndAqueduct() {
    const streamGroup = new THREE.Group();

    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x3d7ecc,
      roughness: 0.1,
      metalness: 0.85,
      transparent: true,
      opacity: 0.72
    });
    const riverbedMat = this.createToonMat({ color: 0x5c5349, map: this.getCartoonStoneTexture('stone') });
    const pebbleMat = this.createToonMat({ color: 0x998e80, map: this.getCartoonStoneTexture('mossy') });
    const bambooGreenMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonBambooTexture() });
    const cedarMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('cedar') });

    // 1. Natural Winding Stream Path Curves (Tsukubai -> Courtyard -> Koi Pond)
    const streamPoints = [
      new THREE.Vector3(-6.2, 0.02, -7.5),
      new THREE.Vector3(-4.8, 0.02, -11.0),
      new THREE.Vector3(-3.2, 0.02, -15.5),
      new THREE.Vector3(-2.0, 0.02, -20.0),
      new THREE.Vector3(-3.5, 0.02, -25.0),
      new THREE.Vector3(-5.5, 0.02, -29.5)
    ];
    const streamCurve = new THREE.CatmullRomCurve3(streamPoints);

    // Build ground-hugging curved stream ribbon aligned directly along streamCurve
    const createStreamRibbon = (halfWidth, yOffset, segments = 44) => {
      const positions = [];
      const uvs = [];
      const indices = [];
      for (let i = 0; i <= segments; i++) {
        const u = i / segments;
        const pt = streamCurve.getPoint(u);
        const tan = streamCurve.getTangent(u);
        const normX = -tan.z;
        const normZ = tan.x;
        const len = Math.hypot(normX, normZ) || 1;
        const nx = normX / len;
        const nz = normZ / len;
        // Taper start gently beneath Tsukubai stone basin and flare smoothly at Koi margin
        const taper = u < 0.08 ? 0.55 + (u / 0.08) * 0.45 : (u > 0.92 ? 1.0 - ((u - 0.92) / 0.08) * 0.25 : 1.0);
        const hw = halfWidth * taper;
        positions.push(pt.x - nx * hw, yOffset, pt.z - nz * hw);
        positions.push(pt.x + nx * hw, yOffset, pt.z + nz * hw);
        uvs.push(0, u * 6, 1, u * 6);
        if (i < segments) {
          const base = i * 2;
          indices.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return geo;
    };

    const bedMesh = new THREE.Mesh(createStreamRibbon(0.62, 0.012), riverbedMat);
    bedMesh.receiveShadow = true;
    streamGroup.add(bedMesh);

    const waterStreamMesh = new THREE.Mesh(createStreamRibbon(0.42, 0.026), waterMat);
    streamGroup.add(waterStreamMesh);

    // Instanced River Pebbles along Stream Banks (52 pebbles -> 1 draw call)
    const pebbleTransforms = [];
    for (let u = 0; u <= 1.0; u += 0.04) {
      const pt = streamCurve.getPoint(u);
      const tangent = streamCurve.getTangent(u);
      const normal = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();

      [-1, 1].forEach(side => {
        const offsetDist = 0.65 + Math.random() * 0.45;
        const px = pt.x + normal.x * side * offsetDist;
        const pz = pt.z + normal.z * side * offsetDist;
        const rad = 0.08 + Math.random() * 0.14;
        pebbleTransforms.push({ x: px, z: pz, rad });
      });
    }
    const pebbleInst = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 6, 5), pebbleMat, pebbleTransforms.length);
    pebbleInst.receiveShadow = true;
    pebbleInst.frustumCulled = false;
    const pDummy = new THREE.Object3D();
    pebbleTransforms.forEach((p, idx) => {
      pDummy.position.set(p.x, 0.03, p.z);
      pDummy.scale.set(p.rad * 1.2, p.rad * 0.5, p.rad);
      pDummy.updateMatrix();
      pebbleInst.setMatrixAt(idx, pDummy.matrix);
    });
    pebbleInst.instanceMatrix.needsUpdate = true;
    streamGroup.add(pebbleInst);

    // 2. Bamboo Aqueduct (筧 Kakehi Network)
    const kakehiRunners = [
      { start: new THREE.Vector3(-10.5, 1.6, -11.5), end: new THREE.Vector3(-6.2, 0.8, -8.0) },
      { start: new THREE.Vector3(-6.2, 0.75, -8.0), end: new THREE.Vector3(-5.0, 0.5, -10.5) }
    ];

    kakehiRunners.forEach(k => {
      const dir = new THREE.Vector3().subVectors(k.end, k.start);
      const len = dir.length();
      const mid = new THREE.Vector3().addVectors(k.start, k.end).multiplyScalar(0.5);

      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, len, 8), bambooGreenMat);
      pipe.position.copy(mid);
      pipe.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
      streamGroup.add(pipe);

      // Bamboo A-frame tripod support
      const aFrameY = (k.start.y + k.end.y) * 0.5;
      [-0.18, 0.18].forEach(side => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, aFrameY * 1.15, 6), bambooGreenMat);
        leg.position.set(mid.x + side, aFrameY * 0.5, mid.z);
        leg.rotation.z = side * 0.35;
        streamGroup.add(leg);
      });
    });

    // 3. Miniature Arched Wooden Stream Footbridge (橋 Hashi) at [-2.6, 0, -17.5]
    const miniBridgeGroup = new THREE.Group();
    miniBridgeGroup.position.set(-2.6, 0, -17.5);
    miniBridgeGroup.rotation.y = -0.4;

    const bArchCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-1.4, 0.08, 0),
      new THREE.Vector3(0, 0.42, 0),
      new THREE.Vector3(1.4, 0.08, 0)
    );
    const bArch = new THREE.Mesh(new THREE.TubeGeometry(bArchCurve, 16, 0.06, 6, false), cedarMat);
    miniBridgeGroup.add(bArch);

    for (let i = 0; i <= 10; i++) {
      const u = i / 10;
      const pt = bArchCurve.getPoint(u);
      const plank = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 1.2), cedarMat);
      plank.position.set(pt.x, pt.y + 0.04, 0);
      plank.castShadow = true;
      plank.receiveShadow = true;
      miniBridgeGroup.add(plank);
    }

    [-0.58, 0.58].forEach(oz => {
      const mRailCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(-1.4, 0.48, oz),
        new THREE.Vector3(0, 0.82, oz),
        new THREE.Vector3(1.4, 0.48, oz)
      );
      const mRail = new THREE.Mesh(new THREE.TubeGeometry(mRailCurve, 12, 0.025, 6, false), cedarMat);
      miniBridgeGroup.add(mRail);
    });

    streamGroup.add(miniBridgeGroup);
    this.scene.add(streamGroup);
  }

  /* ============================================
     CONNECTING FEATURE 2: PERIMETER BOARDWALKS & HANGING LANTERNS (環状回廊)
     ============================================ */
  buildConnectingBoardwalks() {
    const boardwalkGroup = new THREE.Group();
    const cedarMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('cedar') });
    const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x382f27, metalness: 0.6, roughness: 0.4 });
    const bDummy = new THREE.Object3D();
    const bwPlankGeo = new THREE.BoxGeometry(0.55, 0.02, 2.6);

    // 1. West Branch: Grand Promenade -> Atelier Pavilion (z = -16, instanced planks)
    const westXs = [];
    for (let x = -1.9; x >= -26.0; x -= 0.6) westXs.push(x);
    const westPlanks = new THREE.InstancedMesh(bwPlankGeo, cedarMat, westXs.length);
    westPlanks.receiveShadow = true;
    westPlanks.frustumCulled = false;
    westXs.forEach((x, idx) => {
      bDummy.position.set(x, 0.13, -16);
      bDummy.updateMatrix();
      westPlanks.setMatrixAt(idx, bDummy.matrix);
    });
    westPlanks.instanceMatrix.needsUpdate = true;
    boardwalkGroup.add(westPlanks);

    const westBeams = new THREE.Mesh(new THREE.BoxGeometry(24.2, 0.1, 2.5), cedarMat);
    westBeams.position.set(-14.0, 0.06, -16);
    westBeams.receiveShadow = true;
    boardwalkGroup.add(westBeams);

    // 2. East Branch: Grand Promenade -> Clothesline Gallery (z = -16, instanced planks)
    const eastXs = [];
    for (let x = 1.9; x <= 26.0; x += 0.6) eastXs.push(x);
    const eastPlanks = new THREE.InstancedMesh(bwPlankGeo, cedarMat, eastXs.length);
    eastPlanks.receiveShadow = true;
    eastPlanks.frustumCulled = false;
    eastXs.forEach((x, idx) => {
      bDummy.position.set(x, 0.13, -16);
      bDummy.updateMatrix();
      eastPlanks.setMatrixAt(idx, bDummy.matrix);
    });
    eastPlanks.instanceMatrix.needsUpdate = true;
    boardwalkGroup.add(eastPlanks);

    const eastBeams = new THREE.Mesh(new THREE.BoxGeometry(24.2, 0.1, 2.5), cedarMat);
    eastBeams.position.set(14.0, 0.06, -16);
    eastBeams.receiveShadow = true;
    boardwalkGroup.add(eastBeams);

    // 3. Hanging Bronze Temple Lanterns (Tsuridōrō 吊灯籠) along Walkways
    const lanternCoords = [
      { x: -7.5, y: 2.4, z: -17.2 },
      { x: -16.0, y: 2.4, z: -17.2 },
      { x: -24.0, y: 2.4, z: -17.2 },
      { x: 7.5, y: 2.4, z: -17.2 },
      { x: 16.0, y: 2.4, z: -17.2 },
      { x: 24.0, y: 2.4, z: -17.2 },
      { x: 0, y: 2.4, z: -25.0 },
      { x: 0, y: 2.4, z: -44.0 }
    ];

    lanternCoords.forEach((lc) => {
      const lGroup = new THREE.Group();
      lGroup.position.set(lc.x, lc.y, lc.z);

      // Support Post & Arm
      const lPost = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 2.4, 6), cedarMat);
      lPost.position.set(0, -1.0, 0);
      lGroup.add(lPost);

      const lArm = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.04, 0.04), cedarMat);
      lArm.position.set(0.18, 0, 0);
      lGroup.add(lArm);

      // Hanging Bronze Lantern Hexagon Housing
      const hHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.28, 6), bronzeMat);
      hHousing.position.set(0.35, -0.22, 0);
      lGroup.add(hHousing);

      // Hexagonal Pagoda Roof Cap
      const hRoof = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.12, 6), bronzeMat);
      hRoof.position.set(0.35, -0.06, 0);
      lGroup.add(hRoof);

      // Warm Glow Sprite Inside Lantern (replaces per-lantern PointLight)
      const lHalo = this.createGlowHalo(0xffa834, 1.15);
      lHalo.position.set(0.35, -0.22, 0);
      lGroup.add(lHalo);

      boardwalkGroup.add(lGroup);
      this.hangingBronzeLanterns.push(lGroup);
      this.addCircleCollider(lc.x, lc.z, 0.22, 0, 2.8);
    });

    this.scene.add(boardwalkGroup);
  }

  /* ============================================
     AZUMAYA REST GAZEBO / TEA PAVILION (東屋 - Central Crossroads)
     ============================================ */
  buildAzumayaTeaGazebo() {
    const gazeboGroup = new THREE.Group();
    gazeboGroup.position.set(0, 0, -34);

    const cedarMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('cedar') });
    const darkCedarMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('dark') });
    const roofSlateMat = this.createToonMat({ color: 0xffffff, map: this.getJapaneseRoofTileTexture().map });
    const stoneMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('stone') });
    const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x6e583e, metalness: 0.7, roughness: 0.4 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xb58d3d, metalness: 0.8, roughness: 0.3 });

    // 1. Hexagonal Stone & Cedar Deck
    const deckGeo = new THREE.CylinderGeometry(3.6, 3.8, 0.3, 6);
    const deck = new THREE.Mesh(deckGeo, cedarMat);
    deck.position.y = 0.15;
    deck.receiveShadow = true;
    this.addCartoonOutline(deck, 0.026);
    gazeboGroup.add(deck);

    // Stone Steps leading up to Gazebo
    [-3.2, 3.2].forEach(oz => {
      const step = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.12, 0.6), stoneMat);
      step.position.set(0, 0.06, oz > 0 ? 3.6 : -3.6);
      step.receiveShadow = true;
      gazeboGroup.add(step);
    });

    // 2. 6 Upright Weathered Cedar Posts
    const postGeo = new THREE.CylinderGeometry(0.12, 0.14, 3.2, 8);
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const px = Math.cos(angle) * 3.1;
      const pz = Math.sin(angle) * 3.1;
      const post = new THREE.Mesh(postGeo, darkCedarMat);
      post.position.set(px, 1.75, pz);
      post.castShadow = true;
      this.addCartoonOutline(post, 0.022);
      gazeboGroup.add(post);

      this.addCircleCollider(px, pz - 34, 0.26, 0.2, 4.0);

      // Low wooden perimeter railing / bench between posts (open on north/south for passage)
      if (i !== 1 && i !== 4) {
        const nextAngle = ((i + 1) / 6) * Math.PI * 2;
        const nx = Math.cos(nextAngle) * 3.1;
        const nz = Math.sin(nextAngle) * 3.1;
        const mx = (px + nx) / 2;
        const mz = (pz + nz) / 2;
        const dist = Math.sqrt((nx - px) * (nx - px) + (nz - pz) * (nz - pz));
        const rotY = Math.atan2(nx - px, nz - pz);

        const bench = new THREE.Mesh(new THREE.BoxGeometry(dist * 0.95, 0.08, 0.35), cedarMat);
        bench.position.set(mx, 0.55, mz);
        bench.rotation.y = rotY;
        bench.receiveShadow = true;
        gazeboGroup.add(bench);

        // Register solid perimeter rail/bench colliders along closed sides
        this.addCircleCollider(mx, mz - 34, 0.36, 0.25, 1.15);
        this.addCircleCollider((px + mx) / 2, (pz + mz) / 2 - 34, 0.32, 0.25, 1.15);
        this.addCircleCollider((nx + mx) / 2, (nz + mz) / 2 - 34, 0.32, 0.25, 1.15);
      }
    }

    // 3. Grand Hexagonal Hipped Pagoda Roof with Turned-Up Eaves
    const roofGeo = new THREE.ConeGeometry(4.6, 2.2, 6);
    const roof = new THREE.Mesh(roofGeo, roofSlateMat);
    roof.position.y = 4.3;
    roof.castShadow = true;
    this.addCartoonOutline(roof, 0.035);
    gazeboGroup.add(roof);

    // Eaves border trim
    const eavesGeo = new THREE.CylinderGeometry(4.7, 4.9, 0.12, 6);
    const eaves = new THREE.Mesh(eavesGeo, darkCedarMat);
    eaves.position.y = 3.25;
    this.addCartoonOutline(eaves, 0.025);
    gazeboGroup.add(eaves);

    // Jewel Finial (Hōju) on Apex
    const hoju = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12), brassMat);
    hoju.position.y = 5.55;
    gazeboGroup.add(hoju);

    // 4. Central Sunken Fire Hearth (Irori 囲炉裏)
    const irori = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.12, 1.2), stoneMat);
    irori.position.set(0, 0.35, 0);
    gazeboGroup.add(irori);

    const ash = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.04, 0.9), this.createToonMat({ color: 0x5c534b }));
    ash.position.set(0, 0.42, 0);
    gazeboGroup.add(ash);

    // Cast Iron Teakettle (Chagama 茶釜) with Jizai-kagi Hanging Hook
    const kettle = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.36, 12), bronzeMat);
    kettle.position.set(0, 0.65, 0);
    kettle.castShadow = true;
    kettle.userData = { isTeaKettle: true, label: 'Inspect Boiling Chagama Teakettle' };
    this.addCartoonOutline(kettle, 0.02);
    gazeboGroup.add(kettle);
    this.clickableObjects.push(kettle);

    // Bamboo hanging rod (Jizai-kagi)
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.6, 6), darkCedarMat);
    rod.position.set(0, 2.15, 0);
    gazeboGroup.add(rod);

    // Glowing Charcoal Ember Point Light
    const emberLight = new THREE.PointLight(0xff6622, 1.5, 6, 1.5);
    emberLight.position.set(0, 0.5, 0);
    gazeboGroup.add(emberLight);
    this.candleLights.push(emberLight);

    // Hanging Bronze Chōchin Lantern inside Gazebo
    const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.55, 8), new THREE.MeshStandardMaterial({
      color: 0xfff0dd,
      emissive: 0xffaa44,
      emissiveIntensity: 0.85
    }));
    lantern.position.set(0, 2.7, 0);
    gazeboGroup.add(lantern);

    const gazeboLight = new THREE.PointLight(0xffa834, 1.8, 10, 1.2);
    gazeboLight.position.set(0, 2.6, 0);
    gazeboGroup.add(gazeboLight);
    this.candleLights.push(gazeboLight);

    // 5. Water Basin (Tsukubai) with Bamboo Kakehi outside Gazebo
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.55, 8), stoneMat);
    basin.position.set(-2.8, 0.28, 2.4);
    basin.castShadow = true;
    this.addCartoonOutline(basin, 0.022);
    gazeboGroup.add(basin);

    const kakehi = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.85, 6), this.createToonMat({ color: 0xffffff, map: this.getCartoonBambooTexture() }));
    kakehi.rotation.z = Math.PI / 3;
    kakehi.position.set(-3.2, 0.65, 2.4);
    gazeboGroup.add(kakehi);

    this.addBoxCollider(0, -34, 0.68, 0.68, 0.25, 2.2);
    this.addCircleCollider(-2.8, -31.6, 0.5, 0, 1.2);
    this.scene.add(gazeboGroup);
  }

  /* ============================================
     CONNECTING FEATURE 3: MERGED TEA HEARTH & TSUKUBAI ALCOVE (囲炉裏・茶釜)
     Positioned beside Tsukubai so main promenade stays completely clear
     ============================================ */
  buildTeaHearthAndBrazier() {
    const hearthGroup = new THREE.Group();
    hearthGroup.position.set(-4.2, 0.13, -7.5);

    const yakisugiMat = this.createToonMat({ color: 0x2a241f, map: this.getYakisugiTexture().map });
    const ashMat = this.createToonMat({ color: 0x878077, map: this.getCartoonStoneTexture('stone') });
    const castIronMat = new THREE.MeshStandardMaterial({ color: 0x221e1a, roughness: 0.6, metalness: 0.7 });
    const feltMat = this.createToonMat({ color: 0xc2271e });
    const ceramicMat = this.createToonMat({ color: 0xf7f2eb });
    const matchaMat = this.createToonMat({ color: 0x5c8c34 });

    // 1. Sunken Square Yakisugi Cedar Hearth Frame (1.6m x 1.6m)
    const frameGeo = new THREE.BoxGeometry(1.6, 0.12, 1.6);
    const frameMesh = new THREE.Mesh(frameGeo, yakisugiMat);
    frameMesh.receiveShadow = true;
    this.addCartoonOutline(frameMesh, 0.022);
    hearthGroup.add(frameMesh);

    // Inner Ash Bed
    const ashGeo = new THREE.BoxGeometry(1.25, 0.08, 1.25);
    const ashMesh = new THREE.Mesh(ashGeo, ashMat);
    ashMesh.position.y = 0.03;
    hearthGroup.add(ashMesh);

    // 2. Glowing Charcoal Briquettes (Sumi 炭)
    const charcoalGroup = new THREE.Group();
    charcoalGroup.position.set(0, 0.08, 0);

    const emberMat = new THREE.MeshStandardMaterial({
      color: 0x221108,
      emissive: 0xff3300,
      emissiveIntensity: 0.85,
      roughness: 0.9
    });

    [[-0.12, -0.08], [0.10, -0.10], [-0.06, 0.12], [0.12, 0.08], [0, 0]].forEach(([cx, cz], ci) => {
      const ember = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.14), emberMat);
      ember.position.set(cx, 0, cz);
      ember.rotation.y = ci * 0.5;
      charcoalGroup.add(ember);
    });

    const hearthFlameLight = new THREE.PointLight(0xff5511, 1.8, 6, 1.4);
    hearthFlameLight.position.set(0, 0.2, 0);
    charcoalGroup.add(hearthFlameLight);
    this.candleLights.push(hearthFlameLight);
    hearthGroup.add(charcoalGroup);

    // 3. Iron Trivet (Gotoku 五徳)
    const trivetMat = new THREE.MeshStandardMaterial({ color: 0x181512, metalness: 0.8, roughness: 0.4 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.02, 6, 16), trivetMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.18;
    hearthGroup.add(ring);

    for (let t = 0; t < 3; t++) {
      const tang = (t * Math.PI * 2) / 3;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.18, 6), trivetMat);
      leg.position.set(Math.cos(tang) * 0.22, 0.09, Math.sin(tang) * 0.22);
      hearthGroup.add(leg);
    }

    // 4. Authentic Cast-Iron Tea Kettle (Tetsubin 鉄瓶)
    const kettleGroup = new THREE.Group();
    kettleGroup.position.set(0, 0.28, 0);

    const kBody = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), castIronMat);
    kBody.scale.set(1.1, 0.85, 1.1);
    kettleGroup.add(kBody);

    const kLid = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.12, 0.04, 12), castIronMat);
    kLid.position.y = 0.16;
    kettleGroup.add(kLid);

    const kKnob = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), new THREE.MeshStandardMaterial({ color: 0xb58d3d, metalness: 0.9 }));
    kKnob.position.y = 0.20;
    kettleGroup.add(kKnob);

    const kHandle = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.018, 6, 16, Math.PI), castIronMat);
    kHandle.position.y = 0.16;
    kettleGroup.add(kHandle);

    const kSpout = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.14, 8), castIronMat);
    kSpout.rotation.z = -Math.PI / 3;
    kSpout.position.set(0.18, 0.10, 0);
    kettleGroup.add(kSpout);

    kettleGroup.userData = { isTeaKettle: true, label: 'Brew Matcha Tea' };
    hearthGroup.add(kettleGroup);
    this.clickableObjects.push(kettleGroup);

    // 5. Low Cedar Tea Bench with Scarlet Wool Runner (Mōsen 毛氈)
    const benchGroup = new THREE.Group();
    benchGroup.position.set(0, 0, 1.35);

    const bench = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.12, 0.65), yakisugiMat);
    bench.position.y = 0.12;
    benchGroup.add(bench);

    const mosen = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.02, 0.62), feltMat);
    mosen.position.y = 0.19;
    benchGroup.add(mosen);

    // Two Ceramic Matcha Tea Bowls (Chawan 茶碗)
    [-0.45, 0.45].forEach(bx => {
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.04, 0.07, 10), ceramicMat);
      bowl.position.set(bx, 0.24, 0);
      benchGroup.add(bowl);

      const matcha = new THREE.Mesh(new THREE.CircleGeometry(0.06, 10), matchaMat);
      matcha.rotation.x = -Math.PI / 2;
      matcha.position.set(bx, 0.265, 0);
      benchGroup.add(matcha);
    });

    hearthGroup.add(benchGroup);
    this.addBoxCollider(-4.2, -7.5, 0.82, 0.82, 0.1, 1.4);
    this.addBoxCollider(-4.2, -6.15, 1.02, 0.36, 0.1, 0.85);
    this.scene.add(hearthGroup);
  }

  /* ============================================
     5-TIER STONE PAGODA (Gojūnotō 五重塔)
     ============================================ */
  buildStonePagoda() {
    const pagodaGroup = new THREE.Group();
    pagodaGroup.position.set(-16, 0, -27);

    const stoneMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('stone') });
    const roofTileMat = this.createToonMat({ color: 0xd0ccc4, map: this.getJapaneseRoofTileTexture().map });
    const darkLatticeMat = new THREE.MeshBasicMaterial({ color: 0x1e1a16 });

    // Foundation Base
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.4, 1.8), stoneMat);
    base.position.y = 0.2;
    base.receiveShadow = true;
    this.addCartoonOutline(base, 0.025);
    pagodaGroup.add(base);

    // 5 Diminishing Tiers with carved windows
    let currentY = 0.4;
    for (let tier = 0; tier < 5; tier++) {
      const scale = 1.0 - (tier * 0.14);

      // Core Block
      const core = new THREE.Mesh(new THREE.BoxGeometry(0.72 * scale, 0.58 * scale, 0.72 * scale), stoneMat);
      core.position.y = currentY + (0.29 * scale);
      core.castShadow = true;
      this.addCartoonOutline(core, 0.02);
      pagodaGroup.add(core);

      // Arched Katōmado Window Recesses
      const winFront = new THREE.Mesh(new THREE.PlaneGeometry(0.22 * scale, 0.32 * scale), darkLatticeMat);
      winFront.position.set(0, currentY + (0.29 * scale), 0.37 * scale);
      pagodaGroup.add(winFront);

      // Flared Hip Roof (Kawara)
      const roof = new THREE.Mesh(new THREE.ConeGeometry(1.3 * scale, 0.38 * scale, 4), roofTileMat);
      roof.position.y = currentY + (0.68 * scale);
      roof.rotation.y = Math.PI / 4;
      roof.castShadow = true;
      this.addCartoonOutline(roof, 0.025);
      pagodaGroup.add(roof);

      currentY += (0.78 * scale);
    }

    // Sōrin Spire Finial at Top (9 Rings)
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.08, 0.9, 8), stoneMat);
    spire.position.y = currentY + 0.45;
    pagodaGroup.add(spire);

    // Jewel finial sphere (Hōju)
    const hoju = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), stoneMat);
    hoju.position.y = currentY + 0.95;
    pagodaGroup.add(hoju);

    this.addBoxCollider(-16, -27, 0.95, 0.95, 0, 4.5);
    this.scene.add(pagodaGroup);
  }

  /* ============================================
     CURVED VERMILION MOON BRIDGE & SWIMMING KOI FISH (太鼓橋 & 錦鯉)
     ============================================ */
  buildTaikoBridgeAndKoi() {
    const bridgeGroup = new THREE.Group();
    bridgeGroup.position.set(0, 0, -50.0);

    const vermilionMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('vermilion') });
    const cedarMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('cedar') });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xc49a45, metalness: 0.8, roughness: 0.3 });
    const stoneMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('mossy') });

    // 0. Reflective Koi Pond River Crossing under Bridge
    const riverGeo = new THREE.PlaneGeometry(48, 14, 16, 8);
    const riverMat = new THREE.MeshStandardMaterial({
      color: 0x2d6b9f,
      roughness: 0.12,
      metalness: 0.88,
      transparent: true,
      opacity: 0.78
    });
    const river = new THREE.Mesh(riverGeo, riverMat);
    river.rotation.x = -Math.PI / 2;
    river.position.set(0, 0.04, 0);
    bridgeGroup.add(river);

    // Instanced river stone borders along banks (42 stones -> 1 draw call)
    const bankStones = [];
    [-6.8, 6.8].forEach(bz => {
      for (let bx = -22; bx <= 22; bx += 2.2) {
        const s = 0.35 + (Math.sin(bx * 3) * 0.12);
        bankStones.push({
          x: bx + (Math.cos(bx) * 0.4),
          z: bz + (Math.sin(bx) * 0.3),
          s
        });
      }
    });
    const bankInst = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 6, 5), stoneMat, bankStones.length);
    bankInst.frustumCulled = false;
    const bsDummy = new THREE.Object3D();
    bankStones.forEach((bs, idx) => {
      bsDummy.position.set(bs.x, 0.08, bs.z);
      bsDummy.scale.set(bs.s * 1.4, bs.s * 0.6, bs.s * 1.2);
      bsDummy.updateMatrix();
      bankInst.setMatrixAt(idx, bsDummy.matrix);
    });
    bankInst.instanceMatrix.needsUpdate = true;
    bridgeGroup.add(bankInst);

    // 1. Arched Vermilion Support Beams along Promenade
    const leftArchCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(0, 0.12, 4.8),
      new THREE.Vector3(0, 1.65, 0),
      new THREE.Vector3(0, 0.12, -4.8)
    );

    const leftArch = new THREE.Mesh(new THREE.TubeGeometry(leftArchCurve, 28, 0.14, 8, false), vermilionMat);
    leftArch.position.x = -1.92;
    leftArch.castShadow = true;
    this.addCartoonOutline(leftArch, 0.022);
    bridgeGroup.add(leftArch);

    const rightArch = new THREE.Mesh(new THREE.TubeGeometry(leftArchCurve, 28, 0.14, 8, false), vermilionMat);
    rightArch.position.x = 1.92;
    rightArch.castShadow = true;
    this.addCartoonOutline(rightArch, 0.022);
    bridgeGroup.add(rightArch);

    // 2. Stepped Cedar Deck Planks along Arch (Instanced: 27 planks -> 1 draw call)
    const plankCount = 26;
    const bridgePlankGeo = new THREE.BoxGeometry(3.72, 0.07, 0.38);
    const bridgePlankInst = new THREE.InstancedMesh(bridgePlankGeo, cedarMat, plankCount + 1);
    bridgePlankInst.castShadow = true;
    bridgePlankInst.receiveShadow = true;
    bridgePlankInst.frustumCulled = false;
    for (let i = 0; i <= plankCount; i++) {
      const u = i / plankCount;
      const pt = leftArchCurve.getPoint(u);
      const tangent = leftArchCurve.getTangent(u);
      const angle = Math.atan2(tangent.y, Math.abs(tangent.z)) * (tangent.z < 0 ? -1 : 1);

      bsDummy.position.set(0, pt.y + 0.08, pt.z);
      bsDummy.rotation.set(angle, 0, 0);
      bsDummy.scale.set(1, 1, 1);
      bsDummy.updateMatrix();
      bridgePlankInst.setMatrixAt(i, bsDummy.matrix);
    }
    bridgePlankInst.instanceMatrix.needsUpdate = true;
    bridgeGroup.add(bridgePlankInst);

    // 3. Arched Handrails & Giboshi Onion-Bulb Post Caps
    [-1.95, 1.95].forEach(ox => {
      const railCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(ox, 0.95, 4.8),
        new THREE.Vector3(ox, 2.45, 0),
        new THREE.Vector3(ox, 0.95, -4.8)
      );
      const rail = new THREE.Mesh(new THREE.TubeGeometry(railCurve, 24, 0.05, 8, false), vermilionMat);
      bridgeGroup.add(rail);

      // Baluster Posts with Giboshi Finials
      [0.05, 0.25, 0.5, 0.75, 0.95].forEach(u => {
        const pt = railCurve.getPoint(u);
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.85, 8), vermilionMat);
        post.position.set(ox, pt.y - 0.42, pt.z);
        bridgeGroup.add(post);

        const giboshi = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), brassMat);
        giboshi.position.set(ox, pt.y + 0.065, pt.z);
        bridgeGroup.add(giboshi);
      });
    });

    // 4. Four Kasuga Stone Lanterns at Bridge Approaches
    const addBridgeLantern = (bx, bz) => {
      const g = new THREE.Group();
      g.position.set(bx, 0, bz);
      const bBase = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 0.3, 6), stoneMat);
      bBase.position.y = 0.15;
      g.add(bBase);
      const bCol = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.8, 6), stoneMat);
      bCol.position.y = 0.7;
      g.add(bCol);
      const bBox = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.38, 0.38), new THREE.MeshBasicMaterial({ color: 0xffaa44 }));
      bBox.position.y = 1.25;
      g.add(bBox);
      const bRoof = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.3, 6), stoneMat);
      bRoof.position.y = 1.6;
      g.add(bRoof);
      const bHalo = this.createGlowHalo(0xffa033, 1.05);
      bHalo.position.set(0, 1.25, 0);
      g.add(bHalo);
      return g;
    };
    bridgeGroup.add(addBridgeLantern(-2.6, 5.4));
    bridgeGroup.add(addBridgeLantern(2.6, 5.4));
    bridgeGroup.add(addBridgeLantern(-2.6, -5.4));
    bridgeGroup.add(addBridgeLantern(2.6, -5.4));
    this.addCircleCollider(-2.6, -44.6, 0.42, 0, 2.2);
    this.addCircleCollider(2.6, -44.6, 0.42, 0, 2.2);
    this.addCircleCollider(-2.6, -55.4, 0.42, 0, 2.2);
    this.addCircleCollider(2.6, -55.4, 0.42, 0, 2.2);

    this.scene.add(bridgeGroup);

    // 5. ANIMATED SWIMMING KOI FISH (Nishikigoi 錦鯉)
    const koiPondCenter = new THREE.Vector3(0, 0.12, -50.0);
    const koiColors = [
      { body: 0xffffff, patch: 0xd84315 }, // Kohaku
      { body: 0xffffff, patch: 0xc8102e }, // Kohaku Red
      { body: 0xffb300, patch: 0xffe082 }, // Yamabuki Ogon (Gold)
      { body: 0x212121, patch: 0xd84315 }, // Showa
      { body: 0xffffff, patch: 0x1a1a1a }, // Shiro Utsuri
      { body: 0xff9800, patch: 0xffffff }  // Orenji Ogon
    ];

    koiColors.forEach((kc, kIdx) => {
      const koiGroup = new THREE.Group();
      const fishMat = new THREE.MeshStandardMaterial({ color: kc.body, roughness: 0.4 });
      const patchMat = new THREE.MeshStandardMaterial({ color: kc.patch, roughness: 0.4 });

      // Torpedo Fish Body
      const bodyGeo = new THREE.ConeGeometry(0.12, 0.65, 8);
      bodyGeo.rotateX(Math.PI / 2);
      const body = new THREE.Mesh(bodyGeo, fishMat);
      koiGroup.add(body);

      // Color Patch on Back
      const patch = new THREE.Mesh(new THREE.SphereGeometry(0.10, 6, 6), patchMat);
      patch.scale.set(1.1, 0.4, 1.4);
      patch.position.set(0, 0.05, 0.05);
      koiGroup.add(patch);

      // Pectoral Side Fins
      [-0.12, 0.12].forEach(fx => {
        const fin = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.08), patchMat);
        fin.position.set(fx, -0.02, 0.1);
        fin.rotation.z = (fx > 0 ? 1 : -1) * 0.4;
        koiGroup.add(fin);
      });

      // Swishing Tail Fin
      const tailFin = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.22), fishMat);
      tailFin.position.set(0, 0, -0.4);
      tailFin.rotation.y = Math.PI / 2;
      koiGroup.add(tailFin);

      this.scene.add(koiGroup);
      this.koiFish.push({
        group: koiGroup,
        tail: tailFin,
        radiusX: 3.2 + (kIdx * 0.8),
        radiusZ: 2.2 + (kIdx * 0.6),
        speed: 0.42 + (kIdx * 0.1),
        phase: kIdx * 1.05,
        center: koiPondCenter
      });
    });
  }

  /* ============================================
     KASUGA & YUKIMI STONE LANTERN TRAILS (春日灯籠 & 雪見灯籠)
     ============================================ */
  buildKasugaLanternTrails() {
    const lanternGroup = new THREE.Group();
    const stoneMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('stone') });
    const fireboxMat = new THREE.MeshBasicMaterial({ color: 0xffc05c });

    const coords = [];
    const promenadeZ = [-8, -16, -24, -32, -42, -58, -68, -76];
    promenadeZ.forEach(z => {
      coords.push([-2.4, z], [2.4, z]);
    });
    [-8, -14, -20].forEach(x => coords.push([x, -14.2]));
    [8, 14, 20].forEach(x => coords.push([x, -14.2]));

    const count = coords.length;
    const baseGeo = new THREE.CylinderGeometry(0.3, 0.38, 0.25, 8);
    const colGeo = new THREE.CylinderGeometry(0.12, 0.15, 0.9, 8);
    const midGeo = new THREE.CylinderGeometry(0.34, 0.22, 0.15, 8);
    const boxGeo = new THREE.BoxGeometry(0.34, 0.36, 0.34);
    const roofGeo = new THREE.ConeGeometry(0.55, 0.32, 6);
    const hojuGeo = new THREE.SphereGeometry(0.08, 8, 8);

    const baseInst = new THREE.InstancedMesh(baseGeo, stoneMat, count);
    const colInst = new THREE.InstancedMesh(colGeo, stoneMat, count);
    const midInst = new THREE.InstancedMesh(midGeo, stoneMat, count);
    const boxInst = new THREE.InstancedMesh(boxGeo, fireboxMat, count);
    const roofInst = new THREE.InstancedMesh(roofGeo, stoneMat, count);
    const hojuInst = new THREE.InstancedMesh(hojuGeo, stoneMat, count);

    baseInst.receiveShadow = true;
    colInst.castShadow = true;
    roofInst.castShadow = true;
    [baseInst, colInst, midInst, boxInst, roofInst, hojuInst].forEach(inst => {
      inst.frustumCulled = false;
      lanternGroup.add(inst);
    });
    this.addInstancedOutline(colInst, lanternGroup, 0.02);
    this.addInstancedOutline(boxInst, lanternGroup, 0.022);
    this.addInstancedOutline(roofInst, lanternGroup, 0.024);

    const dummy = new THREE.Object3D();
    coords.forEach(([x, z], idx) => {
      const ly = this.getTerrainElevation(x, z);
      const setPart = (inst, y) => {
        dummy.position.set(x, ly + y, z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        inst.setMatrixAt(idx, dummy.matrix);
      };
      setPart(baseInst, 0.125);
      setPart(colInst, 0.7);
      setPart(midInst, 1.22);
      setPart(boxInst, 1.48);
      setPart(roofInst, 1.82);
      setPart(hojuInst, 2.04);

      const halo = this.createGlowHalo(0xffa033, 1.15);
      halo.position.set(x, ly + 1.48, z);
      lanternGroup.add(halo);
      this.addCircleCollider(x, z, 0.42, ly, ly + 2.4);
    });

    [baseInst, colInst, midInst, boxInst, roofInst, hojuInst].forEach(inst => {
      inst.instanceMatrix.needsUpdate = true;
    });

    this.scene.add(lanternGroup);
  }

  /* ============================================
     SAKURA & JAPANESE BLACK PINE GROVES (黒松 & 枝垂桜 庭園)
     ============================================ */
  buildSakuraAndPineGroves() {
    const groveGroup = new THREE.Group();

    const pineBarkMat = this.createToonMat({ color: 0x4f3b2c, map: this.getCartoonWoodTexture('dark') });
    const pineNeedleMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonFoliageTexture('pine') });
    const sakuraBarkMat = this.createToonMat({ color: 0x6b503c, map: this.getCartoonWoodTexture('dark') });
    const sakuraTex = this.getCartoonFoliageTexture('sakura');
    const petalMat1 = this.createToonMat({ color: 0xffffff, map: sakuraTex });
    const petalMat2 = this.createToonMat({ color: 0xffeef2, map: sakuraTex });
    const stoneMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('mossy') });
    const sandMat = this.createToonMat({ color: 0xf7efe0, map: this.getCartoonWashiGroundTexture(2, 2) });

    // 1. Procedural Japanese Black Pine (Kuromatsu 黒松) Builder
    const createBlackPine = (x, z, scale = 1.0, rotY = 0) => {
      const gy = this.getTerrainElevation(x, z);
      const g = new THREE.Group();
      g.position.set(x, gy, z);
      g.scale.set(scale, scale, scale);
      g.rotation.y = rotY;
      this.addCircleCollider(x, z, 0.45 * scale, gy, gy + 4.8 * scale);

      // Curved Gnarled Trunk
      const trunkCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0.3, 1.5, 0.1),
        new THREE.Vector3(-0.2, 3.2, 0.4),
        new THREE.Vector3(0.4, 4.8, 0.2)
      ]);
      const trunk = new THREE.Mesh(new THREE.TubeGeometry(trunkCurve, 14, 0.32, 8, false), pineBarkMat);
      trunk.castShadow = true;
      this.addCartoonOutline(trunk, 0.028);
      g.add(trunk);

      // Layered Horizontal Foliage Pads (Matsu Needle Clouds)
      const padConfigs = [
        { x: 1.2, y: 3.5, z: 0.6, r: 1.3 },
        { x: -1.4, y: 4.2, z: 0.2, r: 1.5 },
        { x: 0.8, y: 5.0, z: -0.4, r: 1.4 },
        { x: 0.1, y: 5.8, z: 0.3, r: 1.6 }
      ];

      padConfigs.forEach(pc => {
        // Horizontal support branch
        const bCurve = new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(0, pc.y - 0.4, 0),
          new THREE.Vector3(pc.x * 0.5, pc.y - 0.1, pc.z * 0.5),
          new THREE.Vector3(pc.x, pc.y, pc.z)
        );
        const bMesh = new THREE.Mesh(new THREE.TubeGeometry(bCurve, 8, 0.1, 6, false), pineBarkMat);
        g.add(bMesh);

        // Tiered flattened needle cushion
        const padMesh = new THREE.Mesh(new THREE.CylinderGeometry(pc.r, pc.r * 1.15, 0.28, 8), pineNeedleMat);
        padMesh.position.set(pc.x, pc.y + 0.1, pc.z);
        padMesh.scale.set(1.2, 1.0, 0.85);
        padMesh.castShadow = true;
        this.addCartoonOutline(padMesh, 0.024);
        g.add(padMesh);
      });

      return g;
    };

    // 2. Procedural Sakura Tree Builder
    const sharedSakuraSphere = new THREE.SphereGeometry(1, 10, 8);
    const createSakura = (x, z, scale = 1.0, rotY = 0) => {
      const gy = this.getTerrainElevation(x, z);
      const g = new THREE.Group();
      g.position.set(x, gy, z);
      g.scale.set(scale, scale, scale);
      g.rotation.y = rotY;
      this.addCircleCollider(x, z, 0.42 * scale, gy, gy + 4.8 * scale);

      const trunkCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(-0.2, 1.4, 0.2),
        new THREE.Vector3(0.3, 3.0, -0.1),
        new THREE.Vector3(0, 4.4, 0)
      ]);
      const trunk = new THREE.Mesh(new THREE.TubeGeometry(trunkCurve, 12, 0.26, 8, false), sakuraBarkMat);
      trunk.castShadow = true;
      this.addCartoonOutline(trunk, 0.026);
      g.add(trunk);

      // Canopy Spheres
      const clouds = [
        { x: 0, y: 5.0, z: 0, rx: 1.8, ry: 1.1, rz: 1.8, mat: petalMat1 },
        { x: -1.2, y: 4.4, z: 0.6, rx: 1.4, ry: 0.9, rz: 1.3, mat: petalMat2 },
        { x: 1.4, y: 4.5, z: -0.5, rx: 1.5, ry: 1.0, rz: 1.4, mat: petalMat1 },
        { x: 0.3, y: 5.8, z: 0.2, rx: 1.3, ry: 0.8, rz: 1.2, mat: petalMat2 }
      ];

      clouds.forEach(c => {
        const m = new THREE.Mesh(sharedSakuraSphere, c.mat);
        m.position.set(c.x, c.y, c.z);
        m.scale.set(c.rx, c.ry, c.rz);
        m.castShadow = true;
        this.addCartoonOutline(m, 0.024);
        g.add(m);
      });

      return g;
    };

    // 3. Zen Rock Arrangement (Sanzon Ishigumi 三尊石組)
    const sandGeo = new THREE.CircleGeometry(2.4, 16);
    const tallStoneGeo = new THREE.ConeGeometry(0.42, 1.4, 6);
    const flankStoneGeo = new THREE.DodecahedronGeometry(0.36, 0);
    const createZenRockCluster = (x, z, rotY = 0) => {
      const gy = this.getTerrainElevation(x, z);
      const g = new THREE.Group();
      g.position.set(x, gy, z);
      g.rotation.y = rotY;
      this.addCircleCollider(x, z, 1.05, gy, gy + 1.8);

      // Raked Sand Circle
      const sand = new THREE.Mesh(sandGeo, sandMat);
      sand.rotation.x = -Math.PI / 2;
      sand.position.y = 0.02;
      sand.receiveShadow = true;
      g.add(sand);

      // Tall Central Stone (Shutaiseki)
      const tall = new THREE.Mesh(tallStoneGeo, stoneMat);
      tall.position.set(0, 0.65, 0);
      tall.castShadow = true;
      this.addCartoonOutline(tall, 0.024);
      g.add(tall);

      // Flanking Lower Stones (Kentaiseki)
      const flank1 = new THREE.Mesh(flankStoneGeo, stoneMat);
      flank1.scale.set(1.0, 1.4, 0.8);
      flank1.position.set(-0.65, 0.35, 0.2);
      this.addCartoonOutline(flank1, 0.022);
      g.add(flank1);

      const flank2 = new THREE.Mesh(flankStoneGeo, stoneMat);
      flank2.scale.set(0.85, 1.15, 0.85);
      flank2.position.set(0.65, 0.3, -0.15);
      this.addCartoonOutline(flank2, 0.022);
      g.add(flank2);

      return g;
    };

    // Populate Open Landscape Meadows
    // Northwest Meadow (Between Entrance and Atelier)
    groveGroup.add(createBlackPine(-12, 6, 1.1, 0.4));
    groveGroup.add(createSakura(-17, 0, 1.15, 1.2));
    groveGroup.add(createBlackPine(-22, 5, 0.95, 2.1));
    groveGroup.add(createZenRockCluster(-14, -4, 0.6));

    // Northeast Meadow (Between Entrance and Gallery)
    groveGroup.add(createBlackPine(12, 6, 1.1, -0.4));
    groveGroup.add(createSakura(17, 0, 1.15, -1.2));
    groveGroup.add(createBlackPine(22, 5, 0.95, -2.1));
    groveGroup.add(createZenRockCluster(14, -4, -0.6));

    // West Sanctuary (Between Atelier and Zen Chronicle Garden)
    groveGroup.add(createBlackPine(-18, -28, 1.2, 0.8));
    groveGroup.add(createBlackPine(-25, -34, 1.05, 1.9));
    groveGroup.add(createSakura(-14, -38, 1.1, 2.5));
    groveGroup.add(createZenRockCluster(-22, -26, 1.4));

    // East Sanctuary (Between Gallery and CRT Lab)
    groveGroup.add(createBlackPine(18, -28, 1.2, -0.8));
    groveGroup.add(createBlackPine(25, -34, 1.05, -1.9));
    groveGroup.add(createSakura(14, -38, 1.1, -2.5));
    groveGroup.add(createZenRockCluster(22, -26, -1.4));

    // South Garden Flanks (Approaching the Taiko Bridge & Ocean Dock)
    groveGroup.add(createBlackPine(-10, -64, 1.1, 1.1));
    groveGroup.add(createBlackPine(10, -64, 1.1, -1.1));
    groveGroup.add(createSakura(-18, -68, 1.0, 0.5));
    groveGroup.add(createSakura(18, -68, 1.0, -0.5));

    // Lake bank willows / pines flanking the river
    groveGroup.add(createBlackPine(-8, -46, 0.85, 0.3));
    groveGroup.add(createBlackPine(8, -46, 0.85, -0.3));

    this.scene.add(groveGroup);
  }

  /* ============================================
     CARVED WOODEN GUIDEPOST SIGNS (Michishirube 道標)
     ============================================ */
  buildGuideposts() {
    const postGroup = new THREE.Group();
    postGroup.position.set(0, 0, -3.5);

    const darkCedarMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('dark') });
    const stoneMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('mossy') });
    const brassMat = this.createToonMat({ color: 0xd4af37 });
    const vermilionMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('vermilion') });

    // Stepped Granite Plinth & Base Collar
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.52, 0.24, 8), stoneMat);
    plinth.position.y = 0.12;
    plinth.receiveShadow = true;
    this.addCartoonOutline(plinth, 0.024);
    postGroup.add(plinth);

    const baseCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.18, 8), vermilionMat);
    baseCollar.position.y = 0.32;
    this.addCartoonOutline(baseCollar, 0.02);
    postGroup.add(baseCollar);

    // Upright Cedar Pillar
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 2.45, 8), darkCedarMat);
    pillar.position.y = 1.25;
    pillar.castShadow = true;
    this.addCartoonOutline(pillar, 0.025);
    postGroup.add(pillar);

    // Kasuga Cap & Sacred Jewel Finial on Guidepost
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.2, 4), darkCedarMat);
    cap.position.y = 2.52;
    cap.rotation.y = Math.PI / 4;
    this.addCartoonOutline(cap, 0.025);
    postGroup.add(cap);

    const finialRing = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.07, 8), brassMat);
    finialRing.position.y = 2.64;
    postGroup.add(finialRing);

    const finialOrb = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), vermilionMat);
    finialOrb.position.y = 2.74;
    this.addCartoonOutline(finialOrb, 0.018);
    postGroup.add(finialOrb);

    // 6 Directional Pointer Arms with Carved Kanji & English
    const armConfigs = [
      { text: '← 略 ATELIER', dest: 'about', y: 2.25, rotY: Math.PI / 2, ox: -0.65 },
      { text: '→ 廊 GALLERY', dest: 'projects', y: 1.95, rotY: -Math.PI / 2, ox: 0.65 },
      { text: '↖ 音 SPOTIFY', dest: 'spotify', y: 1.65, rotY: Math.PI / 3, ox: -0.55, oz: -0.35 },
      { text: '↗ 遊 GAMING', dest: 'gaming', y: 1.35, rotY: -Math.PI / 3, ox: 0.55, oz: -0.35 },
      { text: '↑ 港 DOCK', dest: 'contact', y: 1.05, rotY: 0, ox: 0, oz: -0.65 },
      { text: '↘ 工 CRT LAB', dest: 'studio', y: 0.75, rotY: -3 * Math.PI / 4, ox: 0.45, oz: 0.45 }
    ];

    armConfigs.forEach(arm => {
      const aCanvas = document.createElement('canvas');
      aCanvas.width = 256;
      aCanvas.height = 64;
      const actx = aCanvas.getContext('2d');
      actx.fillStyle = '#221d18';
      actx.fillRect(0, 0, 256, 64);
      actx.strokeStyle = '#d4af37';
      actx.lineWidth = 4;
      actx.strokeRect(4, 4, 248, 56);
      actx.fillStyle = '#961a14';
      actx.fillRect(10, 10, 12, 44);
      actx.fillStyle = '#fbf6ea';
      actx.font = 'bold 21px serif';
      actx.textAlign = 'center';
      actx.textBaseline = 'middle';
      actx.fillText(arm.text, 134, 33);

      const armMesh = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.24, 0.07), this.createToonMat({
        map: new THREE.CanvasTexture(aCanvas)
      }));
      armMesh.position.set(arm.ox || 0, arm.y, arm.oz || 0);
      armMesh.rotation.y = arm.rotY;
      armMesh.castShadow = true;
      armMesh.userData = { targetChapter: arm.dest, isGuidepost: true, label: `Go to ${arm.text.replace(/^[←→↑↗↖↘\s]+/, '')}` };
      this.addCartoonOutline(armMesh, 0.018);

      postGroup.add(armMesh);
      this.clickableObjects.push(armMesh);
    });

    this.addCircleCollider(0, -3.5, 0.48, 0, 3.0);
    this.scene.add(postGroup);
  }

  /* ============================================
     CONNECTING FEATURE 4: INTERACTIVE WAYPOINT PORTALS (転送石 Waypoint Stele)
     ============================================ */
  buildWaypointPortals() {
    const portalConfigs = [
      { id: 'hero', kanji: '門', title: 'ENTRANCE', subtitle: '玄関', pos: [0, 0.04, 16.0], color: '#e85338' },
      { id: 'about', kanji: '略', title: 'ATELIER', subtitle: '書斎', pos: [-22.0, 0.04, -12.0], color: '#d4af37' },
      { id: 'projects', kanji: '廊', title: 'GALLERY', subtitle: '画廊', pos: [22.0, 0.04, -12.0], color: '#c8102e' },
      { id: 'gaming', kanji: '遊', title: 'GAMING', subtitle: '道場', pos: [38.0, 0.04, -24.0], color: '#ff007f' },
      { id: 'studio', kanji: '工', title: 'CRT LAB', subtitle: '工房', pos: [30.0, 0.04, -42.0], color: '#4ee068' },
      { id: 'spotify', kanji: '音', title: 'SPOTIFY', subtitle: '音響', pos: [-35.0, 0.04, -24.0], color: '#1db954' },
      { id: 'experience', kanji: '歴', title: 'GARDEN', subtitle: '庭園', pos: [-28.0, 0.04, -42.0], color: '#8c2a22' },
      { id: 'contact', kanji: '港', title: 'DOCK', subtitle: '船着場', pos: [0, 0.04, -72.0], color: '#3d7ecc' }
    ];

    const stoneBaseMat = new THREE.MeshStandardMaterial({ color: 0x4a433a, roughness: 0.92 });

    portalConfigs.forEach(p => {
      const pGroup = new THREE.Group();
      pGroup.position.set(p.pos[0], p.pos[1], p.pos[2]);

      // Polished Circular Granite Plinth
      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.95, 0.08, 24), stoneBaseMat);
      plinth.receiveShadow = true;
      pGroup.add(plinth);

      // Engraved Calligraphy & Gold Disc Canvas Texture
      const dCanvas = document.createElement('canvas');
      dCanvas.width = 256;
      dCanvas.height = 256;
      const dctx = dCanvas.getContext('2d');

      dctx.fillStyle = '#221d18';
      dctx.beginPath();
      dctx.arc(128, 128, 124, 0, Math.PI * 2);
      dctx.fill();

      dctx.strokeStyle = '#c49a45';
      dctx.lineWidth = 3;
      dctx.stroke();

      dctx.strokeStyle = 'rgba(196, 154, 69, 0.35)';
      dctx.lineWidth = 1;
      dctx.beginPath();
      dctx.arc(128, 128, 105, 0, Math.PI * 2);
      dctx.stroke();

      dctx.fillStyle = '#f8f3e6';
      dctx.font = 'bold 88px serif';
      dctx.textAlign = 'center';
      dctx.textBaseline = 'middle';
      dctx.fillText(p.kanji, 128, 110);

      dctx.fillStyle = p.color;
      dctx.font = 'bold 22px monospace';
      dctx.fillText(p.title, 128, 185);

      dctx.font = '14px serif';
      dctx.fillStyle = '#a69a85';
      dctx.fillText(p.subtitle, 128, 215);

      const discMat = new THREE.MeshStandardMaterial({
        map: new THREE.CanvasTexture(dCanvas),
        roughness: 0.75
      });
      const disc = new THREE.Mesh(new THREE.CircleGeometry(0.82, 24), discMat);
      disc.rotation.x = -Math.PI / 2;
      disc.position.y = 0.045;
      disc.receiveShadow = true;
      pGroup.add(disc);

      // Orbiting Golden Energy Ring
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xffcc44,
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide
      });
      const ringMesh = new THREE.Mesh(new THREE.RingGeometry(0.88, 0.94, 32), ringMat);
      ringMesh.rotation.x = -Math.PI / 2;
      ringMesh.position.y = 0.05;
      pGroup.add(ringMesh);

      pGroup.userData = {
        isWaypointPortal: true,
        targetChapter: p.id,
        label: `Fast Travel // ${p.kanji} ${p.title} (${p.subtitle})`
      };

      this.scene.add(pGroup);
      this.clickableObjects.push(disc);
      this.waypointPortals.push({ group: pGroup, ring: ringMesh, color: p.color, id: p.id });
    });
  }

  /* ============================================
     CONNECTING FEATURE 5: FLYING SACRED CRANES (飛翔の丹頂鶴)
     ============================================ */
  buildHorizonCranes() {
    const craneFlockGroup = new THREE.Group();
    craneFlockGroup.position.set(0, 16, -55);

    const bodyMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const wingMat = new THREE.MeshBasicMaterial({ color: 0x1f1f1f, side: THREE.DoubleSide });
    const crownMat = new THREE.MeshBasicMaterial({ color: 0xd8261c });

    for (let c = 0; c < 3; c++) {
      const craneGroup = new THREE.Group();
      craneGroup.position.set(-6 + c * 6, c * 1.5, c * 4);

      // Slender crane fuselage
      const body = new THREE.Mesh(new THREE.ConeGeometry(0.25, 1.8, 5), bodyMat);
      body.rotation.x = Math.PI / 2;
      craneGroup.add(body);

      // Red crown on head
      const crown = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), crownMat);
      crown.position.set(0, 0.22, 0.9);
      craneGroup.add(crown);

      // Articulated Left & Right Wings for Flapping
      const leftWing = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.65), wingMat);
      leftWing.position.set(-0.85, 0.05, 0);
      craneGroup.add(leftWing);

      const rightWing = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.65), wingMat);
      rightWing.position.set(0.85, 0.05, 0);
      craneGroup.add(rightWing);

      craneFlockGroup.add(craneGroup);
      this.craneFlock.push({
        group: craneGroup,
        leftWing,
        rightWing,
        baseAngle: c * 0.8,
        speed: 0.18 + c * 0.04
      });
    }

    this.scene.add(craneFlockGroup);
  }

  /* ============================================
     PARTICLE FX: TEA HEARTH STEAM PARTICLES
     ============================================ */
  buildTeaSteamParticles() {
    const count = 28;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const speeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = -4.02 + (Math.random() - 0.5) * 0.08;
      pos[i * 3 + 1] = 0.52 + Math.random() * 0.9;
      pos[i * 3 + 2] = -7.5 + (Math.random() - 0.5) * 0.08;
      speeds[i] = 0.008 + Math.random() * 0.012;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

    const steamMat = new THREE.PointsMaterial({
      size: 0.18,
      color: 0xefede6,
      transparent: true,
      opacity: 0.32,
      depthWrite: false
    });

    this.teaSteam = new THREE.Points(geo, steamMat);
    this.teaSteam.userData = { speeds };
    this.scene.add(this.teaSteam);
  }

  /* ============================================
     PATHWAY ENERGY BEACONS (Guidance Light)
     ============================================ */
  buildPathEnergyBeacons() {
    const beaconCoords = [
      [-1.8, 1.2], [-3.8, -1.2], [-6.4, -4.2], [-8.6, -7.6], // to Atelier
      [1.8, 1.2], [4.2, -1.2], [7.4, -4.0], [10.4, -7.2],   // to Gallery
      [12.8, -14.2], [14.0, -18.8],                          // to Lab
      [-10.8, -14.8], [-11.4, -19.6],                        // to Garden
      [-5.5, -29.0], [-1.2, -33.5]                           // to Dock
    ];

    const beaconGeo = new THREE.SphereGeometry(0.06, 8, 8);
    const beaconMat = new THREE.MeshBasicMaterial({ color: 0xffcc44 });

    beaconCoords.forEach(([x, z], bIdx) => {
      const beacon = new THREE.Mesh(beaconGeo, beaconMat);
      beacon.position.set(x, 0.12, z);
      this.scene.add(beacon);
      this.pathBeacons.push({ mesh: beacon, phase: bIdx * 0.4 });
    });
  }

  /* ============================================
     ZONE 0: SANCTUARY CHRONOS GATE (2024–2028)
     Sculpted kinetic astrolabe dial ring, hourglass beacons & chrono-ledger threshold
     ============================================ */
  buildEntranceDoors() {
    const entranceGroup = new THREE.Group();
    entranceGroup.position.set(0, 0, 0);

    const darkWoodMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('dark') });
    const cedarMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('cedar') });
    const vermilionMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('vermilion') });
    const stoneMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('mossy') });
    const monolithStoneMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('monolith') });
    const brassMat = this.createToonMat({ color: 0xd4af37 });
    const copperMat = this.createToonMat({ color: 0xb87333 });

    // 1. Octagonal Obsidian & Mossy Granite Dais + Inlaid Floor Brass Dial Compass (flush at y = 0.138)
    const thresholdSlab = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 4.75, 0.13, 8), stoneMat);
    thresholdSlab.position.set(0, 0.065, 0.15);
    thresholdSlab.rotation.y = Math.PI / 8;
    thresholdSlab.receiveShadow = true;
    this.addCartoonOutline(thresholdSlab, 0.022);
    entranceGroup.add(thresholdSlab);

    const floorDialCanvas = document.createElement('canvas');
    floorDialCanvas.width = 512;
    floorDialCanvas.height = 512;
    const fctx = floorDialCanvas.getContext('2d');
    fctx.fillStyle = '#231f1b';
    fctx.beginPath();
    fctx.arc(256, 256, 250, 0, Math.PI * 2);
    fctx.fill();
    fctx.strokeStyle = '#d4af37';
    fctx.lineWidth = 8;
    fctx.stroke();
    fctx.strokeStyle = 'rgba(212, 175, 55, 0.45)';
    fctx.lineWidth = 3;
    fctx.beginPath();
    fctx.arc(256, 256, 198, 0, Math.PI * 2);
    fctx.stroke();
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      fctx.strokeStyle = i % 6 === 0 ? '#e63946' : '#d4af37';
      fctx.lineWidth = i % 6 === 0 ? 5 : 2;
      fctx.beginPath();
      fctx.moveTo(256 + Math.cos(a) * 198, 256 + Math.sin(a) * 198);
      fctx.lineTo(256 + Math.cos(a) * 238, 256 + Math.sin(a) * 238);
      fctx.stroke();
    }
    fctx.fillStyle = '#fbf6ea';
    fctx.font = 'bold 26px monospace';
    fctx.textAlign = 'center';
    fctx.textBaseline = 'middle';
    fctx.fillText('2024', 110, 256);
    fctx.fillText('2028', 402, 256);
    fctx.fillStyle = '#d4af37';
    fctx.font = 'bold 20px monospace';
    fctx.fillText('CHRONOLOGY', 256, 128);
    fctx.fillText('THRESHOLD', 256, 384);

    const floorDial = new THREE.Mesh(
      new THREE.CircleGeometry(2.1, 32),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(floorDialCanvas) })
    );
    floorDial.rotation.x = -Math.PI / 2;
    floorDial.position.set(0, 0.148, 0.1);
    entranceGroup.add(floorDial);

    // 2. Sculpted Asymmetric Wing Buttresses Cradling the Chronosphere & Door Pockets (x = ±3.25)
    [-1, 1].forEach(side => {
      const bGroup = new THREE.Group();
      bGroup.position.set(side * 3.15, 0, 0);

      // Tiered stone & walnut architectural wing fins stepping up diagonally
      const baseBlock = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.45, 1.05), monolithStoneMat);
      baseBlock.position.set(side * 0.1, 0.28, 0);
      this.addCartoonOutline(baseBlock, 0.024);
      bGroup.add(baseBlock);

      const midWing = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.55, 0.72), darkWoodMat);
      midWing.position.set(0, 1.18, 0);
      midWing.rotation.z = side * -0.14;
      midWing.castShadow = true;
      this.addCartoonOutline(midWing, 0.026);
      bGroup.add(midWing);

      const outerRib = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.55, 0.48), cedarMat);
      outerRib.position.set(side * 0.42, 1.55, 0);
      outerRib.rotation.z = side * -0.22;
      this.addCartoonOutline(outerRib, 0.024);
      bGroup.add(outerRib);

      const brassCrown = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.12, 0.76), brassMat);
      brassCrown.position.set(-side * 0.08, 1.98, 0);
      brassCrown.rotation.z = side * -0.14;
      this.addCartoonOutline(brassCrown, 0.018);
      bGroup.add(brassCrown);

      const shardFin = new THREE.Mesh(new THREE.ConeGeometry(0.18, 1.05, 4), brassMat);
      shardFin.position.set(side * 0.56, 3.05, 0);
      shardFin.rotation.z = side * -0.26;
      this.addCartoonOutline(shardFin, 0.018);
      bGroup.add(shardFin);

      entranceGroup.add(bGroup);
    });

    // 3. Monumental 255-Degree Chronosphere Meridian Ring (Centered at y = 3.25, radius = 2.95)
    // Open lower arc leaves entire x = -2.3..+2.3 floor threshold completely open
    const arcThetaStart = -0.64;
    const arcLen = Math.PI + 1.28;
    const mainArc = new THREE.Mesh(
      new THREE.TorusGeometry(2.95, 0.16, 12, 56, arcLen),
      brassMat
    );
    mainArc.position.set(0, 3.25, 0.04);
    mainArc.rotation.z = arcThetaStart;
    mainArc.castShadow = true;
    this.addCartoonOutline(mainArc, 0.032);
    entranceGroup.add(mainArc);

    const innerRimArc = new THREE.Mesh(
      new THREE.TorusGeometry(2.68, 0.08, 10, 52, arcLen),
      darkWoodMat
    );
    innerRimArc.position.set(0, 3.25, 0.04);
    innerRimArc.rotation.z = arcThetaStart;
    this.addCartoonOutline(innerRimArc, 0.022);
    entranceGroup.add(innerRimArc);

    // 11 Radial Bronze Epoch Ticks + 4 Cardinal Year Medallions ('22, '24, '25, '26) around the Chronosphere
    for (let i = 0; i <= 10; i++) {
      const theta = arcThetaStart + (i / 10) * arcLen;
      const tick = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.34, 0.18), copperMat);
      tick.position.set(Math.cos(theta) * 3.12, 3.25 + Math.sin(theta) * 3.12, 0.05);
      tick.rotation.z = theta - Math.PI / 2;
      this.addCartoonOutline(tick, 0.014);
      entranceGroup.add(tick);
    }

    const ringYears = [
      { label: '2024', theta: Math.PI * 0.78, accent: '#0f766e', project: 'timeline_2022' },
      { label: '2025', theta: Math.PI * 0.61, accent: '#0369a1', project: 'timeline_2025' },
      { label: '2026', theta: Math.PI * 0.39, accent: '#b91c1c', project: 'timeline_2026' },
      { label: 'IEEE', theta: Math.PI * 0.22, accent: '#b45309', project: 'timeline_2024' }
    ];
    ringYears.forEach(ry => {
      const badgeCanvas = document.createElement('canvas');
      badgeCanvas.width = 160;
      badgeCanvas.height = 96;
      const bctx = badgeCanvas.getContext('2d');
      bctx.fillStyle = '#fbf6ea';
      bctx.fillRect(0, 0, 160, 96);
      bctx.strokeStyle = '#1f1b17';
      bctx.lineWidth = 6;
      bctx.strokeRect(4, 4, 152, 88);
      bctx.fillStyle = ry.accent;
      bctx.fillRect(8, 8, 144, 20);
      bctx.fillStyle = '#1a1614';
      bctx.font = 'bold 42px monospace';
      bctx.textAlign = 'center';
      bctx.textBaseline = 'middle';
      bctx.fillText(ry.label, 80, 58);

      const yPlaque = new THREE.Mesh(
        new THREE.BoxGeometry(0.86, 0.50, 0.10),
        this.createToonMat({ map: new THREE.CanvasTexture(badgeCanvas) })
      );
      yPlaque.position.set(Math.cos(ry.theta) * 3.42, 3.25 + Math.sin(ry.theta) * 3.42, 0.10);
      yPlaque.rotation.z = ry.theta - Math.PI / 2;
      this.addCartoonOutline(yPlaque, 0.018);
      yPlaque.userData = { targetChapter: 'experience', targetProject: ry.project, label: `Timeline Epoch: ${ry.label}` };
      entranceGroup.add(yPlaque);
      this.clickableObjects.push(yPlaque);
    });

    // 4. Kinetic Counter-Rotating Astrolabe Gimbal Centerpiece (above doorway at y = 4.95)
    const kineticAnchor = new THREE.Group();
    kineticAnchor.position.set(0, 4.95, 0.12);

    const kRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.045, 8, 40), brassMat);
    this.addCartoonOutline(kRing1, 0.015);
    kineticAnchor.add(kRing1);
    this.sanctuaryTimeRings.push({ mesh: kRing1, baseZ: 0, speed: 0.24 });

    const kRing2Group = new THREE.Group();
    const kRing2 = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.036, 8, 36), vermilionMat);
    kRing2Group.add(kRing2);
    [0, Math.PI / 2, Math.PI, -Math.PI / 2].forEach(ang => {
      const pip = new THREE.Mesh(new THREE.OctahedronGeometry(0.085), brassMat);
      pip.position.set(Math.cos(ang) * 0.72, Math.sin(ang) * 0.72, 0);
      kRing2Group.add(pip);
    });
    kineticAnchor.add(kRing2Group);
    this.sanctuaryTimeRings.push({ mesh: kRing2Group, baseZ: 0.35, speed: -0.36 });

    // Central Sun Dial Core & Clock Hand Sweep
    const dialSun = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.08, 16), brassMat);
    dialSun.rotation.x = Math.PI / 2;
    this.addCartoonOutline(dialSun, 0.014);
    kineticAnchor.add(dialSun);

    const clockHandsGroup = new THREE.Group();
    const longHand = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.62, 0.04), darkWoodMat);
    longHand.position.y = 0.28;
    clockHandsGroup.add(longHand);
    const shortHand = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.04), vermilionMat);
    shortHand.position.x = 0.18;
    clockHandsGroup.add(shortHand);
    kineticAnchor.add(clockHandsGroup);
    this.sanctuaryTimeRings.push({ mesh: clockHandsGroup, baseZ: 0.2, speed: -0.18 });
    entranceGroup.add(kineticAnchor);

    // 5. Apex Horizon Timeline Header Plaque ("CHRONOS GATE // 2024–2028")
    const crestCanvas = document.createElement('canvas');
    crestCanvas.width = 512;
    crestCanvas.height = 128;
    const cctx = crestCanvas.getContext('2d');
    cctx.fillStyle = '#181412';
    cctx.fillRect(0, 0, 512, 128);
    cctx.strokeStyle = '#d4af37';
    cctx.lineWidth = 8;
    cctx.strokeRect(6, 6, 500, 116);
    cctx.fillStyle = '#c8102e';
    cctx.fillRect(18, 18, 12, 92);
    cctx.fillStyle = '#fbf6ea';
    cctx.font = 'bold 34px "Georgia", serif';
    cctx.textAlign = 'center';
    cctx.fillText('SANCTUARY TIMELINE', 268, 52);
    cctx.fillStyle = '#d4af37';
    cctx.font = 'bold 22px monospace';
    cctx.fillText('VIT 24–28  ·  RAG 25  ·  ATLAS/IEEE 26', 268, 94);

    const apexSign = new THREE.Mesh(
      new THREE.BoxGeometry(2.65, 0.64, 0.12),
      this.createToonMat({ map: new THREE.CanvasTexture(crestCanvas) })
    );
    apexSign.position.set(0, 6.45, 0.16);
    this.addCartoonOutline(apexSign, 0.02);
    apexSign.userData = { targetChapter: 'experience', targetProject: 'timeline_next', label: 'SANCTUARY TIMELINE: Open Full Career Chronicle' };
    entranceGroup.add(apexSign);
    this.clickableObjects.push(apexSign);

    const sundialGnomon = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.72, 4), brassMat);
    sundialGnomon.position.set(0, 7.08, 0.16);
    sundialGnomon.rotation.x = 0.25;
    this.addCartoonOutline(sundialGnomon, 0.018);
    entranceGroup.add(sundialGnomon);

    // 6. Paired Obsidian & Brass Hourglass Time-Beacons Flanking Entrance (x = ±3.95, z = 1.35)
    const buildHourglassBeacon = (hx, hz, lightIdx) => {
      const hgGroup = new THREE.Group();
      hgGroup.position.set(hx, 0, hz);

      const hBase = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.50, 0.34, 8), monolithStoneMat);
      hBase.position.y = 0.17;
      this.addCartoonOutline(hBase, 0.022);
      hgGroup.add(hBase);

      const hPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 1.05, 8), darkWoodMat);
      hPillar.position.y = 0.86;
      this.addCartoonOutline(hPillar, 0.02);
      hgGroup.add(hPillar);

      const lowerPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.26, 0.10, 8), brassMat);
      lowerPlate.position.y = 1.44;
      this.addCartoonOutline(lowerPlate, 0.016);
      hgGroup.add(lowerPlate);

      const upperPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.10, 8), brassMat);
      upperPlate.position.y = 2.48;
      this.addCartoonOutline(upperPlate, 0.016);
      hgGroup.add(upperPlate);

      // 3 Vertical Brass Cage Struts
      for (let s = 0; s < 3; s++) {
        const ang = (s / 3) * Math.PI * 2;
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.02, 6), brassMat);
        rod.position.set(Math.cos(ang) * 0.30, 1.96, Math.sin(ang) * 0.30);
        hgGroup.add(rod);
      }

      // Pinched Double Glass Hourglass Bulbs & Glowing Amber Sand Core
      const glassMat = new THREE.MeshStandardMaterial({
        color: 0xffefc2,
        roughness: 0.15,
        metalness: 0.1,
        transparent: true,
        opacity: 0.55
      });
      const sandMat = new THREE.MeshBasicMaterial({ color: 0xffc658 });

      const bottomBulb = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.24, 0.45, 12), glassMat);
      bottomBulb.position.y = 1.72;
      hgGroup.add(bottomBulb);
      const topBulb = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.03, 0.45, 12), glassMat);
      topBulb.position.y = 2.20;
      hgGroup.add(topBulb);

      const sandPile = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.28, 10), sandMat);
      sandPile.position.y = 1.64;
      hgGroup.add(sandPile);
      const sandStream = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.42, 6), sandMat);
      sandStream.position.y = 1.92;
      hgGroup.add(sandStream);

      const crownOrb = new THREE.Mesh(new THREE.OctahedronGeometry(0.14), brassMat);
      crownOrb.position.y = 2.68;
      this.addCartoonOutline(crownOrb, 0.016);
      hgGroup.add(crownOrb);

      const beaconLight = new THREE.PointLight(0xffaa33, 1.35, 8.5, 1.5);
      beaconLight.position.y = 1.96;
      hgGroup.add(beaconLight);
      if (lightIdx < 2) this.candleLights.push(beaconLight);

      const hgData = { targetChapter: 'experience', targetProject: 'timeline_next', label: 'Timekeeper Hourglass: Open Career Timeline' };
      bottomBulb.userData = hgData;
      hBase.userData = hgData;
      this.clickableObjects.push(bottomBulb, hBase);
      return hgGroup;
    };
    entranceGroup.add(buildHourglassBeacon(-3.95, 1.35, 0));
    entranceGroup.add(buildHourglassBeacon(3.95, 1.35, 1));

    // Solid Gate Colliders (corridor x = -2.35..+2.35 stays wide open)
    this.addBoxCollider(-3.25, 0, 0.85, 0.55, 0, 4.8);
    this.addBoxCollider(3.25, 0, 0.85, 0.55, 0, 4.8);
    this.addCircleCollider(-3.95, 1.35, 0.48, 0, 2.8);
    this.addCircleCollider(3.95, 1.35, 0.48, 0, 2.8);

    // 7. Recessed Sliding Chrono-Ledger Portal Doors (2022 <-> 2026)
    const doorWidth = 2.15;
    const doorHeight = 4.1;

    const createChronoDoor = (isLeft) => {
      const doorGroup = new THREE.Group();
      const outerFrame = new THREE.Mesh(new THREE.BoxGeometry(doorWidth, doorHeight, 0.09), darkWoodMat);
      outerFrame.castShadow = true;
      this.addCartoonOutline(outerFrame, 0.022);
      doorGroup.add(outerFrame);

      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 1024;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#faf4ea';
      ctx.fillRect(0, 0, 512, 1024);

      // Subtle paper fiber
      ctx.fillStyle = 'rgba(180, 160, 130, 0.22)';
      for (let i = 0; i < 320; i++) {
        ctx.fillRect(Math.random() * 512, Math.random() * 1024, 2, 4);
      }

      // Chrono Ruler Border & Half-Astrolabe Arc Meeting at Center Seam
      ctx.strokeStyle = '#9b7730';
      ctx.lineWidth = 6;
      const cx = isLeft ? 512 : 0;
      ctx.beginPath();
      ctx.arc(cx, 440, 210, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, 440, 155, 0, Math.PI * 2);
      ctx.stroke();

      // Epoch vertical timeline ticks along panel
      ctx.strokeStyle = '#1f1b17';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(256, 110);
      ctx.lineTo(256, 890);
      ctx.stroke();

      const steps = isLeft
        ? [{ y: 200, yr: '2024', txt: 'VIT PUNE' }, { y: 440, yr: '2025', txt: 'PASSION AI' }, { y: 740, yr: 'TALLY', txt: '1/30 FINAL' }]
        : [{ y: 200, yr: 'JAN 26', txt: 'ATLAS AI' }, { y: 440, yr: 'JUN 26', txt: 'IEEE CIS' }, { y: 740, yr: 'EXP 28', txt: 'B.TECH AI' }];
      steps.forEach(st => {
        ctx.fillStyle = '#b91c1c';
        ctx.beginPath();
        ctx.arc(256, st.y, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#181412';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(st.yr, 256, st.y - 36);
        ctx.fillStyle = '#6b6157';
        ctx.font = 'bold 20px monospace';
        ctx.fillText(st.txt, 256, st.y + 44);
      });

      // Vermilion Stamp Seal at Bottom
      ctx.strokeStyle = '#b91c1c';
      ctx.lineWidth = 6;
      ctx.strokeRect(136, 865, 240, 66);
      ctx.fillStyle = '#b91c1c';
      ctx.font = 'bold 24px monospace';
      ctx.fillText(isLeft ? 'TIMELINE' : 'CHRONICLE', 256, 907);

      const paperTex = new THREE.CanvasTexture(canvas);
      const paperMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(doorWidth - 0.14, doorHeight - 0.14),
        new THREE.MeshStandardMaterial({
          map: paperTex,
          roughness: 0.88,
          transparent: true,
          opacity: 0.94,
          side: THREE.DoubleSide
        })
      );
      paperMesh.position.z = 0.012;
      doorGroup.add(paperMesh);

      // Sleek Brass Mullion Bars
      [-doorHeight * 0.28, doorHeight * 0.28].forEach(y => {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(doorWidth - 0.14, 0.035, 0.045), brassMat);
        bar.position.set(0, y, 0.03);
        doorGroup.add(bar);
      });

      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.68, 0.06), vermilionMat);
      handle.position.set(isLeft ? doorWidth / 2 - 0.24 : -doorWidth / 2 + 0.24, 0, 0.055);
      doorGroup.add(handle);

      return doorGroup;
    };

    this.leftDoor = createChronoDoor(true);
    this.leftDoor.position.set(-1.08, 2.18, -0.04);
    this.leftDoor.userData = { isDoor: true, label: 'Enter Chronos Sanctuary Gate' };
    entranceGroup.add(this.leftDoor);

    this.rightDoor = createChronoDoor(false);
    this.rightDoor.position.set(1.08, 2.18, -0.09);
    this.rightDoor.userData = { isDoor: true, label: 'Enter Chronos Sanctuary Gate' };
    entranceGroup.add(this.rightDoor);

    this.clickableObjects.push(this.leftDoor, this.rightDoor);
    this.scene.add(entranceGroup);
  }

  /* ============================================
     CHRONOLOGICAL TIMELINE PROMENADE SPINE (2022 -> NOW)
     Inlaid brass walkway timeline ruler, branch nodes & ascending milestone pylons
     ============================================ */
  buildTimelinePathCorridor() {
    const timelineGroup = new THREE.Group();
    const darkWoodMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('dark') });
    const cedarMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('cedar') });
    const stoneBaseMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('mossy') });
    const monolithMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('monolith') });
    const brassMat = this.createToonMat({ color: 0xd4af37 });
    const copperMat = this.createToonMat({ color: 0xb87333 });

    // 1. Flush Central Inlaid Brass Timeline Spine Track on Cedar Promenade (z = 15.6 -> 1.6)
    const spineBed = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.014, 14.2), monolithMat);
    spineBed.position.set(0, 0.142, 8.6);
    timelineGroup.add(spineBed);

    [-0.14, 0.14].forEach(rx => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.018, 14.2), brassMat);
      rail.position.set(rx, 0.144, 8.6);
      timelineGroup.add(rail);
    });

    // Ruler cross-tick bars along timeline spine (InstancedMesh)
    const tickZs = [];
    for (let z = 15.4; z >= 1.8; z -= 0.56) tickZs.push(z);
    const tickGeo = new THREE.BoxGeometry(0.56, 0.014, 0.04);
    const tickInst = new THREE.InstancedMesh(tickGeo, brassMat, tickZs.length);
    const tDummy = new THREE.Object3D();
    tickZs.forEach((z, idx) => {
      tDummy.position.set(0, 0.143, z);
      tDummy.updateMatrix();
      tickInst.setMatrixAt(idx, tDummy.matrix);
    });
    tickInst.instanceMatrix.needsUpdate = true;
    timelineGroup.add(tickInst);

    // 2. Five Alternating Ascending Epoch Pylons (2024 -> 2025 -> Atlas -> IEEE CIS -> Tally/Archive)
    const milestones = [
      {
        id: 'timeline_2022', year: '24–28', era: 'ACADEMICS',
        title: 'VIT PUNE · CSE (AI/ML)', detail: '9.13 CGPA • Exp. Apr 2028',
        accent: '#0f766e', side: -1, z: 13.8, h: 1.55
      },
      {
        id: 'timeline_2025', year: '2025', era: 'INDUSTRY LEAD',
        title: 'PASSION INFO TECH', detail: 'AI Team Lead • Multi-Text RAG',
        accent: '#0369a1', side: 1, z: 11.1, h: 1.90
      },
      {
        id: 'timeline_2026', year: '2026', era: 'PRODUCTION AI',
        title: 'ATLAS CORPCO · PUNE', detail: 'Alloy & CAD OCR (5–6h Saved)',
        accent: '#b91c1c', side: -1, z: 8.4, h: 2.25
      },
      {
        id: 'timeline_2024', year: 'JUN 26', era: 'CYBER ML LEAD',
        title: 'IEEE CIS · AI TEAM LEAD', detail: '174-Feat PE + 33-Feat Malware',
        accent: '#b45309', side: 1, z: 5.7, h: 2.60
      },
      {
        id: 'timeline_next', year: '1/30', era: 'TALLY FINALIST',
        title: 'CODE BREWERS & STUDIO', detail: 'Jun 2027 Offer • 29+ Repos',
        accent: '#961a14', side: -1, z: 3.0, h: 2.95
      }
    ];

    const createMilestoneCardTexture = (m) => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 264;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#fbf6eb';
      ctx.fillRect(0, 0, 512, 264);
      ctx.strokeStyle = '#1f1b17';
      ctx.lineWidth = 8;
      ctx.strokeRect(6, 6, 500, 252);
      ctx.fillStyle = m.accent;
      ctx.fillRect(10, 10, 492, 54);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 26px monospace';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${m.year} // ${m.era}`, 26, 37);
      ctx.fillStyle = '#181412';
      ctx.font = 'bold 31px "Georgia", serif';
      ctx.fillText(m.title, 26, 120);
      ctx.fillStyle = '#5f554b';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText(m.detail, 26, 170);
      ctx.fillStyle = '#181412';
      ctx.fillRect(26, 204, 210, 38);
      ctx.fillStyle = '#fbf6eb';
      ctx.font = 'bold 17px monospace';
      ctx.fillText('INSPECT ERA ->', 42, 224);
      return new THREE.CanvasTexture(c);
    };

    const createYearBadgeTexture = (year, accent) => {
      const c = document.createElement('canvas');
      c.width = 192;
      c.height = 192;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#1a1614';
      ctx.beginPath();
      ctx.arc(96, 96, 92, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 10;
      ctx.stroke();
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(96, 96, 74, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 52px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(year, 96, 98);
      return new THREE.CanvasTexture(c);
    };

    milestones.forEach((m, idx) => {
      const px = m.side * 2.58;

      // Ground node on spine + horizontal brass branch track linking to pylon base
      const spineNode = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.34, 0.022, 16), brassMat);
      spineNode.position.set(0, 0.148, m.z);
      timelineGroup.add(spineNode);

      const spineCore = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 0.026, 12),
        new THREE.MeshBasicMaterial({ color: m.accent })
      );
      spineCore.position.set(0, 0.15, m.z);
      timelineGroup.add(spineCore);

      const branch = new THREE.Mesh(new THREE.BoxGeometry(2.58, 0.016, 0.075), brassMat);
      branch.position.set(px * 0.5, 0.144, m.z);
      timelineGroup.add(branch);

      // Pylon Assembly
      const pGroup = new THREE.Group();
      pGroup.position.set(px, 0, m.z);

      const pBase = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.50, 0.22, 8), stoneBaseMat);
      pBase.position.y = 0.11;
      pBase.receiveShadow = true;
      this.addCartoonOutline(pBase, 0.02);
      pGroup.add(pBase);

      const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.42, m.h, 0.42), darkWoodMat);
      shaft.position.y = 0.22 + m.h * 0.5;
      shaft.castShadow = true;
      this.addCartoonOutline(shaft, 0.024);
      pGroup.add(shaft);

      // Glowing brass timeline strip facing walkway
      const seam = new THREE.Mesh(new THREE.BoxGeometry(0.06, m.h - 0.16, 0.06), brassMat);
      seam.position.set(-m.side * 0.21, 0.22 + m.h * 0.5, 0.20);
      pGroup.add(seam);

      const capRim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.12, 8), copperMat);
      capRim.position.y = 0.22 + m.h + 0.06;
      this.addCartoonOutline(capRim, 0.016);
      pGroup.add(capRim);

      // Tilted Editorial Time-Card angled smoothly toward South approach visitor
      const cardMount = new THREE.Group();
      cardMount.position.set(-m.side * 0.24, Math.min(1.65, 0.85 + m.h * 0.36), 0.28);
      cardMount.rotation.y = m.side * -0.52;

      const cardBack = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.66, 0.06), darkWoodMat);
      this.addCartoonOutline(cardBack, 0.014);
      cardMount.add(cardBack);

      const cardFace = new THREE.Mesh(
        new THREE.PlaneGeometry(1.18, 0.59),
        new THREE.MeshBasicMaterial({ map: createMilestoneCardTexture(m) })
      );
      cardFace.position.z = 0.036;
      cardMount.add(cardFace);
      pGroup.add(cardMount);

      // Hovering Kinetic Year Finial Crest above pylon cap
      const orbGroup = new THREE.Group();
      const baseOrbY = 0.22 + m.h + 0.44;
      orbGroup.position.set(0, baseOrbY, 0);

      const orbRing = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.032, 6, 20), brassMat);
      orbGroup.add(orbRing);

      const yearDisc = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.28, 0.06, 18),
        this.createToonMat({ map: createYearBadgeTexture(m.year, m.accent) })
      );
      yearDisc.rotation.x = Math.PI / 2;
      orbGroup.add(yearDisc);
      pGroup.add(orbGroup);
      this.timelineOrbNodes.push({ group: orbGroup, ring: orbRing, baseY: baseOrbY, phase: idx * 1.1 });

      const mData = {
        targetChapter: 'experience',
        targetProject: m.id,
        label: `${m.year} // ${m.title}`
      };
      pBase.userData = mData;
      shaft.userData = mData;
      cardBack.userData = mData;
      cardFace.userData = mData;
      yearDisc.userData = mData;
      this.clickableObjects.push(shaft, cardBack, cardFace, yearDisc);

      timelineGroup.add(pGroup);
      this.addCircleCollider(px, m.z, 0.50, 0, m.h + 1.0);
    });

    // 3. Ascending Sloped Trajectory Guide Rails connecting milestones up toward Chronosphere Buttresses
    const leftSlope = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.58, 0.92, 13.8),
      new THREE.Vector3(-2.58, 1.38, 8.4),
      new THREE.Vector3(-2.58, 1.82, 3.0),
      new THREE.Vector3(-2.95, 2.02, 0.35)
    ]);
    const rightSlope = new THREE.CatmullRomCurve3([
      new THREE.Vector3(2.58, 1.15, 11.1),
      new THREE.Vector3(2.58, 1.58, 5.7),
      new THREE.Vector3(2.95, 2.02, 0.35)
    ]);
    [leftSlope, rightSlope].forEach(curve => {
      const beam = new THREE.Mesh(new THREE.TubeGeometry(curve, 18, 0.045, 6, false), brassMat);
      this.addCartoonOutline(beam, 0.012);
      timelineGroup.add(beam);
    });

    this.scene.add(timelineGroup);
  }

  /* ============================================
     ZONE 1: SUKIYA PAVILION, ATELIER DESK & BONSAI (About)
     ============================================ */
  buildAtelierPavilionAndDesk() {
    const atelierGroup = new THREE.Group();
    atelierGroup.position.set(-28, 0, -16);

    const darkCedarMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('dark') });
    const cedarMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('cedar') });
    const vermilionMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('vermilion') });
    const stoneMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('mossy') });
    const roofSlateMat = this.createToonMat({ color: 0xffffff, map: this.getJapaneseRoofTileTexture().map });
    const goldLeafMat = this.createToonMat({ color: 0xd4af37 });
    const ceramicMat = this.createToonMat({ color: 0xfbfbfb });
    const bronzeMat = this.createToonMat({ color: 0x4a3b2c });
    const inkMat = this.createToonMat({ color: 0x0f0e0c });
    const bambooMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonBambooTexture() });

    // 1. Sukiya Pavilion Timber Framework, Outer Engawa Veranda & Irimoya Roof
    const pavilionGroup = new THREE.Group();
    const engawaBase = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.14, 6.4), cedarMat);
    engawaBase.position.set(0, 0.07, 0);
    engawaBase.receiveShadow = true;
    this.addCartoonOutline(engawaBase, 0.024);
    pavilionGroup.add(engawaBase);

    const stepSlab = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.12, 0.7), stoneMat);
    stepSlab.position.set(0.8, 0.06, 3.45);
    stepSlab.receiveShadow = true;
    this.addCartoonOutline(stepSlab, 0.02);
    pavilionGroup.add(stepSlab);

    const pillarPositions = [[-3.4, -2.4], [3.4, -2.4], [-3.4, 2.4], [3.4, 2.4]];
    pillarPositions.forEach(([x, z]) => {
      const pPlinth = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.22, 8), stoneMat);
      pPlinth.position.set(x, 0.25, z);
      pavilionGroup.add(pPlinth);

      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 4.5, 10), darkCedarMat);
      pillar.position.set(x, 2.4, z);
      pillar.castShadow = true;
      this.addCartoonOutline(pillar, 0.025);
      pavilionGroup.add(pillar);
    });

    // Koran Veranda Balustrade Railings (Left & Back edges open to SE camera view)
    const backRail = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.08, 0.1), vermilionMat);
    backRail.position.set(0, 0.82, -2.85);
    this.addCartoonOutline(backRail, 0.018);
    pavilionGroup.add(backRail);
    const leftRail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 5.4), vermilionMat);
    leftRail.position.set(-3.85, 0.82, 0);
    this.addCartoonOutline(leftRail, 0.018);
    pavilionGroup.add(leftRail);
    [[-3.85, -2.85], [-1.9, -2.85], [0, -2.85], [1.9, -2.85], [3.85, -2.85], [-3.85, -0.9], [-3.85, 1.0], [-3.85, 2.7]].forEach(([rx, rz]) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.88, 0.11), darkCedarMat);
      post.position.set(rx, 0.56, rz);
      pavilionGroup.add(post);
      const giboshi = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), goldLeafMat);
      giboshi.position.set(rx, 1.04, rz);
      pavilionGroup.add(giboshi);
    });

    const bBeam = new THREE.Mesh(new THREE.BoxGeometry(7.4, 0.22, 0.22), darkCedarMat);
    bBeam.position.set(0, 4.5, -2.4);
    this.addCartoonOutline(bBeam, 0.024);
    pavilionGroup.add(bBeam);
    const fBeam = new THREE.Mesh(new THREE.BoxGeometry(7.4, 0.22, 0.22), darkCedarMat);
    fBeam.position.set(0, 4.5, 2.4);
    this.addCartoonOutline(fBeam, 0.024);
    pavilionGroup.add(fBeam);
    const lBeam = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 5.2), darkCedarMat);
    lBeam.position.set(-3.4, 4.5, 0);
    this.addCartoonOutline(lBeam, 0.024);
    pavilionGroup.add(lBeam);
    const rBeam = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 5.2), darkCedarMat);
    rBeam.position.set(3.4, 4.5, 0);
    this.addCartoonOutline(rBeam, 0.024);
    pavilionGroup.add(rBeam);

    // Flared Lower Eaves Fascia + Under-Eave Taruki Rafters
    const eavesSkirt = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.14, 6.2), darkCedarMat);
    eavesSkirt.position.set(0, 4.68, 0);
    this.addCartoonOutline(eavesSkirt, 0.024);
    pavilionGroup.add(eavesSkirt);

    const rafterGeo = new THREE.BoxGeometry(0.08, 0.08, 6.5);
    const rafterInst = new THREE.InstancedMesh(rafterGeo, cedarMat, 11);
    const rDummy = new THREE.Object3D();
    for (let i = 0; i < 11; i++) {
      rDummy.position.set(-3.5 + i * 0.7, 4.58, 0);
      rDummy.updateMatrix();
      rafterInst.setMatrixAt(i, rDummy.matrix);
    }
    rafterInst.instanceMatrix.needsUpdate = true;
    pavilionGroup.add(rafterInst);

    const pRoof = new THREE.Mesh(new THREE.ConeGeometry(5.6, 1.55, 4), roofSlateMat);
    pRoof.position.set(0, 5.38, 0);
    pRoof.rotation.y = Math.PI / 4;
    pRoof.scale.set(1.24, 0.85, 1.04);
    pRoof.castShadow = true;
    this.addCartoonOutline(pRoof, 0.036);
    pavilionGroup.add(pRoof);

    // Ridge Beam + Brass Onigawara End Finials & Center Hoju Spire
    const ridgeCap = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.22, 0.34), darkCedarMat);
    ridgeCap.position.set(0, 6.08, 0);
    this.addCartoonOutline(ridgeCap, 0.025);
    pavilionGroup.add(ridgeCap);
    const topHoju = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 10), goldLeafMat);
    topHoju.position.set(0, 6.32, 0);
    this.addCartoonOutline(topHoju, 0.02);
    pavilionGroup.add(topHoju);

    // 2. Hanging Indigo Noren Curtains (暖簾)
    const createNorenPanel = (text, ox) => {
      const nCanvas = document.createElement('canvas');
      nCanvas.width = 128;
      nCanvas.height = 256;
      const nctx = nCanvas.getContext('2d');
      nctx.fillStyle = '#1c2833';
      nctx.fillRect(0, 0, 128, 256);
      nctx.font = 'bold 70px serif';
      nctx.fillStyle = '#fdfefe';
      nctx.textAlign = 'center';
      nctx.fillText(text, 64, 140);

      const nMat = new THREE.MeshStandardMaterial({
        map: new THREE.CanvasTexture(nCanvas),
        roughness: 0.9,
        side: THREE.DoubleSide
      });
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.6), nMat);
      panel.position.set(ox, 3.6, 2.4);
      return panel;
    };

    const norenLeft = createNorenPanel('匠', -0.55);
    const norenRight = createNorenPanel('創', 0.55);
    pavilionGroup.add(norenLeft, norenRight);
    this.norenCurtains.push(norenLeft, norenRight);

    atelierGroup.add(pavilionGroup);

    // 3. AUTHENTIC TATAMI FLOOR (Shūjiki-shiki 祝儀敷き 6-Mat Layout)
    const tatamiPlatform = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.16, 5.2), darkCedarMat);
    tatamiPlatform.position.set(0, 0.16, 0);
    tatamiPlatform.receiveShadow = true;
    this.addCartoonOutline(tatamiPlatform, 0.022);
    atelierGroup.add(tatamiPlatform);

    const tatamiPBR = this.getTatamiTexture();
    const tatamiMatTex = this.createToonMat({
      color: 0xffffff,
      map: tatamiPBR.map
    });
    const heriMat = new THREE.MeshBasicMaterial({ color: 0x162418 });

    const tatamiCoords = [
      { x: -1.75, z: -1.3, w: 3.4, l: 1.7 },
      { x: -1.75, z: 1.3, w: 3.4, l: 1.7 },
      { x: 1.75, z: -1.3, w: 3.4, l: 1.7 },
      { x: 1.75, z: 1.3, w: 3.4, l: 1.7 }
    ];
    tatamiCoords.forEach(t => {
      const matMesh = new THREE.Mesh(new THREE.BoxGeometry(t.w - 0.08, 0.03, t.l - 0.08), tatamiMatTex);
      matMesh.position.set(t.x, 0.25, t.z);
      atelierGroup.add(matMesh);

      const h1 = new THREE.Mesh(new THREE.BoxGeometry(t.w, 0.035, 0.06), heriMat);
      h1.position.set(t.x, 0.255, t.z - t.l / 2 + 0.03);
      atelierGroup.add(h1);
      const h2 = new THREE.Mesh(new THREE.BoxGeometry(t.w, 0.035, 0.06), heriMat);
      h2.position.set(t.x, 0.255, t.z + t.l / 2 - 0.03);
      atelierGroup.add(h2);
    });

    // Cozy Crimson Zabuton Meditation Cushion in front of desk
    const zabuton = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.12, 0.85), vermilionMat);
    zabuton.position.set(0, 0.31, 1.85);
    zabuton.castShadow = true;
    this.addCartoonOutline(zabuton, 0.02);
    atelierGroup.add(zabuton);

    // 4. HANGING KAKEJIKU (掛け軸) SILK CALLIGRAPHY WALL SCROLL
    const kakejikuGroup = new THREE.Group();
    kakejikuGroup.position.set(0, 3.25, -2.26);

    const kCanvas = document.createElement('canvas');
    kCanvas.width = 256;
    kCanvas.height = 512;
    const kctx = kCanvas.getContext('2d');
    kctx.fillStyle = '#2d3748';
    kctx.fillRect(0, 0, 256, 512);
    kctx.strokeStyle = '#d4af37';
    kctx.lineWidth = 4;
    kctx.strokeRect(10, 10, 236, 492);
    kctx.fillStyle = '#faf4e6';
    kctx.fillRect(24, 58, 208, 386);
    kctx.strokeStyle = '#171310';
    kctx.lineWidth = 3;
    kctx.strokeRect(24, 58, 208, 386);
    kctx.fillStyle = '#171310';
    kctx.font = 'bold 30px serif';
    kctx.textAlign = 'center';
    kctx.fillText('虚心坦懐', 128, 118);
    kctx.font = 'bold 15px monospace';
    kctx.fillStyle = '#5a5044';
    kctx.fillText('OPEN-MINDED CRAFT', 128, 150);
    // Bold stylized mountain ink graphic
    kctx.fillStyle = '#334155';
    kctx.beginPath();
    kctx.moveTo(40, 390);
    kctx.lineTo(128, 235);
    kctx.lineTo(216, 390);
    kctx.closePath();
    kctx.fill();
    kctx.lineWidth = 4;
    kctx.strokeStyle = '#171310';
    kctx.stroke();
    kctx.fillStyle = '#f8fafc';
    kctx.beginPath();
    kctx.moveTo(100, 285);
    kctx.lineTo(128, 235);
    kctx.lineTo(156, 285);
    kctx.closePath();
    kctx.fill();
    kctx.fillStyle = '#b91c1c';
    kctx.fillRect(114, 405, 28, 28);

    const kakejikuMat = this.createToonMat({
      map: new THREE.CanvasTexture(kCanvas)
    });
    const kakejiku = new THREE.Mesh(new THREE.BoxGeometry(1.42, 2.8, 0.04), kakejikuMat);
    this.addCartoonOutline(kakejiku, 0.018);
    kakejikuGroup.add(kakejiku);

    const topRoller = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.54, 10), darkCedarMat);
    topRoller.rotation.z = Math.PI / 2;
    topRoller.position.y = 1.4;
    kakejikuGroup.add(topRoller);

    const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.58, 10), darkCedarMat);
    roller.rotation.z = Math.PI / 2;
    roller.position.y = -1.4;
    kakejikuGroup.add(roller);

    atelierGroup.add(kakejikuGroup);

    // 5. 4-Panel Hand-Inked Ukiyo-e Mural Gold Folding Screen (Byōbu 屏風)
    const byobuGroup = new THREE.Group();
    byobuGroup.position.set(0, 0.24, -2.08);
    const panelW = 1.38;
    const panelH = 3.5;

    const byobuCanvas = document.createElement('canvas');
    byobuCanvas.width = 1024;
    byobuCanvas.height = 512;
    const bctx = byobuCanvas.getContext('2d');
    const goldGrad = bctx.createLinearGradient(0, 0, 0, 512);
    goldGrad.addColorStop(0, '#f6d878');
    goldGrad.addColorStop(0.55, '#e8bc4a');
    goldGrad.addColorStop(1, '#c9932c');
    bctx.fillStyle = goldGrad;
    bctx.fillRect(0, 0, 1024, 512);

    // Gold leaf grid seams
    bctx.strokeStyle = 'rgba(130, 88, 16, 0.25)';
    bctx.lineWidth = 2;
    for (let x = 0; x < 1024; x += 64) {
      bctx.beginPath(); bctx.moveTo(x, 0); bctx.lineTo(x, 512); bctx.stroke();
    }
    for (let y = 0; y < 512; y += 64) {
      bctx.beginPath(); bctx.moveTo(0, y); bctx.lineTo(1024, y); bctx.stroke();
    }
    // Stylized red sun & Fuji wave silhouette in cartoon ink
    bctx.fillStyle = '#c81e1e';
    bctx.beginPath();
    bctx.arc(512, 170, 58, 0, Math.PI * 2);
    bctx.fill();
    bctx.lineWidth = 5;
    bctx.strokeStyle = '#171310';
    bctx.stroke();

    bctx.fillStyle = '#2d3748';
    bctx.beginPath();
    bctx.moveTo(220, 480);
    bctx.quadraticCurveTo(430, 380, 512, 230);
    bctx.quadraticCurveTo(594, 380, 804, 480);
    bctx.closePath();
    bctx.fill();
    bctx.stroke();

    // Drifting golden cream cloud banks with bold comic outlines
    bctx.fillStyle = '#fef3c7';
    [[160, 140, 110, 30], [820, 120, 130, 34], [260, 310, 95, 24], [760, 290, 105, 26]].forEach(([cx, cy, rx, ry]) => {
      bctx.beginPath();
      bctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      bctx.fill();
      bctx.lineWidth = 4;
      bctx.strokeStyle = '#171310';
      bctx.stroke();
    });
    // Framing lacquer panel borders on canvas
    bctx.strokeStyle = '#1a1410';
    bctx.lineWidth = 12;
    for (let p = 0; p < 4; p++) {
      bctx.strokeRect(p * 256 + 4, 4, 248, 504);
    }

    const fullByobuTex = new THREE.CanvasTexture(byobuCanvas);
    for (let i = 0; i < 4; i++) {
      const pTex = fullByobuTex.clone();
      pTex.needsUpdate = true;
      pTex.repeat.set(0.25, 1);
      pTex.offset.set(i * 0.25, 0);
      const pMat = this.createToonMat({ color: 0xffffff, map: pTex });

      const angle = (i % 2 === 0 ? 1 : -1) * 0.16;
      const panel = new THREE.Mesh(new THREE.BoxGeometry(panelW, panelH, 0.05), pMat);
      panel.position.set(-2.05 + (i * panelW * 0.96), panelH / 2, 0);
      panel.rotation.y = angle;
      panel.castShadow = true;
      this.addCartoonOutline(panel, 0.018);
      byobuGroup.add(panel);
    }
    atelierGroup.add(byobuGroup);

    // 6. Cedar Desk Top & Legs
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.18, 2.6), cedarMat);
    deskTop.position.set(0, 1.4, 0);
    deskTop.castShadow = true;
    deskTop.receiveShadow = true;
    this.addCartoonOutline(deskTop, 0.022);
    atelierGroup.add(deskTop);

    const legGeo = new THREE.BoxGeometry(0.18, 1.35, 0.18);
    [[-2.2, -1.1], [2.2, -1.1], [-2.2, 1.1], [2.2, 1.1]].forEach(([x, z]) => {
      const leg = new THREE.Mesh(legGeo, darkCedarMat);
      leg.position.set(x, 0.72, z);
      this.addCartoonOutline(leg, 0.018);
      atelierGroup.add(leg);
    });

    // 7. SUB-SECTION 1 (WHO I AM // 概要): Unrolled Washi Scroll with Philosophy Calligraphy
    const scrollCanvas = document.createElement('canvas');
    scrollCanvas.width = 512;
    scrollCanvas.height = 256;
    const sctx = scrollCanvas.getContext('2d');
    sctx.fillStyle = '#f8f2e4';
    sctx.fillRect(0, 0, 512, 256);
    sctx.strokeStyle = '#c5ba8e';
    sctx.lineWidth = 6;
    sctx.strokeRect(8, 8, 496, 240);
    sctx.font = 'bold 34px serif';
    sctx.fillStyle = '#1c1916';
    sctx.fillText('知行合一 // WHO I AM', 32, 60);
    sctx.font = 'bold 22px serif';
    sctx.fillStyle = '#4a423a';
    sctx.fillText('Profile Summary & Systems Philosophy', 32, 104);
    sctx.font = '18px monospace';
    sctx.fillStyle = '#6a6052';
    sctx.fillText('VIT Pune CSE (AI & ML) // Nihar Mehakare', 32, 145);
    sctx.fillStyle = '#961a14';
    sctx.font = 'bold 20px serif';
    sctx.fillText('【印】EXPLORE WHO I AM // 概要を読む →', 32, 205);

    const scrollMesh = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.02, 1.5), new THREE.MeshStandardMaterial({
      map: new THREE.CanvasTexture(scrollCanvas),
      roughness: 0.88
    }));
    scrollMesh.position.set(0, 1.5, 0.1);
    scrollMesh.userData = { targetChapter: 'about', subSection: 'journal-sec-1', label: 'Who I Am (Profile & Philosophy)' };
    atelierGroup.add(scrollMesh);
    this.clickableObjects.push(scrollMesh);

    // Brass Paperweights (Bunchin 文鎮)
    const bunchinMat = new THREE.MeshStandardMaterial({ color: 0xcca033, metalness: 0.9, roughness: 0.2 });
    [-0.65, 0.65].forEach(oz => {
      const bunchin = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.03, 0.08), bunchinMat);
      bunchin.position.set(0, 1.52, 0.1 + oz);
      atelierGroup.add(bunchin);
    });

    // 8. SUB-SECTION 2 (SKILLS ARSENAL // 技能): Katana-kake / Weapon & Scroll Stand (刀掛け・巻物棚)
    const skillsRackGroup = new THREE.Group();
    skillsRackGroup.position.set(-2.6, 0.17, 0.4);
    skillsRackGroup.rotation.y = 0.22;

    // Upright curved lacquer stands
    const rackWoodMat = new THREE.MeshStandardMaterial({ color: 0x221812, roughness: 0.6, metalness: 0.1 });
    const rackBase = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, 0.6), rackWoodMat);
    skillsRackGroup.add(rackBase);

    [-0.55, 0.55].forEach(ox => {
      const armCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(ox, 0.04, -0.15),
        new THREE.Vector3(ox, 0.45, 0),
        new THREE.Vector3(ox, 0.95, -0.05),
        new THREE.Vector3(ox, 1.35, -0.18)
      ]);
      const arm = new THREE.Mesh(new THREE.TubeGeometry(armCurve, 16, 0.045, 6, false), rackWoodMat);
      arm.castShadow = true;
      skillsRackGroup.add(arm);
    });

    // 3 Tiered Glowing Scroll Canisters (Languages, AI/ML, Backend & Cloud)
    const scrollTiers = [
      { y: 0.45, z: 0.04, color: 0xd4af37, label: 'LANGUAGES: Java · Python · SQL · C++', cap: 0xd4af37 },
      { y: 0.85, z: -0.02, color: 0xa82820, label: 'AI & ML: PyTorch · RAG · LLMs · Vision', cap: 0xa82820 },
      { y: 1.25, z: -0.12, color: 0x2a9d8f, label: 'SYSTEMS: Spring Boot · Solana · Cloud', cap: 0x2a9d8f }
    ];

    scrollTiers.forEach((tier) => {
      const tubeMat = new THREE.MeshStandardMaterial({ color: 0x1a1614, roughness: 0.3, metalness: 0.2 });
      const capMat = new THREE.MeshStandardMaterial({ color: tier.cap, roughness: 0.35, metalness: 0.8 });
      const bandMat = new THREE.MeshBasicMaterial({ color: tier.color });

      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 1.45, 12), tubeMat);
      tube.rotation.z = Math.PI / 2;
      tube.position.set(0, tier.y, tier.z);
      skillsRackGroup.add(tube);

      [-0.72, 0.72].forEach(cx => {
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.08, 12), capMat);
        cap.rotation.z = Math.PI / 2;
        cap.position.set(cx, tier.y, tier.z);
        skillsRackGroup.add(cap);
      });

      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.22, 12), bandMat);
      band.rotation.z = Math.PI / 2;
      band.position.set(0, tier.y, tier.z);
      skillsRackGroup.add(band);
    });

    // Washi Calligraphy Plaque for Skills Stand
    const rackCanvas = document.createElement('canvas');
    rackCanvas.width = 256;
    rackCanvas.height = 96;
    const rctx = rackCanvas.getContext('2d');
    rctx.fillStyle = '#f8f2e4';
    rctx.fillRect(0, 0, 256, 96);
    rctx.strokeStyle = '#961a14';
    rctx.lineWidth = 4;
    rctx.strokeRect(4, 4, 248, 88);
    rctx.fillStyle = '#1c1916';
    rctx.font = 'bold 28px serif';
    rctx.textAlign = 'center';
    rctx.fillText('技能 // SKILLS ARSENAL', 128, 42);
    rctx.font = 'bold 14px monospace';
    rctx.fillStyle = '#961a14';
    rctx.fillText('CLICK TO INSPECT MATRIX [ ↗ ]', 128, 72);

    const rackSignMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.85, 0.32),
      new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(rackCanvas), roughness: 0.9 })
    );
    rackSignMesh.position.set(0, 1.55, -0.15);
    skillsRackGroup.add(rackSignMesh);

    skillsRackGroup.userData = {
      targetChapter: 'about',
      subSection: 'journal-sec-3',
      label: 'Skills Arsenal (Languages, AI & Systems)'
    };
    atelierGroup.add(skillsRackGroup);
    this.clickableObjects.push(rackSignMesh, rackBase);

    // 9. SUB-SECTION 3 (ACADEMICS & EDUCATION // 学歴): Tokonoma Alcove Diploma Stele (床の間・免状座)
    const eduAlcoveGroup = new THREE.Group();
    eduAlcoveGroup.position.set(2.5, 0.17, -1.8);
    eduAlcoveGroup.rotation.y = -0.32;

    // Raised polished cedar dais
    const daisMat = new THREE.MeshStandardMaterial({ color: 0x2e2017, roughness: 0.7 });
    const dais = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.16, 1.1), daisMat);
    dais.position.y = 0.08;
    dais.receiveShadow = true;
    eduAlcoveGroup.add(dais);

    // Granite & Gold Leaf Diploma Tablet
    const eduCanvas = document.createElement('canvas');
    eduCanvas.width = 256;
    eduCanvas.height = 340;
    const ectx = eduCanvas.getContext('2d');
    ectx.fillStyle = '#1d1916';
    ectx.fillRect(0, 0, 256, 340);
    ectx.strokeStyle = '#d4af37';
    ectx.lineWidth = 6;
    ectx.strokeRect(8, 8, 240, 324);
    ectx.fillStyle = '#d4af37';
    ectx.font = 'bold 30px serif';
    ectx.textAlign = 'center';
    ectx.fillText('学歴 // CREDENTIALS', 128, 56);
    ectx.fillStyle = '#ffffff';
    ectx.font = 'bold 18px serif';
    ectx.fillText('VIT PUNE', 128, 105);
    ectx.font = '14px serif';
    ectx.fillStyle = '#c5ba8e';
    ectx.fillText('B.Tech CSE (AI & ML)', 128, 138);
    ectx.font = 'bold 22px monospace';
    ectx.fillStyle = '#ffcc00';
    ectx.fillText('9.13 CGPA', 128, 195);
    ectx.font = '13px monospace';
    ectx.fillStyle = '#9e9585';
    ectx.fillText('TOP PERCENTILE', 128, 225);
    ectx.fillStyle = '#961a14';
    ectx.font = 'bold 22px serif';
    ectx.fillText('【優等免状】', 128, 280);

    const eduTablet = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 1.35, 0.08),
      new THREE.MeshStandardMaterial({
        map: new THREE.CanvasTexture(eduCanvas),
        roughness: 0.4,
        metalness: 0.3
      })
    );
    eduTablet.position.set(0, 0.82, 0);
    eduTablet.castShadow = true;
    eduAlcoveGroup.add(eduTablet);

    // Celadon porcelain vase with cherry blossom branch
    const vaseMat = new THREE.MeshStandardMaterial({ color: 0x81b29a, roughness: 0.2, metalness: 0.1 });
    const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.08, 0.45, 12), vaseMat);
    vase.position.set(0.55, 0.38, 0.25);
    eduAlcoveGroup.add(vase);

    const branchCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.55, 0.6, 0.25),
      new THREE.Vector3(0.68, 0.95, 0.3),
      new THREE.Vector3(0.6, 1.25, 0.22)
    ]);
    const branch = new THREE.Mesh(new THREE.TubeGeometry(branchCurve, 10, 0.02, 6, false), darkCedarMat);
    eduAlcoveGroup.add(branch);

    const blossomMat = new THREE.MeshStandardMaterial({ color: 0xf2a7b3, roughness: 0.8 });
    [[0.68, 0.95, 0.3], [0.6, 1.25, 0.22], [0.64, 1.1, 0.26]].forEach(([bx, by, bz]) => {
      const blo = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), blossomMat);
      blo.position.set(bx, by, bz);
      eduAlcoveGroup.add(blo);
    });

    eduAlcoveGroup.userData = {
      targetChapter: 'about',
      subSection: 'journal-sec-2',
      label: 'Academic Credentials (VIT Pune 9.13 CGPA)'
    };
    atelierGroup.add(eduAlcoveGroup);
    this.clickableObjects.push(eduTablet, dais);

    // 10. SUB-SECTION 4 (LEADERSHIP & MANIFESTO // 理念): Artisan Bronze Hanko Seal Pedestal (印章台・理念碑)
    const manifestoPedestal = new THREE.Group();
    manifestoPedestal.position.set(2.4, 0.17, 0.8);
    manifestoPedestal.rotation.y = -0.25;

    // Octagonal red lacquer pedestal
    const pedestalMat = new THREE.MeshStandardMaterial({ color: 0x781216, roughness: 0.35, metalness: 0.2 });
    const pedCol = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 1.05, 8), pedestalMat);
    pedCol.position.y = 0.525;
    pedCol.castShadow = true;
    manifestoPedestal.add(pedCol);

    // Sculpted Bronze Hanko artisan seal stamp (印)
    const hankoGeo = new THREE.CylinderGeometry(0.14, 0.16, 0.4, 8);
    const hankoMesh = new THREE.Mesh(hankoGeo, bronzeMat);
    hankoMesh.position.set(0, 1.25, 0);
    hankoMesh.castShadow = true;
    manifestoPedestal.add(hankoMesh);

    // Silk cushion under seal
    const cushionMat = new THREE.MeshStandardMaterial({ color: 0xcca033, roughness: 0.75 });
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.06, 0.45), cushionMat);
    cushion.position.set(0, 1.07, 0);
    manifestoPedestal.add(cushion);

    // Inscribed Washi Tablet with Leadership & Manifesto
    const manCanvas = document.createElement('canvas');
    manCanvas.width = 256;
    manCanvas.height = 160;
    const mctx = manCanvas.getContext('2d');
    mctx.fillStyle = '#f8f2e4';
    mctx.fillRect(0, 0, 256, 160);
    mctx.strokeStyle = '#961a14';
    mctx.lineWidth = 4;
    mctx.strokeRect(4, 4, 248, 152);
    mctx.fillStyle = '#1c1916';
    mctx.font = 'bold 22px serif';
    mctx.textAlign = 'center';
    mctx.fillText('統率・理念 // LEADERSHIP', 128, 38);
    mctx.font = '14px serif';
    mctx.fillStyle = '#4a423a';
    mctx.fillText('Tally Finalist (1/30) · IEEE CIS Lead', 128, 72);
    mctx.fillText('GedIT & Abhivriddhi Leadership', 128, 102);
    mctx.font = 'bold 13px monospace';
    mctx.fillStyle = '#961a14';
    mctx.fillText('READ MANIFESTO [ ↗ ]', 128, 138);

    const manSignMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.75, 0.48),
      new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(manCanvas), roughness: 0.9 })
    );
    manSignMesh.position.set(0, 0.58, 0.49);
    manifestoPedestal.add(manSignMesh);

    // Eternal warm oil lamp flame light
    const lampLight = new THREE.PointLight(0xffa834, 1.2, 5, 1.5);
    lampLight.position.set(0, 1.5, 0);
    manifestoPedestal.add(lampLight);
    this.candleLights.push(lampLight);

    manifestoPedestal.userData = {
      targetChapter: 'about',
      subSection: 'journal-sec-4',
      label: 'Leadership & Honors (Tally Finalist & AI Lead)'
    };
    atelierGroup.add(manifestoPedestal);
    this.clickableObjects.push(manSignMesh, hankoMesh);

    // 11. Miniature Pine Bonsai Tree in Glazed Ceramic Bowl
    const bonsaiGroup = new THREE.Group();
    bonsaiGroup.position.set(1.6, 1.5, -0.6);

    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.32, 0.2, 16), ceramicMat);
    pot.position.y = 0.1;
    this.addCartoonOutline(pot, 0.018);
    bonsaiGroup.add(pot);

    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.2, 0),
      new THREE.Vector3(-0.15, 0.6, 0.1),
      new THREE.Vector3(0.18, 1.0, -0.05),
      new THREE.Vector3(0.05, 1.35, 0)
    ]);
    const trunkMesh = new THREE.Mesh(new THREE.TubeGeometry(trunkCurve, 20, 0.065, 8, false), darkCedarMat);
    this.addCartoonOutline(trunkMesh, 0.016);
    bonsaiGroup.add(trunkMesh);

    const pineGreenMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonFoliageTexture('pine') });
    const foliageCoords = [[-0.2, 0.85, 0.12, 0.28], [0.25, 1.1, -0.08, 0.34], [0.05, 1.45, 0, 0.42]];
    foliageCoords.forEach(([x, y, z, rad]) => {
      const foliage = new THREE.Mesh(new THREE.SphereGeometry(rad, 12, 8), pineGreenMat);
      foliage.scale.set(1.4, 0.6, 1.2);
      foliage.position.set(x, y, z);
      this.addCartoonOutline(foliage, 0.02);
      bonsaiGroup.add(foliage);
    });
    bonsaiGroup.userData = { targetChapter: 'about', subSection: 'journal-sec-1', label: 'Inspect Bonsai & Philosophy' };
    atelierGroup.add(bonsaiGroup);
    this.clickableObjects.push(bonsaiGroup);

    // 12. Ceramic Brush Rest (Fudeoki), Fude Brush, Suzuri Inkstone & Vermilion Nikuchi Seal Box
    const rest = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.5, 3), ceramicMat);
    rest.rotation.z = Math.PI / 2;
    rest.position.set(-0.9, 1.54, 0.7);
    this.addCartoonOutline(rest, 0.014);
    atelierGroup.add(rest);

    const brush = new THREE.Group();
    brush.position.set(-0.9, 1.58, 0.7);
    const brushHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.7, 8), bambooMat);
    brushHandle.rotation.x = Math.PI / 2;
    brush.add(brushHandle);
    const brushTip = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.12, 8), inkMat);
    brushTip.rotation.x = -Math.PI / 2;
    brushTip.position.z = 0.4;
    brush.add(brushTip);
    atelierGroup.add(brush);

    const suzuri = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.08, 0.85), inkMat);
    suzuri.position.set(-1.2, 1.53, 0.35);
    this.addCartoonOutline(suzuri, 0.015);
    atelierGroup.add(suzuri);

    const nikuchi = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 12), vermilionMat);
    nikuchi.position.set(-1.35, 1.52, -0.2);
    this.addCartoonOutline(nikuchi, 0.014);
    atelierGroup.add(nikuchi);

    // Bronze Incense Burner (Kōro 香炉) with Pierced Lid
    const koro = new THREE.Group();
    koro.position.set(-1.7, 1.5, 0.7);
    const koroBowl = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 8), bronzeMat);
    koroBowl.position.y = 0.1;
    this.addCartoonOutline(koroBowl, 0.015);
    koro.add(koroBowl);
    const koroLid = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.06, 12), bronzeMat);
    koroLid.position.y = 0.24;
    koro.add(koroLid);
    atelierGroup.add(koro);

    // Ceramic Matcha Teacup (Chawan) & Bamboo Whisk (Chasen)
    const teacup = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.10, 0.18, 12), ceramicMat);
    teacup.position.set(0.9, 1.58, 0.7);
    this.addCartoonOutline(teacup, 0.015);
    atelierGroup.add(teacup);

    const matchaLiquid = new THREE.Mesh(new THREE.CircleGeometry(0.12, 12), new THREE.MeshBasicMaterial({ color: 0x4a7c2a }));
    matchaLiquid.rotation.x = -Math.PI / 2;
    matchaLiquid.position.set(0.9, 1.66, 0.7);
    atelierGroup.add(matchaLiquid);

    const chasen = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.14, 8), bambooMat);
    chasen.position.set(1.15, 1.58, 0.75);
    atelierGroup.add(chasen);

    // Slatted Cedar-Frame Andon Table Lantern (replacing blocky cube)
    const andonGroup = new THREE.Group();
    andonGroup.position.set(-1.85, 1.5, -0.7);

    const andonBase = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.08, 0.62), darkCedarMat);
    andonBase.position.y = 0.04;
    this.addCartoonOutline(andonBase, 0.016);
    andonGroup.add(andonBase);

    const andonCore = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.88, 12), new THREE.MeshBasicMaterial({ color: 0xffe49c }));
    andonCore.position.y = 0.52;
    andonGroup.add(andonCore);

    [[-0.26, -0.26], [0.26, -0.26], [-0.26, 0.26], [0.26, 0.26]].forEach(([ax, az]) => {
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.96, 0.055), darkCedarMat);
      st.position.set(ax, 0.56, az);
      this.addCartoonOutline(st, 0.012);
      andonGroup.add(st);
    });
    [0.42, 0.76, 1.04].forEach(ry => {
      const collar = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.04, 0.58), darkCedarMat);
      collar.position.y = ry;
      andonGroup.add(collar);
    });
    const andonHalo = this.createGlowHalo(0xffaa33, 1.35, 0.45);
    andonHalo.position.set(0, 0.55, 0);
    andonGroup.add(andonHalo);
    atelierGroup.add(andonGroup);

    const andonLight = new THREE.PointLight(0xff9922, 1.5, 7, 1.4);
    andonLight.position.set(-1.85, 2.05, -0.7);
    atelierGroup.add(andonLight);
    this.candleLights.push(andonLight);

    // 13. Floating 3D Kanji Sculptures (`知`, `創`, `道`, `技`)
    const kanjiChars = ['知', '創', '道', '技'];
    kanjiChars.forEach((k, idx) => {
      const canvas = document.createElement('canvas');
      canvas.width = 128;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      ctx.font = 'bold 76px serif';
      ctx.fillStyle = '#961a14';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(k, 64, 64);

      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(canvas), transparent: true, opacity: 0.9 }));
      sprite.position.set(-1.5 + (idx * 1.0), 2.8 + (idx % 2 * 0.3), -0.2);
      sprite.scale.set(0.85, 0.85, 1);
      atelierGroup.add(sprite);
      this.floatingKanjis.push(sprite);
    });

    [[-3.4, -2.4], [3.4, -2.4], [-3.4, 2.4], [3.4, 2.4]].forEach(([px, pz]) => {
      this.addCircleCollider(-28 + px, -16 + pz, 0.26, 0.1, 4.8);
    });
    this.addBoxCollider(-28, -18.85, 3.6, 0.16, 0.1, 1.25);
    this.addBoxCollider(-31.85, -16, 0.16, 2.7, 0.1, 1.25);
    this.addBoxCollider(-28, -18.1, 2.8, 0.22, 0.2, 3.8);
    this.addBoxCollider(-28, -16, 2.45, 1.32, 0.2, 2.2);
    this.addCircleCollider(-30.6, -15.6, 0.82, 0.2, 2.0);
    this.addBoxCollider(-25.5, -17.8, 0.85, 0.6, 0.2, 2.2);
    this.addCircleCollider(-25.6, -15.2, 0.55, 0.2, 2.0);

    this.scene.add(atelierGroup);
  }

  /* ============================================
     ZONE 2: HANGING CLOTHESLINE BLUEPRINT GALLERY (Projects)
     ============================================ */
  buildClotheslineGallery() {
    const galleryGroup = new THREE.Group();
    galleryGroup.position.set(28, 0, -16);

    const woodMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('cedar') });
    const darkWoodMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('dark') });
    const vermilionMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('vermilion') });
    const stoneMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('mossy') });
    const roofSlateMat = this.createToonMat({ color: 0xffffff, map: this.getJapaneseRoofTileTexture().map });
    const pegMat = this.createToonMat({ color: 0xc49a45 });
    const ribbonMat = this.createToonMat({ color: 0x961a14, side: THREE.DoubleSide });

    // 0. Open-Air Architect's Gallery Platform, Stone Curb & Entry Step
    const curbBase = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.16, 4.6), stoneMat);
    curbBase.position.set(0, 0.08, -0.2);
    curbBase.receiveShadow = true;
    this.addCartoonOutline(curbBase, 0.025);
    galleryGroup.add(curbBase);

    const deckPlankGeo = new THREE.BoxGeometry(0.42, 0.06, 4.2);
    const deckInst = new THREE.InstancedMesh(deckPlankGeo, woodMat, 22);
    deckInst.receiveShadow = true;
    const dDummy = new THREE.Object3D();
    for (let i = 0; i < 22; i++) {
      dDummy.position.set(-4.62 + i * 0.44, 0.19, -0.2);
      dDummy.updateMatrix();
      deckInst.setMatrixAt(i, dDummy.matrix);
    }
    deckInst.instanceMatrix.needsUpdate = true;
    deckInst.frustumCulled = false;
    galleryGroup.add(deckInst);
    this.addInstancedOutline(deckInst, galleryGroup, 0.016);

    const entryStep = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.1, 0.65), stoneMat);
    entryStep.position.set(-1.2, 0.05, 2.35);
    entryStep.receiveShadow = true;
    this.addCartoonOutline(entryStep, 0.02);
    galleryGroup.add(entryStep);

    // 1. Two Carved Upright Masts on Granite Plinths + Pergola Shelter Canopy
    const mastGeo = new THREE.CylinderGeometry(0.14, 0.18, 4.95, 12);
    const plinthGeo = new THREE.CylinderGeometry(0.32, 0.4, 0.34, 8);
    [-4.5, 4.5].forEach((mx) => {
      const mPlinth = new THREE.Mesh(plinthGeo, stoneMat);
      mPlinth.position.set(mx, 0.35, 0);
      this.addCartoonOutline(mPlinth, 0.022);
      galleryGroup.add(mPlinth);

      const mast = new THREE.Mesh(mastGeo, darkWoodMat);
      mast.position.set(mx, 2.65, 0);
      mast.castShadow = true;
      this.addCartoonOutline(mast, 0.026);
      galleryGroup.add(mast);

      // Horizontal Pergola Cantilever Arm & Knee Brace
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 2.1), darkWoodMat);
      arm.position.set(mx, 4.95, -0.1);
      this.addCartoonOutline(arm, 0.02);
      galleryGroup.add(arm);
    });

    // Overhead Gallery Tie Beam & Protective Kawara Shelter Canopy (above y=4.65 so blueprints stay clear)
    const topTieBeam = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.2, 0.22), darkWoodMat);
    topTieBeam.position.set(0, 4.88, 0);
    this.addCartoonOutline(topTieBeam, 0.024);
    galleryGroup.add(topTieBeam);

    const pergolaRidge = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.18, 1.85), roofSlateMat);
    pergolaRidge.position.set(0, 5.15, -0.1);
    pergolaRidge.castShadow = true;
    this.addCartoonOutline(pergolaRidge, 0.028);
    galleryGroup.add(pergolaRidge);

    const rafterInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.1, 2.1), woodMat, 11);
    for (let i = 0; i < 11; i++) {
      dDummy.position.set(-4.0 + i * 0.8, 5.02, -0.1);
      dDummy.updateMatrix();
      rafterInst.setMatrixAt(i, dDummy.matrix);
    }
    rafterInst.instanceMatrix.needsUpdate = true;
    galleryGroup.add(rafterInst);

    // Carved Header Signboard above Catenary Rope (`画廊 // ARCHITECTURAL ARCHIVE`)
    const gHeadCanvas = document.createElement('canvas');
    gHeadCanvas.width = 512;
    gHeadCanvas.height = 96;
    const ghctx = gHeadCanvas.getContext('2d');
    ghctx.fillStyle = '#1d1814';
    ghctx.fillRect(0, 0, 512, 96);
    ghctx.strokeStyle = '#d4af37';
    ghctx.lineWidth = 6;
    ghctx.strokeRect(5, 5, 502, 86);
    ghctx.fillStyle = '#faf4e6';
    ghctx.font = 'bold 34px serif';
    ghctx.textAlign = 'center';
    ghctx.textBaseline = 'middle';
    ghctx.fillText('画廊 // BLUEPRINT PAVILION', 256, 48);
    const gHeader = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.56, 0.1),
      this.createToonMat({ map: new THREE.CanvasTexture(gHeadCanvas) })
    );
    gHeader.position.set(0, 4.66, 0.14);
    this.addCartoonOutline(gHeader, 0.02);
    galleryGroup.add(gHeader);

    // Fluttering Vermilion Silk Ribbons & Twin Hanging Chōchin Paper Lanterns
    const createRibbon = (x, y) => {
      const rib = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.85), ribbonMat);
      rib.position.set(x, y, 0.18);
      galleryGroup.add(rib);
      this.ribbons.push(rib);
    };
    createRibbon(-4.5, 4.0);
    createRibbon(4.5, 4.0);

    [-4.5, 4.5].forEach((lx) => {
      const lGroup = new THREE.Group();
      lGroup.position.set(lx, 4.35, 0.45);
      const chochin = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.27, 0.72, 12), new THREE.MeshBasicMaterial({ color: 0xffe4a8 }));
      this.addCartoonOutline(chochin, 0.018);
      lGroup.add(chochin);

      [-0.38, 0.38].forEach(cy => {
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.06, 12), darkWoodMat);
        cap.position.y = cy;
        lGroup.add(cap);
      });
      const halo = this.createGlowHalo(0xffaa44, 1.35, 0.44);
      lGroup.add(halo);
      galleryGroup.add(lGroup);
    });

    // Architectural Display Props below the rope (Left Scroll Basket + Back Bench + Right Wireframe Maquette)
    const basket = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.26, 0.62, 10), vermilionMat);
    basket.position.set(-3.75, 0.52, -0.75);
    this.addCartoonOutline(basket, 0.02);
    galleryGroup.add(basket);
    [[-0.08, -0.06], [0.1, 0.04], [-0.02, 0.12]].forEach(([ox, oz], ri) => {
      const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.88, 8), this.createToonMat({ color: 0xfbf4e4 }));
      roll.position.set(-3.75 + ox, 0.68, -0.75 + oz);
      roll.rotation.z = (ri - 1) * 0.14;
      this.addCartoonOutline(roll, 0.012);
      galleryGroup.add(roll);
    });

    const bench = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.1, 0.68), woodMat);
    bench.position.set(0, 0.65, -1.55);
    this.addCartoonOutline(bench, 0.02);
    galleryGroup.add(bench);
    [-1.0, 1.0].forEach(bx => {
      const bLeg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.42, 0.52), darkWoodMat);
      bLeg.position.set(bx, 0.42, -1.55);
      galleryGroup.add(bLeg);
    });

    const maqPedestal = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.85, 0.75), stoneMat);
    maqPedestal.position.set(3.45, 0.62, -1.25);
    this.addCartoonOutline(maqPedestal, 0.022);
    galleryGroup.add(maqPedestal);
    const maquette = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.MeshBasicMaterial({ color: 0x961a14, wireframe: true })
    );
    maquette.position.set(3.45, 1.42, -1.25);
    maquette.rotation.set(0.35, 0.5, 0);
    galleryGroup.add(maquette);

    // 2. Catenary Sagging Rope Curve
    const ropeCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-4.5, 4.2, 0),
      new THREE.Vector3(0, 3.4, 0),
      new THREE.Vector3(4.5, 4.2, 0)
    );
    const ropeGeo = new THREE.TubeGeometry(ropeCurve, 40, 0.026, 8, false);
    const ropeMesh = new THREE.Mesh(ropeGeo, this.createToonMat({ color: 0xd8c29d }));
    galleryGroup.add(ropeMesh);

    // 3. 4 Detailed Architectural Blueprints with Bold Comic Ink Frames & Schematics
    const projects = [
      { id: 'architech', num: 'PRJ_01', title: 'ARCHITECH', desc: 'AST Graph + MCP Server', kanji: '構' },
      { id: 'cpcnt', num: 'PRJ_02', title: 'SDN DEFENSE', desc: 'OpenFlow + EWMA + EmPay', kanji: '盾' },
      { id: 'agrisaksham', num: 'PRJ_03', title: 'AGRISAKHSHAM', desc: 'TensorFlow + Voice AI', kanji: '農' },
      { id: 'eventix', num: 'PRJ_04', title: 'EVENTIX + WEB3', desc: 'Solana Anti-Scalping', kanji: '券' }
    ];

    projects.forEach((prj, i) => {
      const u = (i + 1) / 5;
      const pointOnRope = ropeCurve.getPoint(u);

      const canvasGroup = new THREE.Group();
      canvasGroup.position.copy(pointOnRope);

      // Wooden Clothespins (2 clips per sheet)
      [-0.35, 0.35].forEach(ox => {
        const peg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.2, 0.08), pegMat);
        peg.position.set(ox, 0, 0);
        this.addCartoonOutline(peg, 0.012);
        canvasGroup.add(peg);
      });

      // Canvas Texture Rendering Blueprint Drawing
      const c = document.createElement('canvas');
      c.width = 384;
      c.height = 512;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#faf6ed';
      ctx.fillRect(0, 0, 384, 512);

      // Blueprint Millimeter Grid
      ctx.strokeStyle = 'rgba(26, 26, 26, 0.09)';
      ctx.lineWidth = 1;
      for (let x = 0; x < 384; x += 24) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 512); ctx.stroke(); }
      for (let y = 0; y < 512; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(384, y); ctx.stroke(); }

      // Crisp Comic Frame
      ctx.strokeStyle = '#171310';
      ctx.lineWidth = 8;
      ctx.strokeRect(10, 10, 364, 492);

      ctx.fillStyle = '#961a14';
      ctx.font = 'bold 22px monospace';
      ctx.fillText(prj.num, 26, 52);

      // Japanese Corner Seal
      ctx.strokeStyle = '#961a14';
      ctx.lineWidth = 4;
      ctx.strokeRect(306, 26, 52, 52);
      ctx.fillStyle = '#961a14';
      ctx.font = 'bold 28px serif';
      ctx.textAlign = 'center';
      ctx.fillText(prj.kanji, 332, 62);
      ctx.textAlign = 'left';

      ctx.fillStyle = '#171310';
      ctx.font = '900 32px serif';
      ctx.fillText(prj.title, 26, 114);

      ctx.font = 'bold 16px monospace';
      ctx.fillStyle = '#4a423a';
      ctx.fillText(prj.desc, 26, 152);

      // Technical Schematic Custom Diagram for Each Project
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(32, 188, 320, 196);
      ctx.strokeStyle = '#171310';
      ctx.lineWidth = 4;
      ctx.strokeRect(32, 188, 320, 196);

      if (prj.id === 'architech') {
        ctx.strokeStyle = '#961a14';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(192, 228); ctx.lineTo(120, 298);
        ctx.moveTo(192, 228); ctx.lineTo(264, 298);
        ctx.moveTo(120, 298); ctx.lineTo(80, 348);
        ctx.moveTo(120, 298); ctx.lineTo(160, 348);
        ctx.stroke();
        ctx.fillStyle = '#1c1916';
        [[192, 228, 16], [120, 298, 12], [264, 298, 12], [80, 348, 10], [160, 348, 10]].forEach(([ax, ay, r]) => {
          ctx.beginPath();
          ctx.arc(ax, ay, r, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (prj.id === 'eventix') {
        ctx.strokeStyle = '#961a14';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(50, 360);
        ctx.quadraticCurveTo(200, 350, 320, 220);
        ctx.stroke();
        ctx.font = 'bold 14px monospace';
        ctx.fillStyle = '#961a14';
        ctx.fillText('SOL::DEVNET 0x7e8a...3f', 60, 232);
      } else if (prj.id === 'cpcnt') {
        ctx.strokeStyle = '#961a14';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(192, 285, 52, 0, Math.PI * 2);
        ctx.stroke();
        ctx.font = 'bold 14px monospace';
        ctx.fillStyle = '#961a14';
        ctx.textAlign = 'center';
        ctx.fillText('SDN::EWMA + PE-RF 174D', 192, 290);
        ctx.textAlign = 'left';
      } else if (prj.id === 'agrisaksham') {
        ctx.strokeStyle = '#2d6a4f';
        ctx.lineWidth = 4;
        ctx.strokeRect(90, 230, 204, 120);
        ctx.beginPath();
        ctx.arc(192, 290, 36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.font = 'bold 14px monospace';
        ctx.fillStyle = '#2d6a4f';
        ctx.fillText('TF · SKLEARN · VOSK', 108, 252);
      } else {
        ctx.strokeStyle = '#171310';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(192, 285, 52, 0, Math.PI * 2);
        ctx.stroke();
        for (let a = 0; a < 6; a++) {
          const ang = (a * Math.PI) / 3;
          ctx.fillStyle = '#961a14';
          ctx.beginPath();
          ctx.arc(192 + Math.cos(ang) * 52, 285 + Math.sin(ang) * 52, 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      ctx.fillStyle = '#961a14';
      ctx.fillRect(26, 412, 180, 44);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 18px monospace';
      ctx.fillText('INSPECT [ ↗ ]', 42, 440);

      const canvasTexture = new THREE.CanvasTexture(c);
      const sheetGeo = new THREE.BoxGeometry(1.25, 1.68, 0.03);
      const sheetMat = this.createToonMat({
        map: canvasTexture
      });
      const sheetMesh = new THREE.Mesh(sheetGeo, sheetMat);
      sheetMesh.position.y = -0.88;
      sheetMesh.castShadow = true;
      this.addCartoonOutline(sheetMesh, 0.02);
      sheetMesh.userData = { targetChapter: 'projects', targetProject: prj.id, label: `Inspect ${prj.title}` };

      canvasGroup.add(sheetMesh);
      galleryGroup.add(canvasGroup);

      this.hangingCanvases.push({
        group: canvasGroup,
        baseAngle: (i % 2 === 0 ? 1 : -1) * 0.04,
        phase: i * 1.2
      });
      this.clickableObjects.push(sheetMesh);
      this.addBoxCollider(28 + pointOnRope.x, -16, 0.62, 0.16, 1.65, 3.5);
    });

    this.addCircleCollider(23.5, -16, 0.44, 0.2, 5.2);
    this.addCircleCollider(32.5, -16, 0.44, 0.2, 5.2);
    this.addCircleCollider(24.25, -16.75, 0.42, 0.2, 1.2);
    this.addBoxCollider(28, -17.55, 1.35, 0.38, 0.2, 0.9);
    this.addBoxCollider(31.45, -17.25, 0.44, 0.44, 0.2, 2.0);

    this.scene.add(galleryGroup);
  }

  /* ============================================
     ZONE: SPOTIFY HIGH-FIDELITY LISTENING LOUNGE (Sound Pavilion)
     Aesthetic: Mid-Century Walnut Credenza, Smoked-Glass Preamp, Analog Vinyl & Warm Timber
     ============================================ */
  buildSpotifySoundPavilion() {
    const spotifyGroup = new THREE.Group();
    spotifyGroup.position.set(-42, 0, -29);

    const walnutPBR = this.getWalnutWoodTexture();
    const speakerGrillTex = this.getSpeakerGrillTexture();
    const brushedBrassTex = this.getBrushedMetalTexture('brass');
    const brushedSteelTex = this.getBrushedMetalTexture('steel');
    const vinylPBR = this.getVinylRecordTexture();
    const roofTilesTex = this.getJapaneseRoofTileTexture();

    const hinokiMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('cedar') });
    const darkCedarMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('dark') });
    const roofSlateMat = this.createToonMat({ color: 0xffffff, map: roofTilesTex.map });
    const stoneMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('mossy') });
    const brassMat = this.createToonMat({ color: 0xd4af37, map: brushedBrassTex });
    const copperMat = this.createToonMat({ color: 0xb87333 });
    const goldMat = this.createToonMat({ color: 0xd4af37 });
    const obsidianMat = this.createToonMat({ color: 0x18191d });
    const charcoalClothMat = this.createToonMat({ color: 0x262320 });
    const walnutMat = this.createToonMat({ color: 0xffffff, map: walnutPBR.map });
    const speakerGrillMat = this.createToonMat({ color: 0xffffff, map: speakerGrillTex });
    const speakerConeMat = this.createToonMat({ color: 0x22252d, map: brushedSteelTex });
    const spotifyAccentMat = new THREE.MeshStandardMaterial({
      color: 0x1db954,
      emissive: 0x168f40,
      emissiveIntensity: 0.75,
      roughness: 0.28
    });

    // 1. Sukiya Architectural Timber Platform, Stone Step & Woven Charcoal Area Rug
    const stageStoneBase = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.14, 6.2), stoneMat);
    stageStoneBase.position.y = 0.07;
    stageStoneBase.receiveShadow = true;
    this.addCartoonOutline(stageStoneBase, 0.024);
    spotifyGroup.add(stageStoneBase);

    const stage = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.16, 5.6), darkCedarMat);
    stage.position.y = 0.16;
    stage.receiveShadow = true;
    this.addCartoonOutline(stage, 0.02);
    spotifyGroup.add(stage);

    const sStep = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.10, 0.75), stoneMat);
    sStep.position.set(0, 0.05, 3.25);
    this.addCartoonOutline(sStep, 0.018);
    spotifyGroup.add(sStep);

    // Batched Hinoki acoustic deck planks
    const sPlankCount = 15;
    const sPlankInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.4, 0.025, 5.42), hinokiMat, sPlankCount);
    const sDummy = new THREE.Object3D();
    for (let i = 0; i < sPlankCount; i++) {
      sDummy.position.set(-3.08 + i * 0.44, 0.245, 0);
      sDummy.updateMatrix();
      sPlankInst.setMatrixAt(i, sDummy.matrix);
    }
    sPlankInst.instanceMatrix.needsUpdate = true;
    sPlankInst.frustumCulled = false;
    sPlankInst.receiveShadow = true;
    spotifyGroup.add(sPlankInst);

    // Warm woven charcoal & linen area rug (replaces harsh green pad)
    const rugBorder = new THREE.Mesh(new THREE.BoxGeometry(5.15, 0.026, 3.45), this.createToonMat({ color: 0xe9e1cf }));
    rugBorder.position.set(0, 0.254, 0.2);
    this.addCartoonOutline(rugBorder, 0.014);
    spotifyGroup.add(rugBorder);
    const acousticRug = new THREE.Mesh(new THREE.BoxGeometry(4.75, 0.03, 3.05), charcoalClothMat);
    acousticRug.position.set(0, 0.258, 0.2);
    spotifyGroup.add(acousticRug);

    // 4 Corner Cedar Pillars + Upper Beams + Sukiya Hipped Roof
    const pillarPositions = [[-3.0, -2.5], [3.0, -2.5], [-3.0, 2.5], [3.0, 2.5]];
    pillarPositions.forEach(([px, pz]) => {
      const pBase = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 0.24, 8), stoneMat);
      pBase.position.set(px, 0.26, pz);
      this.addCartoonOutline(pBase, 0.018);
      spotifyGroup.add(pBase);

      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 4.35, 8), darkCedarMat);
      pillar.position.set(px, 2.35, pz);
      pillar.castShadow = true;
      this.addCartoonOutline(pillar, 0.024);
      spotifyGroup.add(pillar);
    });

    // Flared Acoustic Diffuser Back Wall with Open Center Showcase Alcove
    const diffuserBack = new THREE.Mesh(new THREE.BoxGeometry(5.8, 3.6, 0.12), obsidianMat);
    diffuserBack.position.set(0, 2.15, -2.48);
    this.addCartoonOutline(diffuserBack, 0.022);
    spotifyGroup.add(diffuserBack);

    const ribXs = [-2.55, -2.18, -1.81, -1.44, 1.44, 1.81, 2.18, 2.55];
    const slatInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.14, 3.3, 0.12), walnutMat, ribXs.length);
    ribXs.forEach((rx, idx) => {
      sDummy.position.set(rx, 2.15, -2.38);
      sDummy.updateMatrix();
      slatInst.setMatrixAt(idx, sDummy.matrix);
    });
    slatInst.instanceMatrix.needsUpdate = true;
    spotifyGroup.add(slatInst);

    // Center "NOW SPINNING" Wall Artwork & Telemetry Frame (synced live with Spotify API)
    const npCanvas = document.createElement('canvas');
    npCanvas.width = 512;
    npCanvas.height = 300;
    const nctx = npCanvas.getContext('2d');
    const npTex = new THREE.CanvasTexture(npCanvas);
    npTex.minFilter = THREE.LinearFilter;

    const npFrame = new THREE.Mesh(new THREE.BoxGeometry(2.38, 1.42, 0.09), darkCedarMat);
    npFrame.position.set(0, 3.05, -2.38);
    this.addCartoonOutline(npFrame, 0.018);
    spotifyGroup.add(npFrame);

    const npArt = new THREE.Mesh(
      new THREE.PlaneGeometry(2.24, 1.30),
      new THREE.MeshBasicMaterial({ map: npTex })
    );
    npArt.position.set(0, 3.05, -2.33);
    npArt.userData = { targetChapter: 'spotify', targetProject: 'spotify_turntable', label: 'Inspect Spotify Listening Lounge' };
    spotifyGroup.add(npArt);
    this.clickableObjects.push(npArt);

    this.spotifyDisplayBoard = {
      canvas: npCanvas,
      ctx: nctx,
      texture: npTex,
      mesh: npArt,
      lastKey: null,
      coverUrl: null,
      coverImg: null,
      coverFailed: false,
      liveInfo: null
    };

    // Recessed Acoustic Spectrum Meter Console Tray (sits cleanly beneath display frame, compact scaled EQ bars)
    const eqTray = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.10, 0.34), darkCedarMat);
    eqTray.position.set(0, 1.56, -2.26);
    this.addCartoonOutline(eqTray, 0.014);
    spotifyGroup.add(eqTray);

    const eqGroup = new THREE.Group();
    eqGroup.position.set(0, 1.62, -2.26);
    eqGroup.scale.set(0.56, 0.40, 0.56);
    const eqCount = 14;
    for (let i = 0; i < eqCount; i++) {
      const x = -1.95 + i * 0.3;
      const barGeo = new THREE.CylinderGeometry(0.042, 0.045, 1.0, 8);
      const isHighlight = i % 3 === 0;
      const barMesh = new THREE.Mesh(barGeo, isHighlight ? spotifyAccentMat : brassMat);
      barMesh.position.set(x, 0.5, 0);
      eqGroup.add(barMesh);

      const topGlow = new THREE.Mesh(
        new THREE.BoxGeometry(0.095, 0.04, 0.095),
        new THREE.MeshBasicMaterial({ color: isHighlight ? 0x1ed760 : 0xf4df9c })
      );
      topGlow.position.set(x, 1.0, 0);
      eqGroup.add(topGlow);

      this.spotifyEqualizerBars.push({
        mesh: barMesh,
        cap: topGlow,
        x,
        baseScale: 0.25 + (i % 4) * 0.14,
        phase: i * 0.55,
        freqMult: 3.4 + (i % 5) * 1.15
      });
    }
    spotifyGroup.add(eqGroup);

    // Upper Beams & Roof
    [
      [0, 4.3, -2.5, 6.6, 0.2, 0.2],
      [0, 4.3, 2.5, 6.6, 0.2, 0.2],
      [-3.0, 4.3, 0, 0.2, 0.2, 5.2],
      [3.0, 4.3, 0, 0.2, 0.2, 5.2]
    ].forEach(([bx, by, bz, bw, bh, bd]) => {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), darkCedarMat);
      beam.position.set(bx, by, bz);
      this.addCartoonOutline(beam, 0.02);
      spotifyGroup.add(beam);
    });

    // Clean English Lounge Crest Sign (`SPOTIFY LOUNGE // HI-FI STUDIO`)
    const spHeadCanvas = document.createElement('canvas');
    spHeadCanvas.width = 512;
    spHeadCanvas.height = 96;
    const spctx = spHeadCanvas.getContext('2d');
    spctx.fillStyle = '#151412';
    spctx.fillRect(0, 0, 512, 96);
    spctx.strokeStyle = '#d4af37';
    spctx.lineWidth = 6;
    spctx.strokeRect(5, 5, 502, 86);
    spctx.fillStyle = '#1db954';
    spctx.fillRect(14, 14, 10, 68);
    spctx.fillStyle = '#faf4e6';
    spctx.font = 'bold 28px monospace';
    spctx.textAlign = 'center';
    spctx.textBaseline = 'middle';
    spctx.fillText('SPOTIFY LOUNGE // HI-FI', 262, 49);
    const spSign = new THREE.Mesh(
      new THREE.BoxGeometry(3.0, 0.46, 0.09),
      this.createToonMat({ map: new THREE.CanvasTexture(spHeadCanvas) })
    );
    spSign.position.set(0, 4.32, 2.58);
    this.addCartoonOutline(spSign, 0.018);
    spotifyGroup.add(spSign);

    const spEaves = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.14, 6.2), darkCedarMat);
    spEaves.position.set(0, 4.46, 0);
    this.addCartoonOutline(spEaves, 0.024);
    spotifyGroup.add(spEaves);

    const roof = new THREE.Mesh(new THREE.ConeGeometry(5.4, 1.7, 4), roofSlateMat);
    roof.position.set(0, 5.22, 0);
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(1.25, 0.85, 1.05);
    roof.castShadow = true;
    this.addCartoonOutline(roof, 0.034);
    spotifyGroup.add(roof);

    const ridgeCap = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.18, 0.36), darkCedarMat);
    ridgeCap.position.set(0, 5.92, 0);
    this.addCartoonOutline(ridgeCap, 0.02);
    spotifyGroup.add(ridgeCap);
    const ridgeBrass = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.06, 0.4), brassMat);
    ridgeBrass.position.set(0, 5.92, 0);
    spotifyGroup.add(ridgeBrass);
    const spHoju = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), goldMat);
    spHoju.position.set(0, 6.14, 0);
    this.addCartoonOutline(spHoju, 0.018);
    spotifyGroup.add(spHoju);

    // Warm Amber Brass Studio Pendant Lanterns (replaces harsh bright green sconces & kanji)
    const createLoungeLantern = (lx, lz, tag) => {
      const lGroup = new THREE.Group();
      lGroup.position.set(lx, 3.45, lz);

      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.85, 6), brassMat);
      cord.position.y = 0.52;
      lGroup.add(cord);

      const lCanvas = document.createElement('canvas');
      lCanvas.width = 128;
      lCanvas.height = 192;
      const lctx = lCanvas.getContext('2d');
      lctx.fillStyle = '#faf3e3';
      lctx.fillRect(0, 0, 128, 192);
      lctx.strokeStyle = '#d4af37';
      lctx.lineWidth = 6;
      lctx.strokeRect(5, 5, 118, 182);
      lctx.fillStyle = '#1c1916';
      lctx.font = 'bold 22px monospace';
      lctx.textAlign = 'center';
      lctx.textBaseline = 'middle';
      lctx.fillText(tag, 64, 96);

      const shade = new THREE.Mesh(
        new THREE.CylinderGeometry(0.20, 0.25, 0.56, 12),
        new THREE.MeshStandardMaterial({
          map: new THREE.CanvasTexture(lCanvas),
          roughness: 0.78,
          emissive: 0xffb84d,
          emissiveIntensity: 0.38
        })
      );
      lGroup.add(shade);

      [-0.29, 0.29].forEach(cy => {
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.04, 12), brassMat);
        cap.position.y = cy;
        lGroup.add(cap);
      });

      const warmLight = new THREE.PointLight(0xffbe6b, 1.3, 8.5, 1.4);
      lGroup.add(warmLight);
      this.candleLights.push(warmLight);
      return lGroup;
    };
    spotifyGroup.add(createLoungeLantern(-2.55, 2.48, 'SOUND'));
    spotifyGroup.add(createLoungeLantern(2.55, 2.48, 'VINYL'));

    // 2. Mid-Century Walnut Console Credenza with Integrated Open Record Storage Bays
    const credenzaTop = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.14, 1.55), walnutMat);
    credenzaTop.position.set(0, 1.24, -0.35);
    credenzaTop.castShadow = true;
    credenzaTop.receiveShadow = true;
    this.addCartoonOutline(credenzaTop, 0.02);
    spotifyGroup.add(credenzaTop);

    const credenzaShelf = new THREE.Mesh(new THREE.BoxGeometry(4.25, 0.08, 1.42), walnutMat);
    credenzaShelf.position.set(0, 0.52, -0.35);
    this.addCartoonOutline(credenzaShelf, 0.016);
    spotifyGroup.add(credenzaShelf);

    [-2.02, -0.68, 0.68, 2.02].forEach(dx => {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.68, 1.38), darkCedarMat);
      panel.position.set(dx, 0.88, -0.35);
      this.addCartoonOutline(panel, 0.014);
      spotifyGroup.add(panel);

      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.04, 0.26, 8), brassMat);
      leg.position.set(dx, 0.38, 0.22);
      spotifyGroup.add(leg);
      const bLeg = leg.clone();
      bLeg.position.set(dx, 0.38, -0.92);
      spotifyGroup.add(bLeg);
    });

    // Integrated Vinyl Record Collection tucked into Left Credenza Shelf Bay (`x = -1.75..-0.95`)
    const createAlbumJacket = (title, subtitle, ox, oz, rotY, bgColor, accentColor) => {
      const aCanvas = document.createElement('canvas');
      aCanvas.width = 256;
      aCanvas.height = 256;
      const actx = aCanvas.getContext('2d');
      actx.fillStyle = bgColor;
      actx.fillRect(0, 0, 256, 256);
      actx.strokeStyle = accentColor;
      actx.lineWidth = 6;
      actx.strokeRect(12, 12, 232, 232);
      actx.fillStyle = accentColor;
      actx.beginPath();
      actx.arc(128, 110, 46, 0, Math.PI * 2);
      actx.fill();
      actx.fillStyle = '#ffffff';
      actx.font = 'bold 22px serif';
      actx.textAlign = 'center';
      actx.fillText(title, 128, 192);
      actx.font = '13px monospace';
      actx.fillStyle = 'rgba(255,255,255,0.85)';
      actx.fillText(subtitle, 128, 220);

      const jacketMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.56, 0.025),
        new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(aCanvas), roughness: 0.82 })
      );
      jacketMesh.position.set(ox, 0.84, oz);
      jacketMesh.rotation.y = rotY;
      jacketMesh.userData = { targetChapter: 'spotify', label: `Inspect Vinyl Record: ${title}` };
      this.clickableObjects.push(jacketMesh);
      return jacketMesh;
    };
    spotifyGroup.add(createAlbumJacket('LO-FI RAIN', 'CHILL CODING SESSIONS', -1.62, -0.04, -0.14, '#1e293b', '#38bdf8'));
    spotifyGroup.add(createAlbumJacket('NIGHT CITY', 'SYNTHWAVE ARCHIVE', -1.36, 0.02, 0.04, '#3b0764', '#f43f5e'));
    spotifyGroup.add(createAlbumJacket('CITY POP', 'MIDNIGHT ANALOG', -1.10, -0.02, 0.20, '#064e3b', '#10b981'));

    // Colorful vinyl spine rows stored cleanly in Center Credenza Cubby
    const spineColors = [0xc8102e, 0xd4af37, 0x1db954, 0x3b82f6, 0xe8d8c3, 0x961a14, 0xf59e0b, 0x0f766e, 0x7c3aed];
    spineColors.forEach((sc, si) => {
      const rec = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.56, 0.56), this.createToonMat({ color: sc }));
      rec.position.set(-0.35 + si * 0.085, 0.84, -0.22);
      spotifyGroup.add(rec);
    });

    // 3. AUDIOPHILE ANALOG VINYL TURNTABLE (Deck Left)
    const turntableGroup = new THREE.Group();
    turntableGroup.position.set(-1.05, 1.32, -0.35);

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.11, 1.24), obsidianMat);
    plinth.position.y = 0.055;
    plinth.castShadow = true;
    this.addCartoonOutline(plinth, 0.016);
    turntableGroup.add(plinth);

    [[-0.66, -0.50], [0.66, -0.50], [-0.66, 0.50], [0.66, 0.50]].forEach(([fx, fz]) => {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, 0.05, 12), brassMat);
      foot.position.set(fx, 0, fz);
      turntableGroup.add(foot);
    });

    const platter = new THREE.Mesh(new THREE.CylinderGeometry(0.50, 0.50, 0.04, 32), brassMat);
    platter.position.set(-0.18, 0.13, 0);
    turntableGroup.add(platter);

    const vinylBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.47, 0.47, 0.015, 48),
      new THREE.MeshStandardMaterial({ color: 0x0a0a0c, roughness: 0.22, metalness: 0.38 })
    );
    const vinylTop = new THREE.Mesh(
      new THREE.CircleGeometry(0.468, 48),
      new THREE.MeshStandardMaterial({
        map: vinylPBR.map,
        bumpMap: vinylPBR.bumpMap,
        bumpScale: 0.025,
        roughness: 0.16,
        metalness: 0.38,
        side: THREE.DoubleSide
      })
    );
    vinylTop.rotation.x = -Math.PI / 2;
    vinylTop.position.y = 0.008;
    vinylBase.add(vinylTop);
    vinylBase.position.set(-0.18, 0.156, 0);
    turntableGroup.add(vinylBase);
    this.spinningVinyl = vinylBase;

    const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.055, 12), brassMat);
    spindle.position.set(-0.18, 0.17, 0);
    turntableGroup.add(spindle);

    const armBase = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.095, 0.13, 16), brassMat);
    armBase.position.set(0.48, 0.15, -0.38);
    turntableGroup.add(armBase);

    const tonearmCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.48, 0.21, -0.38),
      new THREE.Vector3(0.44, 0.21, -0.14),
      new THREE.Vector3(0.28, 0.19, 0.05),
      new THREE.Vector3(0.10, 0.17, 0.15)
    ]);
    turntableGroup.add(new THREE.Mesh(new THREE.TubeGeometry(tonearmCurve, 18, 0.012, 8, false), brassMat));

    const cartridge = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 0.08), goldMat);
    cartridge.position.set(0.10, 0.165, 0.15);
    cartridge.rotation.y = 0.6;
    turntableGroup.add(cartridge);

    // Smoked glass open dust cover hinged cleanly at rear (front tilted upward above tonearm)
    const dustCover = new THREE.Mesh(
      new THREE.BoxGeometry(1.46, 0.02, 1.15),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.22, roughness: 0.08 })
    );
    dustCover.position.set(0, 0.40, -0.10);
    dustCover.rotation.x = -0.52;
    turntableGroup.add(dustCover);

    turntableGroup.userData = {
      targetChapter: 'spotify',
      targetProject: 'spotify_turntable',
      isTurntable: true,
      label: 'Play Hi-Fi Vinyl (Spotify Listening Lounge)'
    };
    spotifyGroup.add(turntableGroup);
    this.clickableObjects.push(vinylBase, plinth);

    // 4. MCINTOSH-INSPIRED OBSIDIAN & CHAMPAGNE TUBE PREAMP (Deck Right - replaces yellow box)
    const ampGroup = new THREE.Group();
    ampGroup.position.set(0.88, 1.32, -0.35);

    const ampBody = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.26, 1.02), obsidianMat);
    ampBody.position.y = 0.13;
    ampBody.castShadow = true;
    this.addCartoonOutline(ampBody, 0.016);
    ampGroup.add(ampBody);

    // Matte Dark Gunmetal Faceplate + Thin Brass Perimeter Frame
    const bezelTop = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.025, 0.025), brassMat);
    bezelTop.position.set(0, 0.24, 0.515);
    ampGroup.add(bezelTop);
    const bezelBot = bezelTop.clone();
    bezelBot.position.y = 0.02;
    ampGroup.add(bezelBot);

    [-0.32, 0.32].forEach(vx => {
      const vu = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.13), new THREE.MeshBasicMaterial({ color: 0xf4e4bc }));
      vu.position.set(vx, 0.145, 0.516);
      ampGroup.add(vu);

      const vuNeedle = new THREE.Mesh(new THREE.PlaneGeometry(0.014, 0.10), new THREE.MeshBasicMaterial({ color: 0xb91c1c }));
      vuNeedle.position.set(vx, 0.145, 0.519);
      vuNeedle.rotation.z = vx < 0 ? -0.3 : 0.32;
      ampGroup.add(vuNeedle);
    });

    [-0.45, 0, 0.45].forEach(kx => {
      const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.04, 16), brassMat);
      knob.rotation.x = Math.PI / 2;
      knob.position.set(kx, 0.06, 0.52);
      ampGroup.add(knob);
    });

    [-0.42, -0.14, 0.14, 0.42].forEach((tx, ti) => {
      const tubeSocket = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.078, 0.045, 12), brassMat);
      tubeSocket.position.set(tx, 0.28, -0.08);
      ampGroup.add(tubeSocket);

      const glass = new THREE.Mesh(
        new THREE.CylinderGeometry(0.052, 0.062, 0.26, 12),
        new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.12, transparent: true, opacity: 0.36 })
      );
      glass.position.set(tx, 0.42, -0.08);
      ampGroup.add(glass);

      const filament = new THREE.Mesh(
        new THREE.CylinderGeometry(0.016, 0.016, 0.15, 8),
        new THREE.MeshStandardMaterial({ color: 0xff6600, emissive: 0xff6b00, emissiveIntensity: 1.5, roughness: 0.25 })
      );
      filament.position.set(tx, 0.42, -0.08);
      ampGroup.add(filament);
      this.tubeFilaments.push({ mesh: filament, light: null, phase: ti * 1.5 });
    });

    [-0.36, 0.36].forEach(tx => {
      const trans = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.32, 0.34), obsidianMat);
      trans.position.set(tx, 0.41, -0.32);
      this.addCartoonOutline(trans, 0.014);
      ampGroup.add(trans);
    });
    spotifyGroup.add(ampGroup);

    // 5. FLOOR-STANDING WALNUT STUDIO TOWER MONITORS (angled subtly inward toward listener)
    [-2.75, 2.75].forEach((sx, si) => {
      const speakerGroup = new THREE.Group();
      speakerGroup.position.set(sx, 0.25, -0.20);
      speakerGroup.rotation.y = si === 0 ? 0.22 : -0.22;

      const plinthPad = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.07, 0.72), obsidianMat);
      plinthPad.position.y = 0.035;
      this.addCartoonOutline(plinthPad, 0.015);
      speakerGroup.add(plinthPad);

      const cabinet = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.92, 0.62), walnutMat);
      cabinet.position.y = 1.03;
      cabinet.castShadow = true;
      this.addCartoonOutline(cabinet, 0.022);
      speakerGroup.add(cabinet);

      const baffle = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 1.78), speakerGrillMat);
      baffle.position.set(0, 1.03, 0.314);
      speakerGroup.add(baffle);

      const tweeter = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 12), brassMat);
      tweeter.scale.set(1, 1, 0.5);
      tweeter.position.set(0, 1.62, 0.32);
      speakerGroup.add(tweeter);

      const wooferFrame = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.022, 6, 18), brassMat);
      wooferFrame.position.set(0, 1.06, 0.32);
      speakerGroup.add(wooferFrame);

      const wooferCone = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.08, 16), speakerConeMat);
      wooferCone.rotation.x = Math.PI / 2;
      wooferCone.position.set(0, 1.06, 0.30);
      speakerGroup.add(wooferCone);

      const dustCap = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), copperMat);
      dustCap.position.set(0, 1.06, 0.33);
      speakerGroup.add(dustCap);

      this.pulsingWoofers.push({ cone: wooferCone, cap: dustCap, side: si });

      const subWooferFrame = wooferFrame.clone();
      subWooferFrame.position.set(0, 0.52, 0.32);
      speakerGroup.add(subWooferFrame);
      const subPort = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 12), obsidianMat);
      subPort.rotation.x = Math.PI / 2;
      subPort.position.set(0, 0.28, 0.32);
      speakerGroup.add(subPort);

      spotifyGroup.add(speakerGroup);
    });

    // Clear legacy floating holographic wireframe ring
    this.holographicVinyl = null;

    // 6. BRONZE SINGING BOWL ON DARK SILK CUSHION (Right End of Credenza)
    const rinGroup = new THREE.Group();
    rinGroup.position.set(1.88, 1.32, 0.02);
    const silkCushion = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.21, 0.075, 12), this.createToonMat({ color: 0x1e293b }));
    silkCushion.position.y = 0.038;
    rinGroup.add(silkCushion);

    const singingBowl = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), brassMat);
    singingBowl.position.y = 0.075;
    singingBowl.rotation.x = Math.PI;
    rinGroup.add(singingBowl);

    const mallet = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.26, 8), darkCedarMat);
    mallet.rotation.z = Math.PI / 3;
    mallet.position.set(0.11, 0.11, 0);
    rinGroup.add(mallet);

    rinGroup.userData = { isSingingBowl: true, label: 'Strike Singing Bowl (528 Hz)' };
    spotifyGroup.add(rinGroup);
    this.clickableObjects.push(singingBowl);

    // 7. COZY MID-CENTURY BOUCLE & OAK LISTENING CHAIR + SIDE TABLE (Front Right on Rug)
    const loungeGroup = new THREE.Group();
    loungeGroup.position.set(1.95, 0.26, 1.75);
    loungeGroup.rotation.y = -0.42;

    const creamFabricMat = this.createToonMat({ color: 0xf4ede0 });
    const seatCushion = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.18, 0.82), creamFabricMat);
    seatCushion.position.y = 0.36;
    this.addCartoonOutline(seatCushion, 0.018);
    loungeGroup.add(seatCushion);

    const backCushion = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.62, 0.18), creamFabricMat);
    backCushion.position.set(0, 0.68, 0.34);
    backCushion.rotation.x = -0.18;
    this.addCartoonOutline(backCushion, 0.018);
    loungeGroup.add(backCushion);

    [[-0.38, -0.34], [0.38, -0.34], [-0.38, 0.34], [0.38, 0.34]].forEach(([cx, cz]) => {
      const cLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.025, 0.30, 8), darkCedarMat);
      cLeg.position.set(cx, 0.15, cz);
      loungeGroup.add(cLeg);
    });

    // Side espresso pedestal table beside chair
    const sTableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.04, 16), walnutMat);
    sTableTop.position.set(-0.68, 0.48, 0.05);
    this.addCartoonOutline(sTableTop, 0.014);
    loungeGroup.add(sTableTop);
    const sTableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.46, 8), brassMat);
    sTableLeg.position.set(-0.68, 0.23, 0.05);
    loungeGroup.add(sTableLeg);
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.045, 0.09, 10), this.createToonMat({ color: 0xc8102e }));
    mug.position.set(-0.68, 0.545, 0.05);
    loungeGroup.add(mug);
    spotifyGroup.add(loungeGroup);

    // 8. SUBTLE FLOATING MUSICAL NOTES (Antique Gold & Spotify Sage)
    const noteChars = ['♪', '♫', '♩', '♪', '♫'];
    noteChars.forEach((note, ni) => {
      const nCanvas = document.createElement('canvas');
      nCanvas.width = 64;
      nCanvas.height = 64;
      const nctx = nCanvas.getContext('2d');
      nctx.font = 'bold 42px serif';
      nctx.fillStyle = ni % 2 === 0 ? '#1db954' : '#d4af37';
      nctx.textAlign = 'center';
      nctx.textBaseline = 'middle';
      nctx.fillText(note, 32, 32);

      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
        map: new THREE.CanvasTexture(nCanvas),
        transparent: true,
        opacity: 0.72
      }));
      sprite.scale.set(0.38, 0.38, 1);
      sprite.position.set(
        -1.6 + ni * 0.8,
        2.3 + (ni % 2) * 0.55,
        -0.4 + (ni % 3 - 1) * 0.45
      );
      spotifyGroup.add(sprite);
      this.floatingMusicNotes.push({ sprite, baseY: sprite.position.y, phase: ni * 1.1, speed: 0.35 + ni * 0.08 });
    });

    [[-3.0, -2.5], [3.0, -2.5], [-3.0, 2.5], [3.0, 2.5]].forEach(([px, pz]) => {
      this.addCircleCollider(-42 + px, -29 + pz, 0.26, 0.2, 4.8);
    });
    this.addBoxCollider(-42, -31.48, 2.95, 0.22, 0.2, 4.2);
    this.addBoxCollider(-42, -29.35, 3.15, 0.85, 0.2, 2.5);
    this.addCircleCollider(-40.05, -27.25, 0.65, 0.2, 1.4);

    this.scene.add(spotifyGroup);

    this.updateSpotifyDisplay(window.__latestSpotifyDisplay || {
      isLive: false,
      statusLabel: 'HI-FI LOUNGE // STUDIO',
      title: 'Paranoid Android',
      artist: 'Radiohead',
      album: 'OK Computer',
      timeAgo: 'Syncing feed...',
      cover: null,
      progressMs: 0,
      durationMs: 0
    });
  }

  updateSpotifyDisplay(info) {
    const board = this.spotifyDisplayBoard;
    if (!board || !info) return;

    board.liveInfo = info;
    const title = info.title || 'Unknown Track';
    const artist = info.artist || 'Spotify Studio';
    const isLive = Boolean(info.isLive);
    const ratio = isLive && info.durationMs > 0
      ? Math.max(0.05, Math.min(1, info.progressMs / info.durationMs))
      : 0;

    if (board.mesh && board.mesh.userData) {
      board.mesh.userData.label = isLive
        ? `Currently Playing: ${title} — ${artist}`
        : `Last Played: ${title} — ${artist}`;
    }

    if (info.cover && info.cover !== board.coverUrl) {
      board.coverUrl = info.cover;
      board.coverImg = null;
      board.coverFailed = false;
      const requestedUrl = info.cover;
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (board.coverUrl === requestedUrl) {
          board.coverImg = img;
          board.lastKey = null;
          this.updateSpotifyDisplay(board.liveInfo);
        }
      };
      img.onerror = () => {
        if (board.coverUrl === requestedUrl) {
          board.coverFailed = true;
        }
      };
      img.src = requestedUrl;
    }

    const renderKey = `${isLive}|${title}|${artist}|${info.timeAgo || ''}|${info.cover || ''}|${Boolean(board.coverImg)}|${Math.round(ratio * 48)}`;
    if (board.lastKey === renderKey) return;
    board.lastKey = renderKey;

    const { ctx, texture } = board;
    const fitText = (text, maxW) => {
      let s = String(text || '');
      if (ctx.measureText(s).width <= maxW) return s;
      while (s.length > 3 && ctx.measureText(s + '...').width > maxW) {
        s = s.slice(0, -1);
      }
      return s + '...';
    };
    const fmtMs = (ms) => {
      const sec = Math.max(0, Math.floor((ms || 0) / 1000));
      return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
    };

    ctx.fillStyle = '#151413';
    ctx.fillRect(0, 0, 512, 300);
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 496, 284);

    // Peeking vinyl LP disc behind album cover art
    ctx.fillStyle = '#0c0c0d';
    ctx.beginPath();
    ctx.arc(166, 124, 58, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(166, 124, 44, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = isLive ? '#1db954' : '#d4af37';
    ctx.beginPath();
    ctx.arc(166, 124, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#151413';
    ctx.beginPath();
    ctx.arc(166, 124, 5, 0, Math.PI * 2);
    ctx.fill();

    // Album cover box (live cover art if decoded, crisp geometric sleeve fallback otherwise)
    ctx.save();
    ctx.fillStyle = '#25211e';
    ctx.fillRect(28, 42, 152, 152);
    if (board.coverImg) {
      ctx.drawImage(board.coverImg, 28, 42, 152, 152);
    } else {
      ctx.fillStyle = isLive ? '#14532d' : '#7f1d1d';
      ctx.fillRect(28, 42, 152, 152);
      ctx.fillStyle = '#fbf6ea';
      ctx.font = 'bold 18px "Georgia", serif';
      ctx.textAlign = 'center';
      ctx.fillText(isLive ? 'LIVE' : 'LAST', 104, 110);
      ctx.fillText('SPIN', 104, 136);
    }
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 42, 152, 152);
    ctx.restore();

    // Status Header Pill
    ctx.textAlign = 'left';
    ctx.fillStyle = isLive ? '#1db954' : '#e5b869';
    ctx.beginPath();
    ctx.arc(236, 60, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = 'bold 14px monospace';
    const headerText = isLive
      ? 'CURRENTLY PLAYING // LIVE'
      : `LAST PLAYED // ${(info.timeAgo || 'RECENT').toUpperCase()}`;
    ctx.fillText(fitText(headerText, 240), 250, 65);

    // Track Title & Artist
    ctx.fillStyle = '#fbf6ea';
    ctx.font = 'bold 26px "Georgia", serif';
    ctx.fillText(fitText(title, 250), 232, 114);

    ctx.fillStyle = '#b8ad9d';
    ctx.font = '19px sans-serif';
    ctx.fillText(fitText(artist, 250), 232, 148);

    if (info.album) {
      ctx.fillStyle = '#7e7366';
      ctx.font = '14px monospace';
      ctx.fillText(fitText(info.album, 250), 232, 174);
    }

    // Progress Bar & Timestamp Footer
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.fillRect(232, 196, 244, 7);
    ctx.fillStyle = isLive ? '#1db954' : '#d4af37';
    ctx.fillRect(232, 196, isLive ? Math.round(244 * ratio) : 244 * 0.25, 7);

    ctx.fillStyle = '#8b8072';
    ctx.font = 'bold 14px monospace';
    const footRight = isLive && info.durationMs > 0
      ? `${fmtMs(info.progressMs)} / ${fmtMs(info.durationMs)}`
      : (info.timeAgo || 'ANALOG TUBE STAGE').toUpperCase();
    ctx.fillText('33 1/3 RPM  •  HI-FI TUBE STAGE', 28, 260);
    ctx.textAlign = 'right';
    ctx.fillStyle = isLive ? '#1db954' : '#c9b896';
    ctx.fillText(footRight, 480, 260);
    ctx.textAlign = 'left';

    texture.needsUpdate = true;

    if (this._activeDiegeticChapter === 'spotify') {
      const modal = document.getElementById('webgl-diegetic-modal');
      if (modal && modal.classList.contains('active')) {
        this.showDiegeticInspection('spotify', this._activeDiegeticProject || 'spotify_turntable', true);
      }
    }
  }

  /* ============================================
     ZONE: CYBER SANCTUARY // GAMING ARENA
     Aesthetic: Dark Yakisugi Timber, Obsidian Hardware, 7-Game Roster & Strategy Chess Altar
     ============================================ */
  buildGamingDojo() {
    const dojoGroup = new THREE.Group();
    dojoGroup.position.set(44, 0, -29);

    const roofTilesTex = this.getJapaneseRoofTileTexture();
    const arcadeSideLeft = this.getArcadeSideArtTexture('left');
    const arcadeSideRight = this.getArcadeSideArtTexture('right');
    const arcadePanel = this.getArcadeControlPanelTexture();
    const brushedGunmetalTex = this.getBrushedMetalTexture('gunmetal');

    const yakisugiMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('dark') });
    const cyberDarkMat = this.createToonMat({ color: 0x1e212b, map: brushedGunmetalTex });
    const accentCyanMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.75,
      roughness: 0.25
    });
    const accentCrimsonMat = new THREE.MeshStandardMaterial({
      color: 0xc8102e,
      emissive: 0x961a14,
      emissiveIntensity: 0.65,
      roughness: 0.28
    });
    const goldMat = this.createToonMat({ color: 0xd4af37 });
    const ivoryMat = this.createToonMat({ color: 0xf7f2e8 });
    const obsidianMat = this.createToonMat({ color: 0x15161e });
    const stoneMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('mossy') });
    const roofSlateMat = this.createToonMat({ color: 0xffffff, map: roofTilesTex.map });

    // Clear retired Elden Ring & Cyberpunk animation targets cleanly
    this.eldenGraceParticles = null;
    this.cyberpunkHolo = null;

    // 1. Dark Yakisugi Timber Sanctuary Deck, Granite Step & Tempered Crimson/Cyan Inlay
    const baseStone = new THREE.Mesh(new THREE.BoxGeometry(7.3, 0.12, 6.3), stoneMat);
    baseStone.position.y = 0.06;
    baseStone.receiveShadow = true;
    this.addCartoonOutline(baseStone, 0.024);
    dojoGroup.add(baseStone);

    const platform = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.18, 5.8), yakisugiMat);
    platform.position.y = 0.15;
    platform.receiveShadow = true;
    this.addCartoonOutline(platform, 0.022);
    dojoGroup.add(platform);

    const dojoStep = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.10, 0.72), stoneMat);
    dojoStep.position.set(0, 0.05, 3.25);
    this.addCartoonOutline(dojoStep, 0.018);
    dojoGroup.add(dojoStep);

    const arenaMatMesh = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.026, 3.6), this.createToonMat({ color: 0x1d1f26 }));
    arenaMatMesh.position.set(0, 0.252, -0.1);
    this.addCartoonOutline(arenaMatMesh, 0.014);
    dojoGroup.add(arenaMatMesh);

    const leftPipe = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.035, 5.75), accentCyanMat);
    leftPipe.position.set(-3.38, 0.245, 0);
    dojoGroup.add(leftPipe);
    const rightPipe = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.035, 5.75), accentCrimsonMat);
    rightPipe.position.set(3.38, 0.245, 0);
    dojoGroup.add(rightPipe);
    const frontPipe = new THREE.Mesh(new THREE.BoxGeometry(6.75, 0.035, 0.04), goldMat);
    frontPipe.position.set(0, 0.245, 2.88);
    dojoGroup.add(frontPipe);

    // 4 Upright Corner Pillars & Hipped Slate Roof
    const pillarPositions = [[-3.1, -2.6], [3.1, -2.6], [-3.1, 2.6], [3.1, 2.6]];
    pillarPositions.forEach(([px, pz]) => {
      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 0.22, 8), stoneMat);
      plinth.position.set(px, 0.26, pz);
      dojoGroup.add(plinth);

      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 4.35, 8), cyberDarkMat);
      pillar.position.set(px, 2.35, pz);
      pillar.castShadow = true;
      this.addCartoonOutline(pillar, 0.024);
      dojoGroup.add(pillar);

      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.022, 6, 16), goldMat);
      collar.rotation.x = Math.PI / 2;
      collar.position.set(px, 3.2, pz);
      dojoGroup.add(collar);
    });

    const dFrontBeam = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.22, 0.22), cyberDarkMat);
    dFrontBeam.position.set(0, 4.36, 2.6);
    this.addCartoonOutline(dFrontBeam, 0.024);
    dojoGroup.add(dFrontBeam);

    // Crisp English Header Marquee (`CYBER SANCTUARY // 07 GAMES`)
    const djHeadCanvas = document.createElement('canvas');
    djHeadCanvas.width = 512;
    djHeadCanvas.height = 96;
    const djctx = djHeadCanvas.getContext('2d');
    djctx.fillStyle = '#12131a';
    djctx.fillRect(0, 0, 512, 96);
    djctx.strokeStyle = '#c8102e';
    djctx.lineWidth = 6;
    djctx.strokeRect(5, 5, 502, 86);
    djctx.fillStyle = '#38bdf8';
    djctx.fillRect(14, 14, 10, 68);
    djctx.fillStyle = '#fbf6ea';
    djctx.font = 'bold 26px monospace';
    djctx.textAlign = 'center';
    djctx.textBaseline = 'middle';
    djctx.fillText('CYBER SANCTUARY // 07 GAMES', 262, 49);
    const djSign = new THREE.Mesh(
      new THREE.BoxGeometry(3.25, 0.46, 0.09),
      this.createToonMat({ map: new THREE.CanvasTexture(djHeadCanvas) })
    );
    djSign.position.set(0, 4.36, 2.68);
    this.addCartoonOutline(djSign, 0.018);
    dojoGroup.add(djSign);

    const dEaves = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.15, 6.4), cyberDarkMat);
    dEaves.position.set(0, 4.5, 0);
    this.addCartoonOutline(dEaves, 0.024);
    dojoGroup.add(dEaves);

    const roof = new THREE.Mesh(new THREE.ConeGeometry(5.6, 1.85, 4), roofSlateMat);
    roof.position.set(0, 5.32, 0);
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(1.28, 0.85, 1.08);
    roof.castShadow = true;
    this.addCartoonOutline(roof, 0.036);
    dojoGroup.add(roof);

    const ridgeL = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.09, 0.22), accentCyanMat);
    ridgeL.position.set(-1.1, 6.12, 0);
    dojoGroup.add(ridgeL);
    const ridgeR = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.09, 0.22), accentCrimsonMat);
    ridgeR.position.set(1.1, 6.12, 0);
    dojoGroup.add(ridgeR);

    // Clean English Arena Pendant Sconces (`ARENA` & `ROSTER`)
    const createArenaBeacon = (lx, lz, tag, glowHex) => {
      const lGroup = new THREE.Group();
      lGroup.position.set(lx, 3.45, lz);

      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.85, 6), goldMat);
      cord.position.y = 0.52;
      lGroup.add(cord);

      const lCanvas = document.createElement('canvas');
      lCanvas.width = 128;
      lCanvas.height = 192;
      const lctx = lCanvas.getContext('2d');
      lctx.fillStyle = '#151720';
      lctx.fillRect(0, 0, 128, 192);
      lctx.strokeStyle = glowHex === 0x38bdf8 ? '#38bdf8' : '#e63946';
      lctx.lineWidth = 6;
      lctx.strokeRect(6, 6, 116, 180);
      lctx.fillStyle = '#fbf6ea';
      lctx.font = 'bold 21px monospace';
      lctx.textAlign = 'center';
      lctx.textBaseline = 'middle';
      lctx.fillText(tag, 64, 96);

      const lMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.20, 0.24, 0.56, 12),
        new THREE.MeshStandardMaterial({
          map: new THREE.CanvasTexture(lCanvas),
          roughness: 0.72,
          emissive: glowHex,
          emissiveIntensity: 0.35
        })
      );
      lGroup.add(lMesh);

      const light = new THREE.PointLight(glowHex, 1.35, 8.5, 1.4);
      lGroup.add(light);
      this.candleLights.push(light);
      return lGroup;
    };
    dojoGroup.add(createArenaBeacon(-2.6, 2.55, 'ARENA', 0x38bdf8));
    dojoGroup.add(createArenaBeacon(2.6, 2.55, 'ROSTER', 0xff6b6b));

    // 2. ARCHITECTURAL BACK-WALL 7-GAME ROSTER MATRIX (`z = -2.55`)
    const cyberBackPanel = new THREE.Mesh(new THREE.BoxGeometry(6.0, 3.8, 0.12), obsidianMat);
    cyberBackPanel.position.set(0, 2.2, -2.62);
    this.addCartoonOutline(cyberBackPanel, 0.024);
    dojoGroup.add(cyberBackPanel);

    const backAccentBar = new THREE.Mesh(new THREE.BoxGeometry(6.05, 0.07, 0.14), goldMat);
    backAccentBar.position.set(0, 4.08, -2.62);
    dojoGroup.add(backAccentBar);

    const createGameWallPlaque = (cfg, w, h, x, y, z) => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 360;
      const ctx = c.getContext('2d');
      const tex = new THREE.CanvasTexture(c);
      tex.minFilter = THREE.LinearFilter;

      const drawPlaque = (artImg) => {
        ctx.fillStyle = '#14161f';
        ctx.fillRect(0, 0, 512, 360);
        ctx.strokeStyle = cfg.accent;
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, 500, 348);

        ctx.save();
        ctx.beginPath();
        ctx.rect(14, 14, 484, 240);
        ctx.clip();
        if (artImg) {
          const targetW = 484;
          const targetH = 240;
          const srcW = artImg.naturalWidth || artImg.width || targetW;
          const srcH = artImg.naturalHeight || artImg.height || targetH;
          const scale = Math.max(targetW / srcW, targetH / srcH);
          const dw = srcW * scale;
          const dh = srcH * scale;
          ctx.drawImage(artImg, 14 + (targetW - dw) * 0.5, 14 + (targetH - dh) * 0.5, dw, dh);
        } else {
          ctx.fillStyle = '#1d2130';
          ctx.fillRect(14, 14, 484, 240);
          ctx.fillStyle = cfg.accent;
          ctx.font = 'bold 42px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(cfg.shortTag, 256, 142);
        }
        ctx.restore();

        ctx.fillStyle = '#101218';
        ctx.fillRect(14, 256, 484, 90);
        ctx.fillStyle = cfg.accent;
        ctx.fillRect(14, 256, 8, 90);

        ctx.textAlign = 'left';
        ctx.fillStyle = '#fbf6ea';
        ctx.font = 'bold 28px "Georgia", serif';
        ctx.fillText(cfg.title, 34, 294);
        ctx.fillStyle = '#a8a095';
        ctx.font = 'bold 17px monospace';
        ctx.fillText(`${cfg.platform}  •  UID & RANK PENDING`, 34, 328);
        tex.needsUpdate = true;
      };

      drawPlaque(null);
      const artImg = new Image();
      artImg.onload = () => drawPlaque(artImg);
      artImg.src = `assets/gaming/${cfg.file}`;

      const plaqueFrame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, h + 0.08, 0.06), cyberDarkMat);
      plaqueFrame.position.set(x, y, z);
      this.addCartoonOutline(plaqueFrame, 0.014);
      dojoGroup.add(plaqueFrame);

      const plaqueFace = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ map: tex })
      );
      plaqueFace.position.set(x, y, z + 0.036);
      plaqueFace.userData = {
        targetChapter: 'gaming',
        targetProject: `game_${cfg.slug}`,
        label: `${cfg.title} (${cfg.platform}) — Open Cyber Sanctuary`
      };
      dojoGroup.add(plaqueFace);
      this.clickableObjects.push(plaqueFace);
    };

    const flagshipValorant = {
      slug: 'valorant',
      file: 'valorant.jpg',
      title: 'VALORANT',
      shortTag: '5v5 FPS',
      platform: 'PC // RIOT GAMES',
      accent: '#ff4655'
    };
    createGameWallPlaque(flagshipValorant, 2.02, 1.38, 0, 2.86, -2.54);

    const wallWingGames = [
      { slug: 'clash-of-clans', file: 'clash-of-clans.jpg', title: 'CLASH OF CLANS', shortTag: 'COC', platform: 'SUPERCELL', accent: '#f59e0b', x: -2.02, y: 3.36 },
      { slug: 'free-fire', file: 'free-fire.jpg', title: 'FREE FIRE', shortTag: 'FF BR', platform: 'GARENA', accent: '#f97316', x: -2.02, y: 2.38 },
      { slug: 'cod-mobile', file: 'cod-mobile.jpg', title: 'COD: MOBILE', shortTag: 'CODM', platform: 'ACTIVISION', accent: '#38bdf8', x: -2.02, y: 1.40 },
      { slug: 'fc-mobile', file: 'fc-mobile.jpg', title: 'FC MOBILE', shortTag: 'FCM', platform: 'EA SPORTS', accent: '#34d399', x: 2.02, y: 3.36 },
      { slug: 'chess-com', file: 'chess-com.png', title: 'CHESS.COM', shortTag: 'CHESS', platform: 'STRATEGY', accent: '#d4af37', x: 2.02, y: 2.38 },
      { slug: 'clash-royale', file: 'clash-royale.jpg', title: 'CLASH ROYALE', shortTag: 'CR', platform: 'SUPERCELL', accent: '#60a5fa', x: 2.02, y: 1.40 }
    ];
    wallWingGames.forEach(g => createGameWallPlaque(g, 1.28, 0.84, g.x, g.y, -2.54));

    // 3. WEST STATION: VALORANT TACTICAL PRO CABINET (`-1.95, 0.24, -0.45`)
    const arcadeGroup = new THREE.Group();
    arcadeGroup.position.set(-1.95, 0.24, -0.45);
    arcadeGroup.rotation.y = 0.26;

    const cabBase = new THREE.Mesh(new THREE.BoxGeometry(1.16, 1.90, 0.90), cyberDarkMat);
    cabBase.position.y = 0.95;
    cabBase.castShadow = true;
    this.addCartoonOutline(cabBase, 0.02);
    arcadeGroup.add(cabBase);

    const marqueeHood = new THREE.Mesh(new THREE.BoxGeometry(1.20, 0.34, 1.02), obsidianMat);
    marqueeHood.position.set(0, 1.78, 0.05);
    this.addCartoonOutline(marqueeHood, 0.018);
    arcadeGroup.add(marqueeHood);

    const trimL = new THREE.Mesh(new THREE.BoxGeometry(0.032, 1.92, 0.04), accentCyanMat);
    trimL.position.set(-0.58, 0.96, 0.45);
    arcadeGroup.add(trimL);

    const trimR = new THREE.Mesh(new THREE.BoxGeometry(0.032, 1.92, 0.04), accentCrimsonMat);
    trimR.position.set(0.58, 0.96, 0.45);
    arcadeGroup.add(trimR);

    const leftArtMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.90, 1.84),
      new THREE.MeshStandardMaterial({ map: arcadeSideLeft, roughness: 0.35, metalness: 0.2 })
    );
    leftArtMesh.position.set(-0.585, 0.95, 0);
    leftArtMesh.rotation.y = -Math.PI / 2;
    arcadeGroup.add(leftArtMesh);

    const rightArtMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.90, 1.84),
      new THREE.MeshStandardMaterial({ map: arcadeSideRight, roughness: 0.35, metalness: 0.2 })
    );
    rightArtMesh.position.set(0.585, 0.95, 0);
    rightArtMesh.rotation.y = Math.PI / 2;
    arcadeGroup.add(rightArtMesh);

    const mCanvas = document.createElement('canvas');
    mCanvas.width = 256;
    mCanvas.height = 64;
    const mctx = mCanvas.getContext('2d');
    mctx.fillStyle = '#0e1118';
    mctx.fillRect(0, 0, 256, 64);
    mctx.strokeStyle = '#ff4655';
    mctx.lineWidth = 4;
    mctx.strokeRect(3, 3, 250, 58);
    mctx.fillStyle = '#fbf6ea';
    mctx.font = '900 22px monospace';
    mctx.textAlign = 'center';
    mctx.fillText('VALORANT RIG', 128, 28);
    mctx.font = '11px monospace';
    mctx.fillStyle = '#38bdf8';
    mctx.fillText('5V5 TACTICAL // UID PENDING', 128, 49);

    const marquee = new THREE.Mesh(
      new THREE.PlaneGeometry(1.10, 0.28),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(mCanvas) })
    );
    marquee.position.set(0, 1.78, 0.47);
    arcadeGroup.add(marquee);

    const arcadeCanvas = document.createElement('canvas');
    arcadeCanvas.width = 256;
    arcadeCanvas.height = 256;
    const actx = arcadeCanvas.getContext('2d');
    const arcadeTexture = new THREE.CanvasTexture(arcadeCanvas);
    const arcadeScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.98, 0.80),
      new THREE.MeshBasicMaterial({ map: arcadeTexture })
    );
    arcadeScreen.position.set(0, 1.22, 0.45);
    arcadeScreen.rotation.x = -0.15;
    arcadeGroup.add(arcadeScreen);
    this.arcadeCRT = { canvas: arcadeCanvas, ctx: actx, texture: arcadeTexture };

    const ctrlShelf = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.12, 0.42), new THREE.MeshStandardMaterial({ color: 0x1f1d24, metalness: 0.55 }));
    ctrlShelf.position.set(0, 0.80, 0.56);
    ctrlShelf.rotation.x = 0.2;
    arcadeGroup.add(ctrlShelf);
    const panelOverlay = new THREE.Mesh(
      new THREE.PlaneGeometry(1.10, 0.36),
      new THREE.MeshStandardMaterial({ map: arcadePanel, roughness: 0.32, metalness: 0.35 })
    );
    panelOverlay.position.set(0, 0.062, 0);
    panelOverlay.rotation.x = -Math.PI / 2;
    ctrlShelf.add(panelOverlay);

    [-0.34, 0.34].forEach((jx, ji) => {
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.12, 8), goldMat);
      shaft.position.set(jx, 0.92, 0.54);
      arcadeGroup.add(shaft);
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 10), ji === 0 ? accentCyanMat : accentCrimsonMat);
      ball.position.set(jx, 0.98, 0.54);
      arcadeGroup.add(ball);
    });

    arcadeGroup.userData = {
      targetChapter: 'gaming',
      targetProject: 'gaming_arcade',
      isArcade: true,
      label: 'Valorant Tactical Rig // Inspect FPS Setup'
    };
    dojoGroup.add(arcadeGroup);
    this.clickableObjects.push(arcadeScreen, cabBase);

    // 4. CENTERPIECE: 3D CHESSBOARD & ARENA TACTICAL CRYSTAL ALTAR (`0, 0.24, -0.75`)
    const altarGroup = new THREE.Group();
    altarGroup.position.set(0, 0.24, -0.75);

    const altarPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.72, 0.82, 8), obsidianMat);
    altarPedestal.position.y = 0.41;
    altarPedestal.castShadow = true;
    this.addCartoonOutline(altarPedestal, 0.02);
    altarGroup.add(altarPedestal);

    const altarTop = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.08, 1.12), yakisugiMat);
    altarTop.position.y = 0.86;
    this.addCartoonOutline(altarTop, 0.016);
    altarGroup.add(altarTop);

    const chessCanvas = document.createElement('canvas');
    chessCanvas.width = 256;
    chessCanvas.height = 256;
    const chctx = chessCanvas.getContext('2d');
    for (let r = 0; r < 8; r++) {
      for (let col = 0; col < 8; col++) {
        chctx.fillStyle = (r + col) % 2 === 0 ? '#f4ede0' : '#26221e';
        chctx.fillRect(col * 32, r * 32, 32, 32);
      }
    }
    chctx.strokeStyle = '#d4af37';
    chctx.lineWidth = 8;
    chctx.strokeRect(4, 4, 248, 248);

    const boardMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.96, 0.96),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(chessCanvas) })
    );
    boardMesh.rotation.x = -Math.PI / 2;
    boardMesh.position.y = 0.905;
    altarGroup.add(boardMesh);

    const kingBase = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.085, 0.22, 10), ivoryMat);
    kingBase.position.set(-0.18, 1.01, 0.14);
    this.addCartoonOutline(kingBase, 0.012);
    altarGroup.add(kingBase);
    const kingCrown = new THREE.Mesh(new THREE.OctahedronGeometry(0.055), goldMat);
    kingCrown.position.set(-0.18, 1.16, 0.14);
    altarGroup.add(kingCrown);

    const knightPiece = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.22, 6), accentCrimsonMat);
    knightPiece.position.set(0.20, 1.01, -0.16);
    this.addCartoonOutline(knightPiece, 0.012);
    altarGroup.add(knightPiece);

    // Hovering Arena Tactical Prism Core (`valorantSpike` animated smoothly above board)
    const spikeCore = new THREE.Group();
    spikeCore.position.set(0, 1.52, 0);
    const outerPrism = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), obsidianMat);
    outerPrism.scale.set(0.9, 1.35, 0.9);
    this.addCartoonOutline(outerPrism, 0.016);
    spikeCore.add(outerPrism);

    const innerPrism = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), accentCyanMat);
    innerPrism.scale.set(0.8, 1.2, 0.8);
    spikeCore.add(innerPrism);

    for (let s = 0; s < 4; s++) {
      const shard = new THREE.Mesh(new THREE.TetrahedronGeometry(0.048, 0), goldMat);
      spikeCore.add(shard);
      this.spikeCrystals.push({ mesh: shard, phase: (s * Math.PI) / 2, radius: 0.36, speed: 1.9 });
    }
    altarGroup.add(spikeCore);
    this.valorantSpike = spikeCore;

    altarGroup.userData = {
      targetChapter: 'gaming',
      targetProject: 'strategy_table',
      label: 'Chess.com & Strategy Altar // Inspect Roster'
    };
    dojoGroup.add(altarGroup);
    this.clickableObjects.push(altarPedestal, boardMesh, outerPrism);

    // 5. EAST STATION: MOBILE ESPORTS & MULTI-ARENA COMMAND DESK (`1.85, 0.24, -0.75`)
    const stationGroup = new THREE.Group();
    stationGroup.position.set(1.85, 0.24, -0.75);
    stationGroup.rotation.y = -0.30;

    const desk = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.11, 1.02), cyberDarkMat);
    desk.position.set(0, 0.96, 0);
    desk.castShadow = true;
    this.addCartoonOutline(desk, 0.018);
    stationGroup.add(desk);
    [-0.95, 0.95].forEach(lx => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.96, 0.82), obsidianMat);
      leg.position.set(lx, 0.48, 0);
      this.addCartoonOutline(leg, 0.015);
      stationGroup.add(leg);
    });

    const createEsportsScreen = (titleLine, subLine, listLines, accentHex) => {
      const sc = document.createElement('canvas');
      sc.width = 384;
      sc.height = 240;
      const sctx = sc.getContext('2d');
      sctx.fillStyle = '#0e1118';
      sctx.fillRect(0, 0, 384, 240);
      sctx.strokeStyle = accentHex;
      sctx.lineWidth = 6;
      sctx.strokeRect(4, 4, 376, 232);
      sctx.fillStyle = accentHex;
      sctx.font = 'bold 20px monospace';
      sctx.fillText(titleLine, 20, 42);
      sctx.fillStyle = '#9ca3af';
      sctx.font = '14px monospace';
      sctx.fillText(subLine, 20, 68);
      listLines.forEach((line, li) => {
        sctx.fillStyle = '#fbf6ea';
        sctx.font = 'bold 19px monospace';
        sctx.fillText(line, 24, 118 + li * 36);
      });
      return new THREE.CanvasTexture(sc);
    };

    const leftMonTex = createEsportsScreen(
      'SQUAD // MOBILE ARENAS',
      'CLAN WAR • BATTLE ROYALE • ROYALE',
      ['▸ CLASH OF CLANS   [UID SOON]', '▸ FREE FIRE        [UID SOON]', '▸ CLASH ROYALE     [UID SOON]'],
      '#f59e0b'
    );
    const rightMonTex = createEsportsScreen(
      'COMPETITIVE // HUB',
      'SPEC OPS • FOOTBALL • 64-SQUARE',
      ['▸ COD: MOBILE      [UID SOON]', '▸ FC MOBILE        [UID SOON]', '▸ CHESS.COM        [ELO SOON]'],
      '#38bdf8'
    );

    [-0.50, 0.50].forEach((mx, mi) => {
      const monHousing = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.55, 0.06), obsidianMat);
      monHousing.position.set(mx, 1.38, -0.08);
      monHousing.rotation.y = mi === 0 ? 0.20 : -0.20;
      this.addCartoonOutline(monHousing, 0.015);
      stationGroup.add(monHousing);

      const monScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.84, 0.50),
        new THREE.MeshBasicMaterial({ map: mi === 0 ? leftMonTex : rightMonTex })
      );
      monScreen.position.set(mx, 1.38, -0.045);
      monScreen.rotation.y = mi === 0 ? 0.20 : -0.20;
      stationGroup.add(monScreen);
    });

    const tabletStand = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.26, 0.04), obsidianMat);
    tabletStand.position.set(0, 1.12, 0.22);
    tabletStand.rotation.x = -0.55;
    this.addCartoonOutline(tabletStand, 0.012);
    stationGroup.add(tabletStand);

    const gChair = new THREE.Group();
    gChair.position.set(0.65, 0, 0.78);
    gChair.rotation.y = -0.65;
    const chairSeat = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.10, 0.54), obsidianMat);
    chairSeat.position.y = 0.50;
    this.addCartoonOutline(chairSeat, 0.015);
    gChair.add(chairSeat);
    const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.78, 0.10), cyberDarkMat);
    chairBack.position.set(0, 0.90, 0.22);
    chairBack.rotation.x = 0.1;
    this.addCartoonOutline(chairBack, 0.015);
    gChair.add(chairBack);
    const chairStem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.45, 8), obsidianMat);
    chairStem.position.y = 0.23;
    gChair.add(chairStem);
    stationGroup.add(gChair);

    stationGroup.userData = {
      targetChapter: 'gaming',
      targetProject: 'mobile_arena',
      label: 'Mobile & Squad Command Rig // Inspect Roster'
    };
    dojoGroup.add(stationGroup);
    this.clickableObjects.push(desk, tabletStand);

    // 6. FRONT-EDGE TRIO CATEGORY PODIUMS
    const trophyData = [
      { game: 'FPS ROSTER', text: 'VALORANT · FF · CODM', x: -2.35, z: 1.85, hex: 0x38bdf8 },
      { game: 'STRATEGY', text: 'CHESS.COM · CLASH OF CLANS', x: 0, z: 2.15, hex: 0xd4af37 },
      { game: 'ARENA & PITCH', text: 'CLASH ROYALE · FC MOBILE', x: 2.35, z: 1.85, hex: 0xc8102e }
    ];

    trophyData.forEach(tr => {
      const pGroup = new THREE.Group();
      pGroup.position.set(tr.x, 0.24, tr.z);

      const tRing = new THREE.Mesh(new THREE.TorusGeometry(0.30, 0.02, 6, 16), new THREE.MeshBasicMaterial({ color: tr.hex }));
      tRing.rotation.x = Math.PI / 2;
      tRing.position.y = 0.02;
      pGroup.add(tRing);

      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.27, 0.46, 8), obsidianMat);
      plinth.position.y = 0.23;
      plinth.castShadow = true;
      this.addCartoonOutline(plinth, 0.016);
      pGroup.add(plinth);

      const trophy = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.26, 6), goldMat);
      trophy.position.y = 0.58;
      this.addCartoonOutline(trophy, 0.014);
      pGroup.add(trophy);

      const crown = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.02, 6, 12), goldMat);
      crown.rotation.x = Math.PI / 2;
      crown.position.y = 0.72;
      pGroup.add(crown);

      pGroup.userData = {
        targetChapter: 'gaming',
        targetProject: 'gaming_arcade',
        label: `${tr.game}: ${tr.text}`
      };
      dojoGroup.add(pGroup);
      this.clickableObjects.push(trophy, plinth);
    });

    [[-3.1, -2.6], [3.1, -2.6], [-3.1, 2.6], [3.1, 2.6]].forEach(([px, pz]) => {
      this.addCircleCollider(44 + px, -29 + pz, 0.26, 0.2, 4.8);
    });
    this.addBoxCollider(44, -31.62, 3.05, 0.22, 0.2, 4.2);
    this.addBoxCollider(42.05, -29.45, 0.65, 0.54, 0.2, 2.3);
    this.addCircleCollider(44, -29.75, 0.72, 0.2, 2.4);
    this.addBoxCollider(45.85, -29.75, 1.18, 0.62, 0.2, 2.2);
    this.addCircleCollider(41.65, -27.15, 0.36, 0.2, 1.3);
    this.addCircleCollider(44, -26.85, 0.36, 0.2, 1.3);
    this.addCircleCollider(46.35, -27.15, 0.36, 0.2, 1.3);

    this.scene.add(dojoGroup);
  }

  /* ============================================
     ZONE 3: 3D RETRO CRT LAB & OSCILLOSCOPE (Studio)
     ============================================ */
  buildRetroTerminalLab() {
    const labGroup = new THREE.Group();
    labGroup.position.set(36, 0, -48);

    const metalMat = this.createToonMat({ color: 0x262930 });
    const crtBodyMat = this.createToonMat({ color: 0x3b362f });
    const darkWoodMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('dark') });
    const stoneMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('stone') });
    const roofSlateMat = this.createToonMat({ color: 0xffffff, map: this.getJapaneseRoofTileTexture().map });
    const keyBeigeMat = this.createToonMat({ color: 0xe3d6b4 });
    const keyDarkMat = this.createToonMat({ color: 0x453e37 });
    const keyAccentMat = this.createToonMat({ color: 0x961a14 });
    const ceramicMat = this.createToonMat({ color: 0xf5f0eb });
    const phosphorGreenMat = new THREE.MeshBasicMaterial({ color: 0x4ee068 });

    // 0. Raised Industrial Workshop Deck, Hazard Trim, Canopy Frame & Overhead Studio Tube-Light
    const labPlatform = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.18, 5.6), metalMat);
    labPlatform.position.set(0, 0.09, -0.1);
    labPlatform.receiveShadow = true;
    this.addCartoonOutline(labPlatform, 0.025);
    labGroup.add(labPlatform);

    const hazStrip = new THREE.Mesh(new THREE.BoxGeometry(8.24, 0.05, 0.1), phosphorGreenMat);
    hazStrip.position.set(0, 0.18, 2.68);
    labGroup.add(hazStrip);

    const labStep = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.1, 0.7), stoneMat);
    labStep.position.set(-1.4, 0.05, 3.05);
    this.addCartoonOutline(labStep, 0.018);
    labGroup.add(labStep);

    // 4 Corner Gantry Columns & Overhead Hacker Workshop Pergola
    [[-3.7, -2.5], [3.7, -2.5], [-3.7, 2.3], [3.7, 2.3]].forEach(([px, pz]) => {
      const colPlinth = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 0.22, 8), stoneMat);
      colPlinth.position.set(px, 0.26, pz);
      labGroup.add(colPlinth);

      const col = new THREE.Mesh(new THREE.BoxGeometry(0.22, 4.4, 0.22), darkWoodMat);
      col.position.set(px, 2.35, pz);
      col.castShadow = true;
      this.addCartoonOutline(col, 0.022);
      labGroup.add(col);
    });

    const labRoof = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.16, 5.6), roofSlateMat);
    labRoof.position.set(0, 4.65, -0.1);
    labRoof.castShadow = true;
    this.addCartoonOutline(labRoof, 0.032);
    labGroup.add(labRoof);

    // Overhead Workshop Header Sign (`工房 // RETRO TERMINAL LAB`) & Phosphor Tube Light
    const labSignCanvas = document.createElement('canvas');
    labSignCanvas.width = 512;
    labSignCanvas.height = 96;
    const lsctx = labSignCanvas.getContext('2d');
    lsctx.fillStyle = '#091109';
    lsctx.fillRect(0, 0, 512, 96);
    lsctx.strokeStyle = '#4ee068';
    lsctx.lineWidth = 6;
    lsctx.strokeRect(5, 5, 502, 86);
    lsctx.fillStyle = '#4ee068';
    lsctx.font = 'bold 34px monospace';
    lsctx.textAlign = 'center';
    lsctx.textBaseline = 'middle';
    lsctx.fillText('工房 // RETRO CRT LAB', 256, 48);
    const labSign = new THREE.Mesh(
      new THREE.BoxGeometry(3.0, 0.48, 0.09),
      this.createToonMat({ map: new THREE.CanvasTexture(labSignCanvas) })
    );
    labSign.position.set(0, 4.35, 2.35);
    this.addCartoonOutline(labSign, 0.018);
    labGroup.add(labSign);

    const tubeLightBar = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 3.8, 8), phosphorGreenMat);
    tubeLightBar.rotation.z = Math.PI / 2;
    tubeLightBar.position.set(0, 4.2, 0.1);
    labGroup.add(tubeLightBar);

    // 1. Industrial Lab Desk & Vintage Swivel Stool
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.18, 2.6), darkWoodMat);
    tableTop.position.set(0, 1.4, 0);
    tableTop.castShadow = true;
    this.addCartoonOutline(tableTop, 0.022);
    labGroup.add(tableTop);

    const tableLeg = new THREE.BoxGeometry(0.18, 1.32, 0.18);
    [[-2.5, -1.05], [2.5, -1.05], [-2.5, 1.05], [2.5, 1.05]].forEach(([x, z]) => {
      const leg = new THREE.Mesh(tableLeg, metalMat);
      leg.position.set(x, 0.72, z);
      this.addCartoonOutline(leg, 0.016);
      labGroup.add(leg);
    });

    const stoolGroup = new THREE.Group();
    stoolGroup.position.set(0.1, 0.18, 1.45);
    const stoolCushion = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.1, 14), keyDarkMat);
    stoolCushion.position.y = 0.62;
    this.addCartoonOutline(stoolCushion, 0.016);
    stoolGroup.add(stoolCushion);
    const stoolStem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.58, 8), metalMat);
    stoolStem.position.y = 0.29;
    stoolGroup.add(stoolStem);
    const stoolRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.02, 6, 14), metalMat);
    stoolRing.rotation.x = Math.PI / 2;
    stoolRing.position.y = 0.25;
    stoolGroup.add(stoolRing);
    labGroup.add(stoolGroup);

    // 2. 3 Sculpted Retro CRT Monitors arranged in arc (Bezel rim + Rear Cathode Neck + Screen)
    const crtConfigs = [
      { x: -1.65, rotY: 0.28, title: 'ARCHITECH AST + MCP', color: '#4ee068', project: 'architech' },
      { x: 0, rotY: 0, title: 'IEEE MALWARE & SDN', color: '#ffb347', project: 'cpcnt' },
      { x: 1.65, rotY: -0.28, title: 'TF / SKLEARN AGRI AI', color: '#4ee068', project: 'agrisaksham' }
    ];

    crtConfigs.forEach((cfg) => {
      const crtGroup = new THREE.Group();
      crtGroup.position.set(cfg.x, 1.5, 0.1);
      crtGroup.rotation.y = cfg.rotY;

      // Sculpted Monitor Front Bezel Housing & Tapered Cathode Neck Rear Cowl
      const housing = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.98, 0.65), crtBodyMat);
      housing.position.y = 0.58;
      housing.castShadow = true;
      this.addCartoonOutline(housing, 0.02);
      crtGroup.add(housing);

      const cathodeRear = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.72, 0.45), metalMat);
      cathodeRear.position.set(0, 0.58, -0.45);
      this.addCartoonOutline(cathodeRear, 0.018);
      crtGroup.add(cathodeRear);

      // Curved Screen
      const screenCanvas = document.createElement('canvas');
      screenCanvas.width = 256;
      screenCanvas.height = 192;
      const ctx = screenCanvas.getContext('2d');
      ctx.fillStyle = '#091109';
      ctx.fillRect(0, 0, 256, 192);
      ctx.fillStyle = cfg.color;
      ctx.font = 'bold 15px monospace';
      ctx.fillText(`> ${cfg.title}`, 12, 30);
      ctx.font = '12px monospace';
      ctx.fillText('> STATUS: ACTIVE 60FPS', 12, 58);
      ctx.fillText('> AST NODES: 1,420 OK', 12, 82);
      ctx.fillText('> LATENCY: 12ms // PUNE', 12, 106);
      ctx.fillText('> PRESS DIAGNOSTIC', 12, 150);

      const screenTexture = new THREE.CanvasTexture(screenCanvas);
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.98, 0.74), new THREE.MeshBasicMaterial({ map: screenTexture }));
      screen.position.set(0, 0.60, 0.34);
      screen.userData = { targetChapter: 'studio', targetProject: cfg.project, isCRT: true, label: `Run Diagnostic: ${cfg.title}` };
      crtGroup.add(screen);
      this.clickableObjects.push(screen);
      this.crtMonitors.push({ canvas: screenCanvas, ctx, texture: screenTexture, color: cfg.color });

      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.16, 12), metalMat);
      stand.position.y = 0.08;
      this.addCartoonOutline(stand, 0.014);
      crtGroup.add(stand);

      labGroup.add(crtGroup);
    });

    // 4. Grounded Vintage 90s ATX Tower & Hardware Rack on Left Side of Lab
    const pcTower = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.15, 1.2), metalMat);
    pcTower.position.set(-1.95, 0.75, 0.2);
    this.addCartoonOutline(pcTower, 0.02);
    labGroup.add(pcTower);

    // Tall Steel Hardware Server Rack anchoring the Reel-to-Reel Tape Deck cleanly to the floor
    const synthRack = new THREE.Mesh(new THREE.BoxGeometry(1.48, 2.25, 0.56), metalMat);
    synthRack.position.set(-2.95, 1.3, -0.55);
    this.addCartoonOutline(synthRack, 0.02);
    labGroup.add(synthRack);

    // 5. Dual-Channel Oscilloscope with Animated Sine Wave & Graticule
    const oscCanvas = document.createElement('canvas');
    oscCanvas.width = 128;
    oscCanvas.height = 128;
    const octx = oscCanvas.getContext('2d');
    const oscTexture = new THREE.CanvasTexture(oscCanvas);

    const oscMesh = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.65, 0.7), crtBodyMat);
    oscMesh.position.set(2.4, 1.82, 0.2);
    this.addCartoonOutline(oscMesh, 0.018);
    labGroup.add(oscMesh);

    [-0.15, 0.15].forEach(oy => {
      const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 10), metalMat);
      knob.rotation.x = Math.PI / 2;
      knob.position.set(2.65, 1.82 + oy, 0.58);
      labGroup.add(knob);
    });

    const oscScreen = new THREE.Mesh(new THREE.CircleGeometry(0.24, 16), new THREE.MeshBasicMaterial({ map: oscTexture }));
    oscScreen.position.set(2.2, 1.82, 0.56);
    labGroup.add(oscScreen);
    this.oscilloscope = { canvas: oscCanvas, ctx: octx, texture: oscTexture };

    // 6. DETAILED MECHANICAL KEYBOARD with Instanced Keycaps (48 keys -> batched)
    const kbGroup = new THREE.Group();
    kbGroup.position.set(0, 1.5, 0.75);

    const kbBase = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.05, 0.55), crtBodyMat);
    this.addCartoonOutline(kbBase, 0.014);
    kbGroup.add(kbBase);

    const keyGeo = new THREE.BoxGeometry(0.09, 0.03, 0.09);
    const beigeKeys = [];
    const darkKeys = [];
    const accentKeys = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 12; c++) {
        const isEsc = (r === 0 && c === 0);
        const isEnter = (r === 2 && c === 11);
        const pos = [-0.62 + (c * 0.11), 0.035, -0.18 + (r * 0.12)];
        if (isEsc || isEnter) accentKeys.push(pos);
        else if (r === 0 || c === 0 || c >= 10) darkKeys.push(pos);
        else beigeKeys.push(pos);
      }
    }
    const kbDummy = new THREE.Object3D();
    [
      [beigeKeys, keyBeigeMat],
      [darkKeys, keyDarkMat],
      [accentKeys, keyAccentMat]
    ].forEach(([coords, mat]) => {
      const inst = new THREE.InstancedMesh(keyGeo, mat, coords.length);
      coords.forEach(([kx, ky, kz], idx) => {
        kbDummy.position.set(kx, ky, kz);
        kbDummy.updateMatrix();
        inst.setMatrixAt(idx, kbDummy.matrix);
      });
      inst.instanceMatrix.needsUpdate = true;
      kbGroup.add(inst);
    });
    const spacebar = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.03, 0.09), keyBeigeMat);
    spacebar.position.set(0, 0.035, 0.18);
    kbGroup.add(spacebar);
    labGroup.add(kbGroup);

    // Coiled Snaking Cable from Keyboard to Tower
    const cableCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.7, 1.5, 0.75),
      new THREE.Vector3(1.0, 1.45, 0.4),
      new THREE.Vector3(-1.0, 1.2, 0.2),
      new THREE.Vector3(-1.6, 0.9, 0.2)
    ]);
    const cableMesh = new THREE.Mesh(new THREE.TubeGeometry(cableCurve, 24, 0.015, 6, false), metalMat);
    labGroup.add(cableMesh);

    // Vintage Mouse on Mousepad
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.5), new THREE.MeshBasicMaterial({ color: 0x111111 }));
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(1.05, 1.51, 0.75);
    labGroup.add(pad);

    const mouseMesh = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, 0.26), keyBeigeMat);
    mouseMesh.position.set(1.05, 1.54, 0.75);
    labGroup.add(mouseMesh);

    // 7. Ceramic Coffee Mug with Animated Steam
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.10, 0.22, 12), ceramicMat);
    mug.position.set(-1.15, 1.6, 0.8);
    labGroup.add(mug);

    const coffeeSurface = new THREE.Mesh(new THREE.CircleGeometry(0.10, 12), new THREE.MeshBasicMaterial({ color: 0x221308 }));
    coffeeSurface.rotation.x = -Math.PI / 2;
    coffeeSurface.position.set(-1.15, 1.69, 0.8);
    labGroup.add(coffeeSurface);

    // 8. Stack of Hardcover Tech Manuals
    const bookColors = [0x8c2a22, 0x1d4a2d, 0x1c2833, 0xb58d3d];
    bookColors.forEach((bColor, bIdx) => {
      const book = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.09, 0.95), new THREE.MeshStandardMaterial({ color: bColor, roughness: 0.7 }));
      book.position.set(-2.0, 1.54 + (bIdx * 0.095), 0.75);
      book.rotation.y = (bIdx % 2 === 0 ? 0.08 : -0.06);
      labGroup.add(book);
    });

    // 9. Green Banker's Desk Lamp with Brass Arm
    const lampGroup = new THREE.Group();
    lampGroup.position.set(1.7, 1.5, 0.75);

    const lBase = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.18, 0.06, 12), new THREE.MeshStandardMaterial({ color: 0xb58d3d, metalness: 0.8 }));
    lampGroup.add(lBase);

    const lArm = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.6, 8), new THREE.MeshStandardMaterial({ color: 0xb58d3d, metalness: 0.8 }));
    lArm.position.set(0, 0.3, 0);
    lampGroup.add(lArm);

    const lShade = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 0.45, 12, 1, false, 0, Math.PI), new THREE.MeshStandardMaterial({
      color: 0x1d663b,
      roughness: 0.3,
      metalness: 0.2
    }));
    lShade.rotation.z = Math.PI / 2;
    lShade.position.set(0, 0.6, 0);
    lampGroup.add(lShade);

    const lampLight = new THREE.PointLight(0xffea9f, 1.6, 6, 1.4);
    lampLight.position.set(0, 0.52, 0);
    lampGroup.add(lampLight);
    labGroup.add(lampGroup);

    // 10. Vintage Reel-to-Reel Magnetic Tape Deck mounted cleanly atop Synth Rack (no floating!)
    const tapeDeckGroup = new THREE.Group();
    tapeDeckGroup.position.set(-2.95, 2.88, -0.55);

    const deckBody = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.95, 0.42), crtBodyMat);
    this.addCartoonOutline(deckBody, 0.018);
    tapeDeckGroup.add(deckBody);

    const reelGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.02, 16);
    reelGeo.rotateX(Math.PI / 2);
    const reelMat = new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 0.85, roughness: 0.2 });

    [-0.35, 0.35].forEach((rx, ri) => {
      const reel = new THREE.Mesh(reelGeo, reelMat);
      reel.position.set(rx, 0.15, 0.18);
      tapeDeckGroup.add(reel);

      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.03, 12), metalMat);
      hub.position.set(rx, 0.15, 0.19);
      hub.rotation.x = Math.PI / 2;
      tapeDeckGroup.add(hub);

      this.tapeReels.push({ mesh: reel, dir: ri === 0 ? 1 : -1, speed: 2.2 });
    });

    [-0.2, 0.2].forEach(vx => {
      const vu = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.02), new THREE.MeshBasicMaterial({ color: 0xfff9c4 }));
      vu.position.set(vx, -0.28, 0.18);
      tapeDeckGroup.add(vu);
    });

    labGroup.add(tapeDeckGroup);

    // 11. Breadboard Circuit with Blinking Multi-Color LEDs
    const bbGroup = new THREE.Group();
    bbGroup.position.set(-0.6, 1.5, 0.75);

    const bbBase = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.025, 0.35), new THREE.MeshStandardMaterial({ color: 0xf5f5f5, roughness: 0.5 }));
    bbGroup.add(bbBase);

    const ledColors = [0x4ee068, 0xffa033, 0x00e5ff, 0xe85338, 0x4ee068, 0xffeb3b];
    const sharedLedGeo = new THREE.SphereGeometry(0.02, 8, 8);
    ledColors.forEach((col, li) => {
      const led = new THREE.Mesh(sharedLedGeo, new THREE.MeshBasicMaterial({ color: col }));
      led.position.set(-0.18 + li * 0.07, 0.025, 0);
      bbGroup.add(led);

      this.blinkingLeds.push({ mesh: led, light: null, phase: li * 1.1, baseColor: col });
    });

    // Stack of 3.5" Floppy Disks
    const diskColors = [0x1e88e5, 0x43a047, 0xd81b60];
    diskColors.forEach((dcol, di) => {
      const disk = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.015, 0.24), new THREE.MeshStandardMaterial({ color: dcol, roughness: 0.6 }));
      disk.position.set(0.48, 1.51 + di * 0.018, 0.8);
      disk.rotation.y = di * 0.12;
      bbGroup.add(disk);
    });

    labGroup.add(bbGroup);

    // Orbiting 3D Holographic Polyhedral Code Wireframes
    const polyGeoList = [
      new THREE.DodecahedronGeometry(0.35),
      new THREE.IcosahedronGeometry(0.38),
      new THREE.OctahedronGeometry(0.32),
      new THREE.TetrahedronGeometry(0.30)
    ];

    polyGeoList.forEach((geo, idx) => {
      const mat = new THREE.MeshStandardMaterial({
        color: idx % 2 === 0 ? 0x4ee068 : 0x961a14,
        roughness: 0.3,
        metalness: 0.8,
        wireframe: true
      });
      const polyMesh = new THREE.Mesh(geo, mat);
      labGroup.add(polyMesh);
      this.orbitingPolyhedra.push({
        mesh: polyMesh,
        speed: 0.8 + idx * 0.35,
        radius: 1.8 + idx * 0.6,
        phase: idx * 1.5,
        height: 2.8 + (idx % 2 * 0.6)
      });
    });

    [[-3.7, -2.5], [3.7, -2.5], [-3.7, 2.3], [3.7, 2.3]].forEach(([px, pz]) => {
      this.addCircleCollider(36 + px, -48 + pz, 0.28, 0.15, 4.8);
    });
    this.addBoxCollider(33.05, -48.55, 0.78, 0.36, 0.18, 3.4);
    this.addBoxCollider(34.05, -47.8, 0.4, 0.65, 0.18, 1.4);
    this.addBoxCollider(36, -48, 2.85, 1.35, 0.18, 2.6);
    this.addCircleCollider(36.1, -46.55, 0.4, 0.18, 1.0);

    this.scene.add(labGroup);
  }

  /* ============================================
     ZONE 4: ZEN CHRONICLE GARDEN & SHISHI-ODOSHI (Experience)
     ============================================ */
  buildZenChronicleGarden() {
    const zenGroup = new THREE.Group();
    zenGroup.position.set(-34, 0, -48);

    const stoneMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('mossy') });
    const monolithMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('monolith') });
    const bambooMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonBambooTexture() });
    const cedarMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('cedar') });
    const darkWoodMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('dark') });
    const vermilionMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('vermilion') });

    // 0. Framed Karesansui Zen Gravel Enclosure & Border Curbing
    const gravelBed = new THREE.Mesh(
      new THREE.BoxGeometry(11.0, 0.08, 9.2),
      this.createToonMat({ color: 0xf4ecdc, map: this.getCartoonWashiGroundTexture(6, 5) })
    );
    gravelBed.position.set(0.1, 0.04, -3.7);
    gravelBed.receiveShadow = true;
    zenGroup.add(gravelBed);

    // Granite perimeter curbing beams around gravel courtyard
    [
      [0.1, -8.3, 11.4, 0.24],
      [-5.45, -3.7, 0.24, 9.4],
      [5.65, -3.7, 0.24, 9.4],
      [-3.1, 0.95, 4.8, 0.24],
      [3.6, 0.95, 4.1, 0.24]
    ].forEach(([cx, cz, w, d]) => {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(w, 0.16, d), stoneMat);
      curb.position.set(cx, 0.08, cz);
      this.addCartoonOutline(curb, 0.02);
      zenGroup.add(curb);
    });

    // Kyoto Bamboo Yotsume-gaki Diamond Fence framing North & West Garden Backedges (batched InstancedMesh)
    const fDummy = new THREE.Object3D();
    const fencePosts = [];
    for (let x = -5.2; x <= 5.4; x += 1.75) fencePosts.push([x, -8.25]);
    for (let z = -6.5; z <= -1.2; z += 1.75) fencePosts.push([-5.4, z]);
    const fPostInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.05, 0.06, 1.35, 8), bambooMat, fencePosts.length);
    fencePosts.forEach(([fx, fz], idx) => {
      fDummy.position.set(fx, 0.72, fz);
      fDummy.rotation.set(0, 0, 0);
      fDummy.updateMatrix();
      fPostInst.setMatrixAt(idx, fDummy.matrix);
    });
    fPostInst.instanceMatrix.needsUpdate = true;
    zenGroup.add(fPostInst);
    this.addInstancedOutline(fPostInst, zenGroup, 0.015);

    const nRail1 = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 10.9, 6), bambooMat);
    nRail1.rotation.z = Math.PI / 2;
    nRail1.position.set(0.1, 1.1, -8.25);
    zenGroup.add(nRail1);
    const nRail2 = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 10.9, 6), bambooMat);
    nRail2.rotation.z = Math.PI / 2;
    nRail2.position.set(0.1, 0.55, -8.25);
    zenGroup.add(nRail2);

    // Low Cedar Zen Viewing Bench near foreground entry
    const zenBench = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 0.65), cedarMat);
    zenBench.position.set(3.1, 0.45, 0.2);
    this.addCartoonOutline(zenBench, 0.018);
    zenGroup.add(zenBench);
    const zenRunner = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.03, 0.52), vermilionMat);
    zenRunner.position.set(3.1, 0.51, 0.2);
    zenGroup.add(zenRunner);
    [2.35, 3.85].forEach(lx => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.4, 0.52), darkWoodMat);
      leg.position.set(lx, 0.22, 0.2);
      zenGroup.add(leg);
    });

    // Warm Oribe Stone Garden Lantern beside Shishi-odoshi (zero extra PointLight)
    const oribeGroup = new THREE.Group();
    oribeGroup.position.set(3.9, 0.08, -1.6);
    const oPost = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.85, 0.24), stoneMat);
    oPost.position.y = 0.42;
    this.addCartoonOutline(oPost, 0.02);
    oribeGroup.add(oPost);
    const oCore = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 0.32), new THREE.MeshBasicMaterial({ color: 0xffd275 }));
    oCore.position.y = 1.02;
    this.addCartoonOutline(oCore, 0.018);
    oribeGroup.add(oCore);
    const oRoof = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.28, 4), stoneMat);
    oRoof.position.y = 1.32;
    oRoof.rotation.y = Math.PI / 4;
    this.addCartoonOutline(oRoof, 0.02);
    oribeGroup.add(oRoof);
    const oHalo = this.createGlowHalo(0xffaa33, 1.05, 0.4);
    oHalo.position.y = 1.02;
    oribeGroup.add(oHalo);
    zenGroup.add(oribeGroup);

    // 1. Karesansui Raked Gravel Ripples (elevated cleanly above gravelBed)
    const rippleMat = this.createToonMat({ color: 0xd8cdb8, side: THREE.DoubleSide });
    for (let r = 1.0; r <= 3.8; r += 0.55) {
      const ripple = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.1, 32), rippleMat);
      ripple.rotation.x = -Math.PI / 2;
      ripple.position.set(1.5, 0.09, -3.5);
      zenGroup.add(ripple);
    }

    // 2. SANZON ISHIGUMI (三尊石組) SACRED BOULDER TRIAD + Moss Cushions + Comic Outlines
    const rockTriad = new THREE.Group();
    rockTriad.position.set(1.5, 0.08, -3.5);

    const mossCollar = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.25, 0.1, 12), this.createToonMat({ color: 0xffffff, map: this.getCartoonFoliageTexture('moss') }));
    mossCollar.position.y = 0.04;
    this.addCartoonOutline(mossCollar, 0.02);
    rockTriad.add(mossCollar);

    const masterStone = new THREE.Mesh(new THREE.ConeGeometry(0.52, 1.3, 6), stoneMat);
    masterStone.position.y = 0.65;
    masterStone.rotation.y = 0.4;
    masterStone.castShadow = true;
    this.addCartoonOutline(masterStone, 0.026);
    rockTriad.add(masterStone);

    const leftStone = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.8, 5), stoneMat);
    leftStone.position.set(-0.68, 0.4, 0.22);
    leftStone.rotation.z = 0.2;
    this.addCartoonOutline(leftStone, 0.022);
    rockTriad.add(leftStone);

    const rightStone = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.72, 5), stoneMat);
    rightStone.position.set(0.68, 0.36, -0.15);
    rightStone.rotation.z = -0.25;
    this.addCartoonOutline(rightStone, 0.022);
    rockTriad.add(rightStone);

    zenGroup.add(rockTriad);

    // 3. Animated Shishi-odoshi (Bamboo Water Rocker) with Stone Catch Basin
    const fountainGroup = new THREE.Group();
    fountainGroup.position.set(2.8, 0.08, -2.4);

    const catchPool = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.6, 0.14, 12), stoneMat);
    catchPool.position.set(0, 0.07, 0.38);
    this.addCartoonOutline(catchPool, 0.018);
    fountainGroup.add(catchPool);

    const poolWater = new THREE.Mesh(new THREE.CircleGeometry(0.48, 12), new THREE.MeshBasicMaterial({ color: 0x64b5f6 }));
    poolWater.rotation.x = -Math.PI / 2;
    poolWater.position.set(0, 0.145, 0.38);
    fountainGroup.add(poolWater);

    [-0.3, 0.3].forEach(ox => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.92, 8), bambooMat);
      post.position.set(ox, 0.46, 0);
      this.addCartoonOutline(post, 0.015);
      fountainGroup.add(post);
    });

    const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.82, 8), bambooMat);
    spout.position.set(0, 0.8, 0.35);
    spout.rotation.x = Math.PI / 4;
    this.addCartoonOutline(spout, 0.014);
    fountainGroup.add(spout);

    const waterTrickle = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.5, 6), new THREE.MeshBasicMaterial({ color: 0x90caf9, transparent: true, opacity: 0.75 }));
    waterTrickle.position.set(0, 0.55, 0.55);
    fountainGroup.add(waterTrickle);

    const rockerPivot = new THREE.Group();
    rockerPivot.position.set(0, 0.45, 0);

    const rockerTube = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.12, 10), bambooMat);
    rockerTube.rotation.x = Math.PI / 2;
    rockerTube.position.z = -0.15;
    this.addCartoonOutline(rockerTube, 0.015);
    rockerPivot.add(rockerTube);
    fountainGroup.add(rockerPivot);

    const anvil = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, 0.42), stoneMat);
    anvil.position.set(0, 0.12, -0.65);
    this.addCartoonOutline(anvil, 0.018);
    fountainGroup.add(anvil);

    this.shishiOdoshi = { pivot: rockerPivot, angle: 0, phase: 0, lastClack: 0 };
    zenGroup.add(fountainGroup);

    // 4. Japanese Crimson Maple (Momiji) with Multi-Tier Canopies & Fallen Maple Leaves
    const momijiGroup = new THREE.Group();
    momijiGroup.position.set(-3.2, 0.08, -5.0);
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.24, 3.2, 8),
      darkWoodMat
    );
    trunk.position.y = 1.6;
    this.addCartoonOutline(trunk, 0.025);
    momijiGroup.add(trunk);

    [-0.4, 0.45].forEach((bx, bi) => {
      const bLimb = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 1.4, 6), darkWoodMat);
      bLimb.position.set(bx, 2.35, bi === 0 ? -0.15 : 0.18);
      bLimb.rotation.z = bi === 0 ? 0.55 : -0.52;
      momijiGroup.add(bLimb);
    });

    const crimsonMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonFoliageTexture('maple') });
    [[0, 3.1, 0.1, 0.95], [-0.75, 2.55, -0.25, 0.72], [0.78, 2.65, 0.25, 0.76], [0.1, 2.45, -0.5, 0.65]].forEach(([x, y, z, rad]) => {
      const foliage = new THREE.Mesh(new THREE.SphereGeometry(rad, 10, 8), crimsonMat);
      foliage.scale.set(1.35, 0.68, 1.25);
      foliage.position.set(x, y, z);
      this.addCartoonOutline(foliage, 0.028);
      momijiGroup.add(foliage);
    });

    // Instanced fallen maple leaves at tree base
    const leafInst = new THREE.InstancedMesh(new THREE.CircleGeometry(0.09, 5), this.createToonMat({ color: 0xb91c1c, side: THREE.DoubleSide }), 24);
    for (let i = 0; i < 24; i++) {
      const a = Math.random() * Math.PI * 2;
      const rad = 0.4 + Math.random() * 1.9;
      fDummy.position.set(Math.cos(a) * rad, 0.02, Math.sin(a) * rad);
      fDummy.rotation.set(-Math.PI / 2, 0, Math.random() * Math.PI);
      fDummy.updateMatrix();
      leafInst.setMatrixAt(i, fDummy.matrix);
    }
    leafInst.instanceMatrix.needsUpdate = true;
    momijiGroup.add(leafInst);
    zenGroup.add(momijiGroup);

    // 5. Sculpted Japanese Stone Chronicle Steles (Sekihi) with Plinths, Gabled Caps & Stepping Path
    const milestones = [
      { title: 'VIT PUNE', date: 'EXP 04/28', kanji: '学院', y: 1.55 },
      { title: 'PASSION TECH', date: 'JUL-DEC 25', kanji: '研鑽', y: 1.65 },
      { title: 'ATLAS CORPCO', date: 'JAN-MAY 26', kanji: '設計', y: 1.72 },
      { title: 'IEEE CIS LEAD', date: 'JUN-AUG 26', kanji: '統括', y: 1.80 }
    ];

    milestones.forEach((m, idx) => {
      const obeliskGroup = new THREE.Group();
      obeliskGroup.position.set(-1.8 + (idx * 1.2), 0.08, -2.5 - (idx * 1.2));

      // Two-step mossy stone plinth base
      const sPlinth = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.18, 0.52), stoneMat);
      sPlinth.position.y = 0.09;
      this.addCartoonOutline(sPlinth, 0.02);
      obeliskGroup.add(sPlinth);

      // Stepping stone approach in front of each stele
      const stepPad = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.05, 8), stoneMat);
      stepPad.position.set(0.1, 0.025, 0.65);
      obeliskGroup.add(stepPad);

      const obelisk = new THREE.Mesh(new THREE.BoxGeometry(0.52, m.y, 0.3), monolithMat);
      obelisk.position.y = 0.18 + m.y / 2;
      obelisk.castShadow = true;
      this.addCartoonOutline(obelisk, 0.025);
      obeliskGroup.add(obelisk);

      // Traditional Stone Stele Roof Cap (Kasagi)
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.24, 4), stoneMat);
      cap.position.y = 0.18 + m.y + 0.12;
      cap.rotation.y = Math.PI / 4;
      this.addCartoonOutline(cap, 0.022);
      obeliskGroup.add(cap);

      const mCanvas = document.createElement('canvas');
      mCanvas.width = 128;
      mCanvas.height = 256;
      const mctx = mCanvas.getContext('2d');
      mctx.fillStyle = '#171412';
      mctx.fillRect(0, 0, 128, 256);
      mctx.strokeStyle = '#961a14';
      mctx.lineWidth = 6;
      mctx.strokeRect(5, 5, 118, 246);
      mctx.fillStyle = '#d4af37';
      mctx.font = 'bold 38px serif';
      mctx.textAlign = 'center';
      mctx.fillText(m.kanji, 64, 68);
      mctx.font = 'bold 16px monospace';
      mctx.fillStyle = '#ffffff';
      mctx.fillText(m.date, 64, 130);
      mctx.font = 'bold 12px monospace';
      mctx.fillStyle = '#e5dcc8';
      mctx.fillText(m.title, 64, 175);

      const mFace = new THREE.Mesh(new THREE.PlaneGeometry(0.46, m.y * 0.88), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(mCanvas) }));
      mFace.position.set(0, 0.18 + m.y / 2, 0.16);
      obeliskGroup.add(mFace);

      obeliskGroup.userData = { targetChapter: 'experience', label: `Milestone: ${m.title} (${m.date})` };
      zenGroup.add(obeliskGroup);
      this.clickableObjects.push(obeliskGroup);
    });

    this.addBoxCollider(-33.9, -56.25, 5.7, 0.25, 0, 1.6);
    this.addBoxCollider(-39.45, -51.7, 0.25, 4.7, 0, 1.6);
    this.addBoxCollider(-28.35, -51.7, 0.25, 4.7, 0, 0.9);
    this.addCircleCollider(-32.5, -51.5, 1.22, 0, 2.0);
    this.addCircleCollider(-31.2, -50.4, 0.72, 0, 1.5);
    this.addCircleCollider(-30.1, -49.6, 0.34, 0, 1.8);
    this.addBoxCollider(-30.9, -47.8, 1.14, 0.38, 0, 0.95);
    this.addCircleCollider(-37.2, -53.0, 0.45, 0, 3.5);
    milestones.forEach((_, idx) => {
      this.addBoxCollider(-35.8 + idx * 1.2, -50.5 - idx * 1.2, 0.42, 0.32, 0, 2.3);
    });

    this.scene.add(zenGroup);
  }

  /* ============================================
     ZONE 5: OCEAN DOCK, LOTUS & SEA TORII (Contact)
     ============================================ */
  buildContactWaterDock() {
    const dockGroup = new THREE.Group();
    dockGroup.position.set(0, 0, -78);

    const woodPlankMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('cedar') });
    const darkWoodMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('dark') });
    const vermilionMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('vermilion') });
    const roofSlateMat = this.createToonMat({ color: 0xffffff, map: this.getJapaneseRoofTileTexture().map });
    const stoneMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('mossy') });
    const brassMat = this.createToonMat({ color: 0xd4af37 });
    const ropeMat = this.createToonMat({ color: 0xc4a36e });

    // 1. Harbor Entry Pier Planks (z: 0 to -7.2 -> world -78 to -85.2) + Waterfront Terrace (z: -7.2 to -14.6)
    const pierThreshold = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.24, 0.9), stoneMat);
    pierThreshold.position.set(0, 0.36, 0.65);
    this.addCartoonOutline(pierThreshold, 0.02);
    dockGroup.add(pierThreshold);

    [-1.45, 1.45].forEach(sx => {
      const stringer = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 7.6), darkWoodMat);
      stringer.position.set(sx, 0.48, -3.5);
      dockGroup.add(stringer);
    });

    const pierPlankCount = 16;
    const pierPlanks = new THREE.InstancedMesh(new THREE.BoxGeometry(3.6, 0.09, 0.42), woodPlankMat, pierPlankCount);
    pierPlanks.castShadow = true;
    pierPlanks.receiveShadow = true;
    pierPlanks.frustumCulled = false;
    const pDummy = new THREE.Object3D();
    for (let i = 0; i < pierPlankCount; i++) {
      pDummy.position.set(0, 0.6, -(i * 0.46));
      pDummy.updateMatrix();
      pierPlanks.setMatrixAt(i, pDummy.matrix);
    }
    pierPlanks.instanceMatrix.needsUpdate = true;
    dockGroup.add(pierPlanks);
    this.addInstancedOutline(pierPlanks, dockGroup, 0.018);

    // Wide Cedar Waterfront Dispatch Terrace (7.6m x 7.4m at z_local = -7.2..-14.6, world = -85.2..-92.6)
    const terraceSub = new THREE.Mesh(new THREE.BoxGeometry(7.7, 0.16, 7.5), darkWoodMat);
    terraceSub.position.set(0, 0.50, -10.9);
    this.addCartoonOutline(terraceSub, 0.022);
    dockGroup.add(terraceSub);

    const terracePlankCount = 16;
    const terracePlanks = new THREE.InstancedMesh(new THREE.BoxGeometry(7.55, 0.08, 0.43), woodPlankMat, terracePlankCount);
    terracePlanks.castShadow = true;
    terracePlanks.receiveShadow = true;
    terracePlanks.frustumCulled = false;
    for (let i = 0; i < terracePlankCount; i++) {
      pDummy.position.set(0, 0.605, -7.45 - i * 0.46);
      pDummy.updateMatrix();
      terracePlanks.setMatrixAt(i, pDummy.matrix);
    }
    terracePlanks.instanceMatrix.needsUpdate = true;
    dockGroup.add(terracePlanks);
    this.addInstancedOutline(terracePlanks, dockGroup, 0.016);

    // Harbor Entry Archway Framing Pier Entrance (clean English plaque)
    const archGroup = new THREE.Group();
    archGroup.position.set(0, 0, -0.3);
    [-1.85, 1.85].forEach(ax => {
      const aPost = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 3.8, 10), darkWoodMat);
      aPost.position.set(ax, 1.9, 0);
      this.addCartoonOutline(aPost, 0.024);
      archGroup.add(aPost);
    });
    const archLint = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.24, 0.28), vermilionMat);
    archLint.position.set(0, 3.72, 0);
    this.addCartoonOutline(archLint, 0.026);
    archGroup.add(archLint);
    const archCap = new THREE.Mesh(new THREE.BoxGeometry(4.9, 0.14, 0.44), roofSlateMat);
    archCap.position.set(0, 3.9, 0);
    this.addCartoonOutline(archCap, 0.024);
    archGroup.add(archCap);

    const hCanvas = document.createElement('canvas');
    hCanvas.width = 256;
    hCanvas.height = 64;
    const hctx = hCanvas.getContext('2d');
    hctx.fillStyle = '#181412';
    hctx.fillRect(0, 0, 256, 64);
    hctx.strokeStyle = '#d4af37';
    hctx.lineWidth = 4;
    hctx.strokeRect(4, 4, 248, 56);
    hctx.fillStyle = '#faf4e6';
    hctx.font = 'bold 21px monospace';
    hctx.textAlign = 'center';
    hctx.textBaseline = 'middle';
    hctx.fillText('CONNECT // HARBOR', 128, 32);
    const archSign = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.42, 0.08), this.createToonMat({ map: new THREE.CanvasTexture(hCanvas) }));
    archSign.position.set(0, 3.4, 0.06);
    this.addCartoonOutline(archSign, 0.016);
    archGroup.add(archSign);
    dockGroup.add(archGroup);

    // 2. Pier Pylons, Railing Posts & Waterfront Balustrade
    const pileGeo = new THREE.CylinderGeometry(0.11, 0.12, 1.55, 8);
    const pierPiles = [
      [-1.72, -1.2], [1.72, -1.2],
      [-1.72, -4.2], [1.72, -4.2],
      [-1.72, -7.2], [1.72, -7.2],
      [-3.72, -7.2], [3.72, -7.2],
      [-3.72, -10.9], [3.72, -10.9],
      [-3.72, -14.45], [3.72, -14.45],
      [-1.35, -14.45], [1.35, -14.45]
    ];
    pierPiles.forEach(([x, z]) => {
      const pile = new THREE.Mesh(pileGeo, darkWoodMat);
      pile.position.set(x, 0.52, z);
      this.addCartoonOutline(pile, 0.016);
      dockGroup.add(pile);

      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.05, 8), brassMat);
      cap.position.set(x, 1.31, z);
      dockGroup.add(cap);
    });

    // Clean cedar horizontal guardrails along pier & terrace perimeter (keeping center ocean overlook clear)
    const addRailSegment = (x1, z1, x2, z2, y = 1.12) => {
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, len), woodPlankMat);
      rail.position.set((x1 + x2) * 0.5, y, (z1 + z2) * 0.5);
      rail.rotation.y = Math.atan2(dx, dz);
      this.addCartoonOutline(rail, 0.012);
      dockGroup.add(rail);
    };
    addRailSegment(-1.72, -1.2, -1.72, -7.2);
    addRailSegment(1.72, -1.2, 1.72, -7.2);
    addRailSegment(-1.72, -7.2, -3.72, -7.2);
    addRailSegment(1.72, -7.2, 3.72, -7.2);
    addRailSegment(-3.72, -7.2, -3.72, -14.45);
    addRailSegment(3.72, -7.2, 3.72, -14.45);
    addRailSegment(-3.72, -14.45, 3.72, -14.45);

    // Subtle pier/terrace edge colliders so players stay safely inside cedar boardwalk
    this.addBoxCollider(-1.82, -82.2, 0.14, 3.2, 0, 2.0);
    this.addBoxCollider(1.82, -82.2, 0.14, 3.2, 0, 2.0);
    this.addBoxCollider(-3.82, -88.9, 0.14, 3.8, 0, 2.0);
    this.addBoxCollider(3.82, -88.9, 0.14, 3.8, 0, 2.0);
    this.addBoxCollider(0, -92.55, 3.9, 0.16, 0, 2.0);

    // Warm Maritime Corner Lanterns at North Overlook Corners
    [-1.35, 1.35].forEach((lx, idx) => {
      const mLantern = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.34, 8), new THREE.MeshBasicMaterial({ color: 0xffd67a }));
      mLantern.position.set(lx, 1.52, -14.45);
      this.addCartoonOutline(mLantern, 0.015);
      dockGroup.add(mLantern);

      if (idx === 0) {
        const dockLanternLight = new THREE.PointLight(0xffa834, 1.6, 14, 1.4);
        dockLanternLight.position.set(0, 2.1, -13.5);
        dockGroup.add(dockLanternLight);
        this.candleLights.push(dockLanternLight);
      }
    });

    // Center North Rail Compass Crest Plaque: "CONNECT ME" (clean, unobstructed Mt. Fuji view above)
    const crestCanvas = document.createElement('canvas');
    crestCanvas.width = 512;
    crestCanvas.height = 128;
    const cctx = crestCanvas.getContext('2d');
    cctx.fillStyle = '#fbf6eb';
    cctx.fillRect(0, 0, 512, 128);
    cctx.strokeStyle = '#1f1b17';
    cctx.lineWidth = 6;
    cctx.strokeRect(8, 8, 496, 112);
    cctx.fillStyle = '#b91c1c';
    cctx.fillRect(24, 24, 10, 80);
    cctx.fillStyle = '#1a1614';
    cctx.font = 'bold 42px "Georgia", serif';
    cctx.textAlign = 'center';
    cctx.fillText('CONNECT ME', 266, 62);
    cctx.fillStyle = '#6b6157';
    cctx.font = 'bold 18px monospace';
    cctx.fillText('HARBOR DISPATCH HUB // SELECT A KIOSK', 266, 96);
    const crestMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.38, 0.06),
      this.createToonMat({ map: new THREE.CanvasTexture(crestCanvas) })
    );
    crestMesh.position.set(0, 1.05, -14.32);
    crestMesh.rotation.x = -0.45;
    this.addCartoonOutline(crestMesh, 0.014);
    crestMesh.userData = { targetChapter: 'contact', label: 'CONNECT ME: Open Contact Hub' };
    dockGroup.add(crestMesh);
    this.clickableObjects.push(crestMesh);

    // 3. Expansive Multi-Wave Ocean Water Plane (280m x 160m) - GPU Vertex Wave Displacement
    const waterGeo = new THREE.PlaneGeometry(280, 160, this.isMobile ? 20 : 48, this.isMobile ? 14 : 36);
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x3d7ecc,
      roughness: 0.12,
      metalness: 0.88,
      transparent: true,
      opacity: 0.78
    });
    waterMat.customProgramCacheKey = () => 'gpu_water_wave';
    waterMat.onBeforeCompile = (shader) => {
      shader.uniforms.uWaterTime = this.waterTimeUniform;
      shader.vertexShader = 'uniform float uWaterTime;\n' + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         float w1 = sin(transformed.x * 0.8 + uWaterTime * 2.2) * 0.12;
         float w2 = cos(transformed.y * 0.7 + uWaterTime * 1.6) * 0.10;
         float w3 = sin((transformed.x + transformed.y) * 0.5 + uWaterTime * 2.8) * 0.04;
         transformed.z += w1 + w2 + w3;`
      );
    };
    this.waterMesh = new THREE.Mesh(waterGeo, waterMat);
    this.waterMesh.rotation.x = -Math.PI / 2;
    this.waterMesh.position.set(0, 0.25, -55);
    dockGroup.add(this.waterMesh);

    // 4. HARBOR CONTACT KIOSKS (Spacious Flanking Pedestals on the Terrace + Sleek Moored Sailboat)
    this.buildHarborContactKiosks(dockGroup, { darkWoodMat, woodPlankMat, stoneMat, brassMat, vermilionMat });
    this.buildConnectBoat(dockGroup);

    // Floating Message in a Bottle bobbing near pier in open water
    const bottleGroup = new THREE.Group();
    bottleGroup.position.set(-2.9, 0.32, -4.5);

    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x80deea,
      roughness: 0.1,
      metalness: 0.1,
      transparent: true,
      opacity: 0.55
    });
    const corkMat = new THREE.MeshStandardMaterial({ color: 0xa1887f, roughness: 0.9 });
    const parchmentMat = new THREE.MeshStandardMaterial({ color: 0xfff9c4, roughness: 0.8 });

    const bottleBody = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.34, 12), glassMat);
    bottleBody.rotation.z = Math.PI / 3;
    bottleGroup.add(bottleBody);

    const bottleNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.12, 10), glassMat);
    bottleNeck.position.set(0.18, 0.1, 0);
    bottleNeck.rotation.z = Math.PI / 3;
    bottleGroup.add(bottleNeck);

    const cork = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.032, 0.05, 10), corkMat);
    cork.position.set(0.24, 0.13, 0);
    cork.rotation.z = Math.PI / 3;
    bottleGroup.add(cork);

    const scrollInside = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.22, 8), parchmentMat);
    scrollInside.rotation.z = Math.PI / 3;
    bottleGroup.add(scrollInside);

    bottleGroup.userData = {
      isMessageBottle: true,
      targetChapter: 'contact',
      targetProject: 'drift_bottle',
      label: 'Read Drift Bottle Message'
    };
    dockGroup.add(bottleGroup);
    this.clickableObjects.push(bottleBody);
    this.messageBottle = bottleGroup;

    // 6. Floating Lotus Blossoms on water
    const lotusMat = this.createToonMat({ color: 0xf48fb1 });
    const padMat = this.createToonMat({ color: 0x2d6a4f });
    [[-2.8, -2.5], [2.8, -3.2], [-2.8, -6.2], [2.8, -5.8]].forEach(([lx, lz]) => {
      const pad = new THREE.Mesh(new THREE.CircleGeometry(0.26, 12), padMat);
      pad.rotation.x = -Math.PI / 2;
      pad.position.set(lx, 0.28, lz);
      dockGroup.add(pad);

      const blossom = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.2, 6), lotusMat);
      blossom.position.set(lx, 0.38, lz);
      this.addCartoonOutline(blossom, 0.015);
      dockGroup.add(blossom);
    });

    // 7. FLOATING WASHI PAPER LANTERNS (cleanly framed left & right)
    const lanternOffsets = [
      [-5.6, -9.0], [-5.2, -15.5], [5.8, -19.5],
      [-6.5, -23.5], [5.5, -26.0]
    ];
    lanternOffsets.forEach(([ox, oz], lIdx) => {
      const flGroup = new THREE.Group();
      flGroup.position.set(ox, 0.32, oz);

      const raft = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.42), woodPlankMat);
      this.addCartoonOutline(raft, 0.015);
      flGroup.add(raft);

      const wBox = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.36, 0.32), new THREE.MeshBasicMaterial({
        color: 0xffe6a3,
        transparent: true,
        opacity: 0.94
      }));
      wBox.position.y = 0.2;
      this.addCartoonOutline(wBox, 0.016);
      flGroup.add(wBox);

      const flameHalo = this.createGlowHalo(0xffaa33, 0.95);
      flameHalo.position.y = 0.2;
      flGroup.add(flameHalo);

      dockGroup.add(flGroup);
      this.floatingLanterns.push({ group: flGroup, phase: lIdx * 1.4 });
    });

    // 8. Sculpted Sea Torii (Itsukushima-style), Crisp Cel Sun & Iconic Volcanic Mt. Fuji
    const seaToriiGroup = new THREE.Group();
    seaToriiGroup.position.set(0, 0, -48);
    const seaVermilionMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('vermilion') });
    const tCol1 = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 8.2, 10), seaVermilionMat);
    tCol1.position.set(-4.2, 4.1, 0);
    this.addCartoonOutline(tCol1, 0.08);
    seaToriiGroup.add(tCol1);
    const tCol2 = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 8.2, 10), seaVermilionMat);
    tCol2.position.set(4.2, 4.1, 0);
    this.addCartoonOutline(tCol2, 0.08);
    seaToriiGroup.add(tCol2);

    const tSubLintel = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.42, 0.55), seaVermilionMat);
    tSubLintel.position.set(0, 6.4, 0);
    this.addCartoonOutline(tSubLintel, 0.07);
    seaToriiGroup.add(tSubLintel);

    const tLintel = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.68, 0.8), seaVermilionMat);
    tLintel.position.set(0, 7.85, 0);
    this.addCartoonOutline(tLintel, 0.09);
    seaToriiGroup.add(tLintel);

    const tRoofCap = new THREE.Mesh(new THREE.BoxGeometry(12.8, 0.34, 1.05), roofSlateMat);
    tRoofCap.position.set(0, 8.32, 0);
    this.addCartoonOutline(tRoofCap, 0.09);
    seaToriiGroup.add(tRoofCap);

    [-1, 1].forEach(s => {
      const sWing = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.45, 0.95), roofSlateMat);
      sWing.position.set(s * 6.9, 8.52, 0);
      sWing.rotation.z = s * 0.25;
      this.addCartoonOutline(sWing, 0.08);
      seaToriiGroup.add(sWing);
    });

    // Crisp Cel-Shaded Sun Disc behind Mt. Fuji (matches stylized cartoon palette)
    const horizonSun = new THREE.Mesh(
      new THREE.CircleGeometry(8.5, 32),
      new THREE.MeshBasicMaterial({ color: 0xe63946, fog: false })
    );
    horizonSun.position.set(-10, 12.5, -38);
    seaToriiGroup.add(horizonSun);

    // Smooth Volcanic Mt. Fuji Caldera Silhouette + Crisp Snow Crown + Foothill Ridge
    const fujiMat = this.createToonMat({ color: 0x5c6678, map: this.getCartoonStoneTexture('stone') });
    const fuji = new THREE.Mesh(new THREE.CylinderGeometry(4.8, 28, 15.2, 24), fujiMat);
    fuji.position.set(0, 7.2, -30);
    fuji.scale.set(1.6, 1.0, 0.72);
    this.addCartoonOutline(fuji, 0.32);
    seaToriiGroup.add(fuji);

    const snowCapMat = this.createToonMat({ color: 0xf8fafc });
    const snowCap = new THREE.Mesh(new THREE.CylinderGeometry(4.85, 11.6, 5.2, 24), snowCapMat);
    snowCap.position.set(0, 12.2, -29.85);
    snowCap.scale.set(1.6, 1.0, 0.72);
    this.addCartoonOutline(snowCap, 0.22);
    seaToriiGroup.add(snowCap);

    // Distant flanking indigo foothills framing Mt. Fuji
    [[-34, 3.8, -32, 16, 7.6], [34, 4.2, -31, 18, 8.4]].forEach(([fx, fy, fz, rad, h]) => {
      const hill = new THREE.Mesh(new THREE.ConeGeometry(rad, h, 14), this.createToonMat({ color: 0x3b4454 }));
      hill.position.set(fx, fy, fz);
      hill.scale.set(1.5, 1.0, 0.65);
      this.addCartoonOutline(hill, 0.24);
      seaToriiGroup.add(hill);
    });

    dockGroup.add(seaToriiGroup);
    this.addCircleCollider(-1.85, -78.3, 0.26, 0.5, 4.2);
    this.addCircleCollider(1.85, -78.3, 0.26, 0.5, 4.2);
    this.scene.add(dockGroup);
  }

  buildHarborContactKiosks(dockGroup, mats) {
    const { darkWoodMat, woodPlankMat, brassMat } = mats;

    const createStationCard = (title, value, subtitle, accentHex) => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 280;
      const ctx = c.getContext('2d');

      // Warm parchment card with crisp editorial framing
      ctx.fillStyle = '#fbf7ee';
      ctx.fillRect(0, 0, 512, 280);
      ctx.strokeStyle = '#1f1b17';
      ctx.lineWidth = 8;
      ctx.strokeRect(6, 6, 500, 268);

      // Clean top accent band
      ctx.fillStyle = accentHex;
      ctx.fillRect(10, 10, 492, 48);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 22px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(title, 256, 35);

      // Primary value
      ctx.fillStyle = '#1a1614';
      ctx.font = 'bold 30px "Georgia", serif';
      ctx.fillText(value, 256, 128);

      // Subtitle
      ctx.fillStyle = '#6b6157';
      ctx.font = '20px sans-serif';
      ctx.fillText(subtitle, 256, 176);

      // Crisp CTA pill
      ctx.fillStyle = '#1a1614';
      ctx.fillRect(146, 212, 220, 40);
      ctx.fillStyle = '#fbf7ee';
      ctx.font = 'bold 18px monospace';
      ctx.fillText('OPEN CHANNEL ->', 256, 232);

      return new THREE.CanvasTexture(c);
    };

    const kioskDefs = [
      {
        action: 'email', title: 'EMAIL // DIRECT', value: 'nihar.mehakare24@vit.edu',
        sub: 'Inquiries & AI Collaborations', accent: '#b91c1c',
        label: 'EMAIL: Send Direct Message (nihar.mehakare24@vit.edu)',
        x: -2.65, z: -9.4, rotY: 0.72
      },
      {
        action: 'github', title: 'GITHUB // VAULTS', value: '@NHR-09 & max',
        sub: '29+ Public AI & Systems Repos', accent: '#0f766e',
        label: 'GITHUB: Explore 29+ Repositories (@NHR-09)',
        x: -2.65, z: -12.4, rotY: 0.52
      },
      {
        action: 'linkedin', title: 'LINKEDIN // NETWORK', value: 'Nihar Mehakare',
        sub: 'Verified Career & Activity Profile', accent: '#0369a1',
        label: 'LINKEDIN: Connect with Nihar Mehakare',
        x: 2.65, z: -9.4, rotY: -0.72
      },
      {
        action: 'resume', title: 'RESUME // CV DOSSIER', value: 'Official CV [PDF]',
        sub: 'VIT Pune • IEEE CIS / Atlas / RAG', accent: '#b45309',
        label: 'RESUME: Download Official Curriculum Vitae (PDF)',
        x: 2.65, z: -12.4, rotY: -0.52
      }
    ];

    kioskDefs.forEach(cfg => {
      const kGroup = new THREE.Group();
      kGroup.position.set(cfg.x, 0.64, cfg.z);
      kGroup.rotation.y = cfg.rotY;

      // Pedestal Base & Cedar Stand
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.14, 0.66), darkWoodMat);
      plinth.position.y = 0.07;
      this.addCartoonOutline(plinth, 0.014);
      kGroup.add(plinth);

      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.92, 8), woodPlankMat);
      post.position.y = 0.54;
      this.addCartoonOutline(post, 0.014);
      kGroup.add(post);

      // Slanted Lectern Board
      const lectern = new THREE.Group();
      lectern.position.set(0, 1.05, 0.02);
      lectern.rotation.x = -0.35;

      const backing = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.64, 0.06), darkWoodMat);
      this.addCartoonOutline(backing, 0.014);
      lectern.add(backing);

      const cardMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(1.06, 0.58),
        new THREE.MeshBasicMaterial({ map: createStationCard(cfg.title, cfg.value, cfg.sub, cfg.accent) })
      );
      cardMesh.position.z = 0.036;
      lectern.add(cardMesh);
      kGroup.add(lectern);

      // Signature 3D Accent Prop beside pedestal (clean outline, no harsh glare sprite)
      if (cfg.action === 'email') {
        const letter = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.04, 0.18), new THREE.MeshBasicMaterial({ color: 0xfbf7ee }));
        letter.position.set(0.36, 0.16, 0.12);
        this.addCartoonOutline(letter, 0.01);
        const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.02, 8), new THREE.MeshBasicMaterial({ color: 0xc8102e }));
        seal.position.set(0.36, 0.19, 0.12);
        kGroup.add(letter, seal);
      } else if (cfg.action === 'github') {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.018, 6, 16), brassMat);
        ring.position.set(0.38, 0.30, 0.10);
        ring.rotation.set(0.6, 0.5, 0);
        const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.065), new THREE.MeshBasicMaterial({ color: 0x0ea5e9 }));
        core.position.copy(ring.position);
        kGroup.add(ring, core);
      } else if (cfg.action === 'linkedin') {
        const craneGroup = new THREE.Group();
        craneGroup.position.set(-0.38, 0.26, 0.10);
        const craneMat = this.createToonMat({ color: 0x0284c7 });
        const body = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 4), craneMat);
        body.rotation.x = Math.PI / 3;
        craneGroup.add(body);
        this.origamiCrane = craneGroup;
        kGroup.add(craneGroup);
      } else if (cfg.action === 'resume') {
        const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.42, 12), this.createToonMat({ color: 0x1a1614 }));
        tube.rotation.z = Math.PI / 2;
        tube.position.set(-0.35, 0.21, 0.10);
        this.addCartoonOutline(tube, 0.01);
        kGroup.add(tube);
      }

      const kData = { targetChapter: 'contact', targetAction: cfg.action, label: cfg.label };
      plinth.userData = kData;
      backing.userData = kData;
      cardMesh.userData = kData;
      this.clickableObjects.push(plinth, backing, cardMesh);

      dockGroup.add(kGroup);
      this.addCircleCollider(cfg.x, -78 + cfg.z, 0.62, 0.4, 2.2);
    });
  }

  /* ============================================
     CONNECT ME // SCULPTED HARBOR SAILBOAT
     Graceful cel-shaded sailboat moored off starboard harbor terrace
     ============================================ */
  buildConnectBoat(dockGroup) {
    const boatGroup = new THREE.Group();
    boatGroup.position.set(5.9, 0.28, -11.0);
    boatGroup.rotation.y = -0.22;
    dockGroup.add(boatGroup);
    this.connectBoat = boatGroup;
    this.origamiBoat = boatGroup;

    const hullWoodMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('cedar') });
    const darkWoodMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('dark') });
    const vermilionBoatMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('vermilion') });
    const brassMat = this.createToonMat({ color: 0xd4af37 });
    const ropeMat = this.createToonMat({ color: 0xc4a36e });

    // 1. Sculpted Tapered Hull Shape (extruded sleek boat profile, pointed bow facing -Z)
    const hullShape = new THREE.Shape();
    hullShape.moveTo(0, -2.9);
    hullShape.quadraticCurveTo(0.95, -1.6, 0.92, 0.6);
    hullShape.quadraticCurveTo(0.86, 2.1, 0.56, 2.55);
    hullShape.lineTo(-0.56, 2.55);
    hullShape.quadraticCurveTo(-0.86, 2.1, -0.92, 0.6);
    hullShape.quadraticCurveTo(-0.95, -1.6, 0, -2.9);

    const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
      depth: 0.48,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 2
    });
    hullGeo.rotateX(Math.PI / 2);
    const hullMesh = new THREE.Mesh(hullGeo, hullWoodMat);
    hullMesh.position.y = 0.44;
    hullMesh.receiveShadow = true;
    this.addCartoonOutline(hullMesh, 0.02);
    boatGroup.add(hullMesh);

    // Sleek Vermilion Gunwale Trim & Deck Cabin Cushion
    const deckStrip = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.04, 3.2), vermilionBoatMat);
    deckStrip.position.set(0, 0.50, 0.15);
    boatGroup.add(deckStrip);

    const bowTip = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.08, 0.72, 6), darkWoodMat);
    bowTip.position.set(0, 0.68, -2.75);
    bowTip.rotation.x = -0.45;
    this.addCartoonOutline(bowTip, 0.015);
    boatGroup.add(bowTip);

    // Hemp mooring rope softly connecting boat bow/stern back to East Terrace bollards
    [[-0.85, -2.0], [-0.85, 2.0]].forEach(([bx, bz]) => {
      const mCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(bx, 0.52, bz),
        new THREE.Vector3(bx - 0.65, 0.42, bz),
        new THREE.Vector3(-2.15, 0.72, bz * 0.85)
      ]);
      const mRope = new THREE.Mesh(new THREE.TubeGeometry(mCurve, 10, 0.022, 6, false), ropeMat);
      boatGroup.add(mRope);
    });

    // 2. Tall Stylized Mast & Iconic Rising-Sun Linen Sail (clean canvas, no clutter or crossing ropes)
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.085, 3.9, 10), darkWoodMat);
    mast.position.set(0, 2.25, -0.35);
    this.addCartoonOutline(mast, 0.018);
    boatGroup.add(mast);

    const yard = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 2.4, 8), darkWoodMat);
    yard.position.set(0, 3.75, -0.35);
    yard.rotation.z = Math.PI / 2;
    this.addCartoonOutline(yard, 0.014);
    boatGroup.add(yard);

    const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 2.35, 8), darkWoodMat);
    boom.position.set(0, 1.45, -0.35);
    boom.rotation.z = Math.PI / 2;
    this.addCartoonOutline(boom, 0.014);
    boatGroup.add(boom);

    // Clean Stylized Sun Crest Linen Sail Texture
    const sailCanvas = document.createElement('canvas');
    sailCanvas.width = 512;
    sailCanvas.height = 512;
    const sctx = sailCanvas.getContext('2d');
    sctx.fillStyle = '#fcf8f0';
    sctx.fillRect(0, 0, 512, 512);
    sctx.strokeStyle = '#1f1b17';
    sctx.lineWidth = 10;
    sctx.strokeRect(10, 10, 492, 492);
    sctx.fillStyle = '#c8102e';
    sctx.beginPath();
    sctx.arc(256, 215, 86, 0, Math.PI * 2);
    sctx.fill();
    sctx.strokeStyle = '#1f1b17';
    sctx.lineWidth = 5;
    sctx.stroke();
    sctx.fillStyle = '#1f1b17';
    sctx.font = 'bold 28px monospace';
    sctx.textAlign = 'center';
    sctx.fillText('NIHAR // STUDIO', 256, 385);

    const sailGeo = new THREE.PlaneGeometry(2.2, 2.2, 14, 14);
    const sPos = sailGeo.attributes.position;
    for (let i = 0; i < sPos.count; i++) {
      const u = (sPos.getX(i) / 2.2) + 0.5;
      const v = (sPos.getY(i) / 2.2) + 0.5;
      sPos.setZ(i, Math.sin(u * Math.PI) * Math.sin(v * Math.PI) * 0.22);
    }
    sailGeo.computeVertexNormals();
    const sailMat = this.createToonMat({ map: new THREE.CanvasTexture(sailCanvas), side: THREE.DoubleSide });
    const sail = new THREE.Mesh(sailGeo, sailMat);
    sail.position.set(0, 2.60, -0.32);
    boatGroup.add(sail);

    // Stern Stay Rope fastened BEHIND sail to sternpost (never crossing sail face)
    const stayCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 4.05, -0.35),
      new THREE.Vector3(0, 0.65, 2.4)
    ]);
    const stay = new THREE.Mesh(new THREE.TubeGeometry(stayCurve, 8, 0.015, 6, false), ropeMat);
    boatGroup.add(stay);

    // Stern Brass Lantern
    const davit = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.72, 8), darkWoodMat);
    davit.position.set(0, 0.80, 2.35);
    this.addCartoonOutline(davit, 0.014);
    boatGroup.add(davit);

    const boatLantern = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.28, 8), brassMat);
    boatLantern.position.set(0, 1.18, 2.35);
    this.addCartoonOutline(boatLantern, 0.014);
    boatGroup.add(boatLantern);

    const masterBoatData = {
      targetChapter: 'contact',
      targetProject: 'connect_boat',
      label: 'CONNECT ME: Open Contact Hub'
    };
    boatGroup.userData = masterBoatData;
    hullMesh.userData = masterBoatData;
    mast.userData = masterBoatData;
    sail.userData = masterBoatData;
    this.clickableObjects.push(hullMesh, mast, sail);

    return boatGroup;
  }

  /* ============================================
     PARTICLE FX: SAKURA, FIREFLIES, INCENSE & STEAM
     ============================================ */
  buildSakuraParticles() {
    const count = this.isMobile ? 70 : 350;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const swayPhases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 1] = Math.random() * 14 + 0.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 60;
      speeds[i] = 0.015 + Math.random() * 0.025;
      swayPhases[i] = Math.random() * Math.PI * 2;
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#e88892';
    ctx.beginPath();
    ctx.ellipse(16, 16, 12, 6, Math.PI / 4, 0, Math.PI * 2);
    ctx.fill();

    const petalTexture = new THREE.CanvasTexture(canvas);
    const material = new THREE.PointsMaterial({
      size: 0.3,
      map: petalTexture,
      transparent: true,
      opacity: 0.85,
      depthWrite: false
    });

    this.sakuraParticles = new THREE.Points(geometry, material);
    this.sakuraParticles.userData = { speeds, swayPhases };
    this.scene.add(this.sakuraParticles);
  }

  buildHotaruParticles() {
    const count = this.isMobile ? 25 : 65;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 44;
      positions[i * 3 + 1] = 0.6 + Math.random() * 4.2;
      positions[i * 3 + 2] = -4 - Math.random() * 32;
      phases[i] = Math.random() * Math.PI * 2;
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(16, 16, 2, 16, 16, 16);
    grad.addColorStop(0, '#ffff88');
    grad.addColorStop(0.4, '#a8e063');
    grad.addColorStop(1, 'rgba(168,224,99,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 32, 32);

    const hotaruMat = new THREE.PointsMaterial({
      size: 0.44,
      map: new THREE.CanvasTexture(canvas),
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    this.hotaruParticles = new THREE.Points(geometry, hotaruMat);
    this.hotaruParticles.userData = { phases };
    this.scene.add(this.hotaruParticles);
  }

  buildIncenseSmokeParticles() {
    const count = 35;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const speeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = -11.7 + (Math.random() - 0.5) * 0.15;
      pos[i * 3 + 1] = 1.6 + Math.random() * 1.5;
      pos[i * 3 + 2] = -9.3 + (Math.random() - 0.5) * 0.15;
      speeds[i] = 0.008 + Math.random() * 0.012;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

    const smokeMat = new THREE.PointsMaterial({
      size: 0.22,
      color: 0x999999,
      transparent: true,
      opacity: 0.35,
      depthWrite: false
    });

    this.incenseSmoke = new THREE.Points(geo, smokeMat);
    this.incenseSmoke.userData = { speeds };
    this.scene.add(this.incenseSmoke);
  }

  buildCoffeeSteamParticles() {
    const count = 25;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const speeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = 13.85 + (Math.random() - 0.5) * 0.12;
      pos[i * 3 + 1] = 1.7 + Math.random() * 0.8;
      pos[i * 3 + 2] = -23.2 + (Math.random() - 0.5) * 0.12;
      speeds[i] = 0.007 + Math.random() * 0.01;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

    const steamMat = new THREE.PointsMaterial({
      size: 0.18,
      color: 0xdddddd,
      transparent: true,
      opacity: 0.28,
      depthWrite: false
    });

    this.coffeeSteam = new THREE.Points(geo, steamMat);
    this.coffeeSteam.userData = { speeds };
    this.scene.add(this.coffeeSteam);
  }

  buildWaterSplashParticles() {
    const count = 30;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = -9.2;
      pos[i * 3 + 1] = 0.15;
      pos[i * 3 + 2] = -27.05;
      vel[i * 3] = (Math.random() - 0.5) * 0.05;
      vel[i * 3 + 1] = 0.04 + Math.random() * 0.08;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.05;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

    const splashMat = new THREE.PointsMaterial({
      size: 0.08,
      color: 0x90caf9,
      transparent: true,
      opacity: 0.65,
      depthWrite: false
    });

    this.waterSplash = new THREE.Points(geo, splashMat);
    this.waterSplash.userData = { vel, active: false, timer: 0 };
    this.scene.add(this.waterSplash);
  }

  /* ============================================
     PARTICLE FX: ELDEN RING SITE OF GRACE GOLDEN EMBERS (祝福の粒子)
     ============================================ */
  buildEldenGraceParticles() {
    const count = 45;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const phases = new Float32Array(count);
    const radii = new Float32Array(count);

    // Site of Grace located at (45.9, 0.22, -28.2) in Gaming Dojo
    const centerX = 45.9;
    const centerZ = -28.2;

    for (let i = 0; i < count; i++) {
      phases[i] = Math.random() * Math.PI * 2;
      radii[i] = 0.08 + Math.random() * 0.35;
      speeds[i] = 0.008 + Math.random() * 0.015;
      pos[i * 3] = centerX + Math.cos(phases[i]) * radii[i];
      pos[i * 3 + 1] = 0.45 + Math.random() * 2.2;
      pos[i * 3 + 2] = centerZ + Math.sin(phases[i]) * radii[i];
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

    const gCanvas = document.createElement('canvas');
    gCanvas.width = 32;
    gCanvas.height = 32;
    const gctx = gCanvas.getContext('2d');
    const grad = gctx.createRadialGradient(16, 16, 2, 16, 16, 16);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.3, '#ffea75');
    grad.addColorStop(0.7, '#d4af37');
    grad.addColorStop(1, 'rgba(212, 175, 55, 0)');
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, 32, 32);

    const graceMat = new THREE.PointsMaterial({
      size: 0.18,
      map: new THREE.CanvasTexture(gCanvas),
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    this.eldenGraceParticles = new THREE.Points(geo, graceMat);
    this.eldenGraceParticles.userData = { speeds, phases, radii, centerX, centerZ };
    this.scene.add(this.eldenGraceParticles);
  }

  /* ============================================
     TIME-OF-DAY ATMOSPHERE ILLUMINATION (昼・夕・夜)
     ============================================ */
  setTimeOfDay(mode) {
    this.timeOfDay = mode;
    const todBtn = document.getElementById('webgl-tod-btn');
    if (todBtn) {
      const icon = todBtn.querySelector('.tod-icon');
      const label = todBtn.querySelector('.tod-label');
      if (mode === 'day') {
        if (icon) {
          icon.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
        }
        if (label) label.textContent = 'DAY';
      } else if (mode === 'dusk') {
        if (icon) {
          icon.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10V2"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m16 18a4 4 0 0 0-8 0"/></svg>';
        }
        if (label) label.textContent = 'DUSK';
      } else if (mode === 'night') {
        if (icon) {
          icon.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
        }
        if (label) label.textContent = 'NIGHT';
      }
    }

    if (this.skyDome && this.skyDome.material) {
      this.skyDome.material.map = this.getCartoonSkyTexture(mode);
      this.skyDome.material.needsUpdate = true;
    }

    if (this.skyCloudMat) {
      if (mode === 'day') this.skyCloudMat.color.setHex(0xffffff);
      else if (mode === 'dusk') this.skyCloudMat.color.setHex(0xffc2a1);
      else this.skyCloudMat.color.setHex(0x324873);
    }

    if (mode === 'day') {
      this.scene.fog.color.setHex(0xeef3f6);
      if (this.ambientLight) {
        this.ambientLight.color.setHex(0xfcf6eb);
        this.ambientLight.intensity = 0.74;
      }
      if (this.sunLight) {
        this.sunLight.color.setHex(0xfff5e4);
        this.sunLight.intensity = 1.15;
      }
      this.candleLights.forEach(l => l.intensity = 1.0);
    } else if (mode === 'dusk') {
      this.scene.fog.color.setHex(0xe8b892);
      if (this.ambientLight) {
        this.ambientLight.color.setHex(0xcaa090);
        this.ambientLight.intensity = 0.62;
      }
      if (this.sunLight) {
        this.sunLight.color.setHex(0xff6b4a);
        this.sunLight.intensity = 1.02;
      }
      this.candleLights.forEach(l => l.intensity = 1.8);
    } else if (mode === 'night') {
      this.scene.fog.color.setHex(0x18243c);
      if (this.ambientLight) {
        this.ambientLight.color.setHex(0x222838);
        this.ambientLight.intensity = 0.42;
      }
      if (this.sunLight) {
        this.sunLight.color.setHex(0x8aa8d8);
        this.sunLight.intensity = 0.62;
      }
      this.candleLights.forEach(l => l.intensity = 2.4);
    }

    const haloScale = mode === 'day' ? 1.0 : (mode === 'dusk' ? 2.1 : 3.2);
    this.glowHalos.forEach(s => {
      const base = s.userData.baseOpacity ?? 0.28;
      s.material.opacity = Math.min(0.95, base * haloScale);
    });
    if (this.renderer && this.renderer.shadowMap.enabled) {
      this.renderer.shadowMap.needsUpdate = true;
    }

    if (this.audioEngine) this.audioEngine.playFurinChime();
  }

  cycleTimeOfDay() {
    const cycle = ['day', 'dusk', 'night'];
    const nextIdx = (cycle.indexOf(this.timeOfDay) + 1) % cycle.length;
    this.setTimeOfDay(cycle[nextIdx]);
  }

  /* ============================================
     DIEGETIC IN-SCENE INSPECTION MODAL (In-World Preview)
     ============================================ */
  showDiegeticInspection(targetChapter, targetProject, silent = false) {
    if (typeof this.exitFreeLookMode === 'function') {
      this.exitFreeLookMode();
    }
    this._activeDiegeticChapter = targetChapter;
    this._activeDiegeticProject = targetProject;
    const modal = document.getElementById('webgl-diegetic-modal');
    if (!modal) return;

    const titleEl = document.getElementById('diegetic-title');
    const descEl = document.getElementById('diegetic-desc');
    const codeEl = document.getElementById('diegetic-code');
    const sealEl = document.getElementById('diegetic-seal');
    const metricsEl = document.getElementById('diegetic-metrics');
    const testBtn = document.getElementById('diegetic-test-btn');
    const expandBtn = document.getElementById('diegetic-expand-btn');

    const projectData = {
      architech: {
        seal: '01', code: 'PRJ_01 // AST + MCP ENGINE',
        title: 'ARCHITECH KNOWLEDGE GRAPH',
        desc: 'AST extraction with Tree-sitter, Neo4j 5.x, Qdrant bge-base-en-v1.5 vectors, Groq Llama 3.3 70B & an MCP Server for AI coding agents.',
        metrics: [
          { val: 'Qdrant + Neo4j', lbl: 'Hybrid Graph' },
          { val: 'MCP Server', lbl: 'Agent Protocol' },
          { val: 'Tree-sitter', lbl: 'AST Parser' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playTerminalBeep();
          alert('ARCHITECH: Neo4j AST Graph & Qdrant Vector MCP Server verified [OK]');
        }
      },
      cpcnt: {
        seal: '04', code: 'PRJ_04 // SDN & MALWARE ML',
        title: 'SDN DYNAMIC DEFENSE & IEEE MALWARE AI',
        desc: 'Ryu OpenFlow 1.3 EWMA DDoS defense paired with IEEE CIS Dual Random Forest malware classifiers (174 static PE + 33 live-behavior features).',
        metrics: [
          { val: '174 + 33', lbl: 'PE + Telemetry' },
          { val: 'OpenFlow 1.3', lbl: 'EWMA + TCAM' },
          { val: 'Dual RF', lbl: '300-Tree ML' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playTerminalBeep();
          alert('DEFENSE CONSOLE: Ryu OpenFlow EWMA detector & 174-feature PE analyzer ACTIVE [OK]');
        }
      },
      eventix: {
        seal: '02', code: 'PRJ_02 // SOLANA PROTOCOL',
        title: 'EVENTIX DECENTRALIZED TICKETING',
        desc: 'Solana NFT ticketing & anti-scalping Rust smart contracts using Anchor, Metaplex, IPFS metadata, Node.js, and MySQL.',
        metrics: [
          { val: 'Solana', lbl: 'On-Chain Resell' },
          { val: 'Anchor', lbl: 'Rust Contract' },
          { val: 'IPFS', lbl: 'Decentralized' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playTerminalBeep();
          alert('EVENTIX: Anchor smart contract & Metaplex verification checks passed [OK]');
        }
      },
      agrisaksham: {
        seal: '03', code: 'PRJ_03 // ML & VOICE AI',
        title: 'AGRISAKHSHAM FARMING ASSISTANT',
        desc: 'Crop disease prediction, fertilizer recommendation (TensorFlow & Scikit-Learn), and offline accessible voice queries via Vosk & pyttsx3.',
        metrics: [
          { val: 'TF + Sklearn', lbl: 'ML Pipeline' },
          { val: 'Vosk + TTS', lbl: 'Voice AI' },
          { val: 'Python Flask', lbl: 'API Runtime' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playTerminalBeep();
          alert('AGRISAKHSHAM: TensorFlow + Scikit-Learn models & Vosk speech pipeline READY [OK]');
        }
      },
      agentswarm: {
        seal: '04', code: 'PRJ_04 // MULTI-AGENT',
        title: 'AUTONOMOUS REASONING SWARM',
        desc: 'Multi-agent orchestration ring coordinating LangGraph tasks with Groq Llama 3 high-throughput inference.',
        metrics: [
          { val: '750 tps', lbl: 'Groq Token Stream' },
          { val: '4 Agents', lbl: 'Consensus Ring' },
          { val: 'LangGraph', lbl: 'State Engine' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playTerminalBeep();
          alert('AGENT SWARM: Consensus verified across 4 worker agents.');
        }
      },
      drift_bottle: {
        seal: '05', code: 'DISPATCH // ARCHIVE',
        title: 'FOUNDER DRIFT BOTTLE DISPATCH',
        desc: '“To construct artificial intelligence is to carve water with stone—it demands reverence for fundamental laws and the courage to engineer without precedent.”',
        metrics: [
          { val: 'AI Vanguard', lbl: 'Core Thesis' },
          { val: 'Autonomous', lbl: 'Agent Swarms' },
          { val: 'Pune / Global', lbl: 'Station' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playPaperRustle();
          alert('Drift Bottle: Dispatch received from Nihar Mehakare: "Let us build systems that expand human potential."');
        }
      },
      tea_hearth: {
        seal: '06', code: 'ATELIER // HEARTH',
        title: 'TRADITIONAL ZEN TEA HEARTH',
        desc: 'Simmering cast-iron Tetsubin kettle over volcanic ash embers. A moment of quiet reflection amidst recursive compilation.',
        metrics: [
          { val: 'Uji Matcha', lbl: 'Ceremonial' },
          { val: 'Cast Iron', lbl: 'Tetsubin' },
          { val: 'Charcoal', lbl: 'Binchotan' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playKettleSizzle();
          alert('A bowl of freshly whisked ceremonial matcha has been served.');
        }
      },
      about_skills: {
        seal: '07', code: 'SKILLS // DIRECTORY',
        title: 'TECHNICAL ARSENAL & PROFICIENCY',
        desc: 'Comprehensive mastery across Java, Python, Spring Boot, PyTorch, RAG Pipelines, Vector Search, and High-Throughput Backends.',
        metrics: [
          { val: 'Python & Java', lbl: 'Core Stack' },
          { val: 'PyTorch / RAG', lbl: 'AI Frameworks' },
          { val: 'Spring / SQL', lbl: 'Distributed' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playFurinChime();
          if (window.openAbout) window.openAbout('journal-sec-3');
        }
      },
      about_education: {
        seal: '08', code: 'ACADEMICS // DEGREE',
        title: 'VIT PUNE COMPUTER ENGINEERING',
        desc: 'Bachelor of Technology in Computer Science & Engineering (AI & ML) at Vishwakarma Institute of Technology, Pune.',
        metrics: [
          { val: '9.13 CGPA', lbl: 'Academic Merit' },
          { val: 'VIT Pune', lbl: 'Institution' },
          { val: 'Top 1%', lbl: 'Percentile' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playTempleGong(140);
          if (window.openAbout) window.openAbout('journal-sec-2');
        }
      },
      about_leadership: {
        seal: '09', code: 'HONORS & LEADERSHIP',
        title: 'TALLY FINALIST & ENGINEERING LEADERSHIP',
        desc: '1 of 30 finalists (~30,000 entrants) in Tally Code Brewers (June 2027 Internship Offer), CSM Head at GedIT Coding Club, and Content Secretary at Abhivriddhi.',
        metrics: [
          { val: '1 / 30K', lbl: 'Tally Finalist' },
          { val: 'IEEE CIS', lbl: 'AI Team Lead' },
          { val: '2 Certs', lbl: 'Duke + IBM' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playTempleGong(160);
          if (window.openAbout) window.openAbout('journal-sec-4');
        }
      },
      spotify_turntable: {
        seal: '10', code: this.spotifyDisplayBoard?.liveInfo?.isLive ? 'SPOTIFY // CURRENTLY PLAYING' : 'SPOTIFY // LAST PLAYED',
        title: this.spotifyDisplayBoard?.liveInfo?.title
          ? `${this.spotifyDisplayBoard.liveInfo.title} — ${this.spotifyDisplayBoard.liveInfo.artist}`
          : 'SPOTIFY HIGH-FIDELITY VINYL TURNTABLE',
        desc: this.spotifyDisplayBoard?.liveInfo?.title
          ? (this.spotifyDisplayBoard.liveInfo.isLive
              ? `Currently spinning live on Spotify from "${this.spotifyDisplayBoard.liveInfo.album || 'Spotify Session'}" through the analog tube amplifier.`
              : `Last played track (${this.spotifyDisplayBoard.liveInfo.timeAgo || 'recent'}) queued inside the Hi-Fi Listening Lounge.`)
          : 'Analog acoustic sanctuary featuring direct live sync with Nihar’s Spotify listening data, vacuum tube analog amplification, and vinyl microgrooves.',
        metrics: [
          { val: this.spotifyDisplayBoard?.liveInfo?.isLive ? 'LIVE NOW' : (this.spotifyDisplayBoard?.liveInfo?.timeAgo || 'Standby'), lbl: 'Playback State' },
          { val: '14 Bands', lbl: 'Spectrum EQ' },
          { val: '33⅓ RPM', lbl: 'Platter Speed' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playVinylChord();
          if (window.openSpotifyOverlay) window.openSpotifyOverlay();
        }
      },
      gaming_arcade: {
        seal: '11', code: 'CYBER SANCTUARY // FPS',
        title: 'VALORANT · TACTICAL ARENA RIG',
        desc: 'Flagship 5v5 tactical shooter rig paired with Free Fire and Call of Duty Mobile loadouts. UID & rank dossiers updating shortly.',
        metrics: [
          { val: '07 Games', lbl: 'Active Roster' },
          { val: 'PC + Mobile', lbl: 'Platforms' },
          { val: 'Pending', lbl: 'UID & Rank' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playArcadeChirp();
          if (window.openGamingOverlay) window.openGamingOverlay();
        }
      },
      strategy_table: {
        seal: '12', code: 'STRATEGY // CHESS & CLASH',
        title: 'CHESS.COM · CLASH OF CLANS ALTAR',
        desc: 'Pattern recognition on the 64-square board meets calculated Clan War funneling and base strategy.',
        metrics: [
          { val: 'Chess.com', lbl: 'Rapid / Blitz' },
          { val: 'Clash of Clans', lbl: 'Clan Wars' },
          { val: 'Pending', lbl: 'Tag & Elo' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playGraceChime();
          if (window.openGamingOverlay) window.openGamingOverlay();
        }
      },
      mobile_arena: {
        seal: '13', code: 'MOBILE ESPORTS // SQUAD RIG',
        title: 'MULTI-ARENA MOBILE COMMAND STATION',
        desc: 'Dedicated arena hub spanning Clash Royale, FC Mobile, Free Fire, and Call of Duty Mobile competitive playlists.',
        metrics: [
          { val: 'Supercell', lbl: 'CoC & Royale' },
          { val: 'EA / Garena', lbl: 'FC & Free Fire' },
          { val: 'Activision', lbl: 'COD Mobile' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playArcadeChirp();
          if (window.openGamingOverlay) window.openGamingOverlay();
        }
      },
      game_valorant: {
        seal: '01', code: 'PC // RIOT GAMES',
        title: 'VALORANT — TACTICAL MAIN',
        desc: '5v5 tactical hero shooter focused on crosshair placement, utility chains, and calm late-round site retakes.',
        metrics: [{ val: '5v5 FPS', lbl: 'Genre' }, { val: 'Pending', lbl: 'Riot ID' }, { val: 'Updating', lbl: 'Rank' }],
        testAction: () => { if (window.openGamingOverlay) window.openGamingOverlay(); }
      },
      'game_clash-of-clans': {
        seal: '02', code: 'MOBILE // SUPERCELL',
        title: 'CLASH OF CLANS — WAR STRATEGIST',
        desc: 'Village strategy, hero-funnel planning, and Clan War League attack execution.',
        metrics: [{ val: 'Strategy', lbl: 'Genre' }, { val: 'Pending', lbl: 'Player Tag' }, { val: 'Updating', lbl: 'Town Hall' }],
        testAction: () => { if (window.openGamingOverlay) window.openGamingOverlay(); }
      },
      'game_free-fire': {
        seal: '03', code: 'MOBILE // GARENA',
        title: 'FREE FIRE — BATTLE ROYALE',
        desc: 'Fast island drop rotations, gloo-wall cover trades, and Clash Squad tactical engagements.',
        metrics: [{ val: 'BR / CS', lbl: 'Modes' }, { val: 'Pending', lbl: 'UID' }, { val: 'Updating', lbl: 'Tier' }],
        testAction: () => { if (window.openGamingOverlay) window.openGamingOverlay(); }
      },
      'game_cod-mobile': {
        seal: '04', code: 'MOBILE // ACTIVISION',
        title: 'CALL OF DUTY: MOBILE — SPEC OPS',
        desc: 'Custom Gunsmith builds, Search & Destroy map control, and ranked Multiplayer firefights.',
        metrics: [{ val: 'MP / BR', lbl: 'Modes' }, { val: 'Pending', lbl: 'UID' }, { val: 'Updating', lbl: 'Rank' }],
        testAction: () => { if (window.openGamingOverlay) window.openGamingOverlay(); }
      },
      'game_fc-mobile': {
        seal: '05', code: 'MOBILE // EA SPORTS',
        title: 'FC MOBILE — MATCHDAY XI',
        desc: 'Division Rivals Head-to-Head competition and Ultimate Team squad building.',
        metrics: [{ val: 'Football', lbl: 'Genre' }, { val: 'Pending', lbl: 'Manager UID' }, { val: 'Updating', lbl: 'OVR / Div' }],
        testAction: () => { if (window.openGamingOverlay) window.openGamingOverlay(); }
      },
      'game_chess-com': {
        seal: '06', code: 'PC · MOBILE // CHESS.COM',
        title: 'CHESS.COM — 64-SQUARE TACTICS',
        desc: 'Rapid and blitz positional battles, tactical combinations, and endgame precision.',
        metrics: [{ val: 'Board', lbl: 'Genre' }, { val: 'Pending', lbl: 'Username' }, { val: 'Updating', lbl: 'Elo' }],
        testAction: () => { if (window.openGamingOverlay) window.openGamingOverlay(); }
      },
      'game_clash-royale': {
        seal: '07', code: 'MOBILE // SUPERCELL',
        title: 'CLASH ROYALE — ARENA DUEL',
        desc: 'Elixir counting, card-cycle defense, and overtime twin-lane arena pressure.',
        metrics: [{ val: 'Card Duel', lbl: 'Genre' }, { val: 'Pending', lbl: 'Player Tag' }, { val: 'Updating', lbl: 'Trophies' }],
        testAction: () => { if (window.openGamingOverlay) window.openGamingOverlay(); }
      },
      connect_boat: {
        seal: '15', code: 'VESSEL // DISPATCH',
        title: 'CONNECT ME // DISPATCH VESSEL',
        desc: 'Official communications vessel of Nihar Mehakare. Direct access to developer channels, repositories, professional network, and official credentials.',
        metrics: [
          { val: 'Direct', lbl: 'nihar.mehakare24@vit.edu' },
          { val: '29+ Repos', lbl: 'GitHub Vaults' },
          { val: 'Official CV', lbl: 'Resume PDF' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playPaperRustle();
          if (window.openContact) window.openContact();
        }
      },
      timeline_2022: {
        seal: 'VIT', code: 'ACADEMICS // B.TECH CSE (AI & ML)',
        title: 'VIT PUNE · B.TECH CSE (AI & ML)',
        desc: 'Pursuing B.Tech CSE (AI & ML) at Vishwakarma Institute of Technology, Pune — Expected April 2028, alongside Coursera DeFi (Duke) & IBM Full Stack courses.',
        metrics: [
          { val: 'Exp. 04/28', lbl: 'Graduation' },
          { val: '9.13 CGPA', lbl: 'Academic Merit' },
          { val: 'VIT Pune', lbl: 'Institution' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playTempleGong(120);
          if (window.openExperience) window.openExperience();
        }
      },
      timeline_2024: {
        seal: 'IEEE', code: 'JUN–AUG 2026 // IEEE CIS & TALLY',
        title: 'IEEE CIS AI TEAM LEAD & TALLY FINALIST',
        desc: 'Led a 4-member IEEE CIS team building Dual Random Forest malware detectors (174 pefile PE + 33 behavioral features); 1 of 30 Tally Code Brewers finalists (~30,000 entrants, Jun 2027 offer).',
        metrics: [
          { val: '174 + 33', lbl: 'Malware Vector' },
          { val: '1 / 30K', lbl: 'Tally Finalist' },
          { val: 'Jun 2027', lbl: 'Offer Earned' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playFurinChime();
          if (window.openExperience) window.openExperience();
        }
      },
      timeline_2025: {
        seal: '25', code: 'JUL–DEC 2025 // INDUSTRY LEAD',
        title: 'PASSION INFO TECH · AI TEAM LEAD',
        desc: 'Directed a 5-member engineering team delivering a semantic RAG retrieval & LLM synthesis platform indexing nearly the complete Bhagavad Gita, Quran, and Bible.',
        metrics: [
          { val: 'Jul–Dec 25', lbl: 'Tenure' },
          { val: '5 Devs', lbl: 'Team Led' },
          { val: 'RAG + LLM', lbl: 'Semantic Search' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playTempleGong(150);
          if (window.openExperience) window.openExperience();
        }
      },
      timeline_2026: {
        seal: '26', code: 'JAN–MAY 2026 // PRODUCTION AI',
        title: 'ATLAS CORPCO · AI & COMPUTER VISION LEAD',
        desc: 'Led OpenCV + Tesseract CAD error detection automating 5–6h/drawing reviews (with human security sign-off) and full-stack PDF chemical Alloy Identification.',
        metrics: [
          { val: '5–6h Saved', lbl: 'Per CAD Drawing' },
          { val: '2 Platforms', lbl: 'CAD + Alloy AI' },
          { val: 'CV + OCR', lbl: 'Human Verified' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playTempleGong(170);
          if (window.openExperience) window.openExperience();
        }
      },
      timeline_next: {
        seal: 'NOW', code: '29+ REPOS // @NHR-09 & @MAX',
        title: 'CHRONOS GATE · FULL ENGINEERING PORTFOLIO',
        desc: 'Spanning SDN OpenFlow defense (cp-cnt), Bekaert YOLO11n Edge Vision (head_count), Spring Boot EmPay HRMS, Solana tokenization (7/12 & Eventix), ARCHITECH & Route Resilience.',
        metrics: [
          { val: '2024–2028', lbl: 'Active Window' },
          { val: '29+ Repos', lbl: 'GitHub Vaults' },
          { val: 'Open', lbl: 'AI / SWE Roles' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playGraceChime();
          if (window.openExperience) window.openExperience();
        }
      }
    };

    const data = projectData[targetProject] || {
      seal: '00', code: 'ATELIER // DOSSIER',
      title: 'NIHAR MEHAKARE ATELIER',
      desc: 'AI/ML Engineering, Distributed Systems, and High-Performance Spatial Architectures.',
      metrics: [
        { val: 'B.Tech', lbl: 'VIT Pune 2026' },
        { val: 'Team Lead', lbl: 'AI Industry' },
        { val: 'Top 1%', lbl: 'Hackathon Rank' }
      ],
      testAction: () => {
        if (this.audioEngine) this.audioEngine.playTempleGong();
      }
    };

    if (titleEl) titleEl.textContent = data.title;
    if (descEl) descEl.textContent = data.desc;
    if (codeEl) codeEl.textContent = data.code;
    if (sealEl) sealEl.textContent = data.seal;

    if (metricsEl) {
      metricsEl.innerHTML = data.metrics.map(m => `
        <div class="d-metric"><span class="d-val">${m.val}</span><span class="d-lbl">${m.lbl}</span></div>
      `).join('');
    }

    if (testBtn) {
      testBtn.onclick = () => data.testAction();
    }

    if (expandBtn) {
      expandBtn.onclick = () => {
        modal.classList.remove('active');
        if (targetChapter === 'projects' && window.openProjects) window.openProjects();
        else if (targetChapter === 'gaming' && window.openGamingOverlay) window.openGamingOverlay();
        else if (targetChapter === 'spotify' && window.openSpotifyOverlay) window.openSpotifyOverlay();
        else if (targetChapter === 'about') {
          let sub = null;
          if (targetProject === 'about_skills') sub = 'journal-sec-3';
          else if (targetProject === 'about_education') sub = 'journal-sec-2';
          else if (targetProject === 'about_leadership') sub = 'journal-sec-4';
          if (window.openAbout) window.openAbout(sub);
        }
        else if (targetChapter === 'experience' && window.openExperience) window.openExperience();
        else if (targetChapter === 'contact' && window.openContact) window.openContact();
      };
    }

    modal.classList.add('active');
    if (!silent && this.audioEngine) this.audioEngine.playPaperRustle();
  }

  hideDiegeticInspection() {
    this._activeDiegeticChapter = null;
    this._activeDiegeticProject = null;
    const modal = document.getElementById('webgl-diegetic-modal');
    if (modal) modal.classList.remove('active');
  }

  /* ============================================
     3D SPATIAL MOVEMENT & DOOR ACTIONS
     ============================================ */
  openEntranceDoors() {
    if (this.doorsOpen) {
      if (!this.isFull3DMode) {
        this.toggleFull3DMode();
      }
      this.navigateToZone('hero');
      return;
    }

    this.doorsOpen = true;

    if (this.audioEngine) {
      this.audioEngine.playPaperRustle();
      this.audioEngine.playTempleGong(110);
    }
    if (window.achievementsManager) window.achievementsManager.unlock('explorer');

    // Switch to full 3D mode immediately so the 2D UI fades out
    if (!this.isFull3DMode) {
      this.toggleFull3DMode();
    }
    document.body.classList.add('doors-opened');

    // Glide smoothly through Torii corridor to face open Shoji gate in 3rd-person follow view
    this.currentZone = 'hero';
    const footY = this.getWalkableHeightAt(0, 3.5, 0.5);
    this.playerPos.set(0, footY, 3.5);
    this.playerYaw = Math.PI;
    if (this.playerAvatar) {
      this.playerAvatar.position.copy(this.playerPos);
      this.playerAvatar.rotation.y = this.playerYaw;
    }
    this.playerVy = 0;
    this.isGrounded = true;
    this.targetCameraPos.set(0, footY + 2.35, 8.0);
    this.targetCameraLook.set(0, footY + 1.35, 3.5);
    this.isTransitioning = true;
    this.transitionProgress = 0;

    const zonePill = document.getElementById('webgl-zone-pill');
    if (zonePill) {
      const zoneNameEl = zonePill.querySelector('.zone-name');
      if (zoneNameEl) zoneNameEl.textContent = 'SANCTUARY GATE // CHRONOLOGY';
    }

    document.querySelectorAll('.webgl-rail-btn').forEach(btn => {
      if (btn.getAttribute('data-rail-zone') === 'hero') {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    let startTime = performance.now();
    const duration = 1400;

    const animateDoors = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 5);

      if (this.leftDoor) this.leftDoor.position.x = -1.08 - (ease * 2.12);
      if (this.rightDoor) this.rightDoor.position.x = 1.08 + (ease * 2.12);

      if (progress < 1) {
        requestAnimationFrame(animateDoors);
      } else {
        // Lock 3rd-person camera target cleanly onto Nihar avatar at gate
        if (this.isFull3DMode && this.controls) {
          this.controls.target.set(this.playerPos.x, this.playerPos.y + 1.35, this.playerPos.z);
          this.controls.update();
        }
      }
    };
    requestAnimationFrame(animateDoors);
  }

  navigateToZone(zoneId) {
    let targetPos, targetLook, zoneName;

    if (zoneId === 'hero') {
      if (this.isFull3DMode && this.doorsOpen) {
        targetPos = new THREE.Vector3(0, 1.85, 3.5);
        targetLook = new THREE.Vector3(0, 1.65, -15);
        zoneName = 'SANCTUARY GATE // CHRONOLOGY';
      } else {
        targetPos = this.waypoints.hero.pos;
        targetLook = this.waypoints.hero.look;
        zoneName = this.waypoints.hero.zone;
      }
    } else {
      const wp = this.waypoints[zoneId];
      if (!wp) return;
      targetPos = wp.pos;
      targetLook = wp.look;
      zoneName = wp.zone;
    }

    this.currentZone = zoneId;
    if (zoneId === 'spotify' && typeof window.refreshSpotifyLive === 'function') {
      window.refreshSpotifyLive();
    }
    const footY = this.getWalkableHeightAt(targetPos.x, targetPos.z, 0.5);
    this.playerPos.set(targetPos.x, footY, targetPos.z);
    this.resolvePlayerCollisions(this.playerPos, footY);
    this.playerPos.y = this.getWalkableHeightAt(this.playerPos.x, this.playerPos.z, 0.5);

    const lookDir = this._tmpFwd.set(targetLook.x - this.playerPos.x, 0, targetLook.z - this.playerPos.z);
    if (lookDir.lengthSq() > 0.001) {
      lookDir.normalize();
      this.playerYaw = Math.atan2(lookDir.x, lookDir.z);
    } else {
      lookDir.set(0, 0, -1);
      this.playerYaw = Math.PI;
    }

    if (this.playerAvatar) {
      this.playerAvatar.position.copy(this.playerPos);
      this.playerAvatar.rotation.y = this.playerYaw;
    }

    if (this.isFull3DMode) {
      // Frame follow camera cleanly behind Nihar's Roblox character looking at zone
      const followDist = this.getFollowDistance();
      const camX = THREE.MathUtils.clamp(this.playerPos.x - lookDir.x * followDist, -51.5, 51.5);
      const camZ = THREE.MathUtils.clamp(this.playerPos.z - lookDir.z * followDist, -95, 25);
      const camY = Math.max(this.playerPos.y + 2.35, this.getTerrainElevation(camX, camZ) + 0.65);
      this.targetCameraPos.set(camX, camY, camZ);
      this.targetCameraLook.set(this.playerPos.x, this.playerPos.y + 1.35, this.playerPos.z);
    } else {
      this.targetCameraPos.set(targetPos.x, Math.max(targetPos.y, footY + this.playerEyeHeight), targetPos.z);
      this.targetCameraLook.copy(targetLook);
    }

    this.playerVy = 0;
    this.isGrounded = true;
    this.isTransitioning = true;
    this.transitionProgress = 0;

    if (this.audioEngine) {
      this.audioEngine.playTempleGong(zoneId === 'hero' ? 110 : (zoneId === 'about' ? 130 : 150));
    }

    const zonePill = document.getElementById('webgl-zone-pill');
    if (zonePill) {
      const zoneNameEl = zonePill.querySelector('.zone-name');
      if (zoneNameEl) zoneNameEl.textContent = zoneName;
    }

    document.querySelectorAll('.webgl-rail-btn').forEach(btn => {
      if (btn.getAttribute('data-rail-zone') === zoneId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    if (window.achievementsManager) {
      window.achievementsManager.unlock('wanderer');
    }
  }

  stepZone(direction) {
    const currentIndex = this.zoneOrder.indexOf(this.currentZone);
    let nextIndex = currentIndex + direction;
    if (nextIndex < 0) nextIndex = 0;
    if (nextIndex >= this.zoneOrder.length) nextIndex = this.zoneOrder.length - 1;

    if (nextIndex !== currentIndex) {
      this.navigateToZone(this.zoneOrder[nextIndex]);
    }
  }

  toggleAutoTour() {
    this.autoTourActive = !this.autoTourActive;
    const tourBtn = document.getElementById('webgl-tour-btn');
    if (tourBtn) {
      if (this.autoTourActive) {
        tourBtn.classList.add('active');
        tourBtn.querySelector('.tour-label').textContent = 'AUTO-TOUR: ON';
      } else {
        tourBtn.classList.remove('active');
        tourBtn.querySelector('.tour-label').textContent = 'AUTO-TOUR: OFF';
      }
    }
    if (this.autoTourActive && !this.isFull3DMode) {
      this.toggleFull3DMode();
    }
  }

  toggleFull3DMode() {
    this.isFull3DMode = !this.isFull3DMode;
    const container = document.getElementById('webgl-container');
    const toggleBtn = document.getElementById('nav-3d-toggle');
    const reticle = document.getElementById('webgl-interaction-reticle');

    if (this.isFull3DMode) {
      this.resumeAnimation();
      if (this.renderer && !this.isMobile) {
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        this.renderer.shadowMap.needsUpdate = true;
      }
      container.classList.add('cinematic-3d-active');
      if (toggleBtn) toggleBtn.classList.add('active');
      document.body.classList.add('mode-3d-fullscreen');
      if (this.playerAvatar) this.playerAvatar.visible = true;
      if (typeof window.refreshSpotifyLive === 'function') {
        window.refreshSpotifyLive();
      }
      if (this.controls) {
        this.controls.enabled = true;
        this.controls.enablePan = false;
        this.controls.mouseButtons.LEFT = THREE.MOUSE.ROTATE;
        this.controls.mouseButtons.RIGHT = THREE.MOUSE.ROTATE;
        this.controls.minDistance = 2.0;
        this.controls.maxDistance = 12.0;
        this.controls.maxPolarAngle = Math.PI * 0.485;
        this.playerVy = 0;
        this.isGrounded = true;

        const wp = this.waypoints[this.currentZone] || this.waypoints.hero;
        const groundY = this.getWalkableHeightAt(wp.pos.x, wp.pos.z, 0.5);
        this.playerPos.set(wp.pos.x, groundY, wp.pos.z);
        this.resolvePlayerCollisions(this.playerPos, groundY);
        this.playerPos.y = this.getWalkableHeightAt(this.playerPos.x, this.playerPos.z, 0.5);

        const fwd = this._tmpFwd.set(wp.look.x - this.playerPos.x, 0, wp.look.z - this.playerPos.z);
        if (fwd.lengthSq() < 0.001) fwd.set(0, 0, -1);
        fwd.normalize();
        this.playerYaw = Math.atan2(fwd.x, fwd.z);
        if (this.playerAvatar) {
          this.playerAvatar.position.copy(this.playerPos);
          this.playerAvatar.rotation.y = this.playerYaw;
        }

        const followDist = this.getFollowDistance();
        const camX = THREE.MathUtils.clamp(this.playerPos.x - fwd.x * followDist, -51.5, 51.5);
        const camZ = THREE.MathUtils.clamp(this.playerPos.z - fwd.z * followDist, -95, 25);
        const camY = Math.max(this.playerPos.y + (followDist > 5 ? 2.6 : 2.35), this.getTerrainElevation(camX, camZ) + 0.65);
        this.camera.position.set(camX, camY, camZ);
        this.controls.target.set(this.playerPos.x, this.playerPos.y + 1.35, this.playerPos.z);
        this.controls.update();
      }
    } else {
      if (this.playerAvatar) this.playerAvatar.visible = false;
      if (this.renderer && !this.isMobile) {
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.35));
      }
      const hudOverlayEl = document.getElementById('webgl-hud-overlay');
      const dockToggleEl = document.getElementById('webgl-hud-dock-toggle');
      if (hudOverlayEl) hudOverlayEl.classList.remove('hud-dock-open');
      if (dockToggleEl) {
        dockToggleEl.classList.remove('active');
        dockToggleEl.setAttribute('aria-expanded', 'false');
        const lbl = dockToggleEl.querySelector('.dock-toggle-label');
        if (lbl) lbl.textContent = 'ZONES & TOOLS';
      }
      container.classList.remove('cinematic-3d-active');
      if (toggleBtn) toggleBtn.classList.remove('active');
      document.body.classList.remove('mode-3d-fullscreen');
      this.autoTourActive = false;
      this.hideDiegeticInspection();
      if (this.controls) {
        this.exitFreeLookMode();
        this.controls.enablePan = true;
        this.controls.mouseButtons.LEFT = THREE.MOUSE.ROTATE;
        this.controls.mouseButtons.RIGHT = THREE.MOUSE.PAN;
        this.controls.minDistance = 0.5;
        this.controls.maxDistance = 120.0;
        this.controls.enabled = false;
      }
      if (reticle) reticle.classList.remove('visible');
      if (this.canvas) this.canvas.style.cursor = 'default';
      this.navigateToZone('hero');
      if (this.isMobile || !this.isHeroInView) {
        this.pauseAnimation();
      }
    }

    if (window.achievementsManager) {
      window.achievementsManager.unlock('director');
    }
  }

  toggleFreeLookMode() {
    if (!this.isFull3DMode || !this.canvas) return;
    if (document.pointerLockElement === this.canvas) {
      this.exitFreeLookMode();
      return;
    }
    try {
      const req = this.canvas.requestPointerLock && this.canvas.requestPointerLock();
      if (req && typeof req.catch === 'function') req.catch(() => {});
    } catch (_) {}
  }

  exitFreeLookMode() {
    try {
      if (document.pointerLockElement === this.canvas && document.exitPointerLock) {
        this._lastPointerLockExitAt = performance.now();
        document.exitPointerLock();
      }
    } catch (_) {}
    this.isFreeLookActive = false;
    document.body.classList.remove('mode-3d-freelook');
    const freeLookBtn = document.getElementById('webgl-freelook-btn');
    if (freeLookBtn) {
      freeLookBtn.classList.remove('active');
      const lbl = freeLookBtn.querySelector('.freelook-label');
      if (lbl) lbl.textContent = 'FREE LOOK';
    }
  }

  /* ============================================
     EVENT BINDINGS & USER INTERACTION
     ============================================ */
  bindEvents() {
    window.addEventListener('resize', () => {
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      this.updateResponsiveCamera();
      this.renderer.setSize(w, h);
    });

    // Pause rendering when tab is hidden or backgrounded
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.pauseAnimation();
      } else {
        if (this.isFull3DMode || (!this.isMobile && this.isHeroInView)) {
          this.resumeAnimation();
        }
      }
    });

    // Pause rendering when Hero is scrolled out of view (unless in Full 3D mode)
    const heroEl = document.getElementById('hero');
    if (heroEl && 'IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          this.isHeroInView = entry.isIntersecting;
          if (!this.isFull3DMode) {
            if (entry.isIntersecting) {
              if (!this.isMobile) {
                this.resumeAnimation();
              }
            } else {
              this.pauseAnimation();
            }
          }
        });
      }, { threshold: 0.05 });
      heroObserver.observe(heroEl);
    }

    const reticle = document.getElementById('webgl-interaction-reticle');
    const reticleLabel = document.getElementById('reticle-label');

    document.addEventListener('pointerlockchange', () => {
      const locked = !!(this.canvas && document.pointerLockElement === this.canvas);
      if (!locked && this.isFreeLookActive) {
        this._lastPointerLockExitAt = performance.now();
      }
      this.isFreeLookActive = locked;
      document.body.classList.toggle('mode-3d-freelook', locked);
      const freeLookBtn = document.getElementById('webgl-freelook-btn');
      if (freeLookBtn) {
        freeLookBtn.classList.toggle('active', locked);
        const lbl = freeLookBtn.querySelector('.freelook-label');
        if (lbl) lbl.textContent = locked ? 'FREE LOOK: ON' : 'FREE LOOK';
      }
    });

    window.addEventListener('mousemove', (e) => {
      const isLocked = !!(this.canvas && document.pointerLockElement === this.canvas);
      if (isLocked && this.isFull3DMode) {
        this.mouse.set(0, 0);
        this.normalizedMouse.x = 0;
        this.normalizedMouse.y = 0;
        if (this.controls && typeof this.controls.rotateBy === 'function') {
          const dx = e.movementX || 0;
          const dy = e.movementY || 0;
          const h = Math.max(1, this.canvas.clientHeight || window.innerHeight);
          const spd = this.controls.rotateSpeed || 0.48;
          this.controls.rotateBy(-2 * Math.PI * (dx * spd) / h, -2 * Math.PI * (dy * spd) / h);
        }
      } else {
        this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
        this.normalizedMouse.x = (e.clientX / window.innerWidth) - 0.5;
        this.normalizedMouse.y = (e.clientY / window.innerHeight) - 0.5;
      }

      // Strict Isolation: In 2D mode, NEVER show reticle or capture mouse for 3D interactions
      if (!this.isFull3DMode) {
        if (reticle) reticle.classList.remove('visible');
        if (this.canvas) this.canvas.style.cursor = 'default';
        return;
      }

      if (reticle) {
        reticle.style.left = isLocked ? '50%' : `${e.clientX}px`;
        reticle.style.top = isLocked ? '50%' : `${e.clientY}px`;
      }

      if (this.canvas && this.clickableObjects.length > 0) {
        const now = performance.now();
        if (now - this._lastRaycastTime < 35) return;
        this._lastRaycastTime = now;

        this.raycaster.setFromCamera(this.mouse, this.camera);
        const intersects = this.raycaster.intersectObjects(this.clickableObjects, true);
        if (intersects.length > 0) {
          let hit = intersects[0].object;
          while (hit && !hit.userData.label && !hit.userData.targetChapter && !hit.userData.isDoor) {
            hit = hit.parent;
          }
          if (this.canvas.style.cursor !== 'pointer') this.canvas.style.cursor = 'pointer';
          const nextLabel = hit?.userData?.label || '';
          if (reticle && nextLabel) {
            if (!this._lastReticleVisible) {
              reticle.classList.add('visible');
              this._lastReticleVisible = true;
            }
            if (reticleLabel && this._lastReticleLabel !== nextLabel) {
              reticleLabel.textContent = nextLabel;
              this._lastReticleLabel = nextLabel;
            }
          }
        } else {
          if (this.canvas.style.cursor !== 'grab') this.canvas.style.cursor = 'grab';
          if (reticle && this._lastReticleVisible) {
            reticle.classList.remove('visible');
            this._lastReticleVisible = false;
          }
        }
      }
    });

    // Track pointerdown to distinguish deliberate clicks from orbit camera drags
    this.pointerDownPos = { x: 0, y: 0, time: 0 };
    window.addEventListener('pointerdown', (e) => {
      this.pointerDownPos.x = e.clientX;
      this.pointerDownPos.y = e.clientY;
      this.pointerDownPos.time = performance.now();
    });

    // WASD & Arrow Key Ground Movement + Q/E Orbit + L Free Look + ESC to exit 3D mode
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if ((this.canvas && document.pointerLockElement === this.canvas) || (performance.now() - this._lastPointerLockExitAt < 300)) {
          return;
        }
        if (this.minimapActive) {
          this.hideMinimap();
          return;
        }
        if (this.isFull3DMode) {
          this.toggleFull3DMode();
          return;
        }
      }
      if (!this.isFull3DMode) {
        if (e.key === 'Enter' && !this.doorsOpen) {
          this.openEntranceDoors();
        }
        return;
      }
      const tag = document.activeElement?.tagName;
      if (e.code === 'KeyL' && !e.repeat && !e.ctrlKey && !e.metaKey && tag !== 'INPUT' && tag !== 'TEXTAREA') {
        this.toggleFreeLookMode();
        return;
      }
      if (this.keys.hasOwnProperty(e.code)) {
        if ((e.code === 'Space' || e.code.startsWith('Arrow')) && tag !== 'INPUT' && tag !== 'TEXTAREA') {
          e.preventDefault();
        }
        this.keys[e.code] = true;
      }
      if (e.key === 'Enter' && !this.doorsOpen) {
        this.openEntranceDoors();
      }
    });

    window.addEventListener('keyup', (e) => {
      if (this.keys.hasOwnProperty(e.code)) {
        this.keys[e.code] = false;
      }
    });

    window.addEventListener('blur', () => {
      for (const k in this.keys) {
        this.keys[k] = false;
      }
    });

    // Mouse Wheel / Trackpad - natural camera dolly without abrupt zone jumping
    window.addEventListener('wheel', (e) => {
      // Natural orbit zoom is preserved; abrupt stepZone jumping is disabled
    }, { passive: true });

    // Click Raycaster for 3D Objects with Diegetic In-Scene Inspection
    window.addEventListener('click', (e) => {
      // Strict Isolation: Clicks in 2D mode must NEVER raycast or trigger 3D actions!
      if (!this.isFull3DMode) return;

      // Filter out camera orbit rotations / drags
      const dragDist = Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y);
      const dragDuration = performance.now() - this.pointerDownPos.time;
      if (dragDist > 6 || dragDuration > 350) {
        return; // Orbit drag, not a deliberate object click
      }

      if (e.target.closest('#main-nav, .about-overlay, .projects-overlay, .experience-overlay, .contact-overlay, .manuscript-map-modal, .achievements-drawer, .quick-cmd-hud, .webgl-diegetic-modal, .webgl-minimap-modal')) {
        return;
      }

      const isLockedClick = !!(this.canvas && document.pointerLockElement === this.canvas);
      const clickMouse = isLockedClick
        ? new THREE.Vector2(0, 0)
        : new THREE.Vector2(
            (e.clientX / window.innerWidth) * 2 - 1,
            -(e.clientY / window.innerHeight) * 2 + 1
          );
      this.raycaster.setFromCamera(clickMouse, this.camera);
      const intersects = this.raycaster.intersectObjects(this.clickableObjects, true);

      if (intersects.length > 0) {
        const hit = intersects[0].object;
        let parent = hit;
        while (parent && !parent.userData.targetChapter && !parent.userData.isDoor && !parent.userData.isGuidepost && !parent.userData.isWaypointPortal && !parent.userData.isTeaKettle && !parent.userData.isMessageBottle && !parent.userData.isSingingBowl) {
          parent = parent.parent;
        }

        if (parent?.userData?.isDoor && !this.doorsOpen) {
          this.openEntranceDoors();
        } else if (parent?.userData?.isSingingBowl) {
          if (this.audioEngine) this.audioEngine.playSingingBowl(528);
        } else if (parent?.userData?.isWaypointPortal && parent.userData.targetChapter) {
          if (this.audioEngine) this.audioEngine.playSingingBowl(396);
          this.navigateToZone(parent.userData.targetChapter);
        } else if (parent?.userData?.isTeaKettle) {
          if (this.audioEngine) this.audioEngine.playKettleSizzle();
          this.showDiegeticInspection('about', 'tea_hearth');
        } else if (parent?.userData?.isMessageBottle) {
          if (this.audioEngine) this.audioEngine.playPaperRustle();
          this.showDiegeticInspection('contact', 'drift_bottle');
        } else if (parent?.userData?.isGuidepost && parent.userData.targetChapter) {
          this.navigateToZone(parent.userData.targetChapter);
        } else if (parent?.userData?.targetChapter) {
          const ch = parent.userData.targetChapter;
          const prj = parent.userData.targetProject;
          const sub = parent.userData.subSection;
          const act = parent.userData.targetAction;

          // Dedicated 3D Contact Object Actions & CONNECT ME Boat
          if (ch === 'contact') {
            if (act === 'email') {
              if (typeof this.exitFreeLookMode === 'function') this.exitFreeLookMode();
              if (this.audioEngine) this.audioEngine.playPaperRustle();
              if (window.openContact) window.openContact();
              return;
            } else if (act === 'github') {
              if (typeof this.exitFreeLookMode === 'function') this.exitFreeLookMode();
              if (this.audioEngine) this.audioEngine.playFurinChime();
              window.open('https://github.com/NHR-09', '_blank');
              return;
            } else if (act === 'linkedin') {
              if (typeof this.exitFreeLookMode === 'function') this.exitFreeLookMode();
              if (this.audioEngine) this.audioEngine.playFurinChime();
              window.open('https://www.linkedin.com/in/nihar-mehakare-37a461335/', '_blank');
              return;
            } else if (act === 'resume') {
              if (typeof this.exitFreeLookMode === 'function') this.exitFreeLookMode();
              if (this.audioEngine) this.audioEngine.playPaperRustle();
              const link = document.createElement('a');
              link.href = 'assets/resume.pdf';
              link.target = '_blank';
              link.download = 'Nihar_Mehakare_Resume.pdf';
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
              return;
            } else if (prj === 'connect_boat' || !act) {
              if (this.audioEngine) this.audioEngine.playPaperRustle();
              this.showDiegeticInspection('contact', 'connect_boat');
              return;
            }
          }

          // In full 3D mode, show diegetic in-world inspection first for seamless immersion
          if (this.isFull3DMode && (ch === 'projects' || ch === 'studio')) {
            this.showDiegeticInspection(ch, prj || 'architech');
          } else if (this.isFull3DMode && ch === 'spotify') {
            if (this.audioEngine) this.audioEngine.playVinylChord();
            this.showDiegeticInspection('spotify', prj || 'spotify_turntable');
          } else if (this.isFull3DMode && ch === 'gaming') {
            if (prj === 'strategy_table' || prj === 'game_chess-com') {
              if (this.audioEngine) this.audioEngine.playGraceChime();
            } else if (this.audioEngine) {
              this.audioEngine.playArcadeChirp();
            }
            this.showDiegeticInspection('gaming', prj || 'gaming_arcade');
          } else if (this.isFull3DMode && ch === 'about') {
            let diegeticKey = 'atelier';
            if (sub === 'journal-sec-2') diegeticKey = 'about_education';
            else if (sub === 'journal-sec-4') diegeticKey = 'about_leadership';
            else if (sub === 'journal-sec-3' || sub === 'journal-sec-5') diegeticKey = 'about_skills';
            this.showDiegeticInspection('about', diegeticKey);
          } else if (this.isFull3DMode && ch === 'experience') {
            this.showDiegeticInspection('experience', 'chronicle');
          } else {
            switch (ch) {
              case 'about':
                if (window.openAbout) window.openAbout(sub);
                break;
              case 'projects':
                if (window.openProjects) window.openProjects();
                break;
              case 'gaming':
                if (window.openGamingOverlay) window.openGamingOverlay();
                break;
              case 'spotify':
                if (window.openSpotifyOverlay) window.openSpotifyOverlay();
                break;
              case 'studio':
                if (window.openProjects) {
                  window.openProjects();
                  setTimeout(() => {
                    document.getElementById('studio-lab-section')?.scrollIntoView({ behavior: 'smooth' });
                  }, 300);
                }
                break;
              case 'experience':
                if (window.openExperience) window.openExperience();
                break;
              case 'contact':
                if (window.openContact) window.openContact();
                break;
            }
          }
          if (window.achievementsManager) window.achievementsManager.unlock('explorer');
        }
      }
    });

    // Minimap Button
    const minimapBtn = document.getElementById('webgl-minimap-btn');
    if (minimapBtn) {
      minimapBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.toggleMinimap();
      });
    }

    const minimapClose = document.getElementById('minimap-close-btn');
    if (minimapClose) {
      minimapClose.addEventListener('click', () => this.hideMinimap());
    }

    const minimapModal = document.getElementById('webgl-minimap-modal');
    if (minimapModal) {
      minimapModal.addEventListener('click', (e) => {
        if (e.target === minimapModal) this.hideMinimap();
      });
    }

    // Time of Day Button
    const todBtn = document.getElementById('webgl-tod-btn');
    if (todBtn) {
      todBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.cycleTimeOfDay();
      });
    }

    // Sound Ambience Toggle Button
    const soundBtn = document.getElementById('webgl-sound-btn');
    if (soundBtn) {
      soundBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (this.audioEngine) this.audioEngine.toggle();
      });
    }

    // Free Look (Pointer Lock) Toggle Button
    const freeLookBtn = document.getElementById('webgl-freelook-btn');
    if (freeLookBtn) {
      freeLookBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.toggleFreeLookMode();
      });
    }

    // Collapsible HUD Bottom Dock Toggle (Zones & Scene Tools)
    const hudOverlay = document.getElementById('webgl-hud-overlay');
    const dockToggleBtn = document.getElementById('webgl-hud-dock-toggle');
    if (hudOverlay && dockToggleBtn) {
      dockToggleBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
      dockToggleBtn.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
      dockToggleBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const isOpen = hudOverlay.classList.toggle('hud-dock-open');
        dockToggleBtn.classList.toggle('active', isOpen);
        dockToggleBtn.setAttribute('aria-expanded', String(isOpen));
        const label = dockToggleBtn.querySelector('.dock-toggle-label');
        if (label) label.textContent = isOpen ? 'HIDE MENU' : 'ZONES & TOOLS';
      });
    }

    // Diegetic Close Button
    const diegeticClose = document.getElementById('diegetic-close-btn');
    if (diegeticClose) {
      diegeticClose.addEventListener('click', () => this.hideDiegeticInspection());
    }

    // Hero Enter Button Click
    const enterBtn = document.getElementById('hero-3d-enter-btn');
    if (enterBtn) {
      enterBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.openEntranceDoors();
      });
    }

    // Nav 3D Mode Toggle
    const nav3dToggle = document.getElementById('nav-3d-toggle');
    if (nav3dToggle) {
      nav3dToggle.addEventListener('click', (e) => {
        e.preventDefault();
        this.toggleFull3DMode();
      });
    }

    // HUD Exit 3D Mode Button
    const exit3dBtn = document.getElementById('webgl-exit-3d-btn');
    if (exit3dBtn) {
      exit3dBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (this.isFull3DMode) {
          this.toggleFull3DMode();
        }
      });
    }

    // Auto-Tour Button
    const tourBtn = document.getElementById('webgl-tour-btn');
    if (tourBtn) {
      tourBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.toggleAutoTour();
      });
    }

    // Reset Camera Button
    const resetCamBtn = document.getElementById('webgl-reset-cam');
    if (resetCamBtn) {
      resetCamBtn.addEventListener('click', () => {
        this.navigateToZone('hero');
        if (this.isFull3DMode) {
          this.toggleFull3DMode();
        }
      });
    }

    // Initialize Mobile Touch Virtual Movement Joystick
    this.setupTouchControls();
  }

  /* ============================================
     MOBILE VIRTUAL TOUCH JOYSTICK CONTROLS
     ============================================ */
  setupTouchControls() {
    const base = document.getElementById('joystick-base');
    const stick = document.getElementById('joystick-stick');
    const sprintBtn = document.getElementById('touch-sprint-btn');
    const jumpBtn = document.getElementById('touch-jump-btn');
    if (!base || !stick) return;

    let activeTouchId = null;
    let baseRect = null;
    const getMaxRadius = () => {
      const w = baseRect ? baseRect.width : (base.clientWidth || 84);
      return Math.max(24, Math.min(36, Math.round(w * 0.34)));
    };

    const updateStick = (clientX, clientY) => {
      if (!baseRect) baseRect = base.getBoundingClientRect();
      const maxRadius = getMaxRadius();
      const centerX = baseRect.left + baseRect.width / 2;
      const centerY = baseRect.top + baseRect.height / 2;

      let dx = clientX - centerX;
      let dy = clientY - centerY;
      const dist = Math.hypot(dx, dy);

      if (dist > maxRadius) {
        dx = (dx / dist) * maxRadius;
        dy = (dy / dist) * maxRadius;
      }

      stick.style.transform = `translate(${dx}px, ${dy}px)`;

      // Normalized coordinates (-1 to 1)
      this.touchJoystick.x = dx / maxRadius;
      this.touchJoystick.y = -dy / maxRadius; // negative dy = forward (+Z direction)
      this.touchJoystick.active = true;
    };

    const resetStick = () => {
      activeTouchId = null;
      stick.style.transform = 'translate(0px, 0px)';
      this.touchJoystick.x = 0;
      this.touchJoystick.y = 0;
      this.touchJoystick.active = false;
      baseRect = null;
      base.classList.remove('touch-active');
    };

    // Native Touch Events
    base.addEventListener('touchstart', (e) => {
      if (!this.isFull3DMode) return;
      e.preventDefault();
      e.stopPropagation();
      const touch = e.changedTouches[0];
      activeTouchId = touch.identifier;
      baseRect = base.getBoundingClientRect();
      base.classList.add('touch-active');
      updateStick(touch.clientX, touch.clientY);
    }, { passive: false });

    window.addEventListener('touchmove', (e) => {
      if (activeTouchId === null) return;
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === activeTouchId) {
          e.preventDefault();
          e.stopPropagation();
          updateStick(e.changedTouches[i].clientX, e.changedTouches[i].clientY);
          break;
        }
      }
    }, { passive: false });

    window.addEventListener('touchend', (e) => {
      if (activeTouchId === null) return;
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === activeTouchId) {
          resetStick();
          break;
        }
      }
    }, { passive: false });

    window.addEventListener('touchcancel', () => {
      resetStick();
    });

    // Pointer / Mouse fallback for desktop browser testing / touch simulation
    let isPointerDragging = false;
    base.addEventListener('pointerdown', (e) => {
      if (!this.isFull3DMode || e.pointerType === 'touch') return;
      isPointerDragging = true;
      baseRect = base.getBoundingClientRect();
      base.classList.add('touch-active');
      updateStick(e.clientX, e.clientY);
      e.preventDefault();
      e.stopPropagation();
    });

    window.addEventListener('pointermove', (e) => {
      if (!isPointerDragging) return;
      e.preventDefault();
      e.stopPropagation();
      updateStick(e.clientX, e.clientY);
    });

    window.addEventListener('pointerup', () => {
      if (isPointerDragging) {
        isPointerDragging = false;
        resetStick();
      }
    });

    // Mobile Run / Sprint Toggle Button
    if (sprintBtn) {
      sprintBtn.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
      sprintBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
      sprintBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.touchJoystick.sprint = !this.touchJoystick.sprint;
        if (this.touchJoystick.sprint) {
          sprintBtn.classList.add('active');
        } else {
          sprintBtn.classList.remove('active');
        }
        if (navigator.vibrate) {
          navigator.vibrate(25);
        }
      });
    }

    // Mobile Touch Jump Button
    if (jumpBtn) {
      const startJump = (e) => {
        if (!this.isFull3DMode) return;
        e.preventDefault();
        e.stopPropagation();
        this.keys.Space = true;
        jumpBtn.classList.add('active');
        if (navigator.vibrate) navigator.vibrate(15);
      };
      const endJump = (e) => {
        e.stopPropagation();
        this.keys.Space = false;
        jumpBtn.classList.remove('active');
      };
      jumpBtn.addEventListener('touchstart', startJump, { passive: false });
      jumpBtn.addEventListener('touchend', endJump, { passive: false });
      jumpBtn.addEventListener('touchcancel', endJump, { passive: false });
      jumpBtn.addEventListener('pointerdown', (e) => {
        if (e.pointerType !== 'touch') startJump(e);
      });
      window.addEventListener('pointerup', () => {
        if (jumpBtn.classList.contains('active')) {
          this.keys.Space = false;
          jumpBtn.classList.remove('active');
        }
      });
    }
  }

  /* ============================================
     ARCHITECTURAL WASHI MINIMAP RADAR (境内絵図)
     ============================================ */
  toggleMinimap() {
    this.minimapActive = !this.minimapActive;
    if (this.minimapActive && typeof this.exitFreeLookMode === 'function') {
      this.exitFreeLookMode();
    }
    const modal = document.getElementById('webgl-minimap-modal');
    const btn = document.getElementById('webgl-minimap-btn');
    if (modal) {
      if (this.minimapActive) {
        modal.classList.add('active');
        if (btn) btn.classList.add('active');
        if (this.audioEngine) this.audioEngine.playPaperRustle();
        this.drawMinimap();
      } else {
        modal.classList.remove('active');
        if (btn) btn.classList.remove('active');
      }
    }
  }

  hideMinimap() {
    this.minimapActive = false;
    const modal = document.getElementById('webgl-minimap-modal');
    const btn = document.getElementById('webgl-minimap-btn');
    if (modal) modal.classList.remove('active');
    if (btn) btn.classList.remove('active');
  }

  drawMinimap() {
    const canvas = document.getElementById('minimap-radar-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    ctx.fillStyle = '#ede3d1';
    ctx.fillRect(0, 0, w, h);

    // Sumi-e grid lines
    ctx.strokeStyle = 'rgba(60, 50, 40, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    const worldToCanvas = (wx, wz) => {
      const cx = ((wx + 45) / 90) * (w - 40) + 20;
      const cy = ((24 - wz) / 120) * (h - 40) + 20;
      return { x: cx, y: cy };
    };

    // Draw Ocean Water at bottom (z < -76)
    const waterPt = worldToCanvas(0, -78);
    ctx.fillStyle = 'rgba(61, 126, 204, 0.28)';
    ctx.fillRect(0, waterPt.y, w, h - waterPt.y);

    // Draw Central Promenade (z = 18 to z = -78)
    const deckTop = worldToCanvas(-1.9, 18);
    const deckBottom = worldToCanvas(1.9, -78);
    ctx.fillStyle = 'rgba(54, 43, 34, 0.45)';
    ctx.fillRect(deckTop.x, deckTop.y, deckBottom.x - deckTop.x, deckBottom.y - deckTop.y);

    // Connecting cross branches (z = -16)
    const atelierDeck = worldToCanvas(-26, -16);
    const galleryDeck = worldToCanvas(26, -16);
    const crossY = worldToCanvas(0, -16).y;
    ctx.fillRect(atelierDeck.x, crossY - 3, deckTop.x - atelierDeck.x, 6);
    ctx.fillRect(deckBottom.x, crossY - 3, galleryDeck.x - deckBottom.x, 6);

    // Azumaya Tea Gazebo at (0, -34)
    const gz = worldToCanvas(0, -34);
    ctx.fillStyle = 'rgba(181, 141, 61, 0.65)';
    ctx.beginPath();
    ctx.arc(gz.x, gz.y, 7, 0, Math.PI * 2);
    ctx.fill();

    // Taiko Bridge Arch at (0, -50)
    const tb = worldToCanvas(0, -50);
    ctx.fillStyle = 'rgba(150, 26, 20, 0.8)';
    ctx.fillRect(deckTop.x - 3, tb.y - 5, (deckBottom.x - deckTop.x) + 6, 10);

    // Draw Zones
    const zones = [
      { id: 'hero', kanji: '門', title: 'ENTRANCE', x: 0, z: 18, color: '#e85338' },
      { id: 'about', kanji: '略', title: 'ATELIER', x: -28, z: -16, color: '#d4af37' },
      { id: 'projects', kanji: '廊', title: 'GALLERY', x: 28, z: -16, color: '#c8102e' },
      { id: 'gaming', kanji: '遊', title: 'GAMING', x: 44, z: -29, color: '#ff007f' },
      { id: 'studio', kanji: '工', title: 'CRT LAB', x: 36, z: -48, color: '#4ee068' },
      { id: 'spotify', kanji: '音', title: 'SPOTIFY', x: -42, z: -29, color: '#1db954' },
      { id: 'experience', kanji: '歴', title: 'GARDEN', x: -34, z: -48, color: '#8c2a22' },
      { id: 'contact', kanji: '港', title: 'DOCK', x: 0, z: -78, color: '#3d7ecc' }
    ];

    // Connecting dashed paths between zones
    ctx.strokeStyle = 'rgba(150, 26, 20, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    const centerPt = worldToCanvas(0, -16);
    zones.forEach(z => {
      const zp = worldToCanvas(z.x, z.z);
      ctx.beginPath();
      ctx.moveTo(centerPt.x, centerPt.y);
      ctx.lineTo(zp.x, zp.y);
      ctx.stroke();
    });
    ctx.setLineDash([]);

    // Draw Zone nodes
    zones.forEach(z => {
      const p = worldToCanvas(z.x, z.z);
      const isCurrent = this.currentZone === z.id;

      ctx.fillStyle = isCurrent ? z.color : 'rgba(28, 25, 22, 0.88)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, isCurrent ? 13 : 10, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = z.color;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(z.kanji, p.x, p.y);

      ctx.fillStyle = '#221d18';
      ctx.font = 'bold 9px monospace';
      ctx.fillText(z.title, p.x, p.y + 16);
    });

    // Draw Player Position Beacon (YOU)
    const beaconPos = (this.isFull3DMode && this.playerPos) ? this.playerPos : this.camera.position;
    if (beaconPos) {
      const cp = worldToCanvas(beaconPos.x, beaconPos.z);
      const now = performance.now() * 0.003;
      const pulseRad = 6 + Math.sin(now * 3) * 3;

      ctx.strokeStyle = '#c8102e';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cp.x, cp.y, pulseRad * 1.6, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#c8102e';
      ctx.beginPath();
      ctx.arc(cp.x, cp.y, 4.5, 0, Math.PI * 2);
      ctx.fill();

      const forward = this._tmpFwd;
      this.camera.getWorldDirection(forward);
      const dirAngle = Math.atan2(forward.x, -forward.z);
      ctx.fillStyle = 'rgba(200, 16, 46, 0.25)';
      ctx.beginPath();
      ctx.moveTo(cp.x, cp.y);
      ctx.arc(cp.x, cp.y, 20, dirAngle - 0.4, dirAngle + 0.4);
      ctx.closePath();
      ctx.fill();
    }
  }

  /* ============================================
     RENDER LOOP & DYNAMIC PHYSICS
     ============================================ */
  pauseAnimation() {
    this.isPaused = true;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  resumeAnimation() {
    if (!this.isPaused && this.animationFrameId) return;
    this.isPaused = false;
    if (!this.animationFrameId) {
      this.animationFrameId = requestAnimationFrame(() => this.animate());
    }
  }

  animate() {
    if (this.isPaused) {
      this.animationFrameId = null;
      return;
    }
    this.animationFrameId = requestAnimationFrame(() => this.animate());

    const delta = Math.min(this.clock.getDelta(), 0.1);
    const time = this.clock.getElapsedTime();
    const nowMs = performance.now();
    let isMoving = false;
    const forward = this._tmpFwd;
    this.camera.getWorldDirection(forward);

    // 1. Camera Navigation & 2D Parallax
    if (this.isTransitioning) {
      this.transitionProgress += delta * 1.8;
      const t = Math.min(this.transitionProgress, 1.0);

      this.camera.position.lerp(this.targetCameraPos, 0.08);
      if (this.controls) {
        this.controls.target.lerp(this.targetCameraLook, 0.08);
        this.controls.update();
      }

      if (t >= 1.0 && this.camera.position.distanceTo(this.targetCameraPos) < 0.1) {
        this.isTransitioning = false;
        if (this.isFull3DMode && this.controls) {
          this.controls.target.set(this.playerPos.x, this.playerPos.y + 1.35, this.playerPos.z);
          this.controls.update();
        }
      }
    } else if (this.isFull3DMode && this.controls) {
      const turnSpeed = 2.1 * delta;
      if (this.keys.KeyQ && typeof this.controls.rotateBy === 'function') {
        this.controls.rotateBy(turnSpeed, 0, true);
      }
      if (this.keys.KeyE && typeof this.controls.rotateBy === 'function') {
        this.controls.rotateBy(-turnSpeed, 0, true);
      }
      this.controls.update();
      this.camera.getWorldDirection(forward);
    } else if (!this.isFull3DMode) {
      // Elegant, subtle 2.5D background mouse parallax in 2D mode
      const targetX = this.waypoints.hero.pos.x + this.normalizedMouse.x * 0.75;
      const targetY = this.waypoints.hero.pos.y - this.normalizedMouse.y * 0.45;
      this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, targetX, 0.035);
      this.camera.position.y = THREE.MathUtils.lerp(this.camera.position.y, targetY, 0.035);
      this.camera.lookAt(this.waypoints.hero.look);
    }

    // 2. 3rd-Person Roblox Character Controller, Elevation & Follow Camera (Active Only in 3D Mode)
    if (this.isFull3DMode) {
      const isSprint = (this.keys.ShiftLeft || this.keys.ShiftRight || (this.touchJoystick && this.touchJoystick.sprint));
      const sprint = isSprint ? 1.45 : 1.0;
      const moveSpeed = 4.6 * sprint * delta;
      forward.y = 0;
      if (forward.lengthSq() > 0.001) forward.normalize();
      else forward.set(0, 0, -1);
      const right = this._tmpRight.crossVectors(forward, this._tmpUp).normalize();

      const moveDelta = this._tmpMove.set(0, 0, 0);
      if (this.keys.KeyW || this.keys.ArrowUp) moveDelta.addScaledVector(forward, moveSpeed);
      if (this.keys.KeyS || this.keys.ArrowDown) moveDelta.addScaledVector(forward, -moveSpeed);
      if (this.keys.KeyA || this.keys.ArrowLeft) moveDelta.addScaledVector(right, -moveSpeed);
      if (this.keys.KeyD || this.keys.ArrowRight) moveDelta.addScaledVector(right, moveSpeed);

      // Touch Virtual Joystick Translation (Left Thumb)
      if (this.touchJoystick && this.touchJoystick.active) {
        if (Math.abs(this.touchJoystick.y) > 0.04) {
          moveDelta.addScaledVector(forward, this.touchJoystick.y * moveSpeed);
        }
        if (Math.abs(this.touchJoystick.x) > 0.04) {
          moveDelta.addScaledVector(right, this.touchJoystick.x * moveSpeed);
        }
      }

      const oldPx = this.playerPos.x;
      const oldPy = this.playerPos.y;
      const oldPz = this.playerPos.z;

      if (moveDelta.lengthSq() > 0) {
        this.isTransitioning = false;
        isMoving = true;
        this.playerPos.x += moveDelta.x;
        this.playerPos.z += moveDelta.z;
        this.playerYaw = Math.atan2(moveDelta.x, moveDelta.z);
      }

      if (!this.isTransitioning) {
        // Resolve solid colliders directly on character feet/body with smooth wall-sliding
        this.resolvePlayerCollisions(this.playerPos, oldPy);
      }

      // World boundary clamping on character
      this.playerPos.x = THREE.MathUtils.clamp(this.playerPos.x, -51.5, 51.5);
      this.playerPos.z = THREE.MathUtils.clamp(this.playerPos.z, -92.1, 25);

      // Terrain, Hill, Bridge, Pier Elevation, Gravity & Space Jump Physics
      const px = this.playerPos.x;
      const pz = this.playerPos.z;
      const walkableY = this.getWalkableHeightAt(px, pz, this.playerPos.y);

      if (!this.isTransitioning) {
        if (this.keys.Space && this.isGrounded) {
          this.playerVy = 6.2;
          this.isGrounded = false;
        }

        if (!this.isGrounded || this.playerVy !== 0 || this.playerPos.y > walkableY + 0.06) {
          this.playerVy -= 18.0 * delta;
          let nextY = this.playerPos.y + this.playerVy * delta;
          if (nextY <= walkableY) {
            nextY = walkableY;
            this.playerVy = 0;
            this.isGrounded = true;
          } else {
            this.isGrounded = false;
          }
          this.playerPos.y = nextY;
        } else {
          this.playerPos.y += (walkableY - this.playerPos.y) * Math.min(1, 14 * delta);
          this.isGrounded = true;
        }

        // Shift follow camera + OrbitControls target by exact resolved character displacement
        const dpx = this.playerPos.x - oldPx;
        const dpy = this.playerPos.y - oldPy;
        const dpz = this.playerPos.z - oldPz;
        this.camera.position.x += dpx;
        this.camera.position.y += dpy;
        this.camera.position.z += dpz;

        const camTerrainFloor = this.getTerrainElevation(this.camera.position.x, this.camera.position.z) + 0.55;
        if (this.camera.position.y < camTerrainFloor) {
          this.camera.position.y = camTerrainFloor;
        }
        if (this.controls) {
          this.controls.target.set(this.playerPos.x, this.playerPos.y + 1.35, this.playerPos.z);
        }
      }

      const actualMoveSq = (this.playerPos.x - oldPx) * (this.playerPos.x - oldPx) + (this.playerPos.z - oldPz) * (this.playerPos.z - oldPz);
      this.updatePlayerAvatarAnimation(delta, isMoving ? actualMoveSq : 0, sprint, time);

      if (isMoving && this.audioEngine) {
        this.stepTimer = (this.stepTimer || 0) + delta;
        if (this.stepTimer > (sprint > 1 ? 0.22 : 0.35)) {
          this.stepTimer = 0;
          let surface = 'wood';
          if (this.playerPos.y > 0.35 && pz < -45) surface = 'wood';
          else if (pz < -76 && Math.abs(px) > 2.1) surface = 'water';
          else if (Math.abs(px) > 3.5) surface = 'stone';
          this.audioEngine.playFootstep(surface);
        }
      }

      // 3. Real-Time Spatial Compass Heading (Only in 3D mode & only on integer degree change)
      if (!this._compassNeedle) this._compassNeedle = document.getElementById('compass-needle');
      if (!this._compassDeg) this._compassDeg = document.getElementById('compass-deg');
      if (this._compassNeedle || this._compassDeg) {
        this.camera.getWorldDirection(forward);
        const headingRad = Math.atan2(forward.x, forward.z);
        const headingDeg = Math.round(((headingRad * 180 / Math.PI) + 360) % 360);
        if (headingDeg !== this._lastHeadingDeg) {
          this._lastHeadingDeg = headingDeg;
          if (this._compassNeedle) this._compassNeedle.style.transform = `rotate(${-headingDeg}deg)`;
          if (this._compassDeg) this._compassDeg.textContent = `${String(headingDeg).padStart(3, '0')}°`;
        }
      }
    }

    // 4. Auto-Tour Flythrough Engine
    if (this.autoTourActive && !this.isTransitioning) {
      this.autoTourTimer += delta;
      if (this.autoTourTimer > 4.2) {
        this.autoTourTimer = 0;
        this.autoTourIndex = (this.autoTourIndex + 1) % this.zoneOrder.length;
        this.navigateToZone(this.zoneOrder[this.autoTourIndex]);
      }
    }

    // 5. Subtle 6-DOF Floating Parallax
    if (!this.isTransitioning && !isMoving && !this.isFull3DMode) {
      const breathY = Math.sin(time * 1.4) * 0.012;
      this.camera.position.y += breathY * 0.05;
    }

    // 6. Candle / Lantern Flame Flicker (deterministic & scoped in 2D mode)
    const baseCandle = this.timeOfDay === 'night' ? 2.2 : (this.timeOfDay === 'dusk' ? 1.6 : 1.0);
    const candleLen = this.isFull3DMode ? this.candleLights.length : Math.min(2, this.candleLights.length);
    for (let i = 0; i < candleLen; i++) {
      this.candleLights[i].intensity = baseCandle + Math.sin(time * 6 + i * 2) * 0.22;
    }

    // 7. Wind Chimes (Fūrin) Flutter Physics
    for (let i = 0; i < this.windChimes.length; i++) {
      const fc = this.windChimes[i];
      fc.group.rotation.z = Math.sin(time * 2.8) * 0.14;
      fc.tanzaku.rotation.y = Math.cos(time * 3.5) * 0.35;
    }

    // 8. Shide Streamers & Ribbons Wind Sway
    for (let i = 0; i < this.shideStreamers.length; i++) {
      const ss = this.shideStreamers[i];
      ss.group.rotation.x = Math.sin(time * 2.0 + ss.phase) * 0.15;
      ss.group.rotation.z = Math.cos(time * 1.8 + ss.phase) * 0.10;
    }

    for (let idx = 0; idx < this.ribbons.length; idx++) {
      const rib = this.ribbons[idx];
      rib.rotation.z = Math.sin(time * 3.0 + idx) * 0.25;
      rib.rotation.y = Math.cos(time * 2.4 + idx) * 0.18;
    }

    // 9. Bamboo Culm Wind Sway
    for (let i = 0; i < this.bambooCulms.length; i++) {
      const bc = this.bambooCulms[i];
      bc.group.rotation.z = Math.sin(time * 1.6 + bc.phase) * 0.022;
      bc.group.rotation.x = Math.cos(time * 1.2 + bc.phase) * 0.015;
    }

    // 20a. GPU Vertex Shader Water Time Uniform (zero CPU vertex loop)
    this.waterTimeUniform.value = time;

    // 21. Sakura Drifting Petals
    if (this.sakuraParticles) {
      const pos = this.sakuraParticles.geometry.attributes.position.array;
      const spd = this.sakuraParticles.userData.speeds;
      const phs = this.sakuraParticles.userData.swayPhases;

      for (let i = 0; i < spd.length; i++) {
        pos[i * 3 + 1] -= spd[i];
        pos[i * 3] += Math.sin(time * 1.6 + phs[i]) * 0.014;

        if (pos[i * 3 + 1] < 0) {
          pos[i * 3 + 1] = 14;
          pos[i * 3] = (Math.random() - 0.5) * 60;
          pos[i * 3 + 2] = (Math.random() - 0.5) * 60;
        }
      }
      this.sakuraParticles.geometry.attributes.position.needsUpdate = true;
    }

    // 22. Hotaru (Fireflies) Swarm Motion
    if (this.hotaruParticles) {
      const pos = this.hotaruParticles.geometry.attributes.position.array;
      const phs = this.hotaruParticles.userData.phases;

      for (let i = 0; i < phs.length; i++) {
        pos[i * 3] += Math.sin(time * 1.2 + phs[i]) * 0.018;
        pos[i * 3 + 1] += Math.cos(time * 1.5 + phs[i]) * 0.012;
        pos[i * 3 + 2] += Math.sin(time * 0.9 + phs[i]) * 0.015;
      }
      this.hotaruParticles.geometry.attributes.position.needsUpdate = true;
    }

    // 25. Sacred Cranes Majestic Horizon Flight & Wing Flap
    for (let idx = 0; idx < this.craneFlock.length; idx++) {
      const crane = this.craneFlock[idx];
      const cAngle = time * crane.speed + crane.baseAngle;
      crane.group.position.x = Math.sin(cAngle) * 32;
      crane.group.position.z = -55 + Math.cos(cAngle) * 12;
      crane.group.rotation.y = cAngle + Math.PI / 2;
      const flap = Math.sin(time * 5.5 + idx) * 0.45;
      crane.leftWing.rotation.z = flap;
      crane.rightWing.rotation.z = -flap;
    }

    // Interior & distant pavilion animations only run when exploring in Full 3D mode
    if (this.isFull3DMode) {
      const camX = this.camera.position.x;
      const camZ = this.camera.position.z;

      // Throttle shadow map updates (~6-7 Hz) since world architecture is static
      if (this.renderer.shadowMap.enabled && nowMs - this._lastShadowUpdate > 160) {
        this._lastShadowUpdate = nowMs;
        this.renderer.shadowMap.needsUpdate = true;
      }

      // 10. Noren Curtains Flutter
      for (let idx = 0; idx < this.norenCurtains.length; idx++) {
        this.norenCurtains[idx].rotation.x = Math.sin(time * 2.2 + idx * 1.2) * 0.12;
      }

      // 11. Oscilloscope Animated Sine Wave (throttled ~20 FPS + proximity gated)
      const nearLab = ((camX - 36) * (camX - 36) + (camZ + 48) * (camZ + 48)) < 1600;
      if (this.oscilloscope && nearLab && nowMs - this._lastOscUpdate > 50) {
        this._lastOscUpdate = nowMs;
        const ctx = this.oscilloscope.ctx;
        ctx.fillStyle = '#061106';
        ctx.fillRect(0, 0, 128, 128);
        ctx.strokeStyle = 'rgba(78, 224, 104, 0.15)';
        ctx.lineWidth = 1;
        for (let x = 0; x < 128; x += 16) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 128); ctx.stroke(); }
        for (let y = 0; y < 128; y += 16) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(128, y); ctx.stroke(); }

        ctx.strokeStyle = '#4ee068';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let x = 0; x < 128; x += 2) {
          const y = 64 + Math.sin((x * 0.1) + (time * 8)) * 32;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        this.oscilloscope.texture.needsUpdate = true;
      }

      // 12. Incense Smoke Rising
      if (this.incenseSmoke) {
        const pos = this.incenseSmoke.geometry.attributes.position.array;
        const spd = this.incenseSmoke.userData.speeds;
        for (let i = 0; i < spd.length; i++) {
          pos[i * 3 + 1] += spd[i];
          pos[i * 3] += Math.sin(time * 2.0 + i) * 0.002;
          if (pos[i * 3 + 1] > 3.2) {
            pos[i * 3 + 1] = 1.6;
            pos[i * 3] = -11.7 + (Math.random() - 0.5) * 0.15;
          }
        }
        this.incenseSmoke.geometry.attributes.position.needsUpdate = true;
      }

      // 13. Coffee Steam Rising
      if (this.coffeeSteam) {
        const pos = this.coffeeSteam.geometry.attributes.position.array;
        const spd = this.coffeeSteam.userData.speeds;
        for (let i = 0; i < spd.length; i++) {
          pos[i * 3 + 1] += spd[i];
          pos[i * 3] += Math.sin(time * 2.5 + i) * 0.002;
          if (pos[i * 3 + 1] > 2.6) {
            pos[i * 3 + 1] = 1.7;
            pos[i * 3] = 13.85 + (Math.random() - 0.5) * 0.12;
          }
        }
        this.coffeeSteam.geometry.attributes.position.needsUpdate = true;
      }

      // 14. Shishi-odoshi (Bamboo Water Rocker) & Splash Physics
      if (this.shishiOdoshi) {
        const cycle = (time * 0.65) % (Math.PI * 2);
        if (cycle < 4.0) {
          this.shishiOdoshi.angle = Math.sin(cycle * 0.35) * 0.45;
        } else {
          this.shishiOdoshi.angle = -0.15;
          if (time - this.shishiOdoshi.lastClack > 3.0) {
            this.shishiOdoshi.lastClack = time;
            if (this.audioEngine) this.audioEngine.playBambooClack();
            if (this.waterSplash) {
              this.waterSplash.userData.active = true;
              this.waterSplash.userData.timer = 0;
            }
          }
        }
        this.shishiOdoshi.pivot.rotation.x = this.shishiOdoshi.angle;
      }

      // Water Splash Burst
      if (this.waterSplash && this.waterSplash.userData.active) {
        this.waterSplash.userData.timer += delta;
        const pos = this.waterSplash.geometry.attributes.position.array;
        const vel = this.waterSplash.userData.vel;
        for (let i = 0; i < 30; i++) {
          pos[i * 3] += vel[i * 3];
          pos[i * 3 + 1] += vel[i * 3 + 1];
          vel[i * 3 + 1] -= delta * 0.25;
          pos[i * 3 + 2] += vel[i * 3 + 2];
        }
        this.waterSplash.geometry.attributes.position.needsUpdate = true;
        if (this.waterSplash.userData.timer > 0.6) {
          this.waterSplash.userData.active = false;
          for (let i = 0; i < 30; i++) {
            pos[i * 3] = -9.2;
            pos[i * 3 + 1] = 0.15;
            pos[i * 3 + 2] = -27.05;
            vel[i * 3 + 1] = 0.04 + Math.random() * 0.08;
          }
          this.waterSplash.geometry.attributes.position.needsUpdate = true;
        }
      }

      // 15. Swimming Koi Fish Animation (太鼓橋の錦鯉)
      for (let i = 0; i < this.koiFish.length; i++) {
        const koi = this.koiFish[i];
        const kAngle = time * koi.speed + koi.phase;
        koi.group.position.x = koi.center.x + Math.cos(kAngle) * koi.radiusX;
        koi.group.position.z = koi.center.z + Math.sin(kAngle) * koi.radiusZ;
        koi.group.position.y = 0.18 + Math.sin(time * 2.0 + koi.phase) * 0.03;
        koi.group.rotation.y = -kAngle + Math.PI / 2;
        koi.tail.rotation.z = Math.sin(time * 7 + koi.phase) * 0.45;
      }

      // 16. Pathway Energy Beacons Flow
      for (let i = 0; i < this.pathBeacons.length; i++) {
        const b = this.pathBeacons[i];
        const pulse = Math.sin(time * 3.0 + b.phase) * 0.5 + 0.5;
        b.mesh.scale.setScalar(0.8 + pulse * 0.5);
        b.mesh.material.opacity = 0.4 + pulse * 0.6;
      }

      // 17. Hanging Clothesline Pendulum Physics
      for (let i = 0; i < this.hangingCanvases.length; i++) {
        const item = this.hangingCanvases[i];
        item.group.rotation.x = item.baseAngle + Math.sin(time * 2.4 + item.phase) * 0.065;
        item.group.rotation.z = Math.cos(time * 1.9 + item.phase) * 0.03;
      }

      // 18. Floating Kanji Revolve
      for (let idx = 0; idx < this.floatingKanjis.length; idx++) {
        this.floatingKanjis[idx].position.y += Math.sin(time * 2.2 + idx) * 0.003;
      }

      // 19. Orbiting Polyhedra in Retro CRT Lab
      for (let i = 0; i < this.orbitingPolyhedra.length; i++) {
        const poly = this.orbitingPolyhedra[i];
        const angle = time * poly.speed + poly.phase;
        poly.mesh.position.x = Math.cos(angle) * poly.radius;
        poly.mesh.position.z = Math.sin(angle) * poly.radius;
        poly.mesh.position.y = poly.height + Math.sin(time * 2.0 + poly.phase) * 0.25;
        poly.mesh.rotation.x += 0.02;
        poly.mesh.rotation.y += 0.03;
      }

      // 20b. Floating Crafts / Lanterns Bobbing
      if (this.connectBoat) {
        this.connectBoat.position.y = 0.30 + Math.sin(time * 1.8) * 0.035;
        this.connectBoat.rotation.z = Math.sin(time * 1.4) * 0.025;
        this.connectBoat.rotation.x = Math.cos(time * 1.1) * 0.018;
        this.connectBoat.rotation.y = Math.sin(time * 0.7) * 0.012;
      } else if (this.origamiBoat) {
        this.origamiBoat.position.y = 0.35 + Math.sin(time * 2.2) * 0.045;
        this.origamiBoat.rotation.z = Math.sin(time * 1.8) * 0.065;
        this.origamiBoat.rotation.y = Math.PI / 4 + Math.cos(time * 1.2) * 0.09;
      }

      if (this.origamiCrane) {
        this.origamiCrane.rotation.y = -Math.PI / 4 + Math.sin(time * 1.6) * 0.08;
      }

      for (let i = 0; i < this.floatingLanterns.length; i++) {
        const fl = this.floatingLanterns[i];
        fl.group.position.y = 0.32 + Math.sin(time * 2.0 + fl.phase) * 0.04;
        fl.group.rotation.z = Math.sin(time * 1.5 + fl.phase) * 0.06;
        fl.group.rotation.x = Math.cos(time * 1.7 + fl.phase) * 0.05;
      }

      // 23. Rotating Reel-to-Reel Tape Spools
      for (let i = 0; i < this.tapeReels.length; i++) {
        const tr = this.tapeReels[i];
        tr.mesh.rotation.z += delta * tr.speed * tr.dir;
      }

      // 24. Blinking Microcontroller Dev Board LEDs
      for (let i = 0; i < this.blinkingLeds.length; i++) {
        const led = this.blinkingLeds[i];
        const p = Math.sin(time * 8.0 + led.phase);
        const isOn = p > 0.05;
        if (led.light) led.light.intensity = isOn ? 0.7 + p * 0.3 : 0.04;
        led.mesh.material.color.setHex(isOn ? led.baseColor : 0x1a1a1a);
      }

      // 26. Waypoint Portal Energy Rings & Sanctuary Chronos Dial Rotation
      for (let idx = 0; idx < this.waypointPortals.length; idx++) {
        const wp = this.waypointPortals[idx];
        wp.ring.rotation.z = time * 0.5 + idx;
        const pulse = Math.sin(time * 2.5 + idx) * 0.5 + 0.5;
        wp.ring.material.opacity = 0.4 + pulse * 0.45;
        wp.ring.scale.setScalar(0.96 + pulse * 0.08);
      }

      for (let idx = 0; idx < this.sanctuaryTimeRings.length; idx++) {
        const tr = this.sanctuaryTimeRings[idx];
        tr.mesh.rotation.z = tr.baseZ + time * tr.speed;
      }
      for (let idx = 0; idx < this.timelineOrbNodes.length; idx++) {
        const orb = this.timelineOrbNodes[idx];
        orb.group.position.y = orb.baseY + Math.sin(time * 2.0 + orb.phase) * 0.06;
        orb.ring.rotation.z = time * 0.45 + orb.phase;
      }

      // 27. Tea Hearth Kettle Steam
      if (this.teaSteam) {
        const pos = this.teaSteam.geometry.attributes.position.array;
        const spd = this.teaSteam.userData.speeds;
        for (let i = 0; i < spd.length; i++) {
          pos[i * 3 + 1] += spd[i];
          pos[i * 3] += Math.sin(time * 2.2 + i) * 0.002;
          if (pos[i * 3 + 1] > 1.8) {
            pos[i * 3 + 1] = 0.52;
            pos[i * 3] = -4.02 + (Math.random() - 0.5) * 0.08;
          }
        }
        this.teaSteam.geometry.attributes.position.needsUpdate = true;
      }

      // 28. Message in a Bottle Bobbing in Water
      if (this.messageBottle) {
        this.messageBottle.position.y = 0.32 + Math.sin(time * 2.4) * 0.035;
        this.messageBottle.rotation.z = Math.PI / 3 + Math.sin(time * 1.8) * 0.08;
        this.messageBottle.rotation.y = Math.cos(time * 1.5) * 0.12;
      }

      // 29. Spotify Sound Pavilion Real-Time Audio FX & Vinyl Rotation
      if (this.spinningVinyl) {
        this.spinningVinyl.rotation.y += delta * 3.49; // ~33 1/3 RPM authentic vinyl speed
      }
      if (this.holographicVinyl) {
        this.holographicVinyl.rotation.y = time * 0.75;
        this.holographicVinyl.position.y = 3.8 + Math.sin(time * 2.2) * 0.08;
      }
      if (this.spotifyEqualizerBars && this.spotifyEqualizerBars.length > 0) {
        for (let i = 0; i < this.spotifyEqualizerBars.length; i++) {
          const bar = this.spotifyEqualizerBars[i];
          const targetScaleY = 0.15 + Math.abs(Math.sin(time * bar.freqMult + bar.phase)) * 1.45;
          bar.mesh.scale.y = targetScaleY;
          bar.mesh.position.y = (targetScaleY * 1.0) / 2;
          if (bar.cap) {
            bar.cap.position.y = targetScaleY * 1.0;
          }
        }
      }

      // 30. Gaming Dojo Cyber-Arcade CRT (throttled ~20 FPS + proximity gated)
      const nearDojo = ((camX - 44) * (camX - 44) + (camZ + 29) * (camZ + 29)) < 1600;
      if (this.arcadeCRT && nearDojo && nowMs - this._lastArcadeUpdate > 50) {
        this._lastArcadeUpdate = nowMs;
        const { ctx, texture } = this.arcadeCRT;
        ctx.fillStyle = 'rgba(6, 8, 16, 0.22)';
        ctx.fillRect(0, 0, 256, 256);

        const sweepAngle = time * 2.8;
        const rx = 128 + Math.cos(sweepAngle) * 70;
        const ry = 110 + Math.sin(sweepAngle) * 70;
        ctx.strokeStyle = 'rgba(0, 240, 255, 0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(128, 110);
        ctx.lineTo(rx, ry);
        ctx.stroke();

        const pulseVal = (Math.sin(time * 6) + 1) * 0.5;
        ctx.fillStyle = `rgba(255, 0, 127, ${0.4 + pulseVal * 0.6})`;
        ctx.beginPath();
        ctx.arc(165, 82, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(0, 240, 255, ${0.5 + (1 - pulseVal) * 0.5})`;
        ctx.beginPath();
        ctx.arc(82, 138, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(0, 240, 255, 0.85)';
        ctx.font = 'bold 11px monospace';
        ctx.fillText('RADAR // SECTOR 07', 14, 218);
        ctx.font = '10px monospace';
        ctx.fillStyle = '#94a3b8';
        ctx.fillText('FPS: 60 | PING: 16ms', 14, 238);

        if (Math.sin(time * 5) > 0) {
          ctx.fillStyle = '#ff007f';
          ctx.font = 'bold 10px monospace';
          ctx.fillText('● LIVE', 195, 238);
        }
        texture.needsUpdate = true;
      }

      if (this.valorantSpike) {
        this.valorantSpike.rotation.y = time * 1.5;
        this.valorantSpike.position.y = 1.52 + Math.sin(time * 2.2) * 0.05;
      }
      if (this.spikeCrystals && this.spikeCrystals.length > 0) {
        for (let s = 0; s < this.spikeCrystals.length; s++) {
          const sc = this.spikeCrystals[s];
          const ang = time * sc.speed + sc.phase;
          sc.mesh.position.x = Math.cos(ang) * sc.radius;
          sc.mesh.position.z = Math.sin(ang) * sc.radius;
          sc.mesh.position.y = Math.sin(ang * 2.2) * 0.08;
          sc.mesh.rotation.y = ang * 2;
          sc.mesh.rotation.x = Math.sin(ang) * 0.5;
        }
      }

      if (this.eldenGraceParticles) {
        const pos = this.eldenGraceParticles.geometry.attributes.position.array;
        const { speeds, phases, radii, centerX, centerZ } = this.eldenGraceParticles.userData;
        const count = speeds.length;
        for (let i = 0; i < count; i++) {
          let y = pos[i * 3 + 1];
          y += speeds[i];
          if (y > 2.65) {
            y = 0.35 + Math.random() * 0.12;
          }
          pos[i * 3 + 1] = y;

          const progress = (y - 0.35) / 2.3;
          const curRadius = radii[i] * (0.35 + Math.sin(progress * Math.PI) * 0.65);
          const angle = time * 1.8 + phases[i] + y * 2.2;
          pos[i * 3] = centerX + Math.cos(angle) * curRadius;
          pos[i * 3 + 2] = centerZ + Math.sin(angle) * curRadius;
        }
        this.eldenGraceParticles.geometry.attributes.position.needsUpdate = true;
      }

      if (this.cyberpunkHolo) {
        this.cyberpunkHolo.rotation.y = Math.sin(time * 1.4) * 0.45;
        this.cyberpunkHolo.position.y = 1.68 + Math.sin(time * 2.8) * 0.05;
        if (Math.random() < 0.025) {
          this.cyberpunkHolo.position.x = (Math.random() - 0.5) * 0.05;
        } else {
          this.cyberpunkHolo.position.x = 0;
        }
      }

      // 31. Architectural Minimap Radar Refresh (throttled ~20 FPS)
      if (this.minimapActive && nowMs - (this._lastMinimapUpdate || 0) > 50) {
        this._lastMinimapUpdate = nowMs;
        this.drawMinimap();
      }
    }

    if (this.skyDome) {
      this.skyDome.rotation.y += delta * 0.003;
    }

    if (this.skyClouds && this.skyClouds.length > 0) {
      for (let i = 0; i < this.skyClouds.length; i++) {
        const c = this.skyClouds[i];
        c.group.position.x += c.speed * delta;
        c.group.position.y = c.baseY + Math.sin(time * 0.4 + c.phase) * 0.35;
        if (c.group.position.x > 250) {
          c.group.position.x = -250;
        }
      }
    }

    this.renderer.render(this.scene, this.camera);
  }
}

// Global Export & Auto-Initialization
window.SpatialWorld3D = SpatialWorld3D;

function init3DWorld() {
  if (!window.spatialWorld && typeof THREE !== 'undefined') {
    window.spatialWorld = new SpatialWorld3D();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init3DWorld);
} else {
  init3DWorld();
}
