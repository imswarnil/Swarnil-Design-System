---
title: The opener
summary: The first two or three seconds of a video. A few hard cuts, each a handful of frames, and then the title or the mark lands.
group: Whole frames
order: 38
css: open
icon: play
---

::: example flush replay
<div class="sw-v-frame">
<div class="sw-v-open sw-v-open-shots">
<img class="sw-v-open-cut" src="/assets/photos/alley.jpg" alt="">
<img class="sw-v-open-cut" src="/assets/photos/canal-evening.jpg" alt="">
<img class="sw-v-open-cut" src="/assets/owner/talk.jpg" alt="">
<img class="sw-v-open-cut" src="/assets/photos/mountain-road.jpg" alt="">
<img class="sw-v-open-cut" src="/assets/photos/santorini.jpg" alt="">
<div class="sw-v-open-end sw-v-shade">
<img class="sw-v-ground" src="/assets/photos/coast-cliffs.jpg" alt="">
<div class="sw-v-card sw-v-card-media">
<span class="sw-v-card-kicker sw-in-fade">A video about a trip</span>
<b class="sw-v-card-title sw-in-slide sw-from-bottom sw-slow sw-after-2" data-sw-split="words">The slow road south</b>
</div>
</div>
</div>
</div>
:::

::: track 2500
Five shots `6 frames each` | 0 | 190 | 200 | 390 | 400 | 590 | 600 | 790 | 800 | 990
The last shot settles `30 to 72` | 1000 | 2400
The small line `30 to 42` | 1000 | 1400
The title, word by word `35 to 63` | 1160 | 2100
Still `to 75` | 2100 | 2500
:::

Five photographs, six frames each, every one already moving when it is cut to. The sixth is the shot the video starts on: it is a little large, it settles, and the title lands on it.

::: example nocode
<div class="ds-s-board">
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/alley.jpg" alt="" loading="lazy"></div><p class="sw-small"><b>0 to 6</b> Pushed in</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/canal-evening.jpg" alt="" loading="lazy"></div><p class="sw-small"><b>6 to 12</b> Drifting left</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"></div><p class="sw-small"><b>12 to 18</b> Pushed in</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/mountain-road.jpg" alt="" loading="lazy"></div><p class="sw-small"><b>18 to 24</b> Drifting left</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/santorini.jpg" alt="" loading="lazy"></div><p class="sw-small"><b>24 to 30</b> Pushed in</p></div>
<div><div class="sw-v-frame sw-v-shade"><img class="sw-v-ground" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy"><div class="sw-v-card sw-v-card-media"><span class="sw-v-card-kicker">A video about a trip</span><b class="sw-v-card-title">The slow road south</b></div></div><p class="sw-small"><b>30 on.</b> Settles, and stays</p></div>
</div>
:::

## How it is written

An opener is one element in the frame. Its children are the cuts, in the order they are seen, and its last child is the end: what the opener stops on. There is no script. A cut knows its turn from where it stands among the others.

```html
<div class="sw-v-frame">
  <div class="sw-v-open sw-v-open-shots">
    <img class="sw-v-open-cut" src="one.jpg" alt="">
    <img class="sw-v-open-cut" src="two.jpg" alt="">
    <img class="sw-v-open-cut" src="three.jpg" alt="">
    <img class="sw-v-open-cut" src="four.jpg" alt="">
    <div class="sw-v-open-end sw-v-shade">
      <img class="sw-v-ground" src="first-shot.jpg" alt="">
      <div class="sw-v-card sw-v-card-media">
        <b class="sw-v-card-title sw-in-slide sw-from-bottom sw-slow">The slow road south</b>
      </div>
    </div>
  </div>
</div>
```

- `sw-v-open` is the opener, with one of `sw-v-open-shots`, `-words`, `-split` or `-count`.
- `sw-v-open-cut` is a cut: a picture, a word or a figure. Three to six of them, eight at most.
- `sw-v-open-end` is the end. It holds a [card](/video/titles/) or a [sting](/video/stings/), and whatever is in it arrives with the entrances of [the motion page](/motion/entrances/), counted from the moment it is cut to.
- `--sw-v-open-cut` is how long a cut is: six frames for photographs, nine for words and pieces, twelve for a figure. On the opener, `--sw-v-open-cut: var(--sw-time-4)` makes any of them twelve.

With less motion asked for there are no cuts. The end is what is there.

## Words

One word to a cut, as large as the frame takes, on the page's colour and on ink by turns. The words stand low on the left, on the line the title lands on, so the eye is already there.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-open sw-v-open-words">
<b class="sw-v-open-cut">Eleven</b>
<b class="sw-v-open-cut">viewings</b>
<b class="sw-v-open-cut">one</b>
<b class="sw-v-open-cut">question</b>
<div class="sw-v-open-end">
<div class="sw-v-card">
<span class="sw-v-card-kicker sw-in-fade">A video about moving</span>
<b class="sw-v-card-title sw-in-slide sw-from-bottom sw-slow sw-after-2" data-sw-split="words">What the move actually cost</b>
<span class="sw-v-card-line sw-in-fade sw-from-bottom sw-after-8">Eleven viewings, one question, and the receipts.</span>
</div>
</div>
</div>
</div>
:::

::: track 2500
Four words `9 frames each` | 0 | 290 | 300 | 590 | 600 | 890 | 900 | 1190
The small line `36 to 48` | 1200 | 1600
The title, word by word `41 to 71` | 1360 | 2380
The line under it `55 to 67` | 1840 | 2240
Still `to 75` | 2380 | 2500
:::

The words are the title's own, or the line under it, cut into pieces. Each is a little large when it is cut to and has settled by the time it is cut from.

## A split frame

The frame in four pieces, with the page's colour between them. They are put in one at a time, nine frames apart, and they stay. The last piece is the title.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-open sw-v-open-split">
<img class="sw-v-open-cut" src="/assets/photos/canal-town.jpg" alt="">
<img class="sw-v-open-cut" src="/assets/photos/street-laundry.jpg" alt="">
<img class="sw-v-open-cut" src="/assets/owner/talk.jpg" alt="">
<div class="sw-v-open-end"><small class="sw-in-fade">A video about a trip</small><span class="sw-in-fade sw-from-bottom sw-after-2">Small towns, slowly</span></div>
</div>
</div>
:::

::: track 2000
The first piece `0 to 12` | 0 | 400
The second `9 to 21` | 300 | 700
The third `18 to 30` | 600 | 1000
The title's piece `27 to 39` | 900 | 1300
Its words `27 to 44` | 900 | 1460
Still `to 60` | 1460 | 2000
:::

Each piece comes up to its size in its own place: from 92%, over twelve frames. Nothing crosses the frame and nothing moves once it is in.

## A count

Three figures, twelve frames each, in the middle of the frame. Then the frame turns to ink and the title lands.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-open sw-v-open-count">
<b class="sw-v-open-cut">3</b>
<b class="sw-v-open-cut">2</b>
<b class="sw-v-open-cut">1</b>
<div class="sw-v-open-end sw-flip">
<div class="sw-v-card">
<span class="sw-v-card-kicker sw-in-fade">A video about moving</span>
<b class="sw-v-card-title sw-in-slide sw-from-bottom sw-slow sw-after-2" data-sw-split="words">Three things to ask first</b>
<span class="sw-v-card-line sw-in-fade sw-from-bottom sw-after-8">Before the viewing, at the door, and after.</span>
</div>
</div>
</div>
</div>
:::

::: track 2500
Three figures `12 frames each` | 0 | 390 | 400 | 790 | 800 | 1190
The small line `36 to 48` | 1200 | 1600
The title, word by word `41 to 71` | 1360 | 2380
The line under it `55 to 67` | 1840 | 2240
Still `to 75` | 2380 | 2500
:::

A figure is cut to a fifth larger than it stays, and settles. Count down to something: the three things the title names, or the three parts of the video.

## Into the mark

The same five cuts, and the end is [a sting](/video/stings/). Any of them can stand there. This is the build.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-open sw-v-open-shots">
<img class="sw-v-open-cut" src="/assets/photos/camera-street.jpg" alt="">
<img class="sw-v-open-cut" src="/assets/photos/film-camera.jpg" alt="">
<img class="sw-v-open-cut" src="/assets/photos/hands-camera.jpg" alt="">
<img class="sw-v-open-cut" src="/assets/photos/desk-hands.jpg" alt="">
<img class="sw-v-open-cut" src="/assets/photos/coffee-brew.jpg" alt="">
<div class="sw-v-open-end">
<div class="sw-v-sting sw-v-sting-build"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-sting-word">swarnil</span></div>
</div>
</div>
</div>
:::

::: track 2500
Five shots `6 frames each` | 0 | 190 | 200 | 390 | 400 | 590 | 600 | 790 | 800 | 990
The square lands `30 to 42` | 1000 | 1400
The bar opens `35 to 51` | 1160 | 1700
The face comes in `30 to 72` | 1000 | 2400
Still `to 75` | 2400 | 2500
:::

## Upright

The same openers, in a short. A word is set smaller, because it has half the width, and the pieces of a split are stacked.

::: example replay grid nocode
<div><div class="sw-v-frame sw-v-frame-tall sw-v-frame-page" style="max-width:13rem"><div class="sw-v-open sw-v-open-words"><b class="sw-v-open-cut">Eleven</b><b class="sw-v-open-cut">viewings</b><b class="sw-v-open-cut">one</b><b class="sw-v-open-cut">question</b><div class="sw-v-open-end"><div class="sw-v-card"><b class="sw-v-card-head sw-in-slide sw-from-bottom sw-slow" data-sw-split="words">What the move actually cost</b></div></div></div></div><p class="sw-small"><b>Words.</b> Nine frames each, then the title</p></div>
<div><div class="sw-v-frame sw-v-frame-tall sw-v-frame-page" style="max-width:13rem"><div class="sw-v-open sw-v-open-split"><img class="sw-v-open-cut" src="/assets/photos/canal-town.jpg" alt=""><img class="sw-v-open-cut" src="/assets/photos/street-laundry.jpg" alt=""><img class="sw-v-open-cut" src="/assets/photos/alley.jpg" alt=""><div class="sw-v-open-end"><span class="sw-in-fade sw-from-bottom sw-after-2">Small towns, slowly</span></div></div></div><p class="sw-small"><b>A split.</b> One across the top, two under it, the title last</p></div>
<div><div class="sw-v-frame sw-v-frame-tall sw-v-frame-page" style="max-width:13rem"><div class="sw-v-open sw-v-open-count"><b class="sw-v-open-cut">3</b><b class="sw-v-open-cut">2</b><b class="sw-v-open-cut">1</b><div class="sw-v-open-end sw-flip"><div class="sw-v-sting sw-v-sting-pop"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span></div></div></div></div><p class="sw-small"><b>A count, into the square.</b> In a short the mark is the square alone</p></div>
:::

## For an editor

Every cut is a cut: no dissolve, no dip, nothing between two of them. What moves is inside the cut.

::: raw
<ul class="ds-s-pick">
<li><b>Photographs</b><span>6 frames a cut</span><p>Pushed in from 103%, at 7% in nine frames, or held at 108% and drifting left, at 3% of the frame in nine. One speed, and the two take turns. Then the last shot, from 108%, settling over 42 frames on glide.</p></li>
<li><b>Words</b><span>9 frames a cut</span><p>Each from 105% to its size, on glide. Then a title card.</p></li>
<li><b>A split</b><span>9 frames apart</span><p>Each piece from 92% to its size over 12 frames, on glide. The fourth piece is the title.</p></li>
<li><b>A count</b><span>12 frames a cut</span><p>Each figure from 120% to its size, on glide. Then a title card, on ink.</p></li>
</ul>
:::

The whole opener is 30 to 36 frames of cuts and about a second of landing. Lengths in other frame rates are on [the numbers page](/video/numbers/).

## Rules

::: do
<div class="sw-v-frame sw-v-frame-page"><div class="sw-v-open sw-v-open-words"><b class="sw-v-open-cut" style="visibility:visible">viewings</b></div></div>
---
One word to a cut. Nine frames is long enough to read one word, and no more.
:::
::: dont
<div class="sw-v-frame sw-v-frame-page"><div class="sw-v-open sw-v-open-words"><b class="sw-v-open-cut" style="visibility:visible;font-size:var(--sw-v-size-title);line-height:1;white-space:normal">Eleven viewings, one question, and every receipt I kept</b></div></div>
---
A sentence in a cut. Nobody reads eight words in a third of a second. A sentence is a [card](/video/titles/), and it stays.
:::

- Three to six cuts, then the end. Under three seconds in all: the viewer came for the video.
- A cut is never under six frames. Shorter than that it is a flicker, and nobody saw what was in it.
- Words on ink and on the page's colour by turns are a frame that flashes. Keep those cuts to nine frames or longer, and stop at four.
- A cut is a cut. Nothing fades, slides or wipes between two of them.
- The end is the calm part. One title or one mark, arriving the way it arrives everywhere else.
- The title that lands is the title under the video, or a shorter cut of it. Never a different one.
- One opener for a series. The first three seconds are how somebody knows which video this is.
