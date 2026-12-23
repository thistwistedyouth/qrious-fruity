"""Qrious Fruity: small WebP copies of Clive's cut-out pictures, for the live site (relay 2, leg 2, brief 10).

Pillow only. Nothing is sent anywhere, and no AI is used. Each picture in art-in/cut/ is trimmed to what is
painted, made smaller, and saved as WebP with its clear background kept, under 60 KB (CLAUDE.md, docs/RELAY-2.md).

To make them all again:
    python -I tools/art/webp.py

The sizes are about twice what the page shows them at, so they stay sharp on a phone's screen.
"""
import os
import sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'art-in', 'cut')
OUT = os.path.join(ROOT, 'public', 'art', 'christmas')
LIMIT = 60 * 1024

# name in art-in/cut, name on the site, the longest side in pixels
PICTURES = [
    ('santa-hat.png', 'santa-hat.webp', 240),
    ('robin.png', 'robin.webp', 200),
    ('christmas-pudding.png', 'pudding.webp', 340),
    ('garland.png', 'garland.webp', 400),
    ('holly-corner.png', 'holly-corner.webp', 180),
    ('christmas-tree.png', 'tree.webp', 540),
]


def make(src, out, longest):
    im = Image.open(os.path.join(SRC, src)).convert('RGBA')
    box = im.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox()
    if box:
        im = im.crop(box)
    w, h = im.size
    k = longest / float(max(w, h))
    if k < 1:
        im = im.resize((max(1, round(w * k)), max(1, round(h * k))), Image.LANCZOS)
    path = os.path.join(OUT, out)
    for q in (86, 80, 74, 68, 60, 50):
        im.save(path, 'WEBP', quality=q, method=6)
        if os.path.getsize(path) <= LIMIT:
            break
    size = os.path.getsize(path)
    print('%-18s %4d by %-4d %6.1f KB (quality %d)%s' % (out, im.size[0], im.size[1], size / 1024.0, q, '' if size <= LIMIT else '  OVER 60 KB'))
    return size <= LIMIT


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    ok = all([make(*p) for p in PICTURES])
    sys.exit(0 if ok else 1)
