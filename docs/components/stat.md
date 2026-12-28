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

The numbers on this page are the system's own, counted from its tokens.

## When to use it

When a number is worth a glance and can be said in a word or two: how many, how long, how much. Three to six in a row, under the top of a page or at the head of a section.

For a number that changes over time, use a [chart](/components/chart/). For facts that are words, use [facts](/components/facts/).

## Only true numbers

A stat is read as a fact. So it is one.

- Never a number that was made up to fill the row.
- Never a count of people, such as subscribers or members, that the owner of the page has not written down themselves.
- Never rounded up. **1.9k** is not "2k+".
- If the number is not known yet, leave the stat out. A row of three is fine.

## The shape of it

A `<dl>`. Each stat is a `<div>` with the label in a `<dt>` and the number in a `<dd>`. They are written label first, which is the right order for a screen reader, and shown number first.

```html
<dl class="sw-stats">
  <div class="sw-stat"><dt class="sw-stat-label">Greys</dt><dd class="sw-stat-num">7</dd></div>
  <div class="sw-stat"><dt class="sw-stat-label">Font files</dt><dd class="sw-stat-num">0</dd></div>
</dl>
```

The row fits as many columns as there is room for and wraps the rest. On a phone it is two columns.

## With a rule above and below

`sw-stats-ruled` draws a hairline over and under the row, for the stats that sit between the top of a page and what follows.

::: example column
<dl class="sw-stats sw-stats-ruled">
<div class="sw-stat"><dt class="sw-stat-label">Lengths of time</dt><dd class="sw-stat-num">5</dd></div>
<div class="sw-stat"><dt class="sw-stat-label">Curves</dt><dd class="sw-stat-num">4</dd></div>
<div class="sw-stat"><dt class="sw-stat-label">Tokens in all</dt><dd class="sw-stat-num">93</dd></div>
</dl>
:::

## With a tile

`sw-stat-with` puts a [tile](/components/tile/) before the number. The icon in it says what is being counted. Use it for every stat in a row or for none.

::: example column
<dl class="sw-stats">
<div class="sw-stat sw-stat-with"><span class="sw-tile">{{icon swatch}}</span><dt class="sw-stat-label">Greys</dt><dd class="sw-stat-num">7</dd></div>
<div class="sw-stat sw-stat-with"><span class="sw-tile">{{icon type}}</span><dt class="sw-stat-label">Sizes of type</dt><dd class="sw-stat-num">9</dd></div>
<div class="sw-stat sw-stat-with"><span class="sw-tile">{{icon zap}}</span><dt class="sw-stat-label">Curves</dt><dd class="sw-stat-num">4</dd></div>
</dl>
:::

## A stat that goes somewhere

A stat can be a link to the thing it counts. The label turns to ink under the pointer. In a list of links, each stat is an `<a class="sw-stat">` holding two spans.

::: example column
<div class="sw-stats">
<a class="sw-stat" href="#a-stat-that-goes-somewhere"><span class="sw-stat-label">Greys, on the Colour page</span><span class="sw-stat-num">7</span></a>
<a class="sw-stat" href="#a-stat-that-goes-somewhere"><span class="sw-stat-label">Sizes, on the Typography page</span><span class="sw-stat-num">9</span></a>
</div>
:::

## One number alone

`sw-stat-lg` is a single number as large as a title, for the one figure a page turns on.

::: example
<div class="sw-stat sw-stat-lg"><span class="sw-stat-label">Colours that are not grey</span><span class="sw-stat-num">0</span></div>
:::

## Words

- The label is what is counted, in a word or two: **Lessons**, **Minutes**, **Font files**.
- A unit goes with the number when it is short (**72 min**, **4.8 km**) and in the label when it is not.
- Thousands are **1.9k** or **1,900**, the same way in every stat of a row.
- No sign, arrow or colour to say a number is good. If it went up, say so in a sentence.

## Accessibility

- The label and the number are read together, label first.
- Figures are all one width, so a column of them lines up.
- An icon in a tile is hidden from screen readers. The label says what is counted.
