---
title: Entrances and exits
summary: Ten ways for a thing to arrive and seven for it to leave. A family and a side, said in two classes.
order: 30
css: motion
icon: wand
---

::: play column build left
<ul class="sw-rows sw-stagger" style="width:100%">
<li><a class="sw-row" href="#two-classes" data-ds-play><span class="sw-row-pic"><img src="/assets/photos/canal-town.jpg" alt="A canal between old houses" width="1600" height="1067"></span><span class="sw-row-text"><span class="sw-row-name">A week by the canal</span><span class="sw-row-notes"><span>Travel</span><span>8 min</span></span></span><span class="sw-row-end">14 Oct</span></a></li>
<li><a class="sw-row" href="#two-classes" data-ds-play><span class="sw-row-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="Cliffs over the sea" width="1600" height="1067"></span><span class="sw-row-text"><span class="sw-row-name">The road along the coast</span><span class="sw-row-notes"><span>Travel</span><span>11 min</span></span></span><span class="sw-row-end">2 Oct</span></a></li>
<li><a class="sw-row" href="#two-classes" data-ds-play><span class="sw-row-pic"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook beside a laptop" width="1600" height="1067"></span><span class="sw-row-text"><span class="sw-row-name">Forty parts, one hover</span><span class="sw-row-notes"><span>Build log</span><span>12 min</span></span></span><span class="sw-row-end">20 Aug</span></a></li>
</ul>
:::

Three rows of a list, one beat apart. Pick how they arrive and copy the classes. Two families are not offered here, because neither is for a row: a [pop](#pop) is for one small thing, and a [drawn line](#draw) is for an SVG.

## Two classes

An entrance is a **family** and a **side**. The family says how the thing arrives. The side says where it comes **from**, so `sw-from-left` moves left to right.

```html
<h1 class="sw-in-wipe sw-from-left">Budapest, week one</h1>
```

::: example replay two nocode
<div><p class="sw-h2 sw-in-wipe sw-from-left sw-slow">Budapest, week one</p><p class="sw-small"><code>sw-in-wipe sw-from-left</code></p></div>
<div><p class="sw-h2 sw-in-wipe sw-from-right sw-slow">Budapest, week one</p><p class="sw-small"><code>sw-in-wipe sw-from-right</code></p></div>
:::

An entrance is on the glide curve: it starts fast and takes a long time to settle, which is what makes a thing look placed and not thrown. Two families have a curve of their own. A pop goes a little past its size and back, and a drawn line is eased at both ends, like a pen. See [Curves and lengths](/motion/timing/).

## The ten families

These ten are for anything. An icon has five more of its own and a picture six, with loops for a thing that is waiting, working or live: see [icons that move](/motion/icons/) and [pictures that move](/motion/pictures/). A line of words can arrive [letter by letter](/motion/type/), and a heading can be [written by a pen](/motion/sketch/).

| Family | What happens | Use it for |
| --- | --- | --- |
| `sw-in-fade` | It clears. With a side it also travels a short way: a slide fade | Anything, when in doubt |
| `sw-in-rise` | A short way up, and clear | A section of a page coming into view |
| `sw-in-slide` | It comes out from behind an edge, whole | A title, a bar |
| `sw-in-wipe` | It stays still and an edge crosses it | A line of words, a picture |
| `sw-in-line` | A wipe with the edge drawn | One title per video |
| `sw-in-blur` | It comes into focus. With a side it travels as it does | A quote, a single word |
| `sw-in-scale` | It comes up to its size | A window, a picture opening |
| `sw-in-build` | Its ground opens from one side and what stands on it follows, a beat apart | A bar with words in it: a lower third, a notice, a row |
| `sw-in-pop` | It comes up to its size, a little past it, and back | One small thing: a count, a square, a tick |
| `sw-in-draw` | Each line of an SVG is drawn, a beat apart. What fills a shape clears after its outline | A drawing, a signature, the one icon a moment is about |

### Build

The one entrance that moves the parts of a thing and not only the thing. The ground opens like a wipe, and each child comes in from the same side a beat after the one before. A child with an entrance of its own keeps it.

::: example replay column
<ul class="sw-rows sw-stagger" style="width:100%">
<li><a class="sw-row sw-in-build" href="#two-classes"><span class="sw-row-pic"><img src="/assets/photos/canal-town.jpg" alt="A canal between old houses" width="1600" height="1067"></span><span class="sw-row-text"><span class="sw-row-name">A week by the canal</span><span class="sw-row-notes"><span>Travel</span><span>8 min</span></span></span><span class="sw-row-end">14 Oct</span></a></li>
<li><a class="sw-row sw-in-build" href="#two-classes"><span class="sw-row-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="Cliffs over the sea" width="1600" height="1067"></span><span class="sw-row-text"><span class="sw-row-name">The road along the coast</span><span class="sw-row-notes"><span>Travel</span><span>11 min</span></span></span><span class="sw-row-end">2 Oct</span></a></li>
<li><a class="sw-row sw-in-build" href="#two-classes"><span class="sw-row-pic"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook beside a laptop" width="1600" height="1067"></span><span class="sw-row-text"><span class="sw-row-name">Forty parts, one hover</span><span class="sw-row-notes"><span>Build log</span><span>12 min</span></span></span><span class="sw-row-end">20 Aug</span></a></li>
</ul>
:::

::: track
The row | 0 | 700
Its picture | 200 | 600
Its words | 280 | 680
Its date | 360 | 760
:::

On a [lower third](/video/lower-thirds/) the build is staged further: the square first, the bar opening out of it, then the name, then the line.

### Slide and slide fade

A slide travels its own width and is cut along the edge it comes out of, so it appears from a line and not from thin air. A slide fade, `sw-in-fade` with a side, travels a short way and clears: softer, and the one to use on a page.

::: example replay two nocode
<div><p class="sw-h2 sw-in-slide sw-from-left sw-slow">A flat in two weeks</p><p class="sw-small"><code>sw-in-slide sw-from-left</code></p></div>
<div><p class="sw-h2 sw-in-slide sw-from-bottom sw-slow">A flat in two weeks</p><p class="sw-small"><code>sw-in-slide sw-from-bottom</code></p></div>
<div><aside class="sw-note sw-in-fade sw-from-left" style="width:min(100%,26rem)">{{icon info}}<div><p><strong>Saved.</strong> The next letter goes out on the first of the month.</p></div></aside><p class="sw-small"><code>sw-in-fade sw-from-left</code></p></div>
<div><aside class="sw-note sw-in-fade sw-from-bottom" style="width:min(100%,26rem)">{{icon info}}<div><p><strong>Saved.</strong> The next letter goes out on the first of the month.</p></div></aside><p class="sw-small"><code>sw-in-fade sw-from-bottom</code></p></div>
:::

### Wipe and line

Nothing moves but the edge. Words stay where they will be read, which makes a wipe the calmest way to bring in a sentence. A line is a wipe with its edge drawn in the colour of the words: there on the first frame, gone by the last.

::: example replay two nocode
<div><figure class="sw-figure sw-in-wipe sw-from-left sw-slow" style="width:min(100%,17rem)"><img class="sw-ratio-3x2" src="/assets/photos/coast-cliffs.jpg" alt="Green cliffs falling to the sea" width="1600" height="1067" loading="lazy"></figure><p class="sw-small"><code>sw-in-wipe sw-from-left</code></p></div>
<div><figure class="sw-figure sw-in-wipe sw-from-top sw-slow" style="width:min(100%,17rem)"><img class="sw-ratio-3x2" src="/assets/photos/canal-evening.jpg" alt="A canal at dusk" width="1600" height="1067" loading="lazy"></figure><p class="sw-small"><code>sw-in-wipe sw-from-top</code></p></div>
<div><p class="sw-h2 sw-in-line sw-from-left sw-slow">The first month</p><p class="sw-small"><code>sw-in-line sw-from-left</code></p></div>
<div><p class="sw-h2 sw-in-line sw-from-right sw-slow">The first month</p><p class="sw-small"><code>sw-in-line sw-from-right</code></p></div>
:::

### Blur, scale and rise

::: example replay grid nocode
<div><p class="sw-lead sw-in-blur sw-from-left sw-slow">Nothing left to take away.</p><p class="sw-small"><code>sw-in-blur sw-from-left</code></p></div>
<div><figure class="sw-figure sw-in-scale" style="width:min(100%,17rem)"><img class="sw-ratio-3x2" src="/assets/photos/desk-minimal.jpg" alt="A laptop closed on a desk" width="1600" height="1067" loading="lazy"></figure><p class="sw-small"><code>sw-in-scale</code></p></div>
<div><aside class="sw-note sw-in-rise" style="width:min(100%,26rem)">{{icon info}}<div><p><strong>Saved.</strong> The next letter goes out on the first of the month.</p></div></aside><p class="sw-small"><code>sw-in-rise</code></p></div>
:::

### Pop

It comes up from under half its size, a little past where it lands, and back. It is the one family on the [over curve](/motion/timing/), and it has no side. The little it goes past is a pixel or two, so it only reads on something small with a hard edge.

::: example replay grid nocode
<div><div class="ds-once"><span class="sw-cluster">Comments<span class="sw-count sw-count-ink sw-in-pop">3</span></span></div><p class="sw-small"><code>sw-in-pop</code> on a count</p></div>
<div><div class="ds-once"><span class="sw-mark sw-mark-lg"><span class="sw-mark-tile sw-in-pop">S</span><span class="sw-mark-word sw-in-wipe sw-from-left sw-after-2">swarnil</span></span></div><p class="sw-small">On the square of the mark. The name follows two beats behind</p></div>
<div><div class="ds-once"><span class="sw-tag sw-in-pop">{{icon check 14}}Sent</span></div><p class="sw-small">On a tag that has just become true</p></div>
:::

Never on anything large, and never on words that are being read: a card or a sentence that goes past its place and comes back looks unsure of where it belongs.

### Draw

For an SVG. Each line is drawn the way it was written, one beat after the one before, and what fills a shape clears after its outline. It has no side, because a line already has a direction. [Drawing a line](/motion/drawing/) has all of it: what the HTML needs, icons, charts and how a drawing leaves.

::: example replay two nocode
<div><div class="ds-pen-box"><svg class="sw-icon ds-pen-icon sw-in-draw" viewBox="0 0 24 24" role="img" aria-label="A tick in a ring"><path pathLength="1" d="M12 2a10 10 0 1 1 0 20a10 10 0 1 1 0-20"/><path pathLength="1" d="M7.5 12.5l3 3 6-7"/></svg></div><p class="sw-small"><code>sw-in-draw</code> on the <code>&lt;svg&gt;</code>: the ring, then the tick</p></div>
<div><div class="ds-pen-box"><svg class="ds-pen ds-pen-sign sw-in-draw sw-slow" viewBox="0 0 280 96" role="img" aria-label="A line like a signature, written from left to right, and a stroke under it"><path pathLength="1" d="M14 60C22 34 36 12 44 24C52 38 30 70 26 56C22 40 50 36 58 52C62 62 72 62 78 50C84 38 94 40 92 52C90 62 102 64 108 50C116 30 124 10 132 20C140 32 118 66 128 64C140 62 144 42 156 44C166 46 160 62 172 62C186 62 190 44 204 42C222 40 238 50 266 34"/><path pathLength="1" d="M42 84C100 76 188 76 250 82"/></svg></div><p class="sw-small"><code>sw-in-draw sw-slow</code>: one long line, and the stroke under it a beat later</p></div>
:::

## Tempo

An entrance takes `--sw-time-4` unless told otherwise. Two classes change that, and a knob sets it exactly. A build takes one and three quarter times whatever the tempo is, because it is several moves.

::: example replay column left nocode
<p class="sw-h3 sw-in-wipe sw-quick">sw-quick: a quarter of a second</p>
<p class="sw-h3 sw-in-wipe">The default: four tenths</p>
<p class="sw-h3 sw-in-wipe sw-slow">sw-slow: seven tenths, the video beat</p>
:::

Three more classes change the curve and nothing else. `sw-ease-cross` is even at both ends, for two things changing places. `sw-ease-over` goes a little past and back, for one small thing on a family that does not already have it. `sw-ease-spring` goes past, comes back under and settles, for something playful: a sticker, a like, a letter.

| Knob | What it sets | Default |
| --- | --- | --- |
| `--sw-in-time` | How long the entrance takes | `--sw-time-4` |
| `--sw-in-delay` | How long it waits first | `0s` |
| `--sw-in-ease` | The curve | `--sw-ease-glide` |
| `--sw-in-shift` | How far a fade or a blur travels | `--sw-shift-2` |
| `--sw-in-round` | The corner the opening edge of a build keeps | `0px` |
| `--sw-out-time`, `--sw-out-ease`, `--sw-out-shift` | The same, for an exit | `--sw-time-3`, `--sw-ease-leave`, `--sw-shift-1` |
| `--sw-hold` | How long it stays, when it has both | `4s` |

## One after another

`sw-stagger` on a parent sends its children in one `--sw-beat` apart. Each child still says how it arrives.

::: example replay column left
<ul class="sw-rows sw-stagger" style="width:100%">
<li class="sw-in-fade sw-from-left"><a class="sw-row" href="#two-classes"><span class="sw-row-pic"><img src="/assets/photos/canal-town.jpg" alt="A canal between old houses" width="1600" height="1067"></span><span class="sw-row-text"><span class="sw-row-name">A week by the canal</span><span class="sw-row-notes"><span>Travel</span><span>8 min</span></span></span><span class="sw-row-end">14 Oct</span></a></li>
<li class="sw-in-fade sw-from-left"><a class="sw-row" href="#two-classes"><span class="sw-row-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="Cliffs over the sea" width="1600" height="1067"></span><span class="sw-row-text"><span class="sw-row-name">The road along the coast</span><span class="sw-row-notes"><span>Travel</span><span>11 min</span></span></span><span class="sw-row-end">2 Oct</span></a></li>
<li class="sw-in-fade sw-from-left"><a class="sw-row" href="#two-classes"><span class="sw-row-pic"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook beside a laptop" width="1600" height="1067"></span><span class="sw-row-text"><span class="sw-row-name">Forty parts, one hover</span><span class="sw-row-notes"><span>Build log</span><span>12 min</span></span></span><span class="sw-row-end">20 Aug</span></a></li>
</ul>
:::

To order things that do not share a parent, `sw-after-1` to `sw-after-12` make one thing wait that many beats. Put it on a group and everything inside waits with it. [Sequences](/motion/sequences/) orders a whole frame this way.

## Word by word

`data-sw-split="words"` hands the element's entrance to each word, one beat apart. `letters` does the same for each letter. The script keeps one whole copy of the line for screen readers, so it is still read as a sentence.

::: example replay column left
<p class="sw-h1 sw-in-slide sw-from-bottom" data-sw-split="words">What the move actually cost</p>
<p class="sw-h2 sw-in-blur sw-from-left" data-sw-split="words">Eleven viewings and one question</p>
<p class="sw-h2 sw-in-fade sw-from-bottom" data-sw-split="letters">Budapest</p>
:::

This needs `system.js`. Without it the line arrives whole.

## Leaving

An exit is `sw-out-` and a side it goes **to**. It uses the leaving curve, which starts slowly and ends fast, and it is shorter than an entrance: nobody needs to watch a thing go. Each of these waits a second first.

::: example replay grid nocode
<div><aside class="sw-note sw-out-fade" style="--sw-out-delay:1s;width:min(100%,26rem)">{{icon info}}<div><p><strong>Saved.</strong> The next letter goes out on the first of the month.</p></div></aside><p class="sw-small"><code>sw-out-fade</code></p></div>
<div><aside class="sw-note sw-out-slide sw-to-left" style="--sw-out-delay:1s;width:min(100%,26rem)">{{icon info}}<div><p><strong>Saved.</strong> The next letter goes out on the first of the month.</p></div></aside><p class="sw-small"><code>sw-out-slide sw-to-left</code></p></div>
<div><aside class="sw-note sw-out-wipe sw-to-right" style="--sw-out-delay:1s;width:min(100%,26rem)">{{icon info}}<div><p><strong>Saved.</strong> The next letter goes out on the first of the month.</p></div></aside><p class="sw-small"><code>sw-out-wipe sw-to-right</code></p></div>
<div><aside class="sw-note sw-out-blur" style="--sw-out-delay:1s;width:min(100%,26rem)">{{icon info}}<div><p><strong>Saved.</strong> The next letter goes out on the first of the month.</p></div></aside><p class="sw-small"><code>sw-out-blur</code></p></div>
<div><aside class="sw-note sw-out-scale" style="--sw-out-delay:1s;width:min(100%,26rem)">{{icon info}}<div><p><strong>Saved.</strong> The next letter goes out on the first of the month.</p></div></aside><p class="sw-small"><code>sw-out-scale</code></p></div>
<div><aside class="sw-note sw-out-build" style="--sw-out-delay:1s;width:min(100%,26rem)">{{icon info}}<div><p><strong>Saved.</strong> The next letter goes out on the first of the month.</p></div></aside><p class="sw-small"><code>sw-out-build</code></p></div>
:::

A drawn line leaves with `sw-out-draw`: what fills it goes first, then each line runs back to where it started. It is shown on [Drawing a line](/motion/drawing/).

## Arrive, stay, leave

Put an entrance and an exit on one element and it does all three: in, held for `--sw-hold`, out.

::: example replay
<aside class="sw-note sw-in-build sw-out-build" style="--sw-hold:2s;width:min(100%,26rem)">{{icon info}}<div><p><strong>Saved.</strong> The next letter goes out on the first of the month.</p></div></aside>
:::

```html
<aside class="sw-note sw-in-build sw-out-build" style="--sw-hold: 2s">…</aside>
```

## Waiting to be seen

Add `data-sw-reveal` and the entrance waits, held on its first frame, until the thing has scrolled into view. It needs `system.js`. Without the script the entrance plays when the page arrives, so nothing is ever left hidden.

```html
<section class="sw-in-rise" data-sw-reveal>…</section>
```

## Rules

::: do
One family for one kind of thing. Every lower third in a video is built. Every section of a page rises.
:::
::: dont
A different entrance on every element. Ten families is a vocabulary, not a showreel.
:::
::: do
Bring in what was asked for or what is new. A title, a menu, a section the first time it is seen.
:::
::: dont
An entrance on the bar, the body text, or anything a reader meets on every page. They came to read it, not to watch it arrive.
:::

::: note Less motion
Everything on this page sits inside the reduced-motion guard. A reader who has asked their machine for less motion sees each thing already in place, and a thing with only an exit is simply gone.
:::
