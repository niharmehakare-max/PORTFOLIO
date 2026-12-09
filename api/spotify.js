const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID;
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;
const REFRESH_TOKEN = process.env.SPOTIFY_REFRESH_TOKEN;

const TOKEN_ENDPOINT = 'https://accounts.spotify.com/api/token';
const NOW_PLAYING_ENDPOINT = 'https://api.spotify.com/v1/me/player/currently-playing';
const RECENTLY_PLAYED_ENDPOINT = 'https://api.spotify.com/v1/me/player/recently-played?limit=15';
const TOP_TRACKS_ENDPOINT = 'https://api.spotify.com/v1/me/top/tracks?limit=5';

let cachedAccessToken = null;
let tokenExpiresAt = 0;
let pendingTokenPromise = null;

async function getAccessToken(forceRefresh = false) {
  const now = Date.now();
  if (!forceRefresh && cachedAccessToken && now < tokenExpiresAt - 60000) {
    return { access_token: cachedAccessToken };
  }
  if (!forceRefresh && pendingTokenPromise) {
    return pendingTokenPromise;
  }

  const basic = Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64');
  pendingTokenPromise = fetch(TOKEN_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: REFRESH_TOKEN,
    }),
  })
    .then(async (response) => {
      const data = await response.json();
      if (response.ok && data && data.access_token) {
        cachedAccessToken = data.access_token;
        const expiresSec = Number(data.expires_in) || 3600;
        tokenExpiresAt = Date.now() + expiresSec * 1000;
      } else {
        cachedAccessToken = null;
        tokenExpiresAt = 0;
      }
      return data;
    })
    .finally(() => {
      pendingTokenPromise = null;
    });

  return pendingTokenPromise;
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');

  if (!CLIENT_ID || !CLIENT_SECRET || !REFRESH_TOKEN) {
    return res.status(200).json({
      configured: false,
      message: 'Spotify credentials not configured in Vercel. Set SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, and SPOTIFY_REFRESH_TOKEN in Vercel Project Settings.',
    });
  }

  try {
    let tokenData = await getAccessToken();
    let access_token = tokenData && tokenData.access_token;
    if (!access_token) {
      return res.status(500).json({ error: 'Failed to retrieve access token from Spotify' });
    }

    const range = (req.query && ['short_term', 'medium_term', 'long_term'].includes(req.query.range)) ? req.query.range : 'short_term';
    const liveOnly = Boolean(req.query && (req.query.live === '1' || req.query.live === 'true'));
    const topTracksUrl = `https://api.spotify.com/v1/me/top/tracks?limit=5&time_range=${range}`;

    const fetchSpotifyEndpoints = async (token) => {
      const headers = { Authorization: `Bearer ${token}` };
      return Promise.all([
        fetch(NOW_PLAYING_ENDPOINT, { headers }).catch(() => null),
        fetch(RECENTLY_PLAYED_ENDPOINT, { headers }).catch(() => null),
        liveOnly ? Promise.resolve(null) : fetch(topTracksUrl, { headers }).catch(() => null),
      ]);
    };

    let [nowPlayingRes, recentlyPlayedRes, topTracksRes] = await fetchSpotifyEndpoints(access_token);

    if (
      (nowPlayingRes && nowPlayingRes.status === 401) ||
      (recentlyPlayedRes && recentlyPlayedRes.status === 401) ||
      (topTracksRes && topTracksRes.status === 401)
    ) {
      cachedAccessToken = null;
      tokenExpiresAt = 0;
      tokenData = await getAccessToken(true);
      access_token = tokenData && tokenData.access_token;
      if (!access_token) {
        return res.status(500).json({ error: 'Failed to refresh expired Spotify token' });
      }
      [nowPlayingRes, recentlyPlayedRes, topTracksRes] = await fetchSpotifyEndpoints(access_token);
    }

    let currentlyPlaying = { isPlaying: false };
    if (nowPlayingRes && nowPlayingRes.status === 200) {
      const nowPlayingData = await nowPlayingRes.json();
      if (nowPlayingData && nowPlayingData.item) {
        currentlyPlaying = {
          isPlaying: nowPlayingData.is_playing,
          title: nowPlayingData.item.name,
          artist: nowPlayingData.item.artists.map(a => a.name).join(', '),
          album: nowPlayingData.item.album.name,
          cover: nowPlayingData.item.album.images[0] ? nowPlayingData.item.album.images[0].url : '',
          url: nowPlayingData.item.external_urls ? nowPlayingData.item.external_urls.spotify : 'https://open.spotify.com/user/31g4h27krgsjgtuplfle5beft3mu',
          progressMs: nowPlayingData.progress_ms,
          durationMs: nowPlayingData.item.duration_ms,
        };
      }
    }

    let recentlyPlayed = [];
    if (recentlyPlayedRes && recentlyPlayedRes.status === 200) {
      const recentData = await recentlyPlayedRes.json();
      if (recentData && recentData.items) {
        const seen = new Set();
        const distinctItems = [];

        for (const item of recentData.items) {
          if (!item || !item.track) continue;
          const key = item.track.id || item.track.name;
          if (!seen.has(key)) {
            seen.add(key);
            distinctItems.push(item);
          }
          if (distinctItems.length === 5) break;
        }

        recentlyPlayed = distinctItems.map(item => {
          const playedAt = new Date(item.played_at);
          const diffMs = Date.now() - playedAt.getTime();
          const diffMin = Math.max(1, Math.round(diffMs / 60000));
          let timeAgo = '';
          if (diffMin < 60) {
            timeAgo = `${diffMin} min ago`;
          } else if (diffMin < 1440) {
            const hrs = Math.floor(diffMin / 60);
            timeAgo = `${hrs} hr${hrs > 1 ? 's' : ''} ago`;
          } else {
            const days = Math.floor(diffMin / 1440);
            timeAgo = days === 1 ? 'Yesterday' : `${days}d ago`;
          }

          return {
            id: item.track.id,
            title: item.track.name,
            artist: item.track.artists.map(a => a.name).join(', '),
            cover: item.track.album.images[0] ? item.track.album.images[0].url : '',
            url: item.track.external_urls ? item.track.external_urls.spotify : 'https://open.spotify.com/user/31g4h27krgsjgtuplfle5beft3mu',
            timeAgo: timeAgo,
          };
        });
      }
    }

    let topTracks = [];
    if (topTracksRes && topTracksRes.status === 200) {
      const topData = await topTracksRes.json();
      if (topData && topData.items) {
        topTracks = topData.items.map((track, idx) => {
          const min = Math.floor(track.duration_ms / 60000);
          const sec = Math.floor((track.duration_ms % 60000) / 1000).toString().padStart(2, '0');
          return {
            rank: (idx + 1).toString().padStart(2, '0'),
            title: track.name,
            artist: track.artists.map(a => a.name).join(', '),
            duration: `${min}:${sec}`,
            cover: track.album.images[0] ? track.album.images[0].url : '',
            url: track.external_urls ? track.external_urls.spotify : 'https://open.spotify.com/user/31g4h27krgsjgtuplfle5beft3mu',
          };
        });
      }
    }

    return res.status(200).json({
      configured: true,
      currentlyPlaying,
      recentlyPlayed,
      topTracks,
    });
  } catch (error) {
    console.error('Spotify API Error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};
