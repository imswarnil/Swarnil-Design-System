---
title: Drawn by hand
summary: A heading whose letters are drawn as outlines by a pen and then filled in, a line drawn round a thing, and a line that boils.
order: 36
icon: pen
css: sketch
---

::: example replay
<p class="sw-display sw-sketch" data-sw-sketch>What the move cost</p>
:::

The outline of each letter is drawn, one after another, and the ink comes up under it. Then the pen is gone and the heading is as it was written: the same words, in the same place, in the reader's own typeface.

```html
<h1 class="sw-sketch" data-sw-sketch>What the move cost</h1>
```

One class and one attribute. The class is the look, the attribute asks the script to do the drawing. Nothing in the page moves while it happens, and without the script the words are simply there.

## Any size, any number of lines

The pen measures where every letter stands before it starts, so it follows a heading on one line or four, set from the left or centred, with a word in italics or a link inside it.

::: example replay column left nocode
<p class="sw-h2 sw-sketch" data-sw-sketch>Eleven viewings and one question</p>
<p class="sw-h1 sw-sketch" data-sw-sketch>A flat in <em>two</em> weeks, give or take</p>
<p class="sw-display sw-sketch ds-x-mid" data-sw-sketch>Budapest, week one, and what I would ask first next time</p>
:::

## Pace

A long heading is written faster, letter for letter, than a short one, so that either is on the page in about a second. `sw-quick` and `sw-slow` change how long the pen takes over a letter, and `sw-sketch-together` draws every letter at the same moment.

::: example replay two nocode
<div><p class="sw-h2 sw-sketch" data-sw-sketch>A flat in two weeks</p><p class="sw-small"><code>sw-sketch</code></p></div>
<div><p class="sw-h2 sw-sketch sw-sketch-together" data-sw-sketch>A flat in two weeks</p><p class="sw-small"><code>sw-sketch sw-sketch-together</code></p></div>
<div><p class="sw-h2 sw-sketch sw-quick" data-sw-sketch>A flat in two weeks</p><p class="sw-small"><code>sw-sketch sw-quick</code></p></div>
<div><p class="sw-h2 sw-sketch sw-slow" data-sw-sketch>A flat in two weeks</p><p class="sw-small"><code>sw-sketch sw-slow</code></p></div>
:::

## Leaving

On the way out the ink goes first and leaves the outline, and the pen takes the outline back, the last letter first. `sw-sketch-leave` does it by itself after the heading has been held for `--sw-hold`. `sw-sketch-away` is for a heading that is already there: put the class on when it should go, and take it off to have it written again.

::: example replay
<p class="sw-h1 sw-sketch sw-sketch-leave" data-sw-sketch style="--sw-hold:1.6s">Back after the break</p>
:::

::: track 3900
Written | 0 | 1170
Held | 1170 | 2800
Taken back | 2800 | 3850
:::

## A line round a thing

Three lines a pen would add to a page: one under a word, a ring round a word or a number, and a box round a card. Each is drawn to the size of the thing it is on, a little uneven the way a hand is, and the same on every visit. Nothing is left to chance.

::: example replay column left
<p class="sw-h1">Eleven viewings and <span class="sw-sketch-ring">one</span> question</p>
<p class="sw-h1">What I would ask <span class="sw-sketch-under">first</span> next time</p>
:::

::: example replay
<div class="sw-sketch-box ds-x-card"><p class="sw-h3">Ask before you sign</p><p class="sw-small">Who pays for the lift when it stops.</p></div>
:::

| Class | What is drawn | Where |
| --- | --- | --- |
| `sw-sketch-under` | One stroke under the word | A word in a heading |
| `sw-sketch-ring` | Once round and a little further, ending outside where it began | A word, or a number |
| `sw-sketch-box` | Four strokes, each running a little past the corner | A card, a picture, a button |

A line is drawn when it arrives. Inside a heading the pen is writing, it waits until the words are down. `sw-sketch-leave` on a line takes it back after `--sw-hold`, and `sw-sketch-away` takes it back at once. `--sw-sketch-off` is how far a box stands off the thing it is round.

## A line that boils

In animation drawn by hand no two frames are traced quite alike, and a line that should be still shivers a little. `sw-boil` does that to anything: the thing is redrawn four times in half a second, a hair differently each time, in steps and never eased.

::: example
<p class="sw-display sw-boil">Still recording</p>
:::

How much it boils is taken from the size of the words it is on: less on an icon or a label, more on a title in a frame 1920 pixels wide. `sw-boil-fine` and `sw-boil-bold` say it outright, the least and the most. On a thing with a drawn line round it, it is the line that boils and not what is inside.

::: example four nocode
<div><div class="ds-x-cell"><svg class="sw-icon sw-icon-lg sw-boil" aria-hidden="true"><use href="/icons.svg#pen"/></svg></div><p class="sw-small"><code>sw-boil</code> on an icon</p></div>
<div><div class="ds-x-cell"><b class="sw-boil">Recording</b></div><p class="sw-small"><code>sw-boil</code> on a label</p></div>
<div><div class="ds-x-cell"><b class="sw-h2"><span class="sw-sketch-ring sw-boil">12</span></b></div><p class="sw-small"><code>sw-boil</code> on a ring</p></div>
<div><div class="ds-x-cell"><b class="sw-h3"><span class="sw-sketch-under sw-boil">first</span></b></div><p class="sw-small"><code>sw-boil</code> on a line</p></div>
:::

A boil never ends, so it is a class a person adds on purpose, to one thing, where nothing else asks for the eye. It does not blur anything: with the class off, and with less motion asked for, the thing is drawn exactly as it always was.

## On video

The same classes on the title of a card, inside the frame. The title is written, it is held while the line boils, and the pen takes it back.

::: example replay flush
<div class="sw-v-frame sw-v-frame-page sw-flip">
<div class="sw-v-card sw-v-card-spread">
<span class="sw-v-card-kicker sw-in-fade">A video about moving</span>
<b class="sw-v-card-title sw-sketch sw-sketch-leave sw-boil sw-after-2" data-sw-sketch>What the move actually cost</b>
</div>
</div>
:::

::: track 6600
The small line | 0 | 240
It is written | 160 | 1340
It boils | 1340 | 5400
It is taken back | 5400 | 6400
:::

The pen's line is `--sw-sketch-width` heavy, a share of the size of the letters, and the boil is measured from the same size, so both hold at 1080p the way they hold on a page.

## When it starts

A heading with `data-sw-sketch` is written as soon as it is on the page, which is what the first heading of a first page wants. Further down, put `data-sw-reveal` on it, or on the section that holds it, and it waits until it is first seen.

```html
<!-- the first thing on the page: written at once -->
<h1 class="sw-sketch" data-sw-sketch>What the move cost</h1>

<!-- further down: written when the reader gets there -->
<section data-sw-reveal>
  <h2 class="sw-sketch" data-sw-sketch>What I would ask first next time</h2>
</section>
```

For markup that arrives after the page has loaded, call `SwarnilSystem.sketch()`, or `SwarnilSystem.scan()` for every script at once.

## The knobs

| Property | What it sets | Unless you say otherwise |
| --- | --- | --- |
| `--sw-sketch-time` | How long the pen takes over one letter, or one line | `--sw-time-4` for a letter |
| `--sw-sketch-gap` | The longest wait between one letter and the next | Three quarters of a beat |
| `--sw-sketch-span` | The longest all the letters may take to start | One and a half times `--sw-time-4` |
| `--sw-sketch-wait` | How long it waits first | Nothing. `sw-after-1` to `sw-after-12` wait in beats |
| `--sw-sketch-width` | How heavy the pen's line is | About a fortieth of the size of the letters |
| `--sw-sketch-off` | How far a box stands off the thing | 12 pixels |
| `--sw-hold` | How long `sw-sketch-leave` holds | Four seconds |

## What the script does

The system has no font file, so a stylesheet cannot reach the shape of a letter. The script finds where each letter of the heading stands and lays one drawing exactly over it, a letter of the drawing for each letter of the heading, in the heading's own type. The stylesheet draws them. When the last one is filled the drawing is taken out of the page.

- **The words stay words.** The heading is never changed. While the pen works its letters are clear, not removed, so a screen reader reads it once, a search finds it, and it can be selected and copied. The drawing is hidden from a screen reader.
- **Nothing moves.** The drawing lies over the heading and takes up no room, so the page does not shift when it starts or when it ends.
- **A change of size ends it.** If the window is turned or resized half way, the heading is finished at once and not drawn in the wrong place.
- **Nothing is left running.** One drawing a heading, removed when it is done. Only a boil goes on, and only where the class is.

::: note No script, and less motion
Without the script a heading fades in whole, and a plain line stands in for a drawn one. A reader who has asked their machine for less motion gets the heading already there, the lines already drawn, and nothing that boils.
:::

## Use it for

::: do
<p class="sw-h1 sw-sketch" data-sw-sketch>What the move actually cost</p>
---
The one heading a page opens with, or the title of a card in a video. Something a reader meets once.
:::
::: dont
<div class="ds-x-stack"><p class="sw-h3 sw-sketch" data-sw-sketch>What it cost</p><p class="sw-h3 sw-sketch" data-sw-sketch>What I would ask</p><p class="sw-h3 sw-sketch" data-sw-sketch>What I would skip</p></div>
---
Every heading down a page. The third one a reader waits for is one they would sooner have read.
:::
::: do
<p class="sw-h2">Eleven viewings and <span class="sw-sketch-ring">one</span> question</p>
---
A ring round the one word the sentence turns on.
:::
::: dont
<p class="sw-h2"><span class="sw-sketch-under">Eleven</span> viewings and <span class="sw-sketch-ring">one</span> <span class="sw-sketch-under">question</span></p>
---
A line on everything. When three things are marked, none of them is.
:::
::: do
<p class="sw-h2 sw-boil">Still recording</p>
---
A boil on one short line, with nothing else moving near it.
:::
::: dont
<p class="ds-x-read">The first flat had a lift that had not moved since spring, and nobody could say who would pay to mend it. I should have asked on the phone.</p>
---
A boil, or the pen, on a paragraph. It is there to be read, and a line that shivers cannot be.
:::
