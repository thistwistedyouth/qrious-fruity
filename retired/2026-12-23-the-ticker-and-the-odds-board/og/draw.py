"""The five preview pictures (leg 6, brief 06; docs/PLAN.md section 12).

When a link to the machine is posted on a social site, the site shows a picture (Open Graph). Each tarot card has
its own, drawn here in code with flat colours, so each file stays small: public/og/sun.png and the other four,
600 by 315 (the smallest size a social site shows large). The card pages in public/won/ point at them.

Run it again after a change:  python tools/og/draw.py
It needs Pillow (10.1 or newer, for its built-in font, Aileron, which is free to use: docs/SOURCES.md).
"""
import math
import os
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', '..', 'public', 'og')
W, H = 600, 315
NIGHT, CREAM, GOLD, PINK, PINK_DEEP, AMBER, DIM = '#0b0820', '#fbf3e2', '#c9a24a', '#ff6fb7', '#b0125f', '#ffc857', '#a59fc2'
CARDS = {
    'sun': ('THE SUN', 'XIX', 'A HAPPY SONG', '#e08a00', '#ffb84d'),
    'star': ('THE STAR', 'XVII', 'A TRUTH SONG', '#0b8fb0', '#7fd8ef'),
    'moon': ('THE MOON', 'XVIII', 'A DARK SONG', '#3b2a8f', '#b9c8ff'),
    'lovers': ('THE LOVERS', 'VI', 'A LOVE SONG', '#c2185b', '#ff8fbf'),
    'strength': ('STRENGTH', 'VIII', 'A FIGHT SONG', '#c0392b', '#ff8a70'),
}


def font(size):
    return ImageFont.load_default(size=size)


def symbol(d, face, cx, cy, s, ink):
    """The tarot symbols of public/index.html (a 24 by 24 drawing), at scale s around (cx, cy)."""
    lw = max(3, round(s * 1.8))

    def p(x, y):
        return (cx + (x - 12) * s, cy + (y - 12) * s)

    if face == 'sun':
        r = 4.5 * s
        d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=ink, width=lw)
        for i in range(8):
            a = i * math.pi / 4
            d.line([p(12 + 7 * math.cos(a), 12 + 7 * math.sin(a)), p(12 + 9.5 * math.cos(a), 12 + 9.5 * math.sin(a))], fill=ink, width=lw)
    elif face == 'star':
        pts = [(12, 2), (14.2, 8.8), (21, 9.5), (15.6, 13.8), (17.5, 21), (12, 17), (6.5, 21), (8.4, 13.8), (3, 9.5), (9.8, 8.8)]
        d.line([p(*q) for q in pts + pts[:2]], fill=ink, width=lw, joint='curve')
    elif face == 'moon':
        r1, r2 = 8.5 * s, 7.2 * s
        a, b = p(11, 12.5), p(15.5, 9)
        d.ellipse([a[0] - r1, a[1] - r1, a[0] + r1, a[1] + r1], fill=ink)
        d.ellipse([b[0] - r2, b[1] - r2, b[0] + r2, b[1] + r2], fill=CREAM)
    elif face == 'lovers':
        r = 5.5 * s
        for x in (9, 15):
            c = p(x, 12)
            d.ellipse([c[0] - r, c[1] - r, c[0] + r, c[1] + r], outline=ink, width=lw)
    elif face == 'strength':
        pts = []
        for i in range(145):
            t = i * 2 * math.pi / 144
            k = 1 + math.sin(t) ** 2
            pts.append(p(12 + 9 * math.cos(t) / k, 12 + 9 * math.sin(t) * math.cos(t) / k))
        d.line(pts, fill=ink, width=lw, joint='curve')


def draw(face):
    name, num, mood, ink, glow = CARDS[face]
    im = Image.new('RGB', (W, H), NIGHT)
    d = ImageDraw.Draw(im)
    # a double gold frame
    d.rounded_rectangle([8, 8, W - 9, H - 9], radius=14, outline=GOLD, width=2)
    d.rounded_rectangle([14, 14, W - 15, H - 15], radius=10, outline='#5a4214', width=1)
    # the tarot card
    x0, y0, x1, y1 = 40, 36, 210, 279
    d.rounded_rectangle([x0 - 6, y0 - 6, x1 + 6, y1 + 6], radius=16, fill='#1a1640', outline=GOLD, width=2)
    d.rounded_rectangle([x0, y0, x1, y1], radius=12, fill=CREAM, outline=GOLD, width=3)
    cx = (x0 + x1) / 2
    d.text((cx, y0 + 24), num, font=font(18), fill='#8a6a1f', anchor='mm')
    symbol(d, face, cx, y0 + 105, 4.2, ink)
    d.text((cx, y1 - 52), name, font=font(22), fill='#2a2140', anchor='mm')
    d.text((cx, y1 - 26), mood, font=font(14), fill='#6b5f86', anchor='mm')
    # the words
    tx = 245
    d.text((tx, 40), 'THE DEPARTMENT OF QRIOUS THREADS', font=font(13), fill=AMBER, anchor='lt')
    d.text((tx, 64), 'QRIOUS FRUITY', font=font(46), fill=PINK, anchor='lt', stroke_width=2, stroke_fill=PINK_DEEP)
    d.text((tx, 126), 'Someone won this', font=font(20), fill=CREAM, anchor='lt')
    d.text((tx, 148), 'and thought of you:', font=font(20), fill=CREAM, anchor='lt')
    d.text((tx, 178), name + '. ' + mood.capitalize() + '.', font=font(24), fill=glow, anchor='lt')
    d.text((tx, 214), 'A fruit machine that pays out', font=font(16), fill=DIM, anchor='lt')
    d.text((tx, 236), 'in songs, never money. 18+.', font=font(16), fill=DIM, anchor='lt')
    d.text((tx, 264), 'qriousfruity.com', font=font(18), fill=AMBER, anchor='lt')
    small = im.quantize(colors=24, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    path = os.path.join(OUT, face + '.png')
    small.save(path, optimize=True)
    return path, os.path.getsize(path)


# Relay 2, leg 1: a theme link (public/<theme>/) has its own picture. The card shows the theme's first reel symbol.
THEMES = {
    'christmas': ('CHRISTMAS', 'THE BAUBLE', 'AT CHRISTMAS', 'The big ones, the daft ones', 'and the honest ones.', '#c0392b', '#ff8a70'),
    # relay 2, leg 4
    'ren': ('REN', 'THE LAMP', 'THE REN THEME', 'A hospital corridor at 3am', 'that has learned to sing.', '#0d6b57', '#7fe6cc'),
    'webby': ('CHRIS WEBBY', 'THE DESK LAMP', 'CHRIS WEBBY THEME', 'A late-night basement studio,', 'the tape still running.', '#a8500f', '#ffb469'),
    'electric-six': ('ELECTRIC SIX', 'THE MIRROR BALL', 'ELECTRIC SIX THEME', 'A disco in a power station.', 'Too much red.', '#b00a1a', '#ff7a80'),
    'comedy': ('COMEDY', 'THE CUSTARD PIE', 'THE COMEDY THEME', 'A tiny stage, a brick wall,', 'one microphone, one heckler.', '#8f1020', '#ffcf5a'),
}


def bauble(d, cx, cy, s, ink):
    lw = max(3, round(s * 1.8))

    def p(x, y):
        return (cx + (x - 12) * s, cy + (y - 12) * s)

    r = 7.3 * s
    c = p(12, 14.2)
    d.ellipse([c[0] - r, c[1] - r, c[0] + r, c[1] + r], outline=ink, width=lw)
    d.line([p(10.4, 6.9), p(10.4, 5.3), p(13.6, 5.3), p(13.6, 6.9)], fill=ink, width=lw, joint='curve')
    d.arc([p(12, 2.4)[0], p(12, 2.4)[1], p(14.6, 5)[0], p(14.6, 5)[1]], 180, 360, fill=ink, width=lw)
    d.line([p(12, 5.3), p(12, 3.7)], fill=ink, width=lw)
    for y0, dip in ((12.4, 1.4), (16.8, 1.3)):
        pts = []
        for i in range(21):
            t = i / 20
            half = math.sqrt(max(0.0, 7.3 ** 2 - (y0 - 14.2) ** 2))
            pts.append(p(12 - half + 2 * half * t, y0 + dip * math.sin(math.pi * t)))
        d.line(pts, fill=ink, width=lw, joint='curve')


def theme_symbol(d, tid, cx, cy, s, ink):
    """The first reel symbol of each theme (public/themes.js), drawn plainly."""
    if tid == 'christmas':
        return bauble(d, cx, cy, s, ink)
    lw = max(3, round(s * 1.8))

    def p(x, y):
        return (cx + (x - 12) * s, cy + (y - 12) * s)

    def line(*pts):
        d.line([p(*q) for q in pts], fill=ink, width=lw, joint='curve')

    def arc(x, y, rx, ry, a, b):
        c0, c1 = p(x - rx, y - ry), p(x + rx, y + ry)
        d.arc([c0[0], c0[1], c1[0], c1[1]], a, b, fill=ink, width=lw)

    if tid == 'ren':
        line((12, 1.8), (12, 7.4))
        arc(12, 14.4, 6.8, 7, 180, 360)
        line((5.0, 14.4), (19.0, 14.4))
        arc(12, 14.4, 2.4, 2.4, 0, 180)
        line((4.4, 18.2), (2.8, 20.8)); line((12, 19), (12, 22)); line((19.6, 18.2), (21.2, 20.8))
    elif tid == 'webby':
        line((6, 21.4), (15, 21.4)); line((10.4, 21.4), (6.6, 12.6), (13.2, 6.2))
        line((11, 3.6), (18.2, 10.2), (15.4, 12), (9.4, 6.6), (11, 3.6))
        line((17.8, 14.4), (19.2, 16.8)); line((14.6, 15), (15, 17.6)); line((20.4, 12.6), (22.4, 13.4))
    elif tid == 'electric-six':
        line((12, 1.6), (12, 5.6))
        arc(12, 13.4, 7.8, 7.8, 0, 360); arc(12, 13.4, 3.4, 7.8, 0, 360)
        line((4.8, 10.4), (19.2, 10.4)); line((4.6, 16), (19.4, 16))
    elif tid == 'comedy':
        line((2.4, 14.6), (21.6, 14.6), (19, 19.8), (5, 19.8), (2.4, 14.6))
        arc(6.6, 13, 2.8, 2.6, 160, 330); arc(11.6, 10.6, 3.2, 3.2, 180, 350); arc(16.8, 12.8, 3, 2.8, 200, 380)
        line((9, 19.4), (8.6, 17.6)); line((12, 19.4), (12, 17.6)); line((15, 19.4), (15.4, 17.6))


def draw_theme(tid):
    banner, called, at, line1, line2, ink, glow = THEMES[tid]
    im = Image.new('RGB', (W, H), NIGHT)
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([8, 8, W - 9, H - 9], radius=14, outline=GOLD, width=2)
    d.rounded_rectangle([14, 14, W - 15, H - 15], radius=10, outline='#5a4214', width=1)
    x0, y0, x1, y1 = 40, 36, 210, 279
    d.rounded_rectangle([x0 - 6, y0 - 6, x1 + 6, y1 + 6], radius=16, fill='#1a1640', outline=GOLD, width=2)
    d.rounded_rectangle([x0, y0, x1, y1], radius=12, fill=CREAM, outline=GOLD, width=3)
    cx = (x0 + x1) / 2
    d.text((cx, y0 + 24), banner, font=font(16), fill='#8a6a1f', anchor='mm')
    theme_symbol(d, tid, cx, y0 + 108, 4.6, ink)
    d.text((cx, y1 - 52), called, font=font(20 if len(called) < 14 else 16), fill='#2a2140', anchor='mm')
    d.text((cx, y1 - 26), 'THE SUN', font=font(14), fill='#6b5f86', anchor='mm')
    tx = 245
    d.text((tx, 40), 'THE DEPARTMENT OF QRIOUS THREADS', font=font(13), fill=AMBER, anchor='lt')
    d.text((tx, 64), 'QRIOUS FRUITY', font=font(46), fill=PINK, anchor='lt', stroke_width=2, stroke_fill=PINK_DEEP)
    d.text((tx, 130), at, font=font(26 if len(at) < 15 else 24), fill=glow, anchor='lt')
    d.text((tx, 168), line1, font=font(18), fill=CREAM, anchor='lt')
    d.text((tx, 191), line2, font=font(18), fill=CREAM, anchor='lt')
    d.text((tx, 224), 'It pays out in songs, never money. 18+.', font=font(15), fill=DIM, anchor='lt')
    d.text((tx, 264), 'qriousfruity.com/' + tid, font=font(18), fill=AMBER, anchor='lt')
    small = im.quantize(colors=24, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    path = os.path.join(OUT, tid + '.png')
    small.save(path, optimize=True)
    return path, os.path.getsize(path)


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    total = 0
    for f in CARDS:
        path, size = draw(f)
        total += size
        print('%-10s %5d bytes' % (f, size))
    print('all five   %5d bytes' % total)
    for t in THEMES:
        path, size = draw_theme(t)
        print('%-10s %5d bytes' % (t, size))
