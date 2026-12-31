// Render front door: forward $PORT to Caddy (:80) inside the container.
const http = require('http');
http.createServer((req, res) => {
  const upstream = http.request(
    { host: '127.0.0.1', port: 80, path: req.url, method: req.method, headers: req.headers },
    (up) => { res.writeHead(up.statusCode, up.headers); up.pipe(res); }
  );
  upstream.on('error', () => { res.writeHead(502); res.end('upstream unavailable'); });
  req.pipe(upstream);
}).listen(process.env.PORT || 10000, () => console.log('mvb proxy listening'));
