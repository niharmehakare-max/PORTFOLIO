// Listening room and live Spotify polling
function initSpotify() {
  const spotifyOverlay = document.getElementById('spotify-overlay');
  const spotifyCloseBtn = document.getElementById('spotify-close');
  const spotifyReturn3dBtn = document.getElementById('spotify-return-3d');

  const recentlyPlayedList = document.getElementById('spotify-recently-played');
  const topSongsList = document.getElementById('spotify-top-songs');
  const nowPlayingBar = document.getElementById('spotify-now-playing');
  const period = document.getElementById('spotify-period');

  const LIVE_POLL_MS = 5000;
  const TOP_REFRESH_MS = 60000;

  let currentRange = 'short_term';
  let pollInterval = null;
  let trackBoundaryTimer = null;
  let inFlightFetch = null;
  let lastFetchAt = 0;
  let lastTopFetchAt = 0;
  let lastNowSig = '';
  let lastRecentSig = '';
  let lastTopSig = '';

  function trackUrl(track) {
    return track.url?.startsWith('https://open.spotify.com/') ? track.url
      : 'https://open.spotify.com/search/' + encodeURIComponent(track.title + ' ' + track.artist);
  }

  const cover = nowPlayingBar.querySelector('.now-playing-cover');
  cover.onload = () => { cover.hidden = false; };
  cover.onerror = () => { cover.hidden = true; };

  const playback = nowPlayingBar.querySelector('.playback');
  const elapsed = playback.querySelector('.elapsed');
  const duration = playback.querySelector('.duration');
  let progressTimer;

  function clock(ms) {
    return Math.floor(ms / 60000) + ':' + String(Math.floor(ms / 1000) % 60).padStart(2, '0');
  }

  // Interpolate between existing Spotify polls, including seeks on the same song.
  function syncProgress(track, isLive) {
    clearTimeout(progressTimer);
    const { progressMs, durationMs } = track;
    playback.hidden = !Number.isFinite(progressMs) || !Number.isFinite(durationMs) || durationMs <= 0;
    if (playback.hidden) {
      nowPlayingBar.style.removeProperty('--played');
      return;
    }
    const sampledAt = performance.now();
    duration.textContent = clock(durationMs);
    function tick() {
      if (document.hidden || !spotifyOverlay.classList.contains('active')) return;
      const time = Math.min(durationMs, Math.max(0, progressMs + (isLive ? performance.now() - sampledAt : 0)));
      nowPlayingBar.style.setProperty('--played', time / durationMs);
      elapsed.textContent = clock(time);
      if (isLive && time < durationMs) {
        progressTimer = setTimeout(tick, Math.min(durationMs - time, 1000 - time % 1000));
      } else if (isLive) {
        stopPlayback();
      }
    }
    tick();
  }

  function renderNowPlaying(track, isLive, isPaused) {
    const url = trackUrl(track);
    const signature = JSON.stringify([isLive, isPaused, track.title, track.artist, track.cover, url]);
    if (signature === lastNowSig) return;
    lastNowSig = signature;

    // Never leave the previous track's artwork visible while a new cover loads.
    if (cover.getAttribute('src') !== (track.cover || null)) {
      cover.hidden = true;
      if (track.cover) cover.src = track.cover;
      else cover.removeAttribute('src');
    }
    nowPlayingBar.querySelector('.record-info').href = url;
    nowPlayingBar.querySelector('.now-playing-title').textContent = track.title;
    nowPlayingBar.querySelector('.now-playing-artist').textContent = track.artist;
    nowPlayingBar.querySelector('.currently-script').textContent = isLive ? 'Now playing' : isPaused ? 'Paused' : 'Last played';
  }

  function stopPlayback() {
    if (!nowPlayingBar.classList.contains('is-live')) return;
    clearTimeout(progressTimer);
    playback.hidden = true;
    nowPlayingBar.classList.remove('is-live');
    nowPlayingBar.querySelector('.currently-script').textContent = 'Last played';
    lastNowSig = '';
  }

  function renderTracks(list, tracks) {
    list.replaceChildren(...tracks.map((item, i) => {
      const link = document.createElement('a');
      link.className = 'track-row';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.href = trackUrl(item);
      link.innerHTML = '<span class="track-no"></span><span class="track-meta"><strong></strong><span></span></span>' +
        '<small></small><span aria-hidden="true">↗</span>';
      const number = link.firstElementChild;
      number.textContent = String(i + 1).padStart(2, '0');
      if (item.cover) {
        const cover = new Image();
        cover.alt = '';
        cover.onload = () => number.replaceChildren(cover);
        cover.src = item.cover;
      }
      link.querySelector('strong').textContent = item.title;
      link.querySelector('.track-meta span').textContent = item.artist;
      link.querySelector('small').textContent = item.timeAgo || item.duration || '';
      return link;
    }));
  }

  // The original track selection doubles as a collection when live data is unavailable.
  renderTracks(recentlyPlayedList, [
    { title: 'Paranoid Android', artist: 'Radiohead' },
    { title: 'Resonance', artist: 'HOME' },
    { title: 'Midnight City', artist: 'M83' }
  ]);
  renderTracks(topSongsList, [
    { title: 'Weird Fishes / Arpeggi', artist: 'Radiohead', duration: '5:18' },
    { title: 'After Dark', artist: 'Mr. Kitty', duration: '4:17' },
    { title: 'Ylang Ylang', artist: 'FKJ', duration: '3:42' }
  ]);

  function renderTopTracks(tracks, range) {
    const sig = range + JSON.stringify(tracks);
    if (sig === lastTopSig || range !== currentRange) return;
    lastTopSig = sig;
    period.hidden = false;
    document.getElementById('side-b').hidden = true;
    document.getElementById('top-heading').textContent = 'Top tracks';
    renderTracks(topSongsList, tracks);
  }

  function shouldAutoPoll() {
    if (document.hidden) return false;
    const isOverlayOpen = Boolean(spotifyOverlay && spotifyOverlay.classList.contains('active'));
    const world = window.spatialWorld;
    return isOverlayOpen || Boolean(world?.isFull3DMode && !world.isPaused);
  }

  function scheduleBoundaryRefresh(displayInfo) {
    if (trackBoundaryTimer) {
      clearTimeout(trackBoundaryTimer);
      trackBoundaryTimer = null;
    }
    if (!displayInfo || !displayInfo.isLive || !displayInfo.durationMs) return;
    const remainingMs = displayInfo.durationMs - (displayInfo.progressMs || 0);
    if (remainingMs > 0 && remainingMs < LIVE_POLL_MS - 400) {
      trackBoundaryTimer = setTimeout(() => {
        trackBoundaryTimer = null;
        if (shouldAutoPoll()) {
          loadSpotifyLive(currentRange);
        }
      }, Math.max(850, remainingMs + 650));
    }
  }

  function loadSpotifyLive(range = currentRange, options = {}) {
    const forceRange = Boolean(options.forceRange);
    if (inFlightFetch && !forceRange) {
      return inFlightFetch;
    }

    const needTop = Boolean(
      options.forceTop ||
      forceRange ||
      !lastTopSig ||
      (Date.now() - lastTopFetchAt >= TOP_REFRESH_MS)
    );
    const liveQuery = needTop ? '' : '&live=1';

    const request = (async () => {
      try {
        const res = await fetch(`/api/spotify?range=${encodeURIComponent(range)}${liveQuery}&_t=${Date.now()}`, { cache: 'no-store' });
        if (!res.ok) return stopPlayback();
        const data = await res.json();
        if (!data?.configured) return stopPlayback();

        lastFetchAt = Date.now();
        if (needTop && data.topTracks && data.topTracks.length > 0) {
          lastTopFetchAt = lastFetchAt;
        }

        // Keep the chapter and the 3D listening room on the same song.
        const current = data.currentlyPlaying;
        const isLive = Boolean(current?.isPlaying && current.title);
        const track = current?.title ? current : data.recentlyPlayed?.[0];
        if (track?.title) {
          const displayInfo = {
            isLive,
            title: track.title,
            artist: track.artist,
            album: track.album || '',
            cover: track.cover || null,
            progressMs: isLive ? track.progressMs || 0 : 0,
            durationMs: isLive ? track.durationMs || 0 : 0,
            timeAgo: isLive ? 'Live' : track.timeAgo || (track === current ? 'Paused' : 'Recent')
          };
          window.__latestSpotifyDisplay = displayInfo;
          window.spatialWorld?.updateSpotifyDisplay?.(displayInfo);
          scheduleBoundaryRefresh(displayInfo);
          renderNowPlaying(track, isLive, !isLive && track === current);
          nowPlayingBar.classList.toggle('is-live', isLive);
          syncProgress(track, isLive);
        } else stopPlayback();

        if (data.recentlyPlayed?.length) {
          const signature = JSON.stringify(data.recentlyPlayed);
          if (signature !== lastRecentSig) {
            lastRecentSig = signature;
            document.getElementById('recent-heading').textContent = 'Recently played';
            renderTracks(recentlyPlayedList, data.recentlyPlayed);
          }
        }

        if (data.topTracks && data.topTracks.length > 0) {
          renderTopTracks(data.topTracks, range);
        }
      } catch (err) {
        stopPlayback();
        console.log('Spotify live sync:', err);
      }
    })().finally(() => {
      if (inFlightFetch === request) {
        inFlightFetch = null;
      }
    });

    inFlightFetch = request;
    return request;
  }

  function openSpotify() {
    // Close other overlays
    const allOverlays = [
      document.getElementById('about-overlay'),
      document.getElementById('projects-overlay'),
      document.getElementById('experience-overlay'),
      document.getElementById('contact-overlay'),
      document.getElementById('gaming-overlay')
    ];
    allOverlays.forEach(ol => {
      if (ol && ol.classList.contains('active')) {
        ol.classList.remove('active');
      }
    });

    if (spotifyOverlay) {
      spotifyOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      spotifyOverlay.scrollTop = 0;
      const scrollCont = document.getElementById('spotify-scroll');
      if (scrollCont) scrollCont.scrollTop = 0;
    }

    // Audio chime
    if (window.audioEngine && typeof window.audioEngine.playFurinChime === 'function') {
      window.audioEngine.playFurinChime();
    } else if (typeof window.playFurinChime === 'function') {
      window.playFurinChime();
    }

    // Load data immediately on opening
    loadSpotifyLive(currentRange, { forceTop: !lastTopSig });
    ensurePolling();
  }

  function ensurePolling() {
    if (pollInterval) return;
    pollInterval = setInterval(() => {
      if (shouldAutoPoll()) {
        loadSpotifyLive(currentRange);
      }
    }, LIVE_POLL_MS);
  }

  function closeSpotify(enter3D = false) {
    if (spotifyOverlay) {
      spotifyOverlay.classList.remove('active');
    }
    document.body.style.overflow = '';
    if (trackBoundaryTimer) {
      clearTimeout(trackBoundaryTimer);
      trackBoundaryTimer = null;
    }
    if (window.spatialWorld && (enter3D || window.spatialWorld.isFull3DMode)) {
      if (enter3D && !window.spatialWorld.isFull3DMode && typeof window.spatialWorld.toggleFull3DMode === 'function') {
        window.spatialWorld.toggleFull3DMode();
      }
      if (typeof window.spatialWorld.navigateToZone === 'function') {
        window.spatialWorld.navigateToZone('spotify');
      }
    }
  }

  // Navigation triggers (desktop nav, hero dock, mobile drawer)
  ['nav-spotify-btn', 'hero-spotify-dock-btn', 'mob-nav-spotify-btn'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (typeof window.closeMobileNav === 'function') window.closeMobileNav();
        openSpotify();
      });
    }
  });

  if (spotifyCloseBtn) {
    spotifyCloseBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeSpotify(false);
    });
  }

  if (spotifyReturn3dBtn) {
    spotifyReturn3dBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeSpotify(true);
    });
  }

  period.addEventListener('change', async () => {
    const previousRange = currentRange;
    currentRange = period.value;
    period.disabled = true;
    await loadSpotifyLive(currentRange, { forceRange: true, forceTop: true });
    if (!lastTopSig.startsWith(currentRange)) period.value = currentRange = previousRange;
    period.disabled = false;
  });

  // ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && spotifyOverlay && spotifyOverlay.classList.contains('active')) {
      closeSpotify();
    }
  });

  const refreshOnReturn = () => {
    if (shouldAutoPoll() && Date.now() - lastFetchAt >= 1200) {
      loadSpotifyLive(currentRange);
    }
  };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearTimeout(progressTimer);
    else if (spotifyOverlay.classList.contains('active')) loadSpotifyLive();
    else refreshOnReturn();
  });
  window.addEventListener('focus', refreshOnReturn);

  // Global exports
  window.openSpotifyOverlay = openSpotify;
  window.closeSpotifyOverlay = closeSpotify;
  window.openSpotifySection = openSpotify;
  window.refreshSpotifyLive = (forceTop = false) => {
    ensurePolling();
    return loadSpotifyLive(currentRange, { forceTop });
  };
  if (shouldAutoPoll()) window.refreshSpotifyLive();
}

window.initSpotify = initSpotify;
