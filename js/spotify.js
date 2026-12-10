/* ============================================
   SPOTIFY SOUND PAVILION OVERLAY MODULE (js/spotify.js)
   Standalone Parchment Overlay for Chapter 07
   Live Spotify Integration with Visibility Polling
   ============================================ */

function initSpotify() {
  const spotifyOverlay = document.getElementById('spotify-overlay');
  const spotifyCloseBtn = document.getElementById('spotify-close');
  const spotifyReturn3dBtn = document.getElementById('spotify-return-3d');
  const journeyToContactBtn = document.getElementById('journey-to-contact-from-spotify');

  const recentlyPlayedList = document.getElementById('spotify-recently-played');
  const topSongsList = document.getElementById('spotify-top-songs');
  const nowPlayingBar = document.getElementById('spotify-now-playing');
  const rangeDropdown = document.getElementById('spotify-range-dropdown');
  const rangeBtn = document.getElementById('spotify-range-btn');
  const rangeLabel = document.getElementById('spotify-range-label');
  const rangeOptions = document.querySelectorAll('.dropdown-option-item');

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

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderTopTracks(tracks, range = currentRange) {
    if (!topSongsList || !tracks || tracks.length === 0) return;
    const nextSig = `${range}|${tracks.map(t => `${t.rank}:${t.title}:${t.artist}:${t.duration}:${t.cover}`).join('|')}`;
    if (nextSig === lastTopSig) return;
    lastTopSig = nextSig;

    topSongsList.style.opacity = '0';
    topSongsList.style.transform = 'translateY(6px)';
    topSongsList.style.transition = 'opacity 0.2s ease, transform 0.2s ease';

    setTimeout(() => {
      topSongsList.innerHTML = tracks.map(item => `
        <div class="rank-row">
          <span class="rank-num">${escapeHtml(item.rank)}</span>
          <div class="rank-track-info">
            <img src="${escapeHtml(item.cover || 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=120')}" alt="${escapeHtml(item.title)}" class="rank-cover">
            <div class="rank-meta">
              <h5 class="rank-title">${escapeHtml(item.title)}</h5>
              <span class="rank-artist">${escapeHtml(item.artist)}</span>
            </div>
          </div>
          <span class="rank-duration">${escapeHtml(item.duration)}</span>
          <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="rank-heart-btn" aria-label="Open track on Spotify" style="text-decoration:none; color:inherit;">↗</a>
        </div>
      `).join('');

      topSongsList.style.opacity = '1';
      topSongsList.style.transform = 'translateY(0)';
    }, 150);
  }

  function shouldAutoPoll() {
    if (document.hidden) return false;
    const isOverlayOpen = Boolean(spotifyOverlay && spotifyOverlay.classList.contains('active'));
    const in3D = Boolean(window.spatialWorld && (window.spatialWorld.currentZone === 'spotify' || window.spatialWorld.isFull3DMode));
    return isOverlayOpen || in3D;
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
        if (!res.ok) return;
        const data = await res.json();
        if (!data || !data.configured) return;

        lastFetchAt = Date.now();
        if (needTop && data.topTracks && data.topTracks.length > 0) {
          lastTopFetchAt = lastFetchAt;
        }

        // 1. Update Currently Playing & Sync 3D Listening Lounge Board
        let displayInfo = null;
        if (data.currentlyPlaying && data.currentlyPlaying.isPlaying && data.currentlyPlaying.title) {
          displayInfo = {
            isLive: true,
            title: data.currentlyPlaying.title,
            artist: data.currentlyPlaying.artist,
            album: data.currentlyPlaying.album || '',
            cover: data.currentlyPlaying.cover || null,
            progressMs: data.currentlyPlaying.progressMs || 0,
            durationMs: data.currentlyPlaying.durationMs || 0,
            timeAgo: 'Live'
          };
        } else if (data.recentlyPlayed && data.recentlyPlayed.length > 0) {
          const lastTrack = data.recentlyPlayed[0];
          displayInfo = {
            isLive: false,
            title: lastTrack.title,
            artist: lastTrack.artist,
            album: lastTrack.album || '',
            cover: lastTrack.cover || null,
            progressMs: 0,
            durationMs: 0,
            timeAgo: lastTrack.timeAgo || 'Recent'
          };
        } else if (data.currentlyPlaying && data.currentlyPlaying.title) {
          displayInfo = {
            isLive: false,
            title: data.currentlyPlaying.title,
            artist: data.currentlyPlaying.artist,
            album: data.currentlyPlaying.album || '',
            cover: data.currentlyPlaying.cover || null,
            progressMs: 0,
            durationMs: 0,
            timeAgo: 'Paused'
          };
        }

        if (displayInfo) {
          window.__latestSpotifyDisplay = displayInfo;
          if (window.spatialWorld && typeof window.spatialWorld.updateSpotifyDisplay === 'function') {
            window.spatialWorld.updateSpotifyDisplay(displayInfo);
          }
          scheduleBoundaryRefresh(displayInfo);
        }

        if (nowPlayingBar && displayInfo) {
          const nextNowSig = `${displayInfo.isLive}|${displayInfo.title}|${displayInfo.artist}|${displayInfo.cover || ''}`;
          if (nextNowSig !== lastNowSig) {
            lastNowSig = nextNowSig;
            const titleEl = nowPlayingBar.querySelector('.now-playing-title');
            const artistEl = nowPlayingBar.querySelector('.now-playing-artist');
            const scriptEl = nowPlayingBar.querySelector('.currently-script');
            const coverEl = nowPlayingBar.querySelector('.now-playing-cover');
            const equalizer = nowPlayingBar.querySelector('.equalizer-waveform');
            const pauseBtn = nowPlayingBar.querySelector('.pause-btn');

            if (titleEl) titleEl.textContent = displayInfo.title;
            if (artistEl) artistEl.textContent = displayInfo.artist;
            if (scriptEl) scriptEl.textContent = displayInfo.isLive ? 'Currently listening →' : 'Last played →';
            if (coverEl && displayInfo.cover && coverEl.getAttribute('src') !== displayInfo.cover) {
              coverEl.src = displayInfo.cover;
              coverEl.alt = displayInfo.title;
            }
            if (equalizer) equalizer.style.opacity = displayInfo.isLive ? '1' : '0.35';
            if (pauseBtn) {
              pauseBtn.innerHTML = displayInfo.isLive
                ? '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>'
                : '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
            }
          }
        }

        // 2. Update Recently Played (only rebuild DOM if changed)
        if (data.recentlyPlayed && data.recentlyPlayed.length > 0 && recentlyPlayedList) {
          const nextRecentSig = data.recentlyPlayed.map(item => `${item.id || item.title}:${item.timeAgo}`).join('|');
          if (nextRecentSig !== lastRecentSig) {
            lastRecentSig = nextRecentSig;
            recentlyPlayedList.innerHTML = data.recentlyPlayed.map(item => `
              <div class="track-row">
                <div class="track-left">
                  <div class="track-cover-wrapper">
                    <img src="${escapeHtml(item.cover || 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=120')}" alt="${escapeHtml(item.title)}" class="track-cover">
                    <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="track-play-btn" aria-label="Play ${escapeHtml(item.title)}" style="text-decoration:none;">▶</a>
                  </div>
                  <div class="track-meta">
                    <h5 class="track-title">${escapeHtml(item.title)}</h5>
                    <span class="track-artist">${escapeHtml(item.artist)}</span>
                  </div>
                </div>
                <span class="track-time-ago">${escapeHtml(item.timeAgo)}</span>
              </div>
            `).join('');
          }
        }

        // 3. Update Top Tracks (diff-guarded inside renderTopTracks)
        if (data.topTracks && data.topTracks.length > 0) {
          renderTopTracks(data.topTracks, range);
        }
      } catch (err) {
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

  // Journey to Contact
  if (journeyToContactBtn) {
    journeyToContactBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeSpotify(false);
      setTimeout(() => {
        if (typeof window.openContact === 'function') {
          window.openContact();
        }
      }, 200);
    });
  }

  // Range dropdown
  if (rangeBtn && rangeDropdown) {
    rangeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      rangeDropdown.classList.toggle('active');
    });

    rangeOptions.forEach(opt => {
      opt.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        rangeOptions.forEach(o => o.classList.remove('active'));
        opt.classList.add('active');

        const selectedRange = opt.getAttribute('data-range');
        const labelText = opt.textContent.split('(')[0].trim();
        if (rangeLabel) rangeLabel.textContent = labelText;
        rangeDropdown.classList.remove('active');

        currentRange = selectedRange;
        loadSpotifyLive(currentRange, { forceRange: true, forceTop: true });
      });
    });

    document.addEventListener('click', (e) => {
      if (!rangeDropdown.contains(e.target)) {
        rangeDropdown.classList.remove('active');
      }
    });
  }

  // ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && spotifyOverlay && spotifyOverlay.classList.contains('active')) {
      closeSpotify();
    }
  });

  // Sync 3D wall board immediately on page load & keep auto-refreshing every 5s when viewing Spotify or 3D world
  setTimeout(() => loadSpotifyLive(currentRange, { forceTop: true }), 450);
  ensurePolling();

  const refreshOnReturn = () => {
    if (shouldAutoPoll() && Date.now() - lastFetchAt >= 1200) {
      loadSpotifyLive(currentRange);
    }
  };
  document.addEventListener('visibilitychange', refreshOnReturn);
  window.addEventListener('focus', refreshOnReturn);

  // Global exports
  window.openSpotifyOverlay = openSpotify;
  window.closeSpotifyOverlay = closeSpotify;
  window.openSpotifySection = openSpotify;
  window.refreshSpotifyLive = (forceTop = false) => loadSpotifyLive(currentRange, { forceTop });
}

window.initSpotify = initSpotify;
