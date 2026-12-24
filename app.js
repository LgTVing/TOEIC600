{
const D = window.TOEIC;
const app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nl = s => esc(s).replace(/\n/g, '<br>');
const L4 = ['A', 'B', 'C', 'D'];
const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

/* ---------- content index ---------- */
const PARTS = {
  1: { name: 'Part 1', full: 'Mô tả tranh', sk: 'L', desc: 'Nghe 4 câu mô tả, chọn câu đúng với bức ảnh.' },
  2: { name: 'Part 2', full: 'Hỏi và đáp', sk: 'L', desc: 'Nghe 1 câu hỏi và 3 câu trả lời, chọn câu hợp lý.' },
  3: { name: 'Part 3', full: 'Đoạn hội thoại', sk: 'L', desc: 'Nghe hội thoại 2 đến 3 người, trả lời 3 câu hỏi.' },
  4: { name: 'Part 4', full: 'Bài nói ngắn', sk: 'L', desc: 'Nghe thông báo, tin nhắn, bản tin, trả lời 3 câu hỏi.' },
  5: { name: 'Part 5', full: 'Điền vào câu', sk: 'R', desc: 'Chọn từ đúng cho câu có chỗ trống. Phần dễ ăn điểm nhất.' },
  6: { name: 'Part 6', full: 'Điền vào đoạn văn', sk: 'R', desc: 'Điền 4 chỗ trống trong e-mail, thông báo, có 1 câu chèn.' },
  7: { name: 'Part 7', full: 'Đọc hiểu', sk: 'R', desc: 'Đọc đoạn đơn, đoạn kép hoặc đoạn ba, trả lời câu hỏi.' },
  /* VNU-TEST bậc 3 và 4: 11 đến 14 là bài đọc, 15 đến 18 là bài nghe, xem vnu.js và vnu2.js */
  11: { name: 'VNU Đọc', full: 'Biển báo, thông báo', sk: 'R', desc: 'Chọn câu có nghĩa giống biển báo hoặc thông báo ngắn.' },
  12: { name: 'VNU Đọc', full: 'Điền từ vào bài đọc', sk: 'R', desc: 'Chọn từ hoặc cụm từ cho từng chỗ trống trong một bài.' },
  13: { name: 'VNU Đọc', full: 'Đúng hay sai', sk: 'R', desc: 'Đọc một bài và quyết định từng nhận định đúng hay sai.' },
  14: { name: 'VNU Đọc', full: 'Đọc hiểu', sk: 'R', desc: 'Từ vựng, chi tiết, suy luận, mục đích của bài.' },
  15: { name: 'VNU Nghe', full: 'Đoạn ngắn', sk: 'L', desc: 'Nghe đoạn ngắn, trả lời một câu hỏi.' },
  16: { name: 'VNU Nghe', full: 'Hội thoại ngắn', sk: 'L', desc: 'Nghe hội thoại ngắn, trả lời một câu hỏi.' },
  17: { name: 'VNU Nghe', full: 'Đoạn dài, đúng hay sai', sk: 'L', desc: 'Nghe đoạn dài, xét từng nhận định.' },
  18: { name: 'VNU Nghe', full: 'Đoạn dài, chọn đáp án', sk: 'L', desc: 'Nghe đoạn dài, trả lời ba câu hỏi.' }
};
const TP = [1, 2, 3, 4, 5, 6, 7], VP = [11, 12, 13, 14], VL = [15, 16, 17, 18], VNU = D.vnu;
const isAud = p => p <= 4 || p >= 15;
const VT = Object.fromEntries(VNU.tests.map(t => [t.id, t])); // đề thi thử VNU theo mã
const HOW = {
  1: 'Nhìn ảnh, nghe 4 câu và chọn câu tả đúng nhất.', 2: 'Nghe câu hỏi và chọn câu trả lời phù hợp nhất.', 3: 'Nghe đoạn hội thoại rồi trả lời các câu hỏi.', 4: 'Nghe bài nói rồi trả lời các câu hỏi.',
  5: 'Chọn từ đúng để điền vào chỗ trống.', 6: 'Đọc đoạn văn và chọn từ hoặc câu còn thiếu cho từng chỗ trống.', 7: 'Đọc văn bản rồi trả lời các câu hỏi.',
  11: 'Chọn câu có nghĩa giống với biển báo hoặc thông báo.', 12: 'Đọc cả bài rồi chọn từ thích hợp cho từng chỗ trống.', 13: 'Đọc bài, chọn True nếu nhận định đúng, False nếu sai.', 14: 'Đọc bài rồi chọn đáp án đúng nhất cho từng câu.',
  15: 'Đọc trước câu hỏi, nghe rồi chọn đáp án đúng.', 16: 'Đọc trước câu hỏi, nghe hội thoại rồi chọn đáp án đúng.', 17: 'Nghe rồi chọn True nếu nhận định đúng, False nếu sai.', 18: 'Đọc trước các câu hỏi, nghe rồi chọn đáp án đúng nhất.'
};
const ITEMS = {}, Q = {}, POOL = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [], 11: [], 12: [], 13: [], 14: [], 15: [], 16: [], 17: [], 18: [] };
/* Xáo thứ tự đáp án cố định theo mã câu, để đáp án đúng không dồn vào (A). */
function seeded(str) { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function mix(qid, o, a, e) {
  const r = seeded(qid), perm = o.map((_, i) => i);
  for (let i = perm.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
  const pos = []; perm.forEach((old, ni) => { pos[old] = ni; });
  return { o: perm.map(i => o[i]), a: pos[a], e: e.replace(/\(([A-D])\)/g, (m, l) => '(' + L4[pos[L4.indexOf(l)]] + ')') };
}
for (const p of [1, 2, 5]) for (const it of D['p' + p]) {
  const m = it.mp3 ? it : mix(it.id, it.o, it.a, it.e); // câu có audio thu sẵn phải giữ thứ tự
  ITEMS[it.id] = { ...it, o: m.o, part: p, kind: 'single' };
  Q[it.id] = { qid: it.id, part: p, item: it.id, q: it.q || null, o: m.o, a: m.a, e: m.e };
  POOL[p].push(it.id);
}
for (const p of [3, 4, 6, 7]) for (const it of D['p' + p]) {
  ITEMS[it.id] = { ...it, label: it.kind || '', part: p, kind: 'set' };
  it.qs.forEach((x, i) => { const qid = x.id || it.id + '-' + i, m = x.keep ? x : mix(qid, x.o, x.a, x.e); Q[qid] = { qid, gfx: x.gfx, ins: x.ins, part: p, item: it.id, q: x.q, o: m.o, a: m.a, e: m.e }; });
  POOL[p].push(it.id);
}
/* VNU. Bài thuộc đề thi (bank) không đưa vào phần luyện, để lúc thi thử còn mới. */
for (const p of VP.concat(VL)) for (const it of VNU['p' + p] || []) {
  if (!it.qs) { const m = it.keep ? it : mix(it.id, it.o, it.a, it.e); ITEMS[it.id] = { ...it, o: m.o, part: p, kind: 'single' }; Q[it.id] = { qid: it.id, part: p, item: it.id, q: p === 11 ? null : it.q, o: m.o, a: m.a, e: m.e }; }
  else {
    ITEMS[it.id] = { ...it, label: '', part: p, kind: 'set' };
    it.qs.forEach((x, i) => { const qid = it.id + '-' + i, m = x.keep ? x : mix(qid, x.o, x.a, x.e); Q[qid] = { qid, part: p, item: it.id, q: x.q, o: m.o, a: m.a, e: m.e }; });
  }
  if (!it.bank) POOL[p].push(it.id);
}
/* Kho đề thi (data7.js): chỉ dùng khi tạo đề mới, không đưa vào phần luyện tập. BANK[số câu] là các bài có cùng vị trí trong đề. */
const BANK = {};
for (const p of [1, 2, 3, 4]) for (const it of D.bank['p' + p]) {
  const set = p > 2;
  ITEMS[it.id] = { ...it, mp3: it.id, label: it.kind || '', part: p, kind: set ? 'set' : 'single', bank: true };
  if (set) it.qs.forEach((x, i) => { const qid = it.id + '-' + i, m = mix(qid, x.o, x.a, x.e); Q[qid] = { qid, gfx: x.gfx, part: p, item: it.id, q: x.q, o: m.o, a: m.a, e: m.e }; });
  else Q[it.id] = { qid: it.id, part: p, item: it.id, q: it.q || null, o: it.o, a: it.a, e: it.e };
  (BANK[it.n] = BANK[it.n] || []).push(it.id);
}
/* Vì sao từng đáp án sai lại sai (why5.js, why12.js, ...): Q[mã].w[vị trí đáp án sau khi xáo] = lý do. */
{
  const src = {}; // đáp án theo thứ tự gốc
  for (const p of [1, 2, 5]) for (const it of D['p' + p]) src[it.id] = it;
  for (const p of [3, 4, 6, 7]) for (const it of D['p' + p]) it.qs.forEach((x, i) => { src[x.id || it.id + '-' + i] = x; });
  for (const [pre, text] of D.why || []) for (const line of text.trim().split('\n')) {
    const [id, ...why] = line.split('|'), q = Q[pre + id], s = src[pre + id];
    if (!q || why.length !== s.o.length - 1) { console.warn('why: sai dòng ' + pre + id); continue; }
    q.w = [];
    s.o.filter((_, i) => i !== s.a).forEach((o, i) => { q.w[q.o.indexOf(o)] = why[i]; });
  }
}
const qidsOf = it => it.kind === 'single' ? [it.id] : it.qs.map((x, i) => x.id || it.id + '-' + i);
const WORDS = {}, TOPIC_WORDS = [];
const TOPICS = D.topics.map(t => ({ name: t.name, words: t.words, tsl: false }));
const TSL_START = TOPICS.length, TSL = window.TOEIC_TSL || [];
const TSL_N = TSL.length ? Math.max(1, Math.floor(TSL.length / 100)) : 0;
for (let g = 0; g < TSL_N; g++) {
  const a = g * 100, b = g === TSL_N - 1 ? TSL.length : a + 100;
  TOPICS.push({ name: 'Nhóm tần suất ' + (g + 1), sub: 'Từ thứ ' + (a + 1) + ' đến ' + b + ' theo tần suất', words: TSL.slice(a, b), tsl: true });
}
const TSL_GROUPS = TOPICS.length - TSL_START;
/* Từ VNU xếp sau cùng để số thứ tự các chủ đề cũ không đổi. Từ đã có ở chủ đề khác vẫn hiện ở đây và dùng chung tiến độ. */
const VT0 = TOPICS.length;
VNU.topics.forEach(([name, l, lv]) => TOPICS.push({ lv, name: 'VNU: ' + name, words: l.trim().split('\n'), tsl: false, all: true }));
const VTI = TOPICS.map((t, i) => i).slice(VT0);
TOPICS.forEach((t, ti) => {
  TOPIC_WORDS[ti] = [];
  t.words.forEach(s => { const [w, pos, vi, ex] = s.split('|'); if (WORDS[w]) { if (t.all) TOPIC_WORDS[ti].push(w); return; } WORDS[w] = { w, pos, vi, ex, ti }; TOPIC_WORDS[ti].push(w); });
});
const ALL_WORDS = [...new Set(TOPIC_WORDS.flat())];
const IPA = window.TOEIC_IPA || {};
const VOICE = window.TOEIC_VOICE || {};
const EXV = window.TOEIC_EXV || {};
const MORE = window.TOEIC_MORE || {}; // họ từ, cụm từ hay đi kèm, lưu ý
const TRACK = Object.fromEntries(D.tracks.map(t => [t.id, t]));
const TACT = Object.fromEntries(D.tactics.map(t => [t.id, t]));
const GRAM = Object.fromEntries(D.grammar.map(g => [g.id, g]));
const totalQ = p => Object.values(Q).filter(q => q.part === p && !ITEMS[q.item].bank).length;

/* ---------- dates ---------- */
const todayStr = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const dayNo = (s = todayStr()) => { const [y, m, d] = s.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
const strOfDay = n => { const d = new Date(n * 864e5); return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0'); };

/* ---------- state ---------- */
const KEY = 'toeic600.v1';
const blank = () => ({ v: 1, updatedAt: 0, settings: { rate: 1, newPerDay: 10, theme: 'auto', auto: true, fs: false, mins: 0, exam: '', vnuOn: false, vnu: '', vnuLv: 3 }, vt: [], wr: {}, sp: {}, pet: {}, tactics: {}, read: {}, dict: {}, vq: {}, srs: {}, ans: {}, grammar: {}, tests: [], days: {}, plan: null, planLog: {}, tried: {} });
const norm = o => { const b = blank(); const s = Object.assign(b, o || {}); s.settings = Object.assign(blank().settings, s.settings || {}); return s; };
const host = window.chrome && window.chrome.webview; // có khi chạy trong file .exe
let S = (() => {
  // Trong .exe, tệp progress.json là bản chính. Tải lại trang thì localStorage mới hơn.
  try { if (host && window.__saved && !sessionStorage.getItem('live')) return norm(window.__saved); } catch (e) {}
  try { const r = localStorage.getItem(KEY); if (r) return norm(JSON.parse(r)); } catch (e) {}
  return blank();
})();
try { sessionStorage.setItem('live', '1'); } catch (e) {}
const dayLog = () => { const k = todayStr(); return S.days[k] || (S.days[k] = { q: 0, k: 0, nw: 0, rv: 0 }); };
function save() {
  planSync();
  S.updatedAt = Date.now();
  const keys = Object.keys(S.days).sort(); while (keys.length > 120) delete S.days[keys.shift()];
  if (S.tests.length > 60) S.tests = S.tests.slice(-60);
  if (S.vt.length > 60) S.vt = S.vt.slice(-60);
  try { localStorage.setItem(KEY, JSON.stringify(S)); if (!host) setSync(true); } catch (e) { if (!host) setSync(false); }
  if (host) host.postMessage('save:' + JSON.stringify(S));
}
if (host) host.addEventListener('message', e => {
  if (e.data === 'saved' || e.data === 'save-failed') { setSync(e.data === 'saved'); return; }
  if (typeof e.data === 'string' && e.data.startsWith('upd:')) {
    try { onUpdateMsg(JSON.parse(e.data.slice(4))); } catch (err) {}
  }
});
function setSync(ok) { document.getElementById('sync').textContent = ok ? 'Đã lưu trên máy này' : 'Không lưu được tiến độ'; }

/* ---------- cập nhật ứng dụng ---------- */
const upd = { state: 'idle', cur: window.__version || '1.0.0', latest: '', tag: '', url: '', pct: 0, mb: '', totalMb: '', msg: '' };
function updInnerHtml() {
  const cur = 'v' + esc(upd.cur);
  let desc = 'Phiên bản hiện tại: ' + cur + '.';
  let acts = btn('upd-check', 'Kiểm tra cập nhật', 'line sm');
  if (upd.state === 'checking') {
    desc = 'Đang kiểm tra bản mới trên GitHub...';
    acts = '<button class="btn line sm" disabled>Đang kiểm tra...</button>';
  } else if (upd.state === 'uptodate') {
    desc = 'Bạn đang dùng bản mới nhất (' + cur + ').';
  } else if (upd.state === 'available') {
    desc = 'Có bản mới v' + esc(upd.latest) + ' (hiện tại: ' + cur + '). Tiến độ học vẫn được giữ nguyên.';
    acts = '<div class="acts">' + btn('upd-install', 'Cập nhật ngay', 'sm') + (upd.url ? btn('upd-release', 'Xem thay đổi', 'line sm') : '') + '</div>';
  } else if (upd.state === 'downloading') {
    const info = upd.totalMb ? upd.pct + '% (' + esc(upd.mb) + ' / ' + esc(upd.totalMb) + ' MB)' : (upd.mb ? esc(upd.mb) + ' MB' : 'đang kết nối...');
    desc = 'Đang tải bản ' + esc(upd.tag || ('v' + upd.latest)) + ': ' + info + '<span class="bar upd-bar"><i style="width:' + upd.pct + '%"></i></span>';
    acts = btn('upd-cancel', 'Hủy tải', 'line sm');
  } else if (upd.state === 'applying') {
    desc = 'Đang cài đặt bản mới và khởi động lại ứng dụng...';
    acts = '<button class="btn sm" disabled>Đang cài đặt...</button>';
  } else if (upd.state === 'error') {
    desc = esc(upd.msg || 'Không kiểm tra được cập nhật.') + ' (Hiện tại: ' + cur + ')';
    acts = '<div class="acts">' + btn('upd-check', 'Thử lại', 'line sm') + (upd.url ? btn('upd-release', 'Xem thay đổi', 'line sm') : '') + '</div>';
  }
  return '<div><b>Phiên bản &amp; Cập nhật</b><span>' + desc + '</span></div>' + acts;
}
function syncUpdUi() {
  const note = document.getElementById('upd-note');
  if (note) {
    if (upd.state === 'available') { note.textContent = 'Có bản mới v' + upd.latest; note.hidden = false; }
    else if (upd.state === 'downloading') { note.textContent = 'Đang tải bản mới ' + upd.pct + '%'; note.hidden = false; }
    else if (upd.state === 'applying') { note.textContent = 'Đang khởi động lại...'; note.hidden = false; }
    else { note.hidden = true; }
  }
  const el = document.getElementById('upd-row');
  if (el) el.innerHTML = updInnerHtml();
}
function onUpdateMsg(d) {
  Object.assign(upd, d);
  if (d.current) upd.cur = d.current;
  syncUpdUi();
}

/* ---------- bài đang làm dở ---------- */
const SKEY = 'toeic600.session';
function saveSession() {
  try {
    if (!sess && !fc) { localStorage.removeItem(SKEY); return; }
    localStorage.setItem(SKEY, JSON.stringify({ view: ui.view, sess, fc, ms: sess && sess.t0 ? Date.now() - sess.t0 : 0 }));
  } catch (e) {}
}
function loadSession() {
  try {
    const d = JSON.parse(localStorage.getItem(SKEY));
    if (!d) return;
    if (d.sess && d.sess.items.length && d.sess.items.every(id => ITEMS[id])) {
      sess = d.sess;
      if (sess.t0) { const gap = Date.now() - d.ms - sess.t0; sess.t0 += gap; if (sess.t1) sess.t1 += gap; } // không tính thời gian lúc đóng app
    } else if (d.fc && d.fc.ids.every(w => WORDS[w])) fc = d.fc;
    if (VIEWS.includes(d.view)) ui.view = d.view;
  } catch (e) {}
}

/* ---------- sao lưu ---------- */
function exportData() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' }));
  a.download = 'toeic-tien-do-' + todayStr() + '.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function readBackup(text) {
  const o = JSON.parse(text), isObj = x => x && typeof x === 'object' && !Array.isArray(x);
  if (!isObj(o) || o.v !== 1 || ![o.srs, o.ans, o.days, o.grammar].every(isObj) || !Array.isArray(o.tests)) throw new Error('bad backup');
  o.tests = o.tests.map(t => ({ t: +t.t || 0, kind: String(t.kind), L: +t.L || 0, R: +t.R || 0, total: +t.total || 0, c: +t.c || 0, n: +t.n || 0, exam: +t.exam || undefined }));
  const st = o.settings || {};
  o.settings = { rate: [0.8, 1, 1.15].includes(st.rate) ? st.rate : 1, newPerDay: [5, 10, 15, 20].includes(st.newPerDay) ? st.newPerDay : 10, theme: ['light', 'dark'].includes(st.theme) ? st.theme : 'auto', auto: st.auto !== false, fs: S.settings.fs, mins: MINS.includes(st.mins) ? st.mins : 0, exam: /^\d{4}-\d\d-\d\d$/.test(st.exam) ? st.exam : '', vnuOn: st.vnuOn === true, vnu: /^\d{4}-\d\d-\d\d$/.test(st.vnu) ? st.vnu : '', vnuLv: st.vnuLv === 4 ? 4 : 3 };
  o.vt = (Array.isArray(o.vt) ? o.vt : []).map(t => ({ t: +t.t || 0, e: String(t.e || 1), c: +t.c || 0, n: +t.n || 25, pt: +t.pt || 0 }));
  o.wr = Object.fromEntries(Object.entries(isObj(o.wr) ? o.wr : {}).filter(([, x]) => isObj(x)).map(([k, x]) => [k, { t: String(x.t || ''), d: +x.d || 0 }]));
  o.sp = Object.fromEntries(Object.entries(isObj(o.sp) ? o.sp : {}).map(([k, x]) => [k, +x || 0]));
  o.pet = Object.fromEntries(Object.entries(isObj(o.pet) ? o.pet : {}).filter(([k, x]) => /^[1-4]$/.test(k) && isObj(x) && isObj(x.a) && isObj(x.s)).map(([k, x]) => [k, { a: Object.fromEntries(Object.entries(x.a).map(([q, v]) => [q, String(v)])), s: Object.fromEntries(Object.entries(x.s).map(([q, v]) => [q, +v || 0])) }]));
  if (!isObj(o.tried)) o.tried = {};
  o.plan = null; // lập lại theo tiến độ vừa khôi phục
  o.planLog = Object.fromEntries(Object.entries(isObj(o.planLog) ? o.planLog : {}).filter(([k, x]) => /^\d{4}-\d\d-\d\d$/.test(k) && Array.isArray(x)).map(([k, x]) => [k, [+x[0] || 0, +x[1] || 0]]));
  for (const k of ['tactics', 'read', 'dict', 'vq']) if (!isObj(o[k])) o[k] = {};
  return norm(o);
}
function importData() {
  const f = document.createElement('input');
  f.type = 'file'; f.accept = '.json,application/json';
  f.onchange = async () => {
    if (!f.files[0]) return;
    let next;
    try { next = readBackup(await f.files[0].text()); }
    catch (e) { await ask('Tệp này không phải bản sao lưu của app.', 'Đã hiểu'); return; }
    if (await ask('Thay tiến độ hiện tại bằng bản sao lưu này?', 'Thay')) { S = next; save(); render(); }
  };
  f.click();
}

/* ---------- audio ---------- */
let playing = false, spTok = 0, clip = null;
try { speechSynthesis.getVoices(); } catch (e) {} // gọi sớm để trình duyệt nạp danh sách giọng
function setPlaying(v) {
  playing = v;
  document.querySelectorAll('[data-act="play"],[data-act="dc-play"]').forEach(b => { b.setAttribute('aria-label', v ? 'Dừng' : 'Nghe'); b.innerHTML = v ? ICON.stop : ICON.play; });
  const st = document.getElementById('aud-st'); if (st) st.textContent = v ? 'Đang phát...' : 'Bấm để nghe';
  segLabel();
}
function stopAudio() {
  spTok++;
  try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {}
  if (clip) { clip.onerror = null; clip.pause(); clip = null; }
  setPlaying(false);
}
function webVoices() {
  let vs = [];
  try { vs = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang)); } catch (e) {}
  const us = vs.filter(v => /US/i.test(v.lang));
  const f = /female|samantha|karen|victoria|zira|susan|allison|ava|serena|moira|tessa|fiona|joanna|salli/i;
  const m = /\bmale|daniel|alex|fred|david|mark|aaron|arthur|tom|rishi|oliver|guy/i;
  const W = vs.find(v => f.test(v.name)) || us[0] || vs[0];
  const M = vs.find(v => m.test(v.name) && !f.test(v.name)) || vs.find(v => v !== W) || W;
  const N = vs.find(v => m.test(v.name) && !f.test(v.name) && v !== M) || us[0] || W; // người nam thứ hai
  return { W, M, N };
}
function speak(lines) {
  stopAudio();
  const tok = spTok;
  if (!('speechSynthesis' in window)) { audioNote('Thiết bị này chưa phát được giọng đọc. Bạn bấm "Hiện lời thoại" để đọc nội dung.'); return; }
  const vv = webVoices(), rate = rateNow();
  setPlaying(true);
  lines.forEach((l, i) => {
    const u = new SpeechSynthesisUtterance(l.t);
    u.lang = 'en-US'; u.rate = rate * 0.95;
    const v = vv[l.v]; if (v) u.voice = v;
    u.pitch = l.v === 'M' ? 0.85 : l.v === 'W' ? 1.12 : 1;
    if (i === lines.length - 1) u.onend = u.onerror = () => { if (tok === spTok) setPlaying(false); };
    speechSynthesis.speak(u);
  });
}
/* Có bản ghi thì phát bản ghi, thiếu hoặc lỗi thì dùng giọng đọc của Windows. */
const sayWord = w => sayFile(VOICE[w], [{ v: 'N', t: w }]);
const playItem = it => sayFile(it.mp3 || 'c-' + it.id, linesOf(it), true);
const sayEx = w => sayFile(EXV[w] && 'ex-' + EXV[w], [{ v: 'N', t: WORDS[w].ex }]);
function sayFile(f, lines, long) {
  const tts = () => lines.length ? speak(lines) : audioNote('Không mở được audio của bài này.');
  if (!f) { tts(); return; }
  stopAudio();
  const tok = spTok, back = () => { if (tok === spTok) { clip = null; tts(); } };
  clip = new Audio('voice/' + f + '.mp3');
  clip.playbackRate = rateNow();
  clip.long = !!long;
  clip.ontimeupdate = clip.onloadedmetadata = clip.onseeked = syncClip;
  clip.onerror = back;
  if (long) { setPlaying(true); clip.onended = () => { if (tok === spTok) { setPlaying(false); syncClip(); } }; }
  clip.play().catch(e => { if (e.name !== 'AbortError') back(); });
}
/* Lúc thi luôn phát ở tốc độ thật. */
const rateNow = () => isTest() ? 1 : S.settings.rate || 1;
const mmss = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
/* Dừng rồi phát tiếp từ chỗ cũ. Chưa có bản ghi nào đang mở thì phát từ đầu. */
function toggleClip(start) {
  if (clip && clip.long) { if (clip.paused) { clip.play().catch(() => {}); setPlaying(true); } else pauseClip(); }
  else if (playing) stopAudio(); else start();
}
function pauseClip() { if (clip && clip.long) { clip.pause(); setPlaying(false); } else stopAudio(); }
function seekClip(t) { if (!clip || !clip.long || isTest() || !clip.duration) return; clip.currentTime = Math.min(Math.max(0, t), clip.duration - 0.05); syncClip(); }
function syncClip() {
  const el = document.getElementById('seek'), tm = document.getElementById('tm'); if (!tm) return;
  const on = !!(clip && clip.long && clip.duration), d = on ? clip.duration : 0, t = on ? clip.currentTime : 0;
  tm.textContent = mmss(t) + ' / ' + (on ? mmss(d) : '-:--');
  if (el) { el.disabled = !on; el.max = d || 1; if (!el.matches(':active')) el.value = t; el.style.setProperty('--p', (d ? 100 * t / d : 0) + '%'); }
  const b = document.getElementById('pbar'); if (b) b.style.width = (d ? 100 * t / d : 0) + '%';
  document.querySelectorAll('[data-act=skip]').forEach(x => { x.disabled = !on; });
}
/* Luyện tập thì kéo tua được, lúc thi chỉ có thanh chạy. */
function player() {
  const t = isTest(), k = n => '<button data-act="skip" data-arg="' + n + '" aria-label="' + (n < 0 ? 'Lùi' : 'Tới') + ' 3 giây" disabled>' + (n < 0 ? '−3s' : '+3s') + '</button>';
  return '<div class="player">' + (t ? '<span class="bar"><i id="pbar"></i></span>' : k(-3) + '<input type="range" id="seek" min="0" max="1" step="0.05" value="0" aria-label="Vị trí nghe" disabled>' + k(3)) + '<span id="tm">0:00 / -:--</span></div>';
}
function audioNote(t) { const n = document.getElementById('aud-note'); if (n) n.textContent = t; }
function linesOf(it) {
  if (it.part === 1) return it.o.map((o, i) => ({ v: i % 2 ? 'M' : 'W', t: '(' + L4[i] + ') ' + o }));
  if (it.part === 2) return [{ v: 'W', t: it.q }].concat(it.o.map((o, i) => ({ v: 'M', t: '(' + L4[i] + ') ' + o })));
  return (it.lines || []).map(([s, t]) => ({ v: s, t }));
}
/* Đề nghe của ĐHNN: một tệp mp3 có nhiều đoạn, segs ghi giây bắt đầu và kết thúc của từng đoạn. Có qid thì chỉ lấy đoạn của câu đó. */
function segHtml(it, qid) {
  let n = 0;
  return it.segs.map((g, k) => {
    const a = n, ids = qidsOf(it).slice(n, n += g.n);
    if (qid && !ids.includes(qid)) return '';
    return '<div class="doan"><div><b>' + (qid ? '' : g.n > 1 ? 'Câu ' + (a + 1) + ' đến ' + n : 'Câu ' + (a + 1)) + '</b><button class="btn line sm" data-act="seg" data-arg="' + it.id + ':' + k + '">Nghe đoạn này</button></div>' +
      g.lines.map(([w, t]) => '<p>' + (w && g.lines.length > 1 ? '<span class="sp">' + esc(w) + ':</span> ' : '') + esc(t) + '</p>').join('') + '</div>';
  }).join('');
}
let segOn = '';
const segLabel = () => document.querySelectorAll('[data-act=seg]').forEach(b => { b.textContent = playing && segOn === b.dataset.arg ? 'Dừng' : 'Nghe đoạn này'; });
function playSeg(arg) {
  if (playing && segOn === arg) { stopAudio(); return; }
  const [id, k] = arg.split(':'), it = ITEMS[id], [from, to] = it.segs[k].t;
  sayFile(it.mp3, [], true);
  segOn = arg; segLabel();
  const c = clip;
  c.addEventListener('loadedmetadata', () => { c.currentTime = from; }, { once: true });
  const end = () => { if (c.currentTime < to) return; c.removeEventListener('timeupdate', end); if (clip === c) { segOn = ''; pauseClip(); } };
  c.addEventListener('timeupdate', end);
}
function txHtml(it, qid) {
  if (it.segs) return segHtml(it, qid);
  const who = { M: 'Nam', W: 'Nữ', N: it.part === 3 ? 'Nam 2' : '' };
  if (it.part >= 15 && new Set(it.lines.map(l => l[0])).size === 1) who.M = who.W = '';
  if (it.part === 1) return it.o.map((o, i) => '<p><b>(' + L4[i] + ')</b> ' + esc(o) + '</p>').join('');
  if (it.part === 2) return '<p><span class="sp">Hỏi:</span> ' + esc(it.q) + '</p>' + it.o.map((o, i) => '<p><b>(' + L4[i] + ')</b> ' + esc(o) + '</p>').join('');
  return it.lines.map(([s, t]) => '<p>' + (who[s] ? '<span class="sp">' + who[s] + ':</span> ' : '') + esc(t) + '</p>').join('');
}

const ICON = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 13l4 4L19 7"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 5l-7 7 7 7"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/></svg>',
  stop: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  spk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>'
};

/* ---------- scoring ---------- */
/* Bảng quy đổi tham khảo của Lumi open data (CC BY 4.0): mỗi câu đúng trên 100 ứng với 5 điểm, trừ 5. */
const scale = (c, t) => t ? Math.max(5, Math.min(495, Math.round(100 * c / t) * 5 - 5)) : 5;
const band = s => s >= 600 ? 'Đã chạm mốc 600+' : s >= 450 ? 'Trung cấp (450 đến 595)' : s >= 300 ? 'Cơ bản (300 đến 445)' : 'Mất gốc (dưới 300)';
const stageOf = s => s == null ? 1 : s >= 600 ? 4 : s >= 450 ? 3 : s >= 300 ? 2 : 1;
const lastTest = () => S.tests.length ? S.tests[S.tests.length - 1] : null;

/* ---------- stats helpers ---------- */
function partStat(p) {
  let n = 0, c = 0, w = 0;
  for (const [qid, r] of Object.entries(S.ans)) { if (Q[qid] && Q[qid].part === p) { if (!ITEMS[Q[qid].item].bank) n++; c += r.c; w += r.w; } }
  return { n, acc: c + w ? Math.round(100 * c / (c + w)) : null };
}
const wrongQids = () => Object.entries(S.ans).filter(([q, r]) => Q[q] && r.last === false).map(([q]) => q);
const answeredCount = () => Object.keys(S.ans).filter(q => Q[q]).length;
const dueWords = () => { const t = dayNo(); return ALL_WORDS.filter(w => S.srs[w] && S.srs[w].due <= t); };
const newLeft = () => Math.max(0, (S.settings.newPerDay || 10) - ((S.days[todayStr()] || {}).nw || 0));
const unseen = list => (list || ALL_WORDS).filter(w => !S.srs[w]);
const mastered = () => ALL_WORDS.filter(w => S.srs[w] && S.srs[w].b >= 4).length;
function streak() {
  let n = 0, d = dayNo();
  const act = k => { const x = S.days[strOfDay(k)]; return x && (x.q || x.nw || x.rv); };
  if (!act(d)) d--;
  while (act(d)) { n++; d--; }
  return n;
}

/* ---------- path ---------- */
const STAGES = [
  { n: 1, name: 'Nền móng', range: '0 đến 300 điểm', goal: 'Làm quen dạng đề, nắm từ loại và thì cơ bản.' },
  { n: 2, name: 'Cơ bản', range: '300 đến 450 điểm', goal: 'Mở rộng từ vựng công sở, nghe hội thoại, chắc ngữ pháp Part 5.' },
  { n: 3, name: 'Tăng tốc', range: '450 đến 600 điểm', goal: 'Nghe bài nói dài, đọc hiểu Part 7, làm mini test.' },
  { n: 4, name: 'Về đích', range: '600+ điểm', goal: 'Giữ điểm ổn định trên 600 và sửa hết lỗi sai.' }
];
/* Mỗi mã là một bài: s = chiến thuật, g = ngữ pháp, w = họ từ, r = kiểm tra chuyên đề ngữ pháp, c = điền từ vào câu, v = từ vựng theo chủ đề, q = trắc nghiệm từ, t = nhóm từ theo tần suất,
 * x = đề mẫu có audio thu sẵn, d = nghe chép, pX:n = làm n câu Part X, m = mini test, e = đề 200 câu. */
const PLAN = {
  1: 's1 v0 g1 p5:10 s2 p1:6 v17 g2 d1 c0 v23 g6 s3 p2:10 d6 g28 v18 g17 w1 p5:20 q17 d11 v15 g3 g27 d16 q23 p1:12 x2 m1',
  2: 's8 v1 g4 v13 c1 p5:35 g5 g29 d2 s4 p2:25 v12 g11 d7 w2 g7 v2 g31 s5 p3:9 d12 g13 v14 c13 g12 p5:55 s9 p6:8 d17 v39 v16 g8 g34 v19 d21 c39 t0 w3 g19 d26 v24 v26 x1 x3 q12 q1 m2',
  3: 's6 v3 g9 g32 p3:21 t1 s7 p4:12 g10 g30 d3 v20 g16 g33 p5:80 w4 s10 p7:12 d8 v40 v21 g18 r4 v4 g20 d13 c40 t2 p4:30 g22 g24 r1 v5 d18 s12 p7:30 g35 v35 g14 v22 d22 w5 g21 p6:20 t3 d27 v25 v27 v28 c35 v30 v31 x4 q20 q21 m3 e1',
  4: 's11 p7:50 v6 g15 v7 t4 g23 r3 d4 v36 v8 g25 g36 v9 t5 g26 r5 p5:110 w6 r2 v10 d9 v37 v11 t6 g37 r6 p3:45 d14 x5 d19 t7 v38 d23 d28 s13 p4:45 t8 c36 d5 d10 d15 p7:80 c37 t9 d20 d24 c38 d29 d30 p5:200 p2:50 t10 d25 v29 v32 v33 v34 x6 s14 e2 hit wrong k600'
};
function unitOf(id, s) {
  const n = +id.slice(1).split(':')[0];
  switch (id === 'hit' || id === 'wrong' ? id : id[0]) {
    case 's': return { s, id, type: 'tactic', ref: id, name: TACT[id].name };
    case 'g': case 'w': return { s, id, type: 'grammar', ref: id, name: GRAM[id].name };
    case 'r': return { s, id, type: 'track', ref: id, name: 'Kiểm tra chuyên đề: ' + TRACK[id].name };
    case 'c': return { s, id, type: 'cloze', ti: n, name: 'Điền từ vào câu: ' + TOPICS[n].name };
    case 'v': return { s, id, type: 'vocab', ti: n, name: TOPICS[n].name };
    case 'q': return { s, id, type: 'vquiz', ti: n, name: 'Kiểm tra từ: ' + TOPICS[n].name };
    case 't': return TOPICS[TSL_START + n] && { s, id, type: 'vocab', ti: TSL_START + n, name: TOPICS[TSL_START + n].name };
    case 'd': { const d = D.dictation.find(x => x.id === id); return { s, id, type: 'dict', ref: id, name: d.name + ', mức ' + d.lv }; }
    case 'p': { const need = +id.split(':')[1]; return { s, id, type: 'part', part: n, need, name: 'Part ' + n + ', ' + PARTS[n].full + ': đủ ' + need + ' câu' }; }
    case 'm': return { s, id, type: 'test', need: n, min: 0, name: 'Mini test lần ' + n };
    case 'e': return { s, id, type: 'exam', n, name: 'Thi thử Đề ' + n };
    case 'x': return { s, id, type: 'sample', n, name: 'Part 1 và 2, bộ ' + n };
    case 'hit': return { s, id, type: 'test', need: 2, min: 600, name: 'Đạt 600 điểm ở 2 bài kiểm tra' };
    case 'wrong': return { s, id, type: 'wrong', name: 'Sửa hết câu sai' };
    case 'k': return { s, id, type: 'master', need: n, name: 'Thuộc chắc ' + n + ' từ' };
  }
}
const UNITS = Object.entries(PLAN).flatMap(([s, l]) => l.split(' ').filter(id => !/^d\d/.test(id)).map(id => unitOf(id, +s)).filter(Boolean));
function unitProg(u) {
  if (u.type === 'vocab') { const ws = TOPIC_WORDS[u.ti]; return [ws.filter(w => S.srs[w]).length, ws.length]; }
  if (u.type === 'vquiz') return [Math.min(80, +S.vq[TOPICS[u.ti].name] || 0), 80];
  if (u.type === 'cloze') return [Math.min(80, +S.vq[clozeKey(u.ti)] || 0), 80];
  if (u.type === 'track') return [Math.min(80, +S.vq[u.ref] || 0), 80];
  if (u.type === 'grammar') return [S.grammar[u.ref] ? 1 : 0, 1];
  if (u.type === 'tactic') return [S.tactics[u.ref] ? 1 : 0, 1];
  if (u.type === 'dict') return [Math.min(70, +S.dict[u.ref] || 0), 70];
  if (u.type === 'part') return [Math.min(u.need, partStat(u.part).n), u.need];
  if (u.type === 'test') return [Math.min(u.need, S.tests.filter(t => (t.kind === 'mini' || t.kind === 'full') && t.total >= u.min).length), u.need];
  if (u.type === 'sample') { const l = D.samples[u.n - 1]; return [l.filter(q => S.ans[q]).length, l.length]; }
  if (u.type === 'exam') return [examRuns(u.n).length ? 1 : 0, 1];
  if (u.type === 'wrong') return [answeredCount() >= 40 && !wrongQids().length ? 1 : 0, 1];
  return [Math.min(u.need, mastered()), u.need];
}
const clozeKey = ti => TOPICS[ti].name + ' (điền từ)';
const unitDone = u => { const [a, b] = unitProg(u); return a >= b; };
function curStage() {
  const lt = lastTest(); let s = stageOf(lt ? lt.total : null);
  while (s < 4 && UNITS.filter(u => u.s === s).every(unitDone)) s++;
  return s;
}
function nextUnit() { const s = curStage(); return UNITS.find(u => u.s >= s && !unitDone(u)) || UNITS.find(u => !unitDone(u)) || null; }
function unitSub(u) {
  const [a, b] = unitProg(u);
  switch (u.type) {
    case 'wrong': { const w = wrongQids().length; return answeredCount() < 40 ? 'cần làm ít nhất 40 câu' : w ? 'còn ' + w + ' câu' : 'không còn câu sai'; }
    case 'vocab': return a + '/' + b + ' từ đã học';
    case 'vquiz': return a ? 'tốt nhất ' + S.vq[TOPICS[u.ti].name] + '%, cần 80%' : '15 câu, cần đúng 80%';
    case 'cloze': return a ? 'tốt nhất ' + S.vq[clozeKey(u.ti)] + '%, cần 80%' : 'nhớ từ trong câu, cần đúng 80%';
    case 'track': return a ? 'tốt nhất ' + S.vq[u.ref] + '%, cần 80%' : '15 câu trộn, cần đúng 80%';
    case 'dict': return a ? 'tốt nhất ' + S.dict[u.ref] + '%, cần 70%' : DSET[u.ref].s.length + ' câu, cần đúng 70%';
    case 'grammar': return Math.min(GMAX, POOL[5].filter(id => ITEMS[id].t === u.ref).length) + ' câu ôn tập';
    case 'tactic': return 'bài giảng và ôn tập';
    case 'part': case 'sample': return a + '/' + b + ' câu đã làm';
    case 'test': return u.min ? a + '/' + b + ' bài đạt' : '38 câu, 25 phút';
    case 'exam': return '200 câu, 120 phút';
    default: return a + '/' + b + ' từ';
  }
}

/* ---------- trợ lý học tập: mỗi ngày xếp một danh sách việc vừa với số phút người học có ---------- */
const PMIN = { 1: 5, 2: 5, 3: 8, 4: 8, 5: 6, 6: 8, 7: 12, 11: 5, 12: 6, 13: 6, 14: 8 }; // số phút cho một lượt luyện
const PQ = { 1: 10, 2: 10, 3: 9, 4: 9, 5: 10, 6: 8, 7: 9, 11: 7, 12: 8, 13: 10, 14: 5 };
const WMIN = 0.6, RMIN = 0.17; // phút cho một từ mới, một từ ôn
const LESSON = { grammar: 8, tactic: 4 }; // bài học chia làm nhiều lần được, nên ngày ít phút vẫn xếp vào
const uMin = u => ({ tactic: 7, grammar: 12, vquiz: 4, cloze: 5, track: 6, dict: 8, sample: 15, test: 25, exam: 120 })[u.type] || (u.type === 'part' ? PMIN[u.part] : 5);
const UNIT = Object.fromEntries(UNITS.map(u => [u.id, u]));
if (S.plan) S.plan.tasks = S.plan.tasks.filter(t => t.k === 'unit' ? UNIT[t.ref] : t.k === 'vexam' ? VT[t.ref] : t.k === 'vwr' ? VNU.write.some(w => w.id === t.ref) : t.k === 'vsp' ? VNU.speak.some(x => x.id === t.ref) : true);
const vtName = t => 'Thi thử ' + (t.sk === 'L' ? 'nghe' : 'đọc') + ' VNU bậc ' + t.lv + ', ' + t.name.replace(/^Đề (đọc|nghe) /, 'Đề ');
const examLeft = (day = dayNo()) => S.settings.exam ? dayNo(S.settings.exam) - day : null;
const dm = n => { const [, m, d] = strOfDay(n).split('-'); return d + '/' + m; };
const wday = n => (n + 4) % 7; // 0 là Chủ nhật
const WD = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
const isReal = t => t.kind === 'mini' || t.kind === 'full';
const tDay = t => { const d = new Date(t.t); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };

/* Ngày còn lại tới bài thi VNU; null khi chưa đặt ngày, đang tắt hoặc đã thi xong. */
const vnuLeft = (day = dayNo()) => S.settings.vnuOn && S.settings.vnu && dayNo(S.settings.vnu) >= day ? dayNo(S.settings.vnu) - day : null;
const vnuOn = (day = dayNo()) => S.settings.vnuOn && (!S.settings.vnu || dayNo(S.settings.vnu) >= day);
const lv = () => S.settings.vnuLv === 4 ? 4 : 3, ofLv = x => (x.lv || 3) === lv();
/* Bài học: bậc 4 học bài riêng trước rồi dùng lại các bài điền từ, đúng sai, đọc hiểu của bậc 3. */
/* Từ bậc 4 chỉ đưa vào khi đang ôn bậc 4. */
const vtis = () => VTI.filter(i => TOPICS[i].lv !== 4 || lv() === 4);
const vles = () => { const l = D.tactics.filter(t => t.vnu); return lv() === 4 ? l.filter(t => t.lv === 4).concat(l.filter(t => ['n2', 'n3', 'n4', 'n10', 'n11'].includes(t.id))) : l.filter(t => t.lv !== 4); };
const vparts = () => lv() === 4 ? [12, 13, 14] : VP;
const SPEAK = Object.fromEntries(VNU.speak.map(x => [x.id, x])), TLES = D.tactics.filter(t => !t.vnu), WRITE = Object.fromEntries(VNU.write.map(w => [w.id, w]));
const vBest = e => S.vt.filter(t => String(t.e) === e).reduce((m, t) => Math.max(m, t.pt), -1);
/* Việc ôn VNU chiếm khoảng hai phần ba số phút: bài học, đề đọc mỗi tuần, bài viết cách ngày, còn lại luyện phần đúng ít nhất. */
/* Đề ít làm nhất của bậc đang ôn, xen kẽ đọc và nghe. */
function nextVt(c) {
  const l = VNU.tests.filter(ofLv), r = l.filter(t => t.sk === 'R'), h = l.filter(t => t.sk === 'L'), all = r.flatMap((t, i) => [t, h[i]]).concat(h.slice(r.length)).filter(Boolean);
  const n = t => S.vt.filter(x => String(x.e) === t.id).length + (c.vx[t.id] || 0);
  return all.reduce((a, b) => n(b) < n(a) ? b : a);
}
function vnuTasks(c, add, has, use) {
  c.vx = c.vx || {}; let room = c.B * 0.67; const left = vnuLeft(c.day), put = (k, min, x) => { add(k, min, x); room -= min; }, why = left != null ? 'Còn ' + left + ' ngày là thi VNU bậc ' + lv() : 'Bạn đang ôn thi VNU bậc ' + lv();
  const les = vles().find(t => !S.tactics[t.id] && !has(t.id)), ls = c.vlast ?? (S.vt.length ? tDay(S.vt[S.vt.length - 1]) : -999);
  if (les) { put('vles', 7, { ref: les.id, why }); use(les.id); }
  const nt = nextVt(c);
  if (c.B >= 45 && !has('vexam') && c.day - ls >= (left != null && left <= 14 ? 3 : 7) && (!les || (left != null && left <= 7))) { c.vx[nt.id] = (c.vx[nt.id] || 0) + 1; put('vexam', nt.mins, { ref: nt.id, why: why + '. Làm trọn một đề để quen giờ' }); c.vlast = c.day; return; }
  if (c.day % 2 === 0 && room >= 18 && !has('vwr')) { const w = VNU.write.filter(w => ofLv(w) && !(S.wr[w.id] || {}).d && !has(w.id))[0]; if (w) { put('vwr', w.mins, { ref: w.id, why: 'Phần viết chiếm một phần tư điểm' }); use(w.id); } }
  if (c.day % 2 && room >= 14 && !has('vsp')) { const x = VNU.speak.find(x => ofLv(x) && !S.sp[x.id] && !has('sp' + x.id)); if (x) { put('vsp', 8, { ref: x.id, why: 'Phần nói chiếm một phần tư điểm' }); use('sp' + x.id); } }
  const ps = vparts().filter(p => !has('part' + p)).map(p => ({ p, a: (partStat(p).acc ?? 40) + ((p * 3 + c.day) % 4) * 10 })).sort((x, y) => x.a - y.a);
  for (const { p } of ps) if (room >= PMIN[p] - 1) put('part', PMIN[p], { ref: p, why });
}

/* Phần yếu nhất: Part có từ 10 câu trở lên và đúng dưới 75%. */
function weakPart() {
  return [1, 2, 3, 4, 5, 6, 7].map(p => ({ p, ...partStat(p) })).filter(x => x.n >= 10 && x.acc < 75).sort((a, b) => a.acc - b.acc)[0] || null;
}
/* Bài ngữ pháp đã học mà vẫn còn từ 3 câu sai. */
function weakGram() {
  const m = {};
  for (const q of wrongQids()) { const g = ITEMS[Q[q].item].t; if (Q[q].part === 5 && S.grammar[g]) m[g] = (m[g] || 0) + 1; }
  const g = Object.entries(m).filter(x => x[1] >= 3).sort((a, b) => b[1] - a[1])[0];
  return g ? { g: g[0], n: g[1] } : null;
}
/* Từ mới lấy theo chủ đề đang học trong lộ trình, hết mới lấy ngoài. */
function nextWords(n) {
  const s = curStage(), out = new Set();
  if (vnuOn()) for (const ti of vtis()) unseen(TOPIC_WORDS[ti]).forEach(w => out.add(w)); // đang ôn VNU thì học từ VNU trước
  for (const u of UNITS.filter(u => u.type === 'vocab' && u.s >= s)) { if (out.size >= n) break; unseen(TOPIC_WORDS[u.ti]).forEach(w => out.add(w)); }
  if (out.size < n) unseen().forEach(w => out.add(w));
  return [...out].slice(0, n);
}
/* Số ngày nghỉ liền trước hôm nay. */
function gapDays() {
  const ks = Object.keys(S.days).filter(k => k < todayStr() && (S.days[k].q || S.days[k].nw || S.days[k].rv)).sort();
  return ks.length ? dayNo() - dayNo(ks[ks.length - 1]) - 1 : 0;
}
function loadFactor() {
  const gap = gapDays();
  if (gap >= 3) return [0.6, 'Bạn đã nghỉ ' + gap + ' ngày, nên hôm nay khối lượng nhẹ hơn để lấy lại nhịp.'];
  const l = Object.keys(S.planLog).filter(k => k < todayStr()).sort().slice(-2).map(k => S.planLog[k]);
  if (l.length === 2 && l.every(x => x[1] && x[0] / x[1] < 0.5)) return [0.7, 'Hai kế hoạch gần nhất bạn làm chưa được một nửa, nên hôm nay có ít việc hơn.'];
  return [1, ''];
}

/* Xếp việc cho một ngày. c: day, B (phút), used (bài đã xếp), due, wrong, nw (từ mới đã học), last (ngày kiểm tra gần nhất), lastFull, tested, sim (xem trước). */
function buildTasks(c) {
  const out = [], left = examLeft(c.day), add = (k, min, x) => { out.push({ k, min: Math.max(1, Math.round(min)), ...x }); room -= min; };
  let room = c.B;
  const has = k => c.used.has(k), use = k => c.used.set(k, (c.used.get(k) || 0) + 1);
  const dueN = Math.min(c.due, 40, Math.max(10, Math.floor(c.B * 0.4 / RMIN)));
  const review = () => { if (dueN && !has('due')) add('due', dueN * RMIN, { n: dueN, left: c.due - dueN, why: c.due > dueN ? 'Có ' + c.due + ' từ đến hạn, hôm nay ôn trước ' + dueN + ' từ' : 'Đến lúc sắp quên, ôn bây giờ là nhớ lâu nhất' }); };
  const vn = vnuOn(c.day), vl = vnuLeft(c.day);
  if (left === 0 || vl === 0) return out; // ngày thi: không giao việc
  if (vl === 1) { review(); return out; }
  if (left === 1) { review(); if (!has('s14') && !S.tactics.s14) add('unit', 4, { ref: 's14', why: 'Mai thi rồi. Chỉ đọc nhẹ, không học thêm phần mới' }); return out; }
  if (vn) { review(); vnuTasks(c, add, has, use); }
  if (!c.tested && !has('place') && (!vn || room >= 15)) add('place', 15, { why: 'Trợ lý cần biết trình độ để xếp bài đúng sức' });

  // Thi thử 200 câu: Chủ nhật hoặc ngày rảnh từ 90 phút, khi lộ trình đã tới đề thi hoặc còn dưới 4 tuần
  const ahead = UNITS.filter(u => u.s >= c.stage && !unitDone(u) && !has(u.id));
  const near = left != null && left > 2 && left <= 28, exam = ahead.find(u => u.type === 'exam');
  const reach = exam && ahead.findIndex(u => u === exam) < 6;
  if (!vn && c.tested && !has('test') && (wday(c.day) === 0 || c.B >= 90) && c.B >= 45 && c.day - c.lastFull >= 7 && (near || reach)) {
    review();
    const n = exam ? exam.n : examRuns(1).length <= examRuns(2).length ? 1 : 2;
    add('exam', 120, { ref: n, why: near ? 'Còn ' + left + ' ngày là thi, mỗi tuần nên làm một đề trọn vẹn' : 'Lộ trình đã tới đề thi thử. Hôm nay chỉ cần làm đề này' });
    use('test'); if (exam) use(exam.id); c.last = c.lastFull = c.day;
    return out;
  }
  if (!vn) review();
  // Từ mới: giảm khi từ ôn bị dồn hoặc sát ngày thi
  let nw = Math.min(c.npd, Math.floor(c.B * 0.7)), w1 = '';
  if (c.due > 120) nw = 0; else if (c.due > 60) { nw = Math.ceil(nw / 2); w1 = 'Giảm một nửa vì từ cần ôn đang dồn lại'; }
  if (left != null && left > 1 && left <= 7) { nw = Math.min(nw, 5); w1 = 'Sát ngày thi, ưu tiên ôn hơn học mới'; }
  nw = Math.min(nw - c.nw, c.unseen);
  if (nw > 0 && !has('new') && (out.every(t => t.k !== 'place') || room >= nw * WMIN)) { add('new', nw * WMIN, { n: nw, why: w1 }); c.unseen -= nw; }

  const gap = left != null && left <= 21 ? 5 : c.B >= 30 ? 7 : 14;
  if (c.tested && !has('test') && c.day - c.last >= gap && (!vn || room >= 25)) { add('mini', 25, { why: 'Đã ' + (c.day - c.last) + ' ngày chưa kiểm tra. Kết quả giúp chỉnh kế hoạch tuần tới' }); use('test'); c.last = c.day; }
  if (c.wrong >= 5 && !has('fix') && room >= 5 && (c.B >= 30 || c.day % 2)) { const big = c.wrong > 40 && room >= 24; add('fix', big ? 12 : 6, { n: big ? 20 : 10, why: 'Còn ' + c.wrong + ' câu sai. Làm lại để không mất điểm ở lỗi cũ' }); use('fix'); }
  if (!c.sim && !has('weak') && room >= 6 && (c.B >= 45 || c.day % 2 === 0)) {
    const g = weakGram(), p = weakPart();
    if (g && !has(g.g) && (!p || c.day % 2)) { add('gram', 8, { ref: g.g, why: 'Bạn còn sai ' + g.n + ' câu thuộc bài này' }); use('weak'); use(g.g); }
    else if (p && !has('part' + p.p) && room >= PMIN[p.p] * 0.8) { add('part', PMIN[p.p], { ref: p.p, why: 'Phần yếu nhất của bạn, mới đúng ' + p.acc + '%' }); use('weak'); use('part' + p.p); }
  }
  // Phần còn lại: bài tiếp theo trong lộ trình
  let trk = 0, days = new Set(out.filter(t => t.k === 'part').map(t => t.ref));
  for (const u of ahead) {
    if (room < 4) break;
    const m = uMin(u);
    if (['vocab', 'exam', 'wrong', 'master'].includes(u.type) || (LESSON[u.type] || m) > room + 4) continue;
    if (u.type === 'test') { if (u.min || has('test') || !c.tested || c.day - c.last < 3) continue; add('mini', m, { why: 'Bài kiểm tra trong lộ trình, giai đoạn ' + u.s }); use('test'); use(u.id); c.last = c.day; continue; }
    if ((u.type === 'vquiz' || u.type === 'cloze') && unseen(TOPIC_WORDS[u.ti]).length) continue; // học hết từ rồi mới kiểm tra
    if (c.day - (S.tried[u.id] ?? -9) < 3) continue; // vừa làm chưa đạt thì vài hôm nữa quay lại
    if (u.type === 'track') { if (trk) continue; trk = 1; }
    if (u.type === 'part') {
      const [a, b] = unitProg(u), k = 'u' + u.id;
      if (days.has(u.part) || has('part' + u.part) || a + (c.used.get(k) || 0) * PQ[u.part] >= b) continue;
      days.add(u.part); use(k); add('part', m, { ref: u.part, why: 'Lộ trình giai đoạn ' + u.s + ', đã làm ' + a + '/' + b + ' câu' });
      continue;
    }
    use(u.id); add('unit', m, { ref: u.id, why: 'Bài tiếp theo của giai đoạn ' + u.s });
  }
  // Còn dư giờ thì luyện thêm Part đúng ít nhất, xoay vòng để không lặp mỗi ngày
  if (c.tested || !out.length) {
    const ps = [1, 2, 3, 4, 5, 6, 7].filter(p => !days.has(p) && !has('part' + p)).map(p => ({ p, a: (partStat(p).acc ?? 50) + ((p * 3 + c.day) % 7) * 6 })).sort((x, y) => x.a - y.a);
    for (const { p } of ps) if (room >= PMIN[p] - 1 || !out.length) add('part', PMIN[p], { ref: p, why: 'Luyện thêm để giữ nhịp' });
  }
  return out;
}
function ctxNow(B) {
  const day = dayNo(), real = S.tests.filter(isReal), full = S.tests.filter(t => t.kind === 'full'), at = l => l.length ? tDay(l[l.length - 1]) : -999;
  return { day, B, used: new Map(), due: dueWords().length, wrong: wrongQids().length, nw: (S.days[todayStr()] || {}).nw || 0, npd: S.settings.newPerDay, unseen: unseen().length, stage: curStage(),
    last: at(real.length ? real : S.tests), lastFull: at(full), tested: S.tests.length > 0 };
}
const taskKey = t => t.k === 'part' ? 'part' + t.ref : t.k === 'unit' || t.k === 'gram' || t.k === 'vles' ? t.ref : t.k === 'mini' || t.k === 'exam' ? 'test' : t.k;
/* Lập kế hoạch hôm nay. Lập lại trong ngày thì giữ việc đã xong và chỉ xếp phần phút còn lại. */
function makePlan(B) {
  const old = S.plan && S.plan.d === todayStr() ? S.plan : null, kept = old ? old.tasks.filter(t => t.fin) : [], skip = old ? old.skip : [];
  const [f, note] = loadFactor(), c = ctxNow(B - kept.reduce((s, t) => s + t.min, 0));
  if (!old || !old.own) c.B = Math.round(c.B * f);
  for (const t of kept) c.used.set(taskKey(t), 1);
  for (const k of skip) c.used.set(k, 9);
  const own = !!(old && old.own);
  S.plan = { d: todayStr(), B, own, note: own ? '' : note, skip, ct: old ? old.ct : Date.now(), tasks: kept.concat(c.B >= 4 || !kept.length ? buildTasks(c) : []) };
  for (const t of S.plan.tasks) if (t.k === 'new' && t.to == null) t.to = c.nw + t.n;
}
function plan() {
  if (!S.settings.mins) return null;
  if (!S.plan || S.plan.d !== todayStr()) {
    if (S.plan) S.planLog[S.plan.d] = [S.plan.tasks.filter(t => t.fin).length, S.plan.tasks.length];
    const ks = Object.keys(S.planLog).sort(); while (ks.length > 60) delete S.planLog[ks.shift()];
    S.plan = null; makePlan(S.settings.mins); save();
  }
  return S.plan;
}
/* Đánh dấu việc đã xong, kể cả khi người học làm từ màn khác. */
function planSync() {
  if (!S.plan || S.plan.d !== todayStr()) return;
  const nw = (S.days[todayStr()] || {}).nw || 0, tests = S.tests.filter(t => t.t >= S.plan.ct);
  for (const t of S.plan.tasks) {
    if (t.fin) continue;
    if (t.k === 'due') t.fin = dueWords().length <= t.left;
    else if (t.k === 'new') t.fin = nw >= t.to || !unseen().length;
    else if (t.k === 'place') t.fin = tests.length > 0;
    else if (t.k === 'mini') t.fin = tests.some(isReal);
    else if (t.k === 'exam') t.fin = tests.some(x => x.kind === 'full');
    else if (t.k === 'unit') t.fin = unitDone(UNIT[t.ref]);
    else if (t.k === 'fix') t.fin = !wrongQids().length;
    else if (t.k === 'vles') t.fin = !!S.tactics[t.ref];
    else if (t.k === 'vexam') t.fin = S.vt.some(x => x.t >= S.plan.ct);
    else if (t.k === 'vsp') t.fin = (S.sp[t.ref] || 0) >= S.plan.ct;
    else if (t.k === 'vwr') t.fin = ((S.wr[t.ref] || {}).d || 0) >= S.plan.ct;
  }
}
/* Một lượt bài vừa kết thúc. Trắc nghiệm chưa đạt vẫn tính là xong việc hôm nay, bài đó sẽ quay lại hôm sau. */
function planTick(k, ref) {
  const t = S.plan && S.plan.tasks.find(t => !t.fin && t.k === k && (ref == null || String(t.ref) === String(ref)));
  if (t) t.fin = true;
}
const tickUnit = f => { const u = UNITS.find(f); if (u) S.tried[u.id] = dayNo(); const t = S.plan && S.plan.tasks.find(t => !t.fin && t.k === 'unit' && f(UNIT[t.ref])); if (t) t.fin = true; };
const planLeft = () => S.plan && S.plan.d === todayStr() ? S.plan.tasks.filter(t => !t.fin) : [];
function taskName(t) {
  switch (t.k) {
    case 'place': return 'Kiểm tra trình độ';
    case 'due': return 'Ôn ' + t.n + ' từ đến hạn';
    case 'new': return 'Học ' + t.n + ' từ mới';
    case 'fix': return 'Sửa câu từng làm sai';
    case 'mini': return 'Mini test 38 câu';
    case 'exam': return 'Thi thử Đề ' + t.ref;
    case 'gram': return 'Xem lại: ' + GRAM[t.ref].name;
    case 'part': return 'Luyện ' + PARTS[t.ref].name + ', ' + PARTS[t.ref].full;
    case 'vles': return TACT[t.ref].name;
    case 'vexam': return vtName(VT[t.ref]);
    case 'vsp': return 'Nói VNU. ' + SPEAK[t.ref].name;
    case 'vwr': return 'Viết VNU. ' + WRITE[t.ref].name;
    default: return UNIT[t.ref].name;
  }
}
function taskWhy(t) {
  if (t.k !== 'new' || t.why) return t.why;
  if (vnuOn() && vtis().some(ti => unseen(TOPIC_WORDS[ti]).length)) return 'Từ hay gặp trong đề VNU';
  const w = nextWords(1)[0]; const tp = w && TOPICS[WORDS[w].ti]; return tp ? (tp.tsl || /^600/.test(tp.name) ? '' : 'Chủ đề ') + tp.name : 'Theo lộ trình';
}
function runTask(t) {
  const nw = (S.days[todayStr()] || {}).nw || 0;
  switch (t.k) {
    case 'place': startPlacement(); break;
    case 'due': startFc(shuffle(dueWords()).slice(0, Math.max(1, dueWords().length - t.left)), 'Ôn từ đến hạn'); break;
    case 'new': startFc(nextWords(Math.max(1, t.to - nw)), 'Học từ mới'); break;
    case 'fix': startReview(t.n); break;
    case 'mini': startMini(); break;
    case 'exam': startExam(t.ref); break;
    case 'gram': openLesson = t.ref; go('lessons'); break;
    case 'part': startPart(t.ref); break;
    case 'vles': openLesson = t.ref; go('lessons'); break;
    case 'vexam': startVnu(t.ref); break;
    case 'vwr': openWrite = t.ref; go('vnu'); break;
    case 'vsp': openSpeak = t.ref; go('vnu'); break;
    default: openUnit(UNIT[t.ref]);
  }
}
/* Nút đi tiếp ở màn kết thúc bài. */
function planBtn(cls = '') {
  if (!S.plan || S.plan.d !== todayStr() || !S.plan.tasks.length) return '';
  const l = planLeft();
  return l.length ? btn('plan-next', 'Việc tiếp: ' + esc(taskName(l[0])), cls) : btn('go', 'Xong kế hoạch hôm nay', cls, 'home');
}
/* Ước tính ngày học xong ba giai đoạn đầu, là mốc 600. */
function pace() {
  const us = UNITS.filter(u => u.s >= curStage() && u.s <= 3 && !unitDone(u)); if (!us.length) return '';
  let m = 0, w = new Set();
  for (const u of us) {
    if (u.type === 'vocab') unseen(TOPIC_WORDS[u.ti]).forEach(x => w.add(x));
    else if (u.type === 'part') { const [a, b] = unitProg(u); m += Math.ceil((b - a) / PQ[u.part]) * PMIN[u.part]; }
    else m += uMin(u);
  }
  const B = S.settings.mins, need = b => Math.max(m / (b * 0.6), w.size / S.settings.newPerDay), days = Math.ceil(need(B)), left = examLeft();
  let s = 'Với ' + B + ' phút mỗi ngày, bạn học xong giai đoạn 3 vào khoảng ' + strOfDay(dayNo() + days).split('-').reverse().join('/') + '.';
  if (left > 1 && days > left) { const b = [30, 45, 60, 90].find(b => b > B && need(b) <= left); s += b ? ' Muốn kịp ngày thi thì cần khoảng ' + b + ' phút mỗi ngày.' : ' Khó kịp hết lộ trình trước ngày thi, nên hãy ưu tiên câu sai, phần yếu và thi thử.'; }
  return s;
}
/* Xem trước 6 ngày tới, giả sử làm đủ kế hoạch mỗi ngày. */
function weekAhead() {
  const c = ctxNow(S.settings.mins), t0 = dayNo(), out = [];
  c.sim = true; c.tested = true; c.vx = {}; for (const t of S.plan.tasks) if (t.k === 'vexam' && !t.fin) { c.vx[t.ref] = 1; c.vlast = t0; } if (c.last < 0) c.last = t0;
  for (const t of S.plan.tasks) { if (t.k === 'unit' || t.k === 'vles' || t.k === 'vwr') c.used.set(t.ref, 1); if (t.k === 'vsp') c.used.set('sp' + t.ref, 1); if (t.k === 'mini' || t.k === 'exam') c.last = t0; if (t.k === 'exam') { c.lastFull = t0; UNITS.filter(u => u.type === 'exam' && u.n === t.ref).forEach(u => c.used.set(u.id, 1)); } if (t.k === 'part' && !t.fin) { const u = UNITS.find(u => u.type === 'part' && u.part === t.ref && u.s >= c.stage && !unitDone(u)); if (u) c.used.set('u' + u.id, 1); } }
  const learned = [S.plan.tasks.filter(t => t.k === 'new').reduce((s, t) => s + t.n, 0)];
  for (let i = 1; i <= 6; i++) {
    const day = t0 + i;
    // từ mới quay lại sau 2 ngày rồi sau 4 ngày nữa
    c.day = day; c.nw = 0; c.wrong = 0; c.due = ALL_WORDS.filter(w => S.srs[w] && S.srs[w].due === day).length + (learned[i - 2] || 0) + (learned[i - 6] || 0);
    c.used.delete('test'); const ts = buildTasks(c); learned[i] = ts.filter(t => t.k === 'new').reduce((s, t) => s + t.n, 0);
    out.push({ day, ts });
  }
  return out;
}
const mins = l => l.reduce((s, t) => s + t.min, 0);
const segs = (act, cur, list) => '<div class="seg">' + list.map(([v, l]) => '<button class="' + (v === cur ? 'on' : '') + '" aria-pressed="' + (v === cur) + '" data-act="' + act + '" data-arg="' + v + '">' + l + '</button>').join('') + '</div>';
const MINS = [15, 30, 45, 60, 90];
const examInput = () => '<input type="date" id="exam" aria-label="Ngày thi" min="' + todayStr() + '" value="' + esc(S.settings.exam) + '">';

/* ---------- UI state ---------- */
const VIEWS = ['home', 'path', 'vocab', 'practice', 'vnu', 'dictation', 'lessons', 'progress', 'settings'];
let openTopic = null; // chủ đề từ vựng cần mở ngay sau khi chuyển trang
let openWrite = null; // đề viết VNU cần mở ngay sau khi chuyển trang
let openSpeak = null; // bài nói VNU cần mở ngay sau khi chuyển trang
let openLesson = null; // bài cần mở ngay sau khi chuyển sang trang Ngữ pháp
let ui = { view: 'home', topic: null, lesson: null, step: null, stage: null, write: null, speak: null, pet: 0, petK: 'R1', q: '' };
let vq = null, dc = null; // trắc nghiệm từ, nghe chép
let sess = null;   // question session
let fc = null;     // flashcard session

/* ---------- sessions ---------- */
function pickItems(p, n, pool = POOL[p]) {
  const fresh = [], wrong = [], rest = [];
  for (const id of pool) {
    const qs = qidsOf(ITEMS[id]);
    if (qs.some(q => !S.ans[q])) fresh.push(id);
    else if (qs.some(q => S.ans[q].last === false)) wrong.push(id);
    else rest.push(id);
  }
  return shuffle(fresh).concat(shuffle(wrong), shuffle(rest)).slice(0, n);
}
function startSess(mode, items, title, extra) {
  stopAudio(); fc = vq = dc = null;
  sess = Object.assign({ mode, title, items, idx: 0, ans: {}, checked: {}, tx: false, done: false, res: null }, extra || {});
  render(); toTop(); autoPlay();
}
/* Số phút cho từng bài thi. Đề 200 câu theo đúng đề thật: 120 phút. */
const LIMIT = { placement: 15, mini: 25, full: 120, vnu: 40 }, limitMin = () => sess.mins || LIMIT[sess.mode];
/* Đề 200 câu chia hai phần như thi thật: nghe 45 phút, đọc 75 phút. Sang phần đọc rồi thì không quay lại phần nghe. */
const HEAR = 45, READ = 75;
const listening = id => PARTS[ITEMS[id].part].sk === 'L';
const hearMin = () => sess.hear || HEAR; // đề mới dùng audio dài khoảng 48 phút nên có 55 phút
const inHear = () => sess.mode === 'full' && !sess.t1;
const timeLeft = () => sess.mode !== 'full' ? limitMin() * 6e4 - (Date.now() - sess.t0) : sess.t1 ? READ * 6e4 - (Date.now() - sess.t1) : hearMin() * 6e4 - (Date.now() - sess.t0);
function toReading(i = sess.items.findIndex(id => !listening(id))) { sess.hms = Math.min(Date.now() - sess.t0, hearMin() * 6e4); sess.t1 = Date.now(); moveTo(i); }
async function goItem(i) {
  const id = sess.items[i]; if (!id) return;
  if (sess.mode === 'full') {
    if (sess.t1 && listening(id)) return;
    if (!sess.t1 && !listening(id)) {
      const s = sess, left = sess.items.filter(listening).flatMap(x => qidsOf(ITEMS[x])).filter(q => sess.ans[q] == null).length;
      if (!(await ask((left ? 'Phần nghe còn ' + left + ' câu chưa làm. ' : '') + 'Sang phần đọc thì không quay lại phần nghe được, và bạn có ' + READ + ' phút để làm. Chuyển luôn?', 'Sang phần đọc')) || sess !== s || s.done || s.t1) return;
    }
    if (!sess.t1 && !listening(id)) { toReading(i); return; }
  }
  moveTo(i);
}
const needIntro = () => { if (!isTest() || sess.done) return false; if (!sess.seen) sess.seen = {}; return !sess.seen[ITEMS[sess.items[sess.idx]].part]; };
const isTest = () => sess && (sess.mode === 'placement' || sess.mode === 'mini' || sess.mode === 'full' || sess.mode === 'vnu');
function startVnu(id) { const t = VT[id]; startSess('vnu', t.items, (t.sk === 'L' ? 'Nghe' : 'Đọc') + ' bậc ' + t.lv + ', ' + t.name, { t0: Date.now(), exam: t.id, mins: t.mins }); }
function startPart(p) {
  if (p > 10) { // còn bài đúng bậc đang ôn chưa làm thì làm trước, sau đó mới tới bài của bậc kia
    const n = p === 11 ? 7 : p === 13 ? 2 : 1, own = POOL[p].filter(id => ofLv(ITEMS[id])), fresh = own.some(id => qidsOf(ITEMS[id]).some(q => !S.ans[q]));
    startSess('practice', pickItems(p, n, fresh ? own : POOL[p]), PARTS[p].name + ': ' + PARTS[p].full, { part: p }); return;
  }
  const n = ITEMS[POOL[p][0]].kind === 'single' ? 10 : (p === 6 ? 2 : 3);
  startSess('practice', pickItems(p, n), PARTS[p].name + ': ' + PARTS[p].full, { part: p });
}
/* Luyện theo dạng câu. Mỗi dạng lọc từ kho câu hỏi, bài nhiều câu thì làm cả bài. */
const has = (p, f) => id => ITEMS[id].part === p && qidsOf(ITEMS[id]).some(q => f(Q[q].q || '', Q[q]));
const meant = q => /(mean|imply|implies) when|^Why does .+ (say|write), "/i.test(q);
const tagQ = q => /, (is|are|do|does|did|was|were|has|have|had|will|would|can|could|should|is|are|do|does|did|was|were|has|have|had|wo|would|ca|could|should)(n't)? (I|you|he|she|it|we|they|there)\?$/i.test(q);
const orQ = q => /\?$/.test(q) && / or /.test(q);
const SKILLS = [
  ['wh', 2, 'Câu hỏi Wh', 'Who, What, When, Where, Why, How', q => /^(who|whose|what|when|where|why|which|how)\b/i.test(q) && !orQ(q)],
  ['yn', 2, 'Câu hỏi Yes/No', 'Do, Is, Have, Can, Would', q => /\?$/.test(q) && !/^(who|whose|what|when|where|why|which|how)\b/i.test(q) && !orQ(q) && !tagQ(q)],
  ['mix', 2, 'Lựa chọn, đuôi, trần thuật', 'Ba dạng dễ mất điểm của Part 2', q => orQ(q) || tagQ(q) || !/\?$/.test(q)],
  ['gfx', 34, 'Nghe kết hợp bảng', 'Vừa nghe vừa tra bảng giá, lịch', (q, x) => x.gfx],
  ['mean3', 34, 'Nghe câu ngụ ý', 'Người nói có ý gì khi nói câu đó', q => meant(q)],
  ['ins', 7, 'Chèn câu vào đoạn', 'Chọn vị trí [1] đến [4]', (q, x) => x.ins],
  ['syn', 7, 'Từ gần nghĩa', 'Nghĩa của từ trong đoạn văn', q => /closest in meaning/.test(q)],
  ['inf', 7, 'Suy luận và câu NOT', 'Suggested, implied, most likely, NOT', q => /suggested|implied|indicated|infer|most likely|\bNOT\b/.test(q) && !meant(q)],
  ['multi', 7, 'Đoạn kép, đoạn ba', 'Ghép thông tin từ 2 đến 3 văn bản', (q, x) => ITEMS[x.item].passages.length > 1]
].map(([id, p, name, sub, f]) => ({ id, p, name, sub, items: (p === 34 ? [3, 4] : [p]).flatMap(k => POOL[k].filter(has(k, f))) }));
function startSkill(id) { const s = SKILLS.find(x => x.id === id); startSess('practice', pickItems(0, s.p === 2 ? 10 : 3, s.items), s.name, { skill: id }); }
function startSample(n) { startSess('practice', D.samples[n - 1], 'Part 1 và 2, bộ ' + n, { smp: n }); }
function startPlacement() { startSess('placement', D.placement.L.concat(D.placement.R), 'Bài kiểm tra đầu vào', { t0: Date.now() }); }
function startMini() {
  const items = [].concat(
    shuffle(POOL[1]).slice(0, 3), shuffle(POOL[2]).slice(0, 6), shuffle(POOL[3]).slice(0, 2), shuffle(POOL[4]).slice(0, 1),
    shuffle(POOL[5]).slice(0, 10), shuffle(POOL[6]).slice(0, 1), shuffle(POOL[7]).slice(0, 2));
  startSess('mini', items, 'Mini test', { t0: Date.now() });
}
/* Hai đề cố định, không trùng câu nào, xem data6.js. */
const EXAMS = D.exams;
const examRuns = n => S.tests.filter(t => t.kind === 'full' && t.exam === n);
function startExam(n) { startSess('full', EXAMS[n], 'Đề ' + n, { t0: Date.now(), exam: n }); }
/* Đề mới: phần nghe lấy từ kho đề thi, mỗi vị trí câu chọn bài ít gặp nhất trong các bài có cùng số câu, nên số đọc trong audio luôn khớp.
 * Phần đọc cũng ưu tiên câu ít gặp, rồi tới câu không nằm trong Đề 1 và Đề 2. */
const seenN = id => { let n = 0; for (const q of qidsOf(ITEMS[id])) if (S.ans[q]) n += S.ans[q].c + S.ans[q].w; return n / qidsOf(ITEMS[id]).length; };
const least = (l, cost = seenN) => shuffle(l).map(id => [id, cost(id)]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
const bankLeft = () => Object.values(BANK).flat().flatMap(id => qidsOf(ITEMS[id])).filter(q => !S.ans[q]).length;
const BANK_N = Object.values(BANK).flat().reduce((n, id) => n + qidsOf(ITEMS[id]).length, 0);
/* Part 1 và 2 trong kho chỉ có 4 đề, nên khi đã gặp hết thì lấy thêm câu cùng số ở 5 bộ luyện st1 đến st5. */
const slot = n => n > 31 ? BANK[n] : BANK[n].concat([1, 2, 3, 4, 5].map(t => 'st' + t + '-' + String(n).padStart(2, '0')));
function startFull() {
  const np = id => ITEMS[id].passages.length, nq = id => ITEMS[id].qs.length;
  const fixed = new Set(EXAMS[1].concat(EXAMS[2])), cost = id => seenN(id) + (fixed.has(id) ? 0.5 : 0), p7 = least(POOL[7], cost);
  /* 10 đoạn đơn đúng 29 câu, có 2 đoạn chat và 2 câu chèn câu như đề thật. */
  const one = p7.filter(id => np(id) === 1), chat = id => ITEMS[id].title === 'Tin nhắn trao đổi', ins = id => ITEMS[id].qs.some(q => q.ins);
  let singles = EXAMS[1].filter(id => one.includes(id)), best = Infinity;
  for (let k = 0; k < 3000; k++) {
    const l = [...shuffle(one.filter(chat)).slice(0, 2), ...shuffle(one.filter(ins)).slice(0, 2), ...shuffle(one.filter(id => !chat(id) && !ins(id))).slice(0, 6)];
    if (l.reduce((x, id) => x + nq(id), 0) !== 29) continue;
    const c = l.reduce((x, id) => x + cost(id), 0); if (c < best) { best = c; singles = l; }
  }
  singles.sort((a, b) => nq(a) - nq(b));
  const items = [].concat(
    Object.keys(BANK).map(Number).sort((a, b) => a - b).map(n => least(slot(n), id => seenN(id) + (ITEMS[id].bank ? 0 : 0.5))[0]),
    least(POOL[5], cost).slice(0, 30), least(POOL[6], cost).slice(0, 4), singles,
    p7.filter(id => np(id) === 2 && nq(id) === 5).slice(0, 2), p7.filter(id => np(id) === 3).slice(0, 3));
  const old = f => items.filter(f).flatMap(id => qidsOf(ITEMS[id])).filter(q => S.ans[q]).length;
  startSess('full', items, 'Đề mới', { t0: Date.now(), hear: 55, old: [old(listening), old(id => !listening(id))] });
}
function startReview(n = 10) {
  const ids = [...new Set(wrongQids().map(q => Q[q].item))].slice(0, n);
  if (!ids.length) return;
  startSess('review', ids.sort((a, b) => ITEMS[a].part - ITEMS[b].part), 'Ôn câu sai', { fix: true });
}
const GMAX = 12;
function startGrammar(gid) {
  // Mỗi lượt tối đa GMAX câu, ưu tiên câu chưa làm rồi tới câu đang sai
  const rank = id => { const r = qidsOf(ITEMS[id]).map(q => S.ans[q]); return r.some(x => !x) ? 0 : r.some(x => !x.last) ? 1 : 2; };
  const ids = shuffle(shuffle(POOL[5].filter(id => ITEMS[id].t === gid)).sort((a, b) => rank(a) - rank(b)).slice(0, GMAX));
  startSess('grammar', ids, 'Luyện: ' + GRAM[gid].name, { gid });
}
/* Kiểm tra chuyên đề: 15 câu trộn, chia đều các bài trong chuyên đề. */
function startTrack(id) {
  const by = shuffle(TRACK[id].ids).map(g => shuffle(POOL[5].filter(q => ITEMS[q].t === g))), out = [];
  for (let k = 0; out.length < 15 && by.some(l => l[k]); k++) for (const l of by) if (l[k] && out.length < 15) out.push(l[k]);
  startSess('grammar', shuffle(out), 'Kiểm tra: ' + TRACK[id].name, { trk: id });
}
function record(qid, ok) {
  const r = S.ans[qid] || { c: 0, w: 0, last: null };
  if (ok) r.c++; else r.w++;
  r.last = ok; S.ans[qid] = r;
  const d = dayLog(); d.q++; if (ok) d.k++;
}
function checkItem() {
  const it = ITEMS[sess.items[sess.idx]];
  for (const q of qidsOf(it)) record(q, sess.ans[q] === Q[q].a);
  sess.checked[sess.idx] = true;
  save(); render();
}
function finishSess() {
  stopAudio();
  const all = sess.items.flatMap(id => qidsOf(ITEMS[id]));
  if (isTest()) { for (const q of all) record(q, sess.ans[q] === Q[q].a); }
  let lc = 0, lt = 0, rc = 0, rt = 0;
  for (const q of all) { const ok = sess.ans[q] === Q[q].a; if (PARTS[Q[q].part].sk === 'L') { lt++; if (ok) lc++; } else { rt++; if (ok) rc++; } }
  const res = { c: lc + rc, t: lt + rt, lc, lt, rc, rt, wrong: all.filter(q => sess.ans[q] !== Q[q].a) };
  if (sess.mode === 'vnu') {
    res.pt = Math.round(20 * res.c / res.t) / 2; res.ms = Math.min(Date.now() - sess.t0, limitMin() * 6e4);
    S.vt.push({ t: Date.now(), e: sess.exam, c: res.c, n: res.t, pt: res.pt });
  }
  else if (isTest()) {
    res.L = scale(lc, lt); res.R = scale(rc, rt); res.total = res.L + res.R;
    if (sess.t0) res.ms = sess.mode === 'full' && sess.t1 ? sess.hms + Math.min(Date.now() - sess.t1, READ * 6e4) : Math.min(Date.now() - sess.t0, LIMIT[sess.mode] * 6e4);
    const first = !S.tests.length;
    S.tests.push({ t: Date.now(), kind: sess.mode, L: res.L, R: res.R, total: res.total, c: res.c, n: res.t, exam: sess.exam });
    if (first && S.plan && S.plan.d === todayStr()) { planSync(); makePlan(S.plan.B); }
  }
  if (sess.mode === 'grammar' && sess.gid) S.grammar[sess.gid] = true;
  if (sess.trk) S.vq[sess.trk] = Math.max(+S.vq[sess.trk] || 0, Math.round(100 * res.c / res.t));
  if (sess.part) planTick('part', sess.part);
  if (sess.fix) planTick('fix');
  if (sess.gid) { planTick('gram', sess.gid); tickUnit(u => u.ref === sess.gid); }
  if (sess.trk) tickUnit(u => u.ref === sess.trk);
  if (sess.smp) tickUnit(u => u.type === 'sample' && u.n === sess.smp);
  sess.done = true; sess.res = res;
  save(); render(); toTop();
}

/* ---------- flashcards ---------- */
const INT = [0, 1, 2, 4, 7, 15, 30];
function startFc(ids, title) { if (!ids.length) return; stopAudio(); sess = vq = dc = null; fc = { ids, idx: 0, flip: false, title, rq: [], n: 0 }; render(); toTop(); }
function fcDue() { startFc(shuffle(dueWords()).slice(0, 40), 'Ôn từ đến hạn'); }
function fcNew(list) { const n = newLeft() || 10; startFc(unseen(list).slice(0, n), 'Học từ mới'); }
function fcTopic(ti) {
  const ws = TOPIC_WORDS[ti], nu = unseen(ws), due = ws.filter(w => S.srs[w] && S.srs[w].due <= dayNo());
  startFc(nu.length ? nu.slice(0, 10) : due.length ? due : shuffle(ws), TOPICS[ti].name);
}
function preview(w, g) {
  const r = S.srs[w] || { b: 0 };
  if (g === 0) return 1;
  const b = g === 1 ? Math.min(6, Math.max(1, r.b) + 1) : Math.min(6, Math.max(1, r.b) + 2);
  return INT[b];
}
function grade(g) {
  const w = fc.ids[fc.idx], t = dayNo();
  const isNew = !S.srs[w];
  const r = S.srs[w] ? { ...S.srs[w] } : { b: 0, due: t, n: 0 };
  if (g === 0) { r.b = 1; r.due = t + 1; if (!fc.rq.includes(w)) { fc.rq.push(w); fc.ids.push(w); } }
  else { r.b = g === 1 ? Math.min(6, Math.max(1, r.b) + 1) : Math.min(6, Math.max(1, r.b) + 2); r.due = t + INT[r.b]; }
  r.n = (r.n || 0) + 1; S.srs[w] = r;
  const d = dayLog(); if (isNew) d.nw++; else d.rv++;
  fc.idx++; fc.flip = false; fc.n++;
  save(); render();
}

/* ---------- render helpers ---------- */
const btn = (act, label, cls = '', arg = '', off = false) => '<button class="btn ' + cls + '" data-act="' + act + '"' + (arg !== '' ? ' data-arg="' + esc(arg) + '"' : '') + (off ? ' disabled' : '') + '>' + label + '</button>';
const lvl = w => { const r = S.srs[w]; return !r ? '<span class="tag">Chưa học</span>' : r.b >= 4 ? '<span class="tag ok">Đã thuộc</span>' : '<span class="tag on">Đang học</span>'; };
const bar = (a, b, cls = '') => '<span class="bar ' + cls + '"><i style="width:' + (b ? Math.min(100, 100 * a / b) : 0).toFixed(1) + '%"></i></span>';
const ipa = w => IPA[w] ? '<span class="ipa">/' + esc(IPA[w]) + '/</span>' : '';
const head = (title, sub = '', side = '') => '<header class="head"><div><h1>' + title + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>' + (side ? '<div class="acts">' + side + '</div>' : '') + '</header>';
const page = html => '<div class="page">' + html + '</div>';
const accAll = () => { let c = 0, w = 0; for (const r of Object.values(S.ans)) { c += r.c; w += r.w; } return c + w ? Math.round(100 * c / (c + w)) : null; };
const testName = t => t.kind === 'mini' ? 'Mini test' : t.kind === 'full' ? (t.exam ? 'Đề ' + t.exam : 'Đề mới') : 'Đầu vào';
function scoreMeter() {
  const lt = lastTest(), s = lt ? lt.total : 0;
  return '<div class="meter" role="img" aria-label="' + (lt ? s : 'Chưa có') + ' trên 990, mục tiêu 600"><i style="width:' + (s / 9.9).toFixed(1) + '%"></i><b style="left:60.6%"></b><span style="left:60.6%">Mục tiêu 600</span></div>';
}
/* Phiếu tiến độ: mỗi bài học là một ô tròn, tô kín khi xong. */
function sheet() {
  const nu = nextUnit();
  return '<div class="sheet">' + STAGES.map(st => {
    const us = UNITS.filter(u => u.s === st.n), n = us.filter(unitDone).length;
    return '<div class="srow"><button class="slabel" data-act="stage" data-arg="' + st.n + '"><b>' + st.name + '</b><span>' + n + '/' + us.length + ' bài</span></button><div class="dots">' +
      us.map(u => { const [a, b] = unitProg(u); return '<button class="dot' + (a >= b ? ' full' : a ? ' half' : '') + (nu && u.id === nu.id ? ' next' : '') + '" data-act="unit" data-arg="' + u.id + '" title="' + esc(u.name) + '" aria-label="' + esc(u.name) + (a >= b ? ', đã xong' : '') + '"></button>'; }).join('') + '</div></div>';
  }).join('') + '</div>';
}

/* ---------- views ---------- */
function vHome() {
  const P = plan(), lt = lastTest(), acc = accAll();
  const score = '<section class="score"><h2>Điểm dự đoán</h2><div class="big">' + (lt ? lt.total : '--') + '<small>/990</small></div>' + scoreMeter() +
    (lt ? '<dl><div><dt>Nghe</dt><dd>' + lt.L + '</dd></div><div><dt>Đọc</dt><dd>' + lt.R + '</dd></div><div><dt>Tỉ lệ đúng</dt><dd>' + (acc == null ? '--' : acc + '%') + '</dd></div></dl>' : '<p class="mut">Có điểm sau bài kiểm tra đầu tiên.</p>') + '</section>';
  const path = '<section><div class="h2row"><h2>Lộ trình</h2><span class="mut">' + UNITS.filter(unitDone).length + '/' + UNITS.length + ' bài</span></div>' + sheet() + '</section>';
  if (!P) return page('<div class="home"><section class="hero"><h1>Mỗi ngày bạn học được bao lâu?</h1><p>Bấm số phút, trợ lý sẽ xếp việc vừa với thời gian đó. Mỗi ngày bạn chỉ cần mở app và làm theo. Ngày thi có thể thêm sau trong Cài đặt.</p>' +
    '<div class="setup">' + segs('mins', 0, MINS.map(n => [n, n + ' phút'])) + '<label>Ngày thi, nếu đã có' + examInput() + '</label></div></section>' + score + '</div>' + path);
  const rest = planLeft(), fin = P.tasks.length - rest.length, t = rest[0], vl = vnuLeft(), left = vl === 0 ? 0 : examLeft(), all = !rest.length;
  const h1 = left === 0 ? 'Hôm nay bạn thi' : t ? esc(taskName(t)) : 'Bạn đã xong việc hôm nay';
  const sub = left === 0 ? 'Ăn sáng, đến sớm và làm bài bình tĩnh. Hôm nay không có việc nào trong app.' : t ? taskWhy(t) + '.' : 'Nghỉ ngơi được rồi. Kế hoạch ngày mai sẽ tính cả kết quả hôm nay.';
  const nu = nextUnit(), wk = weekAhead();
  const row = t => '<li class="' + (t.fin ? 'done' : '') + '"><span class="dot' + (t.fin ? ' full' : '') + '"></span><div><b>' + esc(taskName(t)) + '</b><span>' + (t.fin ? 'Đã xong' : t.min + ' phút. ' + esc(taskWhy(t))) + '</span></div>' +
    (t.fin ? '' : '<div class="acts">' + btn('plan-skip', 'Để mai', 'line sm', P.tasks.indexOf(t)) + btn('plan-run', 'Làm', 'sm', P.tasks.indexOf(t)) + '</div>') + '</li>';
  return page('<div class="home"><section class="hero"><p>' + (all ? WD[wday(dayNo())] + ', ' + dm(dayNo()) : 'Việc ' + (fin + 1) + '/' + P.tasks.length + ' hôm nay, còn khoảng ' + mins(rest) + ' phút') + '</p><h1>' + h1 + '</h1><p>' + esc(sub) + '</p><div class="acts">' +
    (t ? btn('plan-next', fin ? 'Làm tiếp' : 'Bắt đầu', 'acc') : left === 0 ? '' : nu ? btn('unit', 'Học thêm một bài', 'acc', nu.id) : btn('full', 'Làm Đề trộn', 'acc')) + btn('go', 'Xem lộ trình', 'line', 'path') + '</div></section>' + score + '</div>' +
    '<div class="cols"><section><div class="h2row"><h2>Kế hoạch hôm nay</h2><span class="mut">' + fin + '/' + P.tasks.length + ' việc</span></div>' + (P.note ? '<p class="mut">' + esc(P.note) + '</p>' : '') +
    '<ul class="tasks">' + P.tasks.map(row).join('') + '</ul>' +
    (left === 0 ? '' : '<div class="today"><span>Hôm nay tôi có</span>' + segs('plan-min', P.B, MINS.map(n => [n, n + ' phút'])) + '</div>') + '</section>' + path + '</div>' +
    '<h2>6 ngày tới</h2><p class="mut">' + (vl > 0 ? 'Còn ' + vl + ' ngày đến ngày thi VNU. ' : '') + (left > 0 ? 'Còn ' + left + ' ngày đến ngày thi TOEIC. ' : left < 0 ? 'Ngày thi đã qua, bạn đổi ngày mới trong Cài đặt. ' : '') + pace() + ' Dự kiến dưới đây thay đổi theo kết quả từng ngày.</p>' +
    '<ol class="week">' + wk.map(({ day, ts }) => '<li><b>' + WD[wday(day)] + ', ' + dm(day) + '</b><span class="mut">' + (examLeft(day) === 0 || vnuLeft(day) === 0 ? 'Ngày thi' : mins(ts) + ' phút') + '</span>' + ts.map(t => '<span>' + esc(taskName(t)) + '</span>').join('') + '</li>').join('') + '</ol>');
}

const KIND = { vocab: 'Từ vựng', vquiz: 'Trắc nghiệm từ', cloze: 'Từ vựng', track: 'Ngữ pháp', grammar: 'Ngữ pháp', tactic: 'Chiến thuật', part: 'Luyện đề', sample: 'Luyện đề', dict: 'Nghe điền từ', test: 'Kiểm tra', exam: 'Đề thi', wrong: 'Ôn tập', master: 'Ôn tập' };
function vPath() {
  const cs = curStage(), sel = ui.stage || cs, st = STAGES[sel - 1], us = UNITS.filter(u => u.s === sel), nu = nextUnit();
  return page(head('Lộ trình lên 600+', 'Học lần lượt từ trên xuống, hoặc chọn bài bất kỳ. Bài tự đánh dấu khi bạn làm đủ.', lastTest() ? '' : btn('placement', 'Kiểm tra trình độ', 'acc')) +
    '<div class="stages" role="tablist">' + STAGES.map(x => { const a = UNITS.filter(u => u.s === x.n), n = a.filter(unitDone).length; return '<button role="tab" aria-selected="' + (x.n === sel) + '" data-act="stage" data-arg="' + x.n + '"><b>' + x.n + '. ' + x.name + '</b><span>' + x.range + (x.n === cs ? ', bạn đang ở đây' : '') + '</span>' + bar(n, a.length) + '</button>'; }).join('') + '</div>' +
    '<p class="lead">' + st.goal + '</p><ol class="units">' + us.map((u, i) => {
      const [a, b] = unitProg(u), ok = a >= b;
      return '<li><button data-act="unit" data-arg="' + u.id + '" class="' + (ok ? 'done' : '') + (nu && nu.id === u.id ? ' next' : '') + '"><span class="num">' + (ok ? ICON.check : i + 1) + '</span><span class="t"><b>' + esc(u.name) + '</b><span>' + KIND[u.type] + ', ' + unitSub(u) + '</span></span>' + (a && !ok ? bar(a, b) : '') + '</button></li>';
    }).join('') + '</ol>');
}

/* Mỗi chủ đề đi qua 3 bước: học thẻ, trắc nghiệm nghĩa, điền từ vào câu. */
function topicSteps(ti) {
  const ws = TOPIC_WORDS[ti], n = ws.filter(w => S.srs[w]).length, q = +S.vq[TOPICS[ti].name] || 0, c = +S.vq[clozeKey(ti)] || 0;
  const best = p => p ? 'Tốt nhất ' + p + '%, cần 80%' : 'Cần đúng 80%';
  return [['fc-topic', n < ws.length ? 'Học bằng thẻ' : 'Ôn lại bằng thẻ', n, ws.length, n + '/' + ws.length + ' từ'], ['vquiz', 'Trắc nghiệm nghĩa', q, 80, best(q)], ['cloze', 'Điền từ vào câu', c, 80, best(c)]];
}
function vVocab() {
  if (ui.topic != null) {
    const ti = ui.topic, ws = TOPIC_WORDS[ti], n = ws.filter(w => S.srs[w]).length, t = TOPICS[ti];
    return page('<button class="back" data-act="back-topic">' + ICON.back + 'Tất cả chủ đề</button>' +
      head(esc(t.name), n + '/' + ws.length + ' từ đã học' + (t.sub ? '. ' + esc(t.sub) : ''), '') +
      '<div class="steps">' + topicSteps(ti).map(([act, t1, a, b, tx], i) => '<button data-act="' + act + '" data-arg="' + ti + '" class="' + (a >= b ? 'done' : '') + '"><span class="num">' + (a >= b ? ICON.check : i + 1) + '</span><span class="t"><b>' + t1 + '</b><span>' + tx + '</span></span></button>').join('') + '</div>' +
      '<ul class="words">' + ws.map(wordRow).join('') + '</ul>');
  }
  const due = dueWords().length, fresh = Math.min(newLeft(), unseen().length);
  const row = i => { const t = TOPICS[i], ws = TOPIC_WORDS[i], a = ws.filter(w => S.srs[w]).length; const k = topicSteps(i).filter(x => x[2] >= x[3]).length; return '<button class="topic" data-act="topic" data-arg="' + i + '"><b>' + esc(t.name) + '</b><span>' + a + '/' + ws.length + ' từ' + (k ? ', xong ' + k + '/3 bước' : '') + '</span>' + bar(a, ws.length) + '</button>'; };
  const idx = TOPICS.map((t, i) => i);
  return page(head('Từ vựng', ALL_WORDS.length.toLocaleString('vi-VN') + ' từ TOEIC. Từ nhớ tốt hiện lại thưa dần, từ quên quay lại ngày mai.', btn('fc-due', 'Ôn ' + due + ' từ đến hạn', 'line', '', !due) + btn('fc-new', 'Học ' + (fresh || S.settings.newPerDay) + ' từ mới')) +
    '<label class="search">' + ICON.search + '<input id="q" type="search" placeholder="Tìm từ tiếng Anh hoặc nghĩa tiếng Việt" value="' + esc(ui.q) + '" autocomplete="off"></label><div id="found">' + found() + '</div>' +
    '<div id="topics"' + (ui.q ? ' hidden' : '') + '>' + D.groups.map(([nm, l]) => { const w = l.flatMap(i => TOPIC_WORDS[i]); return '<div class="h2row"><h2>' + nm + '</h2><span class="mut">' + w.filter(x => S.srs[x]).length + '/' + w.length + ' từ</span></div><div class="topics">' + l.map(row).join('') + '</div>'; }).join('') +
    '<h2>Ôn thi VNU</h2><div class="topics">' + VTI.map(row).join('') + '</div>' +
    '<h2>Theo tần suất trong đề TOEIC</h2><div class="topics">' + idx.filter(i => TOPICS[i].tsl).map(row).join('') + '</div></div>');
}
const wordRow = w => { const x = WORDS[w]; return '<li><button class="spk" data-act="say" data-arg="' + esc(w) + '" aria-label="Nghe ' + esc(w) + '">' + ICON.spk + '</button><div class="w"><b>' + esc(w) + '</b> <i>' + esc(x.pos) + '</i>' + ipa(w) + '</div><div class="m">' + esc(x.vi) + '<span>' + esc(x.ex) + '</span></div>' + lvl(w) + '</li>'; };
const POSN = { n: 'danh từ', v: 'động từ', adj: 'tính từ', adv: 'trạng từ' };
/* Họ từ và cụm từ hay đi kèm, hiện ở mặt sau thẻ và sau câu trắc nghiệm. */
function moreHtml(w) {
  const m = MORE[w]; if (!m) return '';
  return '<dl class="more">' + (m.f && m.f.length ? '<dt>Họ từ</dt><dd>' + m.f.map(([x, p]) => '<span><b>' + esc(x) + '</b> ' + p.split(', ').map(k => POSN[k] || k).join(', ') + '</span>').join('') + '</dd>' : '') +
    (m.c ? '<dt>Cụm từ</dt><dd>' + m.c.map(([x, v]) => '<span><b>' + esc(x) + '</b> ' + esc(v) + '</span>').join('') + '</dd>' : '') + (m.n ? '<dt>Lưu ý</dt><dd>' + esc(m.n) + '</dd>' : '') + '</dl>';
}
const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
function found() {
  const q = plain(ui.q.trim()); if (!q) return '';
  const hit = ALL_WORDS.filter(w => plain(w).includes(q) || plain(WORDS[w].vi).includes(q)).sort((a, b) => plain(b).startsWith(q) - plain(a).startsWith(q)).slice(0, 40);
  return hit.length ? '<ul class="words">' + hit.map(wordRow).join('') + '</ul>' : '<p class="empty">Không có từ nào khớp với "' + esc(ui.q) + '".</p>';
}

const top3 = (title, i, n, extra = '') => '<header class="top"><button class="back" data-act="exit">' + ICON.back + 'Thoát</button><b class="ttl">' + esc(title) + '</b>' + bar(i, n) + '<span class="cnt">' + extra + '</span></header>';
const doneBox = (h, p, acts) => '<div class="focus"><div class="center"><div class="finish"><span class="dot full"></span><h1>' + h + '</h1><p>' + p + '</p><div class="acts">' + acts + '</div></div></div></div>';

function vFc() {
  if (fc.idx >= fc.ids.length) return doneBox('Xong ' + fc.n + ' thẻ', 'Từ bấm Quên sẽ quay lại vào ngày mai. Còn ' + dueWords().length + ' từ đến hạn hôm nay.', btn('exit', 'Đóng', 'line') + (planBtn() || (newLeft() && unseen().length ? btn('fc-new', 'Học thêm từ mới') : '')));
  const w = fc.ids[fc.idx], x = WORDS[w];
  return '<div class="focus">' + top3(fc.title, fc.idx, fc.ids.length, (fc.idx + 1) + '/' + fc.ids.length) +
    '<div class="center"><div class="card' + (fc.flip ? ' flip' : '') + '"><div class="word">' + esc(w) + '</div><div class="sub"><i>' + esc(x.pos) + '</i>' + ipa(w) + '<button class="spk" data-act="say" data-arg="' + esc(w) + '" aria-label="Nghe từ">' + ICON.spk + '</button></div>' +
    (fc.flip ? '<div class="vi">' + esc(x.vi) + '</div><div class="ex">' + esc(x.ex) + '<button class="spk" data-act="say-ex" data-arg="' + esc(w) + '" aria-label="Nghe câu ví dụ">' + ICON.spk + '</button></div>' + moreHtml(w) : '<p class="mut">Nhớ lại nghĩa rồi lật thẻ</p>') + '</div>' +
    '<div class="grade">' + (fc.flip ? [['Quên', 'mai ôn lại', 'bad'], ['Nhớ', 'sau ' + preview(w, 1) + ' ngày', ''], ['Dễ', 'sau ' + preview(w, 2) + ' ngày', 'good']].map(([a, b, c], g) => '<button class="btn ' + c + '" data-act="grade" data-arg="' + g + '"><kbd>' + (g + 1) + '</kbd>' + a + '<small>' + b + '</small></button>').join('') : '<button class="btn" data-act="flip"><kbd>Space</kbd>Lật thẻ</button>') + '</div></div></div>';
}

/* Trắc nghiệm từ: xen kẽ nhìn từ chọn nghĩa, đọc nghĩa chọn từ, nghe chọn từ. */
const blankRe = w => new RegExp('\\b' + w.replace(/[.*+?^$()|[\]\\{}]/g, '\\$&') + '\\b', 'i');
const clozeOk = w => blankRe(w).test(WORDS[w].ex);
function startCloze(ti) {
  stopAudio(); sess = fc = dc = null;
  const ws = TOPIC_WORDS[ti];
  vq = { ti, cloze: true, title: 'Điền từ: ' + TOPICS[ti].name, i: 0, right: 0, pick: null, qs: shuffle(ws.filter(clozeOk)).slice(0, 15).map(w => {
    const x = WORDS[w], ok = o => o !== w && WORDS[o].vi !== x.vi, same = o => WORDS[o].pos === x.pos;
    const near = shuffle(ws.filter(o => ok(o) && same(o))), far = shuffle(ALL_WORDS.filter(o => ok(o) && same(o) && !near.includes(o)));
    return { w, m: 3, o: shuffle([w, ...near.concat(far).slice(0, 3)]) };
  }) };
  render();
}
function startVq(ti) {
  stopAudio(); sess = fc = dc = null;
  const ws = TOPIC_WORDS[ti], pool = ws.length > 8 ? ws : ALL_WORDS;
  vq = { ti, title: 'Trắc nghiệm: ' + TOPICS[ti].name, i: 0, right: 0, pick: null, qs: shuffle(ws).slice(0, 15).map((w, k) => {
    const vi = WORDS[w].vi, others = shuffle(pool.filter(x => x !== w && WORDS[x].vi !== vi)).sort((a, b) => (WORDS[b].pos === WORDS[w].pos) - (WORDS[a].pos === WORDS[w].pos)).slice(0, 3);
    return { w, m: k % 3, o: shuffle([w, ...others]) };
  }) };
  render(); vqSay();
}
const vqSay = () => { if (vq && vq.qs[vq.i] && vq.qs[vq.i].m === 2) sayWord(vq.qs[vq.i].w); };
function vVq() {
  const n = vq.qs.length;
  if (vq.i >= n) return doneBox(vq.right + '/' + n + ' câu đúng', vq.right / n >= 0.8 ? 'Bạn đã nắm chủ đề này.' : 'Cần đúng 80% để hoàn thành. Học lại bằng thẻ rồi thử tiếp.', btn('exit', 'Đóng', 'line') + btn(vq.cloze ? 'cloze' : 'vquiz', 'Làm lượt mới', planBtn() ? 'line' : '', vq.ti) + planBtn());
  const q = vq.qs[vq.i], x = WORDS[q.w], p = vq.pick;
  return '<div class="focus">' + top3(vq.title, vq.i, n, (vq.i + 1) + '/' + n) + '<div class="center"><div class="ask">' +
    (q.m === 3 ? '<p>Chọn từ nghĩa là <b>' + esc(x.vi) + '</b></p><div class="cloze">' + esc(x.ex).replace(blankRe(esc(q.w)), '<u>' + (p == null ? '&emsp;&emsp;&emsp;' : '$&') + '</u>') + '</div>' : q.m === 0 ? '<p>Từ này nghĩa là gì?</p><div class="word">' + esc(q.w) + '</div>' : q.m === 1 ? '<p>Chọn từ có nghĩa</p><div class="word vi">' + esc(x.vi) + '</div>' : '<p>Nghe và chọn từ đúng</p><button class="play" data-act="say" data-arg="' + esc(q.w) + '" aria-label="Nghe lại">' + ICON.play + '</button>') + '</div>' +
    '<div class="opts two">' + q.o.map((w, i) => '<button class="opt' + (p == null ? '' : w === q.w ? ' right' : i === p ? ' wrong' : '') + '" data-act="vq-pick" data-arg="' + i + '"><span class="l">' + L4[i] + '</span><span>' + esc(q.m === 0 ? WORDS[w].vi : w) + '</span></button>').join('') + '</div>' +
    (p == null ? '' : '<div class="expl"><b>' + esc(q.w) + '</b> ' + ipa(q.w) + ' ' + esc(x.vi) + '<br><i>' + esc(x.ex) + '</i>' + moreHtml(q.w) + '</div><div class="grade">' + btn('vq-next', 'Câu tiếp') + '</div>') + '</div></div>';
}

/* Nghe chép chính tả */
const DSET = Object.fromEntries((D.dictation || []).map(d => [d.id, d]));
const toks = s => s.replace(/[’‘]/g, "'").toLowerCase().replace(/[^a-z0-9' -]/g, ' ').replace(/-/g, ' ').split(/\s+/).filter(Boolean);
/* Mỗi câu trống 1 đến 3 từ, chọn cố định theo mã câu. Bỏ qua từ ngắn và tên riêng. */
const wordRe = /^([^A-Za-z]*)([A-Za-z][A-Za-z'’-]*)(.*)$/;
function gapsOf(s) {
  const ws = s[0].split(' '), ok = min => ws.map((w, i) => [w.match(wordRe), i]).filter(([m, i]) => m && m[2].length >= min && !(i && /^[A-Z]/.test(m[2]))).map(x => x[1]);
  const pool = ok(4).length ? ok(4) : ok(2), r = seeded('g' + s[2]), n = ws.length <= 6 ? 1 : ws.length <= 10 ? 2 : 3, out = [];
  while (out.length < n && pool.length) out.push(pool.splice(Math.floor(r() * pool.length), 1)[0]);
  return out.sort((a, b) => a - b);
}
const gapWord = (s, i) => s[0].split(' ')[i].match(wordRe)[2];
const gapEq = (a, b) => toks(a || '').join(' ') === toks(b).join(' ');
function startDict(id) { stopAudio(); sess = fc = vq = null; dc = { id, i: 0, txt: [], res: null, sum: 0, hint: false }; render(); dcSay(); }
const dcSay = () => { const s = dc && DSET[dc.id].s[dc.i]; if (s) sayFile('dc-' + s[2], [{ v: dc.i % 2 ? 'M' : 'W', t: s[0] }], true); };
function dcCheck() {
  const s = DSET[dc.id].s[dc.i]; pauseClip();
  dc.res = gapsOf(s).map((g, k) => gapEq(dc.txt[k], gapWord(s, g)));
  dc.sum += dc.res.filter(Boolean).length / dc.res.length;
  const d = dayLog(); d.q++; if (dc.res.every(Boolean)) d.k++;
  if (dc.i === DSET[dc.id].s.length - 1) S.dict[dc.id] = Math.max(+S.dict[dc.id] || 0, Math.round(100 * dc.sum / DSET[dc.id].s.length));
  save(); render();
}
function vDc() {
  const set = DSET[dc.id], n = set.s.length;
  if (dc.i >= n) { const p = Math.round(100 * dc.sum / n); return doneBox('Điền đúng ' + p + '%', p >= 70 ? 'Đạt. Bạn có thể sang bài khó hơn.' : 'Cần 70% để hoàn thành. Nghe chậm lại ở 0.8x rồi thử lại.', btn('exit', 'Đóng', 'line') + btn('dict', 'Làm lại', planBtn() ? 'line' : '', dc.id) + planBtn()); }
  const s = set.s[dc.i], gs = gapsOf(s);
  const line = s[0].split(' ').map((w, i) => {
    const k = gs.indexOf(i); if (k < 0) return esc(w);
    const m = w.match(wordRe), v = dc.txt[k] || '';
    return esc(m[1]) + (dc.res ? '<u class="' + (dc.res[k] ? 'ok' : 'miss') + '">' + esc(m[2]) + '</u>' : '<input class="gap" ' + (k ? '' : 'id="dc" ') + 'data-gap="' + k + '" style="width:' + (m[2].length + 3) + 'ch" value="' + esc(v) + '" placeholder="' + (dc.hint ? esc(m[2][0]) + '…' : '') + '" spellcheck="false" autocomplete="off" aria-label="Từ còn thiếu ' + (k + 1) + '">') + esc(m[3]);
  }).join(' ');
  const wrong = dc.res && gs.map((g, k) => dc.res[k] ? '' : (dc.txt[k] || '').trim() || 'bỏ trống').filter(Boolean);
  return '<div class="focus">' + top3('Nghe điền từ: ' + set.name + ', mức ' + set.lv, dc.i, n, (dc.i + 1) + '/' + n) + '<div class="center"><div class="ask"><p>Nghe và điền từ còn thiếu vào chỗ trống</p>' +
    '<button class="play" data-act="dc-play" aria-label="' + (playing ? 'Dừng' : 'Nghe') + '">' + (playing ? ICON.stop : ICON.play) + '</button>' + player() + speeds() + '</div><p class="cloze gaps">' + line + '</p>' +
    (dc.res ? '<div class="expl">' + esc(s[1]) + (wrong.length ? '<br><span class="mut">Bạn điền: ' + esc(wrong.join(', ')) + '</span>' : '') + '</div><div class="grade">' + btn('dc-next', dc.i === n - 1 ? 'Xem kết quả' : 'Câu tiếp') + '</div>'
      : '<div class="grade">' + (dc.hint ? '' : btn('dc-hint', 'Gợi ý chữ cái đầu', 'line')) + btn('dc-check', 'Kiểm tra') + '</div>') + '</div></div>';
}
function vDictation() {
  const sets = D.dictation, names = [...new Set(sets.map(d => d.name))];
  return page(head('Nghe điền từ', 'Nghe câu rồi điền 1 đến 3 từ còn thiếu. Đề TOEIC không có dạng này, đây là bài luyện tai làm thêm khi rảnh.', btn('go', 'Về Luyện tập', 'line', 'practice')) +
    names.map(nm => '<section class="dset"><h2>' + esc(nm) + '</h2><div>' + sets.filter(d => d.name === nm).map(d => { const p = +S.dict[d.id] || 0; return '<button data-act="dict" data-arg="' + d.id + '" class="' + (p >= 70 ? 'done' : '') + '"><b>Mức ' + d.lv + '</b><span>' + d.s.length + ' câu' + (p ? ', đúng ' + p + '%' : '') + '</span></button>'; }).join('') + '</div></section>').join(''));
}

function vPractice() {
  const wq = wrongQids().length;
  const rows = sk => [1, 2, 3, 4, 5, 6, 7].filter(p => PARTS[p].sk === sk).map(p => { const st = partStat(p); return '<button class="prow" data-act="part" data-arg="' + p + '"><span class="num">' + p + '</span><span class="t"><b>' + PARTS[p].full + '</b><span>' + PARTS[p].desc + '</span></span><span class="pc">' + st.n + '/' + totalQ(p) + ' câu' + bar(st.n, totalQ(p)) + '</span><span class="ac">' + (st.acc == null ? '' : 'đúng ' + st.acc + '%') + '</span></button>'; }).join('');
  const ex = (act, arg, t, s, c = '') => '<button class="exam ' + c + '" data-act="' + act + '"' + (arg ? ' data-arg="' + arg + '"' : '') + '><b>' + t + '</b><span>' + s + '</span></button>';
  return page(head('Luyện tập', Object.keys(Q).length + ' câu hỏi có giải thích tiếng Việt.', btn('review', wq ? 'Ôn ' + wq + ' câu sai' : 'Chưa có câu sai', 'line', '', !wq)) +
    '<h2>Thi thử</h2><div class="exams">' + [1, 2].map(n => { const r = examRuns(n); return ex('exam', n, 'Đề ' + n, r.length ? 'Lần gần nhất ' + r[r.length - 1].total + ' điểm' : 'Nghe 45 phút, đọc 75 phút', 'pri'); }).join('') + ex('full', '', 'Tạo đề mới', bankLeft() ? 'Còn ' + bankLeft() + '/' + BANK_N + ' câu nghe chưa gặp' : 'Đã gặp hết câu nghe, chọn câu ít làm nhất') + ex('mini', '', 'Mini test', '38 câu, khoảng 25 phút') + ex('placement', '', 'Đầu vào', '25 câu, khoảng 15 phút') + '</div>' +
    '<div class="cols even"><section><h2>Nghe</h2>' + rows('L') + '</section><section><h2>Đọc</h2>' + rows('R') + '</section></div>' +
    '<h2>Luyện theo dạng câu</h2><div class="exams">' + ex('go', 'dictation', 'Nghe điền từ', D.dictation.filter(d => +S.dict[d.id] >= 70).length + '/' + D.dictation.length + ' bài đã đạt') + SKILLS.map(s => ex('skill', s.id, s.name, s.sub)).join('') + '</div>' +
    '<h2>Luyện Part 1 và 2, 31 câu mỗi bộ</h2><div class="exams six">' + D.samples.map((l, i) => { const k = l.filter(q => S.ans[q]), r = k.filter(q => S.ans[q].last).length; return ex('sample', i + 1, 'Bộ ' + (i + 1), k.length ? k.length + '/31 câu, đúng ' + r : '31 câu, 15 phút'); }).join('') + '</div>');
}

/* ---------- VNU ---------- */
const words = t => (t.match(/[A-Za-z0-9]+(?:['’.,-][A-Za-z0-9]+)*/g) || []).length;
const LINK = ['first', 'second', 'finally', 'overall', 'in contrast', 'in addition', 'moreover', 'also', 'however', 'although', 'because', 'since', 'so', 'as a result', 'for example', 'therefore', 'in conclusion', 'not only', 'in order to'];
/* Soát tự động vài lỗi chắc chắn, không chấm điểm. */
function wrCheck(w, t) {
  const n = words(t), out = [[n >= w.min, n + '/' + w.min + ' từ']], lk = LINK.filter(x => new RegExp('\\b' + x + '\\b', 'i').test(t));
  out.push([lk.length >= 3, lk.length ? 'Từ nối đã dùng: ' + lk.join(', ') + (lk.length < 3 ? '. Nên có ít nhất 3' : '') : 'Chưa có từ nối như first, in addition, because']);
  if (/(^|[.!?]\s+)[a-z]/.test(t)) out.push([false, 'Có câu chưa viết hoa chữ đầu']);
  if (/\bi\b(?!\.e)/.test(t)) out.push([false, 'Đại từ I phải viết hoa']);
  if (/\bbecause,/i.test(t)) out.push([false, 'Không đặt dấu phẩy ngay sau because']);
  if (/\balthough\b[^.]*,\s*but\b/i.test(t)) out.push([false, 'Đã có although thì bỏ but']);
  if (t.trim() && !/[.!?,]["']?\s*$/.test(t)) out.push([false, 'Câu cuối chưa có dấu chấm']);
  return '<ul class="wchk">' + out.map(([ok, x]) => '<li class="' + (ok ? 'yes' : 'nope') + '">' + (ok ? 'Đạt: ' : 'Cần xem: ') + esc(x) + '</li>').join('') + '</ul>';
}
let wt = null; // { id, end } đồng hồ của bài viết
const wLeft = () => wt ? clock(wt.end - Date.now()) : '';
function vWrite(id) {
  const w = WRITE[id], d = S.wr[id] || { t: '', d: 0 }, on = wt && wt.id === id;
  return page('<button class="back" data-act="wr-back">' + ICON.back + 'Ôn thi VNU</button>' + head(esc(w.name), 'Ít nhất ' + w.min + ' từ, khoảng ' + w.mins + ' phút. Bài tự lưu trong lúc bạn viết.') +
    '<div class="cols even"><section><p lang="en">' + esc(w.task) + '</p>' + (w.box ? '<div class="passage wbox" lang="en">' + nl(w.box) + '</div>' : '') + (w.table ? '<div class="wbox">' + gfxHtml(w.table) + '</div>' : '') +
    '<h2>Tự soát trước khi nộp</h2><ul class="wself">' + w.check.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' + btn('vles', 'Xem khung bài và cụm từ', 'line sm', w.lv === 4 ? 'n8' : 'n5') + '</section>' +
    '<section><textarea id="wr" rows="15" lang="en" spellcheck="true" aria-label="Bài viết" placeholder="Viết bài của bạn ở đây">' + esc(d.t) + '</textarea><div class="acts wbar"><span id="wr-n" class="mut">' + words(d.t) + '/' + w.min + ' từ</span><b id="wr-t">' + (on ? wLeft() : '') + '</b>' + (on ? '' : btn('wr-time', 'Bấm giờ ' + w.mins + ' phút', 'line sm', id)) + btn('wr-done', 'Soát bài', 'sm', id) + '</div>' +
    '<div id="wr-out">' + (d.d ? wrCheck(w, d.t) : '') + '</div><details class="chk"><summary>Xem bài mẫu</summary><p lang="en">' + nl(w.model) + '</p></details></section></div>');
}
const dayInput = () => '<input type="date" id="vexam" aria-label="Ngày thi VNU" min="' + todayStr() + '" value="' + esc(S.settings.vnu) + '">';
/* Bài nói: xem thẻ, bấm giờ, nói thành tiếng rồi so với bài mẫu. */
function vSpeak(id) {
  const x = SPEAK[id], on = wt && wt.id === id, q = t => '<li><div class="eg"><p lang="en">' + esc(t) + '</p><button class="spk" data-act="sp-ask" data-arg="' + esc(t) + '" aria-label="Nghe câu hỏi">' + ICON.spk + '</button></div></li>';
  return page('<button class="back" data-act="sp-back">' + ICON.back + 'Ôn thi VNU</button>' + head(esc(x.name), x.cue ? 'Chuẩn bị 1 phút, rồi nói thành tiếng khoảng ' + x.s + ' phút.' : 'Nghe từng câu hỏi rồi trả lời thành tiếng, mỗi câu 2 đến 3 ý.') +
    '<div class="cols even"><section>' + (x.cue ? '<div class="passage" lang="en"><b>' + esc(x.cue) + '</b>' + (x.pts ? '<ul class="wself">' + x.pts.map(p => '<li>' + esc(p) + '</li>').join('') + '</ul>' : '') + '</div>' : '') +
    (x.qs ? '<ul>' + x.qs.map(y => q(y[0])).join('') + '</ul>' : '') + (x.more ? '<h2>Câu hỏi thêm</h2><ul>' + x.more.map(q).join('') + '</ul>' : '') + '</section>' +
    '<section><div class="acts wbar"><b id="wr-t">' + (on ? wLeft() : '') + '</b>' + (x.cue ? btn('sp-time', 'Chuẩn bị 1 phút', 'line sm', '1|' + id) : '') + btn('sp-time', 'Nói ' + x.s + ' phút', 'sm', x.s + '|' + id) + '</div>' +
    '<details class="chk"><summary>Xem và nghe bài mẫu</summary><div class="audio"><button class="play" data-act="sp-play" data-arg="' + id + '" aria-label="Nghe bài mẫu">' + ICON.play + '</button><div><b>Bài mẫu</b><span>Nghe rồi nói theo</span></div>' + player() + '</div>' +
    (x.a ? '<p lang="en">' + nl(x.a) + '</p>' : x.qs.map(([a, b]) => '<p lang="en"><b>' + esc(a) + '</b><br>' + esc(b) + '</p>').join('')) + '</details><div class="acts">' + btn('sp-done', 'Đã nói xong', 'acc', id) + btn('vles', 'Xem khung bài nói', 'line', x.lv === 4 ? 'n9' : 'n6') + '</div></section></div>');
}
/* PET for Schools 1: app chỉ có số trang và đáp án. Sách và audio mở từ máy người học, không lưu và không gửi đi đâu. */
const petF = { pdf: '', a: {} };
const petPart = () => VNU.pet[ui.pet - 1].find(p => p.k === ui.petK), petS = (n = ui.pet) => S.pet[n] || { a: {}, s: {} };
const petOk = (key, v) => key.toLowerCase().split('/').map(x => x.replace(/_/g, ' ')).includes(String(v || '').trim().toLowerCase().replace(/\s+/g, ' '));
const petSum = (n, h) => { const ps = VNU.pet[n - 1].filter(p => p.k[0] === h), s = petS(n).s, d = ps.filter(p => s[p.k] != null); return d.length ? d.reduce((x, p) => x + s[p.k], 0) + '/' + d.reduce((x, p) => x + p.key.length, 0) : ''; };
function petSet(q, v) { const d = S.pet[ui.pet] = petS(); d.a[q] = v; clearTimeout(wrTm); wrTm = setTimeout(wrKeep, 800); }
function petOpen() {
  const f = document.createElement('input'); f.type = 'file'; f.multiple = true; f.webkitdirectory = true;
  f.onchange = () => {
    let n = 0;
    for (const x of f.files) {
      const m = x.name.match(/^Test\.(\d)_part\.(\d)\.mp3$/i);
      if (m) { const k = m[1] + 'L' + m[2]; if (petF.a[k]) URL.revokeObjectURL(petF.a[k]); petF.a[k] = URL.createObjectURL(x); n++; }
      else if (/^PET.*\.pdf$/i.test(x.name)) { if (petF.pdf) URL.revokeObjectURL(petF.pdf); petF.pdf = URL.createObjectURL(x.type ? x : new Blob([x], { type: 'application/pdf' })); n++; }
    }
    if (n) render(); else ask('Không thấy PET 1-book.pdf hoặc các tệp Test.1_part.1.mp3 trong thư mục này.', 'Đã hiểu');
  };
  f.click();
}
function petRows() {
  const p = petPart(), d = petS(), done = d.s[p.k] != null;
  return p.key.map((k, i) => {
    const n = p.n0 + i, q = p.k[0] + n, v = d.a[q] || '', ok = petOk(k, v), mark = done ? (ok ? ' yes' : ' nope') : '';
    return '<li><b>' + n + '</b>' + (p.opts ? '<span class="seg">' + [...p.opts].map(o => '<button data-act="pet-sel" data-q="' + q + '" data-arg="' + o + '" class="' + (v === o ? 'on' : '') + '" aria-pressed="' + (v === o) + '"' + (done ? ' disabled' : '') + '>' + o + '</button>').join('') + '</span>' : '<input type="text" data-pet="' + q + '" value="' + esc(v) + '" autocomplete="off" spellcheck="false" aria-label="Câu ' + n + '"' + (done ? ' disabled' : '') + '>') +
      (done ? '<span class="pmark' + mark + '">' + (ok ? 'Đúng' : 'Đáp án: ' + esc(k.replace(/_/g, ' ').replace(/\//g, ' hoặc '))) + '</span>' : '') + '</li>';
  }).join('');
}
const petFoot = () => { const p = petPart(), s = petS().s[p.k]; return s == null ? btn('pet-check', 'Chấm phần này') : '<b>Đúng ' + s + '/' + p.key.length + ' câu</b>' + btn('pet-redo', 'Làm lại', 'line sm'); };
function petDraw() { document.getElementById('pet-a').innerHTML = petRows(); document.getElementById('pet-f').innerHTML = petFoot(); }
function petCheck() {
  const p = petPart(), d = S.pet[ui.pet] = petS(), c = p.key.filter((k, i) => petOk(k, d.a[p.k[0] + (p.n0 + i)])).length;
  d.s[p.k] = c; const l = dayLog(); l.q += p.key.length; l.k += c; save(); petDraw();
}
function petRedo() { const p = petPart(), d = petS(); delete d.s[p.k]; p.key.forEach((k, i) => delete d.a[p.k[0] + (p.n0 + i)]); save(); petDraw(); }
function vPet() {
  const p = petPart(), ps = VNU.pet[ui.pet - 1], src = p.k[0] === 'L' ? petF.a[ui.pet + p.k] : '', tab = h => segs('pet-k', p.k, ps.filter(x => x.k[0] === h).map(x => [x.k, 'Part ' + x.k[1]]));
  return page('<button class="back" data-act="pet-back">' + ICON.back + 'Ôn thi VNU</button>' + head('PET for Schools 1, Đề ' + ui.pet, 'Xem đề trong sách, chọn đáp án ở phiếu bên cạnh. Phần nói và viết xem trong sách.', petF.pdf ? btn('pet-open', 'Đổi thư mục', 'line sm') : '') +
    '<div class="ptabs"><div><span>Đọc</span>' + tab('R') + '</div><div><span>Nghe</span>' + tab('L') + '</div></div>' +
    '<div class="petw"><section>' + (petF.pdf ? '<iframe title="Sách PET, trang ' + p.page + '" src="' + petF.pdf + '#page=' + p.page + '&navpanes=0&view=FitH"></iframe>' : '<div class="passage"><p><b>Mở sách từ máy của bạn</b></p><p>Chọn thư mục PET 1, nơi có PET 1-book.pdf và thư mục PET 1 CD. App chỉ đọc tệp trên máy này. Mỗi lần mở lại app thì chọn lại một lần.</p>' + btn('pet-open', 'Chọn thư mục PET 1') + '</div>') + '</section>' +
    '<section><h2>' + (p.k[0] === 'R' ? 'Đọc' : 'Nghe') + ', Part ' + p.k[1] + '. ' + p.name + '</h2><p class="mut">Trang ' + p.page + ' của tệp PDF.' + '</p>' + (src ? '<audio controls src="' + src + '"></audio>' : p.k[0] === 'L' && petF.pdf ? '<p class="nope">Không thấy tệp Test.' + ui.pet + '_part.' + p.k[1] + '.mp3 trong thư mục đã chọn.</p>' : '') +
    '<ol id="pet-a" class="pet">' + petRows() + '</ol><div id="pet-f" class="acts wbar">' + petFoot() + '</div></section></div>');
}
function vVnu() {
  if (ui.write) return vWrite(ui.write);
  if (ui.speak) return vSpeak(ui.speak);
  if (ui.pet) return vPet();
  const s = S.settings, n = lv(), vl = vnuLeft(), ex = (act, arg, t, sub, c = '') => '<button class="exam ' + c + '" data-act="' + act + '" data-arg="' + arg + '"><b>' + t + '</b><span>' + sub + '</span></button>';
  const les = (x, i) => { const ok = S.tactics[x.id]; return '<li><button data-act="vles" data-arg="' + x.id + '" class="' + (ok ? 'done' : '') + '"><span class="num">' + (ok ? ICON.check : i + 1) + '</span><span class="t"><b>' + esc(x.name.replace(/^VNU /, '')) + '</b></span></button></li>'; };
  const rows = vparts().map((p, i) => { const qs = POOL[p].filter(id => ofLv(ITEMS[id])).flatMap(id => qidsOf(ITEMS[id])), a = qs.filter(q => S.ans[q]).length, acc = partStat(p).acc; return '<button class="prow" data-act="part" data-arg="' + p + '"><span class="num">' + (i + 1) + '</span><span class="t"><b>' + PARTS[p].full + '</b><span>' + PARTS[p].desc + '</span></span><span class="pc">' + a + '/' + qs.length + ' câu' + bar(a, qs.length) + '</span><span class="ac">' + (acc == null ? '' : 'đúng ' + acc + '%') + '</span></button>'; }).join('');
  const cnt = t => t.items.reduce((x, id) => x + qidsOf(ITEMS[id]).length, 0), tests = sk => '<div class="exams">' + VNU.tests.filter(t => ofLv(t) && t.sk === sk).map(t => ex('vexam', t.id, t.name, vBest(t.id) < 0 ? cnt(t) + ' câu, ' + t.mins + ' phút' : 'Cao nhất ' + vBest(t.id).toLocaleString('vi-VN') + '/10', 'pri')).join('') + '</div>';
  const wr = VNU.write.filter(ofLv).map(w => { const d = S.wr[w.id] || {}; return ex('write', w.id, w.name.replace(/^Bậc 4: /, ''), (d.d ? 'Đã soát, ' : d.t ? 'Đang viết, ' : '') + (d.t ? words(d.t) + '/' + w.min + ' từ' : w.min + ' từ, ' + w.mins + ' phút')); }).join('');
  const sp = VNU.speak.filter(ofLv).map(x => ex('speak', x.id, x.name, S.sp[x.id] ? 'Đã luyện' : 'Nói khoảng ' + x.s + ' phút')).join('');
  const vt = vtis().map(i => { const ws = TOPIC_WORDS[i], a = ws.filter(w => S.srs[w]).length; return '<button class="topic" data-act="vtopic" data-arg="' + i + '"><b>' + esc(TOPICS[i].name.replace('VNU: ', '')) + '</b><span>' + a + '/' + ws.length + ' từ</span>' + bar(a, ws.length) + '</button>'; }).join('');
  return page(head('VNU-TEST bậc ' + n, 'Bài thi tiếng Anh bậc ' + n + ' (' + (n === 4 ? 'B2' : 'B1') + ') của ĐHQGHN. Đạt khi trung bình bốn kỹ năng từ 6,0 và không kỹ năng nào dưới 2,0.', segs('vnu-lv', n, [[3, 'Bậc 3'], [4, 'Bậc 4']])) +
    '<div class="sets"><div class="set"><div><b>Đưa vào kế hoạch mỗi ngày</b><span>' + (s.vnuOn ? (vl != null ? 'Còn ' + vl + ' ngày là thi. ' : '') + 'Khoảng hai phần ba thời gian học dành cho VNU bậc ' + n + ', còn lại vẫn học TOEIC.' : 'Bật lên thì trang Hôm nay sẽ xếp thêm bài đọc, nghe, viết, nói và từ vựng VNU bậc ' + n + '.') + '</span></div><div class="acts">' + (s.vnuOn ? '<label class="vday">Ngày thi ' + dayInput() + '</label>' : '') + segs('vnu-on', s.vnuOn ? 1 : 0, [[0, 'Tắt'], [1, 'Bật']]) + (s.vnuOn && !s.mins ? btn('go', 'Chọn số phút học', 'sm', 'home') : '') + '</div></div></div>' +
    '<div class="cols even"><section><h2>Thi thử đọc</h2>' + tests('R') + '</section><section><h2>Thi thử nghe</h2>' + tests('L') + '</section></div>' +
    '<div class="cols even"><section><h2>Luyện từng phần đọc</h2>' + rows + '</section><section><h2>Cách làm bài</h2><ol class="units">' + vles().map(les).join('') + '</ol></section></div>' +
    '<h2>Viết</h2><div class="exams">' + wr + '</div>' +
    '<h2>Nói</h2><div class="exams">' + sp + '</div>' +
    (n === 3 ? '<h2>Luyện thêm với PET (B1)</h2><p class="mut">Bốn đề đọc và nghe của Cambridge, cùng mức với bậc 3. Bạn cần có sẵn sách và audio trên máy.</p><div class="exams">' + VNU.pet.map((_, i) => { const a = petSum(i + 1, 'R'), b = petSum(i + 1, 'L'); return ex('pet', i + 1, 'PET Đề ' + (i + 1), a || b ? [a && 'Đọc ' + a, b && 'Nghe ' + b].filter(Boolean).join(', ') : 'Đọc 35 câu, nghe 25 câu'); }).join('') + '</div>' : '') +
    '<h2>Nghe thêm trong phần TOEIC</h2><div class="exams">' + ex('part', 4, 'Bài nói ngắn', 'TOEIC Part 4') + ex('part', 3, 'Hội thoại', 'TOEIC Part 3') + ex('go', 'dictation', 'Nghe điền từ', 'Bắt số, giờ và tên riêng') + '</div>' +
    '<h2>Từ vựng</h2><div class="topics">' + vt + '</div>' +
    '<h2>Ngữ pháp cần ôn</h2><ol class="units">' + VNU.grammar.map(id => { const ok = S.grammar[id]; return '<li><button data-act="vles" data-arg="' + id + '" class="' + (ok ? 'done' : '') + '"><span class="num">' + (ok ? ICON.check : '') + '</span><span class="t"><b>' + esc(GRAM[id].name) + '</b></span></button></li>'; }).join('') + '</ol>');
}

const GLIST = D.tracks.flatMap(t => t.ids.map(id => GRAM[id]));
/* Đọc giáo trình viết bằng ký hiệu đầu dòng (xem đầu tệp course1.js) thành ba phần: bài giảng, trường hợp đặc biệt, câu tự kiểm tra. */
const rich = t => esc(t).replace(/\*([^*]+)\*/g, '<b>$1</b>');
const VI_CH = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]|___/i;
function course(id) {
  const c = { goal: '', main: '', more: '', ask: [] };
  let part = 'main', ul = [], tb = [];
  const flush = () => {
    if (ul.length) c[part] += '<ul>' + ul.map(x => '<li>' + rich(x) + '</li>').join('') + '</ul>';
    if (tb.length) c[part] += '<div class="ltab"><table><thead><tr>' + tb[0].map(x => '<th scope="col">' + rich(x) + '</th>').join('') + '</tr></thead><tbody>' + tb.slice(1).map(l => '<tr>' + l.map(x => '<td>' + rich(x) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
    ul = []; tb = [];
  };
  for (const line of (D.course[id] || '').split('\n').map(l => l.trim()).filter(Boolean)) {
    if (line === '%%') { flush(); part = 'more'; continue; }
    const m = line.match(/^([>#|=+x?-])\s+(.*)$/), k = m ? m[1] : '', t = m ? m[2] : line, f = t.split(' :: ');
    if (k === '-') { if (tb.length) flush(); ul.push(t); continue; }
    if (k === '|') { if (ul.length) flush(); tb.push(t.replace(/\s*\|$/, '').split('|').map(x => x.trim())); continue; }
    flush();
    if (k === '>') c.goal = t;
    else if (k === '?') c.ask.push(f);
    else c[part] += k === '#' ? '<h2>' + rich(t) + '</h2>'
      : k === '=' ? '<div class="eg"><div><p lang="en">' + rich(f[0]) + '</p><p>' + rich(f[1]) + '</p>' + (f[2] ? '<p class="mut">' + rich(f[2]) + '</p>' : '') + '</div>' + (VI_CH.test(f[0]) ? '' : '<button class="spk" data-act="say-line" data-arg="' + esc(f[0].replace(/\*/g, '')) + '" aria-label="Nghe câu ví dụ">' + ICON.spk + '</button>') + '</div>'
      : k === '+' ? '<p class="tip"><b>Mẹo làm bài</b>' + rich(t) + '</p>'
      : k === 'x' ? '<dl class="fix"><dt class="nope">Sai</dt><dd>' + rich(f[0]) + '</dd><dt class="yes">Đúng</dt><dd>' + rich(f[1]) + '</dd>' + (f[2] ? '<dt class="mut">Vì sao</dt><dd>' + rich(f[2]) + '</dd>' : '') + '</dl>'
      : '<p>' + rich(t) + '</p>';
  }
  flush();
  return c;
}
/* Ba bước của một bài. Bước ôn tập chỉ mở sau khi đã đi qua hai bước giảng; bài học xong rồi thì mở hết. */
const STEPS = ['Bài giảng', 'Trường hợp đặc biệt', 'Ôn tập'];
const lessonDone = id => !!(GRAM[id] ? S.grammar[id] : S.tactics[id]);
const lessonAt = id => ui.step && ui.step.id === id ? ui.step.n : lessonDone(id) ? 1 : Math.max(1, S.read[id] || 1);
function setStep(id, n) {
  if (!lessonDone(id) && n > (S.read[id] || 1) + 1) return;
  ui.step = { id, n };
  if (n > (S.read[id] || 0)) { S.read[id] = n; save(); }
  stopAudio(); render(); toTop();
}
function vLesson(id) {
  const g = GRAM[id], x = g || TACT[id], list = g ? GLIST : x.vnu ? vles() : TLES, nx = list[list.findIndex(y => y.id === id) + 1];
  const c = course(id), at = lessonAt(id), ok = lessonDone(id), far = ok ? 3 : S.read[id] || 1;
  const steps = '<ol class="lsteps">' + STEPS.map((t, i) => '<li><button data-act="step" data-arg="' + (i + 1) + '"' + (at === i + 1 ? ' aria-current="step"' : '') + (!ok && i + 1 > far + 1 ? ' disabled' : '') + ' class="' + (ok || i + 1 < far ? 'done' : '') + '"><span class="num">' + (ok || i + 1 < far ? ICON.check : i + 1) + '</span>' + t + '</button></li>').join('') + '</ol>';
  let body;
  if (at < 3) body = (at === 1 ? '<p class="goal"><b>Học xong bài này bạn sẽ</b>' + rich(c.goal) + '</p>' + c.main : '<p class="lead">Những chỗ quy tắc chung không còn đúng, và lỗi người Việt hay mắc. Đọc kỹ phần này rồi hãy ôn tập.</p>' + c.more) +
    '<div class="acts">' + (at === 2 ? btn('step', 'Xem lại bài giảng', 'line', 1) : '') + btn('step', 'Tiếp: ' + STEPS[at], '', at + 1) + '</div>';
  else {
    const all = g ? POOL[5].filter(q => ITEMS[q].t === id).length : 0, n = Math.min(GMAX, all), fix = D.fix[id] || [];
    body = '<h2>Tóm tắt cần nhớ</h2><ul>' + x.points.map(p => '<li>' + p + '</li>').join('') + '</ul>' +
      '<h2>Tự kiểm tra</h2><p class="mut">Tự trả lời trước, rồi bấm vào câu để xem lời giải.</p>' + c.ask.map(([q, a]) => '<details class="chk"><summary>' + rich(q) + '</summary><p>' + rich(a) + '</p></details>').join('') +
      (fix.length ? '<h2>Sửa lỗi sai</h2><p class="mut">Mỗi câu có chỗ sai. Tự sửa trước, rồi bấm để xem câu đúng.</p>' + fix.map(([a, b, y]) => '<details class="chk"><summary lang="en">' + rich(a) + '</summary><p><b class="yes" lang="en">' + rich(b) + '</b><br>' + rich(y) + '</p></details>').join('') : '') +
      '<h2>Luyện tập</h2><p>' + (g ? n + ' câu dạng Part 5, có giải thích từng câu. ' + (all > n ? 'Kho có ' + all + ' câu, mỗi lượt lấy ' + n + ' câu và ưu tiên câu chưa làm. ' : '') + 'Làm xong là hoàn thành bài này.' : x.part ? 'Áp dụng ngay cách làm vừa học vào câu ' + PARTS[x.part].name + '.' : 'Bài này không có câu luyện. Trả lời được các câu trên là đủ.') + '</p>' +
      '<div class="acts">' + (g ? btn('gram-quiz', 'Làm ' + n + ' câu ôn tập', '', id) : x.part ? btn('tact-go', 'Luyện ' + PARTS[x.part].name, '', id) : btn('tact-done', 'Hoàn thành bài', '', id)) + (nx ? btn('lesson', 'Bài sau: ' + esc(nx.name), 'line', nx.id) : '') + '</div>';
  }
  return page('<button class="back" data-act="back-lesson">' + ICON.back + (x.vnu ? 'Ôn thi VNU' : 'Tất cả bài học') + '</button><article class="lesson"><h1>' + esc(x.name) + '</h1>' + steps + body + '</article>');
}
/* Tìm lỗi trong đoạn văn: bấm vào từ nghi là sai, chấm xong biết nhóm kiến thức nào đã vững, nhóm nào cần ôn. */
const HUNT = Object.fromEntries(D.hunt.map(h => [h.id, h]));
let hunt = null; // { id, pick: Set số thứ tự từ, done }
function huntParts(h) { // mỗi đoạn văn là một mảng { w: các từ, tail: dấu câu dính liền, bad: [đúng, bài, vì sao] }
  let n = 0;
  return h.text.split('\n').map(p => p.split(/(\[[^\]]+\])/).filter(Boolean).flatMap(x => {
    const m = x.match(/^\[(.+)\]$/), f = m && m[1].split('|');
    return m ? [{ w: f[0].split(' ').map(t => [n++, t]), bad: f.slice(1), src: f[0] }] : x.split(/(\s+)/).filter(Boolean).map(t => /[A-Za-z0-9]/.test(t) ? { w: [[n++, t]] } : { raw: t });
  }));
}
function vHunt(id) {
  const h = HUNT[id]; if (!hunt || hunt.id !== id) hunt = { id, pick: new Set(), done: false };
  const ps = huntParts(h), all = ps.flat().filter(x => x.bad), hit = x => x.w.some(([i]) => hunt.pick.has(i)), got = all.filter(hit).length;
  const word = ([i, t]) => hunt.done ? esc(t) : '<button class="hw" data-act="hunt-pick" data-arg="' + i + '" aria-pressed="' + hunt.pick.has(i) + '">' + esc(t) + '</button>';
  const show = x => x.raw ? esc(x.raw) : !hunt.done ? x.w.map(word).join(' ') : x.bad ? '<del class="' + (hit(x) ? 'yes' : 'nope') + '">' + esc(x.src) + '</del> <b>' + esc(x.bad[0]) + '</b>' : hit(x) ? '<span class="hx">' + word(x.w[0]) + '</span>' : word(x.w[0]);
  let end;
  if (!hunt.done) end = '<div class="acts">' + btn('hunt-check', 'Chấm bài', '', '', !hunt.pick.size) + '<span class="mut" id="hunt-n">Đã chọn ' + hunt.pick.size + ' từ</span></div>';
  else {
    const extra = ps.flat().filter(x => x.w && !x.bad && hit(x)).length;
    end = '<h2>Tìm được ' + got + '/' + all.length + ' lỗi' + (extra ? ', chọn nhầm ' + extra + ' từ đúng' : '') + '</h2><p class="mut">Xanh là lỗi bạn tìm ra, đỏ là lỗi bỏ sót, gạch chân là từ đúng bị chọn nhầm.</p>' +
      '<div class="ltab"><table><thead><tr><th scope="col">Kiến thức</th><th scope="col">Tìm được</th><th scope="col">Kết quả</th></tr></thead><tbody>' + D.huntKinds.map(([name, ids]) => { const l = all.filter(x => ids.includes(x.bad[1])), k = l.filter(hit).length, miss = [...new Set(l.filter(x => !hit(x)).map(x => x.bad[1]))]; return l.length ? '<tr><td>' + name + '</td><td>' + k + '/' + l.length + '</td><td>' + (miss.length ? '<span class="nope">Cần ôn</span> ' + miss.map(g => '<button class="lnk" data-act="lesson" data-arg="' + g + '">' + esc(GRAM[g].name) + '</button>').join('') : '<span class="yes">Đã vững</span>') + '</td></tr>' : ''; }).join('') + '</tbody></table></div>' +
      '<h2>Giải thích từng lỗi</h2><ul>' + all.map(x => '<li><span class="' + (hit(x) ? 'yes' : 'nope') + '">' + esc(x.src) + '</span> → <b>' + esc(x.bad[0]) + '</b>. ' + esc(x.bad[2]) + '</li>').join('') + '</ul><div class="acts">' + btn('hunt-again', 'Làm lại', 'line') + '</div>';
  }
  return page('<button class="back" data-act="back-lesson">' + ICON.back + 'Tất cả bài học</button><article class="lesson"><h1>' + esc(h.name) + '</h1>' + (hunt.done ? '' : '<p class="lead">Đoạn văn có ' + all.length + ' lỗi. Bấm vào từ bạn cho là sai, bấm lần nữa để bỏ chọn, rồi chấm bài.</p>') + '<div class="passage hunt" lang="en">' + ps.map(p => '<p>' + p.map(show).join('') + '</p>').join('') + '</div>' + end + '</article>');
}
function huntCheck() {
  const xs = huntParts(HUNT[hunt.id]).flat().filter(x => x.w), hit = x => x.w.some(([i]) => hunt.pick.has(i)), bad = xs.filter(x => x.bad);
  hunt.done = true;
  S.vq[hunt.id] = Math.max(+S.vq[hunt.id] || 0, Math.round(100 * bad.filter(hit).length / (bad.length + xs.filter(x => !x.bad && hit(x)).length)));
  save(); render(); toTop();
}
function vLessons() {
  if (HUNT[ui.lesson]) return vHunt(ui.lesson);
  if (ui.lesson) return vLesson(ui.lesson);
  const hb = h => '<button class="exam hbox" data-act="lesson" data-arg="' + h.id + '"><b>' + esc(h.name) + '</b><span>' + esc(h.goal) + (S.vq[h.id] != null ? ' Tốt nhất ' + S.vq[h.id] + '%.' : '') + '</span></button>';
  const item = (x, i, ok) => '<li><button data-act="lesson" data-arg="' + x.id + '" class="' + (ok ? 'done' : '') + '"><span class="num">' + (ok ? ICON.check : i + 1) + '</span><span class="t"><b>' + esc(x.name) + '</b>' + (!ok && S.read[x.id] ? '<span>Đang học: ' + STEPS[S.read[x.id] - 1].toLowerCase() + '</span>' : '') + '</span></button></li>';
  return page(head('Bài học', 'Mỗi bài đi theo ba bước: bài giảng, trường hợp đặc biệt, rồi ôn tập.') + hb(D.hunt[0]) + D.tracks.map(t => { const n = t.ids.filter(id => S.grammar[id]).length, p = +S.vq[t.id] || 0; return '<section class="track"><div class="h2row"><div><h2>' + t.name + '</h2><p class="mut">' + t.goal + '</p></div><div class="acts"><span class="mut">' + n + '/' + t.ids.length + ' bài' + (p ? ', kiểm tra ' + p + '%' : '') + '</span>' + btn('track', 'Kiểm tra 15 câu', 'line sm', t.id) + '</div></div><ol class="units">' + t.ids.map((id, i) => item(GRAM[id], i, S.grammar[id])).join('') + '</ol></section>'; }).join('') + hb(D.hunt[1]) + '<h2>Chiến thuật làm bài</h2><ol class="units">' + TLES.map((t, i) => item(t, i, S.tactics[t.id])).join('') + '</ol><h2>Bài thi VNU bậc ' + lv() + '</h2><ol class="units">' + vles().map((t, i) => item(t, i, S.tactics[t.id])).join('') + '</ol>');
}

function vProgress() {
  const tests = S.tests.slice(-10), t = dayNo(), days = [];
  for (let k = 83; k >= 0; k--) { const x = S.days[strOfDay(t - k)], n = x ? (x.q || 0) + (x.nw || 0) + (x.rv || 0) : 0; days.push('<i class="' + (n > 60 ? 'c3' : n > 20 ? 'c2' : n ? 'c1' : '') + '" title="' + strOfDay(t - k).split('-').reverse().join('/') + ': ' + n + ' lượt học"></i>'); }
  const learning = ALL_WORDS.filter(w => S.srs[w] && S.srs[w].b < 4).length;
  const num = (n, l) => '<div><b>' + n + '</b><span>' + l + '</span></div>';
  return page(head('Tiến độ') + '<div class="nums">' + num(streak(), 'ngày liên tiếp') + num(mastered(), 'từ đã thuộc') + num(learning, 'từ đang học') + num(answeredCount(), 'câu đã làm') + num(wrongQids().length, 'câu sai cần ôn') + '</div>' +
    '<div class="cols even"><section><h2>Điểm qua các lần kiểm tra</h2>' + (tests.length ? '<div class="chart">' + tests.map(x => '<div title="Nghe ' + x.L + ', Đọc ' + x.R + '"><b>' + x.total + '</b><i class="' + (x.total >= 600 ? 'hit' : '') + '" style="height:' + (x.total / 9.9).toFixed(1) + '%"></i><span>' + testName(x) + '<br>' + new Date(x.t).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' }) + '</span></div>').join('') + '<em>600</em></div><p class="note">Điểm ước tính theo bảng quy đổi tham khảo, không thay cho điểm thi thật.</p>' : '<p class="empty">Chưa có lần kiểm tra nào.</p>' + btn('placement', 'Kiểm tra trình độ')) + '</section>' +
    '<section><h2>Tỉ lệ đúng theo Part</h2><div class="parts">' + TP.concat(VP.concat(VL).filter(p => partStat(p).acc != null)).map(p => { const a = partStat(p).acc; return '<div><span>' + PARTS[p].name + ', ' + PARTS[p].full + '</span>' + bar(a || 0, 100) + '<b>' + (a == null ? '--' : a + '%') + '</b></div>'; }).join('') + '</div></section></div>' +
    '<h2>12 tuần gần nhất</h2><div class="heat">' + days.join('') + '</div>');
}

const voices = k => Object.values(VOICE).filter(f => (f.match(/^(tf|kk)-/) || ['', 'sp'])[1] === k).length.toLocaleString('vi-VN');
function vSettings() {
  const seg = (act, cur, list) => '<div class="seg">' + list.map(([v, l]) => '<button class="' + (v === cur ? 'on' : '') + '" aria-pressed="' + (v === cur) + '" data-act="' + act + '" data-arg="' + v + '">' + l + '</button>').join('') + '</div>';
  const row = (t, s, c) => '<div class="set"><div><b>' + t + '</b><span>' + s + '</span></div>' + c + '</div>';
  const s = S.settings;
  return page(head('Cài đặt') + '<div class="sets">' +
    row('Thời gian học mỗi ngày', 'Trợ lý xếp kế hoạch vừa với số phút này.', seg('mins', s.mins, MINS.map(n => [n, n + ' phút']))) +
    row('Ngày thi TOEIC', 'Càng gần ngày thi, kế hoạch càng ưu tiên thi thử và ôn câu sai.', '<div class="acts">' + examInput() + (s.exam ? btn('exam-clear', 'Bỏ ngày thi', 'line sm') : '') + '</div>') +
    row('Toàn màn hình', 'Bấm F11 để bật hoặc tắt, Esc để thoát. App nhớ lựa chọn này cho lần mở sau.', seg('fs', s.fs ? 1 : 0, [[0, 'Cửa sổ'], [1, 'Toàn màn hình']])) +
    row('Màu nền', 'Theo Windows hoặc cố định.', seg('theme', s.theme, [['auto', 'Theo Windows'], ['light', 'Sáng'], ['dark', 'Tối']])) +
    row('Tốc độ giọng đọc', 'Áp dụng cho mọi phần nghe.', seg('rate', s.rate, [[0.8, 'Chậm'], [1, 'Bình thường'], [1.15, 'Nhanh']])) +
    row('Tự phát phần nghe', 'Phát ngay khi sang câu mới trong Part 1 đến 4.', seg('auto', s.auto ? 1 : 0, [[1, 'Bật'], [0, 'Tắt']])) +
    row('Từ mới mỗi ngày', 'Mức 10 đến 15 từ dễ duy trì nhất.', seg('npd', s.newPerDay, [5, 10, 15, 20].map(n => [n, n]))) +
    (host ? '<div class="set" id="upd-row">' + updInnerHtml() + '</div>' : '') +
    row('Sao lưu tiến độ', host ? 'App tự ghi ra tệp trên máy và giữ bản sao 14 ngày học gần nhất.' : 'Tiến độ nằm trong trình duyệt này.', '<div class="acts">' + btn('export', 'Tải bản sao lưu', 'line sm') + btn('import', 'Khôi phục', 'line sm') + (host ? btn('open-data', 'Mở thư mục', 'line sm') : '') + '</div>') +
    row('Xóa tiến độ', 'Xóa điểm, từ đã học và lịch sử làm bài.', btn('reset', 'Xóa toàn bộ', 'line sm danger')) + '</div>' +
    '<h2>Phím tắt</h2><p class="keys"><kbd>A</kbd><kbd>B</kbd><kbd>C</kbd><kbd>D</kbd> chọn đáp án <kbd>Enter</kbd> kiểm tra, câu tiếp <kbd>Space</kbd> nghe, lật thẻ <kbd>←</kbd><kbd>→</kbd> chuyển câu khi thi <kbd>F11</kbd> toàn màn hình <kbd>Esc</kbd> thoát toàn màn hình, thoát bài</p>' +
    '<h2>Nguồn dữ liệu</h2><ul class="src"><li>Câu hỏi, bài ngữ pháp và chiến thuật: tự soạn theo dạng đề, không lấy từ đề của ETS.</li><li>Tham khảo phạm vi kiến thức: Parts of Speech, © 2007 Open School BC. Lời giảng và ví dụ trong app là tự viết.</li><li><a href="https://github.com/kdeppaei/toeic-question-ocean">TOEIC Question Ocean</a>, © 2026 Chun-Hsiung Luo, MIT: 41 bài đọc Part 6 và 7, đã sửa và viết lại giải thích.</li><li><a href="https://newgeneralservicelist.com/toeic-service-list">TOEIC Service List 1.2</a>, Browne và Culligan, CC BY-SA 4.0. Nghĩa và ví dụ do app thêm.</li><li><a href="https://huggingface.co/datasets/kknono668/toeic-vocab-tw">toeic-vocab-tw</a>, CC BY-SA 4.0: từ và câu ví dụ của 12 chủ đề.</li><li><a href="https://tatoeba.org">Tatoeba</a>, CC BY 2.0 FR: câu nghe điền từ, một số bản dịch đã sửa.</li><li><a href="https://github.com/open-dict-data/ipa-dict">ipa-dict</a>, MIT: phiên âm.</li><li><a href="https://github.com/tranngocminhhieu/toeic-600-words-dataset">TOEIC 600 Words</a>, nội dung của <a href="https://tflat.vn">TFLAT</a>, dùng theo sự cho phép: 11 chủ đề "600 từ" (app đã sửa nhiều mục) và giọng đọc của ' + voices('tf') + ' từ.</li><li><a href="https://github.com/lehuymanh/my-tempo">Nhịp</a>: họ từ (từ điển lõi, CC BY-SA 4.0, đã lọc bớt), cụm từ và lưu ý của 96 từ (MIT, © lehuymanh).</li><li><a href="https://www.newgeneralservicelist.com/business-service-list">Business Service List 1.2</a>, Browne và Culligan, CC BY-SA 4.0: danh sách từ của 8 chủ đề kinh doanh. Nghĩa và ví dụ do app soạn.</li><li><a href="https://huggingface.co/hexgrad/Kokoro-82M">Kokoro-82M</a>, Apache 2.0: giọng đọc app tự tạo cho ' + voices('kk') + ' từ, ' + Object.keys(EXV).length.toLocaleString('vi-VN') + ' câu ví dụ, bài nghe điền từ và các câu Part 1 đến 4 do app soạn.</li><li>Giọng đọc của ' + voices('sp') + ' từ, 6 đề mẫu Part 1, 2, phần nghe của 4 đề đầy đủ và Part 3, 4 của 5 đề khác: © 2026 <a href="https://www.smart-pens.com">Smart Pens</a>, dùng theo sự cho phép. Lời thoại chép lại, lựa chọn Part 3 và 4, bảng, đáp án và giải thích do app soạn.</li><li><a href="https://github.com/alice51849/lumi-open-data">Lumi open data</a>, CC BY 4.0: bảng quy đổi điểm tham khảo.</li><li>Ảnh Part 1: Unsplash qua Wikimedia Commons, CC0. Phông Be Vietnam Pro: OFL.</li></ul>');
}

/* ----- question session ----- */
const speeds = () => '<div class="speed">' + [[0.8, '0.8x'], [1, '1x'], [1.15, '1.2x']].map(([r, l]) => '<button class="' + (r === S.settings.rate ? 'on' : '') + '" data-act="rate" data-arg="' + r + '">' + l + '</button>').join('') + '</div>';
function optBtns(qid, letters) {
  const q = Q[qid], ch = sess.ans[qid], show = sess.checked[sess.idx];
  return '<div class="opts' + (letters ? ' letters' : '') + '">' + q.o.map((o, i) => '<button class="opt' + (show ? (i === q.a ? ' right' : i === ch ? ' wrong' : '') : i === ch ? ' sel' : '') + '" data-act="sel" data-q="' + qid + '" data-i="' + i + '" aria-pressed="' + (i === ch) + '"><span class="l">' + L4[i] + '</span>' + (letters && !show ? '' : '<span>' + esc(o) + '</span>') + '</button>').join('') + '</div>';
}
function explHtml(qid) {
  const q = Q[qid], ok = sess.ans[qid] === q.a;
  return '<div class="expl ' + (ok ? 'ok' : 'no') + '">' + whyHtml(q, sess.ans[qid]) + '</div>';
}
/* Thứ tự: vì sao đáp án đã chọn sai, vì sao đáp án đúng là đúng, rồi các đáp án còn lại. */
function whyHtml(q, ch) {
  const ok = ch === q.a, w = q.w || [], name = i => '<b>' + L4[i] + '. <span lang="en">' + esc(q.o[i]) + '</span></b>';
  // Tên đáp án đã đứng ngay trước nên bỏ phần lặp lại ở đầu lý do: "quit: quit là" thành "quit: là"
  const bare = i => { const o = q.o[i] + ' ', t = w[i].slice(o.length); return w[i].startsWith(o) && /^(là|không|đi với|dùng|chỉ|cần|nghĩa|phải|đã|luôn) /.test(t) ? t : w[i]; };
  const dot = h => h.replace(/\.<\/span>/, '</span>');
  const rest = q.o.map((_, i) => i).filter(i => i !== q.a && i !== ch && w[i]);
  return (!ok && ch != null ? '<p><span class="nope">Bạn chọn</span> ' + name(ch) + (w[ch] ? '<br>Vì sao sai: ' + esc(w[ch]) : '') + '</p>' : '') +
    '<p><span class="yes">' + (ok ? 'Đúng rồi,' : 'Đáp án đúng') + '</span> ' + name(q.a) + '<br>Vì sao đúng: ' + esc(q.e) + '</p>' +
    (rest.length ? '<div class="rest"><span>' + (ok ? 'Vì sao các đáp án khác sai' : 'Các đáp án còn lại') + '</span><ul>' + rest.map(i => '<li>' + dot(name(i)) + ': ' + esc(bare(i)) + '</li>').join('') + '</ul></div>' : '');
}
function answerSheet() {
  let n = 0, out = '', last = 0;
  sess.items.forEach((id, i) => { const it = ITEMS[id]; if (it.part !== last) { out += (last ? '</div>' : '') + '<h3>' + PARTS[it.part].name + '</h3><div class="cells">'; last = it.part; } for (const q of qidsOf(it)) { n++; out += '<button data-act="jump" data-arg="' + i + '"' + (sess.t1 && it.part < 5 ? ' disabled' : '') + ' class="' + (sess.ans[q] != null ? 'full' : '') + (i === sess.idx ? ' cur' : '') + '" aria-label="Câu ' + n + (sess.ans[q] != null ? ', đã chọn ' + L4[sess.ans[q]] : ', chưa làm') + '">' + (sess.ans[q] != null ? L4[sess.ans[q]] : n) + '</button>'; } });
  return '<aside class="asheet" data-keep="sheet"><h2>Phiếu trả lời</h2>' + out + '</div></aside>';
}
const gfxHtml = g => '<table class="gfx"><caption>' + esc(g.title) + '</caption><thead><tr>' + g.h.map(x => '<th scope="col">' + esc(x) + '</th>').join('') + '</tr></thead><tbody>' + g.r.map(r => '<tr>' + r.map(x => '<td>' + esc(x) + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
/* Đề mới có câu đã gặp thì nói trước, vì điểm sẽ cao hơn thực lực. */
function oldNote() {
  if (!sess.old) return '';
  const [l, r] = sess.old, s = [l ? l + ' câu nghe' : '', r ? r + ' câu đọc' : ''].filter(Boolean).join(' và ');
  return s ? 'Đề này có ' + s + ' bạn từng làm, nên điểm có thể cao hơn thực lực. ' : 'Đề này toàn câu bạn chưa gặp. ';
}
const signHtml = it => '<div class="sign" lang="en">' + nl(it.sign) + '</div>';
const lv4 = it => it.lv === 4 && lv() === 3 && !isTest() ? '<p class="mut lv4">Bài từ tài liệu ôn, mức bậc 4, khó hơn đề bậc 3.</p>' : '';
function vSess() {
  if (sess.done) return vResult();
  const it = ITEMS[sess.items[sess.idx]], p = it.part, qs = qidsOf(it), checked = !!sess.checked[sess.idx], test = isTest();
  const counts = sess.items.map(id => qidsOf(ITEMS[id]).length), tot = counts.reduce((x, y) => x + y, 0);
  const q0 = counts.slice(0, sess.idx).reduce((x, y) => x + y, 0) + 1, q1 = q0 + qs.length - 1, answered = Object.keys(sess.ans).length;
  const rest = test && sess.t0 ? '<b id="tmr" class="' + (timeLeft() < 3e5 ? 'over' : '') + '">' + clock(timeLeft()) + '</b>' : '';
  if (needIntro()) {
    const n = sess.items.filter(id => ITEMS[id].part === p).reduce((x, id) => x + qidsOf(ITEMS[id]).length, 0), first = !Object.keys(sess.seen).length;
    return '<div class="focus">' + top3(sess.title, answered, tot, first ? '' : rest) + '<div class="center"><div class="finish intro"><p>' + (PARTS[p].sk === 'L' ? 'Phần nghe' : 'Phần đọc') + ', ' + n + ' câu</p><h1>' + PARTS[p].name + '. ' + PARTS[p].full + '</h1><p>' + HOW[p] + '</p>' + (first ? '<p class="mut">' + (sess.mode === 'full' ? 'Phần nghe ' + hearMin() + ' phút, phần đọc ' + READ + ' phút' + (sess.hear ? '. Audio của đề dài khoảng 48 phút nên phần nghe được thêm giờ. ' : ', như đề thật. ') + oldNote() + 'Giờ tính từ khi bạn bấm Bắt đầu. Hết giờ phần nghe app tự sang phần đọc, hết giờ phần đọc app tự nộp bài.' : 'Cả bài có ' + limitMin() + ' phút, tính từ khi bạn bấm Bắt đầu. Hết giờ app tự nộp bài.') + (sess.mode === 'vnu' ? (VT[sess.exam].sk === 'L' ? ' Audio đã đọc ' + (VT[sess.exam].lv === 4 ? 'một lần' : 'hai lần') + ' như đề thật, nên bạn cứ nghe một mạch.' : '') : ' Phần nghe được nghe lại nhưng không tua được.') + '</p>' : '') + '<div class="acts">' + btn('intro', 'Bắt đầu') + '</div></div></div></div>';
  }
  const pass = (x, i) => '<div class="passage">' + x + '</div>';
  let L = '', R = '';
  if (isAud(p)) L += '<div class="audio"><button class="play" data-act="play" aria-label="' + (playing ? 'Dừng' : 'Nghe') + '">' + (playing ? ICON.stop : ICON.play) + '</button><div><b>' + (p >= 15 ? esc(it.title) : p === 4 ? esc(it.label) : p === 3 ? 'Đoạn hội thoại' : p === 2 ? 'Câu hỏi và 3 câu trả lời' : '4 câu mô tả ảnh') + '</b><span id="aud-st">' + (playing ? 'Đang phát...' : 'Bấm để nghe') + '</span></div>' + (test ? '' : speeds()) + player() + '</div><p id="aud-note" class="note"></p>';
  if (it.g) L += gfxHtml(it.g);
  if (p === 1) L += '<img class="photo" src="img/' + it.img + '" alt="Ảnh của câu hỏi">';
  if (p === 12) L += '<h2>' + esc(it.title) + '</h2>' + lv4(it) + pass(nl(it.text).replace(/\((\d+)\)/g, '<span class="blank">$1</span>'));
  if (p === 13 || p === 14) L += '<h2>' + esc(it.title) + '</h2>' + lv4(it) + pass(nl(it.passages[0]).replace(/\*([^*<]+)\*/g, '<b>$1</b>'));
  if (p === 6) L += '<h2>' + esc(it.title) + '</h2>' + pass(nl(it.text).replace(/\[(\d)\]/g, '<span class="blank">$1</span>'));
  if (p === 7) L += '<h2>' + esc(it.title) + '</h2>' + it.passages.map(x => pass(nl(x))).join('');
  if (p === 3 || p === 4 || p >= 15 || (p === 2 && !test)) L += checked || sess.tx ? '<div class="tx"><h2>Lời thoại</h2>' + txHtml(it) + '</div>' : test ? '<p class="mut">Đọc trước câu hỏi trong lúc nghe.</p>' : '<button class="btn line sm" data-act="tx">Hiện lời thoại</button>';
  const single = p === 1 ? 'Câu nào tả đúng bức ảnh?' : p === 2 ? 'Câu trả lời nào phù hợp nhất?' : it.q;
  if (it.sign) R = signHtml(it);
  R += qs.map((qid, i) => '<div class="q' + (p === 5 ? ' lone' : '') + '">' + (p >= 15 && /^\[/.test(Q[qid].q) ? '<p class="mut">' + esc(Q[qid].q.split('\n')[0].slice(1, -1)) + '</p>' : '') + '<h2>' + (qs.length > 1 ? '<span>' + (q0 + i) + '</span>' : '') + nl(qs.length > 1 ? Q[qid].q.replace(/^\[[^\n]*\]\n/, '') : single) + '</h2>' + optBtns(qid, p <= 2) + (checked ? explHtml(qid) : '') + '</div>').join('');
  const last = sess.idx === sess.items.length - 1, all = qs.every(q => sess.ans[q] != null);
  return '<div class="focus' + (test ? ' test' : '') + '">' + top3(sess.title + (sess.mode === 'practice' ? '' : ', ' + PARTS[p].name), test ? answered : q0 - 1, tot, 'Câu ' + q0 + (q1 > q0 ? '-' + q1 : '') + '/' + tot + rest) +
    '<div class="how"><b>' + PARTS[p].name + '. ' + PARTS[p].full + '</b><span>' + HOW[p] + '</span></div><div class="work' + (p === 5 || p === 2 || p === 11 ? ' one' : p === 3 || p === 4 || p >= 15 ? ' talk' : '') + '">' + (L ? '<div class="pane" data-keep="L">' + L + '</div>' : '') + '<div class="pane" data-keep="R">' + R + '</div>' + (test ? answerSheet() : '') + '</div>' +
    '<footer class="foot">' + (test ? '<span class="mut">' + answered + '/' + tot + ' câu đã làm</span>' + btn('prev', 'Câu trước', 'line', '', !sess.idx || !!(sess.t1 && listening(sess.items[sess.idx - 1]))) + (last ? '' : btn('next', 'Câu tiếp')) + btn('finish', 'Nộp bài', last ? 'acc' : 'line')
      : '<span class="mut">' + (checked ? '' : all ? 'Bấm Enter để kiểm tra' : 'Chọn đáp án bằng chuột hoặc phím A đến D') + '</span>' + (!checked ? btn('check', 'Kiểm tra', '', '', !all) : last ? btn('finish', 'Xem kết quả', 'acc') : btn('next', 'Câu tiếp'))) + '</footer></div>';
}
function vResult() {
  const r = sess.res, test = isTest(), pc = Math.round(100 * r.c / Math.max(1, r.t));
  const vn = sess.mode === 'vnu', byPart = TP.concat(VP, VL).map(p => { const a = sess.items.flatMap(id => qidsOf(ITEMS[id])).filter(q => Q[q].part === p); return a.length ? '<div><span>' + (p > 10 ? PARTS[p].full : 'Part ' + p) + '</span>' + bar(a.filter(q => sess.ans[q] === Q[q].a).length, a.length) + '<b>' + a.filter(q => sess.ans[q] === Q[q].a).length + '/' + a.length + '</b></div>' : ''; }).join('');
  return page('<div class="home"><section class="hero"><p>' + esc(sess.title) + (sess.late ? ', hết giờ nên app tự nộp bài' : r.ms ? ', làm trong ' + clock(r.ms) : '') + '</p>' +
    (vn ? '<h1 class="big">' + r.pt.toLocaleString('vi-VN') + '<small>/10</small></h1><p>Đúng ' + r.c + '/' + r.t + ' câu. ' + (r.pt >= 6 ? (VT[sess.exam].sk === 'L' ? 'Phần nghe' : 'Phần đọc') + ' đã đạt mức 6,0. Giữ nhịp này và dành thêm giờ cho các kỹ năng còn lại.' : 'Mức đạt là trung bình bốn kỹ năng từ 6,0. Xem lại các câu sai bên dưới trước khi làm đề tiếp.') + '</p>' : test ? '<h1 class="big">' + r.total + '<small>/990</small></h1><p>' + esc(band(r.total)) + '. Nên học từ giai đoạn ' + stageOf(r.total) + ', ' + STAGES[stageOf(r.total) - 1].name + '.</p>' : '<h1 class="big">' + r.c + '<small>/' + r.t + '</small></h1><p>Đúng ' + pc + '%.' + (pc >= 80 ? ' Rất chắc.' : pc >= 60 ? ' Đủ tốt cho mốc 600.' : ' Xem lại giải thích bên dưới rồi làm lại.') + '</p>') +
    '<div class="acts">' + planBtn('acc') + (vn ? btn('go', 'Về trang VNU', planBtn() ? 'line' : 'acc', 'vnu') : test ? btn('go', 'Xem lộ trình', planBtn() ? 'line' : 'acc', 'path') : btn('exit', planBtn() ? 'Đóng' : 'Xong', planBtn() ? 'line' : 'acc')) + (r.wrong.length ? btn('retry', 'Làm lại câu sai', 'line') : '') + (sess.gid ? btn('relearn', 'Xem lại bài giảng', 'line', sess.gid) : '') + '</div></section>' +
    '<section class="score"><h2>' + (test && !vn ? 'Nghe ' + r.L + ', Đọc ' + r.R : 'Theo phần') + '</h2><div class="parts' + (vn ? ' long' : '') + '">' + byPart + '</div>' + (test && !vn ? '<p class="note">Ước tính từ ' + r.t + ' câu' + (r.t < 100 ? ', sai số còn lớn' : '') + '. ETS quy đổi điểm riêng cho từng đề.</p>' : '') + '</section></div>' +
    (r.wrong.length ? '<h2>' + r.wrong.length + ' câu cần xem lại</h2><ul class="rev">' + r.wrong.map(qid => {
      const q = Q[qid], it = ITEMS[q.item], ch = sess.ans[qid];
      return '<li>' + (it.part === 1 ? '<img src="img/' + it.img + '" alt="" loading="lazy">' : '') + '<div><span class="mut">' + PARTS[q.part].name + (it.title || it.label ? ', ' + esc(it.title || it.label) : '') + '</span>' + (it.sign ? signHtml(it) : '') + (q.q ? '<b>' + nl(q.q.replace(/^\[([^\n]*)\]\n/, '')) + '</b>' : '') + (q.gfx ? gfxHtml(it.g) : '') + (ch == null ? '<p class="nope">Bạn bỏ trống</p>' : '') + whyHtml(q, ch) + (it.part >= 15 ? '<details class="chk"><summary>Xem lời thoại</summary>' + txHtml(it, qid) + '</details>' : '') + '</div></li>';
    }).join('') + '</ul>' : ''));
}

const clock = ms => { const t = Math.max(0, Math.floor(ms / 1000)); return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); };
setInterval(() => {
  if (!sess || sess.done || !isTest() || !sess.t0 || !sess.seen || !Object.keys(sess.seen).length) return;
  const ms = timeLeft(), el = document.getElementById('tmr');
  if (ms <= 0 && inHear()) { if (dlg.open) dlg.close(); toReading(); return; }
  if (ms <= 0) { if (dlg.open) dlg.close(); sess.late = true; finishSess(); return; }
  if (el) { el.textContent = clock(ms); el.classList.toggle('over', ms < 3e5); }
  saveSession();
}, 1000);

/* ---------- render ---------- */
const VIEW = { home: vHome, path: vPath, vocab: vVocab, practice: vPractice, vnu: vVnu, dictation: vDictation, lessons: vLessons, progress: vProgress, settings: vSettings };
let lastKey = '';
const toTop = () => { app.scrollTop = 0; };
function render() {
  const busy = !!((sess && !sess.done) || fc || vq || dc);
  const key = sess ? 's' + sess.idx + sess.done : ui.view, keep = {};
  if (key === lastKey) app.querySelectorAll('[data-keep]').forEach(e => { keep[e.dataset.keep] = e.scrollTop; });
  else { const a = app.querySelector('[data-keep=sheet]'); if (a) keep.sheet = a.scrollTop; }
  lastKey = key;
  app.innerHTML = sess ? vSess() : fc ? vFc() : vq ? vVq() : dc ? vDc() : VIEW[ui.view]();
  app.querySelectorAll('[data-keep]').forEach(e => { if (keep[e.dataset.keep]) e.scrollTop = keep[e.dataset.keep]; });
  const cur = app.querySelector('.cells .cur'), as = cur && cur.closest('.asheet');
  if (as) { const c = cur.getBoundingClientRect(), p = as.getBoundingClientRect(); if (c.top < p.top + 40 || c.bottom > p.bottom - 40) as.scrollTop += c.top - p.top - p.height / 3; }
  document.body.classList.toggle('busy', busy);
  document.querySelectorAll('#nav a').forEach(a => { const on = a.dataset.v === (ui.view === 'dictation' ? 'practice' : ui.view); a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  document.getElementById('streak').textContent = streak();
  const t = S.settings.theme; if (t === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.dataset.theme = t;
  const ta = document.getElementById('dc'); if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
  syncClip();
  saveSession();
}
const closeAll = () => { stopAudio(); sess = fc = vq = dc = null; };
function go(view) {
  closeAll();
  if (view === 'vocab') ui.topic = openTopic;
  if (view === 'lessons') ui.lesson = openLesson;
  ui.write = openWrite; ui.speak = openSpeak; ui.pet = 0;
  if (location.hash.slice(1) !== view) location.hash = view; else { ui.view = view; openLesson = openWrite = openSpeak = openTopic = null; render(); }
  toTop();
}
window.addEventListener('hashchange', () => {
  const h = location.hash.slice(1);
  ui.view = VIEWS.includes(h) ? h : 'home';
  ui.topic = openTopic; openTopic = null; ui.stage = null; ui.lesson = openLesson; ui.write = openWrite; ui.speak = openSpeak; ui.pet = 0; openLesson = openWrite = openSpeak = null;
  closeAll(); render(); toTop();
});
document.getElementById('nav').addEventListener('click', e => {
  const a = e.target.closest('a'); if (!a) return;
  if (location.hash.slice(1) === a.dataset.v) { e.preventDefault(); go(a.dataset.v); }
});

/* ---------- toàn màn hình ---------- */
function setFs(on, keepIt = true) {
  if (host) host.postMessage(on ? 'fullscreen' : 'windowed');
  else if (on) document.documentElement.requestFullscreen().catch(() => {}); else if (document.fullscreenElement) document.exitFullscreen();
  if (keepIt) { S.settings.fs = !!on; save(); }
  document.getElementById('fsl').textContent = on ? 'Thu nhỏ' : 'Toàn màn hình';
}
document.getElementById('fs').addEventListener('click', () => { setFs(!S.settings.fs); if (ui.view === 'settings') render(); });

/* ---------- dialog ---------- */
const dlg = document.getElementById('dlg');
function ask(text, yes) {
  return new Promise(res => {
    document.getElementById('dlgText').textContent = text;
    document.getElementById('dlgYes').textContent = yes;
    let ok = false;
    document.getElementById('dlgYes').onclick = () => { ok = true; dlg.close(); };
    document.getElementById('dlgNo').onclick = () => dlg.close();
    dlg.onclose = () => res(ok);
    dlg.showModal();
  });
}

/* ---------- events ---------- */
const autoPlay = () => { if (!sess || sess.done || !S.settings.auto || needIntro()) return; const it = ITEMS[sess.items[sess.idx]]; if (isAud(it.part) && !sess.checked[sess.idx]) playItem(it); };
function moveTo(i) { stopAudio(); sess.idx = i; sess.tx = false; render(); autoPlay(); }
function openUnit(u) {
  if (u.type === 'vocab') { const ws = TOPIC_WORDS[u.ti], nu = unseen(ws), due = ws.filter(w => S.srs[w] && S.srs[w].due <= dayNo()); startFc(nu.length ? nu.slice(0, Math.max(5, newLeft() || 10)) : due.length ? due : shuffle(ws).slice(0, 20), u.name); }
  else if (u.type === 'vquiz') startVq(u.ti);
  else if (u.type === 'grammar' || u.type === 'tactic') { openLesson = u.ref; go('lessons'); }
  else if (u.type === 'dict') startDict(u.ref);
  else if (u.type === 'part') startPart(u.part);
  else if (u.type === 'test') startMini();
  else if (u.type === 'sample') startSample(u.n);
  else if (u.type === 'cloze') startCloze(u.ti);
  else if (u.type === 'track') startTrack(u.ref);
  else if (u.type === 'exam') startExam(u.n);
  else if (u.type === 'wrong') { if (wrongQids().length) startReview(); else startPart(5); }
  else if (dueWords().length) fcDue(); else fcNew();
}
function setExam(v) { S.settings.exam = v; if (S.plan && S.plan.d === todayStr()) makePlan(S.plan.B); save(); render(); }
app.addEventListener('change', e => { if (e.target.id === 'exam' && (!e.target.value || e.target.value >= todayStr())) setExam(e.target.value); if (e.target.id === 'vexam' && (!e.target.value || e.target.value >= todayStr())) setVnu({ vnu: e.target.value }); });
function setVnu(o) { Object.assign(S.settings, o); if (S.plan && S.plan.d === todayStr()) makePlan(S.plan.B); save(); render(); }
let wrTm = 0;
const wrKeep = () => { clearTimeout(wrTm); wrTm = 0; save(); };
setInterval(() => { const el = document.getElementById('wr-t'); if (!el || !wt || wt.id !== (ui.write || ui.speak)) return; const ms = wt.end - Date.now(); el.textContent = ms > 0 ? clock(ms) : 'Hết giờ'; }, 1000);
window.addEventListener('pagehide', () => { if (wrTm) wrKeep(); });
app.addEventListener('input', e => {
  if (e.target.id === 'q') { ui.q = e.target.value; document.getElementById('found').innerHTML = found(); document.getElementById('topics').hidden = !!ui.q.trim(); }
  if (e.target.dataset.gap) dc.txt[+e.target.dataset.gap] = e.target.value;
  if (e.target.dataset.pet) petSet(e.target.dataset.pet, e.target.value);
  if (e.target.id === 'seek') seekClip(+e.target.value);
  if (e.target.id === 'wr') { const t = e.target.value, d = S.wr[ui.write] || { d: 0 }; S.wr[ui.write] = { t, d: d.d }; document.getElementById('wr-n').textContent = words(t) + '/' + WRITE[ui.write].min + ' từ'; clearTimeout(wrTm); wrTm = setTimeout(wrKeep, 800); }
});
app.addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
  const act = b.dataset.act, arg = b.dataset.arg;
  switch (act) {
    case 'go': go(arg); break;
    case 'placement': startPlacement(); break;
    case 'plan-next': { const t = planLeft()[0]; if (t) runTask(t); else go('home'); break; }
    case 'plan-run': runTask(S.plan.tasks[+arg]); break;
    case 'plan-skip': { const t = S.plan.tasks[+arg]; S.plan.skip.push(taskKey(t)); S.plan.tasks.splice(+arg, 1); save(); render(); break; }
    case 'plan-min': if (plan()) { S.plan.own = true; S.plan.skip = []; makePlan(+arg); save(); render(); } break;
    case 'mins': S.settings.mins = +arg; if (S.plan) { S.plan.own = false; makePlan(+arg); } save(); render(); break;
    case 'exam-clear': setExam(''); break;
    case 'vnu-on': setVnu({ vnuOn: +arg === 1 }); break;
    case 'vnu-lv': setVnu({ vnuLv: +arg }); break;
    case 'vexam': startVnu(arg); break;
    case 'speak': ui.speak = arg; render(); toTop(); break;
    case 'sp-back': stopAudio(); ui.speak = null; render(); toTop(); break;
    case 'sp-time': { const [m, id] = arg.split('|'); wt = { id, end: Date.now() + m * 6e4 }; document.getElementById('wr-t').textContent = wLeft(); break; }
    case 'sp-ask': stopAudio(); speak([{ v: 'W', t: arg }]); break;
    case 'sp-play': toggleClip(() => sayFile('vs-' + arg, SPEAK[arg].a ? [{ v: 'W', t: SPEAK[arg].a }] : SPEAK[arg].qs.flatMap(([q, a]) => [{ v: 'M', t: q }, { v: 'W', t: a }]), true)); break;
    case 'sp-done': S.sp[arg] = Date.now(); if (!S.days[todayStr()] || !dayLog().q) dayLog().q++; save(); if (planLeft().some(t => t.k === 'vsp' && t.ref === arg)) planSync(); go(S.plan && S.plan.tasks.some(t => t.k === 'vsp' && t.ref === arg) ? 'home' : 'vnu'); break;
    case 'pet': stopAudio(); ui.pet = +arg; ui.petK = 'R1'; render(); toTop(); break;
    case 'pet-back': ui.pet = 0; render(); toTop(); break;
    case 'pet-k': ui.petK = arg; render(); break;
    case 'pet-open': petOpen(); break;
    case 'pet-sel': petSet(b.dataset.q, arg); petDraw(); break;
    case 'pet-check': petCheck(); break;
    case 'pet-redo': petRedo(); break;
    case 'vles': openLesson = arg; go('lessons'); break;
    case 'vtopic': openTopic = +arg; go('vocab'); break;
    case 'write': ui.write = arg; render(); toTop(); break;
    case 'wr-back': ui.write = null; render(); toTop(); break;
    case 'wr-time': wt = { id: arg, end: Date.now() + WRITE[arg].mins * 6e4 }; b.remove(); document.getElementById('wr-t').textContent = wLeft(); document.getElementById('wr').focus(); break;
    case 'wr-done': { const d = S.wr[arg]; if (!d || !d.t.trim()) { document.getElementById('wr-out').innerHTML = '<p class="nope">Bạn chưa viết gì.</p>'; break; } if (words(d.t) >= WRITE[arg].min) d.d = Date.now(); if (!S.days[todayStr()] || !dayLog().q) dayLog().q++; wrKeep(); document.getElementById('wr-out').innerHTML = wrCheck(WRITE[arg], d.t); break; }
    case 'mini': startMini(); break;
    case 'sample': startSample(+arg); break;
    case 'exam': startExam(+arg); break;
    case 'full': startFull(); break;
    case 'review': startReview(); break;
    case 'part': startPart(+arg); break;
    case 'skill': startSkill(arg); break;
    case 'unit': openUnit(UNITS.find(u => u.id === arg)); break;
    case 'stage': if (ui.view !== 'path') { location.hash = 'path'; setTimeout(() => { ui.stage = +arg; render(); }, 30); } else { ui.stage = +arg; render(); } break;
    case 'topic': ui.topic = +arg; render(); toTop(); break;
    case 'back-topic': ui.topic = null; render(); break;
    case 'lesson': ui.lesson = arg; ui.step = null; hunt = null; stopAudio(); if (!HUNT[arg] && !S.read[arg]) { S.read[arg] = 1; save(); } render(); toTop(); break;
    case 'back-lesson': if ((TACT[ui.lesson] || {}).vnu) { go('vnu'); break; } ui.lesson = null; stopAudio(); render(); toTop(); break;
    case 'hunt-pick': { const i = +arg; if (!hunt.pick.delete(i)) hunt.pick.add(i); b.setAttribute('aria-pressed', hunt.pick.has(i)); document.getElementById('hunt-n').textContent = 'Đã chọn ' + hunt.pick.size + ' từ'; app.querySelector('[data-act="hunt-check"]').disabled = !hunt.pick.size; break; }
    case 'hunt-check': huntCheck(); break;
    case 'hunt-again': hunt = null; render(); toTop(); break;
    case 'step': setStep(ui.lesson, +arg); break;
    case 'say-line': speak([{ v: 'N', t: arg }]); break;
    case 'relearn': ui.step = { id: arg, n: 1 }; openLesson = arg; go('lessons'); break;
    case 'gram-quiz': startGrammar(arg); break;
    case 'tact-done': { const mine = planLeft().some(t => t.ref === arg); S.tactics[arg] = true; save(); go(mine ? 'home' : TACT[arg].vnu ? 'vnu' : 'path'); break; }
    case 'tact-go': S.tactics[arg] = true; save(); startPart(TACT[arg].part); break;
    case 'fc-due': fcDue(); break;
    case 'fc-new': fcNew(); break;
    case 'fc-topic': fcTopic(+arg); break;
    case 'flip': fc.flip = true; render(); sayWord(fc.ids[fc.idx]); break;
    case 'grade': grade(+arg); break;
    case 'vquiz': startVq(+arg); break;
    case 'cloze': startCloze(+arg); break;
    case 'track': startTrack(arg); break;
    case 'vq-pick': { if (vq.pick != null) break; vq.pick = +arg; const q = vq.qs[vq.i], ok = q.o[vq.pick] === q.w; if (ok) vq.right++; const d = dayLog(); d.q++; if (ok) d.k++; if (vq.i === vq.qs.length - 1) { const n = vq.cloze ? clozeKey(vq.ti) : TOPICS[vq.ti].name; S.vq[n] = Math.max(+S.vq[n] || 0, Math.round(100 * vq.right / vq.qs.length)); tickUnit(u => u.type === (vq.cloze ? 'cloze' : 'vquiz') && u.ti === vq.ti); } save(); render(); if (q.m !== 2) sayWord(q.w); break; }
    case 'vq-next': vq.i++; vq.pick = null; stopAudio(); render(); vqSay(); break;
    case 'dict': startDict(arg); break;
    case 'dc-play': toggleClip(dcSay); break;
    case 'dc-hint': dc.hint = true; render(); break;
    case 'dc-check': dcCheck(); break;
    case 'dc-next': dc.i++; dc.txt = []; stopAudio(); dc.res = null; dc.hint = false; render(); dcSay(); break;
    case 'say': sayWord(arg); break;
    case 'say-ex': sayEx(arg); break;
    case 'sel': if (!sess.checked[sess.idx]) { sess.ans[b.dataset.q] = +b.dataset.i; render(); } break;
    case 'check': pauseClip(); checkItem(); break;
    case 'next': goItem(sess.idx + 1); break;
    case 'prev': goItem(sess.idx - 1); break;
    case 'jump': goItem(+arg); break;
    case 'finish': {
      const left = isTest() ? sess.items.flatMap(id => qidsOf(ITEMS[id])).filter(q => sess.ans[q] == null).length : 0;
      if (left && !(await ask('Còn ' + left + ' câu chưa làm. Nộp bài luôn?', 'Nộp bài'))) break;
      finishSess(); break;
    }
    case 'retry': startSess('review', [...new Set(sess.res.wrong.map(q => Q[q].item))], 'Làm lại câu sai'); break;
    case 'exit': {
      if (sess && !sess.done && isTest() && Object.keys(sess.ans).length && !(await ask('Thoát bây giờ thì bài này không được tính điểm. Bạn vẫn muốn thoát?', 'Thoát'))) break;
      closeAll(); render(); toTop(); break;
    }
    case 'tx': sess.tx = true; render(); break;
    case 'seg': playSeg(arg); break;
    case 'play': toggleClip(() => playItem(ITEMS[sess.items[sess.idx]])); break;
    case 'skip': if (clip) seekClip(clip.currentTime + +arg); break;
    case 'intro': { const p = ITEMS[sess.items[sess.idx]].part; if (!Object.keys(sess.seen).length) sess.t0 = Date.now(); sess.seen[p] = true; render(); autoPlay(); break; }
    case 'rate': S.settings.rate = +arg; if (clip) clip.playbackRate = +arg; save(); render(); break;
    case 'npd': S.settings.newPerDay = +arg; save(); render(); break;
    case 'auto': S.settings.auto = +arg === 1; save(); render(); break;
    case 'theme': S.settings.theme = arg; save(); render(); break;
    case 'fs': setFs(+arg === 1); render(); break;
    case 'export': exportData(); break;
    case 'import': importData(); break;
    case 'open-data': host.postMessage('open-data'); break;
    case 'upd-check': host.postMessage('check-update'); break;
    case 'upd-install': host.postMessage('install-update'); break;
    case 'upd-cancel': host.postMessage('cancel-update'); break;
    case 'upd-release': host.postMessage('open-release'); break;
    case 'reset': if (await ask('Xóa toàn bộ điểm, từ đã học và lịch sử làm bài? Việc này không hoàn tác được.', 'Xóa')) { const st = S.settings; S = blank(); S.settings = st; save(); render(); } break;
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'F11') { e.preventDefault(); setFs(!S.settings.fs); return; }
  if (dlg.open || e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
  // Đang toàn màn hình thì Esc chỉ thu nhỏ, kể cả khi con trỏ ở ô nhập. Bấm Esc lần nữa mới thoát bài đang làm.
  if (e.key === 'Escape' && S.settings.fs) { e.preventDefault(); setFs(false); if (ui.view === 'settings') render(); return; }
  const hit = s => { const b = app.querySelector(s); if (b && !b.disabled) { e.preventDefault(); b.click(); return true; } };
  const act = a => hit('.focus [data-act="' + a + '"]');
  if (e.target.dataset.gap) { if (e.key === 'Enter') { e.preventDefault(); const nx = [...app.querySelectorAll('.gap')].find(x => !x.value.trim()); if (nx && nx !== e.target) nx.focus(); else act('dc-check'); } return; }
  if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName) && e.target.type !== 'range') return;
  if (e.key === 'Escape') { act('exit'); return; }
  if (e.key === 'Enter') { act('vq-next') || act('dc-next') || act('intro') || act('check') || act('next') || act('flip') || (sess && !isTest() && act('finish')) || act('plan-next'); return; }
  if (e.key === ' ') { act('flip') || act('play') || act('dc-play') || hit('.ask [data-act="say"]'); return; }
  if (e.key === 'ArrowRight' && sess && isTest()) { act('next'); return; }
  if (e.key === 'ArrowLeft' && sess && isTest()) { act('prev'); return; }
  const i = 'abcd'.indexOf(e.key.toLowerCase()), k = i >= 0 ? i : '1234'.indexOf(e.key);
  if (k < 0) return;
  if (fc && fc.flip && k < 3) hit('[data-act="grade"][data-arg="' + k + '"]');
  else if (vq) hit('[data-act="vq-pick"][data-arg="' + k + '"]');
  else if (sess && !sess.done && !sess.checked[sess.idx]) { // chọn cho câu đầu tiên chưa làm trong nhóm
    const qs = qidsOf(ITEMS[sess.items[sess.idx]]), q = qs.find(x => sess.ans[x] == null) || qs[qs.length - 1];
    hit('[data-act="sel"][data-q="' + q + '"][data-i="' + k + '"]');
  }
});

/* ---------- boot ---------- */
const h0 = location.hash.slice(1);
if (VIEWS.includes(h0)) ui.view = h0;
loadSession();
setSync(true);
render();
if (host) {
  host.postMessage('ready'); // báo giao diện đã mở được; thiếu dòng này thì app coi bản vá là lỗi và quay về bản trước
  if (S.settings.fs) setFs(true, false);
  const un = document.getElementById('upd-note');
  if (un) un.addEventListener('click', () => go('settings'));
  setTimeout(() => host.postMessage('check-update:auto'), 2500);
}
else {
  S.settings.fs = false;
  document.addEventListener('fullscreenchange', () => { S.settings.fs = !!document.fullscreenElement; document.getElementById('fsl').textContent = S.settings.fs ? 'Thu nhỏ' : 'Toàn màn hình'; if (ui.view === 'settings') render(); });
}
if (!host && 'serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
}
