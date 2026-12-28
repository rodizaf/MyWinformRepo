"""Builds a song clip from family photos, short moving photos, a song and its lyric times.

Usage: python3 make_clip.py clip.json wide|tall out.mp4 [--from SEC --to SEC] [--still SEC ...]
Needs: ffmpeg, node + playwright, and `pip install opencv-python-headless numpy`.
Everything about one order lives in clip.json (see orders_example/sample_savta.json).
"""
import argparse, json, math, os, subprocess, sys, tempfile
from multiprocessing import get_context
import cv2
import numpy as np

cv2.setNumThreads(1)  # must come first: OpenCV threads hang in the forked render workers

HERE = os.path.dirname(os.path.abspath(__file__))
FPS = 30
CREAM = (232, 243, 250)  # BGR, colour of the photo paper
ap = argparse.ArgumentParser()
ap.add_argument('config'); ap.add_argument('format', choices=['wide', 'tall']); ap.add_argument('out')
ap.add_argument('--from', dest='t0', type=float, default=0); ap.add_argument('--to', dest='t1', type=float)
ap.add_argument('--hook', help='headline above the photo, for a short vertical cut')
ap.add_argument('--still', type=float, nargs='*', help='write only these moments as JPG next to out')
A = ap.parse_args()
C = json.load(open(A.config, encoding='utf8'))
BASE = os.path.dirname(os.path.abspath(A.config))
WIDE = A.format == 'wide'
W, H = (1920, 1080) if WIDE else (1080, 1920)
SRC_W = 1500 if WIDE else 1400   # photos are loaded at this width, enough for the zoom we use
T1 = A.t1 or C['duration']


def ease(x):
    x = min(1.0, max(0.0, x)); return x * x * (3 - 2 * x)


def at(p): return p if os.path.isabs(p) else os.path.join(BASE, p)


def load_photo(p):
    im = cv2.imread(at(p['file'])); h, w = im.shape[:2]
    want = 4 / 3                                   # every print is 4:3; other shapes are cropped around `focus`
    fx, fy = p.get('focus', [.5, .5])
    if w / h > want: nw = int(h * want); x = int((w - nw) * fx); im = im[:, x:x + nw]
    else: nh = int(w / want); y = int((h - nh) * fy); im = im[y:y + nh]
    im = cv2.resize(im, (SRC_W, SRC_W * 3 // 4), interpolation=cv2.INTER_AREA)
    frames = None
    if p.get('video'):
        h2 = SRC_W * 3 // 4
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', at(p['video']), '-an', '-vf',
                              f'fps={FPS},scale={SRC_W}:{h2}:force_original_aspect_ratio=increase:flags=lanczos,crop={SRC_W}:{h2}',
                              '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], capture_output=True, check=True).stdout
        frames = np.frombuffer(raw, np.uint8).reshape(-1, h2, SRC_W, 3)
    return {'im': im, 'frames': frames}


P = {k: load_photo(v) for k, v in C['photos'].items()}


def backdrop(name):
    s = cv2.resize(P[name]['im'], (48, 36), interpolation=cv2.INTER_AREA)
    s = cv2.GaussianBlur(s, (0, 0), 5).astype(np.float32)
    g = s.mean(axis=2, keepdims=True); s = g + (s - g) * .7
    b = cv2.GaussianBlur(cv2.resize(s, (W // 4, H // 4), interpolation=cv2.INTER_CUBIC), (0, 0), 14)
    b = cv2.resize(b, (W, H), interpolation=cv2.INTER_CUBIC)
    return vignette(b * .34 + np.float32([16, 22, 33]) * .9)


def vignette(b):
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    r = np.hypot((x - W / 2) / (W * .72), (y - H * .45) / (H * .72))
    return np.clip(b * (1.12 - .55 * np.clip(r, 0, 1.3) ** 2)[..., None], 0, 255).astype(np.float32)


TABLE = vignette(np.full((H, W, 3), (38, 50, 74), np.float32))
BG = {k: backdrop(k) for k in P}


def content(name, w, h, view, lt):
    """One photo (or its moving version) seen through `view` = centre x, centre y, zoom."""
    p = P[name]; src = p['im']
    if p['frames'] is not None and lt is not None:
        src = p['frames'][min(len(p['frames']) - 1, max(0, int((lt - .6) * FPS)))]
    cx, cy, z = view; sw, sh = src.shape[1], src.shape[0]
    vw = sw / z; vh = vw * h / w
    cx = min(1 - vw / sw / 2, max(vw / sw / 2, cx)); cy = min(1 - vh / sh / 2, max(vh / sh / 2, cy))
    k = w / vw
    M = np.float32([[k, 0, w / 2 - cx * sw * k], [0, k, h / 2 - cy * sh * k]])
    return cv2.warpAffine(src, M, (w, h), flags=cv2.INTER_AREA if k < .6 else cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)


SHADOW = {}


def put_print(canvas, img, cx, cy, angle, scale, alpha):
    """Lays a photo print with a paper border and a soft shadow on the canvas."""
    if alpha <= 0: return
    h, w = img.shape[:2]; b = max(8, round(w * .017))
    paper = np.empty((h + 2 * b, w + 2 * b, 3), np.uint8); paper[:] = CREAM; paper[b:b + h, b:b + w] = img
    ph, pw = paper.shape[:2]; pad = 2
    paper = cv2.copyMakeBorder(paper, pad, pad, pad, pad, cv2.BORDER_REPLICATE)
    mask = np.zeros(paper.shape[:2], np.float32); mask[pad:-pad, pad:-pad] = 1
    a = math.radians(angle); c, s = math.cos(a) * scale, math.sin(a) * scale
    ox, oy = paper.shape[1] / 2, paper.shape[0] / 2
    r = int(math.hypot(pw, ph) * scale / 2) + 70
    x0, y0, x1, y1 = max(0, int(cx) - r), max(0, int(cy) - r), min(W, int(cx) + r), min(H, int(cy) + r)
    if x1 <= x0 or y1 <= y0: return
    M = np.float32([[c, -s, cx - x0 - (c * ox - s * oy)], [s, c, cy - y0 - (s * ox + c * oy)]])
    size = (x1 - x0, y1 - y0)
    m = cv2.warpAffine(mask, M, size, flags=cv2.INTER_LINEAR)
    pr = cv2.warpAffine(paper, M, size, flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    small = cv2.resize(m, (size[0] // 4 + 1, size[1] // 4 + 1), interpolation=cv2.INTER_AREA)
    sh = cv2.resize(cv2.GaussianBlur(small, (0, 0), 5), size, interpolation=cv2.INTER_LINEAR)
    sh = np.roll(sh, 12, axis=0)[..., None] * .55 * alpha
    reg = canvas[y0:y1, x0:x1]; reg *= 1 - sh
    m = (m * alpha)[..., None]; reg *= 1 - m; reg += pr * m


TXT = {}


def put_text(canvas, name, cx, cy, alpha, dy=0):
    if alpha <= 0 or name not in TXT: return
    t = TXT[name]; h, w = t.shape[:2]; x = int(cx - w / 2); y = int(cy - h / 2 + dy)
    x0, y0, x1, y1 = max(0, x), max(0, y), min(W, x + w), min(H, y + h)
    t = t[y0 - y:y1 - y, x0 - x:x1 - x]; a = t[..., 3:].astype(np.float32) / 255 * alpha
    reg = canvas[y0:y1, x0:x1]; reg *= 1 - a; reg += t[..., :3] * a


L = dict(one=(1050, 788, [(960, 446)]), two=(790, 593, [(520, 440), (1400, 460)]), line=944, note=1046) if WIDE else \
    dict(one=(980, 735, [(540, 740)]), two=(720, 540, [(440, 420), (640, 960)]), line=1255, line2=1365, note=1500)
TILT = [-1.1, .9, -.7, 1.2, -.9, .8, -1.3, .6]
SC = C['scenes']


def draw_scene(canvas, i, t, alpha):
    s = SC[i]; start = s['start']; end = SC[i + 1]['start'] if i + 1 < len(SC) else C['outro']['start']
    names = s['photos']; w, h, pos = L['one'] if len(names) == 1 else L['two']
    q = min(1, max(0, (t - start + .6) / (end - start + 1.2)))
    for k, n in enumerate(names):
        v = s.get('view', [[.5, .5, 1.0], [.5, .5, 1.1]]) if len(names) == 1 else s.get('views', [[[.5, .5, 1], [.5, .5, 1.07]]] * 2)[k]
        view = [a + (b - a) * q for a, b in zip(*v)]
        lt = None if s.get('still') else t - start
        a = alpha * ease((t - start + .5 - k * .5) / .9) if len(names) > 1 else alpha
        grow = 1.035 - .035 * ease((t - start + .5 - k * .5) / 1.2)
        put_print(canvas, content(n, w, h, view, lt), *pos[k], TILT[(i + k * 3) % 8] * (1 if len(names) == 1 else 1.8), grow, a)


def pile(canvas, names, t, t0, step, spots, w):
    for k, n in enumerate(names):
        x = (t - t0 - k * step) / .7
        if x <= 0: continue
        e = 1 - (1 - min(1, x)) ** 3; cx, cy, ang = spots[k % len(spots)]
        put_print(canvas, content(n, w, w * 3 // 4, [.5, .5, 1.02], None), cx, cy - 40 * (1 - e), ang * (2 - e), 1.22 - .22 * e, min(1, x * 1.6))


def intro_spots():
    cx, cy = (610, 520) if WIDE else (540, 1010)
    return [(cx + dx, cy + dy, a) for dx, dy, a in [(-46, -34, -7), (52, 22, 5), (-30, 44, -3), (36, -40, 8), (-54, 10, -9), (24, 34, 3), (-12, -22, -5), (30, 6, 6), (0, 0, -2)]]


def outro_spots(n):
    cols, rows = (5, 2) if WIDE else (3, 3) if n > 6 else (2, 3)
    if WIDE and n <= 8: cols = 4
    x0, x1, y0, y1 = (250, W - 250, 215, 610) if WIDE else (205, W - 205, 300, 960)
    ang = [-6, 4, -3, 6, -5, 5, -4, 3, -6, 4]; out = []
    for k in range(n):
        r, c = divmod(k, cols); left = min(cols, n - r * cols)
        x = (x0 + (x1 - x0) * (c / (cols - 1))) if left == cols else (W / 2 + (c - (left - 1) / 2) * (x1 - x0) / (cols - 1))
        out.append((x, y0 + (y1 - y0) * r / (rows - 1) + (18 if c % 2 else -14), ang[k % 10]))
    return out


def frame(t):
    I, O = C.get('intro'), C['outro']; f = .9; starts = [s['start'] for s in SC]
    i = max([k for k, s in enumerate(starts) if s <= t + f / 2], default=-1)
    canvas = (TABLE if i < 0 else BG[SC[i]['photos'][0]]).copy()
    if i >= 0:
        a = ease((t - starts[i] + f / 2) / f)
        if a < 1:
            prev = TABLE.copy() if i == 0 else BG[SC[i - 1]['photos'][0]].copy()
            canvas = canvas * a + prev * (1 - a)
            if i == 0 and I: draw_intro(canvas, t, 1 - a)
            elif i > 0: draw_scene(canvas, i - 1, t, min(1, 2 * (1 - a)))
        if t < O['start'] + f / 2: draw_scene(canvas, i, t, a)
    elif I: draw_intro(canvas, t, 1)
    if t > O['start'] - f / 2:
        a = ease((t - O['start'] + f / 2) / f); canvas = canvas * (1 - a) + TABLE * a
        names = O['photos']; w = (400 if WIDE else 345 if len(names) > 6 else 470)
        pile(canvas, names, t, O['start'] + .2, O.get('step', .55), outro_spots(len(names)), w)
        e = ease((t - O['start'] - .4 - len(names) * O.get('step', .55)) / 1.2)
        put_text(canvas, 'end', W / 2, 915 if WIDE else 1290, e, 16 * (1 - e))
    if not (I and t < I['end'] - .3):
        for k, (s, e, _) in enumerate(C['lines']):
            nxt = C['lines'][k + 1][0] if k + 1 < len(C['lines']) else e + 9
            off = min(e + 1.1, nxt - .6)
            a = ease((t - s + .32) / .35) * (1 - ease((t - off) / .28))
            y = L['line'] if WIDE else (L['line2'] if i >= 0 and len(SC[i]['photos']) > 1 else L['line'])
            put_text(canvas, f'line_{k}', W / 2, y, a, 10 * (1 - ease((t - s + .35) / .5)))
    put_text(canvas, 'note', W / 2, L['note'], 1)
    if A.hook: put_text(canvas, 'hook', W / 2, 235, 1)
    dark = (ease(t / .6) if A.t0 == 0 else 1) * (1 - ease((t - T1 + (1.6 if A.t0 == 0 else .7)) / (1.5 if A.t0 == 0 else .65)))
    return np.clip(canvas * dark, 0, 255).astype(np.uint8)


def draw_intro(canvas, t, alpha):
    I = C['intro']; layer = canvas if alpha >= 1 else canvas.copy()
    pile(layer, I['photos'], t, I.get('first', 2.2), I.get('step', 1.25), intro_spots(), 860 if WIDE else 800)
    tx, ty, sy = (1430, 440, 610) if WIDE else (540, 330, 490)
    put_text(layer, 'title', tx, ty, ease((t - .5) / 1.1), 18 * (1 - ease((t - .5) / 1.2)))
    put_text(layer, 'sub', tx, sy, ease((t - 1.2) / 1.1))
    if alpha < 1: canvas *= 1 - alpha; canvas += layer * alpha


def shard(job):
    n0, n1, path = job
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-maxrate', '5M', '-bufsize', '10M', '-g', '60', '-pix_fmt', 'yuv420p', path], stdin=subprocess.PIPE)
    for n in range(n0, n1): p.stdin.write(frame(n / FPS).tobytes())
    p.stdin.close(); p.wait(); return path


if __name__ == '__main__':
    tmp = tempfile.mkdtemp(prefix='clip_')
    env = dict(os.environ, NODE_PATH=subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip())
    subprocess.run(['node', os.path.join(HERE, 'text.cjs'), os.path.abspath(A.config), tmp, A.format, A.hook or ''], check=True, env=env)
    for fn in os.listdir(tmp):
        if fn.endswith('.png'): TXT[fn[:-4]] = cv2.imread(os.path.join(tmp, fn), cv2.IMREAD_UNCHANGED)
    if A.still is not None:
        for t in A.still: cv2.imwrite(f'{os.path.splitext(A.out)[0]}_{t:06.1f}.jpg', frame(t), [cv2.IMWRITE_JPEG_QUALITY, 88])
        sys.exit()
    n0, n1 = round(A.t0 * FPS), round(T1 * FPS); k = os.cpu_count() or 4; step = 240
    jobs = [(a, min(n1, a + step), os.path.join(tmp, f's{a:06d}.mp4')) for a in range(n0, n1, step)]
    with get_context('fork').Pool(k) as pool:
        for d, p in enumerate(pool.imap(shard, jobs), 1): print(f'{d}/{len(jobs)}', flush=True)
    open(os.path.join(tmp, 'l.txt'), 'w').write(''.join(f"file '{j[2]}'\n" for j in jobs))
    fade = f'afade=t=in:d=0.05,afade=t=out:st={T1 - A.t0 - 1.5}:d=1.5'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', os.path.join(tmp, 'l.txt'), '-ss', str(A.t0), '-t', str(T1 - A.t0), '-i', at(C['audio']),
                    '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', fade, '-c:a', 'aac', '-b:a', '224k', '-map_metadata', '-1', '-metadata', f"title={C['title']}", '-movflags', '+faststart', '-shortest', A.out], check=True)
    print('saved', A.out)
