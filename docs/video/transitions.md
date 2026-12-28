---
title: Transitions
summary: How one shot becomes the next. A cut, nearly always. Then one small family: a fade, a push, a blur, and a single sheet with a straight edge.
group: Whole frames
order: 70
css: sheet
icon: cut
---

::: example flush replay
<div class="sw-v-frame">
<div class="sw-v-cut" style="--sw-at: 1s">
<img class="sw-v-shot" src="/assets/photos/canal-evening.jpg" alt="" loading="lazy">
<i class="sw-v-sheet sw-in-slide sw-from-left sw-out-slide sw-to-right"></i>
<img class="sw-v-shot sw-v-shot-under sw-in-fade" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy">
</div>
</div>
:::

## A cut is the default

A cut is one shot ending and the next beginning, with nothing between them. It needs no class, it costs no time, and nobody watching notices it. That is what it is for.

::: example 
<div class="sw-v-frame" style="max-width:22rem"><img class="sw-v-ground" src="/assets/photos/canal-evening.jpg" alt="" loading="lazy"></div>
<div class="sw-v-frame" style="max-width:22rem"><img class="sw-v-ground" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy"></div>
:::

Use a cut unless one of these is true.

| Something has changed | Use |
| --- | --- |
| Time has passed, or the place is different | A cross-fade, or a dip |
| A new part of the video starts | The sheet |
| The next shot follows on from this one, sideways or downwards | A push |
| The mood shifts and the shots are slow | A blur through |
| None of the above | A cut |

A video of ten minutes might have forty cuts and two or three of anything else. If every change is a transition, none of them means anything.

## One family

Everything below is built the same way, so the changes in a video look like they belong to each other.

- Each takes **one video beat**, `--sw-time-5`, seven tenths of a second.
- Each moves on **the glide curve**: it is most of the way there almost at once and spends the rest settling.
- An edge is **straight**, and upright or level. There is one of it.
- Nothing is cut into strips. Nothing turns, flips, zooms through or shatters.

The two shots go in a `sw-v-cut`. The second one in the markup is the shot you end on, and it carries an entrance from [the motion page](/motion/entrances/). `--sw-at` on the cut says when the change happens.

```html
<div class="sw-v-frame">
  <div class="sw-v-cut" style="--sw-at: 1s">
    <img class="sw-v-shot" src="first.jpg" alt="">
    <img class="sw-v-shot sw-in-fade" src="second.jpg" alt="">
  </div>
</div>
```

Each stage below waits a second on the first shot and then changes. Press **Replay** to see it again.

## Cross-fade

The next shot clears over the one before. For time passing, and for anything gentle. `sw-ease-cross` makes it even at both ends, which is how a fade between two pictures should feel.

::: example flush replay open
<div class="sw-v-frame">
<div class="sw-v-cut" style="--sw-at: 1s">
<img class="sw-v-shot" src="/assets/photos/canal-evening.jpg" alt="" loading="lazy">
<img class="sw-v-shot sw-in-fade sw-ease-cross" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy">
</div>
</div>
:::

## The sheet, left to right

One sheet of ink crosses the frame behind a straight edge. The cut happens underneath it while the frame is covered, and the sheet carries on out of the other side. For the start of a new part.

::: example flush replay open
<div class="sw-v-frame">
<div class="sw-v-cut" style="--sw-at: 1s">
<img class="sw-v-shot" src="/assets/photos/canal-evening.jpg" alt="" loading="lazy">
<i class="sw-v-sheet sw-in-slide sw-from-left sw-out-slide sw-to-right"></i>
<img class="sw-v-shot sw-v-shot-under sw-in-fade" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy">
</div>
</div>
:::

Three things in the cut: the first shot, the sheet, and the second shot with `sw-v-shot-under`, which makes it appear only once the sheet has covered the frame.

## The sheet, right to left

The same sheet the other way. Use the direction the video is travelling in: if the last thing on screen moved to the left, so does the sheet.

::: example flush replay
<div class="sw-v-frame">
<div class="sw-v-cut" style="--sw-at: 1s">
<img class="sw-v-shot" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy">
<i class="sw-v-sheet sw-in-slide sw-from-right sw-out-slide sw-to-left"></i>
<img class="sw-v-shot sw-v-shot-under sw-in-fade" src="/assets/photos/mountain-road.jpg" alt="" loading="lazy">
</div>
</div>
:::

## A light sheet

`sw-v-sheet-page` makes the sheet white, or whatever the page's colour is. It is lighter on the eye between two bright shots.

::: example flush replay
<div class="sw-v-frame">
<div class="sw-v-cut" style="--sw-at: 1s">
<img class="sw-v-shot" src="/assets/photos/canal-town.jpg" alt="" loading="lazy">
<i class="sw-v-sheet sw-v-sheet-page sw-in-slide sw-from-left sw-out-slide sw-to-right"></i>
<img class="sw-v-shot sw-v-shot-under sw-in-fade" src="/assets/photos/desk-minimal.jpg" alt="" loading="lazy">
</div>
</div>
:::

## The sheet, carrying the mark

The sheet can hold the mark as it crosses. This is the change for the top of a video or between two long parts, once or twice in a video and no more.

::: example flush replay
<div class="sw-v-frame">
<div class="sw-v-cut" style="--sw-at: 1s">
<img class="sw-v-shot" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<i class="sw-v-sheet sw-in-slide sw-from-left sw-out-slide sw-to-right" style="--sw-hold: 0.5s"><span class="sw-v-sting-tile sw-in-scale sw-after-3">S</span></i>
<img class="sw-v-shot sw-v-shot-under sw-in-fade" src="/assets/owner/talk.jpg" alt="" loading="lazy">
</div>
</div>
:::

`--sw-hold` on the sheet is how long it stays shut. A tenth of a second with nothing on it; half a second with the mark.

## Reveal

No sheet. The next shot is uncovered from one side behind a straight edge, and neither picture moves.

::: example flush replay open
<div class="sw-v-frame">
<div class="sw-v-cut" style="--sw-at: 1s">
<img class="sw-v-shot" src="/assets/photos/canal-evening.jpg" alt="" loading="lazy">
<img class="sw-v-shot sw-in-wipe sw-from-left" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy">
</div>
</div>
:::

## Push

The next shot comes in from one side and pushes the other out, both at the same speed. It says the two shots are side by side: the next step, the next place along.

::: example flush replay open
<div class="sw-v-frame">
<div class="sw-v-cut" style="--sw-at: 1s">
<img class="sw-v-shot sw-out-slide sw-to-left" src="/assets/photos/desk-hands.jpg" alt="" loading="lazy">
<img class="sw-v-shot sw-in-slide sw-from-right" src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy">
</div>
</div>
:::

Upwards, for moving on down a list or a page:

::: example flush replay
<div class="sw-v-frame">
<div class="sw-v-cut" style="--sw-at: 1s">
<img class="sw-v-shot sw-out-slide sw-to-top" src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy">
<img class="sw-v-shot sw-in-slide sw-from-bottom" src="/assets/photos/desk-minimal.jpg" alt="" loading="lazy">
</div>
</div>
:::

## Blur through

The shot you are leaving goes soft while the next comes into focus over it. For slow footage: a walk, a view, the end of a day.

::: example flush replay open
<div class="sw-v-frame">
<div class="sw-v-cut" style="--sw-at: 1s">
<img class="sw-v-shot sw-v-shot-soften" src="/assets/photos/mountain-road.jpg" alt="" loading="lazy">
<img class="sw-v-shot sw-in-blur" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy">
</div>
</div>
:::

## Dip

The frame goes to the page's colour and comes back on the next shot. It is a full stop: the end of a part, before a card, at the very end of the video.

::: example flush replay open
<div class="sw-v-frame">
<div class="sw-v-cut" style="--sw-at: 1s">
<img class="sw-v-shot" src="/assets/photos/canal-evening.jpg" alt="" loading="lazy">
<i class="sw-v-sheet sw-v-sheet-page sw-in-fade sw-out-fade"></i>
<img class="sw-v-shot sw-v-shot-under sw-in-fade" src="/assets/photos/city-sunset.jpg" alt="" loading="lazy">
</div>
</div>
:::

Without `sw-v-sheet-page` it dips to ink, which is the one to end on.

## All of them

| Change | On the next shot | Also in the cut |
| --- | --- | --- |
| Cut | nothing | |
| Cross-fade | `sw-in-fade sw-ease-cross` | |
| Reveal | `sw-in-wipe sw-from-left` | |
| Push | `sw-in-slide sw-from-right` | `sw-out-slide sw-to-left` on the first shot |
| Push up | `sw-in-slide sw-from-bottom` | `sw-out-slide sw-to-top` on the first shot |
| Blur through | `sw-in-blur` | `sw-v-shot-soften` on the first shot |
| Sheet | `sw-v-shot-under sw-in-fade` | `sw-v-sheet sw-in-slide sw-from-left sw-out-slide sw-to-right` between them |
| Dip | `sw-v-shot-under sw-in-fade` | `sw-v-sheet sw-v-sheet-page sw-in-fade sw-out-fade` between them |

## Sound

A change is heard as well as seen. Let the sound of the next shot start a few frames before its picture, and a cut stops feeling like a cut. That does more than any transition on this page.

## Rules

::: do
A cut. Then, where something has really changed, one of these, the same one each time.
:::
::: dont
A different transition at every change. The viewer starts waiting for the next one and stops watching the video.
:::
::: do
One sheet, one straight edge, one direction.
:::
::: dont
A frame cut into strips that turn or slide one after another. A circle that opens. A page that curls. A shot that spins away. These belong to another decade, and each one says the editor was bored.
:::

- One family of change in a video. If parts are divided by the sheet, they are all divided by the sheet.
- A change is never longer than a beat, and a sheet never stays shut longer than half a second.
- Nothing on this page is used inside a sentence. Cut on the breath.
- For a viewer who has asked for less motion, on a page, every one of these is a cut.
