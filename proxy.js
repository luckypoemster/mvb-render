// Render front door: route like the VM nginx (translated from CaddyfileTemplate).
const http = require('http');
const fs = require('fs');
const path = require('path');

const ADMIN = '/app/admin';
const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.map': 'application/json' };

function forward(port, req, res, rewrite) {
  const headers = { ...req.headers, 'x-forwarded-proto': 'https' };
  const upstream = http.request(
    { host: '127.0.0.1', port, path: rewrite || req.url, method: req.method, headers },
    (up) => { res.writeHead(up.statusCode, up.headers); up.pipe(res); }
  );
  upstream.on('error', () => { res.writeHead(502); res.end('upstream unavailable'); });
  req.pipe(upstream);
}

function serveAdmin(req, res) {
  const urlPath = decodeURIComponent(req.url.split('?')[0]).replace(/^\/admin/, '') || '/';
  let file = path.join(ADMIN, urlPath === '/' ? 'index.html' : urlPath);
  if (!file.startsWith(ADMIN) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    file = path.join(ADMIN, 'index.html');
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'private, no-store' });
  fs.createReadStream(file).pipe(res);
}

http.createServer((req, res) => {
  const p = req.url.split('?')[0];
  if (p === '/api/comment') return forward(8360, req, res, req.url.replace('/api/comment', '/comment'));
  if (/^\/(ui|user|token|db|comment|oauth)(\/|$)/.test(p)) return forward(8360, req, res);
  if (p.startsWith('/api/')) return forward(3000, req, res);
  if (p.startsWith('/favicon')) return forward(3000, req, res, req.url.replace('/favicon', '/static/img/favicon'));
  if (/^\/(static|c|custom|rss|swagger)(\/|$)/.test(p)) return forward(3000, req, res);
  if (p === '/feed.json') return forward(3000, req, res, '/rss/feed.json');
  if (p === '/feed.xml') return forward(3000, req, res, '/rss/feed.xml');
  if (p === '/sitemap.xml') return forward(3000, req, res, '/sitemap/sitemap.xml');
  if (p === '/atom.xml') return forward(3000, req, res);
  if (p === '/admin' || p.startsWith('/admin/')) return serveAdmin(req, res);
  return forward(3001, req, res);
}).listen(process.env.PORT || 10000, () => console.log('mvb proxy listening'));
