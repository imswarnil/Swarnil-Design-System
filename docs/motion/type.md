---
title: Letters
summary: A line of words that moves letter by letter. Ten ways in, each with its own way out, four loops, and one where no two letters move alike.
order: 35
icon: type
css: type
---

::: example replay
<p class="sw-display sw-type sw-type-scatter" data-sw-type>Every letter its own way</p>
:::

Write the line as you always would and add one attribute. The script cuts it into letters and numbers them, and the stylesheet moves each one by its number. In this one no two letters do the same thing: each has its own direction, distance, turn and wait, worked out from where it stands in the line, so it is the same every time.

```html
<h2 class="sw-type sw-type-scatter" data-sw-type>Every letter its own way</h2>
```

## Try them

::: example replay nocode
<p class="sw-h1 ds-x-lines sw-type sw-type-rise" data-sw-type data-ds-x-type>What I would ask first next time</p>
:::

## Ten ways in

One class says how the letters arrive. Each is on the curve that suits it: a drop lands on the spring, a stamp goes a little past its size and back, and the rest glide.

::: example replay two nocode
<div><p class="sw-h1 sw-type sw-type-rise" data-sw-type>Budapest, week one</p><p class="sw-small"><code>sw-type-rise</code></p></div>
<div><p class="sw-h1 sw-type sw-type-drop" data-sw-type>Budapest, week one</p><p class="sw-small"><code>sw-type-drop</code></p></div>
<div><p class="sw-h1 sw-type sw-type-turn" data-sw-type>Budapest, week one</p><p class="sw-small"><code>sw-type-turn</code></p></div>
<div><p class="sw-h1 sw-type sw-type-focus" data-sw-type>Budapest, week one</p><p class="sw-small"><code>sw-type-focus</code></p></div>
<div><p class="sw-h1 sw-type sw-type-scatter" data-sw-type>Budapest, week one</p><p class="sw-small"><code>sw-type-scatter</code></p></div>
<div><p class="sw-h1 sw-type sw-type-typed" data-sw-type>Budapest, week one</p><p class="sw-small"><code>sw-type-typed</code></p></div>
<div><p class="sw-h1 sw-type sw-type-spread" data-sw-type>Budapest, week one</p><p class="sw-small"><code>sw-type-spread</code></p></div>
<div><p class="sw-h1 sw-type sw-type-roll" data-sw-type>Budapest, week one</p><p class="sw-small"><code>sw-type-roll</code></p></div>
<div><p class="sw-h1 sw-type sw-type-flip" data-sw-type>Budapest, week one</p><p class="sw-small"><code>sw-type-flip</code></p></div>
<div><p class="sw-h1 sw-type sw-type-stamp" data-sw-type>Budapest, week one</p><p class="sw-small"><code>sw-type-stamp</code></p></div>
:::

| Class | How a letter arrives | How it leaves |
| --- | --- | --- |
| `sw-type-rise` | A short way up, and clear | On up, the way it was going |
| `sw-type-drop` | From above, landing on the spring | It falls away, each a little askew |
| `sw-type-turn` | Turning up from flat on the line it stands on | Turning on over, flat again |
| `sw-type-focus` | Coming into focus, a little large | Out of focus |
| `sw-type-scatter` | From a place of its own | To another place of its own |
| `sw-type-typed` | Put down one at a time, with a caret | Taken back, the last one first |
| `sw-type-spread` | From the middle of the line outwards | Back to the middle |
| `sw-type-roll` | Up from behind its own foot, the way a counter turns | On up, behind its own top edge |
| `sw-type-flip` | Turning to face you | Turning on, away |
| `sw-type-stamp` | Down from large, a little past its size and back | Smaller, and gone |

## Letters, words, lines

The attribute says where the line is cut. With nothing in it, into letters. `words` moves a word at a time and `lines` a line at a time, wherever the lines happen to break, and both keep to a slower beat.

::: example replay column left
<p class="sw-h1 sw-type sw-type-rise" data-sw-type>Eleven viewings, one question</p>
<p class="sw-h1 sw-type sw-type-roll" data-sw-type="words">Eleven viewings, one question</p>
<p class="sw-h1 ds-x-lines sw-type sw-type-rise" data-sw-type="lines">Eleven viewings, one question, and the receipts</p>
:::

## Where it starts

A line starts at its first letter unless a class says otherwise.

::: example replay two nocode
<div><p class="sw-h1 sw-type sw-type-rise sw-type-end" data-sw-type>A flat in two weeks</p><p class="sw-small"><code>sw-type-end</code> From the last letter</p></div>
<div><p class="sw-h1 sw-type sw-type-rise sw-type-middle" data-sw-type>A flat in two weeks</p><p class="sw-small"><code>sw-type-middle</code> From the middle, outwards</p></div>
<div><p class="sw-h1 sw-type sw-type-rise sw-type-edges" data-sw-type>A flat in two weeks</p><p class="sw-small"><code>sw-type-edges</code> From both ends, inwards</p></div>
<div><p class="sw-h1 sw-type sw-type-rise sw-type-mixed" data-sw-type>A flat in two weeks</p><p class="sw-small"><code>sw-type-mixed</code> In no order you can see</p></div>
:::

## Leaving

Every way in has its own way out. `sw-type-leave` plays it by itself, after the line has been held for `--sw-hold`. `sw-type-away` is for a line that is already there: put the class on when it should go.

::: example replay two nocode
<div><p class="sw-h1 sw-type sw-type-rise sw-type-leave ds-x-hold" data-sw-type>Back after the break</p><p class="sw-small"><code>sw-type-rise sw-type-leave</code></p></div>
<div><p class="sw-h1 sw-type sw-type-drop sw-type-leave ds-x-hold" data-sw-type>Back after the break</p><p class="sw-small"><code>sw-type-drop sw-type-leave</code></p></div>
<div><p class="sw-h1 sw-type sw-type-scatter sw-type-leave ds-x-hold" data-sw-type>Back after the break</p><p class="sw-small"><code>sw-type-scatter sw-type-leave</code></p></div>
<div><p class="sw-h1 sw-type sw-type-typed sw-type-leave ds-x-hold" data-sw-type>Back after the break</p><p class="sw-small"><code>sw-type-typed sw-type-leave</code></p></div>
:::

The first of them on a clock, held here for 1.4 seconds where a page would hold it for four:

::: track 3200
The letters arrive | 0 | 1040
The line is held | 1040 | 2440
They leave | 2440 | 3060
:::

## Loops

A line that keeps moving after it has landed. Each of these is a class a person adds on purpose, to one line, where nothing else asks for the eye. None of them is ever a default.

::: example replay two nocode
<div><p class="sw-h1 sw-type sw-type-wave" data-sw-type>Still recording</p><p class="sw-small"><code>sw-type-wave</code> A crest passes along the line, and it rests</p></div>
<div><p class="sw-h1 sw-type sw-type-breath" data-sw-type>Still recording</p><p class="sw-small"><code>sw-type-breath</code> It opens by a hair and its ink thins</p></div>
<div><p class="sw-h1 sw-type sw-type-jitter" data-sw-type>Still recording</p><p class="sw-small"><code>sw-type-jitter</code> A new small pose a few times a second</p></div>
<div><p class="sw-h1 sw-type sw-type-hop" data-sw-type>Still recording</p><p class="sw-small"><code>sw-type-hop</code> One letter at a time takes a small hop</p></div>
:::

A loop goes with any way in: `sw-type-rise sw-type-wave` arrives, and then the wave begins.

## Pace

| Say | What it sets | Unless you say otherwise |
| --- | --- | --- |
| `--sw-type-time` | How long each letter takes | `--sw-time-4`. `sw-quick` and `sw-slow` set it too |
| `--sw-type-gap` | The wait between one letter and the next | Half a beat. A beat between words, two between lines |
| `--sw-type-wait` | How long the line waits first | Nothing. `sw-after-1` to `sw-after-12` wait in beats |
| `--sw-hold` | How long the line stays, with `sw-type-leave` | Four seconds |

Every distance is a share of the letter's own size, so a title in a video frame moves the way a heading on a page does.

## On video

The same classes on the title of a card, inside the frame, at the length a video wants: `sw-slow` on the way in, held for `--sw-hold`, and out the way it came.

::: example replay flush
<div class="sw-v-frame sw-v-frame-page sw-flip">
<div class="sw-v-card sw-v-card-spread">
<span class="sw-v-card-kicker sw-in-fade">A video about moving</span>
<b class="sw-v-card-title sw-type sw-type-rise sw-slow sw-type-leave sw-after-2" data-sw-type>What the move actually cost</b>
</div>
</div>
:::

::: track 6800
The small line | 0 | 240
The title arrives | 160 | 1740
It is held | 1740 | 5740
It leaves | 5740 | 6690
:::

Words suit a card that is said aloud as it appears, and a typed line suits a place.

::: example replay two nocode
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-card"><span class="sw-v-card-kicker">Chapter 2 of 5</span><b class="sw-v-card-head sw-type sw-type-roll sw-slow" data-sw-type="words">The part nobody records</b></div></div><p class="sw-small"><code>sw-type-roll</code>, cut into words</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-card"><span class="sw-v-card-kicker">Week one</span><b class="sw-v-card-head sw-type sw-type-typed" data-sw-type>Budapest, in March</b></div></div><p class="sw-small"><code>sw-type-typed</code></p></div>
:::

## What the script does

- **The words stay words.** Each run of text is kept whole, once, for a screen reader, and the moving letters are hidden from it. It hears the sentence, not a row of letters.
- **A word is never broken.** The letters of a word are held together, and the spaces between words are still spaces, so the line breaks where it would have.
- **What is inside stays.** A link in the line is still a link, and a word in italics is still in italics. An emoji, or a letter with its accent, is moved as one piece.
- **A line is cut once.** For markup that arrives after the page has loaded, call `SwarnilSystem.type()`, or `SwarnilSystem.scan()` for every script at once.

::: note No script, and less motion
Without the script the line is one piece and takes one plain entrance, whole. A reader who has asked their machine for less motion gets the line as it was written: it is not cut, nothing moves, and nothing is hidden. A line with only a way out is simply gone.
:::

## Use it for

::: do
<p class="sw-h2 sw-type sw-type-rise" data-sw-type>What the move actually cost</p>
---
A heading, or one short line. Six words or so, met once.
:::
::: dont
<p class="ds-x-read">The first flat had a lift that had not moved since spring, and nobody could say who would pay to mend it. I should have asked on the phone.</p>
---
A paragraph. It is there to be read, and nobody can read a sentence that is still arriving.
:::
::: do
<div class="ds-x-stack"><p class="sw-h2 sw-type sw-type-rise" data-sw-type>Eleven viewings, one question</p><p class="sw-small">What I would ask first next time, and what I would skip.</p></div>
---
One moving line in view. The line under it is simply there.
:::
::: dont
<div class="ds-x-stack"><p class="sw-h3 sw-type sw-type-scatter" data-sw-type>Eleven viewings</p><p class="sw-h3 sw-type sw-type-flip" data-sw-type>One question</p><p class="sw-h3 sw-type sw-type-drop" data-sw-type>And the receipts</p></div>
---
Three lines, each moving its own way. Ten ways in is a vocabulary, and a page says one word of it.
:::
::: do
<p class="sw-h2 sw-type sw-type-wave" data-sw-type>Still recording</p>
---
A loop on a line that has the frame, or the page, to itself.
:::
::: dont
<div class="ds-x-stack"><p class="sw-h3">Still recording</p><p class="ds-x-read">The first flat had a lift that had not moved since spring, and nobody could say who would pay to mend it.</p></div>
---
A loop beside something to read. Whatever keeps moving is looked at, and the paragraph is not.
:::
