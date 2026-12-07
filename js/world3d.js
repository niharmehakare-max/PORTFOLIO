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
        if (icon) icon.textContent = '🔊';
        if (label) label.textContent = 'SOUND';
        sBtn.classList.remove('muted');
        this.playTempleGong(130);
      } else {
        if (icon) icon.textContent = '🔇';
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
      hero: { pos: new THREE.Vector3(0, 1.85, 18), look: new THREE.Vector3(0, 1.65, 0), zone: 'ENTRANCE // 門・玄関' },
      about: { pos: new THREE.Vector3(-22, 1.85, -12), look: new THREE.Vector3(-28, 1.65, -16), zone: 'ATELIER DESK // 略・書斎' },
      projects: { pos: new THREE.Vector3(22, 1.85, -12), look: new THREE.Vector3(28, 1.65, -16), zone: 'CLOTHESLINE GALLERY // 廊・画廊' },
      gaming: { pos: new THREE.Vector3(44, 1.85, -22.5), look: new THREE.Vector3(44, 1.55, -29), zone: 'GAMING DOJO // 遊・電脳道場' },
      studio: { pos: new THREE.Vector3(30, 1.85, -42), look: new THREE.Vector3(36, 1.65, -48), zone: 'RETRO TERMINAL LAB // 工・工房' },
      spotify: { pos: new THREE.Vector3(-42, 1.85, -22.5), look: new THREE.Vector3(-42, 1.55, -29), zone: 'SPOTIFY SOUND PAVILION // 音・音響閣' },
      experience: { pos: new THREE.Vector3(-28, 1.85, -42), look: new THREE.Vector3(-34, 1.65, -48), zone: 'CHRONICLE GARDEN // 歴・庭園' },
      contact: { pos: new THREE.Vector3(-0.45, 1.82, -76.8), look: new THREE.Vector3(0.85, 1.55, -84.2), zone: 'OCEAN DOCK & BOAT // 港・船着場' }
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

    // Keyboard Ground Movement Controls (WASD, Arrows & Space Jump)
    this.keys = {
      KeyW: false, KeyS: false, KeyA: false, KeyD: false,
      ShiftLeft: false, ShiftRight: false,
      ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false,
      Space: false
    };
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
    this.buildSenbonToriiCorridor();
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
    this.buildEldenGraceParticles();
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
      ctx.fillText('✓ BUILD PASSING // Latency: 0.4ms // 0 Errors // VRAM: 14.2 GB', 125, 302);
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

  getCartoonWashiGroundTexture(repeatX = 32, repeatY = 32) {
    const key = `washi_ground_${repeatX}_${repeatY}`;
    if (this.procTextures[key]) return this.procTextures[key];

    let baseTex = this.procTextures['washi_ground_base'];
    if (!baseTex) {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 512;
      const ctx = c.getContext('2d');

      ctx.fillStyle = '#efe5d3';
      ctx.fillRect(0, 0, 512, 512);

      // Subtle hand-inked courtyard gravel arcs & washi fiber blotches
      for (let i = 0; i < 40; i++) {
        const cx = Math.random() * 512;
        const cy = Math.random() * 512;
        const rad = 18 + Math.random() * 44;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(216, 200, 174, 0.35)' : 'rgba(252, 248, 240, 0.32)';
        ctx.beginPath();
        ctx.ellipse(cx, cy, rad, rad * 0.65, Math.random() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }

      // Expressive comic pebbles & ink stipple dots
      for (let i = 0; i < 160; i++) {
        const px = Math.random() * 512;
        const py = Math.random() * 512;
        const rx = 2.5 + Math.random() * 5.5;
        const ry = 1.8 + Math.random() * 3.5;
        ctx.fillStyle = i % 3 === 0 ? '#d8c9b0' : '#c6b69a';
        ctx.beginPath();
        ctx.ellipse(px, py, rx, ry, Math.random() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(42, 34, 26, 0.34)';
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      // Hand-drawn grass/moss tufts
      for (let i = 0; i < 24; i++) {
        const gx = Math.random() * 512;
        const gy = Math.random() * 512;
        ctx.strokeStyle = 'rgba(72, 108, 44, 0.45)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx - 4, gy - 8);
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx + 1, gy - 10);
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx + 6, gy - 7);
        ctx.stroke();
      }

      // Loose comic raked sand contour strokes
      ctx.strokeStyle = 'rgba(70, 56, 42, 0.12)';
      ctx.lineWidth = 1.5;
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

  /* ============================================
     RENDERER & SCENE SETUP
     ============================================ */
  setupRenderer() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    this.camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 950);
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
    // Warm Echizen Washi Paper Fog with majestic landscape draw distance
    this.scene.fog = new THREE.FogExp2(0xf6ede0, 0.0075);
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

    // 14. Ocean Harbor Pier & Smooth Threshold Ramp (0, -78..-92)
    if (Math.abs(x) <= 2.05 && z <= -76.2 && z >= -92.1) {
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

      // C. Deep Ocean Shoreline & Pier Edge / Guardrail Bounds
      if (pos.z < -77.25) {
        if (Math.abs(pos.x) <= 1.75) {
          if (pos.z < -91.5) pos.z = -91.5;
          if (pos.z < -78.2) {
            if (pos.x < -1.25) pos.x = -1.25;
            if (pos.x > 1.38) pos.x = 1.38;
          }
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

    // 1. Sculpted Elevated Terrain Mesh with Hand-Inked Washi Courtyard Texture
    const groundGeo = new THREE.PlaneGeometry(260, 260, 104, 104);
    groundGeo.rotateX(-Math.PI / 2);
    const gPos = groundGeo.attributes.position;
    for (let i = 0; i < gPos.count; i++) {
      const wx = gPos.getX(i);
      const wz = gPos.getZ(i) - 30;
      gPos.setY(i, this.getTerrainElevation(wx, wz));
    }
    groundGeo.computeVertexNormals();

    const groundMat = this.createToonMat({
      color: 0xfaf5ec,
      map: this.getCartoonWashiGroundTexture(32, 32)
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.position.set(0, -0.01, -30);
    ground.receiveShadow = true;
    this.scene.add(ground);

    // 2. Sumi-e Courtyard Concentric Rings
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x2b221a,
      transparent: true,
      opacity: 0.16,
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
      new THREE.Vector3(-6.2, 0.05, -7.5),
      new THREE.Vector3(-4.8, 0.04, -11.0),
      new THREE.Vector3(-3.2, 0.03, -15.5),
      new THREE.Vector3(-2.0, 0.03, -20.0),
      new THREE.Vector3(-3.5, 0.03, -25.0),
      new THREE.Vector3(-5.5, 0.04, -29.5)
    ];
    const streamCurve = new THREE.CatmullRomCurve3(streamPoints);

    // Riverbed trench lining
    const bedGeo = new THREE.TubeGeometry(streamCurve, 40, 0.75, 8, false);
    const bedMesh = new THREE.Mesh(bedGeo, riverbedMat);
    bedMesh.scale.set(1.4, 0.25, 1.0);
    bedMesh.position.y = -0.05;
    bedMesh.receiveShadow = true;
    streamGroup.add(bedMesh);

    // Reflective Water Stream Surface
    const waterGeo = new THREE.TubeGeometry(streamCurve, 40, 0.55, 8, false);
    const waterStreamMesh = new THREE.Mesh(waterGeo, waterMat);
    waterStreamMesh.scale.set(1.3, 0.15, 1.0);
    waterStreamMesh.position.y = 0.02;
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

    kettleGroup.userData = { isTeaKettle: true, label: 'Brew Matcha Tea // 囲炉裏' };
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
    const promenadeZ = [16, 8, 0, -8, -16, -24, -32, -42, -58, -68, -76];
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
     ZONE 0: 3D ENTRANCE TORII, SHIMENAWA & FURIN
     ============================================ */
  buildEntranceDoors() {
    const entranceGroup = new THREE.Group();
    entranceGroup.position.set(0, 0, 0);

    const darkWoodMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('dark') });
    const vermilionMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('vermilion') });
    const stoneMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('mossy') });
    const monolithStoneMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('monolith') });
    const roofSlateMat = this.createToonMat({ color: 0xffffff, map: this.getJapaneseRoofTileTexture().map });
    const shimenawaStrawMat = this.createToonMat({ color: 0xc4a36e });
    const brassMat = this.createToonMat({ color: 0xd4af37 });

    // Granite Entry Threshold Step (Kutsunugi-ishi)
    const thresholdSlab = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.09, 1.35), stoneMat);
    thresholdSlab.position.set(0, 0.045, 0.1);
    thresholdSlab.receiveShadow = true;
    this.addCartoonOutline(thresholdSlab, 0.02);
    entranceGroup.add(thresholdSlab);

    // Torii Gate Columns + Dark Kamebara Base Cuffs
    const postGeo = new THREE.CylinderGeometry(0.24, 0.29, 5.4, 16);
    const cuffGeo = new THREE.CylinderGeometry(0.31, 0.34, 0.56, 12);
    [-2.4, 2.4].forEach((px) => {
      const post = new THREE.Mesh(postGeo, vermilionMat);
      post.position.set(px, 2.7, 0);
      post.castShadow = true;
      this.addCartoonOutline(post, 0.032);
      entranceGroup.add(post);

      const cuff = new THREE.Mesh(cuffGeo, monolithStoneMat);
      cuff.position.set(px, 0.78, 0);
      this.addCartoonOutline(cuff, 0.024);
      entranceGroup.add(cuff);
    });

    // Torii Top Lintel Beams (Kasagi & Shimaki) + Flared Wingtips
    const lintelGeo = new THREE.BoxGeometry(6.4, 0.42, 0.48);
    const lintel = new THREE.Mesh(lintelGeo, vermilionMat);
    lintel.position.set(0, 5.3, 0);
    lintel.castShadow = true;
    this.addCartoonOutline(lintel, 0.035);
    entranceGroup.add(lintel);

    // Japanese Curved Kawara Roof Ridge + Upturned Wingtips & Onigawara End Caps
    const roofRidgeGeo = new THREE.BoxGeometry(6.8, 0.22, 0.72);
    const roofRidge = new THREE.Mesh(roofRidgeGeo, roofSlateMat);
    roofRidge.position.set(0, 5.56, 0);
    this.addCartoonOutline(roofRidge, 0.035);
    entranceGroup.add(roofRidge);

    [-1, 1].forEach((side) => {
      const wingLintel = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.36, 0.5), vermilionMat);
      wingLintel.position.set(side * 3.5, 5.42, 0);
      wingLintel.rotation.z = side * 0.28;
      this.addCartoonOutline(wingLintel, 0.028);
      entranceGroup.add(wingLintel);

      const wingCap = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.2, 0.74), roofSlateMat);
      wingCap.position.set(side * 3.55, 5.66, 0);
      wingCap.rotation.z = side * 0.28;
      this.addCartoonOutline(wingCap, 0.028);
      entranceGroup.add(wingCap);

      const jointRing = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.16, 12), brassMat);
      jointRing.position.set(side * 2.4, 4.82, 0);
      entranceGroup.add(jointRing);
    });

    const subLintelGeo = new THREE.BoxGeometry(5.6, 0.26, 0.36);
    const subLintel = new THREE.Mesh(subLintelGeo, darkWoodMat);
    subLintel.position.set(0, 4.8, 0);
    this.addCartoonOutline(subLintel, 0.028);
    entranceGroup.add(subLintel);

    // Sculpted Bronze Temple Bell (Suzu) centered under Gaku
    const suzuBell = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), brassMat);
    suzuBell.position.set(0, 4.55, 0.24);
    this.addCartoonOutline(suzuBell, 0.02);
    entranceGroup.add(suzuBell);

    // GAKU CALLIGRAPHY TABLET (額)
    const gakuCanvas = document.createElement('canvas');
    gakuCanvas.width = 256;
    gakuCanvas.height = 128;
    const gctx = gakuCanvas.getContext('2d');
    gctx.fillStyle = '#1c1815';
    gctx.fillRect(0, 0, 256, 128);
    gctx.strokeStyle = '#d4af37';
    gctx.lineWidth = 6;
    gctx.strokeRect(6, 6, 244, 116);
    gctx.fillStyle = '#f8f2e4';
    gctx.font = 'bold 42px serif';
    gctx.textAlign = 'center';
    gctx.fillText('知行合一', 128, 78);

    const gakuMesh = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.65, 0.1), this.createToonMat({
      map: new THREE.CanvasTexture(gakuCanvas)
    }));
    gakuMesh.position.set(0, 5.08, 0.26);
    this.addCartoonOutline(gakuMesh, 0.022);
    entranceGroup.add(gakuMesh);

    // SHIMENAWA (注連縄) SACRED TWISTED RICE ROPE
    const shimenawaCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-2.4, 4.6, 0.15),
      new THREE.Vector3(0, 4.25, 0.2),
      new THREE.Vector3(2.4, 4.6, 0.15)
    );
    const shimenawaGeo = new THREE.TubeGeometry(shimenawaCurve, 30, 0.065, 8, false);
    const shimenawaMesh = new THREE.Mesh(shimenawaGeo, shimenawaStrawMat);
    entranceGroup.add(shimenawaMesh);

    // 4 SHIDE (紙垂) ZIGZAG PAPER STREAMERS
    [-1.5, -0.5, 0.5, 1.5].forEach((ox, sIdx) => {
      const u = (ox + 2.4) / 4.8;
      const pt = shimenawaCurve.getPoint(u);

      const shideGroup = new THREE.Group();
      shideGroup.position.copy(pt);

      const sCanvas = document.createElement('canvas');
      sCanvas.width = 64;
      sCanvas.height = 192;
      const sctx = sCanvas.getContext('2d');
      sctx.fillStyle = '#fdfbf7';
      sctx.fillRect(0, 0, 64, 192);
      sctx.fillStyle = '#e8d8c3';
      sctx.fillRect(0, 40, 32, 20);
      sctx.fillRect(32, 100, 32, 20);

      const shideMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.6), new THREE.MeshStandardMaterial({
        map: new THREE.CanvasTexture(sCanvas),
        roughness: 0.95,
        side: THREE.DoubleSide
      }));
      shideMesh.position.y = -0.3;
      shideGroup.add(shideMesh);
      entranceGroup.add(shideGroup);

      this.shideStreamers.push({ group: shideGroup, phase: sIdx * 0.9 });
    });

    // Bronze Wind Chime (Fūrin 風鈴)
    const furinGroup = new THREE.Group();
    furinGroup.position.set(0, 4.65, 0.15);

    const bellMesh = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.2, 12), new THREE.MeshStandardMaterial({ color: 0xa87d3b, metalness: 0.8, roughness: 0.3 }));
    furinGroup.add(bellMesh);

    // Tanzaku Fluttering Washi Paper Strip
    const tanzakuCanvas = document.createElement('canvas');
    tanzakuCanvas.width = 64;
    tanzakuCanvas.height = 256;
    const tctx = tanzakuCanvas.getContext('2d');
    tctx.fillStyle = '#fbf6ea';
    tctx.fillRect(0, 0, 64, 256);
    tctx.font = 'bold 36px serif';
    tctx.fillStyle = '#8c2a22';
    tctx.fillText('風', 16, 70);
    tctx.fillText('鈴', 16, 150);

    const tanzakuMat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(tanzakuCanvas), side: THREE.DoubleSide });
    const tanzaku = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.65), tanzakuMat);
    tanzaku.position.set(0, -0.45, 0);
    furinGroup.add(tanzaku);
    this.windChimes.push({ group: furinGroup, tanzaku });
    entranceGroup.add(furinGroup);

    // Stone Pedestals at Column Bases
    const stoneGeo = new THREE.BoxGeometry(0.84, 0.52, 0.84);
    const leftStone = new THREE.Mesh(stoneGeo, stoneMat);
    leftStone.position.set(-2.4, 0.26, 0);
    this.addCartoonOutline(leftStone, 0.028);
    entranceGroup.add(leftStone);

    const rightStone = new THREE.Mesh(stoneGeo, stoneMat);
    rightStone.position.set(2.4, 0.26, 0);
    this.addCartoonOutline(rightStone, 0.028);
    entranceGroup.add(rightStone);

    // KASUGA STONE LANTERNS (春日灯籠) with Latticed Firebox & Halo
    const buildKasugaLantern = (x, z) => {
      const g = new THREE.Group();
      g.position.set(x, 0, z);

      const base1 = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.2, 0.88), stoneMat);
      base1.position.y = 0.1;
      this.addCartoonOutline(base1, 0.022);
      g.add(base1);
      const base2 = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.42, 0.24, 6), stoneMat);
      base2.position.y = 0.32;
      g.add(base2);

      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.21, 1.32, 8), stoneMat);
      pillar.position.y = 1.06;
      this.addCartoonOutline(pillar, 0.025);
      g.add(pillar);

      const chudai = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.26, 0.22, 6), stoneMat);
      chudai.position.y = 1.82;
      this.addCartoonOutline(chudai, 0.022);
      g.add(chudai);

      // Warm washi core + carved wooden lattice corner bars & window mullions
      const fireboxCore = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.52, 0.48), new THREE.MeshBasicMaterial({ color: 0xffc668 }));
      fireboxCore.position.y = 2.18;
      g.add(fireboxCore);

      [[-0.24, -0.24], [0.24, -0.24], [-0.24, 0.24], [0.24, 0.24]].forEach(([cx, cz]) => {
        const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.56, 0.07), darkWoodMat);
        mullion.position.set(cx, 2.18, cz);
        g.add(mullion);
      });
      const latticeRing = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.05, 0.54), darkWoodMat);
      latticeRing.position.y = 2.18;
      g.add(latticeRing);

      const halo = this.createGlowHalo(0xffaa33, 1.45, 0.48);
      halo.position.set(0, 2.18, 0);
      g.add(halo);

      const candleLight = new THREE.PointLight(0xff9933, 1.4, 7, 1.5);
      candleLight.position.set(0, 2.18, 0);
      g.add(candleLight);
      this.candleLights.push(candleLight);

      const roof = new THREE.Mesh(new THREE.ConeGeometry(0.92, 0.46, 6), stoneMat);
      roof.position.y = 2.68;
      this.addCartoonOutline(roof, 0.028);
      g.add(roof);

      const hojuCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.08, 8), stoneMat);
      hojuCollar.position.y = 2.92;
      g.add(hojuCollar);

      const hoju = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), brassMat);
      hoju.position.y = 3.04;
      this.addCartoonOutline(hoju, 0.02);
      g.add(hoju);

      return g;
    };
    entranceGroup.add(buildKasugaLantern(-3.6, 1.5));
    entranceGroup.add(buildKasugaLantern(3.6, 1.5));
    this.addCircleCollider(-2.4, 0, 0.44, 0, 5.5);
    this.addCircleCollider(2.4, 0, 0.44, 0, 5.5);
    this.addCircleCollider(-3.6, 1.5, 0.52, 0, 3.2);
    this.addCircleCollider(3.6, 1.5, 0.52, 0, 3.2);

    // 3D Sliding Shoji Doors with Kumiko Lattice Grid
    const doorWidth = 2.15;
    const doorHeight = 4.3;

    const createShojiDoor = (isLeft) => {
      const doorGroup = new THREE.Group();
      const outerFrame = new THREE.Mesh(new THREE.BoxGeometry(doorWidth, doorHeight, 0.09), darkWoodMat);
      outerFrame.castShadow = true;
      this.addCartoonOutline(outerFrame, 0.024);
      doorGroup.add(outerFrame);

      // Translucent Washi Paper Core with Red Hanko Markings
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 1024;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#faf4ea';
      ctx.fillRect(0, 0, 512, 1024);
      ctx.fillStyle = 'rgba(180, 160, 130, 0.25)';
      for (let i = 0; i < 400; i++) {
        ctx.fillRect(Math.random() * 512, Math.random() * 1024, 2, 4);
      }
      ctx.font = 'bold 160px serif';
      ctx.fillStyle = '#1c1916';
      ctx.textAlign = 'center';
      ctx.fillText(isLeft ? '知' : '門', 256, 480);

      ctx.strokeStyle = '#961a14';
      ctx.lineWidth = 10;
      ctx.strokeRect(176, 540, 160, 160);
      ctx.font = 'bold 70px serif';
      ctx.fillStyle = '#961a14';
      ctx.fillText(isLeft ? '印' : '開', 256, 650);

      const paperTex = new THREE.CanvasTexture(canvas);
      const paperMesh = new THREE.Mesh(new THREE.PlaneGeometry(doorWidth - 0.12, doorHeight - 0.12), new THREE.MeshStandardMaterial({
        map: paperTex,
        roughness: 0.9,
        transparent: true,
        opacity: 0.92,
        side: THREE.DoubleSide
      }));
      paperMesh.position.z = 0.01;
      doorGroup.add(paperMesh);

      // Fine Kumiko Geometric Lattice Grid
      for (let y = -doorHeight / 2 + 0.35; y < doorHeight / 2; y += 0.38) {
        const hBar = new THREE.Mesh(new THREE.BoxGeometry(doorWidth - 0.14, 0.03, 0.04), darkWoodMat);
        hBar.position.set(0, y, 0.03);
        doorGroup.add(hBar);
      }
      for (let x = -doorWidth / 2 + 0.3; x < doorWidth / 2; x += 0.35) {
        const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.03, doorHeight - 0.14, 0.04), darkWoodMat);
        vBar.position.set(x, 0, 0.03);
        doorGroup.add(vBar);
      }

      // Wooden Handle
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.65, 0.06), vermilionMat);
      handle.position.set(isLeft ? doorWidth / 2 - 0.28 : -doorWidth / 2 + 0.28, 0, 0.05);
      doorGroup.add(handle);

      return doorGroup;
    };

    this.leftDoor = createShojiDoor(true);
    this.leftDoor.position.set(-1.08, 2.2, 0);
    this.leftDoor.userData = { isDoor: true, label: 'Slide Open Shoji Doors' };
    entranceGroup.add(this.leftDoor);

    this.rightDoor = createShojiDoor(false);
    this.rightDoor.position.set(1.08, 2.2, -0.05);
    this.rightDoor.userData = { isDoor: true, label: 'Slide Open Shoji Doors' };
    entranceGroup.add(this.rightDoor);

    this.clickableObjects.push(this.leftDoor, this.rightDoor);
    this.scene.add(entranceGroup);
  }

  /* ============================================
     SENBON TORII CORRIDOR (千本鳥居 - Kyoto Shrine Passage)
     ============================================ */
  buildSenbonToriiCorridor() {
    const toriiGroup = new THREE.Group();
    const vermilionMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('vermilion') });
    const darkWoodMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('dark') });
    const stoneBaseMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('mossy') });
    const roofSlateMat = this.createToonMat({ color: 0xffffff, map: this.getJapaneseRoofTileTexture().map });

    const kanjiPlaques = ['知', '創', '道', '深', '技', '心', '真', '幽'];
    const zPositions = [15.5, 13.5, 11.5, 9.5, 7.5, 5.5, 3.8, 2.2];
    const gateCount = zPositions.length;

    const plinthGeo = new THREE.BoxGeometry(0.56, 0.28, 0.56);
    const colGeo = new THREE.CylinderGeometry(0.18, 0.23, 4.2, 12);
    const cuffGeo = new THREE.CylinderGeometry(0.24, 0.26, 0.42, 12);
    const nukiGeo = new THREE.BoxGeometry(4.9, 0.17, 0.24);
    const kasagiGeo = new THREE.BoxGeometry(5.5, 0.32, 0.38);
    const roofCapGeo = new THREE.BoxGeometry(5.7, 0.14, 0.48);
    const wingGeo = new THREE.BoxGeometry(0.75, 0.16, 0.48);
    const tabletGeo = new THREE.BoxGeometry(0.52, 0.52, 0.09);

    const plinthInst = new THREE.InstancedMesh(plinthGeo, stoneBaseMat, gateCount * 2);
    const colInst = new THREE.InstancedMesh(colGeo, vermilionMat, gateCount * 2);
    const cuffInst = new THREE.InstancedMesh(cuffGeo, darkWoodMat, gateCount * 2);
    const nukiInst = new THREE.InstancedMesh(nukiGeo, vermilionMat, gateCount);
    const kasagiInst = new THREE.InstancedMesh(kasagiGeo, vermilionMat, gateCount);
    const roofCapInst = new THREE.InstancedMesh(roofCapGeo, roofSlateMat, gateCount);
    const wingInst = new THREE.InstancedMesh(wingGeo, roofSlateMat, gateCount * 2);

    // Side Stone Curbing & Tamagaki Low Shrine Posts framing corridor
    const railPostGeo = new THREE.BoxGeometry(0.14, 0.9, 0.14);
    const railPostInst = new THREE.InstancedMesh(railPostGeo, vermilionMat, gateCount * 2);
    const curbRailGeo = new THREE.BoxGeometry(0.22, 0.16, 15.2);
    const curbRailInst = new THREE.InstancedMesh(curbRailGeo, stoneBaseMat, 2);

    plinthInst.receiveShadow = true;
    colInst.castShadow = true;
    nukiInst.castShadow = true;
    kasagiInst.castShadow = true;
    [plinthInst, colInst, cuffInst, nukiInst, kasagiInst, roofCapInst, wingInst, railPostInst, curbRailInst].forEach(inst => {
      inst.frustumCulled = false;
      toriiGroup.add(inst);
    });
    this.addInstancedOutline(colInst, toriiGroup, 0.028);
    this.addInstancedOutline(cuffInst, toriiGroup, 0.024);
    this.addInstancedOutline(nukiInst, toriiGroup, 0.028);
    this.addInstancedOutline(kasagiInst, toriiGroup, 0.032);
    this.addInstancedOutline(wingInst, toriiGroup, 0.024);
    this.addInstancedOutline(railPostInst, toriiGroup, 0.02);

    const dummy = new THREE.Object3D();
    [-2.55, 2.55].forEach((cx, ci) => {
      dummy.position.set(cx, 0.08, 8.8);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      curbRailInst.setMatrixAt(ci, dummy.matrix);
    });

    zPositions.forEach((zPos, idx) => {
      [-2.1, 2.1].forEach((px, side) => {
        const i = idx * 2 + side;
        dummy.rotation.set(0, 0, 0);
        dummy.position.set(px, 0.14, zPos);
        dummy.updateMatrix();
        plinthInst.setMatrixAt(i, dummy.matrix);

        dummy.position.set(px, 2.2, zPos);
        dummy.updateMatrix();
        colInst.setMatrixAt(i, dummy.matrix);

        dummy.position.set(px, 0.42, zPos);
        dummy.updateMatrix();
        cuffInst.setMatrixAt(i, dummy.matrix);

        // Low outer Tamagaki shrine rail posts
        const outerX = side === 0 ? -2.95 : 2.95;
        dummy.position.set(outerX, 0.45, zPos);
        dummy.updateMatrix();
        railPostInst.setMatrixAt(i, dummy.matrix);

        // Upturned kasagi eave wingtips
        const sign = side === 0 ? -1 : 1;
        dummy.position.set(sign * 3.05, 4.46, zPos);
        dummy.rotation.set(0, 0, sign * 0.28);
        dummy.updateMatrix();
        wingInst.setMatrixAt(i, dummy.matrix);
      });

      dummy.rotation.set(0, 0, 0);
      dummy.position.set(0, 3.4, zPos);
      dummy.updateMatrix();
      nukiInst.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(0, 4.2, zPos);
      dummy.updateMatrix();
      kasagiInst.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(0, 4.42, zPos);
      dummy.updateMatrix();
      roofCapInst.setMatrixAt(idx, dummy.matrix);

      // Central tablet (Gaku) with bold comic gold frame
      const canvas = document.createElement('canvas');
      canvas.width = 128;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#1c1815';
      ctx.fillRect(0, 0, 128, 128);
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 6;
      ctx.strokeRect(4, 4, 120, 120);
      ctx.fillStyle = '#f8f3e6';
      ctx.font = 'bold 74px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(kanjiPlaques[idx % kanjiPlaques.length], 64, 66);

      const tabletMat = this.createToonMat({
        map: new THREE.CanvasTexture(canvas)
      });
      const tablet = new THREE.Mesh(tabletGeo, tabletMat);
      tablet.position.set(0, 3.8, zPos + 0.14);
      this.addCartoonOutline(tablet, 0.018);
      toriiGroup.add(tablet);
    });

    // Horizontal Tamagaki shrine beams along the outer rail posts (left & right)
    [-2.95, 2.95].forEach((rx) => {
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 14.2), darkWoodMat);
      topBar.position.set(rx, 0.72, 8.85);
      this.addCartoonOutline(topBar, 0.018);
      toriiGroup.add(topBar);
    });

    // 4 Carved Stone Avenue Lantern Bollards framing the entrance corridor (zero extra PointLights)
    [
      [-3.35, 14.5], [3.35, 14.5],
      [-3.35, 6.5], [3.35, 6.5]
    ].forEach(([lx, lz]) => {
      const bGroup = new THREE.Group();
      bGroup.position.set(lx, 0, lz);
      const bBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.9, 6), stoneBaseMat);
      bBase.position.y = 0.45;
      this.addCartoonOutline(bBase, 0.022);
      bGroup.add(bBase);

      const bBox = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 0.32), new THREE.MeshBasicMaterial({ color: 0xffd275 }));
      bBox.position.y = 1.07;
      this.addCartoonOutline(bBox, 0.018);
      bGroup.add(bBox);

      const bCap = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.22, 6), roofSlateMat);
      bCap.position.y = 1.35;
      this.addCartoonOutline(bCap, 0.02);
      bGroup.add(bCap);

      const bHalo = this.createGlowHalo(0xffa834, 1.0, 0.42);
      bHalo.position.set(0, 1.07, 0);
      bGroup.add(bHalo);
      toriiGroup.add(bGroup);
    });

    [plinthInst, colInst, cuffInst, nukiInst, kasagiInst, roofCapInst, wingInst, railPostInst, curbRailInst].forEach(inst => {
      inst.instanceMatrix.needsUpdate = true;
    });

    zPositions.forEach(zp => {
      this.addCircleCollider(-2.1, zp, 0.34, 0, 4.5);
      this.addCircleCollider(2.1, zp, 0.34, 0, 4.5);
    });
    this.addBoxCollider(-2.95, 8.85, 0.18, 7.2, 0, 1.1);
    this.addBoxCollider(2.95, 8.85, 0.18, 7.2, 0, 1.1);
    [[-3.35, 14.5], [3.35, 14.5], [-3.35, 6.5], [3.35, 6.5]].forEach(([bx, bz]) => {
      this.addCircleCollider(bx, bz, 0.38, 0, 1.8);
    });

    this.scene.add(toriiGroup);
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
    scrollMesh.userData = { targetChapter: 'about', subSection: 'journal-sec-1', label: 'Who I Am // 概要 (Profile & Philosophy)' };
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
      label: 'Skills Arsenal // 技能 (Languages, AI & Systems)'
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
      label: 'Academic Credentials // 学歴 (VIT Pune 9.13 CGPA)'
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
    mctx.fillText('SIH Finalist · Industry AI Team Lead', 128, 72);
    mctx.fillText('Engineering Manifesto & Mentorship', 128, 102);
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
      label: 'Leadership & Manifesto // 理念 (AI Lead & SIH Finalist)'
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
    bonsaiGroup.userData = { targetChapter: 'about', subSection: 'journal-sec-1', label: 'Inspect Bonsai & Philosophy // 禅' };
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
      { id: 'architech', num: 'PRJ_01', title: 'ARCHITECH', desc: 'AST Knowledge Graph', kanji: '構' },
      { id: 'eventix', num: 'PRJ_02', title: 'EVENTIX', desc: 'Solana NFT Protocol', kanji: '券' },
      { id: 'agrisaksham', num: 'PRJ_03', title: 'AGRISAKSHAM', desc: 'Crop Pathology Vision', kanji: '農' },
      { id: 'agentswarm', num: 'PRJ_04', title: 'AGENT SWARM', desc: 'Autonomous Reasoning', kanji: '群' }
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
      } else if (prj.id === 'agrisaksham') {
        ctx.strokeStyle = '#2d6a4f';
        ctx.lineWidth = 4;
        ctx.strokeRect(90, 230, 204, 120);
        ctx.beginPath();
        ctx.arc(192, 290, 36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.font = 'bold 14px monospace';
        ctx.fillStyle = '#2d6a4f';
        ctx.fillText('CONFIDENCE: 98.4%', 110, 252);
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
     ZONE: SPOTIFY HIGH-FIDELITY SOUND PAVILION (音響閣・音楽神社)
     Aesthetic: Audiophile Hi-Fi, Vacuum Tube Glow, Vinyl Grooves, Sukiya Timber
     ============================================ */
  buildSpotifySoundPavilion() {
    const spotifyGroup = new THREE.Group();
    spotifyGroup.position.set(-42, 0, -29);

    const hinokiPBR = this.getHinokiWoodTexture();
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
    const brassMat = this.createToonMat({ color: 0xe6bb5e, map: brushedBrassTex });
    const goldMat = this.createToonMat({ color: 0xd4af37 });
    const blackLacquerMat = this.createToonMat({ color: 0x16161b });
    const walnutMat = this.createToonMat({ color: 0xffffff, map: walnutPBR.map });
    const speakerGrillMat = this.createToonMat({ color: 0xffffff, map: speakerGrillTex });
    const speakerConeMat = this.createToonMat({ color: 0x1e2028, map: brushedSteelTex });
    const spotifyGreenMat = new THREE.MeshStandardMaterial({
      color: 0x1db954,
      emissive: 0x1db954,
      emissiveIntensity: 1.25,
      roughness: 0.22
    });

    // 1. Sukiya Architectural Timber Platform, Stone Step & Batched Acoustic Deck Planks
    const stageStoneBase = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.14, 6.2), stoneMat);
    stageStoneBase.position.y = 0.07;
    stageStoneBase.receiveShadow = true;
    this.addCartoonOutline(stageStoneBase, 0.025);
    spotifyGroup.add(stageStoneBase);

    const stage = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.16, 5.6), darkCedarMat);
    stage.position.y = 0.16;
    stage.receiveShadow = true;
    this.addCartoonOutline(stage, 0.022);
    spotifyGroup.add(stage);

    const sStep = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.1, 0.7), stoneMat);
    sStep.position.set(0, 0.05, 3.25);
    this.addCartoonOutline(sStep, 0.018);
    spotifyGroup.add(sStep);

    // Emerald Audiophile Listening Rug under Credenza
    const acousticRug = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.03, 3.2), this.createToonMat({ color: 0x143d29 }));
    acousticRug.position.set(0, 0.255, 0.1);
    this.addCartoonOutline(acousticRug, 0.016);
    spotifyGroup.add(acousticRug);

    // Hinoki acoustic deck planks (1 batched InstancedMesh)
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

    // 4 Corner Cedar Pillars + Kumiko Wooden Acoustic Diffuser Back Wall
    const pillarPositions = [[-3.0, -2.5], [3.0, -2.5], [-3.0, 2.5], [3.0, 2.5]];
    pillarPositions.forEach(([px, pz]) => {
      const pBase = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 0.24, 8), stoneMat);
      pBase.position.set(px, 0.26, pz);
      this.addCartoonOutline(pBase, 0.018);
      spotifyGroup.add(pBase);

      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 4.35, 8), darkCedarMat);
      pillar.position.set(px, 2.35, pz);
      pillar.castShadow = true;
      this.addCartoonOutline(pillar, 0.025);
      spotifyGroup.add(pillar);
    });

    // Kumiko Geometric Acoustic Diffuser Back Wall (frames the Equalizer & Vinyl Crest)
    const diffuserBack = new THREE.Mesh(new THREE.BoxGeometry(5.8, 3.6, 0.12), blackLacquerMat);
    diffuserBack.position.set(0, 2.15, -2.48);
    this.addCartoonOutline(diffuserBack, 0.024);
    spotifyGroup.add(diffuserBack);

    const slatInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.12, 3.3, 0.1), hinokiMat, 13);
    for (let i = 0; i < 13; i++) {
      sDummy.position.set(-2.4 + i * 0.4, 2.15, -2.38);
      sDummy.updateMatrix();
      slatInst.setMatrixAt(i, sDummy.matrix);
    }
    slatInst.instanceMatrix.needsUpdate = true;
    spotifyGroup.add(slatInst);

    const eqBackStrip = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.08, 0.06), spotifyGreenMat);
    eqBackStrip.position.set(0, 3.82, -2.36);
    spotifyGroup.add(eqBackStrip);

    // Upper Tie Beams & Brackets
    const bBeam = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.2, 0.2), darkCedarMat);
    bBeam.position.set(0, 4.3, -2.5);
    this.addCartoonOutline(bBeam, 0.022);
    spotifyGroup.add(bBeam);
    const fBeam = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.2, 0.2), darkCedarMat);
    fBeam.position.set(0, 4.3, 2.5);
    this.addCartoonOutline(fBeam, 0.022);
    spotifyGroup.add(fBeam);
    const lBeam = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 5.2), darkCedarMat);
    lBeam.position.set(-3.0, 4.3, 0);
    this.addCartoonOutline(lBeam, 0.022);
    spotifyGroup.add(lBeam);
    const rBeam = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 5.2), darkCedarMat);
    rBeam.position.set(3.0, 4.3, 0);
    this.addCartoonOutline(rBeam, 0.022);
    spotifyGroup.add(rBeam);

    // Pavilion Crest Header Sign (`音響閣 // HI-FI SANCTUARY`)
    const spHeadCanvas = document.createElement('canvas');
    spHeadCanvas.width = 512;
    spHeadCanvas.height = 96;
    const spctx = spHeadCanvas.getContext('2d');
    spctx.fillStyle = '#101412';
    spctx.fillRect(0, 0, 512, 96);
    spctx.strokeStyle = '#1db954';
    spctx.lineWidth = 6;
    spctx.strokeRect(5, 5, 502, 86);
    spctx.fillStyle = '#faf4e6';
    spctx.font = 'bold 34px serif';
    spctx.textAlign = 'center';
    spctx.textBaseline = 'middle';
    spctx.fillText('音響閣 // HI-FI SANCTUARY', 256, 48);
    const spSign = new THREE.Mesh(
      new THREE.BoxGeometry(2.9, 0.48, 0.09),
      this.createToonMat({ map: new THREE.CanvasTexture(spHeadCanvas) })
    );
    spSign.position.set(0, 4.32, 2.58);
    this.addCartoonOutline(spSign, 0.018);
    spotifyGroup.add(spSign);

    // Flared Lower Eaves Fascia + Curved Hipped Sukiya Roof + Emerald Ridge Inlay
    const spEaves = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.14, 6.2), darkCedarMat);
    spEaves.position.set(0, 4.46, 0);
    this.addCartoonOutline(spEaves, 0.025);
    spotifyGroup.add(spEaves);

    const roof = new THREE.Mesh(new THREE.ConeGeometry(5.4, 1.7, 4), roofSlateMat);
    roof.position.set(0, 5.22, 0);
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(1.25, 0.85, 1.05);
    roof.castShadow = true;
    this.addCartoonOutline(roof, 0.036);
    spotifyGroup.add(roof);

    // Weathered Ridge Cap with Spotify Emerald Inlay & Brass Hoju
    const ridgeCap = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.18, 0.36), darkCedarMat);
    ridgeCap.position.set(0, 5.92, 0);
    this.addCartoonOutline(ridgeCap, 0.022);
    spotifyGroup.add(ridgeCap);
    const ridgeEmerald = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.06, 0.4), spotifyGreenMat);
    ridgeEmerald.position.set(0, 5.92, 0);
    spotifyGroup.add(ridgeEmerald);
    const spHoju = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), goldMat);
    spHoju.position.set(0, 6.14, 0);
    this.addCartoonOutline(spHoju, 0.02);
    spotifyGroup.add(spHoju);

    // Dual Hanging Spotify Chōchin Lanterns (`音` SOUND and `律` RHYTHM)
    const createSpotifyLantern = (lx, lz, kanji, title) => {
      const lGroup = new THREE.Group();
      lGroup.position.set(lx, 3.4, lz);

      const lCanvas = document.createElement('canvas');
      lCanvas.width = 128;
      lCanvas.height = 256;
      const lctx = lCanvas.getContext('2d');
      lctx.fillStyle = '#faf4ea';
      lctx.fillRect(0, 0, 128, 256);
      lctx.strokeStyle = '#1db954';
      lctx.lineWidth = 6;
      lctx.strokeRect(6, 6, 116, 244);
      lctx.fillStyle = '#1db954';
      lctx.font = 'bold 84px serif';
      lctx.textAlign = 'center';
      lctx.textBaseline = 'middle';
      lctx.fillText(kanji, 64, 110);
      lctx.fillStyle = '#1c1916';
      lctx.font = 'bold 20px monospace';
      lctx.fillText(title, 64, 185);

      const lMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.28, 0.75, 12),
        new THREE.MeshStandardMaterial({
          map: new THREE.CanvasTexture(lCanvas),
          roughness: 0.8,
          emissive: 0x1db954,
          emissiveIntensity: 0.45
        })
      );
      lGroup.add(lMesh);

      // Bronze caps
      [-0.4, 0.4].forEach(cy => {
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.05, 12), darkCedarMat);
        cap.position.y = cy;
        lGroup.add(cap);
      });

      // Spotify Green Point Light
      const spotLight = new THREE.PointLight(0x1db954, 1.8, 8, 1.4);
      spotLight.position.set(0, 0, 0);
      lGroup.add(spotLight);
      this.candleLights.push(spotLight);

      return lGroup;
    };
    spotifyGroup.add(createSpotifyLantern(-2.6, 2.5, '音', 'SOUND'));
    spotifyGroup.add(createSpotifyLantern(2.6, 2.5, '律', 'BEAT'));

    // 2. Heavy Walnut Audio Credenza Console Table with Cathedral Grain + Cartoon Outlines
    const credenza = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.18, 2.2), walnutMat);
    credenza.position.set(0, 1.35, 0);
    credenza.castShadow = true;
    credenza.receiveShadow = true;
    this.addCartoonOutline(credenza, 0.022);
    spotifyGroup.add(credenza);

    const cLegGeo = new THREE.BoxGeometry(0.18, 1.32, 0.18);
    [[-2.0, -0.9], [2.0, -0.9], [-2.0, 0.9], [2.0, 0.9]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(cLegGeo, walnutMat);
      leg.position.set(lx, 0.72, lz);
      this.addCartoonOutline(leg, 0.016);
      spotifyGroup.add(leg);
    });

    // Plush Emerald Listening Floor Pouf Cushion at Front-Right
    const pouf = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.48, 0.22, 14), this.createToonMat({ color: 0x155e3c }));
    pouf.position.set(2.05, 0.35, 1.85);
    this.addCartoonOutline(pouf, 0.02);
    spotifyGroup.add(pouf);

    // 3. HIGH-END AUDIOPHILE VINYL TURNTABLE (レコードプレーヤー)
    const turntableGroup = new THREE.Group();
    turntableGroup.position.set(-0.85, 1.44, 0);

    // Gloss piano-black lacquered chassis with bevel
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.12, 1.35), blackLacquerMat);
    plinth.position.y = 0.06;
    plinth.castShadow = true;
    this.addCartoonOutline(plinth, 0.018);
    turntableGroup.add(plinth);

    // 4 Brass Vibration-Damping Feet
    [[-0.72, -0.55], [0.72, -0.55], [-0.72, 0.55], [0.72, 0.55]].forEach(([fx, fz]) => {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.06, 12), brassMat);
      foot.position.set(fx, 0, fz);
      turntableGroup.add(foot);
    });

    // Heavy Spun-Brass Platter
    const platter = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.04, 32), brassMat);
    platter.position.set(-0.18, 0.14, 0);
    turntableGroup.add(platter);

    // Ultra-High Fidelity Anisotropic Vinyl Record (1024x1024 Micro-Grooves & Gold Trim)
    const vinylBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.52, 0.52, 0.015, 48),
      new THREE.MeshStandardMaterial({ color: 0x080808, roughness: 0.22, metalness: 0.4 })
    );
    const vinylTop = new THREE.Mesh(
      new THREE.CircleGeometry(0.518, 48),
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
    vinylBase.position.set(-0.18, 0.165, 0);
    turntableGroup.add(vinylBase);
    this.spinningVinyl = vinylBase;

    // Brass Center Spindle Pin
    const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.06, 12), brassMat);
    spindle.position.set(-0.18, 0.18, 0);
    turntableGroup.add(spindle);

    // Articulated S-shaped Tonearm & Headshell Cartridge
    const armBase = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.10, 0.14, 16), brassMat);
    armBase.position.set(0.52, 0.16, -0.42);
    turntableGroup.add(armBase);

    const tonearmCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.52, 0.22, -0.42),
      new THREE.Vector3(0.48, 0.22, -0.15),
      new THREE.Vector3(0.32, 0.20, 0.05),
      new THREE.Vector3(0.12, 0.18, 0.16)
    ]);
    const tonearmMesh = new THREE.Mesh(new THREE.TubeGeometry(tonearmCurve, 18, 0.012, 8, false), brassMat);
    turntableGroup.add(tonearmMesh);

    // Cartridge & Stylus resting on vinyl outer groove
    const cartridge = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 0.08), goldMat);
    cartridge.position.set(0.12, 0.175, 0.16);
    cartridge.rotation.y = 0.6;
    turntableGroup.add(cartridge);

    // Counterweight at rear of tonearm
    const counterweight = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.08, 12), blackLacquerMat);
    counterweight.rotation.x = Math.PI / 2;
    counterweight.position.set(0.56, 0.22, -0.52);
    turntableGroup.add(counterweight);

    // Power switch & 33/45 RPM speed toggle buttons
    const speedBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.02, 10), brassMat);
    speedBtn.position.set(-0.65, 0.13, 0.52);
    turntableGroup.add(speedBtn);

    turntableGroup.userData = {
      targetChapter: 'spotify',
      targetProject: 'spotify_turntable',
      isTurntable: true,
      label: 'Play Hi-Fi Vinyl // Spotify Pavilion (♫)'
    };
    spotifyGroup.add(turntableGroup);
    this.clickableObjects.push(vinylBase, plinth);

    // 4. GLOWING VACUUM TUBE AMPLIFIER (真空管アンプ)
    const ampGroup = new THREE.Group();
    ampGroup.position.set(1.15, 1.44, 0);

    const ampBody = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.26, 1.05), new THREE.MeshStandardMaterial({
      color: 0x221e1a,
      metalness: 0.8,
      roughness: 0.25
    }));
    ampBody.position.y = 0.13;
    ampBody.castShadow = true;
    ampGroup.add(ampBody);

    // Polished Brushed Faceplate
    const faceplate = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 0.22), brassMat);
    faceplate.position.set(0, 0.13, 0.53);
    ampGroup.add(faceplate);

    // Dual Analog Backlit VU Meters
    [-0.32, 0.32].forEach(vx => {
      const vu = new THREE.Mesh(
        new THREE.PlaneGeometry(0.24, 0.14),
        new THREE.MeshBasicMaterial({ color: 0xfff3b0 })
      );
      vu.position.set(vx, 0.14, 0.535);
      ampGroup.add(vu);

      const vuNeedle = new THREE.Mesh(new THREE.PlaneGeometry(0.015, 0.11), new THREE.MeshBasicMaterial({ color: 0x961a14 }));
      vuNeedle.position.set(vx, 0.14, 0.538);
      vuNeedle.rotation.z = -0.35 + (vx > 0 ? 0.7 : 0);
      ampGroup.add(vuNeedle);
    });

    // Heavy Knurled Volume & Tone Knobs
    [-0.45, 0, 0.45].forEach(kx => {
      const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 16), brassMat);
      knob.rotation.x = Math.PI / 2;
      knob.position.set(kx, 0.06, 0.54);
      ampGroup.add(knob);
    });

    // 4 Glowing Thermionic Vacuum Tubes (Thermatron Valves)
    [-0.42, -0.14, 0.14, 0.42].forEach((tx, ti) => {
      const tubeSocket = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.05, 12), brassMat);
      tubeSocket.position.set(tx, 0.28, -0.12);
      ampGroup.add(tubeSocket);

      // Glass Envelope
      const glass = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.065, 0.28, 12),
        new THREE.MeshStandardMaterial({
          color: 0xffffff,
          roughness: 0.1,
          metalness: 0.1,
          transparent: true,
          opacity: 0.42
        })
      );
      glass.position.set(tx, 0.42, -0.12);
      ampGroup.add(glass);

      // Glowing Tungsten Filament Coil & Plate
      const filamentMat = new THREE.MeshStandardMaterial({
        color: 0xff5500,
        emissive: 0xff6600,
        emissiveIntensity: 1.8,
        roughness: 0.2
      });
      const filament = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.16, 8), filamentMat);
      filament.position.set(tx, 0.42, -0.12);
      ampGroup.add(filament);

      const tubeHalo = this.createGlowHalo(0xff7711, 0.48, 0.55);
      tubeHalo.position.set(tx, 0.42, -0.12);
      ampGroup.add(tubeHalo);
      this.tubeFilaments.push({ mesh: filament, light: null, phase: ti * 1.5 });
    });

    // Transformer Housing Cans at back of amplifier
    [-0.35, 0.35].forEach(tx => {
      const trans = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.35, 0.35), darkCedarMat);
      trans.position.set(tx, 0.42, -0.32);
      ampGroup.add(trans);
    });

    spotifyGroup.add(ampGroup);

    // 5. PAIR OF WALNUT AUDIOPHILE STUDIO MONITORS (スピーカー)
    [-2.6, 2.6].forEach((sx, si) => {
      const speakerGroup = new THREE.Group();
      speakerGroup.position.set(sx, 1.44, 0);

      const isoPad = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.06, 0.68), brassMat);
      isoPad.position.y = 0.03;
      speakerGroup.add(isoPad);

      const cabinet = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.15, 0.65), walnutMat);
      cabinet.position.y = 0.62;
      cabinet.castShadow = true;
      this.addCartoonOutline(cabinet, 0.02);
      speakerGroup.add(cabinet);

      // Acoustic Fabric Front Baffle
      const baffle = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 1.08), speakerGrillMat);
      baffle.position.set(0, 0.62, 0.326);
      speakerGroup.add(baffle);

      // Silk Dome Tweeter
      const tweeter = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 12), brassMat);
      tweeter.scale.set(1, 1, 0.5);
      tweeter.position.set(0, 0.96, 0.33);
      speakerGroup.add(tweeter);

      // Bass Woofer Cone with Copper Dustcap (Pumps with music beat)
      const wooferFrame = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.02, 6, 18), darkCedarMat);
      wooferFrame.position.set(0, 0.50, 0.33);
      speakerGroup.add(wooferFrame);

      const wooferCone = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.08, 16), speakerConeMat);
      wooferCone.rotation.x = Math.PI / 2;
      wooferCone.position.set(0, 0.50, 0.31);
      speakerGroup.add(wooferCone);

      const dustCap = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 10), brassMat);
      dustCap.position.set(0, 0.50, 0.34);
      speakerGroup.add(dustCap);

      this.pulsingWoofers.push({ cone: wooferCone, cap: dustCap, side: si });

      // Bass Reflex Port
      const port = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.05, 12), blackLacquerMat);
      port.rotation.x = Math.PI / 2;
      port.position.set(0, 0.22, 0.33);
      speakerGroup.add(port);

      spotifyGroup.add(speakerGroup);
    });

    // 6. ANIMATED 3D SPOTIFY EQUALIZER BARS (14 Columns in Sound Arc)
    const eqGroup = new THREE.Group();
    eqGroup.position.set(0, 1.44, -1.35);

    const eqCount = 14;
    for (let i = 0; i < eqCount; i++) {
      const x = -1.95 + (i * 0.3);
      const barGeo = new THREE.CylinderGeometry(0.04, 0.045, 1.0, 8);
      const barMesh = new THREE.Mesh(barGeo, spotifyGreenMat);
      barMesh.position.set(x, 0.5, 0);
      barMesh.castShadow = true;
      eqGroup.add(barMesh);

      const topGlow = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), new THREE.MeshBasicMaterial({ color: 0x1ed760 }));
      topGlow.position.set(x, 1.0, 0);
      eqGroup.add(topGlow);

      this.spotifyEqualizerBars.push({
        mesh: barMesh,
        cap: topGlow,
        x,
        baseScale: 0.3 + (i % 4) * 0.18,
        phase: i * 0.55,
        freqMult: 3.5 + (i % 5) * 1.2
      });
    }
    spotifyGroup.add(eqGroup);

    // 7. FLOATING HOLOGRAPHIC SPOTIFY CREST DISC (空中浮遊ホログラム)
    const holoCanvas = document.createElement('canvas');
    holoCanvas.width = 256;
    holoCanvas.height = 256;
    const hctx = holoCanvas.getContext('2d');
    hctx.clearRect(0, 0, 256, 256);

    // Emerald circle with translucent glow
    hctx.fillStyle = 'rgba(29, 185, 84, 0.88)';
    hctx.beginPath();
    hctx.arc(128, 128, 118, 0, Math.PI * 2);
    hctx.fill();

    // 3 Curved Soundwave Arcs (Official Spotify Iconography)
    hctx.strokeStyle = '#000000';
    hctx.lineCap = 'round';

    hctx.lineWidth = 18;
    hctx.beginPath();
    hctx.arc(128, 175, 100, Math.PI * 1.22, Math.PI * 1.78);
    hctx.stroke();

    hctx.lineWidth = 15;
    hctx.beginPath();
    hctx.arc(128, 170, 75, Math.PI * 1.23, Math.PI * 1.77);
    hctx.stroke();

    hctx.lineWidth = 12;
    hctx.beginPath();
    hctx.arc(128, 165, 50, Math.PI * 1.25, Math.PI * 1.75);
    hctx.stroke();

    const holoTex = new THREE.CanvasTexture(holoCanvas);
    const holoDisc = new THREE.Mesh(
      new THREE.CircleGeometry(0.75, 32),
      new THREE.MeshStandardMaterial({
        map: holoTex,
        transparent: true,
        opacity: 0.92,
        side: THREE.DoubleSide,
        emissive: 0x1db954,
        emissiveIntensity: 0.8
      })
    );
    holoDisc.position.set(0, 3.8, 0);
    spotifyGroup.add(holoDisc);
    this.holographicVinyl = holoDisc;

    // Glowing Orbiting Golden Ring around Hologram
    const holoRing = new THREE.Mesh(
      new THREE.RingGeometry(0.85, 0.92, 32),
      new THREE.MeshBasicMaterial({ color: 0x1ed760, side: THREE.DoubleSide, transparent: true, opacity: 0.75 })
    );
    holoRing.position.set(0, 3.8, 0);
    spotifyGroup.add(holoRing);

    // 8. WOODEN VINYL STORAGE CRATE & DISPLAY SLEEVES
    const crateGroup = new THREE.Group();
    crateGroup.position.set(-2.4, 0.22, 1.8);
    crateGroup.rotation.y = 0.35;

    const crateBox = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.45, 0.85), darkCedarMat);
    crateBox.position.y = 0.225;
    crateGroup.add(crateBox);

    // 3 Curated Album Art Jackets with Procedural Sumi-e Textures
    const createAlbumJacket = (title, subtitle, ox, oz, rotY, bgColor, accentColor) => {
      const aCanvas = document.createElement('canvas');
      aCanvas.width = 256;
      aCanvas.height = 256;
      const actx = aCanvas.getContext('2d');
      actx.fillStyle = bgColor;
      actx.fillRect(0, 0, 256, 256);

      // Artwork elements
      actx.strokeStyle = accentColor;
      actx.lineWidth = 4;
      actx.strokeRect(12, 12, 232, 232);

      actx.fillStyle = accentColor;
      actx.beginPath();
      actx.arc(128, 110, 48, 0, Math.PI * 2);
      actx.fill();

      actx.fillStyle = '#ffffff';
      actx.font = 'bold 20px serif';
      actx.textAlign = 'center';
      actx.fillText(title, 128, 195);
      actx.font = '12px monospace';
      actx.fillStyle = 'rgba(255,255,255,0.85)';
      actx.fillText(subtitle, 128, 220);

      const jacketMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.68, 0.68, 0.02),
        new THREE.MeshStandardMaterial({
          map: new THREE.CanvasTexture(aCanvas),
          roughness: 0.85
        })
      );
      jacketMesh.position.set(ox, 0.48, oz);
      jacketMesh.rotation.y = rotY;
      jacketMesh.castShadow = true;
      jacketMesh.userData = { targetChapter: 'spotify', label: `Inspect Album: ${title}` };
      this.clickableObjects.push(jacketMesh);
      return jacketMesh;
    };

    crateGroup.add(createAlbumJacket('LO-FI RAIN', 'CHILL CODING // 穏やかな雨', -0.22, 0.05, -0.15, '#1e293b', '#38bdf8'));
    crateGroup.add(createAlbumJacket('CYBERPUNK', 'NIGHT CITY OST // 電脳都市', 0.05, 0.12, 0.05, '#3b0764', '#f43f5e'));
    crateGroup.add(createAlbumJacket('CITY POP', 'MIDNIGHT TOKYO // 都会の夜', 0.28, 0.18, 0.25, '#064e3b', '#10b981'));

    spotifyGroup.add(crateGroup);

    // 9. AUTHENTIC JAPANESE RIN BRONZE SINGING BOWL (鈴)
    const rinGroup = new THREE.Group();
    rinGroup.position.set(1.9, 1.44, 0.7);

    const silkCushion = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.08, 12), new THREE.MeshStandardMaterial({ color: 0x5b21b6, roughness: 0.8 }));
    silkCushion.position.y = 0.04;
    rinGroup.add(silkCushion);

    const singingBowl = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), brassMat);
    singingBowl.position.y = 0.08;
    singingBowl.rotation.x = Math.PI;
    rinGroup.add(singingBowl);

    const mallet = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.28, 8), darkCedarMat);
    mallet.rotation.z = Math.PI / 3;
    mallet.position.set(0.12, 0.12, 0);
    rinGroup.add(mallet);

    rinGroup.userData = { isSingingBowl: true, label: 'Strike Zen Singing Bowl // 鈴 (528 Hz)' };
    spotifyGroup.add(rinGroup);
    this.clickableObjects.push(singingBowl);

    // 10. FLOATING 3D MUSICAL NOTE PARTICLES (`♪`, `♫`, `♩`)
    const noteChars = ['♪', '♫', '♩', '♬', '♪', '♫'];
    noteChars.forEach((note, ni) => {
      const nCanvas = document.createElement('canvas');
      nCanvas.width = 64;
      nCanvas.height = 64;
      const nctx = nCanvas.getContext('2d');
      nctx.font = 'bold 44px serif';
      nctx.fillStyle = ni % 2 === 0 ? '#1db954' : '#d4af37';
      nctx.textAlign = 'center';
      nctx.textBaseline = 'middle';
      nctx.fillText(note, 32, 32);

      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
        map: new THREE.CanvasTexture(nCanvas),
        transparent: true,
        opacity: 0.85
      }));
      sprite.scale.set(0.45, 0.45, 1);
      sprite.position.set(
        (Math.random() - 0.5) * 3.2,
        2.2 + Math.random() * 1.8,
        (Math.random() - 0.5) * 2.0
      );
      spotifyGroup.add(sprite);
      this.floatingMusicNotes.push({ sprite, baseY: sprite.position.y, phase: ni * 1.1, speed: 0.4 + ni * 0.1 });
    });

    [[-3.0, -2.5], [3.0, -2.5], [-3.0, 2.5], [3.0, 2.5]].forEach(([px, pz]) => {
      this.addCircleCollider(-42 + px, -29 + pz, 0.26, 0.2, 4.8);
    });
    this.addBoxCollider(-42, -31.48, 2.95, 0.22, 0.2, 4.2);
    this.addBoxCollider(-42, -29, 3.05, 1.15, 0.2, 2.6);
    this.addBoxCollider(-44.4, -27.2, 0.65, 0.48, 0.2, 1.2);

    this.scene.add(spotifyGroup);
  }

  /* ============================================
     ZONE: GAMING DOJO & ESPORTS SANCTUARY (遊戯道場・電脳神社)
     Aesthetic: Neo-Tokyo Arcade, Valorant Ascendant, Elden Grace, Cyberpunk 2077
     ============================================ */
  buildGamingDojo() {
    const dojoGroup = new THREE.Group();
    dojoGroup.position.set(44, 0, -29);

    const yakisugiPBR = this.getYakisugiTexture();
    const roofTilesTex = this.getJapaneseRoofTileTexture();
    const volcanicPBR = this.getVolcanicRockTexture();
    const arcadeSideLeft = this.getArcadeSideArtTexture('left');
    const arcadeSideRight = this.getArcadeSideArtTexture('right');
    const arcadePanel = this.getArcadeControlPanelTexture();
    const cyberMon0 = this.getCyberpunkMonitorTexture(0);
    const cyberMon1 = this.getCyberpunkMonitorTexture(1);
    const brushedGunmetalTex = this.getBrushedMetalTexture('gunmetal');

    const yakisugiMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonWoodTexture('dark') });
    const cyberDarkMat = this.createToonMat({ color: 0x222633, map: brushedGunmetalTex });
    const neonCyanMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00f0ff,
      emissiveIntensity: 1.5,
      roughness: 0.15
    });
    const neonMagentaMat = new THREE.MeshStandardMaterial({
      color: 0xff007f,
      emissive: 0xff007f,
      emissiveIntensity: 1.5,
      roughness: 0.15
    });
    const goldMat = this.createToonMat({ color: 0xd4af37 });
    const obsidianMat = this.createToonMat({ color: 0x161722 });
    const stoneMat = this.createToonMat({ color: 0xffffff, map: this.getCartoonStoneTexture('mossy') });
    const roofSlateMat = this.createToonMat({ color: 0xffffff, map: roofTilesTex.map });

    // 1. Cyber-Dojo Architecture, Stone Steps, Elevated Deck & Neo-Tokyo Roof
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

    const dojoStep = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.1, 0.72), stoneMat);
    dojoStep.position.set(0, 0.05, 3.25);
    this.addCartoonOutline(dojoStep, 0.018);
    dojoGroup.add(dojoStep);

    // Glowing Neon Perimeter Piping on Deck Edge
    const leftPipe = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 5.8), neonCyanMat);
    leftPipe.position.set(-3.4, 0.25, 0);
    dojoGroup.add(leftPipe);

    const rightPipe = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 5.8), neonMagentaMat);
    rightPipe.position.set(3.4, 0.25, 0);
    dojoGroup.add(rightPipe);

    const frontPipe = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.05, 0.05), neonCyanMat);
    frontPipe.position.set(0, 0.25, 2.9);
    dojoGroup.add(frontPipe);

    // 4 Upright Pillars with Carbon Fiber Wrap + Granite Plinths + Beams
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

      // Neon LED collar ring
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.025, 6, 16), (px > 0 ? neonMagentaMat : neonCyanMat));
      collar.rotation.x = Math.PI / 2;
      collar.position.set(px, 3.2, pz);
      dojoGroup.add(collar);
    });

    // Back Cyber-Shoji Lattice Wall framing Radiant Spike & Gaming Banners
    const cyberBackPanel = new THREE.Mesh(new THREE.BoxGeometry(6.0, 3.8, 0.1), obsidianMat);
    cyberBackPanel.position.set(0, 2.2, -2.62);
    this.addCartoonOutline(cyberBackPanel, 0.024);
    dojoGroup.add(cyberBackPanel);

    const backCyanFrame = new THREE.Mesh(new THREE.BoxGeometry(6.05, 0.08, 0.14), neonCyanMat);
    backCyanFrame.position.set(0, 4.08, -2.62);
    dojoGroup.add(backCyanFrame);

    // Front Cyber-Torii Header Beam & Dojo Sign (`遊戯道場 // CYBER SANCTUARY`)
    const dFrontBeam = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.22, 0.22), cyberDarkMat);
    dFrontBeam.position.set(0, 4.36, 2.6);
    this.addCartoonOutline(dFrontBeam, 0.024);
    dojoGroup.add(dFrontBeam);

    const djHeadCanvas = document.createElement('canvas');
    djHeadCanvas.width = 512;
    djHeadCanvas.height = 96;
    const djctx = djHeadCanvas.getContext('2d');
    djctx.fillStyle = '#090910';
    djctx.fillRect(0, 0, 512, 96);
    djctx.strokeStyle = '#ff007f';
    djctx.lineWidth = 6;
    djctx.strokeRect(5, 5, 502, 86);
    djctx.fillStyle = '#00f0ff';
    djctx.font = 'bold 34px serif';
    djctx.textAlign = 'center';
    djctx.textBaseline = 'middle';
    djctx.fillText('遊戯道場 // CYBER SANCTUARY', 256, 48);
    const djSign = new THREE.Mesh(
      new THREE.BoxGeometry(3.1, 0.48, 0.09),
      this.createToonMat({ map: new THREE.CanvasTexture(djHeadCanvas) })
    );
    djSign.position.set(0, 4.36, 2.68);
    this.addCartoonOutline(djSign, 0.018);
    dojoGroup.add(djSign);

    // Flared Roof Eave Fascia + Grand Curved Tiled Roof + Split Cyan/Magenta Neon Ridge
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

    const ridgeL = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 0.22), neonCyanMat);
    ridgeL.position.set(-1.1, 6.12, 0);
    dojoGroup.add(ridgeL);
    const ridgeR = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 0.22), neonMagentaMat);
    ridgeR.position.set(1.1, 6.12, 0);
    dojoGroup.add(ridgeR);

    // Twin Cyber Dojo Hanging Silk Banners (掛軸)
    const createDojoBanner = (kanji, slogan, bx) => {
      const bCanvas = document.createElement('canvas');
      bCanvas.width = 128;
      bCanvas.height = 384;
      const bctx = bCanvas.getContext('2d');
      bctx.fillStyle = '#0a0a0f';
      bctx.fillRect(0, 0, 128, 384);
      bctx.strokeStyle = bx > 0 ? '#ff007f' : '#00f0ff';
      bctx.lineWidth = 4;
      bctx.strokeRect(6, 6, 116, 372);

      bctx.fillStyle = '#d4af37';
      bctx.font = 'bold 44px serif';
      bctx.textAlign = 'center';
      for (let c = 0; c < kanji.length; c++) {
        bctx.fillText(kanji[c], 64, 75 + c * 55);
      }

      bctx.font = 'bold 13px monospace';
      bctx.fillStyle = '#ffffff';
      bctx.fillText(slogan, 64, 340);

      const bMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(0.85, 2.6),
        new THREE.MeshStandardMaterial({
          map: new THREE.CanvasTexture(bCanvas),
          roughness: 0.8,
          side: THREE.DoubleSide
        })
      );
      bMesh.position.set(bx, 3.0, -2.55);
      return bMesh;
    };
    dojoGroup.add(createDojoBanner('不撓不屈', 'VALORANT ASCENDANT', -2.1));
    dojoGroup.add(createDojoBanner('明鏡止水', 'ELDEN RING 100%', 2.1));

    // Dual Cyberpunk Chōchin Lanterns (`遊` PLAY and `勝` WIN)
    const createCyberLantern = (lx, lz, kanji, color) => {
      const lGroup = new THREE.Group();
      lGroup.position.set(lx, 3.4, lz);

      const lCanvas = document.createElement('canvas');
      lCanvas.width = 128;
      lCanvas.height = 256;
      const lctx = lCanvas.getContext('2d');
      lctx.fillStyle = '#0f0f18';
      lctx.fillRect(0, 0, 128, 256);
      lctx.strokeStyle = color;
      lctx.lineWidth = 6;
      lctx.strokeRect(6, 6, 116, 244);
      lctx.fillStyle = color;
      lctx.font = 'bold 92px serif';
      lctx.textAlign = 'center';
      lctx.textBaseline = 'middle';
      lctx.fillText(kanji, 64, 128);

      const lMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.28, 0.75, 12),
        new THREE.MeshStandardMaterial({
          map: new THREE.CanvasTexture(lCanvas),
          roughness: 0.8,
          emissive: color === '#00f0ff' ? 0x00f0ff : 0xff007f,
          emissiveIntensity: 0.65
        })
      );
      lGroup.add(lMesh);

      const light = new THREE.PointLight(color === '#00f0ff' ? 0x00f0ff : 0xff007f, 1.8, 8, 1.4);
      light.position.set(0, 0, 0);
      lGroup.add(light);
      this.candleLights.push(light);

      return lGroup;
    };
    dojoGroup.add(createCyberLantern(-2.6, 2.6, '遊', '#00f0ff'));
    dojoGroup.add(createCyberLantern(2.6, 2.6, '勝', '#ff007f'));

    // 2. NEO-TOKYO SCULPTED CUSTOM ARCADE CABINET ("VALORANT / CLUTCH MASTER")
    const arcadeGroup = new THREE.Group();
    arcadeGroup.position.set(-1.8, 0.24, -0.6);
    arcadeGroup.rotation.y = 0.25;

    // Lower Main Shell + Overhanging Marquee Hood + Recessed CRT Bezel
    const cabBase = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.95, 0.92), cyberDarkMat);
    cabBase.position.y = 0.975;
    cabBase.castShadow = true;
    this.addCartoonOutline(cabBase, 0.022);
    arcadeGroup.add(cabBase);

    const marqueeHood = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.34, 1.06), obsidianMat);
    marqueeHood.position.set(0, 1.82, 0.05);
    this.addCartoonOutline(marqueeHood, 0.018);
    arcadeGroup.add(marqueeHood);

    // Left & Right Glowing T-Molding Edge Ribs
    const trimL = new THREE.Mesh(new THREE.BoxGeometry(0.035, 1.96, 0.04), neonCyanMat);
    trimL.position.set(-0.6, 0.98, 0.46);
    arcadeGroup.add(trimL);
    const trimR = new THREE.Mesh(new THREE.BoxGeometry(0.035, 1.96, 0.04), neonMagentaMat);
    trimR.position.set(0.6, 0.98, 0.46);
    arcadeGroup.add(trimR);

    // Left Flank Side Art Decal Panel
    const leftArtMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.92, 1.88),
      new THREE.MeshStandardMaterial({
        map: arcadeSideLeft,
        roughness: 0.35,
        metalness: 0.2
      })
    );
    leftArtMesh.position.set(-0.605, 0.975, 0);
    leftArtMesh.rotation.y = -Math.PI / 2;
    arcadeGroup.add(leftArtMesh);

    // Right Flank Side Art Decal Panel
    const rightArtMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.92, 1.88),
      new THREE.MeshStandardMaterial({
        map: arcadeSideRight,
        roughness: 0.35,
        metalness: 0.2
      })
    );
    rightArtMesh.position.set(0.605, 0.975, 0);
    rightArtMesh.rotation.y = Math.PI / 2;
    arcadeGroup.add(rightArtMesh);

    // Glowing Illuminated Marquee ("ASCENDANT 1")
    const mCanvas = document.createElement('canvas');
    mCanvas.width = 256;
    mCanvas.height = 64;
    const mctx = mCanvas.getContext('2d');
    mctx.fillStyle = '#0a0a14';
    mctx.fillRect(0, 0, 256, 64);
    mctx.strokeStyle = '#00f0ff';
    mctx.lineWidth = 4;
    mctx.strokeRect(3, 3, 250, 58);
    mctx.fillStyle = '#00f0ff';
    mctx.font = '900 22px monospace';
    mctx.textAlign = 'center';
    mctx.fillText('⚡ ASCENDANT 1 ⚡', 128, 30);
    mctx.font = '11px monospace';
    mctx.fillStyle = '#ff007f';
    mctx.fillText('VALORANT CLUTCH DOJO', 128, 50);

    const marquee = new THREE.Mesh(
      new THREE.PlaneGeometry(1.14, 0.28),
      new THREE.MeshStandardMaterial({
        map: new THREE.CanvasTexture(mCanvas),
        emissive: 0x00f0ff,
        emissiveIntensity: 0.65
      })
    );
    marquee.position.set(0, 1.82, 0.48);
    arcadeGroup.add(marquee);

    // Animated 16-Bit CRT Arcade Tactical Screen
    const arcadeCanvas = document.createElement('canvas');
    arcadeCanvas.width = 256;
    arcadeCanvas.height = 256;
    const actx = arcadeCanvas.getContext('2d');
    const arcadeTexture = new THREE.CanvasTexture(arcadeCanvas);

    const arcadeScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.0, 0.82),
      new THREE.MeshBasicMaterial({ map: arcadeTexture })
    );
    arcadeScreen.position.set(0, 1.25, 0.46);
    arcadeScreen.rotation.x = -0.15;
    arcadeGroup.add(arcadeScreen);
    this.arcadeCRT = { canvas: arcadeCanvas, ctx: actx, texture: arcadeTexture };

    // Control Panel Angled Shelf with Joysticks & Buttons
    const ctrlShelf = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.12, 0.42), new THREE.MeshStandardMaterial({ color: 0x1f1d24, metalness: 0.6 }));
    ctrlShelf.position.set(0, 0.82, 0.58);
    ctrlShelf.rotation.x = 0.2;
    arcadeGroup.add(ctrlShelf);

    // Carbon-Fiber Twill Control Panel Graphic Decal
    const panelOverlay = new THREE.Mesh(
      new THREE.PlaneGeometry(1.14, 0.38),
      new THREE.MeshStandardMaterial({
        map: arcadePanel,
        roughness: 0.32,
        metalness: 0.35
      })
    );
    panelOverlay.position.set(0, 0.062, 0);
    panelOverlay.rotation.x = -Math.PI / 2;
    ctrlShelf.add(panelOverlay);

    // Dual Ball-top Joysticks (Player 1 Cyan, Player 2 Magenta)
    [-0.35, 0.35].forEach((jx, ji) => {
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.12, 8), new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 0.9 }));
      shaft.position.set(jx, 0.94, 0.56);
      arcadeGroup.add(shaft);

      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 10), ji === 0 ? neonCyanMat : neonMagentaMat);
      ball.position.set(jx, 1.0, 0.56);
      arcadeGroup.add(ball);

      // 6 Arcade Push Buttons each
      for (let btn = 0; btn < 6; btn++) {
        const bx = jx + 0.1 + (btn % 3) * 0.06;
        const bz = 0.52 + Math.floor(btn / 3) * 0.06;
        const button = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.02, 8), ji === 0 ? neonCyanMat : neonMagentaMat);
        button.position.set(bx, 0.88, bz);
        arcadeGroup.add(button);
      }
    });

    // Coin Door with Illuminated Coin Return Inserts
    const coinDoor = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.04), new THREE.MeshStandardMaterial({ color: 0x111116, metalness: 0.7 }));
    coinDoor.position.set(0, 0.36, 0.48);
    arcadeGroup.add(coinDoor);

    arcadeGroup.userData = {
      targetChapter: 'gaming',
      targetProject: 'gaming_arcade',
      isArcade: true,
      label: 'Play Valorant Arcade // Ascendant 1 (1,400+ hrs)'
    };
    dojoGroup.add(arcadeGroup);
    this.clickableObjects.push(arcadeScreen, cabBase);

    // 3. VALORANT RADIANT SPIKE ENERGY CORE (スパイク)
    const spikeGroup = new THREE.Group();
    spikeGroup.position.set(0, 0.24, -1.0);

    // Obsidian Hexagonal Stepped Pedestal
    const spikePedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.68, 0.85, 6), obsidianMat);
    spikePedestal.position.y = 0.425;
    spikePedestal.castShadow = true;
    this.addCartoonOutline(spikePedestal, 0.022);
    spikeGroup.add(spikePedestal);

    // Glowing Radiant Glyph Inlay on Pedestal
    const pRing = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.025, 6, 24), neonCyanMat);
    pRing.rotation.x = Math.PI / 2;
    pRing.position.y = 0.86;
    spikeGroup.add(pRing);

    // Floating Geometric Spike Core (Inverted Dual Tetrahedrons)
    const spikeCore = new THREE.Group();
    spikeCore.position.set(0, 1.38, 0);

    const outerCasing = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.3, 0),
      this.createToonMat({ color: 0x222536 })
    );
    outerCasing.scale.set(0.85, 1.4, 0.85);
    this.addCartoonOutline(outerCasing, 0.02);
    spikeCore.add(outerCasing);

    const innerRadiant = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.24, 0),
      new THREE.MeshStandardMaterial({
        color: 0x00f0ff,
        emissive: 0x00ffcc,
        emissiveIntensity: 2.2,
        roughness: 0.1
      })
    );
    innerRadiant.scale.set(0.75, 1.25, 0.75);
    spikeCore.add(innerRadiant);

    // 4 Orbiting Satellite Radiant Shards
    for (let s = 0; s < 4; s++) {
      const shard = new THREE.Mesh(
        new THREE.TetrahedronGeometry(0.06, 0),
        new THREE.MeshStandardMaterial({ color: 0x00ffcc, emissive: 0x00f0ff, emissiveIntensity: 1.8 })
      );
      spikeCore.add(shard);
      this.spikeCrystals.push({ mesh: shard, phase: (s * Math.PI) / 2, radius: 0.48, speed: 2.2 });
    }

    // Turquoise Volumetric Pulse Light
    const spikeLight = new THREE.PointLight(0x00ffcc, 2.2, 8, 1.4);
    spikeLight.position.set(0, 1.35, 0);
    spikeGroup.add(spikeLight);
    this.candleLights.push(spikeLight);

    spikeGroup.add(spikeCore);
    this.valorantSpike = spikeCore;

    spikeGroup.userData = {
      targetChapter: 'gaming',
      targetProject: 'valorant_spike',
      label: 'Inspect Radiant Spike // Clutch Core (Valorant)'
    };
    dojoGroup.add(spikeGroup);
    this.clickableObjects.push(outerCasing, spikePedestal);

    // 4. ELDEN RING SITE OF LOST GRACE (祝福の光)
    const graceGroup = new THREE.Group();
    graceGroup.position.set(1.9, 0.24, 0.8);

    // Volcanic Rock Cairn Base with Comic Ink Outlines
    for (let r = 0; r < 8; r++) {
      const ang = (r * Math.PI * 2) / 8;
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18 + (r % 3) * 0.05, 0), stoneMat);
      rock.scale.set(1.2, 0.7, 1.0);
      rock.position.set(Math.cos(ang) * 0.38, 0.08, Math.sin(ang) * 0.38);
      this.addCartoonOutline(rock, 0.018);
      graceGroup.add(rock);
    }

    // Central Grace Flame + Volumetric Erdtree Light Flare
    const graceFlameMat = new THREE.MeshStandardMaterial({
      color: 0xffea75,
      emissive: 0xffd700,
      emissiveIntensity: 2.5,
      roughness: 0.2
    });
    const graceFlame = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.65, 8), graceFlameMat);
    graceFlame.position.set(0, 0.45, 0);
    graceGroup.add(graceFlame);

    const graceHalo = this.createGlowHalo(0xffd700, 1.5, 0.55);
    graceHalo.position.set(0, 0.55, 0);
    graceGroup.add(graceHalo);

    // Golden Halo Ring (Erdtree Rune)
    const graceRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.26, 0.018, 6, 24),
      new THREE.MeshBasicMaterial({ color: 0xffdd44 })
    );
    graceRing.rotation.x = Math.PI / 2;
    graceRing.position.set(0, 0.45, 0);
    graceGroup.add(graceRing);

    // Intense Golden Point Light
    const graceLight = new THREE.PointLight(0xffd700, 2.4, 9, 1.2);
    graceLight.position.set(0, 0.55, 0);
    graceGroup.add(graceLight);
    this.candleLights.push(graceLight);

    graceGroup.userData = {
      targetChapter: 'gaming',
      targetProject: 'elden_grace',
      isGrace: true,
      label: 'Touch Lost Grace // Elden Ring (100% Achievements)'
    };
    dojoGroup.add(graceGroup);
    this.clickableObjects.push(graceFlame);

    // 5. CYBERPUNK 2077 BATTLESTATION & SAMURAI ONI MASK
    const stationGroup = new THREE.Group();
    stationGroup.position.set(1.6, 0.24, -1.2);
    stationGroup.rotation.y = -0.3;

    // Heavy Industrial Gaming Desk + Legs
    const desk = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.12, 1.1), cyberDarkMat);
    desk.position.set(0, 1.0, 0);
    desk.castShadow = true;
    this.addCartoonOutline(desk, 0.02);
    stationGroup.add(desk);
    [-1.05, 1.05].forEach(lx => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.0, 0.9), obsidianMat);
      leg.position.set(lx, 0.5, 0);
      this.addCartoonOutline(leg, 0.016);
      stationGroup.add(leg);
    });

    // Dual Panoramic Curved Displays with High-Density HUD Textures
    [-0.55, 0.55].forEach((mx, mi) => {
      const monHousing = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.58, 0.07), cyberDarkMat);
      monHousing.position.set(mx, 1.45, 0);
      monHousing.rotation.y = (mi === 0 ? 0.22 : -0.22);
      this.addCartoonOutline(monHousing, 0.016);
      stationGroup.add(monHousing);

      const monScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.92, 0.54),
        new THREE.MeshStandardMaterial({
          map: mi === 0 ? cyberMon0 : cyberMon1,
          emissive: mi === 0 ? 0x00f0ff : 0xff007f,
          emissiveIntensity: 0.35,
          roughness: 0.2
        })
      );
      monScreen.position.set(mx, 1.45, 0.04);
      monScreen.rotation.y = (mi === 0 ? 0.22 : -0.22);
      stationGroup.add(monScreen);
    });

    // Custom Water-Cooled Open-Air PC Rig with Glowing Cyan Coolant Tubes
    const pcChassis = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.65, 0.38), obsidianMat);
    pcChassis.position.set(1.4, 0.35, 0);
    this.addCartoonOutline(pcChassis, 0.016);
    stationGroup.add(pcChassis);

    const coolantTube = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.02, 6, 16), neonCyanMat);
    coolantTube.position.set(1.4, 0.42, 0.2);
    stationGroup.add(coolantTube);

    // Ergonomic Esports Throne Chair angled cleanly beside Desk
    const gChair = new THREE.Group();
    gChair.position.set(0.95, 0, 0.75);
    gChair.rotation.y = -0.72;
    const chairSeat = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.1, 0.58), obsidianMat);
    chairSeat.position.y = 0.52;
    this.addCartoonOutline(chairSeat, 0.016);
    gChair.add(chairSeat);
    const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.82, 0.1), cyberDarkMat);
    chairBack.position.set(0, 0.94, 0.24);
    chairBack.rotation.x = 0.1;
    this.addCartoonOutline(chairBack, 0.016);
    gChair.add(chairBack);
    const chairStem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.48, 8), obsidianMat);
    chairStem.position.y = 0.24;
    gChair.add(chairStem);
    stationGroup.add(gChair);

    // Floating Holographic Samurai Oni Cyber Mask (サイバー鬼面)
    const oniGroup = new THREE.Group();
    oniGroup.position.set(0, 1.95, -0.15);

    const oniFace = new THREE.Mesh(
      new THREE.ConeGeometry(0.18, 0.32, 5),
      this.createToonMat({ color: 0xb91c1c })
    );
    oniFace.rotation.x = Math.PI;
    this.addCartoonOutline(oniFace, 0.016);
    oniGroup.add(oniFace);

    // Glowing Golden Horns
    [-0.14, 0.14].forEach(hx => {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.18, 6), goldMat);
      horn.rotation.z = (hx > 0 ? -1 : 1) * 0.45;
      horn.position.set(hx, 0.16, 0);
      this.addCartoonOutline(horn, 0.012);
      oniGroup.add(horn);
    });

    // Glowing Yellow Ocular Implants (Eyes)
    [-0.07, 0.07].forEach(ex => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfcee0a }));
      eye.position.set(ex, 0.04, 0.12);
      oniGroup.add(eye);
    });

    stationGroup.add(oniGroup);
    this.cyberpunkHolo = oniGroup;

    stationGroup.userData = {
      targetChapter: 'gaming',
      targetProject: 'cyberpunk_station',
      label: 'Inspect Cyberpunk 2077 // Phantom Liberty'
    };
    dojoGroup.add(stationGroup);
    this.clickableObjects.push(desk, oniFace);

    // 6. THREE ESPORTS TROPHY PEDESTALS (実績台座) with Neon Floor Rings & Comic Outlines
    const trophyData = [
      { text: 'ASCENDANT 1', game: 'VALORANT', x: -2.4, z: 1.6, hex: 0x00f0ff },
      { text: '100% ACHIEVED', game: 'ELDEN RING', x: 0, z: 2.1, hex: 0xffd700 },
      { text: 'NIGHT CITY LEGEND', game: 'CYBERPUNK', x: 2.4, z: 1.6, hex: 0xff007f }
    ];

    trophyData.forEach(tr => {
      const pGroup = new THREE.Group();
      pGroup.position.set(tr.x, 0.24, tr.z);

      const tRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.02, 6, 16), new THREE.MeshBasicMaterial({ color: tr.hex }));
      tRing.rotation.x = Math.PI / 2;
      tRing.position.y = 0.02;
      pGroup.add(tRing);

      // Granite Plinth
      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.29, 0.48, 8), obsidianMat);
      plinth.position.y = 0.24;
      plinth.castShadow = true;
      this.addCartoonOutline(plinth, 0.018);
      pGroup.add(plinth);

      // Golden Trophy Cup / Star
      const trophy = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.28, 6), goldMat);
      trophy.position.y = 0.6;
      trophy.castShadow = true;
      this.addCartoonOutline(trophy, 0.014);
      pGroup.add(trophy);

      const crown = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.022, 6, 12), goldMat);
      crown.rotation.x = Math.PI / 2;
      crown.position.y = 0.74;
      pGroup.add(crown);

      pGroup.userData = {
        targetChapter: 'gaming',
        label: `Trophy: ${tr.game} (${tr.text})`
      };
      dojoGroup.add(pGroup);
      this.clickableObjects.push(trophy, plinth);
    });

    [[-3.1, -2.6], [3.1, -2.6], [-3.1, 2.6], [3.1, 2.6]].forEach(([px, pz]) => {
      this.addCircleCollider(44 + px, -29 + pz, 0.26, 0.2, 4.8);
    });
    this.addBoxCollider(44, -31.62, 3.05, 0.22, 0.2, 4.2);
    this.addBoxCollider(42.2, -29.6, 0.68, 0.56, 0.2, 2.4);
    this.addCircleCollider(44, -30.0, 0.74, 0.2, 2.6);
    this.addCircleCollider(45.9, -28.2, 0.62, 0.2, 1.6);
    this.addBoxCollider(45.6, -30.2, 1.28, 0.64, 0.2, 2.4);
    this.addCircleCollider(46.55, -29.45, 0.4, 0.2, 1.8);
    this.addCircleCollider(41.6, -27.4, 0.38, 0.2, 1.3);
    this.addCircleCollider(44, -26.9, 0.38, 0.2, 1.3);
    this.addCircleCollider(46.4, -27.4, 0.38, 0.2, 1.3);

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
      { x: -1.65, rotY: 0.28, title: 'AST KNOWLEDGE GRAPH', color: '#4ee068', project: 'architech' },
      { x: 0, rotY: 0, title: 'SOLANA ANCHOR DEVNET', color: '#ffb347', project: 'eventix' },
      { x: 1.65, rotY: -0.28, title: 'YOLOV8 CROP VISION', color: '#4ee068', project: 'agrisaksham' }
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
      ctx.fillText('> PRESS DIAGNOSTIC ⚡', 12, 150);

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
      { title: 'VIT PUNE', date: '2022-2026', kanji: '学院', y: 1.55 },
      { title: 'PASSION INFO TECH', date: '2025', kanji: '研鑽', y: 1.75 },
      { title: 'AI TEAM LEAD', date: 'ACTIVE', kanji: '統括', y: 1.65 },
      { title: 'SIH FINALIST', date: '2024', kanji: '栄誉', y: 1.45 }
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

    // 1. Batched Wooden Pier Planks + Harbor Stringers + Granite Threshold (InstancedMesh saves 31 draw calls!)
    const pierThreshold = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.24, 0.9), stoneMat);
    pierThreshold.position.set(0, 0.36, 0.65);
    this.addCartoonOutline(pierThreshold, 0.02);
    dockGroup.add(pierThreshold);

    [-1.45, 1.45].forEach(sx => {
      const stringer = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 14.4), darkWoodMat);
      stringer.position.set(sx, 0.48, -6.8);
      dockGroup.add(stringer);
    });

    const plankCount = 32;
    const plankInst = new THREE.InstancedMesh(new THREE.BoxGeometry(3.6, 0.09, 0.4), woodPlankMat, plankCount);
    plankInst.castShadow = true;
    plankInst.receiveShadow = true;
    plankInst.frustumCulled = false;
    const pDummy = new THREE.Object3D();
    for (let i = 0; i < plankCount; i++) {
      pDummy.position.set(0, 0.6, -(i * 0.45));
      pDummy.updateMatrix();
      plankInst.setMatrixAt(i, pDummy.matrix);
    }
    plankInst.instanceMatrix.needsUpdate = true;
    dockGroup.add(plankInst);
    this.addInstancedOutline(plankInst, dockGroup, 0.018);

    // Harbor Dispatch Archway Framing Pier Entry (tall & wide so sightlines remain 100% open)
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
    hctx.font = 'bold 24px serif';
    hctx.textAlign = 'center';
    hctx.textBaseline = 'middle';
    hctx.fillText('港 // DISPATCH PIER', 128, 32);
    const archSign = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.42, 0.08), this.createToonMat({ map: new THREE.CanvasTexture(hCanvas) }));
    archSign.position.set(0, 3.4, 0.06);
    this.addCartoonOutline(archSign, 0.016);
    archGroup.add(archSign);

    const pLantern = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.44, 10), new THREE.MeshBasicMaterial({ color: 0xffd275 }));
    pLantern.position.set(-1.55, 3.25, 0.15);
    this.addCartoonOutline(pLantern, 0.016);
    archGroup.add(pLantern);
    const pLanternHalo = this.createGlowHalo(0xffaa33, 0.95, 0.45);
    pLanternHalo.position.set(-1.55, 3.25, 0.15);
    archGroup.add(pLanternHalo);
    dockGroup.add(archGroup);

    // 2. Pier Piles with Coiled Hemp Ropes, Port-Side Guard Ropes & Brass Mooring Cleats
    const pileGeo = new THREE.CylinderGeometry(0.13, 0.14, 1.55, 8);
    const ropeMat = this.createToonMat({ color: 0xc4a36e });
    const pileCoords = [
      [-1.65, -1.2], [1.65, -1.2],
      [-1.65, -4.5], [1.65, -4.5],
      [-1.65, -8.0], [1.65, -8.0],
      [-1.65, -11.5], [1.65, -11.5],
      [-1.65, -13.8], [1.65, -13.8]
    ];
    pileCoords.forEach(([x, z]) => {
      const pile = new THREE.Mesh(pileGeo, darkWoodMat);
      pile.position.set(x, 0.48, z);
      this.addCartoonOutline(pile, 0.018);
      dockGroup.add(pile);

      const ropeRing = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.036, 6, 16), ropeMat);
      ropeRing.rotation.x = Math.PI / 2;
      ropeRing.position.set(x, 0.72, z);
      dockGroup.add(ropeRing);
    });

    // Sagging Port-side hemp guardrail ropes connecting left piles cleanly
    [-1.2, -4.5, -8.0, -11.5].forEach((pz, idx) => {
      const nextZ = idx < 2 ? pz - 3.5 : (idx === 2 ? -11.5 : -13.8);
      const midZ = (pz + nextZ) / 2;
      const gCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(-1.65, 1.15, pz),
        new THREE.Vector3(-1.65, 0.96, midZ),
        new THREE.Vector3(-1.65, 1.15, nextZ)
      );
      const gRope = new THREE.Mesh(new THREE.TubeGeometry(gCurve, 10, 0.025, 6, false), ropeMat);
      dockGroup.add(gRope);
    });

    const cleat = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.05, 0.08), brassMat);
    cleat.position.set(1.35, 0.68, -5.5);
    dockGroup.add(cleat);

    // Brass Maritime Lantern on End Post
    const lanternPost = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 1.5, 8), darkWoodMat);
    lanternPost.position.set(1.65, 1.25, -13.8);
    this.addCartoonOutline(lanternPost, 0.016);
    dockGroup.add(lanternPost);

    const mLantern = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.38, 8), brassMat);
    mLantern.position.set(1.65, 1.92, -13.5);
    this.addCartoonOutline(mLantern, 0.016);
    dockGroup.add(mLantern);

    const mHalo = this.createGlowHalo(0xffaa33, 1.25, 0.5);
    mHalo.position.set(1.65, 1.92, -13.5);
    dockGroup.add(mHalo);

    const dockLanternLight = new THREE.PointLight(0xffa834, 1.8, 12, 1.4);
    dockLanternLight.position.set(1.65, 1.85, -13.5);
    dockGroup.add(dockLanternLight);
    this.candleLights.push(dockLanternLight);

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

    // 4. "CONNECT ME" MASTER BOAT // 結・連絡船 (Single Moored Vessel with all Contact Channels)
    this.buildConnectBoat(dockGroup);

    // Floating Message in a Bottle (漂流瓶) bobbing near pier in open water
    const bottleGroup = new THREE.Group();
    bottleGroup.position.set(-2.8, 0.32, -6.5);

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
      label: 'Read Drift Bottle Message // 漂流瓶'
    };
    dockGroup.add(bottleGroup);
    this.clickableObjects.push(bottleBody);
    this.messageBottle = bottleGroup;

    // 6. Floating Lotus Blossoms on water
    const lotusMat = this.createToonMat({ color: 0xf48fb1 });
    const padMat = this.createToonMat({ color: 0x2d6a4f });
    [[-2.6, -3.0], [2.6, -3.5], [-2.4, -7.0], [2.6, -10.0]].forEach(([lx, lz]) => {
      const pad = new THREE.Mesh(new THREE.CircleGeometry(0.26, 12), padMat);
      pad.rotation.x = -Math.PI / 2;
      pad.position.set(lx, 0.28, lz);
      dockGroup.add(pad);

      const blossom = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.2, 6), lotusMat);
      blossom.position.set(lx, 0.38, lz);
      this.addCartoonOutline(blossom, 0.015);
      dockGroup.add(blossom);
    });

    // 7. FLOATING WASHI PAPER LANTERNS (Tōrō Nagashi 燈籠流し)
    const lanternOffsets = [
      [-4.5, -9.0], [4.2, -11.0], [-3.0, -15.0],
      [3.6, -18.0], [-6.0, -23.0], [5.5, -26.0]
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

      const flameHalo = this.createGlowHalo(0xffaa33, 1.05);
      flameHalo.position.y = 0.2;
      flGroup.add(flameHalo);

      dockGroup.add(flGroup);
      this.floatingLanterns.push({ group: flGroup, phase: lIdx * 1.4 });
    });

    // 8. Sculpted Sea Torii (Itsukushima-style), Crimson Sun & Iconic Volcanic Mt. Fuji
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

    const sunCanvas = document.createElement('canvas');
    sunCanvas.width = 128;
    sunCanvas.height = 128;
    const suctx = sunCanvas.getContext('2d');
    const sGrad = suctx.createRadialGradient(64, 64, 12, 64, 64, 62);
    sGrad.addColorStop(0, '#ff593a');
    sGrad.addColorStop(0.65, '#d61c34');
    sGrad.addColorStop(0.75, 'rgba(200, 16, 46, 0.45)');
    sGrad.addColorStop(1, 'rgba(200, 16, 46, 0)');
    suctx.fillStyle = sGrad;
    suctx.fillRect(0, 0, 128, 128);

    const sunSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(sunCanvas), transparent: true, opacity: 0.96 }));
    sunSprite.position.set(0, 11.2, -36);
    sunSprite.scale.set(20, 20, 1);
    seaToriiGroup.add(sunSprite);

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
    this.addBoxCollider(2.7, -84.5, 0.85, 2.7, 0.2, 2.8);
    this.addCircleCollider(1.65, -91.8, 0.26, 0.5, 2.5);
    this.scene.add(dockGroup);
  }

  /* ============================================
     CONNECT ME // 結・連絡船 (Single Moored Master Vessel)
     Dedicated communications vessel moored at the contact pier
     with 4 tactile in-world stations: Email, GitHub, LinkedIn, Resume
     ============================================ */
  buildConnectBoat(dockGroup) {
    const boatGroup = new THREE.Group();
    // Position boat moored on the right side of the pier (pier width is 3.6m, from x=-1.8 to x=+1.8)
    boatGroup.position.set(2.7, 0.30, -6.5);
    dockGroup.add(boatGroup);
    this.connectBoat = boatGroup;
    this.origamiBoat = boatGroup; // Backwards-compat reference

    const hullWoodMat = this.createToonMat({
      color: 0xffffff,
      map: this.getCartoonWoodTexture('cedar')
    });

    const darkWoodMat = this.createToonMat({
      color: 0xffffff,
      map: this.getCartoonWoodTexture('dark')
    });

    const vermilionBoatMat = this.createToonMat({
      color: 0xffffff,
      map: this.getCartoonWoodTexture('vermilion')
    });

    const brassMat = this.createToonMat({
      color: 0xd4af37
    });

    const ropeMat = this.createToonMat({
      color: 0xc4a36e
    });

    // Helper for canvas rounded rectangles
    const drawRoundRect = (ctx, x, y, w, h, r) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    };

    // -------------------------------------------------------------
    // 1. BOAT HULL (Wasen 和船 - Japanese Traditional Wooden Skiff)
    // -------------------------------------------------------------
    // Flat bottom planks (keel floor)
    const floorGeo = new THREE.BoxGeometry(1.35, 0.08, 4.0);
    const floorMesh = new THREE.Mesh(floorGeo, hullWoodMat);
    floorMesh.position.set(0, 0.04, 0);
    floorMesh.receiveShadow = true;
    this.addCartoonOutline(floorMesh, 0.018);
    boatGroup.add(floorMesh);

    // Upswept Bow Bottom (Forward toward -Z / Mt. Fuji)
    const bowFloorGeo = new THREE.BoxGeometry(1.15, 0.08, 1.2);
    const bowFloorMesh = new THREE.Mesh(bowFloorGeo, hullWoodMat);
    bowFloorMesh.position.set(0, 0.16, -2.4);
    bowFloorMesh.rotation.x = -0.22;
    boatGroup.add(bowFloorMesh);

    // Upswept Stern Bottom (Aft toward +Z)
    const sternFloorGeo = new THREE.BoxGeometry(1.25, 0.08, 0.8);
    const sternFloorMesh = new THREE.Mesh(sternFloorGeo, hullWoodMat);
    sternFloorMesh.position.set(0, 0.10, 2.2);
    sternFloorMesh.rotation.x = 0.16;
    boatGroup.add(sternFloorMesh);

    // Port Gunwale (Facing the Pier, local x = -0.68)
    const portSideGeo = new THREE.BoxGeometry(0.08, 0.40, 4.4);
    const portSide = new THREE.Mesh(portSideGeo, hullWoodMat);
    portSide.position.set(-0.68, 0.26, 0);
    portSide.rotation.z = -0.12;
    boatGroup.add(portSide);

    const portRailGeo = new THREE.BoxGeometry(0.14, 0.06, 4.7);
    const portRail = new THREE.Mesh(portRailGeo, darkWoodMat);
    portRail.position.set(-0.72, 0.48, 0);
    this.addCartoonOutline(portRail, 0.018);
    boatGroup.add(portRail);

    // Starboard Gunwale (Facing open water, local x = +0.68)
    const stbdSideGeo = new THREE.BoxGeometry(0.08, 0.40, 4.4);
    const stbdSide = new THREE.Mesh(stbdSideGeo, hullWoodMat);
    stbdSide.position.set(0.68, 0.26, 0);
    stbdSide.rotation.z = 0.12;
    boatGroup.add(stbdSide);

    const stbdRailGeo = new THREE.BoxGeometry(0.14, 0.06, 4.7);
    const stbdRail = new THREE.Mesh(stbdRailGeo, darkWoodMat);
    stbdRail.position.set(0.72, 0.48, 0);
    this.addCartoonOutline(stbdRail, 0.018);
    boatGroup.add(stbdRail);

    // Bow Prow / Stem Post (Miyata)
    const prowPostGeo = new THREE.CylinderGeometry(0.05, 0.10, 0.85, 4);
    const prowPost = new THREE.Mesh(prowPostGeo, darkWoodMat);
    prowPost.position.set(0, 0.46, -2.85);
    prowPost.rotation.x = -0.38;
    this.addCartoonOutline(prowPost, 0.016);
    boatGroup.add(prowPost);

    // Bow Foredeck Cover
    const foreDeckGeo = new THREE.BoxGeometry(1.05, 0.06, 0.9);
    const foreDeck = new THREE.Mesh(foreDeckGeo, darkWoodMat);
    foreDeck.position.set(0, 0.42, -2.3);
    this.addCartoonOutline(foreDeck, 0.016);
    boatGroup.add(foreDeck);

    // Stern Transom Board
    const transomGeo = new THREE.BoxGeometry(1.32, 0.44, 0.08);
    const transom = new THREE.Mesh(transomGeo, darkWoodMat);
    transom.position.set(0, 0.32, 2.5);
    this.addCartoonOutline(transom, 0.016);
    boatGroup.add(transom);

    // Woven Crimson Ceremonial Deck Runner Carpet inside Hull
    const deckCarpet = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.025, 3.2), vermilionBoatMat);
    deckCarpet.position.set(0, 0.105, 0);
    boatGroup.add(deckCarpet);

    // Traditional Sculling Oar (Ro 櫓) at stern
    const oarShaftGeo = new THREE.CylinderGeometry(0.032, 0.045, 2.2, 8);
    const oarShaft = new THREE.Mesh(oarShaftGeo, hullWoodMat);
    oarShaft.position.set(0.28, 0.20, 3.1);
    oarShaft.rotation.x = 0.62;
    oarShaft.rotation.y = 0.18;
    this.addCartoonOutline(oarShaft, 0.014);
    boatGroup.add(oarShaft);

    const oarBladeGeo = new THREE.BoxGeometry(0.16, 0.02, 0.9);
    const oarBlade = new THREE.Mesh(oarBladeGeo, darkWoodMat);
    oarBlade.position.set(0.44, -0.22, 3.75);
    oarBlade.rotation.x = 0.62;
    oarBlade.rotation.y = 0.18;
    this.addCartoonOutline(oarBlade, 0.014);
    boatGroup.add(oarBlade);

    // Structural Crossbeams (Kawara)
    [-1.7, -0.6, 0.6, 1.7].forEach(bz => {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.06, 0.12), darkWoodMat);
      beam.position.set(0, 0.32, bz);
      boatGroup.add(beam);
    });

    // Deck Floorboards running fore to aft
    for (let dx = -0.48; dx <= 0.48; dx += 0.24) {
      const board = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 3.8), hullWoodMat);
      board.position.set(dx, 0.08, 0);
      boatGroup.add(board);
    }

    // Mooring Cleats on boat gunwale
    [-1.8, 1.8].forEach(cz => {
      const cleatMesh = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.06), brassMat);
      cleatMesh.position.set(-0.72, 0.52, cz);
      boatGroup.add(cleatMesh);
    });

    // Hemp Mooring Ropes Tethering Boat to the Pier
    const fRopeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.72, 0.52, -1.8),
      new THREE.Vector3(-0.92, 0.44, -1.8),
      new THREE.Vector3(-1.10, 0.58, -1.5)
    ]);
    const fRopeMesh = new THREE.Mesh(new THREE.TubeGeometry(fRopeCurve, 10, 0.025, 6, false), ropeMat);
    boatGroup.add(fRopeMesh);

    const rRopeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.72, 0.52, 1.8),
      new THREE.Vector3(-0.92, 0.44, 1.8),
      new THREE.Vector3(-1.10, 0.58, 1.5)
    ]);
    const rRopeMesh = new THREE.Mesh(new THREE.TubeGeometry(rRopeCurve, 10, 0.025, 6, false), ropeMat);
    boatGroup.add(rRopeMesh);

    // -------------------------------------------------------------
    // 2. GOLD-INLAID HULL NAMEPLATE: "CONNECT ME"
    // -------------------------------------------------------------
    const npCanvas = document.createElement('canvas');
    npCanvas.width = 512;
    npCanvas.height = 128;
    const npctx = npCanvas.getContext('2d');
    npctx.fillStyle = '#12100e';
    npctx.fillRect(0, 0, 512, 128);
    // Gold ornamental frame
    npctx.strokeStyle = '#d4af37';
    npctx.lineWidth = 4;
    npctx.strokeRect(6, 6, 500, 116);
    npctx.strokeStyle = '#92722b';
    npctx.lineWidth = 1.5;
    npctx.strokeRect(12, 12, 488, 104);
    // Text
    npctx.fillStyle = '#f59e0b';
    npctx.font = 'bold 44px "Cinzel", "Times New Roman", serif';
    npctx.textAlign = 'center';
    npctx.shadowColor = 'rgba(245, 158, 11, 0.6)';
    npctx.shadowBlur = 10;
    npctx.fillText('CONNECT ME', 256, 58);
    npctx.shadowBlur = 0;
    npctx.fillStyle = '#d4af37';
    npctx.font = 'bold 20px monospace';
    npctx.fillText('結・連絡船 // DISPATCH VESSEL', 256, 96);

    const npTexture = new THREE.CanvasTexture(npCanvas);
    const npMat = new THREE.MeshBasicMaterial({ map: npTexture });
    const nameplate = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 0.32), npMat);
    nameplate.position.set(-0.76, 0.34, 0);
    nameplate.rotation.y = -Math.PI / 2;
    boatGroup.add(nameplate);

    // -------------------------------------------------------------
    // 3. MAST & HERO "CONNECT ME" SAIL
    // -------------------------------------------------------------
    const mastGeo = new THREE.CylinderGeometry(0.065, 0.085, 3.5, 12);
    const mast = new THREE.Mesh(mastGeo, darkWoodMat);
    mast.position.set(0, 1.82, -0.6);
    this.addCartoonOutline(mast, 0.018);
    boatGroup.add(mast);

    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.18, 8), brassMat);
    collar.position.set(0, 0.28, -0.6);
    boatGroup.add(collar);

    // Yardarm (Upper cross spar)
    const yardGeo = new THREE.CylinderGeometry(0.038, 0.038, 2.3, 8);
    const yard = new THREE.Mesh(yardGeo, darkWoodMat);
    yard.position.set(0, 3.25, -0.6);
    yard.rotation.y = -0.42;
    yard.rotation.z = Math.PI / 2;
    this.addCartoonOutline(yard, 0.014);
    boatGroup.add(yard);

    // Lower Boom Spar
    const boomGeo = new THREE.CylinderGeometry(0.034, 0.034, 2.2, 8);
    const boom = new THREE.Mesh(boomGeo, darkWoodMat);
    boom.position.set(0, 1.25, -0.6);
    boom.rotation.y = -0.42;
    boom.rotation.z = Math.PI / 2;
    this.addCartoonOutline(boom, 0.014);
    boatGroup.add(boom);

    // High-Resolution "CONNECT ME" Sail Canvas Texture
    const sailCanvas = document.createElement('canvas');
    sailCanvas.width = 1024;
    sailCanvas.height = 1024;
    const sctx = sailCanvas.getContext('2d');

    // Ivory washi canvas background
    sctx.fillStyle = '#fbf8f0';
    sctx.fillRect(0, 0, 1024, 1024);

    // Woven paper fiber lines
    sctx.strokeStyle = 'rgba(215, 200, 180, 0.35)';
    sctx.lineWidth = 1;
    for (let y = 0; y < 1024; y += 8) {
      sctx.beginPath();
      sctx.moveTo(0, y);
      sctx.lineTo(1024, y);
      sctx.stroke();
    }
    for (let x = 0; x < 1024; x += 16) {
      sctx.beginPath();
      sctx.moveTo(x, 0);
      sctx.lineTo(x, 1024);
      sctx.stroke();
    }

    // Outer vermilion border
    sctx.strokeStyle = '#b91c1c';
    sctx.lineWidth = 10;
    sctx.strokeRect(24, 24, 976, 976);
    sctx.strokeStyle = '#7f1d1d';
    sctx.lineWidth = 3;
    sctx.strokeRect(40, 40, 944, 944);

    // Top Atelier Banner
    sctx.fillStyle = '#991b1b';
    sctx.font = 'bold 24px monospace';
    sctx.textAlign = 'center';
    sctx.fillText('★  ATELIER NIHAR MEHAKARE  ★', 512, 125);

    // Big Bold Title: CONNECT ME
    sctx.fillStyle = '#1c1917';
    sctx.font = '900 84px "Cinzel", "Georgia", serif';
    sctx.shadowColor = 'rgba(185, 28, 28, 0.4)';
    sctx.shadowBlur = 12;
    sctx.fillText('CONNECT ME', 512, 250);
    sctx.shadowBlur = 0;

    // Japanese Subtitle: 結 ・ 連 絡 船
    sctx.fillStyle = '#b91c1c';
    sctx.font = 'bold 48px "Noto Serif JP", serif';
    sctx.fillText('結 ・ 連 絡 船', 512, 330);

    // Dividing Brush Stroke Line
    sctx.fillStyle = '#d4af37';
    sctx.fillRect(212, 370, 600, 4);
    sctx.beginPath();
    sctx.arc(512, 372, 9, 0, Math.PI * 2);
    sctx.fillStyle = '#b91c1c';
    sctx.fill();

    // Subtitle & Purpose
    sctx.fillStyle = '#292524';
    sctx.font = 'bold 28px monospace';
    sctx.fillText('OFFICIAL DISPATCH & COMMUNICATIONS', 512, 425);

    sctx.fillStyle = '#57534e';
    sctx.font = '22px sans-serif';
    sctx.fillText('Click any station on deck or this vessel to open connection channels', 512, 475);

    // 4 Channel Badges on Sail
    const badges = [
      { text: '✉ EMAIL', sub: 'Direct Message', col: '#e11d48', x: 210, y: 600 },
      { text: '🐙 GITHUB', sub: '@nhr-09 (15+ Repos)', col: '#06b6d4', x: 410, y: 600 },
      { text: '💼 LINKEDIN', sub: 'Professional Network', col: '#0284c7', x: 610, y: 600 },
      { text: '📜 RESUME', sub: 'Official CV Dossier', col: '#d97706', x: 810, y: 600 }
    ];

    badges.forEach(b => {
      sctx.fillStyle = '#1c1917';
      drawRoundRect(sctx, b.x - 85, b.y - 45, 170, 95, 12);
      sctx.fill();
      sctx.strokeStyle = b.col;
      sctx.lineWidth = 3;
      sctx.stroke();

      sctx.fillStyle = b.col;
      sctx.font = 'bold 22px monospace';
      sctx.fillText(b.text, b.x, b.y - 12);

      sctx.fillStyle = '#e2e8f0';
      sctx.font = '13px monospace';
      sctx.fillText(b.sub, b.x, b.y + 18);

      sctx.fillStyle = b.col;
      sctx.font = 'bold 12px monospace';
      sctx.fillText('[ CLICK ON DECK ]', b.x, b.y + 36);
    });

    // Hanko Artist Seal Stamp (Red square seal)
    sctx.fillStyle = '#dc2626';
    sctx.fillRect(860, 840, 90, 90);
    sctx.strokeStyle = '#ffffff';
    sctx.lineWidth = 3;
    sctx.strokeRect(866, 846, 78, 78);
    sctx.fillStyle = '#ffffff';
    sctx.font = 'bold 36px "Noto Serif JP", serif';
    sctx.fillText('結', 905, 902);

    const sailTexture = new THREE.CanvasTexture(sailCanvas);
    const sailMat = this.createToonMat({
      map: sailTexture,
      side: THREE.DoubleSide
    });

    // Create sail mesh with subtle billowing curve
    const sailGeo = new THREE.PlaneGeometry(2.1, 2.0, 16, 16);
    const posAttr = sailGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const u = (posAttr.getX(i) / 2.1) + 0.5;
      const v = (posAttr.getY(i) / 2.0) + 0.5;
      const curve = Math.sin(u * Math.PI) * Math.sin(v * Math.PI) * 0.16;
      posAttr.setZ(i, curve);
    }
    sailGeo.computeVertexNormals();

    const sail = new THREE.Mesh(sailGeo, sailMat);
    sail.position.set(0, 2.25, -0.6);
    sail.rotation.y = -0.42;
    boatGroup.add(sail);

    // Rigging cords from masthead to sides
    [[-0.68, 0], [0.68, 0], [0, 2.3]].forEach(([rx, rz]) => {
      const rigCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 3.45, -0.6),
        new THREE.Vector3(rx, 0.48, rz)
      ]);
      const rig = new THREE.Mesh(new THREE.TubeGeometry(rigCurve, 8, 0.012, 4, false), ropeMat);
      boatGroup.add(rig);
    });

    // -------------------------------------------------------------
    // 4. STERN AMBER MARITIME LANTERN
    // -------------------------------------------------------------
    const davitGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.8, 8);
    const davit = new THREE.Mesh(davitGeo, darkWoodMat);
    davit.position.set(0, 0.72, 2.35);
    this.addCartoonOutline(davit, 0.014);
    boatGroup.add(davit);

    const boatLantern = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.32, 8), brassMat);
    boatLantern.position.set(0, 1.15, 2.35);
    this.addCartoonOutline(boatLantern, 0.015);
    boatGroup.add(boatLantern);

    const boatLanternHalo = this.createGlowHalo(0xffaa33, 1.05, 0.45);
    boatLanternHalo.position.set(0, 1.15, 2.35);
    boatGroup.add(boatLanternHalo);

    const boatLanternLight = new THREE.PointLight(0xffa834, 1.6, 9, 1.5);
    boatLanternLight.position.set(0, 1.15, 2.35);
    boatGroup.add(boatLanternLight);
    this.candleLights.push(boatLanternLight);

    // -------------------------------------------------------------
    // 5. HELPER: CREATE INTERACTIVE DECK STATION PLAQUE
    // -------------------------------------------------------------
    const createDeckPlaque = (title, sub, detail, cta, borderColor) => {
      const pCanvas = document.createElement('canvas');
      pCanvas.width = 512;
      pCanvas.height = 256;
      const pctx = pCanvas.getContext('2d');

      // Deep dark lacquer background
      pctx.fillStyle = '#0f1117';
      pctx.fillRect(0, 0, 512, 256);

      // Glowing border
      pctx.strokeStyle = borderColor;
      pctx.lineWidth = 5;
      pctx.strokeRect(8, 8, 496, 240);
      pctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      pctx.lineWidth = 1.5;
      pctx.strokeRect(16, 16, 480, 224);

      // Title
      pctx.fillStyle = borderColor;
      pctx.font = 'bold 36px "Cinzel", "Georgia", serif';
      pctx.textAlign = 'center';
      pctx.shadowColor = borderColor;
      pctx.shadowBlur = 8;
      pctx.fillText(title, 256, 68);
      pctx.shadowBlur = 0;

      // Subtitle
      pctx.fillStyle = '#ffffff';
      pctx.font = 'bold 26px monospace';
      pctx.fillText(sub, 256, 120);

      // Detail
      pctx.fillStyle = '#94a3b8';
      pctx.font = '18px sans-serif';
      pctx.fillText(detail, 256, 164);

      // CTA Button
      pctx.fillStyle = borderColor;
      pctx.font = 'bold 22px monospace';
      pctx.fillText(`[ ${cta} ]`, 256, 212);

      const texture = new THREE.CanvasTexture(pCanvas);
      const plaqueMat = new THREE.MeshBasicMaterial({ map: texture });
      const plaque = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.24), plaqueMat);

      // Miniature wooden easel backing
      const easel = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.26, 0.04), darkWoodMat);
      easel.position.z = -0.022;
      this.addCartoonOutline(easel, 0.012);
      plaque.add(easel);

      return plaque;
    };

    // -------------------------------------------------------------
    // STATION 1 (AFT DECK): ✉ DIRECT MESSAGE / EMAIL (連絡)
    // -------------------------------------------------------------
    const emailStation = new THREE.Group();
    emailStation.position.set(0, 0.12, 1.4);
    boatGroup.add(emailStation);

    // Letter dispatch chest with brass corners
    const chestGeo = new THREE.BoxGeometry(0.38, 0.22, 0.30);
    const chest = new THREE.Mesh(chestGeo, darkWoodMat);
    chest.position.set(0.18, 0.11, 0);
    this.addCartoonOutline(chest, 0.014);
    emailStation.add(chest);

    const chestLid = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.38, 8, 1, false, 0, Math.PI), darkWoodMat);
    chestLid.rotation.z = Math.PI / 2;
    chestLid.position.set(0.18, 0.22, 0);
    emailStation.add(chestLid);

    // Crimson wax seal & folded parchment letter
    const letter = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.02, 0.16), new THREE.MeshStandardMaterial({ color: 0xfffbf0, roughness: 0.9 }));
    letter.position.set(0.18, 0.24, 0);
    emailStation.add(letter);

    const waxSeal = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.015, 8), new THREE.MeshStandardMaterial({ color: 0xe11d48, roughness: 0.4 }));
    waxSeal.position.set(0.18, 0.255, 0);
    emailStation.add(waxSeal);

    // Email Plaque on Port side facing pier
    const emailPlaque = createDeckPlaque('✉ EMAIL', 'niharmehakare@gmail.com', 'Direct Message & Collaboration', 'CLICK TO WRITE ↗', '#f43f5e');
    emailPlaque.position.set(-0.25, 0.42, 0);
    emailPlaque.rotation.y = -Math.PI / 2;
    emailPlaque.rotation.x = -0.32;
    emailStation.add(emailPlaque);

    const emailHalo = this.createGlowHalo(0xf43f5e, 0.7, 0.45);
    emailHalo.position.set(-0.1, 0.45, 0);
    emailStation.add(emailHalo);

    const emailData = {
      targetChapter: 'contact',
      targetAction: 'email',
      label: '✉ EMAIL: Send Direct Message (niharmehakare@gmail.com)'
    };
    emailStation.userData = emailData;
    emailPlaque.userData = emailData;
    chest.userData = emailData;
    letter.userData = emailData;
    this.clickableObjects.push(emailPlaque, chest, letter);

    // -------------------------------------------------------------
    // STATION 2 (MID-AFT DECK): 🐙 GITHUB REPOSITORY VAULT (開発倉庫)
    // -------------------------------------------------------------
    const githubStation = new THREE.Group();
    githubStation.position.set(0, 0.12, 0.45);
    boatGroup.add(githubStation);

    // Carved dark stone pedestal
    const ghPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.32, 8), this.createToonMat({ color: 0x263448 }));
    ghPedestal.position.set(0.18, 0.16, 0);
    this.addCartoonOutline(ghPedestal, 0.014);
    githubStation.add(ghPedestal);

    // Armillary sphere with brass rings
    [0.15, 0.12, 0.09].forEach((rad, idx) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.015, 6, 16), brassMat);
      ring.position.set(0.18, 0.40, 0);
      ring.rotation.x = idx * 0.7;
      ring.rotation.y = idx * 0.9;
      githubStation.add(ring);
    });

    // Glowing cyan core crystal
    const ghCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.065), new THREE.MeshBasicMaterial({ color: 0x06b6d4 }));
    ghCore.position.set(0.18, 0.40, 0);
    githubStation.add(ghCore);

    // GitHub Plaque on Port side facing pier
    const ghPlaque = createDeckPlaque('🐙 GITHUB', '@nhr-09', '15+ Public Repositories & Code', 'VIEW REPOSITORIES ↗', '#06b6d4');
    ghPlaque.position.set(-0.25, 0.42, 0);
    ghPlaque.rotation.y = -Math.PI / 2;
    ghPlaque.rotation.x = -0.32;
    githubStation.add(ghPlaque);

    const ghHalo = this.createGlowHalo(0x06b6d4, 0.7, 0.45);
    ghHalo.position.set(-0.1, 0.45, 0);
    githubStation.add(ghHalo);

    const ghData = {
      targetChapter: 'contact',
      targetAction: 'github',
      label: '🐙 GITHUB: Explore 15+ Repositories (@nhr-09)'
    };
    githubStation.userData = ghData;
    ghPlaque.userData = ghData;
    ghPedestal.userData = ghData;
    ghCore.userData = ghData;
    this.clickableObjects.push(ghPlaque, ghPedestal, ghCore);

    // -------------------------------------------------------------
    // STATION 3 (MID-FORE DECK): 💼 LINKEDIN PROFESSIONAL NETWORK (人脈)
    // -------------------------------------------------------------
    const linkedinStation = new THREE.Group();
    linkedinStation.position.set(0, 0.12, -0.65);
    boatGroup.add(linkedinStation);

    // Polished brass pedestal post
    const liPost = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.14, 0.36, 10), brassMat);
    liPost.position.set(0.18, 0.18, 0);
    this.addCartoonOutline(liPost, 0.014);
    linkedinStation.add(liPost);

    // Perched metallic origami crane in electric sapphire blue
    const cranePerchMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      metalness: 0.75,
      roughness: 0.25
    });
    const craneGroup = new THREE.Group();
    craneGroup.position.set(0.18, 0.44, 0);
    craneGroup.rotation.y = -Math.PI / 4;

    const craneBody = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.32, 4), cranePerchMat);
    craneBody.rotation.x = Math.PI / 3;
    craneGroup.add(craneBody);

    [-0.15, 0.15].forEach(wx => {
      const wing = new THREE.Mesh(new THREE.BufferGeometry(), cranePerchMat);
      const wVerts = new Float32Array([
        0, 0, 0,
        wx, 0.14, -0.08,
        0, 0, -0.22
      ]);
      wing.geometry.setAttribute('position', new THREE.BufferAttribute(wVerts, 3));
      craneGroup.add(wing);
    });
    linkedinStation.add(craneGroup);
    this.origamiCrane = craneGroup;

    // LinkedIn Plaque on Port side facing pier
    const liPlaque = createDeckPlaque('💼 LINKEDIN', 'in/nihar-mehakare', 'Professional Network & Experience', 'CONNECT WITH ME ↗', '#38bdf8');
    liPlaque.position.set(-0.25, 0.42, 0);
    liPlaque.rotation.y = -Math.PI / 2;
    liPlaque.rotation.x = -0.32;
    linkedinStation.add(liPlaque);

    const liHalo = this.createGlowHalo(0x0284c7, 0.7, 0.45);
    liHalo.position.set(-0.1, 0.45, 0);
    linkedinStation.add(liHalo);

    const liData = {
      targetChapter: 'contact',
      targetAction: 'linkedin',
      label: '💼 LINKEDIN: Connect with Nihar Mehakare'
    };
    linkedinStation.userData = liData;
    liPlaque.userData = liData;
    craneBody.userData = liData;
    liPost.userData = liData;
    this.clickableObjects.push(liPlaque, craneBody, liPost);

    // -------------------------------------------------------------
    // STATION 4 (FORE DECK): 📜 OFFICIAL RESUME / CV ARCHIVE (履歴書)
    // -------------------------------------------------------------
    const resumeStation = new THREE.Group();
    resumeStation.position.set(0, 0.12, -1.65);
    boatGroup.add(resumeStation);

    // Curved ceremonial wooden scroll cradle (Makimono-kake)
    const standMat = new THREE.MeshStandardMaterial({ color: 0x221a14, roughness: 0.8 });
    const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.05, 0.22), standMat);
    standBase.position.set(0.18, 0.06, 0);
    resumeStation.add(standBase);

    [-0.16, 0.16].forEach(sx => {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.18), standMat);
      arm.position.set(0.18 + sx, 0.17, 0);
      resumeStation.add(arm);
    });

    // High-gloss black lacquer canister (巻物筒 - Makimono Tsutsu) with gold inlays
    const scrollTubeMat = new THREE.MeshStandardMaterial({
      color: 0x100e0c,
      roughness: 0.15,
      metalness: 0.4
    });
    const scrollTube = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.65, 16), scrollTubeMat);
    scrollTube.rotation.z = Math.PI / 2;
    scrollTube.position.set(0.18, 0.26, 0);
    this.addCartoonOutline(scrollTube, 0.012);
    resumeStation.add(scrollTube);

    // Gold-leaf caps on tube ends
    [-0.33, 0.33].forEach(cx => {
      const tubeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.05, 16), brassMat);
      tubeCap.rotation.z = Math.PI / 2;
      tubeCap.position.set(0.18 + cx, 0.26, 0);
      resumeStation.add(tubeCap);
    });

    // Crimson silk cord & golden tassel
    const cordMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.6 });
    const cord = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 6, 16), cordMat);
    cord.rotation.y = Math.PI / 2;
    cord.position.set(0.18, 0.26, 0);
    resumeStation.add(cord);

    const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.12, 6), new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.5 }));
    tassel.position.set(0.18, 0.18, 0.07);
    resumeStation.add(tassel);

    // Resume Plaque on Port side facing pier
    const cvPlaque = createDeckPlaque('📜 RESUME // CV', 'Official Dossier', 'VIT Pune • AI / Distributed Systems', 'DOWNLOAD CV [PDF] ↓', '#f59e0b');
    cvPlaque.position.set(-0.25, 0.42, 0);
    cvPlaque.rotation.y = -Math.PI / 2;
    cvPlaque.rotation.x = -0.32;
    resumeStation.add(cvPlaque);

    const cvHalo = this.createGlowHalo(0xf59e0b, 0.7, 0.45);
    cvHalo.position.set(-0.1, 0.45, 0);
    resumeStation.add(cvHalo);

    const cvData = {
      targetChapter: 'contact',
      targetAction: 'resume',
      label: '📜 RESUME: Download Official Curriculum Vitae (PDF)'
    };
    resumeStation.userData = cvData;
    cvPlaque.userData = cvData;
    scrollTube.userData = cvData;
    standBase.userData = cvData;
    this.clickableObjects.push(cvPlaque, scrollTube, standBase);

    // -------------------------------------------------------------
    // MASTER BOAT INTERACTION (Clicking Hull, Sail, or Mast)
    // -------------------------------------------------------------
    const masterBoatData = {
      targetChapter: 'contact',
      targetProject: 'connect_boat',
      label: '⛵ BOAT: "CONNECT ME" (Click to View All Channels)'
    };
    boatGroup.userData = masterBoatData;
    floorMesh.userData = masterBoatData;
    bowFloorMesh.userData = masterBoatData;
    portRail.userData = masterBoatData;
    stbdRail.userData = masterBoatData;
    mast.userData = masterBoatData;
    sail.userData = masterBoatData;
    nameplate.userData = masterBoatData;
    this.clickableObjects.push(floorMesh, bowFloorMesh, portRail, stbdRail, mast, sail, nameplate);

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
        if (icon) icon.textContent = '☀️';
        if (label) label.textContent = 'DAY';
      } else if (mode === 'dusk') {
        if (icon) icon.textContent = '🌇';
        if (label) label.textContent = 'DUSK';
      } else if (mode === 'night') {
        if (icon) icon.textContent = '🌙';
        if (label) label.textContent = 'NIGHT';
      }
    }

    if (mode === 'day') {
      this.scene.fog.color.setHex(0xf6ede0);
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
      this.scene.fog.color.setHex(0xe8c8a8);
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
      this.scene.fog.color.setHex(0x121724);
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
  showDiegeticInspection(targetChapter, targetProject) {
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
        seal: '構', code: 'PRJ_01 // AST ENGINE',
        title: 'ARCHITECH KNOWLEDGE GRAPH',
        desc: 'Automated abstract syntax tree extraction with recursive sub-graph query optimization in Python & Neo4j.',
        metrics: [
          { val: '60 FPS', lbl: 'Graph Latency' },
          { val: '1,420', lbl: 'AST Nodes' },
          { val: 'Neo4j', lbl: 'Storage Engine' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playTerminalBeep();
          alert('⚡ ARCHITECH: AST Knowledge Graph nodes verified. Query response: 12ms // Status: 200 OK');
        }
      },
      eventix: {
        seal: '券', code: 'PRJ_02 // SOLANA PROTOCOL',
        title: 'EVENTIX DECENTRALIZED TICKETING',
        desc: 'Dynamic bonding curve ticketing protocol on Solana Devnet with anti-scalping cryptographic verification.',
        metrics: [
          { val: '400ms', lbl: 'Finality Time' },
          { val: 'Anchor', lbl: 'Framework' },
          { val: '0.001 SOL', lbl: 'Gas Fee' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playTerminalBeep();
          alert('⚡ EVENTIX: Anchor devnet connection established. Signature hash valid.');
        }
      },
      agrisaksham: {
        seal: '農', code: 'PRJ_03 // VISION AI',
        title: 'AGRISAKSHAM CROP PATHOLOGY',
        desc: 'Edge-optimized YOLOv8 diagnostic computer vision model classifying crop blight with 98.4% precision.',
        metrics: [
          { val: '98.4%', lbl: 'Detection Precision' },
          { val: '14ms', lbl: 'Inference Latency' },
          { val: 'YOLOv8', lbl: 'Neural Backbone' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playTerminalBeep();
          alert('⚡ AGRISAKSHAM: YOLOv8 inference pipeline active. Confidence: 98.4% OK');
        }
      },
      agentswarm: {
        seal: '群', code: 'PRJ_04 // MULTI-AGENT',
        title: 'AUTONOMOUS REASONING SWARM',
        desc: 'Multi-agent orchestration ring coordinating LangGraph tasks with Groq Llama 3 high-throughput inference.',
        metrics: [
          { val: '750 tps', lbl: 'Groq Token Stream' },
          { val: '4 Agents', lbl: 'Consensus Ring' },
          { val: 'LangGraph', lbl: 'State Engine' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playTerminalBeep();
          alert('⚡ AGENT SWARM: Consensus verified across 4 worker agents.');
        }
      },
      drift_bottle: {
        seal: '心', code: 'DISPATCH // 漂流瓶',
        title: 'FOUNDER DRIFT BOTTLE DISPATCH',
        desc: '“To construct artificial intelligence is to carve water with stone—it demands reverence for fundamental laws and the courage to engineer without precedent.”',
        metrics: [
          { val: 'AI Vanguard', lbl: 'Core Thesis' },
          { val: 'Autonomous', lbl: 'Agent Swarms' },
          { val: 'Pune / Global', lbl: 'Station' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playPaperRustle();
          alert('📜 Drift Bottle: Dispatch received from Nihar Mehakare: "Let us build systems that expand human potential."');
        }
      },
      tea_hearth: {
        seal: '茶', code: 'IRORI // 囲炉裏',
        title: 'TRADITIONAL ZEN TEA HEARTH',
        desc: 'Simmering cast-iron Tetsubin kettle over volcanic ash embers. A moment of quiet reflection amidst recursive compilation.',
        metrics: [
          { val: 'Uji Matcha', lbl: 'Ceremonial' },
          { val: 'Cast Iron', lbl: 'Tetsubin' },
          { val: 'Charcoal', lbl: 'Binchōtan' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playKettleSizzle();
          alert('🍵 A bowl of freshly whisked ceremonial matcha has been served. "虚心坦懐" (Open heart, clear mind).');
        }
      },
      about_skills: {
        seal: '技', code: 'SKILLS // 技能目録',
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
        seal: '学', code: 'ACADEMICS // 学歴',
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
        seal: '導', code: 'LEADERSHIP // 統率',
        title: 'ENGINEERING LEADERSHIP & MANIFESTO',
        desc: 'Directing AI engineering teams, mentoring developer cohorts, and architecting solutions recognized at Smart India Hackathon.',
        metrics: [
          { val: 'SIH Finalist', lbl: 'National Rank' },
          { val: 'AI Team Lead', lbl: 'Industry Role' },
          { val: 'CSM Head', lbl: 'Coding Club' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playTempleGong(160);
          if (window.openAbout) window.openAbout('journal-sec-4');
        }
      },
      spotify_turntable: {
        seal: '音', code: 'HI-FI // 音響レコード',
        title: 'SPOTIFY HIGH-FIDELITY VINYL TURNTABLE',
        desc: 'Analog acoustic sanctuary featuring direct live sync with Nihar’s Spotify listening data, vacuum tube analog amplification, and vinyl microgrooves.',
        metrics: [
          { val: '320 kbps', lbl: 'Audio Stream' },
          { val: '14 Bands', lbl: 'Spectrum EQ' },
          { val: '33⅓ RPM', lbl: 'Platter Speed' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playVinylChord();
          if (window.openSpotifyOverlay) window.openSpotifyOverlay();
        }
      },
      gaming_arcade: {
        seal: '遊', code: 'ARCADE // 電脳筐体',
        title: 'NEO-PUNE TACTICAL ARCADE CABINET',
        desc: 'High-stress tactical FPS clutch discipline, split-second utility timing, and crisp crosshair mechanics on 240Hz esports displays.',
        metrics: [
          { val: '1,400+ hrs', lbl: 'Valorant' },
          { val: 'Ascendant 1', lbl: 'Peak Rank' },
          { val: '0.5 ms', lbl: 'Input Latency' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playArcadeChirp();
          if (window.openGamingOverlay) window.openGamingOverlay();
        }
      },
      valorant_spike: {
        seal: '核', code: 'RADIANT // スパイク',
        title: 'RADIANT SPIKE ENERGY CORE',
        desc: 'Geometric tactical defuse core forged from pure Radiant energy shards. High clutch focus and site retake precision.',
        metrics: [
          { val: '45s', lbl: 'Detonation Fuse' },
          { val: '7s', lbl: 'Defuse Window' },
          { val: 'Ascendant', lbl: 'Tier Class' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playTerminalBeep();
          alert('⚡ RADIANT CORE: Tactical defuse simulation verified. Ascendant 1 combat rating.');
        }
      },
      elden_grace: {
        seal: '祝', code: 'GRACE // 祝福の光',
        title: 'SITE OF LOST GRACE (祝福)',
        desc: '“Touch lost grace. Golden rays guide the Tarnished through punishing pattern recognition and spatial architectural bosses.”',
        metrics: [
          { val: '185 hrs', lbl: 'Playtime' },
          { val: '100%', lbl: 'Achievements' },
          { val: 'Shadow', lbl: 'Erdtree Conquered' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playGraceChime();
          alert('✨ SITE OF GRACE DISCOVERED: Rest and reflect. "Hesitation is defeat."');
        }
      },
      cyberpunk_station: {
        seal: '電', code: 'CYBER // 電脳要塞',
        title: 'CYBERPUNK 2077 SAMURAI RIG',
        desc: 'Ray-traced Night City transhumanist battlestation with liquid-cooled custom computing and holographic Samurai Oni optics.',
        metrics: [
          { val: '120 hrs', lbl: 'Night City' },
          { val: '4K HDR', lbl: 'Ray Tracing' },
          { val: 'All Endings', lbl: 'Phantom Liberty' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playArcadeChirp();
          if (window.openGamingOverlay) window.openGamingOverlay();
        }
      },
      connect_boat: {
        seal: '結', code: 'VESSEL // 連絡船',
        title: 'CONNECT ME // DISPATCH VESSEL',
        desc: 'Official communications vessel of Nihar Mehakare. Direct access to developer channels, repositories, professional network, and official credentials.',
        metrics: [
          { val: 'Direct', lbl: 'Email / Message' },
          { val: '15+ Repos', lbl: 'GitHub Vault' },
          { val: 'Open', lbl: 'Collaborations' }
        ],
        testAction: () => {
          if (this.audioEngine) this.audioEngine.playPaperRustle();
          if (window.openContact) window.openContact();
        }
      }
    };

    const data = projectData[targetProject] || {
      seal: '略', code: 'ATELIER // DOSSIER',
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
    if (this.audioEngine) this.audioEngine.playPaperRustle();
  }

  hideDiegeticInspection() {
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
      if (zoneNameEl) zoneNameEl.textContent = 'SANCTUARY GATE // 鳥居・正門';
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

      if (this.leftDoor) this.leftDoor.position.x = -1.08 - (ease * 1.6);
      if (this.rightDoor) this.rightDoor.position.x = 1.08 + (ease * 1.6);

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
        zoneName = 'SANCTUARY GATE // 鳥居・正門';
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
      const camX = THREE.MathUtils.clamp(this.playerPos.x - lookDir.x * 4.5, -51.5, 51.5);
      const camZ = THREE.MathUtils.clamp(this.playerPos.z - lookDir.z * 4.5, -91.5, 25);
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
      if (this.controls) {
        this.controls.enabled = true;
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

        const camX = THREE.MathUtils.clamp(this.playerPos.x - fwd.x * 4.5, -51.5, 51.5);
        const camZ = THREE.MathUtils.clamp(this.playerPos.z - fwd.z * 4.5, -91.5, 25);
        const camY = Math.max(this.playerPos.y + 2.35, this.getTerrainElevation(camX, camZ) + 0.65);
        this.camera.position.set(camX, camY, camZ);
        this.controls.target.set(this.playerPos.x, this.playerPos.y + 1.35, this.playerPos.z);
        this.controls.update();
      }
    } else {
      if (this.playerAvatar) this.playerAvatar.visible = false;
      if (this.renderer && !this.isMobile) {
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.35));
      }
      container.classList.remove('cinematic-3d-active');
      if (toggleBtn) toggleBtn.classList.remove('active');
      document.body.classList.remove('mode-3d-fullscreen');
      this.autoTourActive = false;
      this.hideDiegeticInspection();
      if (this.controls) {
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

  /* ============================================
     EVENT BINDINGS & USER INTERACTION
     ============================================ */
  bindEvents() {
    window.addEventListener('resize', () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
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

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
      this.normalizedMouse.x = (e.clientX / window.innerWidth) - 0.5;
      this.normalizedMouse.y = (e.clientY / window.innerHeight) - 0.5;

      // Strict Isolation: In 2D mode, NEVER show reticle or capture mouse for 3D interactions
      if (!this.isFull3DMode) {
        if (reticle) reticle.classList.remove('visible');
        if (this.canvas) this.canvas.style.cursor = 'default';
        return;
      }

      if (reticle) {
        reticle.style.left = `${e.clientX}px`;
        reticle.style.top = `${e.clientY}px`;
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

    // WASD & Arrow Key Ground Movement + ESC to exit 3D mode
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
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
      if (this.keys.hasOwnProperty(e.code)) {
        const tag = document.activeElement?.tagName;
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

      const clickMouse = new THREE.Vector2(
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
              if (this.audioEngine) this.audioEngine.playPaperRustle();
              if (window.openContact) window.openContact();
              return;
            } else if (act === 'github') {
              if (this.audioEngine) this.audioEngine.playFurinChime();
              window.open('https://github.com/nhr-09', '_blank');
              return;
            } else if (act === 'linkedin') {
              if (this.audioEngine) this.audioEngine.playFurinChime();
              window.open('https://www.linkedin.com/in/nihar-mehakare', '_blank');
              return;
            } else if (act === 'resume') {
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
            if (prj === 'elden_grace') {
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
    if (!base || !stick) return;

    let activeTouchId = null;
    let baseRect = null;
    const maxRadius = 36; // px travel distance

    const updateStick = (clientX, clientY) => {
      if (!baseRect) baseRect = base.getBoundingClientRect();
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
  }

  /* ============================================
     ARCHITECTURAL WASHI MINIMAP RADAR (境内絵図)
     ============================================ */
  toggleMinimap() {
    this.minimapActive = !this.minimapActive;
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
      this.controls.update();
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
      this.playerPos.z = THREE.MathUtils.clamp(this.playerPos.z, -91.5, 25);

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

      // 26. Waypoint Portal Energy Rings Rotation & Pulse
      for (let idx = 0; idx < this.waypointPortals.length; idx++) {
        const wp = this.waypointPortals[idx];
        wp.ring.rotation.z = time * 0.5 + idx;
        const pulse = Math.sin(time * 2.5 + idx) * 0.5 + 0.5;
        wp.ring.material.opacity = 0.4 + pulse * 0.45;
        wp.ring.scale.setScalar(0.96 + pulse * 0.08);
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
        this.valorantSpike.position.y = 1.35 + Math.sin(time * 2.2) * 0.06;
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
