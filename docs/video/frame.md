---
title: The frame
summary: Sixteen by nine, two safe areas, one unit, and a fixed place for each thing that goes over the picture.
order: 10
css: frame
icon: frame
---

::: example flush
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<i class="sw-v-guides"></i>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S</span></span>
<div class="sw-v-lower"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
:::

## What it is

Everything made for video sits in a frame: `sw-v-frame`. It is the picture area and nothing more. It is not a player and has no controls.

The frame does three jobs.

- It holds the shape: sixteen by nine, or nine by sixteen with `sw-v-frame-tall`.
- It sets **the unit**, so that everything inside scales with it.
- It carries the safe margins and the sizes of type, so that no part on video picks a number of its own.

```html
<div class="sw-v-frame">
  <img class="sw-v-ground" src="shot.jpg" alt="">
  <!-- parts go here -->
</div>
```

`sw-v-ground` is whatever is behind: a photograph or a video, filling the frame. With no ground the frame is the soft grey; `sw-v-frame-page` makes it the page's colour.

## The unit

`--sw-v` is one hundredth of the frame's width. In a frame 1920 pixels wide it is 19.2 pixels. In a frame 3840 wide it is 38.4. On a stage 600 pixels wide on this page it is 6.

Every measurement on video is a number of these, so a lower third drawn here is the same lower third at 1080p, at 4K and in a thumbnail of it. Nothing inside a frame is measured in pixels or rems.

::: example
<div class="sw-v-frame" style="max-width:15rem"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><div class="sw-v-lower"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div>
<div class="sw-v-frame" style="max-width:28rem"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><div class="sw-v-lower"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div>
:::

The same markup at two sizes. Nothing was restyled for the small one.

## Two safe areas

Screens crop. A television cuts off its edges, a phone rounds its corners, and every app lays its own buttons over the picture. Two dashed rectangles mark what is safe. `sw-v-guides` draws them while you are lining things up; it never goes in the finished video.

| Area | How far in | What stays inside it |
| --- | --- | --- |
| Action safe, the outer one | 5% from each edge | Everything that matters: a face, a hand, the thing being shown |
| Title safe, the inner one | 10% from each edge | Every word |

| | At 1920 by 1080 | At 3840 by 2160 |
| --- | --- | --- |
| Action safe, left and right | 96 px | 192 px |
| Action safe, top and bottom | 54 px | 108 px |
| Title safe, left and right | 192 px | 384 px |
| Title safe, top and bottom | 108 px | 216 px |

A lower third is the one part allowed to start at the action-safe line on the left, because its bar is a ground and its words begin well inside it.

## Where things go

Each thing has one place, and it is the same place in every video.

| Thing | Place | Why |
| --- | --- | --- |
| Lower third | Low on the left, on the title-safe line | It is read first and left to right, and it stays clear of the mark |
| The mark | Top right, on the action-safe line | Out of the way of everything, for the whole video |
| The word Live | Top left | The opposite corner from the mark |
| Comments, on a stream | Low on the right | The one corner still free |
| Captions | Low in the middle | They belong to the voice, not to the picture |
| A card | Low on the left, inside title safe | The same edge a lower third uses |

Captions are the only thing over the picture that is centred. Nothing else is: not a lower third, not a title, not a number. The mark alone in an empty frame, for a second at the start or the end, sits in the middle because there is nothing else there.

::: do
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><div class="sw-v-lower"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b></span></div></div>
---
Low on the left. The face has the middle of the frame to itself.
:::
::: dont
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><div class="sw-v-lower" style="left:50%;translate:-50% 0;bottom:38%"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b></span></div></div>
---
In the middle, over the person it is naming.
:::

## Type in a frame

Seven sizes. A frame is read from further away than a page and for less time, so the smallest size here is larger than body text on a page.

| Token | Units | At 1080p | At 4K | What it is for |
| --- | --- | --- | --- | --- |
| `--sw-v-size-number` | 12 | 230 px | 461 px | One number on a card |
| `--sw-v-size-title` | 6 | 115 px | 230 px | The title of a video, on a card |
| `--sw-v-size-head` | 4 | 77 px | 154 px | A chapter's name, the words on an end screen |
| `--sw-v-size-name` | 2.75 | 53 px | 106 px | The name in a lower third |
| `--sw-v-size-caption` | 2.25 | 43 px | 86 px | Captions, the line under a title |
| `--sw-v-size-line` | 1.6 | 31 px | 61 px | The second line of a lower third |
| `--sw-v-size-small` | 1.35 | 26 px | 52 px | A label. Nothing is smaller than this |

Weights are the page's: 700 for a name or a title, 600 for a label, 500 for a second line. The face is the viewer's own on a live page and whatever system face your editor offers when rebuilt: no font file is part of this.

## A short

`sw-v-frame-tall` is nine by sixteen. The unit is made larger, so type comes out the same size in pixels as it does in the wide frame: a name is still 53 pixels on a frame 1080 wide.

The safe areas are different, because the app a short is watched in draws its own title, buttons and progress bar over the bottom and the right. Words stop a fifth of the way up from the bottom and a tenth down from the top. Those two numbers are a cautious guess that holds across apps today, not a published standard: look at a short on a phone before you publish it.

::: example
<div class="sw-v-frame sw-v-frame-tall">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<i class="sw-v-guides"></i>
<div class="sw-v-lower"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
:::

## Words straight on the picture

Almost everything here stands on a ground of its own. The one exception is a card or a words-only lower third over a photograph, and then the frame gets `sw-v-shade`: a darkened lower edge, with white words on it.

::: example flush
<div class="sw-v-frame sw-v-shade">
<img class="sw-v-ground" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy">
<div class="sw-v-card sw-v-card-media"><span class="sw-v-card-kicker">Day three</span><b class="sw-v-card-head">The road down to the water</b></div>
</div>
:::

## Light and dark

A frame follows the theme like everything else. To fix it one way, because the footage is dark or because the video should not change with the viewer's settings, put `data-sw-theme` on the frame.

```html
<div class="sw-v-frame" data-sw-theme="dark">…</div>
```

A rendered video has one look, so choose once per video and keep it.

## Rules

- One frame, one unit. Never a pixel value inside a frame.
- Words inside title safe. Faces inside action safe.
- A place for each thing, and the same place every time.
- The guides come off before you render.
