"""Thu san loi thoai bang bo giong Kokoro v1.1-zh (Apache 2.0) roi luu vao public/voices/<id>.mp3.

Doc theo phien am ghi trong du lieu chu khong theo chu Han, nen chu nhieu am (长, 还, 得) khong bi doc sai.
Can: python voi onnxruntime, numpy, sherpa-onnx (chi de soat lai); ffmpeg co rubberband; va hai bo mo hinh
kokoro-multi-lang-v1_1, sherpa-onnx-sense-voice-zh-en-ja-ko-yue-2024-07-17 (trang releases cua k2-fsa/sherpa-onnx).

  npx esbuild scripts/voices/lines.mjs --bundle --platform=node --format=esm --outfile=/tmp/lines.mjs
  node /tmp/lines.mjs > /tmp/lines.json
  python scripts/voices/make.py /tmp/lines.json public/voices <thu muc kokoro> <thu muc sense-voice>

Chi thu cau chua co file, xoa file khong con dung, cuoi cung in cac cau may nghe lai ra khac phien am.
"""
import concurrent.futures as cf
import json, os, re, subprocess, sys, unicodedata
import numpy as np

RATE = 24000
# Thu o toc do thuong roi keo cham sau: bat mo hinh doc cham thi no them am thua ("a", "o") vao dau va cuoi cau.
# (toc do cua mo hinh, bo dau cau cuoi, doi mau giong); cau nao nghe lai chua khop thi thu cach ke tiep.
TRIES = [(1.0, False, 0), (1.0, True, 0), (1.1, False, 0), (1.1, True, 0), (1.0, False, 50), (1.1, False, 25), (1.2, True, 0), (1.2, False, 10), (0.95, True, 5), (0.9, False, 0), (1.15, True, 30), (1.0, False, 100)]
# Duoi muc nay thi nghe qua loa dien thoai la nho hon han cac giong khac
PHONE_MIN = -24.5
# Giong gan giong nhat, chi dung khi giong chinh thu cach nao cung khong ro
SPARE = {'narrator': 52, 'woman': 42, 'girl': 40, 'youngman': 94, 'kidboy': 23, 'cub': 26, 'boy': 68}
# Chon giong theo tuoi nghe ra (do bang mo hinh doan tuoi), dung chi nhin cao do: giong so 75 cao nhat trong cac giong nam
# nhung nghe gia nhat. Keo cham duoi 0.9 cung lam giong gia di. Doi giong o day thi tang REV trong src/lib/voiceId.js.
# so giong, cao do (nhan ca cao do lan am sac nen > 1 nghe nhu tre con, < 1 nghe tram gia), toc do, hieu ung them
# Khong dung bo loc vibrato cua ffmpeg: no sinh mot tieng no roi ca cau gan nhu cam
OLD = 'tremolo=f=5.5:d=0.22'
VOICES = {
    'narrator': (28, 1.0, 0.86, ''), 'woman': (14, 1.05, 0.98, ''), 'girl': (43, 1.0, 0.92, ''), 'aunt': (18, 0.96, 0.86, ''),
    'granny': (8, 0.88, 0.8, OLD), 'man': (64, 0.95, 0.88, ''), 'youngman': (60, 1.0, 0.94, ''), 'uncle': (63, 0.96, 0.86, ''),
    'grandpa': (75, 0.9, 0.82, OLD), 'boy': (58, 1.03, 0.94, ''), 'cub': (39, 1.0, 0.9, ''), 'kidboy': (55, 1.0, 0.9, ''), 'kidgirl': (41, 1.16, 0.84, ''),
    'lady': (51, 1.0, 0.9, ''), 'poet': (51, 0.97, 0.76, 'aecho=0.9:0.5:70:0.18'), 'hero': (71, 0.96, 0.92, ''),
    'tot': (23, 1.26, 0.84, ''), 'tiny': (11, 1.42, 0.84, ''), 'robot': (95, 0.94, 0.84, 'aecho=0.8:0.7:9|17:0.55|0.4,tremolo=f=38:d=0.45'),
}

INITIALS = ['zh', 'ch', 'sh', *'bpmfdtnlgkhjqxrzcs']
PHONES = {'b': 'ㄅ', 'p': 'ㄆ', 'm': 'ㄇ', 'f': 'ㄈ', 'd': 'ㄉ', 't': 'ㄊ', 'n': 'ㄋ', 'l': 'ㄌ', 'g': 'ㄍ', 'k': 'ㄎ', 'h': 'ㄏ', 'j': 'ㄐ', 'q': 'ㄑ', 'x': 'ㄒ', 'zh': 'ㄓ', 'ch': 'ㄔ', 'sh': 'ㄕ', 'r': 'ㄖ', 'z': 'ㄗ', 'c': 'ㄘ', 's': 'ㄙ'}
FINALS = {'a': 'ㄚ', 'o': 'ㄛ', 'e': 'ㄜ', 'ie': 'ㄝ', 'ai': 'ㄞ', 'ei': 'ㄟ', 'ao': 'ㄠ', 'ou': 'ㄡ', 'an': 'ㄢ', 'en': 'ㄣ', 'ang': 'ㄤ', 'eng': 'ㄥ', 'er': 'ㄦ', 'i': 'ㄧ', 'u': 'ㄨ', 'v': 'ㄩ', 've': '月', 'ia': '压', 'ian': '言', 'iang': '阳', 'iao': '要', 'in': '阴', 'ing': '应', 'iong': '用', 'iu': '又', 'ong': '中', 'ua': '穵', 'uai': '外', 'uan': '万', 'uang': '王', 'ui': '为', 'un': '文', 'ueng': '瓮', 'uo': '我', 'van': '元', 'vn': '云'}
ZERO = {'yi': 'i', 'ya': 'ia', 'ye': 'ie', 'yao': 'iao', 'you': 'iu', 'yan': 'ian', 'yin': 'in', 'yang': 'iang', 'ying': 'ing', 'yong': 'iong', 'yu': 'v', 'yue': 've', 'yuan': 'van', 'yun': 'vn', 'yo': 'o', 'wu': 'u', 'wa': 'ua', 'wo': 'uo', 'wai': 'uai', 'wei': 'ui', 'wan': 'uan', 'wen': 'un', 'wang': 'uang', 'weng': 'ueng'}
MARKS = {'\u0304': 1, '\u0301': 2, '\u030c': 3, '\u0300': 4}


def split_final(s):
    """'hao' -> phu am, van; None neu khong phai am tiet that"""
    if s in ZERO:
        return '', ZERO[s]
    ini = next((i for i in INITIALS if s.startswith(i)), '')
    fin = s[len(ini):]
    if ini in ('j', 'q', 'x') and fin.startswith('u'):
        fin = 'v' + fin[1:]
    if ini and fin == 'i' and ini in ('z', 'c', 's'):
        return ini, 'ㄭ'
    if ini and fin == 'i' and ini in ('zh', 'ch', 'sh', 'r'):
        return ini, '十'
    if not ini and fin not in ('a', 'o', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'er'):
        return None
    # 'zher' la zhe + er hoa, khong co phu am nao ghep voi van er
    return (ini, fin) if fin in FINALS and not (ini and fin == 'er') else None


def syllables(word, count):
    """Tach mot tu phien am thanh [am, thanh, er hoa]. count: so chu Han con lai, chi de chan loi."""
    letters, tones = [], []
    for ch in unicodedata.normalize('NFD', word.lower()):
        if ch in MARKS:
            tones[-1] = MARKS[ch]
        elif ch == '\u0308':
            letters[-1] = 'v'
        elif ch in "'’":
            letters.append("'"); tones.append(0)
        else:
            letters.append(ch); tones.append(0)
    s = ''.join(letters)

    def walk(at):
        if at == len(s):
            return []
        if s[at] == "'":
            return walk(at + 1)
        for end in range(min(len(s), at + 6), at, -1):
            part = s[at:end]
            marks = [t for t in tones[at:end] if t]
            if len(marks) > 1:
                continue
            for body, r in ((part, False), (part[:-1], True)):
                if r and (not part.endswith('r') or len(part) < 3 and part != 'er'):
                    continue
                got = split_final(body) if body else None
                if got is None or (r and end < len(s) and s[end] in 'aeiouv'):
                    continue
                # 'fangan' la fang+an: am sau bat dau bang nguyen am ma khong co dau ngan thi tach som hon
                if end < len(s) and s[end] in 'aeiouv':
                    continue
                rest = walk(end)
                if rest is not None:
                    return [[got, marks[0] if marks else 5, r], *rest]
        return None

    out = walk(0)
    if out is None:
        raise ValueError(f'khong tach duoc: {word}')
    return out


def phonemes(pinyin):
    tokens = re.findall(r"[^\W\d_]+(?:[\u0300-\u036f'’][^\W\d_]*)*|[^\w\s]+", unicodedata.normalize('NFC', pinyin))
    items = []
    for t in tokens:
        if re.match(r'\w', t):
            items.append(syllables(t, 0))
        else:
            p = '…' if '…' in t else '?' if '?' in t else '!' if '!' in t else '.' if '.' in t else ',' if re.search('[,:;、]', t) else ''
            if p:
                items.append(p)
    # Bien dieu thanh 3: hai thanh 3 lien nhau trong cung mot hoi thi chu truoc doc thanh 2
    run = []
    for it in [*items, '.']:
        if isinstance(it, str):
            for k in range(len(run) - 2, -1, -1):
                if run[k][3] == 3 and run[k + 1][3] == 3 and run[k][1] != 0:
                    run[k][1] = 2
            for r in run:
                r.pop()
            run = []
        else:
            for syl in it:
                syl.append(syl[1])
                run.append(syl)
    out = ''
    for k, it in enumerate(items):
        if isinstance(it, str):
            out += it
            continue
        if out and out[-1] not in '.,!?…':
            out += '/'
        for (ini, fin), tone, r in it:
            out += PHONES.get(ini, '') + FINALS.get(fin, fin) + ('R' if r else '') + str(tone)
    return out if out[-1] in '.!?…' else out + '.'


def load(folder):
    import onnxruntime as ort
    opt = ort.SessionOptions()
    opt.intra_op_num_threads = 1
    ids = {}
    for line in open(f'{folder}/tokens.txt', encoding='utf8'):
        sym, n = line.rstrip('\n').rsplit(' ', 1)
        ids[sym or ' '] = int(n)
    return ort.InferenceSession(f'{folder}/model.onnx', opt), ids, np.fromfile(f'{folder}/voices.bin', np.float32).reshape(103, 510, 1, 256)


def phone_level(x):
    """Do to (dB) khi nghe qua loa dien thoai: loa nho hau nhu khong phat duoc am duoi 450Hz."""
    f = np.fft.rfftfreq(len(x), 1 / RATE)
    y = np.fft.irfft(np.fft.rfft(x) / np.sqrt(1 + (450 / np.maximum(f, 1)) ** 8) * np.where(f > 1500, 1.58, 1), len(x))
    e = np.array([np.mean(y[i:i + 2400] ** 2) for i in range(0, max(1, len(y) - 2400), 1200)])
    return 10 * np.log10(e[e > e.max() * 0.03].mean() + 1e-12)


def level(x):
    """Cho cac giong to bang nhau. Giong tram do tong am luong thi du to nhung qua loa dien thoai lai mat tieng,
    nen nang dan dai am tren cho toi khi loa nho cung nghe ro."""
    f = np.fft.rfftfreq(len(x), 1 / RATE)
    shape = np.clip(np.log2(np.maximum(f, 1) / 300) / np.log2(900 / 300), 0, 1)
    low = 1 / np.sqrt(1 + (110 / np.maximum(f, 1)) ** 4)
    for boost in range(0, 19, 2):
        y = np.fft.irfft(np.fft.rfft(x) * low * 10 ** (boost * shape / 20), len(x)) if boost else x
        rms = np.sqrt((y[np.abs(y) > np.abs(y).max() * 0.04] ** 2).mean())
        y = np.tanh(y * 0.15 / rms * 1.05) / 1.05
        if phone_level(y) > PHONE_MIN:
            break
    return y.astype(np.float32)


def speak(model, text, voice, how, spare=False):
    net, ids, styles = model
    sid, shift, speed, fx = VOICES[voice]
    pace, bare, off = how
    sid = SPARE.get(voice, sid) if spare else sid
    toks = [ids[c] for c in (text.rstrip('.!?…') if bare else text)]
    feeds = dict(zip([i.name for i in net.get_inputs()], (np.array([[0, *toks, 0]], np.int64), styles[sid, len(toks) + off], np.array([pace], np.float32))))
    x = np.asarray(net.run(None, feeds)[0], np.float32).ravel()
    chain = ','.join(f for f in (f'rubberband=tempo={speed / pace:.4f}:pitch={shift}', fx) if f)
    if chain:
        x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(RATE), '-ac', '1', '-i', '-', '-af', chain, '-f', 'f32le', '-ar', str(RATE), '-ac', '1', '-'], input=x.tobytes(), capture_output=True, check=True).stdout, np.float32)
    loud = np.flatnonzero(np.abs(x) > 0.012)
    x = x[max(0, loud[0] - 2400):loud[-1] + 2900]
    return level(x)


def plain(p):
    s = re.sub(r'[^a-z]', '', ''.join(c for c in unicodedata.normalize('NFD', p.lower().replace('ü', 'v')) if not unicodedata.combining(c)))
    return s


def job(args):
    part, out, kokoro, sense = args
    import sherpa_onnx as so
    from pypinyin import lazy_pinyin
    model = load(kokoro)
    ear = so.OfflineRecognizer.from_sense_voice(model=f'{sense}/model.int8.onnx', tokens=f'{sense}/tokens.txt', num_threads=1, language='zh', use_itn=False)
    bad = []
    han = lambda t: ''.join(re.findall(r'[\u4e00-\u9fff]', t))
    # Bo 儿 vi may nghe hay ghi thieu chu nay
    # 地, 得 doc nhe thanh "de" nhung bang tra ghi "di", con 弹 hay bi tra thanh "dan": dua ve chu cung am de khoi loai nham
    sound = lambda t: plain(' '.join(lazy_pinyin(han(t).translate(str.maketrans('地得弹', '的的谈', '儿')))))
    quiet = np.zeros(16800, np.float32)
    for line in part:
        first = None
        for spare, how in [(k, t) for k in (False, True) for t in TRIES]:
            x = speak(model, phonemes(line['pinyin']), line['voice'], how, spare)
            s = ear.create_stream()
            s.accept_waveform(RATE, np.concatenate([quiet, x, quiet]))
            ear.decode_stream(s)
            heard = han(s.result.text)
            first = first or heard or '(khong ra chu)'
            if np.sqrt((x ** 2).mean()) > 0.04 and sound(heard) == sound(line['text']):
                break
        else:
            heard = first
            # Khong luu cau chua ro, app se doc cau do bang giong may
            bad.append((line['voice'], line['text'], heard, line['id']))
            continue
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(RATE), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '40k', f"{out}/{line['id']}.mp3"], input=x.astype(np.float32).tobytes(), check=True)
    return bad


if __name__ == '__main__':
    lines, out, kokoro, sense = json.load(open(sys.argv[1], encoding='utf8')), *sys.argv[2:5]
    os.makedirs(out, exist_ok=True)
    keep = {l['id'] + '.mp3' for l in lines}
    for f in os.listdir(out):
        if f.endswith('.mp3') and f not in keep:
            os.remove(f'{out}/{f}')
    todo = [l for l in lines if not os.path.exists(f"{out}/{l['id']}.mp3")]
    for l in todo:
        phonemes(l['pinyin'])  # bao loi phien am truoc khi thu
    limit = int(os.environ.get('LIMIT', len(todo)))
    todo = todo[:limit]
    print('thu', len(todo), '/', len(lines))
    with cf.ProcessPoolExecutor(4) as pool:
        bad = sum(pool.map(job, [(todo[i::16], out, kokoro, sense) for i in range(16)]), [])
    for b in sorted(bad):
        print(*b, sep=' | ')
    print('lech', len(bad))
