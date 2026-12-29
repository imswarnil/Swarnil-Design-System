---
title: Stat
summary: One number and what it counts. A few of them make a row.
group: Display
order: 100
css: stat
icon: gauge
---

::: example column
<dl class="sw-stats">
<div class="sw-stat"><dt class="sw-stat-label">Greys</dt><dd class="sw-stat-num">7</dd></div>
<div class="sw-stat"><dt class="sw-stat-label">Sizes of type</dt><dd class="sw-stat-num">9</dd></div>
<div class="sw-stat"><dt class="sw-stat-label">Distances</dt><dd class="sw-stat-num">9</dd></div>
<div class="sw-stat"><dt class="sw-stat-label">Font files</dt><dd class="sw-stat-num">0</dd></div>
</dl>
:::

Three to six numbers worth a glance, under the top of a page or at the head of a section. The numbers on this page are the system's own, counted from its tokens. A number that is watched from week to week takes its change and a small line: see [A number that is followed](#a-number-that-is-followed). Facts that are words are [facts](/components/facts/).

## The shape of it

::: anatomy
<dl class="sw-stats" style="width:min(100%,26rem)">
<div class="sw-stat sw-stat-with"><span class="sw-tile">{{icon swatch}}</span><dt class="sw-stat-label">Greys</dt><dd class="sw-stat-num">7</dd></div>
<div class="sw-stat sw-stat-with"><span class="sw-tile">{{icon type}}</span><dt class="sw-stat-label">Sizes of type</dt><dd class="sw-stat-num">9</dd></div>
</dl>
---
.sw-stat-num | The number | Large, in figures of one width. Written second, shown first | top
.sw-stat-label | What it counts | A word or two: **Lessons**, **Minutes**, **Font files** | bottom
.sw-stat .sw-tile | A tile | `sw-stat-with` puts one before the number. Every stat in a row has one, or none does | left
:::

```html
<dl class="sw-stats">
  <div class="sw-stat"><dt class="sw-stat-label">Greys</dt><dd class="sw-stat-num">7</dd></div>
  <div class="sw-stat"><dt class="sw-stat-label">Font files</dt><dd class="sw-stat-num">0</dd></div>
</dl>
```

The row fits as many columns as there is room for and wraps the rest. On a phone it is two columns.

## Four more forms

::: example two
<div><dl class="sw-stats sw-stats-ruled"><div class="sw-stat"><dt class="sw-stat-label">Lengths of time</dt><dd class="sw-stat-num">5</dd></div><div class="sw-stat"><dt class="sw-stat-label">Curves</dt><dd class="sw-stat-num">5</dd></div><div class="sw-stat"><dt class="sw-stat-label">Tokens in all</dt><dd class="sw-stat-num">96</dd></div></dl><p class="sw-small"><b>sw-stats-ruled.</b> A hairline over and under, between the top of a page and what follows</p></div>
<div><div class="sw-stats"><a class="sw-stat" href="#top"><span class="sw-stat-label">Greys, on the Colour page</span><span class="sw-stat-num">7</span></a><a class="sw-stat" href="#top"><span class="sw-stat-label">Sizes, on the Typography page</span><span class="sw-stat-num">9</span></a></div><p class="sw-small"><b>A link.</b> A stat can lead to the thing it counts. The label turns to ink under the pointer</p></div>
<div><div class="sw-stat sw-stat-lg"><span class="sw-stat-label">Colours that are not grey</span><span class="sw-stat-num">0</span></div><p class="sw-small"><b>sw-stat-lg.</b> One number as large as a title, for the figure a page turns on</p></div>
<div><dl class="sw-stats"><div class="sw-stat sw-stat-with"><span class="sw-tile">{{icon zap}}</span><dt class="sw-stat-label">Curves</dt><dd class="sw-stat-num">5</dd></div><div class="sw-stat sw-stat-with"><span class="sw-tile">{{icon clock}}</span><dt class="sw-stat-label">Lengths of time</dt><dd class="sw-stat-num">5</dd></div></dl><p class="sw-small"><b>sw-stat-with.</b> A tile whose icon says what is being counted</p></div>
:::

## On a page

Under a course's title, the row says what you are taking on before the first lesson does.

::: example column
<div class="sw-stack sw-stack-4 ds-fit-lg ds-fit-mid">
<div class="sw-stack sw-stack-2"><h3 class="sw-h1">The camera you already have</h3><p class="sw-quiet">Six short lessons that use the camera in your pocket and nothing else.</p></div>
<dl class="sw-stats sw-stats-ruled"><div class="sw-stat"><dt class="sw-stat-label">Lessons</dt><dd class="sw-stat-num">6</dd></div><div class="sw-stat"><dt class="sw-stat-label">Minutes</dt><dd class="sw-stat-num">72</dd></div><div class="sw-stat"><dt class="sw-stat-label">Things to buy</dt><dd class="sw-stat-num">0</dd></div></dl>
<ol class="sw-rows"><li><a class="sw-row" href="#top"><span class="sw-row-num">1</span><span class="sw-row-text"><span class="sw-row-name">Light before lenses</span></span><span class="sw-row-end">{{icon play 16}}9 min</span></a></li><li><a class="sw-row" href="#top"><span class="sw-row-num">2</span><span class="sw-row-text"><span class="sw-row-name">Where to stand</span></span><span class="sw-row-end">{{icon play 16}}12 min</span></a></li></ol>
</div>
:::

## A number that is followed

In a tool, a figure is looked at every week, and what the reader wants to know is whether it moved. Then a stat takes two more things: how far it moved since the period before, and a small line of how it got there.

::: example column
<div class="sw-stack sw-stack-3">
<p class="sw-small sw-quiet">The last 30 days, each against the 30 days before</p>
<dl class="sw-stats">
<div class="sw-stat"><dt class="sw-stat-label">Visits</dt><dd class="sw-stat-num">4,600</dd><dd class="sw-stat-change">{{icon arrow-up}}<span class="sw-sr">Up </span>15%</dd><dd class="sw-stat-line"><span class="sw-spark" role="img" aria-label="Visits a day over 30 days, higher in the last ten"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 81.97L3.45 73.19L6.9 63.16L10.34 67.55L13.79 75.07L17.24 88.24L20.69 92L24.14 78.21L27.59 68.81L31.03 56.9L34.48 61.28L37.93 65.67L41.38 81.34L44.83 85.1L48.28 73.82L51.72 62.54L55.17 50.63L58.62 53.76L62.07 61.91L65.52 75.7L68.97 79.46L72.41 62.54L75.86 45.61L79.31 21.79L82.76 8L86.21 17.4L89.66 37.46L93.1 44.36L96.55 33.07L100 28.06"/></svg></span></dd></div>
<div class="sw-stat"><dt class="sw-stat-label">Members</dt><dd class="sw-stat-num">122</dd><dd class="sw-stat-change">{{icon arrow-up}}<span class="sw-sr">Up </span>14</dd><dd class="sw-stat-line"><span class="sw-spark" role="img" aria-label="Members over 30 days, rising steadily"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 92L3.45 92L6.9 86L10.34 86L13.79 80L17.24 80L20.69 80L24.14 74L27.59 74L31.03 68L34.48 68L37.93 68L41.38 62L44.83 62L48.28 56L51.72 56L55.17 50L58.62 50L62.07 50L65.52 44L68.97 44L72.41 38L75.86 32L79.31 26L82.76 20L86.21 20L89.66 14L93.1 14L96.55 8L100 8"/></svg></span></dd></div>
<div class="sw-stat"><dt class="sw-stat-label">Letters opened</dt><dd class="sw-stat-num">61%</dd><dd class="sw-stat-change">{{icon arrow-down}}<span class="sw-sr">Down </span>3 points</dd><dd class="sw-stat-line"><span class="sw-spark" role="img" aria-label="The share of letters opened over 30 days, a little lower"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 8L3.45 22L6.9 8L10.34 36L13.79 22L17.24 36L20.69 50L24.14 36L27.59 50L31.03 64L34.48 50L37.93 64L41.38 64L44.83 78L48.28 64L51.72 78L55.17 92L58.62 78L62.07 78L65.52 92L68.97 78L72.41 64L75.86 78L79.31 92L82.76 78L86.21 78L89.66 92L93.1 78L96.55 78L100 78"/></svg></span></dd></div>
<div class="sw-stat"><dt class="sw-stat-label">Comments</dt><dd class="sw-stat-num">38</dd><dd class="sw-stat-change">{{icon arrow-up}}<span class="sw-sr">Up </span>9</dd><dd class="sw-stat-line"><span class="sw-spark" role="img" aria-label="Comments in each seven days, rising towards the end"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 92L3.45 92L6.9 80L10.34 74L13.79 74L17.24 68L20.69 68L24.14 62L27.59 56L31.03 62L34.48 68L37.93 62L41.38 56L44.83 56L48.28 62L51.72 62L55.17 50L58.62 38L62.07 38L65.52 50L68.97 44L72.41 38L75.86 26L79.31 20L82.76 20L86.21 20L89.66 14L93.1 8L96.55 14L100 26"/></svg></span></dd></div>
</dl>
</div>
:::

```html
<dl class="sw-stats">
  <div class="sw-stat">
    <dt class="sw-stat-label">Visits</dt>
    <dd class="sw-stat-num">4,600</dd>
    <dd class="sw-stat-change"><svg class="sw-icon">…</svg><span class="sw-sr">Up </span>15%</dd>
    <dd class="sw-stat-line"><span class="sw-spark" role="img" aria-label="Visits a day, from about 150 to about 200">…</span></dd>
  </div>
</dl>
```

- **`sw-stat-change`** sits beside the number: an arrow and how far. The arrow says which way, and the word "Up" or "Down" is written for a screen reader.
- **`sw-stat-line`** holds a small line from [Chart](/components/chart/), as wide as the stat. It has no scale: it says which way things went, and nothing more exact.
- **What it is compared with is said once**, for the whole row: "each against the 30 days before". Every figure in a row is compared with the same thing.
- Either piece can be used without the other.
- Four of them stand four across or two by two, never three with one left over.

::: example two
<div><dl class="sw-stats"><div class="sw-stat"><dt class="sw-stat-label">Members</dt><dd class="sw-stat-num">122</dd><dd class="sw-stat-change">{{icon arrow-up}}<span class="sw-sr">Up </span>14</dd></div><div class="sw-stat"><dt class="sw-stat-label">Letters opened</dt><dd class="sw-stat-num">61%</dd><dd class="sw-stat-change">{{icon arrow-down}}<span class="sw-sr">Down </span>3 points</dd></div></dl><p class="sw-small"><b>The change alone.</b> A count moves by a count, a share by points</p></div>
<div><dl class="sw-stats"><div class="sw-stat"><dt class="sw-stat-label">Visits</dt><dd class="sw-stat-num">4,600</dd><dd class="sw-stat-line"><span class="sw-spark" role="img" aria-label="Visits a day over 30 days, higher in the last ten"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 81.97L3.45 73.19L6.9 63.16L10.34 67.55L13.79 75.07L17.24 88.24L20.69 92L24.14 78.21L27.59 68.81L31.03 56.9L34.48 61.28L37.93 65.67L41.38 81.34L44.83 85.1L48.28 73.82L51.72 62.54L55.17 50.63L58.62 53.76L62.07 61.91L65.52 75.7L68.97 79.46L72.41 62.54L75.86 45.61L79.31 21.79L82.76 8L86.21 17.4L89.66 37.46L93.1 44.36L96.55 33.07L100 28.06"/></svg></span></dd></div><div class="sw-stat"><dt class="sw-stat-label">Comments</dt><dd class="sw-stat-num">38</dd><dd class="sw-stat-line"><span class="sw-spark" role="img" aria-label="Comments in each seven days, rising towards the end"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 92L3.45 92L6.9 80L10.34 74L13.79 74L17.24 68L20.69 68L24.14 62L27.59 56L31.03 62L34.48 68L37.93 62L41.38 56L44.83 56L48.28 62L51.72 62L55.17 50L58.62 38L62.07 38L65.52 50L68.97 44L72.41 38L75.86 26L79.31 20L82.76 20L86.21 20L89.66 14L93.1 8L96.55 14L100 26"/></svg></span></dd></div></dl><p class="sw-small"><b>The line alone.</b> When how it went matters more than by how much</p></div>
:::

::: do
<dl class="sw-stats" style="width:100%"><div class="sw-stat"><dt class="sw-stat-label">Letters opened</dt><dd class="sw-stat-num">61%</dd><dd class="sw-stat-change">{{icon arrow-down}}<span class="sw-sr">Down </span>3 points</dd></div></dl>
---
Which way and how far, in grey. Whether that is bad is for the reader to say.
:::
::: dont
<dl class="sw-stats" style="width:100%"><div class="sw-stat"><dt class="sw-stat-label">Letters opened</dt><dd class="sw-stat-num">61%</dd><dd class="sw-stat-change" style="color:#d92d20">{{icon arrow-down}}4.7%</dd></div></dl>
---
Red for down, and a percentage of a percentage. The system has no colour for good and bad, and a share moves by points.
:::

## Only true numbers

A stat is read as a fact. So it is one.

::: do
<dl class="sw-stats" style="width:100%"><div class="sw-stat"><dt class="sw-stat-label">Lessons</dt><dd class="sw-stat-num">6</dd></div><div class="sw-stat"><dt class="sw-stat-label">Minutes</dt><dd class="sw-stat-num">72</dd></div></dl>
---
Two numbers that were counted. A short row is fine.
:::
::: dont
<dl class="sw-stats" style="width:100%"><div class="sw-stat"><dt class="sw-stat-label">Happy readers</dt><dd class="sw-stat-num">10k+</dd></div><div class="sw-stat"><dt class="sw-stat-label">Satisfaction</dt><dd class="sw-stat-num">99%</dd></div></dl>
---
A count of people nobody wrote down, rounded up, and a number made to fill the row.
:::

- Never a count of people, such as subscribers or members, that the owner of the page has not written down themselves.
- Never rounded up. **1.9k** is not "2k+". Thousands are **1.9k** or **1,900**, the same way across a row.
- A unit goes with the number when it is short (**72 min**, **4.8 km**) and in the label when it is not.
- No colour and no word to say a number is good. A change is said with its direction and its size, against a period that is named: up 15% on the 30 days before.

## Accessibility

- The label and the number are read together, label first.
- Figures are all one width, so a column of them lines up.
- An icon in a tile is hidden from screen readers. The label says what is counted.
- The arrow of a change is hidden too, so its direction is written beside it in words only a screen reader gets: `<span class="sw-sr">Up </span>`.
- A small line has `role="img"` and a label that says in words what it shows.

## Related

[Facts](/components/facts/), [Chart](/components/chart/), [Tile](/components/tile/).
