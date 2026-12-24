// Có mạng thì lấy bản mới, mất mạng thì dùng bản đã lưu.
const CACHE = 'toeic600-v19';
const FILES = ['./', 'index.html', 'app.js', 'data.js', 'data2.js', 'data3.js', 'data4.js', 'data5.js', 'data6.js', 'data7.js', 'data8.js', 'data9.js', 'photos.js', 'words2.js', 'words3.js', 'sample.js', 'sample2.js', 'words4.js', 'words5.js', 'more.js', 'lessons.js', 'lessons2.js', 'course1.js', 'course2.js', 'course3.js', 'course4.js', 'vnu.js', 'vnu2.js', 'vnu3.js', 'vnu-mh.js', 'vnu-tl.js', 'why5.js', 'why12.js', 'why34.js', 'why6.js', 'why7.js', 'dictation.js', 'tsl.js', 'ipa.js', 'voice.js', 'clips.js', 'app.css', 'fonts.css', 'icon.svg', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone();
    e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {}));
    return r;
  }).catch(async () => (await caches.match(e.request)) || Response.error()));
});
