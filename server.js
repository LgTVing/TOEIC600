// Máy chủ tĩnh nhỏ, chỉ mở trên máy này. Chạy: node server.js
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = 5600;
const TYPES = { html: 'text/html', css: 'text/css', jpg: 'image/jpeg', mp3: 'audio/mpeg', woff2: 'font/woff2', js: 'text/javascript', svg: 'image/svg+xml', webmanifest: 'application/manifest+json' };
const OK = /^((img|fonts|voice)\/)?[\w-]+\.(html|js|css|svg|jpg|mp3|woff2|webmanifest)$/;
http.createServer((req, res) => {
  const name = req.url.split('?')[0].slice(1) || 'index.html';
  if (!OK.test(name) || !fs.existsSync(path.join(__dirname, name))) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[name.split('.').pop()] + '; charset=utf-8', 'Cache-Control': 'no-cache' });
  fs.createReadStream(path.join(__dirname, name)).pipe(res);
}).listen(PORT, '127.0.0.1', () => console.log('TOEIC 600+: http://localhost:' + PORT));
