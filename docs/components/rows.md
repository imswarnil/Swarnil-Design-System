---
title: Rows
summary: The way to list anything. One line each, a hairline between, and the soft ground when one answers.
group: Display
order: 82
css: row
icon: list
---

::: example column
<ul class="sw-rows">
<li><a class="sw-row" href="#top"><span class="sw-tile">{{icon pen}}</span><span class="sw-row-text"><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">Eleven viewings and one question.</span></span><span class="sw-row-end">12 Nov{{icon right 16}}</span></a></li>
<li><a class="sw-row" href="#top"><span class="sw-tile">{{icon play}}</span><span class="sw-row-text"><span class="sw-row-name">What the move cost</span><span class="sw-row-line">Every receipt from the first month.</span></span><span class="sw-row-end">3 Nov{{icon right 16}}</span></a></li>
<li><a class="sw-row" href="#top"><span class="sw-tile">{{icon cap}}</span><span class="sw-row-text"><span class="sw-row-name">The camera you already have</span><span class="sw-row-line">Six lessons, no new gear.</span></span><span class="sw-row-end">Course{{icon right 16}}</span></a></li>
</ul>
:::

Rows are the default for any list: posts, lessons, projects, search results, things in a sidebar. Reach for [cards](/components/card/) only when the picture is what a reader chooses by.

## What a row holds

::: anatomy column
<ul class="sw-rows"><li><a class="sw-row" href="#top"><span class="sw-tile">{{icon play}}</span><span class="sw-row-text"><span class="sw-row-name">What the move cost</span><span class="sw-row-line" style="width:fit-content">Every receipt from the first month, added up.</span><span class="sw-row-notes" style="width:fit-content"><span>Video</span><span>14 min</span></span></span><span class="sw-row-end">3 Nov{{icon right 16}}</span></a></li></ul>
---
.sw-tile | The start | What kind of thing it is: a tile, a small picture, a face or a number. It can be left out | left
.sw-row-name | The name | The thing's own title. The only piece that is needed | top
.sw-row-line | The line | One sentence about it, or less | right
.sw-row-notes | Small print | A kind, a length, a place | right
.sw-row-end | The end | One small fact, and an arrow if the row goes somewhere | right
:::

```html
<ul class="sw-rows">
  <li><a class="sw-row" href="/videos/what-the-move-cost/">
    <span class="sw-tile"><svg class="sw-icon">…</svg></span>
    <span class="sw-row-text">
      <span class="sw-row-name">What the move cost</span>
      <span class="sw-row-line">Every receipt from the first month, added up.</span>
      <span class="sw-row-notes"><span>Video</span><span>14 min</span></span>
    </span>
    <span class="sw-row-end">3 Nov</span>
  </a></li>
</ul>
```

## What starts a row

::: example two
<div><ul class="sw-rows"><li><a class="sw-row" href="#top"><span class="sw-row-text"><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">Eleven viewings and one question.</span></span><span class="sw-row-end">12 Nov</span></a></li><li><a class="sw-row" href="#top"><span class="sw-row-text"><span class="sw-row-name">The first month, in receipts</span><span class="sw-row-line">What it cost, added up.</span></span><span class="sw-row-end">3 Nov</span></a></li></ul><p class="sw-small"><b>Nothing.</b> When every row is the same kind, an icon says nothing</p></div>
<div><ul class="sw-rows"><li><a class="sw-row" href="#top"><span class="sw-tile">{{icon pen}}</span><span class="sw-row-text"><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">Eleven viewings and one question.</span></span><span class="sw-row-end">12 Nov</span></a></li><li><a class="sw-row" href="#top"><span class="sw-tile">{{icon play}}</span><span class="sw-row-text"><span class="sw-row-name">What the move cost</span><span class="sw-row-line">Every receipt, added up.</span></span><span class="sw-row-end">3 Nov</span></a></li></ul><p class="sw-small"><b>sw-tile.</b> A mixed list: a pen for a post, a play mark for a video</p></div>
<div><ul class="sw-rows"><li><a class="sw-row" href="#top"><span class="sw-row-pic"><img src="/assets/photos/canal-town.jpg" alt="A canal between old houses" width="1600" height="1067" loading="lazy"></span><span class="sw-row-text"><span class="sw-row-name">A week by the canal</span><span class="sw-row-notes"><span>Travel</span><span>8 min</span></span></span><span class="sw-row-end">14 Oct</span></a></li><li><a class="sw-row" href="#top"><span class="sw-row-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="Cliffs over the sea" width="1600" height="1067" loading="lazy"></span><span class="sw-row-text"><span class="sw-row-name">The road along the coast</span><span class="sw-row-notes"><span>Travel</span><span>11 min</span></span></span><span class="sw-row-end">2 Oct</span></a></li></ul><p class="sw-small"><b>sw-row-pic.</b> A picture at sixteen by nine, for videos and places</p></div>
<div><ol class="sw-rows"><li><a class="sw-row" href="#top"><span class="sw-row-num">1</span><span class="sw-row-text"><span class="sw-row-name">Light before lenses</span></span><span class="sw-row-end">{{icon play 16}}9 min</span></a></li><li><a class="sw-row" href="#top"><span class="sw-row-num">2</span><span class="sw-row-text"><span class="sw-row-name">Where to stand</span></span><span class="sw-row-end">{{icon play 16}}12 min</span></a></li><li><a class="sw-row" href="#top"><span class="sw-row-num">3</span><span class="sw-row-text"><span class="sw-row-name">Sound is half of it</span></span><span class="sw-row-end">{{icon lock 16}}Members</span></a></li></ol><p class="sw-small"><b>sw-row-num.</b> A list in an order: episodes, lessons. The list is an <code>ol</code></p></div>
:::

A [face](/components/face/) starts a row about a person the same way.

## Closer together

`sw-rows-tight` on the list, for many short things: a sidebar, a list of files, search results.

::: example column
<div class="ds-beside">
<div class="ds-beside-page"><p>The camera you already have</p><img src="/assets/photos/hands-camera.jpg" alt="A camera held in two hands" width="1600" height="1067" loading="lazy"><p>Six short lessons that use the camera in your pocket and nothing else. Each one ends with a thing to go and shoot.</p></div>
<aside class="sw-widget"><h3 class="sw-widget-title">In this course</h3>
<ol class="sw-rows sw-rows-tight">
<li><a class="sw-row" href="#top"><span class="sw-row-num">1</span><span class="sw-row-text"><span class="sw-row-name">Light before lenses</span></span></a></li>
<li><a class="sw-row" href="#top"><span class="sw-row-num">2</span><span class="sw-row-text"><span class="sw-row-name">Where to stand</span></span></a></li>
<li><a class="sw-row" href="#top"><span class="sw-row-num">3</span><span class="sw-row-text"><span class="sw-row-name">Sound is half of it</span></span></a></li>
<li><a class="sw-row" href="#top"><span class="sw-row-num">4</span><span class="sw-row-text"><span class="sw-row-name">One take, no cuts</span></span></a></li>
</ol></aside>
</div>
:::

## Three to a line

`sw-rows-3` on the list, for a page that has no sidebar and is as wide as the window lets it be. A row that runs the whole of such a page puts its name at one edge and its end at the other, with nothing between. Three to a line keeps each row short enough to read.

The list measures itself, not the window. At 70rem or wider it is three columns. Narrower, it is one under another, and never two with one left over. This column is narrower than that, so here you see the narrow form: the three-column form is on [all the projects](/patterns/portfolio/), under "Being built".

::: example column
<ul class="sw-rows sw-rows-3">
<li><a class="sw-row" href="#three-to-a-line"><span class="sw-tile">{{icon ruler}}</span><span class="sw-row-text"><span class="sw-row-name">Margins</span><span class="sw-row-line">Reads a page of text and points at the spacing a tired eye misses.</span><span class="sw-row-notes"><span>Tool</span><span>Started October</span></span></span><span class="sw-row-end">{{icon right 16}}</span></a></li>
<li><a class="sw-row" href="#three-to-a-line"><span class="sw-tile">{{icon feather}}</span><span class="sw-row-text"><span class="sw-row-name">Field notes</span><span class="sw-row-line">A theme for a notebook kept in public.</span><span class="sw-row-notes"><span>Theme</span><span>Started September</span></span></span><span class="sw-row-end">{{icon right 16}}</span></a></li>
<li><a class="sw-row" href="#three-to-a-line"><span class="sw-tile">{{icon route}}</span><span class="sw-row-text"><span class="sw-row-name">Trip log</span><span class="sw-row-line">Every journey as one line of stops, on one page.</span><span class="sw-row-notes"><span>Website</span><span>Started August</span></span></span><span class="sw-row-end">{{icon right 16}}</span></a></li>
</ul>
:::

Use it for a short list of things of one kind. A long list stays in one column, where the eye only goes down.

## How a row answers

The soft ground comes up behind the whole row, a little wider than the row, so nothing in it moves. The arrow at the end steps forward. A row that is not a link does not answer.

::: do
<ul class="sw-rows" style="width:100%"><li><a class="sw-row" href="#top"><span class="sw-tile">{{icon pen}}</span><span class="sw-row-text"><span class="sw-row-name">One name</span><span class="sw-row-line">One line about it.</span></span><span class="sw-row-end">12 Nov</span></a></li></ul>
---
A kind, a name, a line, one fact.
:::
::: dont
<ul class="sw-rows" style="width:100%"><li><a class="sw-row" href="#top"><span class="sw-tile">{{icon star}}</span><span class="sw-row-text"><span class="sw-row-name">One name</span><span class="sw-row-line">One line about it.</span><span class="sw-tags" style="margin-top:.375rem"><span class="sw-tag">New</span><span class="sw-tag">Popular</span><span class="sw-tag">Long</span></span></span><span class="sw-row-end">12 Nov · 6 min · 3 notes</span></a></li></ul>
---
A star for decoration, three tags and three facts. A row is read in a glance or it is not read.
:::
::: do
<ul class="sw-rows" style="width:100%"><li><a class="sw-row" href="#top"><span class="sw-row-text"><span class="sw-row-name">A flat in two weeks</span></span><span class="sw-row-end">12 Nov</span></a></li><li><a class="sw-row" href="#top"><span class="sw-row-text"><span class="sw-row-name">The first month</span></span><span class="sw-row-end">3 Nov</span></a></li></ul>
---
Rows before boxes. A hairline is enough to tell two things apart.
:::
::: dont
<div style="display:grid;gap:.5rem;width:100%"><div style="padding:.75rem 1rem;border:1px solid var(--sw-line);border-radius:.875rem;box-shadow:0 .375rem 1rem rgb(0 0 0/.1)"><span class="sw-row-name">A flat in two weeks</span></div><div style="padding:.75rem 1rem;border:1px solid var(--sw-line);border-radius:.875rem;box-shadow:0 .375rem 1rem rgb(0 0 0/.1)"><span class="sw-row-name">The first month</span></div></div>
---
A box and a shadow round every line of a list.
:::

## Words

- The name is the thing's own title. Do not cut it short in the HTML; let it wrap.
- The line is one sentence, or less.
- The end holds one fact: a date, a length, a kind. Dates are short: **12 Nov**, and the year only when it is not this year.

## Accessibility

- The list is a real list, so a screen reader says how many rows there are. Use `<ol>` when the order matters.
- The whole row is one link. Do not put a second link or a button inside it.
- The icon at the start is hidden from screen readers when the row's words already say the kind; if they do not, say it in the small print.

## Related

[Section head](/components/head/), [Card](/components/card/), [Tile](/components/tile/), [A list of things](/patterns/list/).
