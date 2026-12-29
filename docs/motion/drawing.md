---
title: Drawing a line
summary: How an SVG arrives and how it leaves. Each line is drawn the way it was written, a beat after the one before, and goes back the same way.
order: 35
icon: pen
---

::: example replay
<svg class="ds-pen ds-pen-sign sw-in-draw sw-slow" viewBox="0 0 280 96" role="img" aria-label="A line like a signature, written from left to right, and a stroke under it">
<path pathLength="1" d="M14 60C22 34 36 12 44 24C52 38 30 70 26 56C22 40 50 36 58 52C62 62 72 62 78 50C84 38 94 40 92 52C90 62 102 64 108 50C116 30 124 10 132 20C140 32 118 66 128 64C140 62 144 42 156 44C166 46 160 62 172 62C186 62 190 44 204 42C222 40 238 50 266 34"/>
<path pathLength="1" d="M42 84C100 76 188 76 250 82"/>
</svg>
:::

Put `sw-in-draw` on an `<svg>` and each line in it is drawn, one beat after the one before. Nothing travels and nothing fades: the line is the entrance.

```html
<svg class="sw-in-draw" viewBox="0 0 24 24">
  <path pathLength="1" d="M4 12l5 5L20 6"/>
</svg>
```

## What a line needs

A line can only be drawn if the stylesheet can reach it and knows how long it is. Three things, all in the HTML:

| It needs | Why |
| --- | --- |
| To be in the page: a `<path>`, `<line>`, `<circle>`, `<rect>`, `<polyline>` or `<polygon>` inside the `<svg>` | A picture in an `<img>` is closed. Nothing outside it can draw its lines |
| `pathLength="1"` on each line | It calls the whole line one, however long it really is. One rule can then draw any line |
| A stroke | A shape with no outline has no line. It clears with the fills, late |

::: art draw-measure draw-write draw-fill

## Five things, drawn

::: example replay grid
<div><div class="ds-pen-box"><svg class="sw-icon ds-pen-icon sw-in-draw" viewBox="0 0 24 24" role="img" aria-label="A chart with three bars">
<path pathLength="1" d="M3 3v16a2 2 0 0 0 2 2h16"/>
<path pathLength="1" d="M8 17v-3"/>
<path pathLength="1" d="M13 17V5"/>
<path pathLength="1" d="M18 17V9"/>
</svg></div><p class="sw-small"><b>An icon.</b> Written out in the page, so the axes come first and the bars a beat apart</p></div>
<div><div class="ds-pen-box"><span class="sw-mark sw-mark-lg"><svg class="ds-pen ds-pen-mark sw-in-draw" viewBox="0 0 64 64" role="img" aria-label="The letter S on a square">
<rect class="ds-pen-ink" pathLength="1" x="2" y="2" width="60" height="60" rx="17"/>
<text class="ds-pen-letter sw-in-pop sw-after-4" x="32" y="46">S</text>
</svg><span class="sw-mark-word sw-in-wipe sw-from-left sw-after-5">swarnil</span></span></div><p class="sw-small"><b>The mark.</b> The square is drawn round and filled, the letter lands in it, the name follows</p></div>
<div><div class="ds-pen-box"><svg class="ds-pen ds-pen-scene sw-in-draw" viewBox="0 0 160 120" role="img" aria-label="A picture in a frame: hills and a sun">
<rect class="ds-pen-soft" pathLength="1" x="6" y="6" width="148" height="108" rx="16"/>
<path pathLength="1" d="M6 94L52 52L84 82L106 62L154 100"/>
<circle class="ds-pen-ink" pathLength="1" cx="114" cy="36" r="10"/>
</svg></div><p class="sw-small"><b>Three shapes.</b> The frame, the hills, the sun. Each outline first, then what fills it</p></div>
:::

A chart's line and a line like a signature are drawn the same way:

::: example replay two
<div><figure class="sw-chart" style="width:100%">
<div class="sw-plot" style="--sw-plot-height:9rem">
<div class="sw-plot-y" aria-hidden="true"><span style="--y:0%">0</span><span style="--y:50%">60</span><span style="--y:100%">120</span></div>
<div class="sw-plot-area">
<svg class="sw-in-draw sw-slow" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="One line over nine steps. Space rises from 4 to 112 pixels.">
<path class="sw-plot-grid" d="M0 100H100M0 50H100M0 0H100"/>
<path class="sw-plot-line" d="M0 96.67L12.5 93.33L25 90L37.5 86.67L50 80L62.5 73.33L75 60L87.5 40L100 6.67"/>
</svg>
<span class="sw-plot-end sw-in-fade sw-from-left sw-after-8" style="--y:93.33%">Space</span>
</div>
<div class="sw-plot-x" aria-hidden="true"><span style="--x:0%">1</span><span style="--x:50%">5</span><span style="--x:100%">9</span></div>
</div>
</figure><p class="sw-small"><b>A chart's line.</b> <code>sw-in-draw</code> on the chart's own <code>&lt;svg&gt;</code>. The rules behind the line stay put, and its name arrives when the line gets there</p></div>
<div><div class="ds-pen-box"><svg class="ds-pen ds-pen-sign sw-in-draw sw-slow" viewBox="0 0 280 96" role="img" aria-label="A line like a signature, and a stroke under it">
<path pathLength="1" d="M14 60C22 34 36 12 44 24C52 38 30 70 26 56C22 40 50 36 58 52C62 62 72 62 78 50C84 38 94 40 92 52C90 62 102 64 108 50C116 30 124 10 132 20C140 32 118 66 128 64C140 62 144 42 156 44C166 46 160 62 172 62C186 62 190 44 204 42C222 40 238 50 266 34"/>
<path pathLength="1" d="M42 84C100 76 188 76 250 82"/>
</svg></div><p class="sw-small"><b>A line like a signature.</b> One long stroke with <code>sw-slow</code>, and the stroke under it a beat later</p></div>
:::

## An icon from the sprite

`{{icon name}}` writes an `<svg>` that points into `/icons.svg`. The lines of that icon are inside a `<use>`, where no stylesheet can reach them one at a time. What the `<use>` is given it does hand down, so the same class still draws the icon: every stroke starts together and takes the whole time, because each shape in `/icons.svg` counts its own length as 1.

::: example replay two
<div><div class="ds-pen-box"><div class="ds-pen-row">
<svg class="sw-icon ds-pen-icon sw-in-draw" aria-hidden="true"><use href="/icons.svg#bell"/></svg>
<svg class="sw-icon ds-pen-icon sw-in-draw" aria-hidden="true"><use href="/icons.svg#mail"/></svg>
<svg class="sw-icon ds-pen-icon sw-in-draw" aria-hidden="true"><use href="/icons.svg#chart"/></svg>
</div></div><p class="sw-small"><b>From the sprite.</b> <code>sw-in-draw</code> on the icon as it is. All of its strokes at once</p></div>
<div><div class="ds-pen-box"><div class="ds-pen-row">
<svg class="sw-icon ds-pen-icon sw-in-draw" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/><path pathLength="1" d="M10.268 21a2 2 0 0 0 3.464 0"/></svg>
<svg class="sw-icon ds-pen-icon sw-in-draw" viewBox="0 0 24 24" aria-hidden="true"><rect pathLength="1" x="2" y="4" width="20" height="16" rx="2"/><path pathLength="1" d="M2 7l8.991 5.727a2 2 0 0 0 2.009 0L22 7"/></svg>
<svg class="sw-icon ds-pen-icon sw-in-draw" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M3 3v16a2 2 0 0 0 2 2h16"/><path pathLength="1" d="M8 17v-3"/><path pathLength="1" d="M13 17V5"/><path pathLength="1" d="M18 17V9"/></svg>
</div></div><p class="sw-small"><b>Written out.</b> The same three with their lines in the page and <code>pathLength="1"</code> on each. One stroke after another</p></div>
:::

A brand mark is a filled shape with no outline. It has no line to draw, so it clears. For an icon that is the point of a moment, such as the tick after something is sent, write it out.

## Leaving

`sw-out-draw` takes the drawing away the way it came: what fills a shape goes first, then each line runs back to where it started, the last one drawn going first. With both classes it arrives, stays for `--sw-hold` and leaves.

::: example replay
<svg class="ds-pen ds-pen-scene sw-in-draw sw-out-draw" style="--sw-hold: 1.2s" viewBox="0 0 160 120" role="img" aria-label="A picture in a frame: hills and a sun">
<rect class="ds-pen-soft" pathLength="1" x="6" y="6" width="148" height="108" rx="16"/>
<path pathLength="1" d="M6 94L52 52L84 82L106 62L154 100"/>
<circle class="ds-pen-ink" pathLength="1" cx="114" cy="36" r="10"/>
</svg>
:::

::: track 2200
The frame | 0 | 400 | 1760 | 2000
The hills | 80 | 480 | 1680 | 1920
The sun | 160 | 560 | 1600 | 1840
:::

## Pace and order

A line takes `--sw-time-4`. `sw-quick` and `sw-slow` change that as they do for every entrance, and `sw-after-1` to `sw-after-12` make the whole drawing wait. The lines are a beat apart in the order they are written in the HTML, and after the fourth they go together, so a whole drawing is in place inside `--sw-time-5`.

::: example replay grid nocode
<div><div class="ds-pen-box"><svg class="sw-icon ds-pen-icon sw-in-draw sw-quick" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M4 12l5 5L20 6"/></svg></div><p class="sw-small"><code>sw-in-draw sw-quick</code></p></div>
<div><div class="ds-pen-box"><svg class="sw-icon ds-pen-icon sw-in-draw" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M4 12l5 5L20 6"/></svg></div><p class="sw-small"><code>sw-in-draw</code></p></div>
<div><div class="ds-pen-box"><svg class="sw-icon ds-pen-icon sw-in-draw sw-slow" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M4 12l5 5L20 6"/></svg></div><p class="sw-small"><code>sw-in-draw sw-slow</code></p></div>
:::

A group is one stroke of the pen: the lines inside a `<g>` are drawn together. A child with an entrance of its own keeps it, which is how the letter of the mark above lands with `sw-in-pop` while its square is being drawn. On one `<path>`, the class draws that line alone.

## With the scroll

Add `sw-with-scroll` and the pen is the scroll: a drawing is as far along as the reader has brought it into the window, and it runs back when they go back up. Scroll this page slowly past the four icons and the plan under them.

::: example nocode
<div class="ds-pg-icons">
<div><svg class="sw-icon ds-pg-big sw-in-draw sw-with-scroll" data-sw-reveal viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path pathLength="1" d="M13 21h8"/></svg><p class="sw-small"><b>Writing</b></p></div>
<div><svg class="sw-icon ds-pg-big sw-in-draw sw-with-scroll sw-after-2" data-sw-reveal viewBox="0 0 24 24" aria-hidden="true"><rect pathLength="1" x="2" y="6" width="14" height="12" rx="2"/><path pathLength="1" d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/></svg><p class="sw-small"><b>Videos</b></p></div>
<div><svg class="sw-icon ds-pg-big sw-in-draw sw-with-scroll sw-after-4" data-sw-reveal viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path pathLength="1" d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/><path pathLength="1" d="M22 10v6"/></svg><p class="sw-small"><b>Courses</b></p></div>
<div><svg class="sw-icon ds-pg-big sw-in-draw sw-with-scroll sw-after-6" data-sw-reveal viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path pathLength="1" d="m3.3 7 8.7 5 8.7-5"/><path pathLength="1" d="M12 22V12"/></svg><p class="sw-small"><b>Projects</b></p></div>
</div>
:::

```html
<svg class="sw-icon sw-in-draw sw-with-scroll" data-sw-reveal viewBox="0 0 24 24">
  <path pathLength="1" d="M4 12l5 5L20 6"/>
</svg>
```

The four are level, so they would all be drawn at once. `sw-after-2`, `sw-after-4` and `sw-after-6` on the second, third and fourth keep the order: each starts later, and they are finished together. `data-sw-reveal` is for a browser that cannot follow the scroll: there the icon waits to be seen and is then drawn on the clock.

A plan is one `<svg>` with the class, and a `<g class="sw-in-draw">` for each step with its own wait. Words in it cannot be drawn, so they clear.

::: example
<svg class="ds-pen ds-pg-plan sw-with-scroll" data-sw-reveal viewBox="0 0 640 196" role="img" aria-label="Three steps joined by arrows: write it, record it, put it out">
<g class="sw-in-draw"><rect pathLength="1" x="8" y="12" width="168" height="124" rx="16"/><path pathLength="1" d="M56 104l8-28 48-48a11 11 0 0 1 16 16l-48 48z"/><path pathLength="1" d="M96 108h36"/></g>
<g class="sw-in-draw sw-after-3"><path pathLength="1" d="M190 74h44"/><path pathLength="1" d="M224 64l10 10-10 10"/></g>
<g class="sw-in-draw sw-after-5"><rect pathLength="1" x="236" y="12" width="168" height="124" rx="16"/><rect pathLength="1" x="276" y="46" width="64" height="56" rx="10"/><path pathLength="1" d="M340 80l24 16V52l-24 16"/></g>
<g class="sw-in-draw sw-after-8"><path pathLength="1" d="M418 74h44"/><path pathLength="1" d="M452 64l10 10-10 10"/></g>
<g class="sw-in-draw sw-after-10"><rect pathLength="1" x="464" y="12" width="168" height="124" rx="16"/><circle pathLength="1" cx="548" cy="74" r="36"/><path pathLength="1" d="M512 74h72"/><path pathLength="1" d="M548 38a52 52 0 0 0 0 72a52 52 0 0 0 0-72"/></g>
<text class="sw-in-fade sw-after-3" x="92" y="172">Write it</text>
<text class="sw-in-fade sw-after-8" x="320" y="172">Record it</text>
<text class="sw-in-fade sw-after-12" x="548" y="172">Put it out</text>
</svg>
:::

- On the `<svg>`, or on the row that holds a few: every drawing in the row then follows the row.
- Below the first window. A drawing that is in view when the page arrives is simply there, with nothing left for the reader to watch.
- Where it starts and ends, and what a browser without it does, is on [Pages](/motion/pages/#with-the-scroll).

## What cannot be drawn

- **A dashed line.** Drawing uses the dashes. Give it `sw-in-fade`.
- **Words.** A `<text>` has no length to measure. Give it an entrance of its own, after the lines.
- **A line that keeps one thickness at any size** (`vector-effect: non-scaling-stroke`). A browser cannot measure it. A chart's line is one of these, which is why the system uncovers it from the left: for a line that runs left to right that is the same picture.

## Rules

::: example replay two nocode
<div><div class="ds-pen-box"><svg class="sw-icon ds-pen-icon sw-in-draw sw-slow" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M4 12l5 5L20 6"/></svg></div><p class="sw-small"><b>Do.</b> Write a line in the direction a hand would. <code>M4 12l5 5L20 6</code> is the short stroke of a tick, then the long one</p></div>
<div><div class="ds-pen-box"><svg class="sw-icon ds-pen-icon sw-in-draw sw-slow" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M20 6 9 17l-5-5"/></svg></div><p class="sw-small"><b>Do not.</b> The same tick written from its far end. It is the same picture when it is still, and it is drawn backwards</p></div>
:::

::: do
One drawing in a view, and the thing the moment is about: the tick after a form is sent, the mark on a page that stands alone.
:::
::: dont
Every icon on a page drawing itself as the page arrives. An icon says what a thing is; it is not an event.
:::

- Outlines before fills. The stylesheet does this by itself when a shape has both.
- No line takes longer than `--sw-time-5`, and at the usual pace a whole drawing is in place inside it.
- A drawing that carries meaning says it in words too: `role="img"` and an `aria-label`, or `aria-hidden="true"` beside the words it illustrates.

::: note Less motion
All of this sits inside the reduced-motion guard. A reader who asked for less motion sees the drawing, whole, at once, and one with only `sw-out-draw` is simply gone.
:::
