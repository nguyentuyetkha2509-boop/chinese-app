"""Nhac nen phim Truyen Kieu: giai dieu tu dat tren thang ngu cung, tieng day gay tong hop (Karplus-Strong).
  python scripts/voices/music.py public/music
Am luong de san rat nho vi iPhone khong cho trang web chinh am luong cua the audio."""
import subprocess, sys
import numpy as np

R = 24000
NOTE = lambda m: 440 * 2 ** ((m - 69) / 12)


def pluck(freq, sec, bright, rng):
    size = int(R / freq)
    buf = rng.uniform(-1, 1, size)
    for _ in range(bright):
        buf = (buf + np.roll(buf, 1)) / 2
    out = np.zeros(int(sec * R))
    for i in range(0, len(out), size):
        part = out[i:i + size]
        part[:] = buf[:len(part)]
        buf = 0.996 * (buf + np.roll(buf, 1)) / 2
    return out * np.minimum(1, np.arange(len(out))[::-1] / (0.2 * R))


def make(tune, bass, beat, bright, seed, path):
    rng = np.random.default_rng(seed)
    total = sum(d for _, d in tune) * beat
    x = np.zeros(int((total + 4) * R))

    def put(at, m, sec, vol):
        p = pluck(NOTE(m), sec, bright, rng) * vol
        i = int(at * R)
        x[i:i + len(p)] += p[:len(x) - i]
    at = 0
    for m, d in tune:
        if m:
            put(at, m, 3.2, 0.5)
            if d >= 2:
                put(at + 0.09, m + 12, 2, 0.12)
        at += d * beat
    bar = 4 * beat
    for k in range(int(total / bar)):
        root = bass[k % len(bass)]
        t = np.arange(int((bar + 1) * R)) / R
        env = np.minimum(1, t / 1.2) * np.minimum(1, (bar + 1 - t) / 1.2)
        pad = sum(np.sin(2 * np.pi * NOTE(root + s) * t + np.sin(2 * np.pi * 0.3 * t + s)) for s in (0, 7, 12)) * env * 0.035
        i = int(k * bar * R)
        x[i:i + len(pad)] += pad[:len(x) - i]
        put(k * bar, root, 3.5, 0.25)
        put(k * bar + 2 * beat, root + 7, 3, 0.16)
    # Vang nhe nhu trong phong, roi cuon duoi ve dau de lap khong thay moi noi
    for delay, g in ((0.11, 0.3), (0.19, 0.22), (0.31, 0.15)):
        n = int(delay * R)
        x[n:] += x[:-n] * g
    n = int(total * R)
    loop = x[:n].copy()
    tail = x[n:]
    loop[:len(tail)] += tail
    loop *= 0.035 / np.sqrt((loop ** 2).mean())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '48k', path], input=loop.astype(np.float32).tobytes(), check=True)


SAD = [(69, 2), (72, 1), (74, 1), (76, 3), (74, 1), (72, 2), (69, 1), (67, 1), (69, 4), (64, 2), (67, 1), (69, 1), (72, 3), (69, 1), (67, 2), (64, 1), (62, 1), (64, 4),
       (76, 2), (79, 1), (76, 1), (74, 3), (72, 1), (69, 2), (72, 1), (74, 1), (72, 4), (69, 2), (67, 1), (64, 1), (67, 2), (62, 2), (64, 1), (67, 1), (69, 2), (69, 4)]
WARM = [(67, 1), (69, 1), (72, 2), (74, 1), (76, 1), (74, 2), (72, 1), (74, 1), (69, 2), (67, 4), (64, 1), (67, 1), (69, 2), (72, 1), (69, 1), (67, 2), (64, 1), (62, 1), (64, 2), (62, 4),
        (76, 1), (79, 1), (81, 2), (79, 1), (76, 1), (74, 2), (76, 1), (74, 1), (72, 2), (69, 4), (67, 1), (69, 1), (72, 2), (74, 1), (72, 1), (69, 1), (67, 1), (69, 1), (74, 1), (72, 2), (72, 4)]
make(SAD, [45, 45, 41, 45, 45, 48, 43, 40, 48, 43, 45, 45, 45, 43, 45], 0.82, 3, 3, f'{sys.argv[1]}/kieu-sad.mp3')
make(WARM, [48, 48, 43, 48, 45, 43, 43, 45, 48, 45, 45, 48, 43, 48], 0.62, 2, 5, f'{sys.argv[1]}/kieu-warm.mp3')
