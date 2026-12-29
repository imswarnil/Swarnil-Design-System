---
title: Transitions
summary: How one shot becomes the next. A cut, nearly always. Then one family of changes, made from what a video here already has: a straight edge, the square, the bar, the page's colour.
group: Whole frames
order: 70
css: sheet
icon: cut
---

::: example replay two nocode
<div><div class="sw-v-frame"><div class="sw-v-cut" style="--sw-at: 1s">
<img class="sw-v-shot" src="/assets/photos/canal-evening.jpg" alt="" loading="lazy">
<img class="sw-v-shot sw-in-fade" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy" style="--sw-in-time: 0.001s">
</div></div><p class="sw-small"><b>A cut.</b> One shot ends and the next begins. Nearly always this</p></div>
<div><div class="sw-v-frame"><div class="sw-v-cut" style="--sw-at: 1.8s">
<img class="sw-v-shot" src="/assets/photos/canal-evening.jpg" alt="" loading="lazy">
<i class="sw-v-sheet sw-v-sheet-square sw-in-wipe sw-out-wipe" style="--sw-hold: 0.3s"></i>
<img class="sw-v-shot sw-v-shot-under sw-in-fade" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy">
</div></div><p class="sw-small"><b>The square.</b> The mark in its corner grows until it is the frame. For a new part</p></div>
:::

## A cut is the default

A cut needs no class, it costs no time, and nobody watching notices it. That is what it is for. A video of ten minutes might have forty cuts and two or three of anything else. If every change is a transition, none of them means anything.

::: track 600 minutes
Cuts | 12 | 13 | 26 | 27 | 41 | 42 | 55 | 56 | 70 | 71 | 84 | 85 | 99 | 100 | 113 | 114 | 128 | 129 | 142 | 143 | 157 | 158 | 171 | 172 | 186 | 187 | 200 | 201 | 215 | 216 | 229 | 230 | 244 | 245 | 258 | 259 | 273 | 274 | 287 | 288 | 302 | 303 | 316 | 317 | 331 | 332 | 345 | 346 | 360 | 361 | 374 | 375 | 389 | 390 | 403 | 404 | 418 | 419 | 432 | 433 | 447 | 448 | 461 | 462 | 476 | 477 | 490 | 491 | 505 | 506 | 519 | 520 | 534 | 535 | 548 | 549 | 563 | 564 | 577 | 578
The square, at a new part | 150 | 152 | 400 | 402
A cross-fade, once | 290 | 292
:::

## Which one

Use a cut unless one of these is true.

| Something has changed | Use | Why that one |
| --- | --- | --- |
| Nothing but the shot | A cut | It is not a change the viewer needs telling about |
| The cut lands on a sound | A cut on a beat | The picture answers the sound, and nothing crosses the frame |
| Time has passed, or the place is different | A cross-fade | Two pictures seen through each other say "later" |
| A part has ended | A dip | A full stop. The frame is empty for a moment |
| A new part starts | The square, or the sheet | The frame is covered, so what comes next starts clean |
| A chapter was just named in a lower third | The bar | The line that named it becomes the card that starts it |
| The next shot follows on from this one | A push | The two are side by side: the next step, the next place |
| The next shot is a closer look at this one | A slide over | One thing is laid on another, and the first is still under it |
| Two things are being compared | A reveal, with the rule | Neither picture moves. Only the edge between them does |
| The shots are slow and the mood shifts | A blur through | Nothing has an edge at all |

## One family

Each change, caught half way.

::: art cut-beat cut-fade cut-dip cut-blur
::: art cut-reveal cut-rule cut-push cut-apart
::: art cut-over cut-sheet cut-square cut-bar

They are built the same way, so the changes in a video look like they belong to each other.

- Each takes **one video beat**, `--sw-time-5`, seven tenths of a second.
- A shot that arrives over another moves on **the glide curve**: most of the way there almost at once, then settling. One scene replacing another, with nothing left of the first, moves on **the even curve**, `--sw-ease-cross`: the same at both ends, which is how a change between two pictures should feel.
- An edge is **straight**, and upright or level. There is one of it.
- The only shapes that cross the frame are the two a video here already has: **the square** of the mark and **the bar** of a lower third.
- Nothing is cut into strips. Nothing turns, flips, zooms through or shatters.

The two shots go in a `sw-v-cut`. The second one in the markup is the shot you end on, and it carries an entrance from [the motion page](/motion/entrances/). `--sw-at` on the cut says when the change happens.

```html
<div class="sw-v-frame">
  <div class="sw-v-cut" style="--sw-at: 1s">
    <img class="sw-v-shot" src="first.jpg" alt="">
    <img class="sw-v-shot sw-in-fade sw-ease-cross" src="second.jpg" alt="">
  </div>
</div>
```

## The next shot arrives

Changes with nothing across the picture. Press **Replay**: they go one after another.

::: example replay two nocode
<div><div class="sw-v-frame"><div class="sw-v-cut" style="--sw-at: 0.8s">
<img class="sw-v-shot" src="/assets/photos/desk-hands.jpg" alt="" loading="lazy">
<img class="sw-v-shot sw-v-shot-land" src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy">
</div></div><p class="sw-small"><b>A cut on a beat.</b> A cut, and the next shot is there a little large and settles for one beat. For a cut that lands on a sound: <code>sw-v-shot-land</code></p></div>
<div><div class="sw-v-frame"><div class="sw-v-cut" style="--sw-at: 1.6s">
<img class="sw-v-shot" src="/assets/photos/canal-evening.jpg" alt="" loading="lazy">
<img class="sw-v-shot sw-in-fade sw-ease-cross" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy">
</div></div><p class="sw-small"><b>Cross-fade.</b> For time passing, and anything gentle. <code>sw-ease-cross</code> makes it even at both ends</p></div>
<div><div class="sw-v-frame"><div class="sw-v-cut" style="--sw-at: 2.4s">
<img class="sw-v-shot" src="/assets/photos/canal-evening.jpg" alt="" loading="lazy">
<i class="sw-v-sheet sw-v-sheet-page sw-in-fade sw-out-fade"></i>
<img class="sw-v-shot sw-v-shot-under sw-in-fade" src="/assets/photos/city-sunset.jpg" alt="" loading="lazy">
</div></div><p class="sw-small"><b>Dip.</b> To the page's colour and back on the next shot. A full stop: the end of a part, before a card. Without <code>sw-v-sheet-page</code> it dips to ink, which is the one to end on</p></div>
<div><div class="sw-v-frame"><div class="sw-v-cut" style="--sw-at: 3.4s">
<img class="sw-v-shot sw-v-shot-soften" src="/assets/photos/mountain-road.jpg" alt="" loading="lazy">
<img class="sw-v-shot sw-in-blur" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy">
</div></div><p class="sw-small"><b>Blur through.</b> The shot you are leaving goes soft while the next comes into focus. For slow footage: a walk, a view, the end of a day</p></div>
:::

## One direction

A shot that moves across the frame goes one way, in a straight line, once. Use the direction the video is already travelling in: if the last thing on screen moved to the left, so does the next shot.

::: example replay two nocode
<div><div class="sw-v-frame"><div class="sw-v-cut" style="--sw-at: 0.8s">
<img class="sw-v-shot" src="/assets/photos/canal-evening.jpg" alt="" loading="lazy">
<img class="sw-v-shot sw-in-wipe sw-from-left" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy">
</div></div><p class="sw-small"><b>Reveal.</b> The next shot is uncovered from one side behind a straight edge, and neither picture moves</p></div>
<div><div class="sw-v-frame"><div class="sw-v-cut" style="--sw-at: 1.6s">
<img class="sw-v-shot" src="/assets/photos/desk-coffee.jpg" alt="" loading="lazy">
<img class="sw-v-shot sw-in-wipe sw-from-left" src="/assets/photos/desk-cafe.jpg" alt="" loading="lazy">
<i class="sw-v-sheet sw-v-sheet-rule sw-in-slide sw-from-left"></i>
</div></div><p class="sw-small"><b>The rule.</b> A reveal with one upright hairline on its edge, so the eye has something to follow. For before and after, this and that: <code>sw-v-sheet-rule</code></p></div>
<div><div class="sw-v-frame"><div class="sw-v-cut" style="--sw-at: 2.4s">
<img class="sw-v-shot sw-out-slide sw-to-left" src="/assets/photos/desk-hands.jpg" alt="" loading="lazy">
<img class="sw-v-shot sw-in-slide sw-from-right" src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy">
</div></div><p class="sw-small"><b>Push.</b> The next shot pushes the other out, both at the same speed. It says the two are side by side</p></div>
<div><div class="sw-v-frame"><div class="sw-v-cut" style="--sw-at: 3.2s">
<img class="sw-v-shot sw-out-slide sw-to-top" src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy">
<img class="sw-v-shot sw-in-slide sw-from-bottom" src="/assets/photos/desk-minimal.jpg" alt="" loading="lazy">
</div></div><p class="sw-small"><b>Push up.</b> For moving on down a list or a page</p></div>
<div><div class="sw-v-frame"><div class="sw-v-cut sw-v-cut-apart" style="--sw-at: 4s">
<img class="sw-v-shot sw-out-slide sw-to-left" src="/assets/photos/alley.jpg" alt="" loading="lazy">
<img class="sw-v-shot sw-in-slide sw-from-right" src="/assets/photos/street-laundry.jpg" alt="" loading="lazy">
</div></div><p class="sw-small"><b>Push apart.</b> A push with the page showing between the two shots, like two prints slid along a table. For a run of pictures: <code>sw-v-cut-apart</code> on the cut</p></div>
<div><div class="sw-v-frame"><div class="sw-v-cut" style="--sw-at: 4.8s">
<img class="sw-v-shot" src="/assets/photos/desk-minimal.jpg" alt="" loading="lazy">
<img class="sw-v-shot sw-in-slide sw-from-right" src="/assets/photos/film-camera.jpg" alt="" loading="lazy">
</div></div><p class="sw-small"><b>Slide over.</b> The next shot slides in over the one before, which stays where it is. The first shot has no exit</p></div>
:::

## The sheet

One sheet of ink crosses the frame behind a straight edge. The cut happens underneath it while the frame is covered, and the sheet carries on out of the other side.

::: track 1200
The sheet covers | 0 | 400
Shut, and the cut happens | 400 | 500
The sheet clears | 500 | 1200
:::

Three things in the cut: the first shot, the sheet, and the second shot with `sw-v-shot-under`, which makes it appear only once the sheet has covered the frame. `--sw-hold` on the sheet is how long it stays shut: a tenth of a second with nothing on it, half a second with the mark.

::: example replay two nocode
<div><div class="sw-v-frame"><div class="sw-v-cut" style="--sw-at: 0.8s">
<img class="sw-v-shot" src="/assets/photos/canal-evening.jpg" alt="" loading="lazy">
<i class="sw-v-sheet sw-in-slide sw-from-left sw-out-slide sw-to-right"></i>
<img class="sw-v-shot sw-v-shot-under sw-in-fade" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy">
</div></div><p class="sw-small"><b>Left to right.</b> For the start of a new part</p></div>
<div><div class="sw-v-frame"><div class="sw-v-cut" style="--sw-at: 2s">
<img class="sw-v-shot" src="/assets/photos/canal-town.jpg" alt="" loading="lazy">
<i class="sw-v-sheet sw-v-sheet-page sw-in-slide sw-from-right sw-out-slide sw-to-left"></i>
<img class="sw-v-shot sw-v-shot-under sw-in-fade" src="/assets/photos/desk-minimal.jpg" alt="" loading="lazy">
</div></div><p class="sw-small"><b>A light sheet, right to left.</b> <code>sw-v-sheet-page</code>: the page's colour. Lighter on the eye between two bright shots</p></div>
:::

```html
<div class="sw-v-cut" style="--sw-at: 1s">
  <img class="sw-v-shot" src="first.jpg" alt="">
  <i class="sw-v-sheet sw-in-slide sw-from-left sw-out-slide sw-to-right"></i>
  <img class="sw-v-shot sw-v-shot-under sw-in-fade" src="second.jpg" alt="">
</div>
```

## The square

The sheet starts as [the mark](/video/mark/) in its corner, grows until it is the frame, and goes back to being the mark. It is the one change here that could belong to nobody else, so it is the one to use where a video divides into parts.

::: example replay two nocode
<div><div class="sw-v-frame"><div class="sw-v-cut" style="--sw-at: 0.8s">
<img class="sw-v-shot" src="/assets/photos/canal-evening.jpg" alt="" loading="lazy">
<i class="sw-v-sheet sw-v-sheet-square sw-in-wipe sw-out-wipe" style="--sw-hold: 0.3s"></i>
<img class="sw-v-shot sw-v-shot-under sw-in-fade" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy">
</div></div><p class="sw-small"><b>The square.</b> Out of the corner and back into it: <code>sw-v-sheet-square</code></p></div>
<div><div class="sw-v-frame"><div class="sw-v-cut" style="--sw-at: 2.6s">
<img class="sw-v-shot" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<i class="sw-v-sheet sw-v-sheet-square sw-in-wipe sw-out-wipe" style="--sw-hold: 0.6s"><span class="sw-v-sting-tile sw-in-scale sw-after-3">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span></i>
<img class="sw-v-shot sw-v-shot-under sw-in-fade" src="/assets/owner/talk.jpg" alt="" loading="lazy">
</div></div><p class="sw-small"><b>Carrying the face.</b> For the top of a video, or between two long parts. Once or twice in a video and no more</p></div>
:::

::: track 1500
The square grows | 0 | 400
Shut, and the cut happens | 400 | 700
It goes back to the corner | 700 | 1400
:::

```html
<div class="sw-v-cut" style="--sw-at: 1s">
  <img class="sw-v-shot" src="first.jpg" alt="">
  <i class="sw-v-sheet sw-v-sheet-square sw-in-wipe sw-out-wipe"></i>
  <img class="sw-v-shot sw-v-shot-under sw-in-fade" src="second.jpg" alt="">
</div>
```

Leave the corner mark out of the two shots while the square is moving, and put it back on the frame after: the square is the mark for that second.

## The bar

A lower third names the next part. Then its bar opens until it is the frame, and the frame is the card for that part. The bar and the card are the page's colour, so one becomes the other with no join.

::: example flush replay
<div class="sw-v-frame"><div class="sw-v-cut" style="--sw-at: 2.6s">
<img class="sw-v-shot" src="/assets/photos/desk-hands.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-in-build" style="--sw-in-delay: 0.5s"><span class="sw-v-lower-tile sw-v-lower-tile-no">02</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">The part nobody records</b><small class="sw-v-lower-line">Chapter 2 of 3</small></span></div>
<div class="sw-v-sheet sw-v-sheet-bar sw-in-wipe" style="--sw-v-bar: calc(40 * var(--sw-v))"><div class="sw-v-card"><b class="sw-v-card-no sw-in-slide sw-from-bottom sw-slow" style="--sw-in-delay: 3s">02</b><span class="sw-v-card-kicker sw-in-fade sw-slow" style="--sw-in-delay: 3.1s">Chapter 2 of 3</span><b class="sw-v-card-title sw-in-rise sw-slow" style="--sw-in-delay: 3.2s">The part nobody records</b></div></div>
</div></div>
:::

::: track 4000
The lower third is built | 500 | 1250
It is read | 1250 | 2600
The bar opens into the card | 2600 | 3000
The card's words | 3100 | 3800
:::

```html
<div class="sw-v-cut" style="--sw-at: 2.6s">
  <img class="sw-v-shot" src="shot.jpg" alt="">
  <div class="sw-v-lower sw-in-build">…</div>
  <div class="sw-v-sheet sw-v-sheet-bar sw-in-wipe" style="--sw-v-bar: calc(40 * var(--sw-v))">
    <div class="sw-v-card">…</div>
  </div>
</div>
```

`--sw-v-bar` on the sheet is how long the bar was, in the frame's own unit, a hundredth of the frame's width: this one is 40 across, which is 768 pixels at 1080p. With nothing said it is 31, the length of a bar with a short name. Add `sw-out-fade` and the sheet clears again to a shot under it.

## For an editor

Everything above, as numbers. Frames are counted at 30 a second; the curves are on [the numbers page](/video/numbers/).

| Change | Seconds | Frames | Curve | Also set |
| --- | --- | --- | --- | --- |
| Cut | 0 | 0 | none | |
| Cut on a beat | 0.7 | 21 | glide | The next shot starts 4.5% large and settles |
| Cross-fade | 0.7 | 21 | even | |
| Dip | 0.4, 0.1 shut, 0.7 | 12, 3, 21 | glide | To the page's colour, or to ink at the end |
| Blur through | 0.7 | 21 | glide in, even out | The first shot goes soft as the next comes into focus |
| Reveal | 0.7 | 21 | glide | A straight edge, and neither picture moves |
| The rule | 0.7 | 21 | glide | A line on the edge, 2 px at 1080p |
| Push | 0.7 | 21 | glide | Both shots move, the same way |
| Push up | 0.7 | 21 | glide | Both shots move, upward |
| Push apart | 0.7 | 21 | glide | A gap of 48 px between the two shots |
| Slide over | 0.7 | 21 | glide | Only the next shot moves |
| Sheet | 0.4, 0.1 shut, 0.7 | 12, 3, 21 | glide | The page's colour crosses, in one side and out the other |
| The square | 0.4, 0.3 shut, 0.7 | 12, 9, 21 | even | From a square of 68 px, 54 down and 96 in from the top right |
| The bar | 0.4 | 12 | even | From the bar of the lower third, at the size it was |

### On a page

The same list as classes. The first shot is in the cut already; the classes go on the shot that follows it and, for some, on a sheet between the two.

| Change | On the next shot | Also in the cut |
| --- | --- | --- |
| Cut | nothing | |
| Cut on a beat | `sw-v-shot-land` | |
| Cross-fade | `sw-in-fade` `sw-ease-cross` | |
| Dip | `sw-v-shot-under` `sw-in-fade` | A sheet: `sw-v-sheet` `sw-v-sheet-page` `sw-in-fade` `sw-out-fade` |
| Blur through | `sw-in-blur` | `sw-v-shot-soften` on the first shot |
| Reveal | `sw-in-wipe` `sw-from-left` | |
| The rule | `sw-in-wipe` `sw-from-left` | After it: `sw-v-sheet` `sw-v-sheet-rule` `sw-in-slide` `sw-from-left` |
| Push | `sw-in-slide` `sw-from-right` | `sw-out-slide` `sw-to-left` on the first shot |
| Push up | `sw-in-slide` `sw-from-bottom` | `sw-out-slide` `sw-to-top` on the first shot |
| Push apart | `sw-in-slide` `sw-from-right` | `sw-out-slide` `sw-to-left` on the first shot, and `sw-v-cut-apart` on the cut |
| Slide over | `sw-in-slide` `sw-from-right` | |
| Sheet | `sw-v-shot-under` `sw-in-fade` | A sheet: `sw-v-sheet` `sw-in-slide` `sw-from-left` `sw-out-slide` `sw-to-right` |
| The square | `sw-v-shot-under` `sw-in-fade` | A sheet: `sw-v-sheet` `sw-v-sheet-square` `sw-in-wipe` `sw-out-wipe` |
| The bar | none: the sheet is the card | After the lower third: `sw-v-sheet` `sw-v-sheet-bar` `sw-in-wipe` |

## What a change is never

::: art no-blinds no-iris no-spin

These belong to another decade. None of them is in the stylesheet, and none should be rebuilt in an editor.

::: do
{{art cut-square}}
---
One shape the video already owns, one straight edge, one direction.
:::
::: dont
{{art no-blinds}}
---
A frame cut into strips that turn or slide one after another. A circle that opens. A page that curls. A shot that spins away.
:::

## Sound

A change is heard as well as seen. Let the sound of the next shot start a few frames before its picture, and a cut stops feeling like a cut. That does more than any transition on this page.

## Rules

::: do
A cut. Then, where something has really changed, one of these, the same one each time.
:::
::: dont
A different transition at every change. The viewer starts waiting for the next one and stops watching the video.
:::

- One way of dividing a video into parts. If parts are divided by the square, they are all divided by the square.
- A change is never longer than a beat, and a sheet never stays shut longer than half a second, or a little more with the face on it.
- A shot crosses the frame in one direction. It never comes back the way it went, and two shots never cross each other.
- Nothing on this page is used inside a sentence. Cut on the breath.
- For a viewer who has asked for less motion, on a page, every one of these is a cut.
