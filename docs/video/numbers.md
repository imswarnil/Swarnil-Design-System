---
title: Numbers for an editor
summary: Every length, curve, margin and size on these pages, as plain numbers you can type into any editor.
group: Reference
order: 110
icon: ruler
---

Everything on video in this system is built from a handful of numbers. This page is all of them, in the units an editor asks for: seconds, frames, pixels, and the four numbers of a curve. It names no editor on purpose. Any tool that lets you type a duration and draw a curve can use it.

## Lengths

| Name | Seconds | What it is for on video |
| --- | --- | --- |
| `--sw-time-1` | 0.1 | How long a sheet stays shut. The gap in a dip |
| `--sw-time-2` | 0.16 | A small thing leaving quickly |
| `--sw-time-3` | 0.24 | A letter arriving. A small thing leaving |
| `--sw-time-4` | 0.4 | A word or a row arriving. A sheet covering the frame. A lower third leaving |
| `--sw-time-5` | 0.7 | **The video beat.** A lower third, a card's title, every change between two shots |
| `--sw-beat` | 0.08 | The gap between one thing and the next: words, rows, parts of a bar |
| `--sw-hold` | 4 | How long a lower third stays |

### In frames

Rounded to the nearest whole frame, because an editor cannot place half of one.

| Seconds | 24 | 25 | 30 | 50 | 60 |
| --- | --- | --- | --- | --- | --- |
| 0.08, the beat | 2 | 2 | 2 | 4 | 5 |
| 0.1 | 2 | 3 | 3 | 5 | 6 |
| 0.16 | 4 | 4 | 5 | 8 | 10 |
| 0.24 | 6 | 6 | 7 | 12 | 14 |
| 0.4 | 10 | 10 | 12 | 20 | 24 |
| 0.7, the video beat | 17 | 18 | 21 | 35 | 42 |
| 4, the hold | 96 | 100 | 120 | 200 | 240 |

## Curves

A curve is four numbers: the two handles of a cubic bezier, with time running across and progress running up. Every editor with a curve editor takes them, sometimes under the name "custom ease" or "bezier".

| Name | The four numbers | How it feels | Used for |
| --- | --- | --- | --- |
| Glide | `0.16, 1, 0.3, 1` | Nearly there at once, then a long soft landing | Everything arriving on video |
| Arrive | `0.2, 0.7, 0.2, 1` | Off quickly, down softly | A page's own small movements: a menu, a fold. Not needed on video |
| Leave | `0.5, 0, 0.9, 0.4` | Slow to start, then gone | Everything leaving |
| Cross | `0.65, 0, 0.35, 1` | Even at both ends | A cross-fade, a blur through |

If your editor has no curve editor, the nearest presets are a strong ease out for glide, an ease in for leave, and an ease in and out for cross. They are close. They are not the same.

### Where glide is at each moment

To check a curve you have drawn by hand, compare it with these. A thing that takes 0.7 seconds on glide is:

| After | It has gone |
| --- | --- |
| 10% of the time, 0.07 s | 49% of the way |
| 33% of the time, 0.23 s | 90% of the way |
| 50% of the time, 0.35 s | 97% of the way |
| 100% of the time, 0.7 s | All of it |

So it is as good as in place after a quarter of a second, and the rest is the landing.

## The frame

The unit is one hundredth of the frame's width.

| | 1920 by 1080 | 3840 by 2160 | 1080 by 1920, a short |
| --- | --- | --- | --- |
| One unit | 19.2 px | 38.4 px | 19.2 px |
| Action safe, left and right | 96 px | 192 px | 54 px |
| Action safe, top and bottom | 54 px | 108 px | 96 px |
| Title safe, left and right | 192 px | 384 px | 108 px |
| Title safe, top | 108 px | 216 px | 192 px |
| Title safe, bottom | 108 px | 216 px | 384 px |

## Type

The face is the system's own on the machine that renders: nothing is loaded. In an editor, choose a plain modern sans serif that is already installed and use it for everything.

| What | 1080p | 4K | Weight | Letter spacing |
| --- | --- | --- | --- | --- |
| One number on a card | 230 px | 461 px | 800 | -4% |
| The title of a video | 115 px | 230 px | 700 | -4% |
| A chapter's name, an end screen's words | 77 px | 154 px | 700 | -3.5% |
| The name in a lower third | 53 px | 106 px | 700 | -3.5% |
| Captions, the line under a title | 43 px | 86 px | 500 | 0 |
| The second line of a lower third | 31 px | 61 px | 500 | 0 |
| A label | 26 px | 52 px | 600 | 0 |

Line height is 1.02 to 1.1 for a title and 1.3 for anything that runs to two lines.

## The lower third

| | 1080p | 4K |
| --- | --- | --- |
| From the left edge | 96 px | 192 px |
| From the bottom edge | 108 px | 216 px |
| The square | 100 px | 200 px |
| The square's corner | 20 px | 40 px |
| The bar's corner | 36 px | 72 px |
| Padding inside the bar | 16 px | 32 px |
| Between the square and the words | 28 px | 56 px |
| After the words, inside the bar | 42 px | 84 px |
| How far a slide fade travels | 40 px | 80 px |
| Blur at the start of a blur entrance | 12 px | 24 px |

| | Length | Curve |
| --- | --- | --- |
| Arriving | 0.7 s | Glide |
| The words, when they follow the bar | Start 0.24 s after the bar, 0.08 s apart, 0.4 s each | Glide |
| Staying | 4 s, and a second more for every three words over six | |
| Leaving | 0.4 s | Leave |

## The mark

| | 1080p | 4K |
| --- | --- | --- |
| The corner mark's square | 68 px | 136 px |
| From the top edge | 54 px | 108 px |
| From the right edge | 96 px | 192 px |
| The sting's square | 240 px | 480 px |
| The name beside it | 160 px | 320 px |
| A square's corner | 28% of its side | |

A sting is a second and a half in all.

## Changes between shots

| Change | Length | Curve |
| --- | --- | --- |
| Cross-fade | 0.7 s | Cross |
| Reveal | 0.7 s | Glide |
| Push | 0.7 s, both shots together | Glide |
| Blur through | 0.7 s, to 12 px of blur at 1080p | Cross on the way out, glide on the way in |
| Sheet | 0.4 s to cover, shut for 0.1 s, 0.7 s to clear | Glide both ways |
| Dip | 0.4 s down, 0.1 s there, 0.7 s back | Glide |

## Captions

| | 1080p | 4K |
| --- | --- | --- |
| Size | 43 px | 86 px |
| Widest the plate gets | 883 px | 1766 px |
| From the bottom edge | 108 px | 216 px |
| Padding, top and bottom | 12 px | 24 px |
| Padding, left and right | 24 px | 48 px |
| Corner | 12 px | 24 px |
| Plate | Black at 50% | |

## Colour

Seven greys and nothing else. A video picks light or dark once and keeps it.

| What | Light | Dark |
| --- | --- | --- |
| The ground of a bar or a card | `#ffffff` | `#0d0d0e` |
| Words, and the square | `#111112` | `#f4f4f5` |
| A second line | `#52535a` | `#a9aab1` |
| A label | `#6e6f76` | `#85868d` |
| A hairline | `#e8e8eb` | `#26262a` |
| A soft ground | `#f4f4f5` | `#17171a` |
| Words on a picture | `#ffffff` | `#ffffff` |
| A second line on a picture | White at 72% | White at 72% |
| What darkens a picture | Black at 50% | Black at 50% |

## The file

| | |
| --- | --- |
| A video | 1920 by 1080 or 3840 by 2160 |
| A short | 1080 by 1920 |
| A thumbnail | 1280 by 720, under 2 MB |
| A lower third exported on its own | With an alpha channel, at the size of the whole frame, so it drops in at 0, 0 |

## If you only take three

- **0.7 seconds on `0.16, 1, 0.3, 1`** for anything arriving.
- **0.4 seconds on `0.5, 0, 0.9, 0.4`** for anything leaving.
- **96 and 108 pixels** from the left and the bottom, at 1080p, for anything with words in it.
