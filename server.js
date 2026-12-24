// Máy chủ tĩnh nhỏ, chỉ mở trên máy này. Chạy: node server.js
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = 5600;
const TYPES = { html: 'text/html', css: 'text/css', jpg: 'image/jpeg', mp3: 'audio/mpeg', woff2: 'font/woff2', js: 'text/javascript', svg: 'image/svg+xml', webmanifest: 'application/manifest+json' };
const OK = /^((img|fonts|voice)\/)?[\w-]+\.(html|js|css|svg|jpg|mp3|woff2|webmanifest)$/;
http.createServer((req, res) => {
  const name = req.url.split('?')[0].slice(1) || 'index.html';
  if (!OK.test(name) || !fs.existsSync(path.join(__dirname, name))) { res.writeHead(404); return res.end(); }
  const f = path.join(__dirname, name), size = fs.statSync(f).size, h = { 'Content-Type': TYPES[name.split('.').pop()] + '; charset=utf-8', 'Cache-Control': 'no-cache', 'Accept-Ranges': 'bytes' };
  // Trả lời theo đoạn (Range) như bản .exe thì mới tua được audio dài.
  const m = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || ''), from = m ? +m[1] : 0, to = m && m[2] ? Math.min(+m[2], size - 1) : size - 1;
  if (m && from < size && from <= to) { res.writeHead(206, { ...h, 'Content-Range': 'bytes ' + from + '-' + to + '/' + size, 'Content-Length': to - from + 1 }); return fs.createReadStream(f, { start: from, end: to }).pipe(res); }
  res.writeHead(200, { ...h, 'Content-Length': size });
  fs.createReadStream(f).pipe(res);
}).listen(PORT, '127.0.0.1', () => console.log('TOEIC 600+: http://localhost:' + PORT));
