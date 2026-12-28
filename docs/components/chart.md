---
title: Chart
summary: A few numbers drawn so they can be compared. Bars, a line, and a small line beside a figure, in ink and grey.
group: Data
order: 140
css: chart
icon: chart
---

::: example column
<figure class="sw-chart" style="width:min(100%,34rem);margin-inline:auto">
<figcaption><b>Type has the most tokens: twenty of the ninety-three.</b><span>Tokens in each of this system's nine groups.</span></figcaption>
<ul class="sw-bars" style="--of:20">
<li style="--v:20"><span class="sw-bars-name">Type</span><span class="sw-bars-bar"><i></i><b>20</b></span></li>
<li style="--v:16"><span class="sw-bars-name">Code</span><span class="sw-bars-bar"><i></i><b>16</b></span></li>
<li style="--v:14"><span class="sw-bars-name">Motion</span><span class="sw-bars-bar"><i></i><b>14</b></span></li>
<li style="--v:11"><span class="sw-bars-name">Measure</span><span class="sw-bars-bar"><i></i><b>11</b></span></li>
<li style="--v:9"><span class="sw-bars-name">Space</span><span class="sw-bars-bar"><i></i><b>9</b></span></li>
<li style="--v:8"><span class="sw-bars-name">Shape</span><span class="sw-bars-bar"><i></i><b>8</b></span></li>
<li style="--v:7"><span class="sw-bars-name">Colour</span><span class="sw-bars-bar"><i></i><b>7</b></span></li>
<li style="--v:4"><span class="sw-bars-name">Layers</span><span class="sw-bars-bar"><i></i><b>4</b></span></li>
<li style="--v:4"><span class="sw-bars-name">On a picture</span><span class="sw-bars-bar"><i></i><b>4</b></span></li>
</ul>
</figure>
:::

::: details The same numbers as a table
| Group | Tokens |
| --- | --- |
| Type | 20 |
| Code | 16 |
| Motion | 14 |
| Measure | 11 |
| Space | 9 |
| Shape | 8 |
| Colour | 7 |
| Layers | 4 |
| On a picture | 4 |
| All | 92 |
:::

## When to use it

- When the reader should compare a few numbers, and seeing them side by side is quicker than reading them.
- When there is something to say about them. A chart starts with a sentence that says what it shows.

One number is not a chart. Set it large with its unit: see [Stat](/components/stat/). How far along one thing is, is a [meter](/components/progress/). Exact values someone will look up are a [table](/components/table/).

## The rules

There are few, and they are what makes every chart here look like the same hand drew it.

- **Ink and grey.** One series is ink. A second is grey and has a different mark, a dashed line, so it is told apart by more than its shade. There is no third. Three things to compare are two charts, or a table.
- **Say it in words first.** The caption's first line is the finding: "Type has the most tokens". The second, in small print, says what was counted.
- **Label the mark.** A bar has its number at its end. A line has its name where it stops. No key off to the side to look back and forth at.
- **Thin marks.** A bar is fourteen pixels deep, a line two. The numbers are the content, the drawing only carries them.
- **The same numbers under it.** Every chart has its table folded beneath it, so nothing is said by the drawing alone.

::: do
<figure class="sw-chart" style="width:100%"><ul class="sw-bars" style="--of:20;--sw-bars-name:4rem"><li style="--v:20"><span class="sw-bars-name">Type</span><span class="sw-bars-bar"><i></i><b>20</b></span></li><li style="--v:16"><span class="sw-bars-name">Code</span><span class="sw-bars-bar"><i></i><b>16</b></span></li><li style="--v:14"><span class="sw-bars-name">Motion</span><span class="sw-bars-bar"><i></i><b>14</b></span></li></ul></figure>
---
Largest first, each number at the end of its bar, one colour.
:::
::: dont
A colour for every bar, a key beside the chart, gridlines, a 3D tilt, a pie. Each one asks the reader to work out the drawing before they can read the numbers.
:::

## Bars

For amounts of different things. A list: each row has a name, a bar from the left, and its number.

Each row gives its value in `--v`. The list gives the largest value in `--of`, and a bar is drawn as that share of the width. They are numbers, written in a `style` attribute because they are data.

Put the rows in an order that means something: largest first, unless the things have an order of their own.

A row that is there to be compared against, an average or last year or a fixed mark, gets `data-sw-quiet` and is drawn in grey.

::: example column
<figure class="sw-chart" style="width:min(100%,34rem);margin-inline:auto">
<figcaption><b>Even the shortest move is longer than the beat between two of them.</b><span>The five lengths a move can have, in milliseconds, against the beat that separates one item from the next.</span></figcaption>
<ul class="sw-bars" style="--of:700;--sw-bars-name:5.5rem">
<li style="--v:80" data-sw-quiet><span class="sw-bars-name">Beat</span><span class="sw-bars-bar"><i></i><b>80</b></span></li>
<li style="--v:100"><span class="sw-bars-name">Time 1</span><span class="sw-bars-bar"><i></i><b>100</b></span></li>
<li style="--v:160"><span class="sw-bars-name">Time 2</span><span class="sw-bars-bar"><i></i><b>160</b></span></li>
<li style="--v:240"><span class="sw-bars-name">Time 3</span><span class="sw-bars-bar"><i></i><b>240</b></span></li>
<li style="--v:400"><span class="sw-bars-name">Time 4</span><span class="sw-bars-bar"><i></i><b>400</b></span></li>
<li style="--v:700"><span class="sw-bars-name">Time 5</span><span class="sw-bars-bar"><i></i><b>700</b></span></li>
</ul>
</figure>
:::

::: details The same numbers as a table
| Token | Milliseconds |
| --- | --- |
| `--sw-beat` | 80 |
| `--sw-time-1` | 100 |
| `--sw-time-2` | 160 |
| `--sw-time-3` | 240 |
| `--sw-time-4` | 400 |
| `--sw-time-5` | 700 |
:::

## A line

For one thing as it changes along a scale: over time, or step by step. The scale runs up the left, the labels along the foot, and each line is named where it ends.

Move the pointer along it, or tab to it, and each point shows its numbers.

::: example column
<figure class="sw-chart" style="width:min(100%,38rem);margin-inline:auto">
<figcaption><b>Space passes type at the fifth step and ends well above it.</b><span>The nine steps of the spacing scale and the nine type sizes, in pixels. The two largest type sizes are shown at their largest.</span></figcaption>
<div class="sw-plot">
<div class="sw-plot-y" aria-hidden="true"><span style="--y:0%">0</span><span style="--y:33.33%">40</span><span style="--y:66.67%">80</span><span style="--y:100%">120</span></div>
<div class="sw-plot-area">
<svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Two lines over nine steps. Space rises from 4 to 112 pixels. Type rises from 12 to 72.">
<path class="sw-plot-grid" d="M0 100H100M0 66.67H100M0 33.33H100M0 0H100"/>
<path class="sw-plot-line sw-plot-line-2" d="M0 90L12.5 89.17L25 87.5L37.5 85.83L50 84.17L62.5 82.5L75 80L87.5 63.33L100 40"/>
<path class="sw-plot-line" d="M0 96.67L12.5 93.33L25 90L37.5 86.67L50 80L62.5 73.33L75 60L87.5 40L100 6.67"/>
</svg>
<span class="sw-plot-end" style="--y:93.33%">Space</span>
<span class="sw-plot-end sw-plot-end-2" style="--y:60%">Type</span>
<ul class="sw-plot-points" aria-label="Each step">
<li tabindex="0" style="--x:0%;--y:3.33%"><i></i><b>Step 1<span>Space 4</span>Type 12</b></li>
<li tabindex="0" style="--x:12.5%;--y:6.67%"><i></i><b>Step 2<span>Space 8</span>Type 13</b></li>
<li tabindex="0" style="--x:25%;--y:10%"><i></i><b>Step 3<span>Space 12</span>Type 15</b></li>
<li tabindex="0" style="--x:37.5%;--y:13.33%"><i></i><b>Step 4<span>Space 16</span>Type 17</b></li>
<li tabindex="0" style="--x:50%;--y:20%"><i></i><b>Step 5<span>Space 24</span>Type 19</b></li>
<li tabindex="0" style="--x:62.5%;--y:26.67%"><i></i><b>Step 6<span>Space 32</span>Type 21</b></li>
<li tabindex="0" style="--x:75%;--y:40%" data-sw-left><i></i><b>Step 7<span>Space 48</span>Type 24</b></li>
<li tabindex="0" style="--x:87.5%;--y:60%" data-sw-left><i></i><b>Step 8<span>Space 72</span>Type 44</b></li>
<li tabindex="0" style="--x:100%;--y:93.33%" data-sw-left><i></i><b>Step 9<span>Space 112</span>Type 72</b></li>
</ul>
</div>
<div class="sw-plot-x" aria-hidden="true"><span style="--x:0%">1</span><span style="--x:25%">3</span><span style="--x:50%">5</span><span style="--x:75%">7</span><span style="--x:100%">9</span></div>
</div>
</figure>
:::

::: details The same numbers as a table
| Step | Space, px | Type, px |
| --- | --- | --- |
| 1 | 4 | 12 |
| 2 | 8 | 13 |
| 3 | 12 | 15 |
| 4 | 16 | 17 |
| 5 | 24 | 19 |
| 6 | 32 | 21 |
| 7 | 48 | 24 |
| 8 | 72 | 44 at most |
| 9 | 112 | 72 at most |
:::

The drawing is an inline SVG a hundred units wide and a hundred tall, stretched to the plot, so a point is its share of the way across and its share of the way down. The lines keep their weight however it is stretched. Labels and points are placed over it with `--x` and `--y` as percentages.

The scale starts at nought. A line that starts its scale higher makes a small change look like a large one.

## A small line

`sw-spark` is a line with no scale and no labels, for the end of a row or beside a figure. It says which way a thing has been going and nothing more exact. The figure beside it says the rest.

::: example
<p class="sw-ui">A move takes from <b class="sw-strong sw-num">100</b> to <b class="sw-strong sw-num">700 ms</b> <span class="sw-spark" role="img" aria-label="Five lengths, each longer than the last by more"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 85.7L25 77.1L50 65.7L75 42.9L100 0"/></svg></span></p>
:::

## Words

- The first line of the caption is a sentence with the finding in it. "Tokens by group" is a label. "Type has the most tokens" is a finding.
- Units go in the small print or the scale, once. Not on every number.
- Round to what matters. `1,240`, not `1,239.6`.
- Names in a chart are the names used everywhere else on the page.

## Accessibility

- Colour carries nothing. The two series differ in shade and in mark, and each is named in words.
- Every number in the drawing is on the page as text: at the bar's end, in a point's label, and in the table underneath.
- The drawing has `role="img"` and a label that says what it shows in a sentence.
- The points of a line take the keyboard. Each shows its numbers on focus as it does under the pointer.
- Nothing moves. A chart is there to be read.
