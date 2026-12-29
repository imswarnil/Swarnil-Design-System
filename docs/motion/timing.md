---
title: Curves and lengths
summary: Five lengths of time, six curves, one beat and one hold. Every movement in the system is made from these.
order: 20
icon: spline
---

A movement takes one of five lengths of time. The bar under each crosses in that length: point at a row to race it again.

::: times

There is no sixth, and nobody types a number of milliseconds into a part. Why so short: an answer that takes longer than a fifth of a second stops feeling like the thing you touched. Only an entrance may take longer, because an entrance is meant to be seen.

## Six curves

A curve says how the time is spent: where a movement is fast and where it is slow. Each graph runs from the start, bottom left, to the end, top right, and the square under it moves on that curve.

::: curves

Five of them, drawn as where a thing is at each tenth of its time. Marks close together mean it is moving slowly there. Three of them are for arriving:

::: art strobe-glide strobe-arrive strobe-over

One is for changing places and one is for leaving:

::: art strobe-cross strobe-leave

### The curve to know

`--sw-ease-glide` is the one every entrance uses, on a page and on video. It is in position almost at once and you watch it come to rest, which is why a lower third on this curve looks placed and not thrown.

::: example replay two nocode
<div><span class="ds-thing sw-in-fade sw-from-left sw-slow">On the glide curve</span><p class="sw-small"><b>Do.</b> An entrance: there at once, then settling</p></div>
<div><span class="ds-thing sw-in-fade sw-from-left sw-slow sw-ease-cross">On the crossing curve</span><p class="sw-small"><b>Do not.</b> The same length, and the eye waits for it to get going</p></div>
:::

The crossing curve is right when two things change places, because neither should look as if it is leading. It is also the curve of a pen: [a line being drawn](/motion/drawing/) starts and stops gently.

### The fifth curve

`--sw-ease-over` is the only curve that goes past where it lands. It is there by a little under half its time, a tenth of the way too far soon after, and back by the end. On a square that comes up to size that is three pixels or so: enough for the eye to catch a thing landing, and not enough to call a bounce.

It is for **one small thing that wants one look**: a tick, a square, a count. The system uses it in four places and nowhere else: a [pop](/motion/entrances/#pop), the tick in a [tick box](/components/checkbox/), the mark before the words of a [toast](/components/toast/), and a [count that went up](/motion/once/#count). `sw-ease-over` puts it on another entrance.

::: example replay two nocode
<div><div class="ds-once"><span class="sw-mark sw-mark-lg"><span class="sw-mark-tile sw-in-pop">S</span></span></div><p class="sw-small"><b>Do.</b> One small thing with a hard edge. It lands, and you see it land</p></div>
<div><div class="ds-once"><aside class="sw-note sw-in-fade sw-from-left sw-ease-over" style="width:min(100%,24rem)">{{icon info}}<div><p><strong>Saved.</strong> The next letter goes out on the first of the month.</p></div></aside></div><p class="sw-small"><b>Do not.</b> Words, on something wide. It goes past its place and comes back, and looks unsure of where it belongs</p></div>
:::

- **Never on anything large.** A card, a window, a section, a picture.
- **Never on words that are being read.** A sentence should arrive where it will be read and stay there.
- **Never on video for a whole bar.** The square of a lower third may land on it. The bar and the name may not: on a wide frame a bar that goes past its place reads as a wobble.
- **Never on an exit.** Nothing goes past on its way out, and `sw-ease-over` changes the entrance only.

### The sixth curve

`--sw-ease-spring` is a spring: it goes past where it lands, comes back a little under it, and is still. It is the best known movement on a phone, where a thing let go of settles like something with weight. It is written as a list of points (`linear()`), because four numbers cannot go past a place twice.

::: example replay two nocode
<div><div class="ds-once"><span class="sw-mark sw-mark-lg"><span class="sw-mark-tile sw-in-pop sw-ease-spring sw-slow">S</span></span></div><p class="sw-small"><b>Do.</b> One thing with weight, let go of: a square, a sticker, a like, a face</p></div>
<div><div class="ds-once"><p class="sw-h3 sw-in-rise sw-ease-spring sw-slow" style="margin:0">A heading that bounces</p></div><p class="sw-small"><b>Do not.</b> A heading, a row, a card. The ordinary parts of a page arrive and stay</p></div>
:::

- **`--sw-ease-over` or the spring?** Over goes past once and is for a small thing on a page that should be noticed and no more. The spring goes past and back and reads as play: use it where play is meant, mostly [on video](/video/asks/) and for [letters](/motion/type/) and [icons](/motion/icons/).
- **Give it time.** A spring needs `--sw-time-4` or `--sw-time-5` to be seen: in a fifth of a second it is a twitch.
- **Never on an exit, and never on something read.**

## Which one for what

| If it is | Length | Curve |
| --- | --- | --- |
| A ground under the pointer, a press | `--sw-time-2` | `--sw-ease` |
| A colour or a ground changing with no travel | `--sw-time-1` or `--sw-time-2` | `--sw-ease` |
| A menu, a tooltip, a fold opening | `--sw-time-3` | `--sw-ease` |
| A window opening, a picture opening | `--sw-time-4` | `--sw-ease-glide` |
| A section rising into view | `--sw-time-4` | `--sw-ease` |
| A title or a line of words arriving | `--sw-time-4` | `--sw-ease-glide` |
| Anything arriving on video | `--sw-time-5` | `--sw-ease-glide` |
| A build, on a page or on video | One and three quarter times its length | `--sw-ease-glide` |
| Anything leaving | `--sw-time-3` (video: `--sw-time-4`) | `--sw-ease-leave` |
| Two things changing places: a cross-fade, a push | the length of the slower one | `--sw-ease-cross` |
| A line being drawn | `--sw-time-4` | `--sw-ease-cross` |
| One small thing landing: a tick, a square, a count | `--sw-time-3` or `--sw-time-4` | `--sw-ease-over` |
| Something playful landing: a sticker, a like, a letter | `--sw-time-4` or `--sw-time-5` | `--sw-ease-spring` |
| A thing asking for one look: a nudge, a shake, a pulse | `--sw-time-4` (a pulse: `--sw-time-5`) | See [Once](/motion/once/) |

Leaving is always shorter than arriving. Nobody needs to watch a thing go.

## The beat

When several things arrive in a row, each starts one `--sw-beat` after the one before: eight hundredths of a second. Long enough to read as "one, then the next", short enough that six things are all in place within a second.

::: example replay column left nocode
<ul class="sw-stagger" style="display:grid;gap:.5rem">
<li class="ds-thing sw-in-fade sw-from-left">One</li>
<li class="ds-thing sw-in-fade sw-from-left">A beat later</li>
<li class="ds-thing sw-in-fade sw-from-left">Another beat</li>
<li class="ds-thing sw-in-fade sw-from-left">And another</li>
</ul>
:::

::: track 800
One | 0 | 400
A beat later | 80 | 480
Another beat | 160 | 560
And another | 240 | 640
:::

The beat is also the unit for ordering by hand: `sw-after-3` starts a thing three beats late. See [Sequences](/motion/sequences/).

## The hold

On video a thing arrives, stays and leaves. How long it stays is `--sw-hold`, four seconds: enough to read a name and one line twice at an easy pace. Here it is cut to two so you do not have to wait.

::: example replay flush
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-in-build sw-out-build" style="--sw-hold: 2s"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
:::

::: track 5500
Arrives | 0 | 700
Stays | 700 | 4700
Leaves | 4700 | 5120
:::

For anything longer: four seconds for up to six words, and one more second for every three words after that. If the sum passes eight seconds, the line is too long for the screen and belongs in what you are saying.

## The two distances

A slide fade and a blur travel a set distance, and there are two. A slide travels neither: it moves its own width or height, because it comes out from behind its own edge.

::: example replay two nocode
<div><span class="ds-thing sw-in-rise sw-slow">Eight pixels</span><p class="sw-small"><code>--sw-shift-1</code>: for a page. A section rises by it</p></div>
<div><span class="ds-thing sw-in-fade sw-from-left sw-slow">Forty pixels</span><p class="sw-small"><code>--sw-shift-2</code>: for an entrance that is meant to be seen</p></div>
:::

## Every token

::: tokens motion

## Rules

::: do
Read the length from a token: `transition: background-color var(--sw-time-2) var(--sw-ease)`.
:::
::: dont
A number of your own: `transition: all 0.35s ease-in-out`. It will be a little different from everything round it, and people feel that without knowing why.
:::
::: do
Name what changes: `background-color`, `opacity`, `translate`.
:::
::: dont
`transition: all`. It animates things you did not mean to, such as the page changing between light and dark.
:::
