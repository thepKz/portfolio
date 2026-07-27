# Photo credits

Structural photography used in this site is sourced from the Lorem Picsum
curated set (photographs published on Unsplash under the Unsplash License).

## The grade is a ceiling, not a cut

Frames were previously flattened with one constant house grade,
`-modulate 100,62,100`, on the reasoning that unrelated stock photographs sat
side by side and had to be pulled together. Measurement did not support it.
Mean LCh chroma of the set, measured against the raw sources:

    17 of 20 frames    0.005 - 0.036    already quieter than the catalogue median (0.044)
    truss, aperture    0.075 - 0.082    genuinely colourful
    contact-space      0.322            the one loud frame

Nothing was clashing except the one poster. A flat 38% cut took saturation
away from frames that had none to give, and that — not the photography — is
what made the site read as monochrome.

So each frame now carries a **ceiling**. It is left completely alone unless it
exceeds the ceiling for the slot it lands in, and only the offender is pulled
back. The ceiling is set by adjacency, because that is the only thing a ceiling
protects — a full-bleed band has no neighbour and can carry its own colour, a
tile in the journal's five-up row has four:

| context | ceiling | slots |
| --- | --- | --- |
| solo | 0.12 | full-bleed bands, service details, journal lead, hero |
| pair | 0.09 | case-study a/b, journal-detail a/b — seen two at a time |
| grid5 | 0.06 | the journal five-up — seen all at once |

The multiplier is **solved, not chosen**. `-modulate` scales HSL saturation and
the `-sigmoidal-contrast 3x50%` that follows lifts chroma again, so the knob is
not linear in the result. Every frame is bisected at its real shipping crop
until the output lands on its ceiling. Fifteen of the twenty-five frames come
through at `sat=100` — untouched — because they were already under it.

## Five sources were replaced, not re-graded

Five of the original seventeen sources were true black-and-white photographs.
Not desaturated, not low-chroma: `-colorspace HSL -channel G` returns `max=0`,
meaning there is not one coloured pixel in the file. Between them they held the
journal lead, two full-bleed case bands, a service detail and a journal tile.
No grade can put colour into a frame that never captured any, so they were
swapped for colour photographs and re-solved:

| retired | was greyscale in | replaced by |
| --- | --- | --- |
| 43 (Oleg Chursin) | `case-wide-skyline` | 322 |
| 88 (Barcelona) | `case-wide-flow, journal-grid` | 408, 955 |
| 119 (Nadir Balcikli) | `journal-desk` | 307 |
| 781 (Matthew Wiebe) | `journal-platform` | 478 |
| 893 (Samuel Zeller) | `case-fins, craft-fins` | 951 |

`journal-grid` and `case-wide-flow` were the *same* black-and-white aerial, so
they were given two different replacements rather than one shared frame.

## Crop exceptions

`contact-space` is **flopped horizontally** and kept landscape (1920×1280)
instead of being cover-cropped to a portrait slot. Its source is a vast yellow
wall with a lone figure walking the floor line at the far right. That geometry
fights the contact band twice over: a centre crop to portrait deletes the figure
entirely, and an east crop keeps her but lands her at 75–85% across — precisely
under the contact form, which is `margin-left: auto` and occupies the right
640px. Flopping puts her in the open left half, so she reads first and the eye
travels across the field to the form. The wall is corrugated sheet, so the
mirror is undetectable.

It is also the one frame **pinned** rather than solved, at `sat=85`. The
adjacency argument behind a ceiling does not apply to a full-bleed poster ground
with no neighbour, and the ceiling would misread it anyway: this is a plain
yellow wall, so its 0.31 mean chroma is not one loud object in a quiet frame,
it *is* the frame. 85 is measured — sampling a 1400×500 patch of empty wall
across the ladder, 86% of it has the red channel clipped at 255 by `sat=100`,
0% at 85, and below 85 the yellow turns mustard for no gain. 85 is the highest
saturation at which the wall keeps its full tonal range.

`case-wide-skyline` is cropped **north** rather than centre. Cutting a 3:2 alley
down to a 1.79:1 band throws away 546px of height; centred, that budget is spent
on foreground road — including a manhole cover carrying embossed lettering in
the bottom right. North drops the manhole out of frame and spends the height on
masonry, which is what the band is for.

**id 36** (`journal-parts`, `case-parts`) is cropped to the **paper** before the
cover-crop. The photograph is a knolled camera print lying on a dark wooden
floor, so the frame carries a wood border on all four sides, and cover-cropping
the whole frame keeps that border as a flat olive band across the top and bottom
edges of the tile. In greyscale it read as a vignette. In colour it reads as a
rendering fault — a hard-edged strip of a foreign hue abutting a large flat
field — which is what it looked like on /blog. The paper box (x 136–2273,
y 61–1514 of the 2400×1602 fetch) is measured from the row/column luminance
profile, not eyeballed; the largest sub-box of the target aspect is taken from
inside it, so the cover-crop that follows is a pure downscale. Edge rows go from
77/56 to 217/218.

`hero-desk.webp` is NOT from this set. It is the template's own
`src/images/hero/image-1.png` (tracked in git, licensed with the template),
re-encoded to WebP with its alpha cut-out preserved. No third-party credit is
required for it.

## Sources

| ID | Photographer | Used by | Source |
| --- | --- | --- | --- |
| 26 | Vadim Sherbakov | `journal-tools` | https://unsplash.com/photos/tCICLJ5ktBE |
| 32 | Rodrigo Melo | `journal-bench` | https://unsplash.com/photos/eG3k60PrTGY |
| 36 | Vadim Sherbakov | `case-parts`, `journal-parts` | https://unsplash.com/photos/osSryggkso4 |
| 134 | Charlie Foster | `case-truss`, `craft-truss` | https://unsplash.com/photos/Osl4I3IS9Cw |
| 137 | Vladimir Kramer | `craft-aperture` | https://unsplash.com/photos/xzZtV9ED5Bs |
| 307 | **new** Keith Misner | `journal-desk` | https://unsplash.com/photos/h0Vxgz5tyXA |
| 322 | **new** Afroz Nawaf | `case-wide-skyline` | https://unsplash.com/photos/dSyWD7oRns8 |
| 408 | **new** Geoffrey Arduini | `case-wide-flow` | https://unsplash.com/photos/VOmYzrXpR_4 |
| 478 | **new** Antoine Beauvillain | `journal-platform` | https://unsplash.com/photos/0Kw44ElHN3A |
| 782 | Stefan Kunze | `journal-rows` | https://unsplash.com/photos/oLdm7mnhDic |
| 819 | Verne Ho | `case-hall`, `craft-facade` | https://unsplash.com/photos/tXICOsK8Duc |
| 834 | The Anchor | `journal-frames` | https://unsplash.com/photos/6hgsktgpfIE |
| 855 | Rodion Kutsaev | `contact-space` | https://unsplash.com/photos/IJ25m7fXqtk |
| 860 | Skyler Smith | `case-cables`, `craft-cables` | https://unsplash.com/photos/ISHD1ovpJ-k |
| 887 | Roman Kraft | `case-facade`, `why-structure` | https://unsplash.com/photos/7sMHTVJ0OTA |
| 898 | Anthony DELANOIX | `case-wide-tower` | https://unsplash.com/photos/nF4lk-9IJH8 |
| 951 | **new** Sérgio Rola | `case-fins`, `craft-fins` | https://unsplash.com/photos/4aQY2CrXsa8 |
| 955 | **new** Matt Benson | `journal-grid` | https://unsplash.com/photos/rHbob_bEsSs |


## What each frame actually ships at

Regenerated by `build-color.py`. `sat=100` means the frame was already under its
ceiling and was not touched; `q` is WebP quality, dropped from the house 80 only
where a display-size DSSIM measurement showed the loss was below the
just-noticeable threshold.

| file | id | crop | sat | chroma out | ceiling | q | KB |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `case-cables` | 860 | 1268×1124 | 100 | 0.0072 | 0.09 | 80 | 196 |
| `case-facade` | 887 | 1268×1124 | 100 | 0.0120 | 0.09 | 80 | 88 |
| `case-fins` | 951 | 1268×1124 | 45 | 0.0875 | 0.09 | 80 | 66 |
| `case-hall` | 819 | 1268×1124 | 100 | 0.0230 | 0.09 | 80 | 134 |
| `case-parts` | 36 | 1268×1124 | 100 | 0.0180 | 0.09 | 80 | 81 |
| `case-truss` | 134 | 1268×1124 | 100 | 0.0822 | 0.09 | 80 | 182 |
| `case-wide-flow` | 408 | 1600×892 | 100 | 0.0686 | 0.12 | 80 | 91 |
| `case-wide-skyline` | 322 | 1600×892 north | 97 | 0.1204 | 0.12 | 80 | 192 |
| `case-wide-tower` | 898 | 1600×892 | 100 | 0.0219 | 0.12 | 80 | 36 |
| `contact-space` | 855 | 1920×1280 | 85 | 0.3107 | pinned | 80 | 33 |
| `craft-aperture` | 137 | 1272×1442 | 100 | 0.0871 | 0.12 | 80 | 46 |
| `craft-cables` | 860 | 1272×1442 | 100 | 0.0079 | 0.12 | 80 | 175 |
| `craft-facade` | 819 | 1272×1442 | 100 | 0.0235 | 0.12 | 80 | 172 |
| `craft-fins` | 951 | 1272×1442 | 63 | 0.1194 | 0.12 | 80 | 62 |
| `craft-truss` | 134 | 1272×1442 | 100 | 0.0793 | 0.12 | 80 | 196 |
| `hero-desk` | — | 627×754 | 100 | 0.0247 | 0.12 | 82 | 46 |
| `journal-bench` | 32 | 612×822 | 100 | 0.0088 | 0.09 | 80 | 102 |
| `journal-desk` | 307 | 1280×1300 | 43 | 0.0601 | 0.06 | 74 | 219 |
| `journal-frames` | 834 | 612×822 | 100 | 0.0375 | 0.09 | 80 | 25 |
| `journal-grid` | 955 | 1600×885 | 100 | 0.1000 | 0.12 | 74 | 440 |
| `journal-parts` | 36 | 1280×1300 | 100 | 0.0180 | 0.06 | 80 | 93 |
| `journal-platform` | 478 | 1272×940 | 83 | 0.0594 | 0.06 | 74 | 244 |
| `journal-rows` | 782 | 1280×1300 | 100 | 0.0056 | 0.06 | 80 | 85 |
| `journal-tools` | 26 | 1280×1300 | 100 | 0.0190 | 0.06 | 80 | 118 |
| `why-structure` | 887 | 1018×1396 | 100 | 0.0129 | 0.12 | 80 | 76 |

Total: 3200 KB across 25 files.
