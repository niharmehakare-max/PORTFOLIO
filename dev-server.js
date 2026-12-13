const http = require('http');
const fs = require('fs');
const path = require('path');

// Load local environment variables from .env.local
if (fs.existsSync('.env.local')) {
  const envContent = fs.readFileSync('.env.local', 'utf8');
  envContent.split('\n').forEach(line => {
    const [k, ...v] = line.trim().split('=');
    if (k && v.length) process.env[k.trim()] = v.join('=').trim();
  });
}

const spotifyHandler = require('./api/spotify.js');

const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.ico': 'image/x-icon',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.bin': 'application/octet-stream',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf'
};

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url, 'http://localhost');
  const pathname = parsedUrl.pathname;
  req.query = Object.fromEntries(parsedUrl.searchParams);

  if (pathname === '/api/spotify') {
    const mockRes = {
      setHeader: (name, value) => res.setHeader(name, value),
      status: (code) => ({
        json: (data) => {
          res.writeHead(code, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(data));
        }
      })
    };
    return spotifyHandler(req, mockRes);
  }

  // Only serve the public site files, keeping .env.local and project metadata private.
  if (pathname !== '/' && pathname !== '/index.html' && !/^\/(assets|css|js)\//.test(pathname)) {
    res.writeHead(404);
    return res.end('Not Found');
  }
  const filePath = path.join(__dirname, pathname === '/' ? 'index.html' : pathname);
  const ext = path.extname(filePath).toLowerCase();

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
    } else {
      res.writeHead(200, {
        'Content-Type': mimeTypes[ext] || 'application/octet-stream',
        'Cache-Control': 'no-cache, no-store, must-revalidate'
      });
      res.end(data);
    }
  });
});

const host = '127.0.0.1';
let port = Number(process.env.PORT || 3002);
server.on('error', (error) => {
  if (error.code !== 'EADDRINUSE' || process.env.PORT || port >= 3010) throw error;
  server.listen(++port, host);
});
server.on('listening', () => {
  const url = `http://${host}:${server.address().port}`;
  console.log('\n=========================================');
  console.log('  Portfolio Local Dev Server Running!');
  console.log(`  Local URL: ${url}`);
  console.log(`  Test Spotify API: ${url}/api/spotify`);
  console.log('=========================================\n');
});
server.listen(port, host);
