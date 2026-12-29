---
title: Effects
summary: What is done to a picture after it is shot. Grain, a darker edge, the bars of a wider shape, a camera that comes closer on a beat, and four for a joke.
group: Whole frames
order: 61
icon: wand
css: fx
---

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground sw-v-fx-punch" style="--sw-in-delay: 1.6s" src="/assets/owner/talk.jpg" alt="">
<i class="sw-v-fx sw-v-fx-vignette"></i>
<i class="sw-v-fx sw-v-fx-grain"></i>
<i class="sw-v-fx sw-v-fx-bars sw-in-slide sw-slow sw-after-6"></i>
</div>
:::

One picture with three things over it and one thing done to it: a darker edge, a grain that never sits still, two bars that close in, and then the camera comes closer on a beat. Each is one class, and all of it is black, white and grey. There is no picture file behind any of them.

```html
<div class="sw-v-frame">
  <img class="sw-v-ground sw-v-fx-punch" src="talk.jpg" alt="">
  <i class="sw-v-fx sw-v-fx-vignette"></i>
  <i class="sw-v-fx sw-v-fx-grain"></i>
  <i class="sw-v-fx sw-v-fx-bars sw-in-slide"></i>
</div>
```

An effect is one of two things. **A layer** is an element of its own, `sw-v-fx` and the class of its kind, written straight after the ground so that a lower third or a caption is drawn over it. **A move** is a class on the picture itself, and it plays once, when the class is put on.

## Over the picture

::: example replay nocode
<ul class="ds-y-grid ds-y-grid-wide ds-y-grid-two">
<li><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><i class="sw-v-fx sw-v-fx-grain" style="--sw-v-fx-grain: 0.5"></i></div><code class="ds-y-class">sw-v-fx-grain</code><p><b>Grain.</b> Made by the browser, and it changes eight times in under a second</p></li>
<li><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><i class="sw-v-fx sw-v-fx-vignette"></i></div><code class="ds-y-class">sw-v-fx-vignette</code><p><b>A darker edge.</b> The corners fall away and the middle is left alone</p></li>
<li><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/reel.jpg" alt="" loading="lazy"><i class="sw-v-fx sw-v-fx-bars sw-in-slide sw-out-slide" style="--sw-in-delay: 0.6s; --sw-hold: 2s"></i></div><code class="ds-y-class">sw-v-fx-bars sw-in-slide sw-out-slide</code><p><b>Bars.</b> The wider shape closes in from its own edges, stays, and opens</p></li>
<li><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><i class="sw-v-fx sw-v-fx-spot sw-in-scale" style="--sw-v-fx-spot: 4% 27% 34% 43%; --sw-in-delay: 1.4s"></i></div><code class="ds-y-class">sw-v-fx-spot sw-in-scale</code><p><b>A light on one part.</b> Everything else is dimmed, and the light closes down onto it</p></li>
<li><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><i class="sw-v-fx sw-v-fx-flash" style="--sw-in-delay: 2.4s"></i></div><code class="ds-y-class">sw-v-fx-flash</code><p><b>A flash.</b> One white frame, and it clears</p></li>
<li><div class="sw-v-frame sw-v-shade"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><p class="sw-v-fx sw-v-fx-word"><span class="sw-in-stamp" style="--sw-in-delay: 3s">No.</span></p></div><code class="ds-y-class">sw-v-fx-word</code><p><b>One word.</b> As large as a figure, on a picture dimmed for it, and never over the face</p></li>
</ul>
:::

- **Grain** is one square of noise that the browser draws from a line of SVG, tiled, and moved to a new place eight times in seven tenths of a second. It is counted in pixels and not in the frame's unit, because a grain is as small as the screen can draw. `--sw-v-fx-grain` is how strong it is, from 0 to 1.
- **The bars** cut sixteen by nine to 2.39 to 1. `--sw-v-fx-bars` is how tall each one is, in hundredths of the frame's width. They are a layer above the others, and words that must be read stay out from under them.
- **The light** is a part of the frame, written as an inset: `--sw-v-fx-spot: 4% 27% 34% 43%` is the top, the right, the foot and the left.
- **The word** stands low on the left. `--sw-v-fx-x` and `--sw-v-fx-y` move it (`start`, `center`, `end`), and how it arrives is an entrance on the `<span>` inside it.

## What the camera does

Each of these is a class on the ground, and plays once. `sw-after-1` to `sw-after-12` or `--sw-in-delay` makes it wait for its beat.

::: example replay nocode
<ul class="ds-y-grid ds-y-grid-wide ds-y-grid-two">
<li><div class="sw-v-frame"><img class="sw-v-ground sw-v-fx-punch" style="--sw-in-delay: 0.5s" src="/assets/owner/talk.jpg" alt="" loading="lazy"></div><code class="ds-y-class">sw-v-fx-punch</code><p><b>A punch in.</b> Eight hundredths closer at once, and back over one beat</p></li>
<li><div class="sw-v-frame"><img class="sw-v-ground sw-v-fx-bump" style="--sw-in-delay: 1.5s" src="/assets/owner/hero.jpg" alt="" loading="lazy"></div><code class="ds-y-class">sw-v-fx-bump</code><p><b>A bump.</b> The camera takes one knock and comes to rest</p></li>
<li><div class="sw-v-frame"><img class="sw-v-ground sw-v-fx-pull" style="--sw-in-delay: 2.2s" src="/assets/owner/reel.jpg" alt="" loading="lazy"></div><code class="ds-y-class">sw-v-fx-pull</code><p><b>A focus pull.</b> Soft, and then the lens finds it</p></li>
<li><div class="sw-v-frame"><img class="sw-v-ground sw-v-fx-still" style="--sw-in-delay: 3.6s" src="/assets/owner/talk.jpg" alt="" loading="lazy"></div><code class="ds-y-class">sw-v-fx-still</code><p><b>A still.</b> The shutter blinks, and the picture is a print with a white edge</p></li>
</ul>
:::

A punch, a bump and a pull pass and leave the picture as it was. A still stays a still for as long as the class is there.

## For a joke

Four that are meant to be noticed. One in a video is funny.

::: example replay nocode
<ul class="ds-y-grid ds-y-grid-wide ds-y-grid-two">
<li><div class="sw-v-frame"><img class="sw-v-ground sw-v-fx-scratch" style="--sw-in-delay: 0.6s" src="/assets/owner/talk.jpg" alt="" loading="lazy"><p class="sw-v-fx sw-v-fx-word"><span class="sw-in-stamp" style="--sw-in-delay: 1s">Wait.</span></p></div><code class="ds-y-class">sw-v-fx-scratch</code><p><b>The record scratch.</b> It jolts back and forth, stops grey, and one word lands</p></li>
<li><div class="sw-v-frame"><img class="sw-v-ground sw-v-fx-crash" style="--sw-v-ground-at: 57% 35%; --sw-in-delay: 2.4s" src="/assets/owner/talk.jpg" alt="" loading="lazy"></div><code class="ds-y-class">sw-v-fx-crash</code><p><b>The crash zoom.</b> Straight in on the face, a little too far, and a shake</p></li>
<li><div class="sw-v-frame"><img class="sw-v-ground sw-v-fx-think" style="--sw-in-delay: 3.8s" src="/assets/owner/hero.jpg" alt="" loading="lazy"><i class="sw-v-fx sw-v-fx-wait sw-in-fade" style="--sw-v-fx-x: start; --sw-in-delay: 4.2s"></i></div><code class="ds-y-class">sw-v-fx-think sw-v-fx-wait</code><p><b>Thinking.</b> The picture goes grey and soft, and a ring turns beside it</p></li>
<li><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><img class="sw-v-ground sw-v-fx-drop" style="--sw-in-delay: 5.2s" src="/assets/owner/talk.jpg" alt="" loading="lazy"></div><code class="ds-y-class">sw-v-fx-drop</code><p><b>The shrinking exit.</b> It drops to a corner, waits a moment, and falls out of the frame</p></li>
</ul>
:::

- **The crash goes where the face is.** The ground is cropped about a point, `--sw-v-ground-at`, and that is the point the zoom closes on. `--sw-v-fx-crash` is how far in it ends.
- **The scratch dims the picture**, and that is what lets a white word stand on it. The word goes where the face is not.
- **A picture that drops out shows what is under it.** Write the next shot first and the one that leaves after it. `--sw-v-fx-to: -1` sends it to the left.

```html
<div class="sw-v-frame">
  <img class="sw-v-ground sw-v-fx-scratch" src="talk.jpg" alt="">
  <p class="sw-v-fx sw-v-fx-word"><span class="sw-in-stamp sw-after-6">Wait.</span></p>
</div>
```

## With the rest of a frame

The layers go between the picture and what is written over it, so a [lower third](/video/lower-thirds/) keeps its own black and white.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground sw-in-focus sw-slow" src="/assets/owner/talk.jpg" alt="">
<i class="sw-v-fx sw-v-fx-vignette"></i>
<i class="sw-v-fx sw-v-fx-grain"></i>
<div class="sw-v-lower sw-in-build sw-after-12"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
:::

::: do
<div class="sw-v-frame" style="width:min(100%,20rem)"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><i class="sw-v-fx sw-v-fx-grain"></i></div>
---
One look for the whole video, quiet enough to forget, and a move saved for the one beat that earns it.
:::
::: dont
<div class="sw-v-frame" style="width:min(100%,20rem)"><img class="sw-v-ground sw-v-fx-scratch" src="/assets/owner/hero.jpg" alt="" loading="lazy"><i class="sw-v-fx sw-v-fx-vignette"></i><i class="sw-v-fx sw-v-fx-grain" style="--sw-v-fx-grain: 1"></i><i class="sw-v-fx sw-v-fx-bars"></i><i class="sw-v-fx sw-v-fx-spot"></i></div>
---
Everything at once. Each effect says "look here", and five of them say nothing.
:::

## The numbers

| Knob | What it sets | Starts at |
| --- | --- | --- |
| `--sw-v-fx-grain` | How strong the grain is, from 0 to 1 | 0.3 |
| `--sw-v-fx-bars` | The height of each bar, in hundredths of the frame's width | 7.2 |
| `--sw-v-fx-spot` | The part that keeps its light, as an inset | 12% 30% 30% 30% |
| `--sw-v-fx-x`, `--sw-v-fx-y` | Where a word or a ring stands: `start`, `center` or `end` | A word low on the left, a ring in the middle |
| `--sw-v-fx-punch` | How close a punch jumps | 1.08 |
| `--sw-v-fx-crash` | How far in a crash zoom ends | 1.7 |
| `--sw-v-fx-to` | The side a picture drops to: 1 right, -1 left | 1 |

::: note Less motion
Every movement here sits inside the reduced-motion guard. With less motion asked for the grain is still, the bars and the light are simply there, and a punch, a bump, a pull and a flash do not happen. A move that leaves the picture changed (a still, a scratch, a crash, a hold) is that change at once, so nothing is missing from the story. A picture that drops out is gone, and the one under it shows.
:::
