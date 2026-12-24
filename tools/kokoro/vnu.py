"""Tạo audio cho phần VNU: đề nghe trong vnu2.js và bài nói mẫu trong vnu2.js, vnu-mh.js.
Chạy ở thư mục gốc của app: tools/kokoro/env/Scripts/python tools/kokoro/vnu.py [mã bài ...]   (không ghi mã thì làm bài còn thiếu)
Bậc 3 đọc hai lần, bậc 4 đọc một lần. Đầu bài có quãng nghỉ để đọc câu hỏi."""
import json, os, re, subprocess, sys
import numpy as np
from giong import say, gap, save
JS = r"""const fs=require('fs');global.window={TOEIC:{tactics:[],course:{},vnu:{tests:[],p11:[],p12:[],p13:[],p14:[],write:[]}}};
for(const f of ['vnu2.js','vnu-mh.js'])if(fs.existsSync(f))(0,eval)(fs.readFileSync(f,'utf8'));const V=window.TOEIC.vnu;
console.log(JSON.stringify({talk:[15,16,17,18].flatMap(p=>V['p'+p].filter(x=>x.lines).map(x=>({id:x.id,long:p>16,lv:/^vl4/.test(x.id)?4:3,lines:x.lines}))),speak:V.speak.map(x=>({id:'vs-'+x.id,a:x.a,qs:x.qs}))}))"""
D = json.loads(subprocess.run(['node', '-e', JS], capture_output=True, check=True, encoding='utf8').stdout)
want = set(sys.argv[1:]); todo = lambda i: i in want if want else not os.path.exists(f'voice/{i}.mp3')
W, M = ['af_heart', 'bf_emma', 'af_bella'], ['am_michael', 'bm_george', 'am_fenrir']
def sents(t, v, sp): # đọc từng câu để có quãng nghỉ tự nhiên
    out = []
    for s in re.split(r'(?<!Mr\.)(?<!Ms\.)(?<!Mrs\.)(?<=[.?!])\s+', t): out += [say(s, v, sp), gap(.38)]
    return np.concatenate(out[:-1])
for k, x in enumerate(D['talk']):
    if not todo(x['id']): continue
    v, sp = {'W': W[k % 3], 'M': M[(k + 1) % 3]}, .88 if x['lv'] == 3 else .95
    a = []
    for i, (s, t) in enumerate(x['lines']): a += ([gap(.5)] if i else []) + [sents(t, v[s], sp)]
    a = np.concatenate(a); lead = gap(8 if x['long'] else 2)
    save(np.concatenate([lead, a, gap(3), a, gap(1)] if x['lv'] == 3 else [lead, a, gap(1)]), f"voice/{x['id']}.mp3")
    print(x['id'], round(len(a) / 24000), flush=True)
for k, x in enumerate(D['speak']):
    if not todo(x['id']): continue
    v = [W[0], M[0]][k % 2]; q = 'bf_emma' if v != 'bf_emma' else 'af_heart'
    a = [sents(x['a'], v, .92)] if x.get('a') else [y for Q, A in x['qs'] for y in (say(Q, q, .92), gap(.8), sents(A, v, .92), gap(1.4))]
    save(np.concatenate(a), f"voice/{x['id']}.mp3"); print(x['id'], flush=True)
