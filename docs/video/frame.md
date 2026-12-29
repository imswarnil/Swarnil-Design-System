---
title: The frame
summary: Sixteen by nine, or upright, or square. Two safe areas, one unit, and a place for each thing that goes over the picture.
order: 10
css: frame
icon: frame
---

::: anatomy flush
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<i class="sw-v-guides"></i>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
---
.sw-v-frame | The frame | Sixteen by nine. The picture area and nothing more: not a player, no controls | top
.sw-v-guides | Two safe areas | Faces stay inside the outer line, words inside the inner one. The guides come off before you render | left
.sw-v-mark | The mark | Top right, on the outer line, for the whole video | left
.sw-v-lower | A lower third | Low on the left in a wide video. The one part that may start on the outer line | right
:::

```html
<div class="sw-v-frame">
  <img class="sw-v-ground" src="shot.jpg" alt="">
  <!-- parts go here -->
</div>
```

The frame does three jobs. It holds the shape: sixteen by nine, or [one of three others](#other-shapes) for a short and for a feed. It sets **the unit**, so everything inside scales with it. And it carries the safe margins and the sizes of type, so no part on video picks a number of its own.

`sw-v-ground` is whatever is behind: a photograph or a video, filling the frame. With no ground the frame is the soft grey; `sw-v-frame-page` makes it the page's colour.

## The unit

`--sw-v` is one hundredth of the frame's width: 19.2 pixels in a frame 1920 wide, 38.4 in a frame 3840 wide, 6 on a stage 600 pixels wide on this page. Every measurement on video is a number of these. Nothing inside a frame is measured in pixels or rems.

::: example
<div class="sw-v-frame" style="max-width:15rem"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div>
<div class="sw-v-frame" style="max-width:28rem"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div>
:::

The same markup at two sizes. Nothing was restyled for the small one, and it is the same lower third at 1080p, at 4K and in a thumbnail.

## Two safe areas

Screens crop. A television cuts off its edges, a phone rounds its corners, and every app lays its own buttons over the picture. `sw-v-guides` draws what is safe while you are lining things up.

::: art frame-margins safe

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

Each thing has a place, and in the same situation it is the same place in every video.

::: example two nocode
<div><div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-lower sw-v-lower-up"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
<p class="sw-v-caption">And that is the number nobody tells you about.</p>
</div><p class="sw-small"><b>A video.</b> The mark top right, a lower third low on the left, captions low in the middle</p></div>
<div><div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
<div class="sw-v-chat">
<span class="sw-v-chat-head">{{icon talk}}Comments</span>
<p class="sw-v-chat-row"><b>A. Reader</b><span>Which microphone is that?</span></p>
<p class="sw-v-chat-row"><b>J. Lane</b><span>Can you show the folder again?</span></p>
</div>
</div><p class="sw-small"><b>A stream.</b> The word Live takes the top left, and comments the one corner still free</p></div>
:::

| Thing | Place | Why |
| --- | --- | --- |
| Lower third | Low on the left, on the title-safe line. [Other situations](/video/lower-thirds/#the-situation-decides-the-place) move it: a second speaker is low on the right, a place or a date is top left | It tells, and it is read first and left to right |
| An [ask](/video/asks/) | Low on the right, in the corner of the title-safe line | It asks. The other side from the thing that tells, and never up at the same moment |
| The mark | Top right, on the action-safe line | Out of the way of everything, for the whole video |
| The word Live | Top left | The opposite corner from the mark |
| Comments, on a stream | Low on the right | The one corner still free. A stream has no asks over the picture |
| Captions | Low in the middle | They belong to the voice, not to the picture |
| A card | Low on the left, inside title safe | The same edge a lower third uses |

Captions are the only thing over the picture that is centred. Nothing else is: not a lower third, not an ask, not a title, not a number. The mark alone in an empty frame, for a second at the start or the end, sits in the middle because there is nothing else there.

::: do
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b></span></div></div>
---
Low on the left. The face has the middle of the frame to itself.
:::
::: dont
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><div class="sw-v-lower" style="left:50%;translate:-50% 0;bottom:38%"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b></span></div></div>
---
In the middle, over the person it is naming.
:::

## Type in a frame

Seven sizes, shown here at their real proportions. A frame is read from further away than a page and for less time, so the smallest size here is larger than body text on a page.

::: example flush nocode
<div class="sw-v-frame sw-v-frame-page">
<ul class="ds-vtype">
<li><b style="font-size:var(--sw-v-size-number)">40</b><small>Number, 12 units</small></li>
<li><b style="font-size:var(--sw-v-size-title)">What the move cost</b><small>Title, 6</small></li>
<li><b style="font-size:var(--sw-v-size-head)">The first month</b><small>Head, 4</small></li>
<li><b style="font-size:var(--sw-v-size-name)">Swarnil Singhai</b><small>Name, 2.75</small></li>
<li><span style="font-size:var(--sw-v-size-caption);font-weight:500">So the first thing I did was write it down.</span><small>Caption, 2.25</small></li>
<li><span style="font-size:var(--sw-v-size-line);font-weight:500">imswarnil.com</span><small>Line, 1.6</small></li>
<li><span style="font-size:var(--sw-v-size-small);font-weight:600">Chapter two</span><small>Small, 1.35</small></li>
</ul>
</div>
:::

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

## Other shapes

Three more frames, for a short and for a feed. In each the unit is made larger, so type comes out the same size in pixels as it does in the wide frame: a name is still 53 pixels on a frame 1080 wide. The parts know which frame they are in and stand where that frame lets them.

::: example nocode
<div class="ds-v-frames">
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><i class="sw-v-guides"></i><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><b>Wide.</b> <code>sw-v-frame</code></p></div>
<div><div class="sw-v-frame sw-v-frame-tall"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy" style="object-position:62% 50%"><i class="sw-v-guides sw-v-guides-cover"></i><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><b>Upright.</b> <code>-tall</code></p></div>
<div><div class="sw-v-frame sw-v-frame-square"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy" style="object-position:66% 50%"><i class="sw-v-guides"></i><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><b>Square.</b> <code>-square</code></p></div>
<div><div class="sw-v-frame sw-v-frame-feed"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy" style="object-position:64% 50%"><i class="sw-v-guides"></i><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><b>Four by five.</b> <code>-feed</code></p></div>
</div>
:::

| Frame | Class | Render at | Words keep inside |
| --- | --- | --- | --- |
| Wide | `sw-v-frame` | 1920 by 1080 | 192 from the sides, 108 from the top and the bottom |
| Upright, for a short | `sw-v-frame sw-v-frame-tall` | 1080 by 1920 | 192 from the top, 384 from the bottom, 108 from the left, 192 from the right |
| Square, for a feed | `sw-v-frame sw-v-frame-square` | 1080 by 1080 | 108 from every edge |
| Four by five, for a feed | `sw-v-frame sw-v-frame-feed` | 1080 by 1350 | 108 from the sides, 192 from the top and the bottom, which is inside its middle square |

### A short

The app a short is watched in draws its own title, buttons and progress bar over the top, the foot and the right-hand side. `sw-v-guides-cover` beside `sw-v-guides` dims all of that, so what is left clear is where your own words can go. The left edge is yours.

::: example two nocode
<div><div class="sw-v-frame sw-v-frame-tall" style="max-width:15rem;margin-inline:auto">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<i class="sw-v-guides sw-v-guides-cover"></i>
<div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div></div>
<div>{{art tall-safe}}<p class="sw-small">Words stop a fifth of the way up from the bottom, a tenth down from the top, and well short of the right-hand edge.</p><p class="sw-small">Those numbers are a cautious guess that holds across apps today, not a published standard: look at a short on a phone before you publish it.</p></div>
:::

### A cut for a feed

A square or a four by five post has nothing of an app's over the picture. Four by five is cut down to its middle square wherever posts are shown in a grid, so its inner line keeps inside that square.

## Words straight on the picture

Almost everything here stands on a ground of its own. The one exception is a card or a words-only lower third over a photograph, and then the frame gets `sw-v-shade`: a darkened lower edge, with white words on it.

::: example flush
<div class="sw-v-frame sw-v-shade">
<img class="sw-v-ground" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy">
<div class="sw-v-card sw-v-card-media"><span class="sw-v-card-kicker">Day three</span><b class="sw-v-card-head">The road down to the water</b></div>
</div>
:::

## Light and dark

A frame follows the theme like everything else. To fix it one way, because the footage is dark or because the video should not change with the viewer's settings, put `data-sw-theme` on the frame. A rendered video has one look, so choose once per video and keep it.

::: example two nocode
<div><div class="sw-v-frame" data-sw-theme="light"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><code>data-sw-theme="light"</code></p></div>
<div><div class="sw-v-frame" data-sw-theme="dark"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><code>data-sw-theme="dark"</code></p></div>
:::

## Rules

- One frame, one unit. Never a pixel value inside a frame.
- Words inside title safe. Faces inside action safe.
- A place for each thing, and in the same situation the same place every time.
- The guides come off before you render. [Framing](/video/framing/) has six of them (thirds, the eye line, the centre, title safe, where a lower third goes, where a feed cuts), how to crop a ground, and the one line that may go round a picture.
