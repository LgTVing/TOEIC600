"""Đọc bằng Kokoro-82M cài sẵn trong thư mục này (env/, model/).
Dùng cho câu nghe Part 1, 2:  câu hỏi - nghỉ 1,5 s - "A" - nghỉ 0,6 s - đáp án - nghỉ 1,5 s - "B" ...
Chữ cái lấy từ chu/<giọng>-<chữ>.wav: đọc sẵn và đã chọn bản rõ nhất, vì đọc chung với câu thì bị dính liền."""
import os, re, warnings
import numpy as np, torch, lameenc, soundfile as sf
warnings.filterwarnings('ignore')
from kokoro import KModel, KPipeline
HERE = os.path.dirname(os.path.abspath(__file__)); SR = 24000
VOICES = ['af_heart', 'af_bella', 'bf_emma', 'am_michael', 'am_fenrir', 'bm_george']
_m = KModel(repo_id='hexgrad/Kokoro-82M', config=HERE + '/model/config.json', model=HERE + '/model/kokoro-v1_0.pth').to('cuda' if torch.cuda.is_available() else 'cpu').eval()
_p = {c: KPipeline(lang_code=c, repo_id='hexgrad/Kokoro-82M', model=_m) for c in 'ab'}
_v = {}
# Tên riêng mà Kokoro tự đoán sai: (giọng Mỹ, giọng Anh)
NAMES = {'Okafor': ('ˈOkəfˌɔɹ', 'ˈQkəfˌɔː'), 'Jae-ho': ('ʤˈAhˌO', 'ʤˈAhˌQ'), 'Ibarra': ('ibˈɑɹə', 'ɪbˈɑːɹə'), 'Halvorsen': ('hˈælvɔɹsən', 'hˈalvɔːsən'),
         'Harborview': ('hˈɑɹbəɹvjˌu', 'hˈɑːbəvjˌuː'), 'Dhaimi': ('dˈImi', 'dˈImi'), 'Haddad': ('hədˈæd', 'hədˈad'), 'Ferreira': ('fəɹˈɛɹə', 'fəɹˈɛːɹə'),
         'Tamar': ('tˈAmɑɹ', 'tˈAmɑː'), 'Mi-young': ('mˌijˈʌŋ', 'mˌiːjˈʌŋ')}
def names(text, voice):
    for w, ph in NAMES.items(): text = re.sub(rf"\b{w}('s)?\b", lambda m: f"[{m[0]}](/{ph[voice[0] == 'b']}{'z' if m[1] else ''}/)", text)
    return text
def results(text, voice, speed=.95):
    if voice not in _v: _v[voice] = torch.load(f'{HERE}/model/voices/{voice}.pt', weights_only=True)
    return [r for r in _p[voice[0]](names(text, voice), voice=_v[voice], speed=speed) if r.audio is not None]
def trim(a, tail=480):
    a = a / np.abs(a).max() * .8
    i = np.where(np.abs(a) > .01)[0]; a = a[max(0, i[0] - 240):i[-1] + tail].copy()
    r = np.linspace(0, 1, 120); a[:120] *= r; a[-120:] *= r[::-1]
    return a
def say(text, voice, speed=.95): return trim(np.concatenate([r.audio.cpu().numpy() for r in results(text, voice, speed)]))
def letter(L, voice): return sf.read(f'{HERE}/chu/{voice}-{L}.wav', dtype='float32')[0]
def gap(s): return np.zeros(int(SR * s), 'f4')
def question(q, opts, vq, va):
    """Trả về âm thanh câu hỏi (q có thể None) và các đáp án, đã có quãng nghỉ."""
    out = [say(q, vq), gap(1.5)] if q else []
    for k, o in enumerate(opts):
        if k: out.append(gap(1.5))
        out += [letter('ABCD'[k], va), gap(.6), say(o, va)]
    return np.concatenate(out)
def save(a, path, kbps=48):
    e = lameenc.Encoder(); e.set_bit_rate(kbps); e.set_in_sample_rate(SR); e.set_channels(1); e.set_quality(2); e.silence()
    open(path, 'wb').write(bytes(e.encode((np.clip(a, -1, 1) * 32767).astype('<i2').tobytes()) + e.flush()))
