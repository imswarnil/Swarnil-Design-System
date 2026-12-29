---
title: Backgrounds
summary: What stands behind when a frame has no picture. Seven quiet papers sized for the frame, and three slow loops for a screen that has to wait.
group: Whole frames
order: 45
css: back
icon: layers
---

Some frames have no picture: a title card, the minutes before a stream, a screen that does not fill the frame. A back is what stands behind them. It can move, slowly, and it never stops.

::: example flush
<div class="sw-v-frame sw-v-frame-page">
<i class="sw-v-back sw-v-back-grid sw-v-back-drift"></i>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-mark-word">swarnil</span></span>
<div class="sw-v-card">
<span class="sw-v-card-kicker">Starting soon</span>
<b class="sw-v-card-head">Naming things before building them</b>
<i class="sw-v-wait"></i>
<span class="sw-v-card-line">We start on the hour. Get a drink.</span>
</div>
</div>
:::

```html
<div class="sw-v-frame sw-v-frame-page">
  <i class="sw-v-back sw-v-back-grid sw-v-back-drift"></i>
  <div class="sw-v-card">…</div>
</div>
```

The back is an element of its own, the first thing in the frame, where a photograph would be. It fades toward the lower left, because that is where the words are.

## Where one belongs

::: example two nocode
<div><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-rules"></i><div class="sw-v-card"><span class="sw-v-card-kicker">Chapter 2 of 3</span><b class="sw-v-card-head">The part nobody records</b></div></div><p class="sw-small"><b>A card.</b> Between two parts of a video</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-lines sw-v-back-travel"></i><div class="sw-v-card"><span class="sw-v-card-kicker">Be right back</span><b class="sw-v-card-head">Two minutes</b><i class="sw-v-wait"></i></div></div><p class="sw-small"><b>A waiting scene.</b> Before a stream, and in the middle of one</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-plus sw-v-back-whole"></i><div class="sw-v-desk"><span class="sw-v-slot">Your screen</span><div class="sw-v-cam"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"><span class="sw-v-cam-name">Swarnil Singhai</span></div></div></div><p class="sw-small"><b>A screen that does not fill the frame.</b> What is left over is paper, not black</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-corners"></i><div class="sw-v-card sw-v-card-middle"><b class="sw-v-card-head">A cut is the default. Everything else has to earn its place.</b></div></div><p class="sw-small"><b>One sentence.</b> Worth the whole frame for three seconds</p></div>
:::

Not behind a photograph, and not behind a face. A frame with a picture in it has a back already.

## Seven papers

The same papers a [ground](/components/ground/) has on a page, drawn to the frame. A square is a sixteenth of the frame's width, so a wide frame is sixteen squares by nine and an upright one is nine by sixteen. Each is shown whole here, with `sw-v-back-whole`.

::: example grid nocode
<div><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-grid sw-v-back-whole"></i></div><p class="sw-small"><b>Squared.</b> <code>sw-v-back-grid</code></p></div>
<div><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-lines sw-v-back-whole"></i></div><p class="sw-small"><b>Lined.</b> <code>sw-v-back-lines</code></p></div>
<div><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-rules sw-v-back-whole"></i></div><p class="sw-small"><b>Ruled.</b> <code>sw-v-back-rules</code></p></div>
<div><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-hatch sw-v-back-whole"></i></div><p class="sw-small"><b>Hatched.</b> <code>sw-v-back-hatch</code></p></div>
<div><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-plus sw-v-back-whole"></i></div><p class="sw-small"><b>Marked.</b> <code>sw-v-back-plus</code></p></div>
<div><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-ticks sw-v-back-whole"></i></div><p class="sw-small"><b>Ruler.</b> <code>sw-v-back-ticks</code>, along the foot, in the margin where nothing important goes</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-corners"></i></div><p class="sw-small"><b>Corners.</b> <code>sw-v-back-corners</code>, at the edge of the area nothing important leaves</p></div>
:::

There is no graph paper for a frame. Lines that fine turn to noise when a video is compressed.

A back takes the frame's own ground. On ink it is the same paper, dark.

::: example four nocode
<div><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-grid"></i><div class="sw-v-card"><span class="sw-v-card-kicker">Chapter 1 of 3</span><b class="sw-v-card-head">Why it broke</b></div></div><p class="sw-small">The page's colour</p></div>
<div><div class="sw-v-frame sw-v-frame-page" data-sw-theme="dark"><i class="sw-v-back sw-v-back-grid"></i><div class="sw-v-card"><span class="sw-v-card-kicker">Chapter 1 of 3</span><b class="sw-v-card-head">Why it broke</b></div></div><p class="sw-small">Ink</p></div>
<div><div class="sw-v-frame"><i class="sw-v-back sw-v-back-grid"></i><div class="sw-v-card"><span class="sw-v-card-kicker">Chapter 1 of 3</span><b class="sw-v-card-head">Why it broke</b></div></div><p class="sw-small">The soft grey</p></div>
<div><div class="sw-v-frame sw-v-frame-tall sw-v-frame-page" style="max-width:9rem;margin-inline:auto"><i class="sw-v-back sw-v-back-grid"></i><div class="sw-v-card"><b class="sw-v-card-head">Why it broke</b></div></div><p class="sw-small">Upright: nine by sixteen</p></div>
:::

## Three loops

A loop is the one thing in the system that moves and does not stop. It is allowed here because a waiting screen that is perfectly still looks frozen. Each is slow enough that you notice it has moved, not that it is moving.

::: example two nocode
<div><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-grid sw-v-back-whole sw-v-back-drift"></i></div><p class="sw-small"><b>Drift.</b> <code>sw-v-back-drift</code>. The paper slides up and to the left by one square, and starts again</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-lines sw-v-back-whole sw-v-back-travel"></i></div><p class="sw-small"><b>Travel.</b> <code>sw-v-back-travel</code>. It slides to the left by one square, the way a strip of frames passes</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-plus sw-v-back-whole sw-v-back-breathe"></i></div><p class="sw-small"><b>Breathe.</b> <code>sw-v-back-breathe</code>. Nothing travels. The paper fades to a third and comes back</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-ticks sw-v-back-whole sw-v-back-travel"></i><div class="sw-v-card sw-v-card-middle"><span class="sw-v-card-kicker">Starting soon</span><b class="sw-v-card-head">Naming things before building them</b></div></div><p class="sw-small"><b>With a card over it.</b> The ruler travels along the foot, under the words and clear of them</p></div>
:::

| Loop | Goes on | One cycle | What moves |
| --- | --- | --- | --- |
| Drift | Squared, ruled, hatched, marked | 28 seconds | One square up and one to the left: 120 pixels each way at 1080p |
| Travel | Lined, hatched, the ruler | 28 seconds | One square to the left: 120 pixels at 1080p, a little over 4 a second |
| Breathe | Any of them | 14 seconds for one breath, so two to a cycle | Nothing. The paper goes from full to 30% and back |

The corners do not travel: they mark the edge of the frame, and an edge does not move.

## Why there is no seam

::: art back-loop

::: track 28000
Drift | 0 | 28000
Travel | 0 | 28000
Breathe, out | 0 | 7000 | 14000 | 21000
Breathe, in | 7000 | 14000 | 21000 | 28000
:::

Record one cycle and lay it end to end, and it runs for as long as the stream is late.

| One cycle, in frames | 24 | 25 | 30 | 50 | 60 a second |
| --- | --- | --- | --- | --- | --- |
| Drift or travel, 28 seconds | 672 | 700 | 840 | 1400 | 1680 |
| One breath, 14 seconds | 336 | 350 | 420 | 700 | 840 |

At 29.97 a second, 28 seconds is 839 frames and a sixth of one. Cut on 839: the paper is a fiftieth of a pixel short of where it began, and nobody will find the join.

`--sw-v-back-time` is the length of a cycle. Set it on the back to slow one down. Do not make one faster.

## One on its own, to record

Open this in a window of its own, make the window as wide as the video, and record 28 seconds.

::: page "A waiting screen" 720
<div class="sw-v-frame sw-v-frame-page">
<i class="sw-v-back sw-v-back-grid sw-v-back-drift"></i>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-mark-word">swarnil</span></span>
<div class="sw-v-card">
<span class="sw-v-card-kicker">Starting soon</span>
<b class="sw-v-card-head">Naming things before building them</b>
<i class="sw-v-wait"></i>
<span class="sw-v-card-line">We start on the hour. Get a drink.</span>
</div>
</div>
:::

In a streaming tool, the same page can be a layer by itself: the tool shows it at the size of the stream and the loop runs for as long as the scene is up.

## Light on the machine

A loop changes only where the paper is, or how much of it shows. The lines are painted once and the same picture is moved, so a stream that runs for three hours is not drawing a grid sixty times a second. For a viewer who has asked for less motion there is no loop at all: the paper is there, and it is still.

## Rules

::: do
<div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-grid"></i><div class="sw-v-card"><span class="sw-v-card-kicker">Chapter 2 of 3</span><b class="sw-v-card-head">The part nobody records</b></div></div>
---
Behind words, in a frame with no picture. One paper for all of a video's cards.
:::
::: dont
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><i class="sw-v-back sw-v-back-grid sw-v-back-whole" style="z-index:-1;opacity:.6"></i><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b></span></div></div>
---
A paper over a photograph. Nothing is laid over a picture, and a grid across a face least of all.
:::
::: do
<div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-lines sw-v-back-travel"></i><div class="sw-v-card"><span class="sw-v-card-kicker">Be right back</span><b class="sw-v-card-head">Two minutes</b></div></div>
---
Slow. One square in 28 seconds.
:::
::: dont
<div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-lines sw-v-back-whole sw-v-back-travel" style="--sw-v-back-time:1.2s"></i><div class="sw-v-card"><span class="sw-v-card-kicker">Be right back</span><b class="sw-v-card-head">Two minutes</b></div></div>
---
A paper in a hurry, all the way across, behind the words. Now it is the thing being watched.
:::

- One paper for a video, and the same one for every card in it.
- A loop only where a screen has to wait. A chapter card is up for a second and a half: its paper stands still.
- One loop at a time. Drift and breathe together is two things moving.
- No dots, no shapes floating about, no light sweeping across. A paper is lines.

## Related

- [Titles and cards](/video/titles/): what goes over a back.
- [Live](/video/live/): the three waiting scenes.
- [Ground](/components/ground/): the same papers on a page.
