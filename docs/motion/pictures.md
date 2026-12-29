---
title: Pictures that move
summary: How a photograph arrives and leaves, and what a still does while it is looked at. None of it is a wipe.
order: 38
icon: image
css: pictures
---

::: example replay
<div class="ds-y-shapes">
<div><img class="sw-ratio-16x9 ds-y-pic sw-in-develop" src="/assets/photos/canal-evening.jpg" alt="A canal at dusk between two rows of houses, the street lamps already lit" width="1600" height="1067"><p class="sw-small"><code>sw-in-develop</code></p></div>
<div><span class="ds-y-pic ds-y-pic-43"><img class="sw-in-settle sw-after-6" src="/assets/photos/coast-cliffs.jpg" alt="A green cliff dropping into a calm sea under a wide sky" width="1600" height="1067"></span><p class="sw-small"><code>sw-in-settle</code></p></div>
<div><img class="sw-ratio-1x1 ds-y-pic sw-in-focus sw-after-12" src="/assets/photos/film-camera.jpg" alt="An old rangefinder camera resting on piano keys" width="1600" height="1067"><p class="sw-small"><code>sw-in-focus</code></p></div>
</div>
:::

Three shapes, three ways in. The first comes up like a print in its tray, the second starts a little large and comes to rest, and the third is found by the lens. Each is a class on the picture. Press a class on this page to copy it.

```html
<img class="sw-in-develop" src="canal.jpg" alt="A canal at dusk">
```

## Arriving

Six ways in. A picture is the heaviest thing on a page, so it moves less than a word does and takes longer over it.

::: example replay nocode
<ul class="ds-y-grid ds-y-grid-wide">
<li><span class="sw-ratio-16x9 ds-y-pic"><img class="sw-in-develop" src="/assets/photos/valley.jpg" alt="A river running between tall pines, with a granite cliff behind them" width="1600" height="1067" loading="lazy"></span><code class="ds-y-class">sw-in-develop</code><p><b>A print.</b> Pale and soft, then grey, then its colour</p></li>
<li><span class="sw-ratio-16x9 ds-y-pic"><img class="sw-in-settle" style="--sw-in-delay: 0.7s" src="/assets/photos/mountain-road.jpg" alt="A road curving round a cliff above a green valley" width="1600" height="1067" loading="lazy"></span><code class="ds-y-class">sw-in-settle</code><p><b>Settling.</b> A little large, and it comes to rest inside its own edge</p></li>
<li><span class="sw-ratio-16x9 ds-y-pic"><img class="sw-in-slit" style="--sw-in-delay: 1.4s" src="/assets/photos/santorini.jpg" alt="White houses and a windmill on a hillside above the sea" width="1600" height="1067" loading="lazy"></span><code class="ds-y-class">sw-in-slit</code><p><b>From a line.</b> It opens from its middle, and the line has no hard edge</p></li>
<li><span class="sw-ratio-16x9 ds-y-pic"><img class="sw-in-focus" style="--sw-in-delay: 2.1s" src="/assets/photos/hands-camera.jpg" alt="Two hands holding a small camera by its strap" width="1600" height="1067" loading="lazy"></span><code class="ds-y-class">sw-in-focus</code><p><b>Into focus.</b> There from the start, soft, and then sharp</p></li>
<li><figure class="sw-figure sw-in-lift" style="--sw-in-delay: 2.8s"><img class="sw-ratio-16x9" src="/assets/photos/harbour-boat.jpg" alt="A wooden sailing boat tied up in a harbour" width="1600" height="1067" loading="lazy"><figcaption>A wooden boat, tied up for the night.</figcaption></figure><code class="ds-y-class">sw-in-lift</code><p><b>With its caption.</b> The picture rises and the words follow a beat behind</p></li>
<li><ul class="ds-y-sheet sw-in-sheet" style="--sw-at: 3.5s"><li><img src="/assets/photos/canal-town.jpg" alt="A canal with small boats moored under old gabled houses" width="1600" height="1067" loading="lazy"></li><li><img src="/assets/photos/alley.jpg" alt="A narrow cobbled alley between two walls" width="1600" height="1067" loading="lazy"></li><li><img src="/assets/photos/street-laundry.jpg" alt="Washing hung on lines across a street between red houses" width="1600" height="1067" loading="lazy"></li><li><img src="/assets/photos/city-bench.jpg" alt="A person on a bench looking across the water at a city skyline" width="1600" height="1067" loading="lazy"></li><li><img src="/assets/photos/city-sunset.jpg" alt="A city of towers beside the water, seen from above at sunset" width="1600" height="1067" loading="lazy"></li><li><img src="/assets/photos/coast-cliffs.jpg" alt="Cliffs dropping into the sea, a road cut along them" width="1600" height="1067" loading="lazy"></li></ul><code class="ds-y-class">sw-in-sheet</code><p><b>A contact sheet.</b> A set, each one developing after the one before</p></li>
</ul>
:::

The first four go on the picture. `sw-in-lift` goes on the figure or the card, and `sw-in-sheet` on whatever holds the set.

```html
<figure class="sw-figure sw-in-lift">
  <img class="sw-ratio-16x9" src="boat.jpg" alt="A wooden sailing boat tied up in a harbour">
  <figcaption>A wooden boat, tied up for the night.</figcaption>
</figure>
```

- **A settle cuts itself.** The picture is larger than its place for a moment, and it is cut to its own edge the whole time, so nothing round it moves and it needs no box. In a figure or a gallery it knows its corners. Anywhere else a picture with round corners says so: `--sw-in-round`.
- **A slit is a line across the middle.** With `sw-from-left` or `sw-from-right` the line is upright, and the picture opens sideways.
- **They take a pace and a wait.** `sw-slow`, `sw-quick`, `sw-after-1` to `sw-after-12` and `data-sw-reveal`, like any other [entrance](/motion/entrances/).

### A set

A gallery whose list has `sw-in-sheet`. Each picture waits two beats for the one before it.

::: example replay
<figure class="sw-gallery sw-gallery-4">
<ul class="sw-in-sheet">
<li><img src="/assets/photos/canal-town.jpg" alt="A canal with small boats moored under old gabled houses" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/alley.jpg" alt="A narrow cobbled alley between two walls" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/street-laundry.jpg" alt="Washing hung on lines across a street between red houses" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/city-bench.jpg" alt="A person on a bench looking across the water at a city skyline" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/santorini.jpg" alt="White houses stepping down a hillside to the sea" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/coast-cliffs.jpg" alt="Cliffs dropping into the sea, a road cut along them" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/valley.jpg" alt="A river valley with pines on both banks and granite cliffs behind" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/harbour-boat.jpg" alt="A small boat tied up in a harbour" width="1600" height="1067" loading="lazy"></li>
</ul>
</figure>
:::

## Leaving

Four of them have a way out, and it is the way in the other way round. With both classes a picture arrives, stays for `--sw-hold` and leaves. What held it keeps its shape, so the page does not jump.

::: example replay nocode
<ul class="ds-y-grid ds-y-grid-wide ds-y-grid-two">
<li><span class="sw-ratio-16x9 ds-y-pic"><img class="sw-in-develop sw-out-develop" style="--sw-hold: 1.4s" src="/assets/photos/valley.jpg" alt="A river valley with pines and granite cliffs" width="1600" height="1067" loading="lazy"></span><code class="ds-y-class">sw-in-develop sw-out-develop</code><p>It loses its colour, goes pale and is gone</p></li>
<li><span class="sw-ratio-16x9 ds-y-pic"><img class="sw-in-settle sw-out-settle" style="--sw-in-delay: 0.5s; --sw-hold: 1.4s" src="/assets/photos/mountain-road.jpg" alt="A road curving along a cliff above a green valley" width="1600" height="1067" loading="lazy"></span><code class="ds-y-class">sw-in-settle sw-out-settle</code><p>It comes closer again as it clears</p></li>
<li><span class="sw-ratio-16x9 ds-y-pic"><img class="sw-in-slit sw-out-slit" style="--sw-in-delay: 1s; --sw-hold: 1.4s" src="/assets/photos/santorini.jpg" alt="White houses on a hillside above the sea" width="1600" height="1067" loading="lazy"></span><code class="ds-y-class">sw-in-slit sw-out-slit</code><p>It closes to its line, and the line goes</p></li>
<li><span class="sw-ratio-16x9 ds-y-pic"><img class="sw-in-focus sw-out-focus" style="--sw-in-delay: 1.5s; --sw-hold: 1.4s" src="/assets/photos/hands-camera.jpg" alt="Two hands holding a small camera" width="1600" height="1067" loading="lazy"></span><code class="ds-y-class">sw-in-focus sw-out-focus</code><p>The lens lets go of it</p></li>
</ul>
:::

## A still that keeps moving

Four loops for a picture that is looked at for a while: the top of a page, a still held on video, a portrait beside a name. They are slow enough that nobody sees them start.

::: example nocode
<ul class="ds-y-grid ds-y-grid-wide ds-y-grid-two">
<li><span class="sw-ratio-16x9 ds-y-pic"><img class="sw-loop-drift sw-to-left" src="/assets/photos/coast-cliffs.jpg" alt="Green cliffs falling to the sea in evening light" width="1600" height="1067" loading="lazy"></span><code class="ds-y-class">sw-loop-drift sw-to-left</code><p><b>A drift.</b> It comes closer and travels toward a side, and goes back the way it came, so it never jumps</p></li>
<li><span class="sw-ratio-16x9 ds-y-pic sw-loop-depth" style="--sw-loop-at: 57% 40%"><img src="/assets/owner/talk.jpg" alt="" width="1280" height="720" loading="lazy"><img src="/assets/owner/talk-cut.webp" alt="Swarnil in a street, looking into the camera" width="1280" height="720" loading="lazy"></span><code class="ds-y-class">sw-loop-depth</code><p><b>Depth.</b> The person comes closer a little faster than the street behind</p></li>
<li><span class="sw-ratio-16x9 ds-y-pic sw-loop-stack"><img src="/assets/photos/canal-evening.jpg" alt="A canal at dusk with lights on the water" width="1600" height="1067" loading="lazy"><img src="/assets/photos/canal-town.jpg" alt="A canal between old houses, early in the day" width="1600" height="1067" loading="lazy"><img src="/assets/photos/harbour-boat.jpg" alt="A wooden sailing boat moored in a harbour" width="1600" height="1067" loading="lazy"></span><code class="ds-y-class">sw-loop-stack</code><p><b>A stack.</b> Two, three or four stills that cross over in turn</p></li>
<li><span class="sw-ratio-1x1 ds-y-pic ds-y-pic-face"><img class="sw-loop-breathe" src="/assets/owner/me.jpg" alt="Swarnil" width="480" height="480" loading="lazy"></span><code class="ds-y-class">sw-loop-breathe</code><p><b>Breathing.</b> A portrait, a very little larger and back</p></li>
</ul>
:::

- **A drift is given a side**: `sw-to-left`, `sw-to-right`, `sw-to-top` or `sw-to-bottom`. With none it only comes closer. What holds it cuts it, so the holder needs a shape: a `sw-ratio-` class, a card's picture, a video frame.
- **Depth is two pictures that line up**: the whole one, and then its subject cut out of it, in one box. Both grow from one point, the subject a little more, so the picture's own copy of the subject never shows round the edge. `--sw-loop-at` is that point: put it on the subject.
- **A stack is its first still** until it moves, and with less motion asked for that is all it shows. So the first one is the one that matters.
- **`--sw-loop-time`** is one whole round, for any of them.

```html
<span class="sw-ratio-16x9 sw-loop-depth" style="--sw-loop-at: 57% 40%">
  <img src="talk.jpg" alt="">
  <img src="talk-cut.webp" alt="Swarnil in a street, looking into the camera">
</span>
```

### Arrive, then drift

An entrance and a loop on one picture are two classes. The loop starts when the entrance is done.

::: example replay
<figure class="sw-figure" style="width:min(100%,34rem)">
<span class="sw-ratio-16x9 ds-y-pic"><img class="sw-in-develop sw-loop-drift sw-to-right" src="/assets/photos/city-sunset.jpg" alt="A city of towers beside the water, seen from above at sunset" width="1600" height="1067" loading="lazy"></span>
<figcaption>The city from above, an hour before dark.</figcaption>
</figure>
:::

## Under the pointer

Two for a picture that is the whole of a link: a still in a gallery, a still that opens a video. A [card](/components/card/) answers on its name and leaves its picture alone, and these do not change that.

::: example nocode
<ul class="ds-y-grid ds-y-grid-wide ds-y-grid-two">
<li><a class="sw-ratio-16x9 ds-y-pic sw-fx-near" href="#under-the-pointer"><img src="/assets/photos/desk-coffee.jpg" alt="A laptop, a notebook and a cup of coffee on a wooden desk" width="1600" height="1067" loading="lazy"></a><code class="ds-y-class">sw-fx-near</code><p><b>Nearer.</b> The picture comes a little closer inside its shape</p></li>
<li><a class="sw-ratio-16x9 ds-y-pic sw-fx-wake" href="#under-the-pointer"><img class="sw-loop-drift sw-to-top" style="--sw-loop-time: 6s" src="/assets/photos/street-laundry.jpg" alt="Washing strung between two houses across a quiet street" width="1600" height="1067" loading="lazy"></a><code class="ds-y-class">sw-fx-wake</code><p><b>Waking.</b> A loop that holds until the pointer or the keyboard is on it</p></li>
</ul>
:::

## In a video frame

The same classes on the [ground](/video/frame/) of a frame. A still that is on screen for ten seconds should not be still.

::: example replay nocode
<ul class="ds-y-grid ds-y-grid-wide">
<li><div class="sw-v-frame"><img class="sw-v-ground sw-in-focus sw-slow" src="/assets/owner/hero.jpg" alt=""></div><code class="ds-y-class">sw-in-focus sw-slow</code><p>The shot is found, slowly</p></li>
<li><div class="sw-v-frame"><img class="sw-v-ground sw-in-develop sw-loop-drift sw-to-right" style="--sw-in-delay: 0.8s" src="/assets/photos/mountain-road.jpg" alt=""></div><code class="ds-y-class">sw-in-develop sw-loop-drift</code><p>A still that comes up and then drifts</p></li>
<li><div class="sw-v-frame"><div class="sw-loop-depth" style="--sw-loop-at: 57% 40%"><img src="/assets/owner/talk.jpg" alt=""><img src="/assets/owner/talk-cut.webp" alt=""></div></div><code class="ds-y-class">sw-loop-depth</code><p>A cut-out over its own picture, as the ground</p></li>
</ul>
:::

More that is done to a whole frame is on [Effects](/video/effects/).

## What is not here

::: do
<span class="sw-ratio-16x9 ds-y-pic" style="width:min(100%,16rem)"><img class="sw-in-develop" src="/assets/photos/desk-minimal.jpg" alt="A closed laptop and a pair of glasses on a wooden desk" width="1600" height="1067" loading="lazy"></span>
---
One way in for the pictures of a page, and the same one each time.
:::
::: dont
<ul class="ds-y-sheet" style="width:min(100%,16rem)"><li><img class="sw-in-slit" src="/assets/photos/desk-minimal.jpg" alt="" width="1600" height="1067" loading="lazy"></li><li><img class="sw-in-settle" src="/assets/photos/desk-cafe.jpg" alt="" width="1600" height="1067" loading="lazy"></li><li><img class="sw-in-focus" src="/assets/photos/desk-hands.jpg" alt="" width="1600" height="1067" loading="lazy"></li></ul>
---
A different entrance on every picture. It reads as a slide show from another decade.
:::

No blinds, no checkerboard, no circle that opens, nothing that spins or flips, and no hard edge that crosses the picture. A picture here changes the way a photograph does: in its light, its focus and its distance.

## The classes

| Class | What it does | Goes on |
| --- | --- | --- |
| `sw-in-develop`, `sw-out-develop` | Pale and soft, then grey, then its colour. Out is the same backwards | The picture |
| `sw-in-settle`, `sw-out-settle` | A little large, and it comes to rest, cut to its own edge | The picture |
| `sw-in-slit`, `sw-out-slit` | Opens from a soft line across its middle. A side makes the line upright | The picture |
| `sw-in-focus`, `sw-out-focus` | Soft, then sharp | The picture |
| `sw-in-lift` | The picture rises, and what is under it follows a beat behind | A figure or a card |
| `sw-in-sheet` | Each picture develops after the one before | What holds a set |
| `sw-loop-drift` | A slow move across a still, toward the side it is given | The picture, in a holder with a shape |
| `sw-loop-breathe` | A very little larger and back | A portrait |
| `sw-loop-stack` | Two, three or four stills cross over in turn | A box of stills |
| `sw-loop-depth` | The subject comes closer faster than what is behind | A box of a picture and its cut-out |
| `sw-fx-near` | The picture comes closer under the pointer | What holds the picture |
| `sw-fx-wake` | A loop inside it holds until the pointer or the keyboard is on it | What holds the picture |

::: note Less motion
Every animation here sits inside the reduced-motion guard. A reader who asked for less motion sees every picture whole and still, a stack shows its first still, and a picture under the pointer stays where it is.
:::
