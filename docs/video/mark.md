---
title: Mark and sting
summary: The square with its letter, in the corner for the whole video, and alone in the frame for a second at the start or the end.
group: Over the picture
order: 60
css: sting
icon: stamp
---

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-sting"><span class="sw-v-sting-tile sw-in-wipe sw-from-left sw-slow"><span class="sw-in-slide sw-from-bottom sw-slow sw-after-3">S</span></span><span class="sw-v-sting-word sw-in-slide sw-from-left sw-slow sw-after-5">swarnil</span></div>
</div>
:::

## The mark

The mark is a square with a letter in it, and sometimes the name beside it. It is the same on a page, in a video and on a thumbnail, and it is live text: there is no logo file to keep in step. See [the mark](/components/mark/) for the page's version.

There is no dot, no light and nothing that blinks. The square is the whole of it.

## In the corner

Top right, on the action-safe line, for the whole length of a video. The square alone.

::: example flush
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<span class="sw-v-mark"><span class="sw-v-mark-tile">S</span></span>
</div>
:::

```html
<span class="sw-v-mark"><span class="sw-v-mark-tile">S</span></span>
```

It does not animate. It is there from the first frame after the sting and it goes with the last. It is small on purpose: 68 pixels at 1080p, which is enough to be found and not enough to be watched.

Over footage, use the square alone. It carries its own ground, so it can be read on anything. The name beside it has no ground, so it is for a plain frame only.

::: example 
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<span class="sw-v-mark"><span class="sw-v-mark-tile">S</span></span>
</div>
<div class="sw-v-frame sw-v-frame-page" style="max-width:22rem">
<span class="sw-v-mark"><span class="sw-v-mark-tile">S</span><span class="sw-v-mark-word">swarnil</span></span>
</div>
:::

### When it comes off

- While a card or a sting has the frame.
- On an end screen, where the top right belongs to the platform.
- In a short. The app shows who made it.
- When somebody else's mark is in the shot and the two would sit side by side.

## The sting

A sting is the mark alone in the frame for about a second and a half, at the very start of a video or at the very end. It sits in the middle, because there is nothing else in the frame for it to line up with.

Four of them. Each is built from the entrances on [the motion page](/motion/entrances/), and all four finish on the same still frame. Choose one and use it on every video.

### The square, then the letter

The square is wiped on from the left. The letter rises inside it. The name comes out from behind the square.

::: example flush replay open
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-sting"><span class="sw-v-sting-tile sw-in-wipe sw-from-left sw-slow"><span class="sw-in-slide sw-from-bottom sw-slow sw-after-3">S</span></span><span class="sw-v-sting-word sw-in-slide sw-from-left sw-slow sw-after-5">swarnil</span></div>
</div>
:::

### The name, typed

The square is there on the first frame. The name arrives a letter at a time, a beat apart, as if it were being typed.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-sting"><span class="sw-v-sting-tile">S</span><span class="sw-v-sting-word sw-in-fade sw-quick sw-after-3" data-sw-split="letters">swarnil</span></div>
</div>
:::

### From a line

A hairline is drawn from left to right and opens into the square. The letter rises once it has opened. This entrance belongs to the mark and is used nowhere else: `sw-v-sting-open`.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-sting"><span class="sw-v-sting-tile sw-v-sting-open"><span class="sw-in-slide sw-from-bottom sw-slow sw-after-8">S</span></span></div>
</div>
:::

### The square alone

For a short, or the start of a video that should get going. The square comes up to size and the letter rises. No name.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-sting"><span class="sw-v-sting-tile sw-in-scale sw-slow"><span class="sw-in-slide sw-from-bottom sw-slow sw-after-2">S</span></span></div>
</div>
:::

## Arrive, stay, leave

Add an exit to the whole sting and it does all three. Here it stays one second and clears.

::: example flush replay open
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-sting sw-out-fade" style="--sw-out-delay: 1.8s"><span class="sw-v-sting-tile sw-in-wipe sw-from-left sw-slow"><span class="sw-in-slide sw-from-bottom sw-slow sw-after-3">S</span></span><span class="sw-v-sting-word sw-in-slide sw-from-left sw-slow sw-after-5">swarnil</span></div>
</div>
:::

At the start of a video the sting leaves on a cut to the first shot. At the end it is the last thing, and it fades.

## On ink

The same sting on a dark frame: put `data-sw-theme="dark"` on the frame. The square turns light and the letter dark.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page" data-sw-theme="dark">
<div class="sw-v-sting"><span class="sw-v-sting-tile sw-in-wipe sw-from-left sw-slow"><span class="sw-in-slide sw-from-bottom sw-slow sw-after-3">S</span></span><span class="sw-v-sting-word sw-in-slide sw-from-left sw-slow sw-after-5">swarnil</span></div>
</div>
:::

## How long, and where

| | |
| --- | --- |
| Length | A second and a half in all, and never more than two |
| At the start | After the first shot, not before it. Open on the video, then the sting |
| At the end | The last second and a half, after the end screen's words |
| Sound | None is needed. If there is one, it is one short note, and it is the same every time |
| In a short | The square alone, under a second, or nothing |

A viewer decides in the first five seconds whether to stay. Do not spend two of them on your own name.

## Rules

::: do
The same sting on every video, a second and a half, then the video.
:::
::: dont
A sting that spins, bounces, glows or lands with a flash. The mark is a square. It arrives the way everything else here arrives.
:::

- The letter and the name are text, in the system's own face. Never a picture of them.
- The square keeps its corner: 28% of its side, at every size.
- Nothing is added to the mark: no dot, no line under it, no second colour.
- The corner mark never moves, and it is never larger than the square in a lower third.
