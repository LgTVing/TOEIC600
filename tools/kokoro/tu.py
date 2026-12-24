"""Tạo giọng đọc và phiên âm cho từ trong các chủ đề VNU còn thiếu (vnu.js, vnu3.js).
Chạy ở thư mục gốc của app: tools/kokoro/env/Scripts/python tools/kokoro/tu.py
Ghi voice/kk-<số>.mp3 (từ), voice/ex-<số>.mp3 (câu ví dụ) và cập nhật voice.js, clips.js, ipa.js."""
import json, os, re, subprocess
from giong import say, save, results
JS = r"""const fs=require('fs');global.window={};global.document={};for(const m of fs.readFileSync('index.html','utf8').matchAll(/script src="([^"]+)"/g))if(m[1]!=='app.js')(0,eval)(fs.readFileSync(m[1],'utf8'));
const T=window.TOEIC,own=new Set(T.topics.flatMap(t=>t.words).concat(window.TOEIC_TSL||[]).map(w=>w.split('|')[0]));
console.log(JSON.stringify({w:T.vnu.topics.flatMap(t=>t[1].trim().split('\n')).map(l=>l.split('|')).filter(f=>!own.has(f[0])).map(f=>[f[0],f[3]]),v:window.TOEIC_VOICE,x:window.TOEIC_EXV,i:window.TOEIC_IPA}))"""
D = json.loads(subprocess.run(['node', '-e', JS], capture_output=True, check=True, encoding='utf8').stdout)
V = ['af_heart', 'am_michael', 'af_bella', 'am_fenrir']
MAP = {'A': 'eɪ', 'I': 'aɪ', 'W': 'aʊ', 'O': 'oʊ', 'Y': 'ɔɪ', 'ʤ': 'dʒ', 'ʧ': 'tʃ', 'ᵊ': 'ə', 'ɾ': 't', 'T': 't', 'ᵻ': 'ɪ'}
ON = set('p b t d k ɡ f v θ ð s z ʃ h m n l ɹ w j tʃ dʒ pɹ bɹ tɹ dɹ kɹ ɡɹ fɹ θɹ ʃɹ pl bl kl ɡl fl sl sp st sk sm sn sw tw kw dw ɡw spɹ stɹ skɹ spl skw kj bj mj fj hj pj vj'.split())
def stress(t): # đưa dấu nhấn ra trước cụm phụ âm đầu âm tiết, như trong ipa.js: pɹəhˈɪbɪtɪd -> pɹəˈhɪbɪtɪd
    out = ''
    for c in t:
        if c not in 'ˈˌ': out += c; continue
        k = max((n for n in (1, 2, 3) if len(out) >= n and out[-n:] in ON), default=0)
        out = out[:len(out) - k] + c + out[len(out) - k:]
    return out
num = lambda p: max(int(m[1]) for f in os.listdir('voice') if (m := re.match(p + r'-(\d+)\.mp3$', f)))
kk, ex, add = num('kk'), num('ex'), {'v': {}, 'x': {}, 'i': {}}
for n, (w, s) in enumerate(D['w']):
    v = V[n % 4]
    if w not in D['v']: kk += 1; save(say(w, v, .9), f'voice/kk-{kk}.mp3'); add['v'][w] = f'kk-{kk}'
    if w not in D['x']: ex += 1; save(say(s, v), f'voice/ex-{ex}.mp3'); add['x'][w] = ex
    if w not in D['i']: add['i'][w] = stress(''.join(MAP.get(c, c) for c in ''.join(r.phonemes for r in results(w, 'af_heart'))).strip())
for f, k in (('voice.js', 'v'), ('clips.js', 'x'), ('ipa.js', 'i')):
    s = open(f, encoding='utf8', newline='').read(); j = s.rindex('}')
    if add[k]: open(f, 'w', encoding='utf8', newline='').write(s[:j] + ',' + json.dumps(add[k], ensure_ascii=False, separators=(',', ':'))[1:-1] + s[j:])
print(len(add['v']), len(add['x']), len(add['i'])); print(add['i'])
