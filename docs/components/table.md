---
title: Table
summary: For things that each have the same few facts. Rules between rows, none between columns, no stripes.
group: Display
order: 88
css: table
icon: grid
---

::: example column
<div class="sw-table"><table>
<thead><tr><th>Token</th><th>What it is for</th><th class="sw-num">Seconds</th></tr></thead>
<tbody>
<tr><th><code>--sw-time-1</code></th><td>A press</td><td class="sw-num">0.10</td></tr>
<tr><th><code>--sw-time-2</code></th><td>An answer under the pointer</td><td class="sw-num">0.16</td></tr>
<tr><th><code>--sw-time-3</code></th><td>Something opening</td><td class="sw-num">0.24</td></tr>
<tr><th><code>--sw-time-4</code></th><td>Something arriving</td><td class="sw-num">0.40</td></tr>
<tr><th><code>--sw-time-5</code></th><td>The beat of a video</td><td class="sw-num">0.70</td></tr>
</tbody>
</table></div>
:::

## When to use it

When several things have the same facts and a reader will compare them: tokens and their values, plans and what is in each, lessons and their lengths.

For a few facts about one thing, use [facts](/components/facts/). For a list a reader picks from, use [rows](/components/rows/). A table is for reading across.

## The shape of it

A plain `<table>` inside a `<div class="sw-table">`. The wrapper is what lets a wide table scroll sideways inside its own box on a phone, so the page itself never does.

```html
<div class="sw-table">
  <table>
    <thead><tr><th>Token</th><th>What it is for</th><th class="sw-num">Seconds</th></tr></thead>
    <tbody>
      <tr><th>--sw-time-1</th><td>A press</td><td class="sw-num">0.10</td></tr>
    </tbody>
  </table>
</div>
```

- The head is small print with a line of ink under it.
- A hairline runs under each row, and nothing runs between columns.
- The first cell of a row is a `<th>` when it names the row. It is set heavier.

## Numbers

`sw-num` on a cell and on its heading sets the column against the right edge in figures that are all one width, so the digits line up and can be compared down the column.

## Rows you can press

`sw-table-press` makes each row answer with the soft ground. Use it only when pressing a row does something.

::: example column
<div class="sw-table sw-table-press"><table>
<thead><tr><th>File</th><th>What it holds</th><th>Kind</th></tr></thead>
<tbody>
<tr><th>system.css</th><td>Every part, in one stylesheet</td><td>CSS</td></tr>
<tr><th>tokens.css</th><td>The tokens and nothing else</td><td>CSS</td></tr>
<tr><th>tokens.json</th><td>The same tokens, as data</td><td>JSON</td></tr>
</tbody>
</table></div>
:::

## Closer together

`sw-table-tight` takes some air out of each row, for a long reference table.

::: example column
<div class="sw-table sw-table-tight"><table>
<thead><tr><th>Key</th><th>What it does</th></tr></thead>
<tbody>
<tr><th><span class="sw-kbd">/</span></th><td>Open search</td></tr>
<tr><th><span class="sw-kbd">Esc</span></th><td>Close whatever is open</td></tr>
<tr><th><span class="sw-kbd">Tab</span></th><td>Go to the next thing you can press</td></tr>
</tbody>
</table></div>
:::

## On a phone

A table that does not fit scrolls sideways inside its wrapper. Keep the column that names the row first, so it is the one still in view. If a table has more than five columns, ask whether it is two tables.

::: do
<div class="sw-table" style="width:100%"><table><thead><tr><th>Plan</th><th class="sw-num">Lessons</th></tr></thead><tbody><tr><th>Free</th><td class="sw-num">2</td></tr><tr><th>Member</th><td class="sw-num">6</td></tr></tbody></table></div>
---
Lines under rows only. The eye reads across without help.
:::
::: dont
<div class="sw-table" style="width:100%"><table style="border:1px solid var(--sw-line)"><thead><tr><th style="border-right:1px solid var(--sw-line);padding-left:.5rem">Plan</th><th class="sw-num" style="padding-right:.5rem">Lessons</th></tr></thead><tbody><tr style="background:var(--sw-soft)"><th style="border-right:1px solid var(--sw-line);padding-left:.5rem">Free</th><td class="sw-num" style="padding-right:.5rem">2</td></tr><tr><th style="border-right:1px solid var(--sw-line);padding-left:.5rem">Member</th><td class="sw-num" style="padding-right:.5rem">6</td></tr></tbody></table></div>
---
A box round it, lines between columns and striped rows. Three ways of drawing the same grid.
:::

## Words

- A heading is one or two words.
- Cells are short. A cell that needs a paragraph means the table is the wrong part.
- An empty cell is left empty. Do not fill it with "N/A" or a dash.

## Accessibility

- Real `<th>` cells in the head, and a `<th>` at the start of each row when it names the row. A screen reader then reads "Member, Lessons, 6".
- Do not use a table to lay out a page.
- A table that scrolls keeps its words inside its own box; nothing hidden for screen readers may sit outside it.
