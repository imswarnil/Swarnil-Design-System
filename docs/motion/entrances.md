---
title: Entrances and exits
summary: Seven ways for a thing to arrive and five for it to leave. A family and a side, said in two classes.
order: 30
css: motion
icon: wand
---

## Two classes

An entrance is a **family** and a **side**. The family says how the thing arrives. The side says where it comes from.

```html
<p class="sw-in-wipe sw-from-left">Budapest, week one</p>
```

A side is named for where the thing comes **from**, so `sw-from-left` moves left to right. Press **Replay** on any stage to see it once more.

::: example replay
<span class="ds-thing sw-in-wipe sw-from-left">Left to right</span>
<span class="ds-thing sw-in-wipe sw-from-right">Right to left</span>
:::

Every entrance on this page is on the glide curve, `--sw-ease-glide`: it starts fast and takes a long time to settle, which is what makes a line of words look placed and not thrown. See [Curves and lengths](/motion/timing/).

## The seven families

| Family | What happens | Use it for |
| --- | --- | --- |
| `sw-in-fade` | It clears. With a side it also travels a short way: a slide fade. | Anything, when in doubt. |
| `sw-in-slide` | It comes out from behind an edge, whole. | A lower third, a title, a bar. |
| `sw-in-wipe` | It stays still and an edge crosses it. | A line of words, a picture. |
| `sw-in-line` | A wipe with the edge drawn: a hairline crosses and leaves the thing behind it. | One title per video. |
| `sw-in-blur` | It comes into focus. With a side it travels as it does. | A quote, a single word. |
| `sw-in-scale` | It comes up to its size. | A window, a picture opening. |
| `sw-in-rise` | A short way up, and clear. | A section of a page coming into view. |

### Slide

The thing travels its own width or height and is cut along the edge it comes out of, so it appears from a line and not from thin air. It needs no wrapper.

::: example replay
<span class="ds-thing sw-in-slide sw-from-left">From the left</span>
<span class="ds-thing sw-in-slide sw-from-right">From the right</span>
<span class="ds-thing sw-in-slide sw-from-bottom">Slide up</span>
<span class="ds-thing sw-in-slide sw-from-top">Slide down</span>
:::

### Slide fade

`sw-in-fade` with a side. It travels `--sw-shift-2` and clears on the way. Softer than a slide, and the one to use on a page.

::: example replay
<span class="ds-thing sw-in-fade sw-from-left">Left to right</span>
<span class="ds-thing sw-in-fade sw-from-right">Right to left</span>
<span class="ds-thing sw-in-fade sw-from-bottom">Up</span>
<span class="ds-thing sw-in-fade">No side: a plain fade</span>
:::

### Wipe

Nothing moves but the edge. Words stay where they will be read, which makes this the calmest way to bring in a sentence.

::: example replay
<span class="ds-thing sw-in-wipe sw-from-left">Left to right</span>
<span class="ds-thing sw-in-wipe sw-from-right">Right to left</span>
<span class="ds-thing sw-in-wipe sw-from-top">Top down</span>
<span class="ds-thing sw-in-wipe sw-from-bottom">Bottom up</span>
:::

### Line

A wipe with its edge drawn in the colour of the words. The hairline is there on the first frame, crosses, and is gone by the last.

::: example replay
<span class="sw-h2 sw-in-line sw-from-left sw-slow">A flat in two weeks</span>
<span class="sw-h2 sw-in-line sw-from-right sw-slow">The first month</span>
:::

### Blur

Out of focus, then in. With a side it drifts as it sharpens.

::: example replay
<span class="ds-thing sw-in-blur sw-from-left">Blur, left to right</span>
<span class="ds-thing sw-in-blur sw-from-right">Blur, right to left</span>
<span class="ds-thing sw-in-blur">Blur, in place</span>
:::

### Scale and rise

::: example replay
<span class="ds-thing sw-in-scale">Scale</span>
<span class="ds-thing sw-in-rise">Rise</span>
:::

## Tempo

An entrance takes `--sw-time-4` unless told otherwise. Two classes change that, and a knob sets it exactly.

::: example replay column
<span class="ds-thing sw-in-wipe sw-quick">sw-quick: a quarter of a second</span>
<span class="ds-thing sw-in-wipe">The default: four tenths</span>
<span class="ds-thing sw-in-wipe sw-slow">sw-slow: seven tenths, the video beat</span>
:::

| Knob | What it sets | Default |
| --- | --- | --- |
| `--sw-in-time` | How long the entrance takes | `--sw-time-4` |
| `--sw-in-delay` | How long it waits first | `0s` |
| `--sw-in-ease` | The curve | `--sw-ease-glide` |
| `--sw-in-shift` | How far a fade or a blur travels | `--sw-shift-2` |
| `--sw-out-time`, `--sw-out-ease`, `--sw-out-shift` | The same, for an exit | `--sw-time-3`, `--sw-ease-leave`, `--sw-shift-1` |
| `--sw-hold` | How long it stays, when it has both | `4s` |

## One after another

`sw-stagger` on a parent sends its children in one `--sw-beat` apart. Each child still says how it arrives.

::: example replay column left
<ul class="sw-stagger" style="display:grid;gap:.5rem">
<li class="ds-thing sw-in-fade sw-from-left">Plan the week</li>
<li class="ds-thing sw-in-fade sw-from-left">Shoot on Tuesday</li>
<li class="ds-thing sw-in-fade sw-from-left">Cut on Thursday</li>
<li class="ds-thing sw-in-fade sw-from-left">Out on Saturday</li>
</ul>
:::

To order things that do not share a parent, `sw-after-1` to `sw-after-12` make one thing wait that many beats. Put it on a group and everything inside waits with it. [Sequences](/motion/sequences/) builds a whole lower third this way.

## Word by word

`data-sw-split="words"` hands the element's entrance to each word, one beat apart. `letters` does the same for each letter. The script keeps one whole copy of the line for screen readers, so it is still read as a sentence.

::: example replay column left
<p class="sw-h1 sw-in-slide sw-from-bottom" data-sw-split="words">What the move actually cost</p>
<p class="sw-h2 sw-in-blur sw-from-left" data-sw-split="words">Eleven viewings and one question</p>
<p class="sw-h2 sw-in-fade sw-from-bottom" data-sw-split="letters">Budapest</p>
:::

This needs `system.js`. Without it the line arrives whole.

## Leaving

An exit is `sw-out-` and a side it goes **to**. It uses the leaving curve, which starts slowly and ends fast, and it is shorter than an entrance: nobody needs to watch a thing go.

::: example replay
<span class="ds-thing sw-out-fade">Fade</span>
<span class="ds-thing sw-out-slide sw-to-left">Slide, to the left</span>
<span class="ds-thing sw-out-wipe sw-to-right">Wipe, to the right</span>
<span class="ds-thing sw-out-blur">Blur</span>
<span class="ds-thing sw-out-scale">Scale</span>
:::

## Arrive, stay, leave

Put an entrance and an exit on one element and it does all three: in, held for `--sw-hold`, out. This is a lower third in one line of HTML.

::: example replay
<span class="ds-thing sw-in-slide sw-from-left sw-out-fade" style="--sw-hold: 2s">Here for two seconds</span>
:::

## Waiting to be seen

Add `data-sw-reveal` and the entrance waits, held on its first frame, until the thing has scrolled into view. It needs `system.js`. Without the script the entrance plays when the page arrives, so nothing is ever left hidden.

```html
<section class="sw-in-rise" data-sw-reveal>…</section>
```

## Rules

::: do
One family for one kind of thing. Every lower third in a video slides. Every section of a page rises.
:::
::: dont
A different entrance on every element. Seven families is a vocabulary, not a showreel.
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
