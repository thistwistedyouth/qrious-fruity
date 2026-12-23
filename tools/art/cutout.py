"""Cut a picture out of its plain grey background. Pillow only.

usage: python -I cutout.py <src> <dst.png> <preview.png> [pocket=5] [haze=k,d1,d2]

pocket=N  enclosed pockets of background at least N px wide are cleared too
          (the gap between a bird's legs, gaps between leaves). 0 = off.
haze=k,d1,d2  pale neutral film over the background (a generator's "glow")
          becomes see-through: alpha = k*D up to distance d1, rising to solid
          at d2. haze=0,24,44 simply clears neutral pixels within 24.

How: the background's colour is measured from the border and smoothed (so a
slight vignette is followed), the background is flood-filled from the edges
(so grey INSIDE the subject is kept), and pixels within a few px of the
background get a soft alpha by projecting their colour between the local
background and the local subject colour. Edge colours are un-mixed from the
grey so no grey fringe is left. Stray specks far smaller than the subject are dropped.
"""
import sys
import statistics
from PIL import Image, ImageChops, ImageFilter, ImageDraw, ImageMath

T0 = 10      # at or under this distance from the background colour = background
BAND = 9     # (odd) soft-edge band: (BAND-1)/2 px in from the background


def dist(a, b):
    r, g, bl = ImageChops.difference(a, b).split()
    return ImageChops.lighter(ImageChops.lighter(r, g), bl)


def thr(img, fn):
    return img.point([255 if fn(v) else 0 for v in range(256)])


def first_set(mask):
    """A pixel that is 255 in mask, or None."""
    bb = mask.getbbox()
    if not bb:
        return None
    row = mask.crop((bb[0], bb[1], bb[2], bb[1] + 1))
    rb = thr(row, lambda v: v == 255).getbbox()
    return (bb[0] + rb[0], bb[1])


def grow_from(seeds, allowed):
    """Every connected part of `allowed` that holds a seed pixel."""
    work = allowed.copy()
    seeds = ImageChops.multiply(seeds, allowed)
    while True:
        p = first_set(seeds)
        if p is None:
            break
        ImageDraw.floodfill(work, p, 128, thresh=0)
        seeds = ImageChops.multiply(seeds, thr(work, lambda v: v == 255))
    return thr(work, lambda v: v == 128)


def big_parts(mask, share=0.002, least=48):
    """mask without the connected parts far smaller than its largest."""
    work = mask.copy()
    parts = []
    left = work.histogram()[255]
    while left:
        p = first_set(work)
        ImageDraw.floodfill(work, p, 0, thresh=0)
        now = work.histogram()[255]
        parts.append((left - now, p))
        left = now
    if not parts:
        return mask
    top = max(a for a, _ in parts)
    keep = mask.copy()
    for a, p in parts:
        if a >= max(least, top * share):
            ImageDraw.floodfill(keep, p, 128, thresh=0)
    return thr(keep, lambda v: v == 128)


def cut(src, dst, preview, pocket=5, haze=None, edge=None):
    im = Image.open(src).convert('RGB')
    w, h = im.size
    px = im.load()
    border = [px[x, y] for x in range(0, w, 5) for y in (0, 1, h - 2, h - 1)]
    border += [px[x, y] for y in range(0, h, 5) for x in (0, 1, w - 2, w - 1)]
    bg0 = tuple(int(statistics.median(c[i] for c in border)) for i in range(3))

    # the background, estimated per pixel at 1/8 size (follows a vignette)
    sw, sh = max(1, w // 8), max(1, h // 8)
    small = im.resize((sw, sh), Image.BOX)
    ssolid = Image.new('RGB', (sw, sh), bg0)
    rough = thr(dist(small, ssolid), lambda v: v > 14).filter(ImageFilter.MaxFilter(7))
    known = ImageChops.invert(rough)
    sb = small.copy()
    sb.putalpha(known)
    est = sb.convert('RGBa').filter(ImageFilter.GaussianBlur(6)).convert('RGBA')
    wgt = est.getchannel('A')
    # where little background is near (deep inside the subject, or a small gap in it)
    # the smoothed estimate is too coarse to trust: use the border's colour there
    est = Image.composite(est.convert('RGB'), ssolid, thr(wgt, lambda v: v >= 96))
    est = est.filter(ImageFilter.GaussianBlur(2))
    bg = est.resize((w, h), Image.BILINEAR)

    D = dist(im, bg)
    notbg = thr(D, lambda v: v > T0)
    pad = Image.new('L', (w + 2, h + 2), 0)
    pad.paste(notbg, (1, 1))
    ImageDraw.floodfill(pad, (0, 0), 128, thresh=0)
    bgmask = thr(pad.crop((1, 1, w + 1, h + 1)), lambda v: v == 128)
    if pocket:
        low = ImageChops.multiply(thr(D, lambda v: v <= T0), ImageChops.invert(bgmask))
        k = pocket | 1
        seeds = low.filter(ImageFilter.MinFilter(k)).filter(ImageFilter.MaxFilter(k))
        allowed = ImageChops.multiply(thr(D, lambda v: v <= T0 + 4), ImageChops.invert(bgmask))
        bgmask = ImageChops.lighter(bgmask, grow_from(seeds, allowed))

    subject = ImageChops.invert(bgmask)
    band = ImageChops.multiply(bgmask.filter(ImageFilter.MaxFilter(BAND)), subject)
    sure = subject.filter(ImageFilter.MinFilter(BAND + 2))

    # the local subject colour, spread outward from pixels surely inside it
    fg = im.copy()
    fg.putalpha(sure)
    fa = fg.convert('RGBa')
    f1 = fa.filter(ImageFilter.GaussianBlur(3)).convert('RGBA')
    f2 = fa.filter(ImageFilter.GaussianBlur(12)).convert('RGBA')
    ok1 = thr(f1.getchannel('A'), lambda v: v >= 24)
    ok2 = thr(f2.getchannel('A'), lambda v: v >= 10)
    F = Image.composite(f1.convert('RGB'), f2.convert('RGB'), ok1)
    fok = ImageChops.lighter(ok1, ok2)

    P = im.split()
    B = bg.split()
    Fs = F.split()

    def proj(a):
        f = a['float']
        num = 0
        den = 0
        for i in '012':
            pb = f(a['p' + i]) - f(a['b' + i])
            fb = f(a['f' + i]) - f(a['b' + i])
            num = num + pb * fb
            den = den + fb * fb
        v = num * 255 / a['max'](den, 1.0)
        return a['convert'](a['min'](a['max'](v, 0), 255), 'L')

    kw = {}
    for i in range(3):
        kw['p%d' % i] = P[i]
        kw['b%d' % i] = B[i]
        kw['f%d' % i] = Fs[i]
    a_proj = ImageMath.lambda_eval(proj, **kw)
    a_far = D.point([max(0, min(255, (v - 50) * 255 // 50)) for v in range(256)])
    a_fb = D.point([max(0, min(255, (v - T0) * 255 // 60)) for v in range(256)])
    a_band = ImageChops.lighter(Image.composite(a_proj, a_fb, fok), a_far)
    alpha = Image.composite(a_band, Image.new('L', (w, h), 255), band)
    alpha = Image.composite(Image.new('L', (w, h), 0), alpha, bgmask)

    if haze:
        hk, d1, d2 = haze

        def spread(a):
            f = a['float']
            d = [f(a['p%d' % i]) - f(a['b%d' % i]) for i in range(3)]
            hi = a['max'](a['max'](d[0], d[1]), d[2])
            lo = a['min'](a['min'](d[0], d[1]), d[2])
            return a['convert'](a['min'](hi - lo, 255), 'L'), a['convert'](a['min'](a['max'](lo + 128, 0), 255), 'L')

        def chroma(a):
            return spread(a)[0]

        def lowest(a):
            return spread(a)[1]

        kw2 = {k_: v_ for k_, v_ in kw.items() if k_[0] in 'pb'}
        neutral = thr(ImageMath.lambda_eval(chroma, **kw2), lambda v: v <= 16)
        if hk > 0:   # a film of white: only where lighter than the background
            neutral = ImageChops.multiply(neutral, thr(ImageMath.lambda_eval(lowest, **kw2), lambda v: v >= 124))
        # only patches at least 3 px wide: a one-pixel step from snow to needle is not film
        neutral = ImageChops.multiply(neutral, thr(D, lambda v: v <= d2))
        neutral = neutral.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(3))
        a1 = hk * d1

        def ramp(v):
            if v <= d1:
                return hk * v
            if v >= d2:
                return 1.0
            return a1 + (1.0 - a1) * (v - d1) / (d2 - d1)

        a_neu = D.point([max(0, min(255, int(round(255 * ramp(v))))) for v in range(256)])
        alpha = Image.composite(ImageChops.darker(alpha, a_neu), alpha, neutral)

    if edge:
        # a noisy source leaves pale crumbs along the outline: within the band,
        # a pixel is only as solid as it is far from the background colour
        lo, hi = edge
        gone = thr(alpha, lambda v: v <= 8)
        band2 = ImageChops.multiply(gone.filter(ImageFilter.MaxFilter(BAND)), ImageChops.invert(gone))
        a_edge = D.point([max(0, min(255, int((v - lo) * 255 / (hi - lo)))) for v in range(256)])
        alpha = Image.composite(ImageChops.darker(alpha, a_edge), alpha, band2)

    # drop stray specks, keep the soft edge of what stays
    seen = thr(alpha, lambda v: v > 8)
    alpha = ImageChops.multiply(alpha, big_parts(seen))

    # un-mix the grey from the soft edge: C = B + (P - B) / alpha
    def decon(a):
        f = a['float']
        al = a['max'](f(a['al']), 56.0)
        v = f(a['b']) + (f(a['p']) - f(a['b'])) * 255 / al
        return a['convert'](a['min'](a['max'](v, 0), 255), 'L')

    C = [ImageMath.lambda_eval(decon, p=P[i], b=B[i], al=alpha) for i in range(3)]
    rgb = Image.merge('RGB', C)
    out = rgb.copy()
    out.putalpha(alpha)

    box = thr(alpha, lambda v: v > 8).getbbox()
    padpx = 4
    box = (max(0, box[0] - padpx), max(0, box[1] - padpx), min(w, box[2] + padpx), min(h, box[3] + padpx))
    out = out.crop(box)
    out.save(dst, optimize=True)

    # the preview: on night blue, on magenta, on white
    ow, oh = out.size
    sc = min(1.0, 620 / oh, 620 / ow)
    tw, th_ = max(1, int(ow * sc)), max(1, int(oh * sc))
    t = out.resize((tw, th_), Image.LANCZOS)
    sheet = Image.new('RGB', (tw * 3, th_))
    for n, col in enumerate([(8, 8, 32), (255, 0, 255), (255, 255, 255)]):
        tile = Image.new('RGB', (tw, th_), col)
        tile.paste(t, (0, 0), t)
        sheet.paste(tile, (tw * n, 0))
    sheet.save(preview)
    print(src, '->', dst, out.size, 'bg', bg0)


if __name__ == '__main__':
    opts = dict(o.split('=', 1) for o in sys.argv[4:])
    hz = tuple(float(x) for x in opts['haze'].split(',')) if 'haze' in opts else None
    eg = tuple(float(x) for x in opts['edge'].split(',')) if 'edge' in opts else None
    cut(sys.argv[1], sys.argv[2], sys.argv[3], pocket=int(opts.get('pocket', 5)), haze=hz, edge=eg)
