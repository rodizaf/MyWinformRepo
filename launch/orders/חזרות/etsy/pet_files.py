"""Prepares the files of one Etsy pet order (portrait or memorial). Free, runs locally, uses no credits.

  python3 pet_files.py preview ART OUT.jpg [text]        1500 px wide, marked PREVIEW, under 1 MB
  python3 pet_files.py final   UPSCALED OUT.jpg --original ART [text]
                                                         4800x6000 JPG, 300 DPI, under 20 MB. Mixes the approved
                                                         portrait back in, so details the upscaler invented fade
  python3 pet_files.py compare PHOTO ART OUT.jpg         buyer's photo next to the portrait, for the check
  python3 pet_files.py compare PHOTO PHOTO [PHOTO] ART OUT.jpg
                                                         several pets: all the photos in a column next to the portrait
  python3 pet_files.py frame   ART OUT.jpg               3:4 first frame for the video model
  python3 pet_files.py video   RAW.mp4 ART OUT.mov [text]
                                                         back to 4:5, colours of the portrait, no sound, still text.
                                                         Also writes OUT.zip with the same video as MP4
                                                         --cut 3.33-3.75 takes out a bad moment
  python3 pet_files.py jpg     PHOTO.heic OUT.jpg        iPhone photo (HEIC) to JPG, before anything else
  python3 pet_files.py check   FILE [FILE ...]           size, type and file name against the Etsy limits

[text] = --name "Biscuit" --years "2011 - 2026" --line "Best hiking buddy"
       Several pets go in one --name, in quotes: --name "Milo, Luna & Bean". Long names get smaller letters
       The letters are light on a dark painting and dark on paper. To choose yourself: --ink dark or --ink light
       Paws where the name goes? --fade melts the bottom into the background. Use it in preview AND in final
ART is the portrait WITHOUT any text: the image model never writes the name, this script does.
Needs: pip install pillow numpy pillow-heif opencv-python-headless, and ffmpeg for the video.
"""
import argparse, os, re, subprocess, sys, tempfile, zipfile
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageCms

try:
    import pillow_heif; pillow_heif.register_heif_opener()
except ImportError:
    pass                                          # only iPhone HEIC photos need it

HERE = os.path.dirname(os.path.abspath(__file__))
FONT = os.path.join(HERE, 'font', 'cormorant-garamond-latin-500-%s.woff2')
INK = {'dark': (58, 52, 48), 'light': (240, 228, 204)}
SRGB = ImageCms.ImageCmsProfile(ImageCms.createProfile('sRGB')).tobytes()
# Etsy help, "How to Manage Your Digital Listings". .mp4 is not on the list.
ETSY_TYPES = 'bmp doc gif jpeg jpg mobi mov mp3 mpeg pdf png psp rtf stl txt zip epub ibook'.split()
MB = 1024 * 1024


def load(path, ratio=None):
    im = ImageOps.exif_transpose(Image.open(path)).convert('RGB')
    if ratio:                                     # trims at most a few pixels when the art is really 4:5
        w, h = im.size
        if abs(w / h / ratio - 1) > .01:
            sys.exit(f'{path}: {w}x{h} is not 4:5. Make the portrait again in 4:5.')
        im = ImageOps.fit(im, (w, round(w / ratio)) if w / ratio <= h else (round(h * ratio), h))
    return im


def draw_text(size, a):
    """Transparent layer with name, years and line, so photo and video get the same letters."""
    w, h = size
    layer = Image.new('RGBA', size, (0, 0, 0, 0)); d = ImageDraw.Draw(layer)
    rows = [(a.name, "italic", .057), (a.years, 'normal', .025), (a.line, 'italic', .025)]
    rows = [r for r in rows if r[0]]
    y = h * {0: 0, 1: .950, 2: .900, 3: .882}[len(rows)]
    for n, (text, style, k) in enumerate(rows):
        if text == a.years: text = re.sub(r'\s+[-\u2013\u2014]\s+|(?<=\d{4})[-\u2013\u2014](?=\d{4})', ' \u2013 ', text)
        up = 0
        px = round(h * k)
        while True:
            f = ImageFont.truetype(FONT % style, px)
            if d.textlength(text, font=f, features=['lnum']) < w * .8: break
            px -= max(1, px // 30)
        blank = bytes(f.getmask('\uffff'))
        bad = [c for c in text if c != ' ' and bytes(f.getmask(c)) == blank]
        if bad: sys.exit(f'The font has no letter for {bad}. A heart or an emoji: leave it out and tell the buyer. '
                         'A letter from another language: choose another font before sending.')
        if n == 0 and len(rows) > 1:              # a name like Pepper: its p must not touch the line below
            low = d.textbbox((w / 2, y), text, font=f, anchor='mm')[3]
            up = max(0, low - (y + h * .0275))
        d.text((w / 2, y - up), text, font=f, fill=INK[a.ink] + (255,), anchor='mm', features=['lnum'])
        y += h * (.043 if style == 'italic' and k > .05 else .034)
    return layer


def pick_ink(im, a):
    """No --ink given: light letters on a dark painting (oil, royal), dark letters on paper."""
    if a.ink == 'auto':
        w, h = im.size
        band = im.convert('L').crop((w // 4, round(h * .87), w * 3 // 4, round(h * .98)))
        a.ink = 'light' if np.asarray(band).mean() < 125 else 'dark'


def fade(im, a):
    """--fade: the bottom melts into the background, so a name is easy to read when paws reach the strip."""
    x = np.asarray(im, np.float32); h = len(x)
    band = x[round(h * .88):, ::4].reshape(-1, 3); lum = band.mean(1)
    calm = band[lum <= np.percentile(lum, 30)] if a.ink == 'light' else band[lum >= np.percentile(lum, 70)]
    k = np.clip((np.arange(h) / h - .84) / .08, 0, 1); k = (k * k * (3 - 2 * k) * .92)[:, None, None]
    return Image.fromarray((x * (1 - k) + calm.mean(0) * k + .5).clip(0, 255).astype(np.uint8))


def with_text(im, a):
    pick_ink(im, a)
    if a.fade: im = fade(im, a)
    text = draw_text(im.size, a); box = text.getbbox()
    if box:                                       # only a warning, the picture stays as it is
        lum = np.asarray(im.convert('L').crop(box)); near = lum > 135 if a.ink == 'light' else lum < 120
        if near.mean() > .03: print('WARNING: the letters cross paws or a dark patch. Look at the name. '
                                    'Hard to read? Try --fade (free), or make the portrait again with an empty strip.')
    im = im.convert('RGBA'); im.alpha_composite(text); return im.convert('RGB')


def save(im, out, limit, dpi, q=95):
    while True:
        im.save(out, quality=q, subsampling=0 if q > 90 else 2, optimize=True, dpi=(dpi, dpi), icc_profile=SRGB)
        if os.path.getsize(out) < limit or q < 60: break
        q -= 4
    print(f'{out}: {im.width}x{im.height}, {os.path.getsize(out) / MB:.2f} MB, quality {q}')


def preview(a):
    im = with_text(load(a.files[0], .8).resize((1500, 1875), Image.LANCZOS), a).convert('RGBA')
    mark = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(mark)
    f = ImageFont.truetype(FONT % 'normal', 74)
    box = d.textbbox((60, 46), 'PREVIEW', font=f)
    d.rounded_rectangle((box[0] - 24, box[1] - 18, box[2] + 24, box[3] + 18), 12, fill=(255, 255, 255, 190))
    d.text((60, 46), 'PREVIEW', font=f, fill=(70, 62, 56, 255))
    im.alpha_composite(mark); save(im.convert('RGB'), a.files[1], MB, 150, 90)


def final(a):
    src = load(a.files[0]); size = (4800, 6000)
    if src.width < 3000: print(f'WARNING: source is only {src.width} px wide. Upscale to 4k first.')
    if a.original:                                # half of the approved picture back: keeps the brush and paper look
        art = load(a.original, .8)                # stops here when the portrait is not 4:5
        big, full = art.size, load(a.original).size
        if abs(src.width / src.height / (full[0] / full[1]) - 1) > .01: sys.exit('These two files are not the same picture.')
        # The upscaler stretches a little (3291x4096 from 1817x2272). Back to the same shape first, then the same crop,
        # otherwise the two copies sit up to 8 px apart near the sides and every line there is double.
        src = ImageOps.fit(src.resize((full[0] * 3, full[1] * 3), Image.LANCZOS), (big[0] * 3, big[1] * 3))
        im = Image.blend(src.resize(size, Image.LANCZOS), art.resize(size, Image.LANCZOS), .5)
    else:
        im = load(a.files[0], .8).resize(size, Image.LANCZOS)
    save(with_text(im, a), a.files[1], 19 * MB, 300, 92)


def compare(a):
    if len(a.files) > 3:                          # 2 or 3 pets in one portrait
        *photos, art = [load(p) for p in a.files[:-1]]
        art = art.resize((round(art.width * 2400 / art.height), 2400), Image.LANCZOS); n = len(photos)
        h = (2400 - 20 * (n - 1)) // n
        photos = [ImageOps.contain(i, (1100, h), Image.LANCZOS) for i in photos]
        col = max(i.width for i in photos); out = Image.new('RGB', (col + 20 + art.width, 2400), 'white')
        for k, i in enumerate(photos): out.paste(i, ((col - i.width) // 2, k * (h + 20) + (h - i.height) // 2))
        out.paste(art, (col + 20, 0)); save(out, a.files[-1], 2 * MB, 72, 90); return
    ims = [load(p) for p in a.files[:2]]
    ims = [i.resize((round(i.width * 1500 / i.height), 1500), Image.LANCZOS) for i in ims]
    out = Image.new('RGB', (sum(i.width for i in ims) + 20, 1500), 'white')
    out.paste(ims[0], (0, 0)); out.paste(ims[1], (ims[0].width + 20, 0)); save(out, a.files[2], 2 * MB, 72, 88)


def frame(a):
    im = load(a.files[0], .8).resize((1500, 1875), Image.LANCZOS)
    out = Image.new('RGB', (1500, 2000)); pad = 62
    flip = ImageOps.flip(im)                      # mirrored edges, cropped away again by `video`
    out.paste(flip.crop((0, 1875 - pad, 1500, 1875)), (0, 0)); out.paste(im, (0, pad))
    out.paste(flip.crop((0, 0, 1500, 2000 - 1875 - pad)), (0, pad + 1875)); save(out, a.files[1], 4 * MB, 72, 94)


def morph(p, q, n):
    """n frames that move from picture p to picture q, without double edges."""
    import cv2
    g = [cv2.cvtColor(np.ascontiguousarray(x), cv2.COLOR_RGB2GRAY) for x in (p, q)]
    flow = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
    f, b = flow.calc(g[0], g[1], None), flow.calc(g[1], g[0], None)
    y, x = np.mgrid[:p.shape[0], :p.shape[1]].astype(np.float32)
    move = lambda im, v, s: cv2.remap(np.ascontiguousarray(im), x - v[..., 0] * s, y - v[..., 1] * s, cv2.INTER_LINEAR,
                                      borderMode=cv2.BORDER_REFLECT).astype(np.float32)
    ks = [k / (n + 1) for k in range(1, n + 1)]
    return [((1 - k) * move(p, f, k) + k * move(q, b, 1 - k)).astype(np.uint8) for k in ks]


def video(a):
    raw, art, out = a.files[:3]
    probe = subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
                                     'stream=width,height,r_frame_rate', '-of', 'csv=p=0', raw], text=True)
    w, h, fps = probe.strip().split(',')[:3]; w, h = int(w), int(h)
    cw = w // 2 * 2; ch = min(h, round(cw / .8)) // 2 * 2; top = (h - ch) // 2
    art = load(art, .8); pick_ink(art, a)
    still = np.asarray(art.resize((cw, ch), Image.LANCZOS), np.float32)
    mean, std = still.mean((0, 1)), still.std((0, 1))
    text = np.asarray(draw_text((cw, ch), a), np.float32); alpha = text[..., 3:] / 255
    rd = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', raw, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
                          stdout=subprocess.PIPE)
    frames = []
    while len(b := rd.stdout.read(w * h * 3)) == w * h * 3:
        frames.append(np.frombuffer(b, np.uint8).reshape(h, w, 3)[top:top + ch, :cw])
    if a.cut:                                     # take out a bad moment, 5 in-between frames hide the join
        rate = eval(fps, {}); n = 5
        i, j = (round(float(v) * rate) for v in a.cut.split('-'))
        full = len(frames); frames = frames[:i] + morph(frames[i - 1], frames[j], n) + frames[j:]
        fps = f'{rate * len(frames) / full:.3f}'      # a little slower, so the length stays the same
    # Video models slowly darken white paper. Every frame gets the colours of the approved portrait.
    m = np.array([f.mean((0, 1)) for f in frames]); s = np.array([f.std((0, 1)) for f in frames])
    with tempfile.TemporaryDirectory() as t:
        mp4 = os.path.join(t, 'v.mp4')
        wr = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{cw}x{ch}',
            '-r', fps, '-i', '-', '-an', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
            '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:v', 'libx264', '-crf', '16',
            '-preset', 'slow', '-movflags', '+faststart', mp4], stdin=subprocess.PIPE)
        for f, fm, fs in zip(frames, m, s):
            x = (f - fm) * (std / fs) + mean
            wr.stdin.write(np.clip(x * (1 - alpha) + text[..., :3] * alpha + .5, 0, 255).astype(np.uint8).tobytes())
        wr.stdin.close(); wr.wait(); rd.wait()
        subprocess.check_call(['ffmpeg', '-v', 'error', '-y', '-i', mp4, '-c', 'copy', '-movflags', '+faststart', out])
        base = os.path.splitext(out)[0]
        with zipfile.ZipFile(base + '.zip', 'w', zipfile.ZIP_STORED) as z:
            z.write(mp4, os.path.basename(base) + '.mp4')
    for p in (out, base + '.zip'):
        print(f'{p}: {cw}x{ch}, {len(frames)} frames, {os.path.getsize(p) / MB:.2f} MB, no sound')


def jpg(a):
    load(a.files[0]).save(a.files[1], quality=95); print(a.files[1])


def check(a):
    fail = len(a.files) > 5
    if fail: print('PROBLEM: Etsy takes up to 5 files per order')
    for p in a.files:
        n = os.path.basename(p); ext = n.rsplit('.', 1)[-1].lower(); bad = []
        if not re.fullmatch(r'[A-Za-z0-9._-]{3,70}', n): bad.append('name: 3-70 English letters, digits, . _ - only')
        if ext not in ETSY_TYPES: bad.append(f'.{ext} is not on the Etsy list')
        if os.path.getsize(p) > 20 * MB: bad.append('over 20 MB')
        if ext in ('jpg', 'jpeg'):
            im = Image.open(p)
            if im.size != (4800, 6000) or im.mode != 'RGB': bad.append(f'{im.size} {im.mode}, expected 4800x6000 RGB')
        print(('PROBLEM ' if bad else 'OK      ') + f'{n} {os.path.getsize(p) / MB:.2f} MB ' + '; '.join(bad)); fail = fail or bool(bad)
    sys.exit(1 if fail else 0)


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('do', choices=['preview', 'final', 'compare', 'frame', 'video', 'jpg', 'check'])
    ap.add_argument('files', nargs='+')
    for x in ('name', 'years', 'line'): ap.add_argument('--' + x, default='')
    ap.add_argument('--original', help='the approved portrait before the upscale')
    ap.add_argument('--cut', default='', help='video only: seconds to take out, for example 3.33-3.75')
    ap.add_argument('--fade', action='store_true', help='preview and final: calm background under the name')
    ap.add_argument('--ink', choices=['auto', *INK], default='auto')
    a = ap.parse_args(); globals()[a.do](a)
