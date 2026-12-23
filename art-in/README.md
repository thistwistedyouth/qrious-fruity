# art-in

Pictures as Clive sent them, before they are used anywhere. Nothing in this folder is on the live site: only `public/` is uploaded.

## The Christmas pictures (23 Dec 2026)

Six pictures, each on a plain grey background, sent with the message that starts relay 2.

| As sent | Cut out | Size of the cut-out | How it was cut |
|---|---|---|---|
| `christmas-tree.webp` | `cut/christmas-tree.png` | 477 by 868 | `haze=0.0114,22,38` |
| `holly-corner.png` | `cut/holly-corner.png` | 476 by 477 | `haze=0,24,44 edge=22,60` |
| `christmas-pudding.png` | `cut/christmas-pudding.png` | 425 by 485 | no extras |
| `garland.webp` | `cut/garland.png` | 1333 by 244 | no extras |
| `robin.webp` | `cut/robin.png` | 1137 by 1221 | `pocket=9` |
| `santa-hat.webp` | `cut/santa-hat.png` | 1021 by 728 | `pocket=9` |

`cut/contact-sheet-dark.png` and `cut/contact-sheet-light.png` show all six together, to look at.

## How a picture is cut out

`tools/art/cutout.py` (Pillow only, nothing sent anywhere, no AI). It measures the grey from the picture's border, clears the grey that touches the edges, clears pockets of grey inside the subject (between the robin's legs, between the holly leaves), and gives the outline a soft edge with the grey un-mixed from it, so there is no grey rim on a dark cabinet.

To cut one again:

```
python -I tools/art/cutout.py art-in/robin.webp art-in/cut/robin.png preview.png pocket=9
```

The third name is a preview sheet (the cut-out on night blue, magenta and white): put it outside the project.

## What to know

- The cut-outs are full size PNG files (230 KB to 1.1 MB each). They are far too heavy for the live page as they are: whichever leg uses one makes a small copy for `public/` first.
- The garland runs off both sides of its picture, so its two ends are straight cuts, ready to repeat side by side.
- The holly corner was sent small (512 by 512) and already a little blurred by its file format. It cuts out well at this size but would not survive being shown much bigger. A larger original would cut cleaner.
- The tree's painter left a pale film in the gaps between branches. That film is now see-through, so the gaps show the cabinet behind, not grey.
