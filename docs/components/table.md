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
</tbody>
</table></div>
:::

A table is for reading across: several things with the same facts, which a reader will compare. A few facts about one thing are [facts](/components/facts/); a list a reader picks from is [rows](/components/rows/). In a tool, where rows are sorted, ticked and opened, it is [a table that is worked](#a-table-that-is-worked).

## The shape of it

::: anatomy column
<div class="sw-table"><table>
<thead><tr><th>Lesson</th><th>What it covers</th><th class="sw-num">Minutes</th></tr></thead>
<tbody>
<tr><th>Light before lenses</th><td>Where to put the window</td><td class="sw-num">9</td></tr>
<tr><th>Where to stand</th><td>Three sizes of shot</td><td class="sw-num">12</td></tr>
</tbody>
</table></div>
---
.sw-table | The wrapper | What lets a wide table scroll sideways inside its own box, so the page never does | bottom
thead th | The head | Small print with a line of ink under it. One or two words | top
tbody th | The row's name | The first cell, a `th`, set heavier. It stays in view when the table scrolls | left
td.sw-num | A number | `sw-num` on the cell and its heading: against the right edge, in figures of one width | right
:::

```html
<div class="sw-table">
  <table>
    <thead><tr><th>Lesson</th><th>What it covers</th><th class="sw-num">Minutes</th></tr></thead>
    <tbody>
      <tr><th>Light before lenses</th><td>Where to put the window</td><td class="sw-num">9</td></tr>
    </tbody>
  </table>
</div>
```

A hairline runs under each row, and nothing runs between columns.

## Two more forms

::: example two
<div><div class="sw-table sw-table-press"><table>
<thead><tr><th>File</th><th>What it holds</th></tr></thead>
<tbody>
<tr><th>system.css</th><td>Every part</td></tr>
<tr><th>tokens.css</th><td>The tokens alone</td></tr>
<tr><th>tokens.json</th><td>The tokens, as data</td></tr>
</tbody>
</table></div><p class="sw-small"><b>sw-table-press.</b> Each row answers with the soft ground. Only when pressing a row does something</p></div>
<div><div class="sw-table sw-table-tight"><table>
<thead><tr><th>Key</th><th>What it does</th></tr></thead>
<tbody>
<tr><th><span class="sw-kbd">/</span></th><td>Open search</td></tr>
<tr><th><span class="sw-kbd">Esc</span></th><td>Close whatever is open</td></tr>
<tr><th><span class="sw-kbd">Tab</span></th><td>The next thing you can press</td></tr>
</tbody>
</table></div><p class="sw-small"><b>sw-table-tight.</b> Less air in each row, for a long reference table</p></div>
:::

## A table that is worked

In a tool a table is not only read. Its rows are searched, narrowed, sorted, ticked and opened. `sw-table-work` holds the table and the three things that go round it.

::: anatomy column
<div class="sw-table-work">
<div class="sw-table-tools">
<label class="sw-input-with"><span class="sw-sr">Search the members</span>{{icon search 16}}<input class="sw-input sw-input-sm" type="search" placeholder="A name or an address"></label>
<nav class="sw-tabs" aria-label="Which members"><a href="#top" aria-current="true">All<span class="sw-count">122</span></a><a href="#top">Get the letter<span class="sw-count">96</span></a></nav>
</div>
<div class="sw-table sw-table-tight"><table>
<thead><tr><th class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick every member on this page"></label></th><th><a class="sw-table-sort" href="#top">Member{{icon sort 14}}</a></th><th class="sw-table-extra">The letter</th><th aria-sort="descending"><a class="sw-table-sort" href="#top">Joined{{icon arrow-down 14}}</a></th><th class="sw-table-extra">Last here</th><th class="sw-num sw-table-extra"><a class="sw-table-sort" href="#top">Comments{{icon sort 14}}</a></th></tr></thead>
<tbody>
<tr><td class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick A. Reader"></label></td><th><a class="sw-table-name" href="#top" aria-current="true"><span class="sw-face sw-face-sm" aria-hidden="true">A</span><span><b>A. Reader</b><small>a.reader@example.com</small></span></a></th><td class="sw-table-extra">Gets it</td><td>12 Dec</td><td class="sw-table-extra">Today</td><td class="sw-num sw-table-extra">3</td></tr>
<tr><td class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick B. Viewer"></label></td><th><a class="sw-table-name" href="#top"><span class="sw-face sw-face-sm" aria-hidden="true">B</span><span><b>B. Viewer</b><small>b.viewer@example.com</small></span></a></th><td class="sw-table-extra">Gets it</td><td>11 Dec</td><td class="sw-table-extra">Yesterday</td><td class="sw-num sw-table-extra">0</td></tr>
<tr><td class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick C. Walker"></label></td><th><a class="sw-table-name" href="#top"><span class="sw-face sw-face-sm" aria-hidden="true">C</span><span><b>C. Walker</b><small>c.walker@example.com</small></span></a></th><td class="sw-table-extra">No</td><td>9 Dec</td><td class="sw-table-extra">10 Dec</td><td class="sw-num sw-table-extra">1</td></tr>
<tr><td class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick D. Writer"></label></td><th><a class="sw-table-name" href="#top"><span class="sw-face sw-face-sm" aria-hidden="true">D</span><span><b>D. Writer</b><small>d.writer@example.com</small></span></a></th><td class="sw-table-extra">Gets it</td><td>6 Dec</td><td class="sw-table-extra">Today</td><td class="sw-num sw-table-extra">7</td></tr>
</tbody>
</table></div>
<div class="sw-table-picked" role="group" aria-label="With the picked members"><span><span class="sw-table-count"></span>picked</span><button class="sw-btn sw-btn-sm" type="button">{{icon mail 16}}Write to them</button><button class="sw-btn sw-btn-sm" type="button">{{icon download 16}}Take as a list</button><button class="sw-btn sw-btn-sm sw-btn-quiet" type="button">{{icon trash 16}}Remove</button></div>
<div class="sw-table-foot"><span>1 to 4 of 122, newest first</span><nav class="sw-btns" aria-label="Pages of members"><a class="sw-btn sw-btn-sm" href="#top" aria-disabled="true">{{icon left 16}}Before</a><a class="sw-btn sw-btn-sm" href="#top">Next{{icon right 16}}</a></nav></div>
</div>
---
.sw-table-tools | The tools | A search, then the few ways to narrow the list, each with its count. One row, above the table | top
thead .sw-table-pick | The box for all | Stands for every row on the page. It shows a bar when only some are ticked | top
th[aria-sort] | The sorted column | The cell says which way with `aria-sort`, and the arrow follows it | top
tbody tr:first-child .sw-table-name b | The open row | Its link has `aria-current`: the soft ground and an edge of ink. Its details are beside the table | right
.sw-table-foot | The foot | Which rows these are, out of how many, and the way to the next page | bottom
:::

```html
<div class="sw-table-work">
  <div class="sw-table-tools">… a search, a filter …</div>
  <div class="sw-table sw-table-tight"><table>
    <thead><tr>
      <th class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick every member on this page"></label></th>
      <th><a class="sw-table-sort" href="?by=name">Member <svg class="sw-icon">…</svg></a></th>
      <th aria-sort="descending"><a class="sw-table-sort" href="?by=joined&up">Joined <svg class="sw-icon">…</svg></a></th>
    </tr></thead>
    <tbody><tr>
      <td class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick A. Reader"></label></td>
      <th><a class="sw-table-name" href="/members/a-reader" aria-current="true"><span class="sw-face sw-face-sm">A</span><span><b>A. Reader</b><small>a.reader@example.com</small></span></a></th>
      <td>12 Dec</td>
    </tr></tbody>
  </table></div>
  <div class="sw-table-picked" role="group" aria-label="With the picked members"><span><span class="sw-table-count"></span>picked</span> … buttons …</div>
  <div class="sw-table-foot"><span>1 to 8 of 122, newest first</span> … the next page …</div>
</div>
```

The four are written in that order. The third is written after the table because it counts the ticks in it.

### Ticked rows

Tick a row and the tools give way to what can be done with the ticked ones. It takes the same place at the same height, so the table does not move under the pointer. The number is counted by the stylesheet, so it is right before any script has run.

::: example column
<div class="sw-table-work">
<div class="sw-table-tools">
<label class="sw-input-with"><span class="sw-sr">Search the members</span>{{icon search 16}}<input class="sw-input sw-input-sm" type="search" placeholder="A name or an address"></label>
<nav class="sw-tabs" aria-label="Which members"><a href="#top" aria-current="true">All<span class="sw-count">122</span></a><a href="#top">Get the letter<span class="sw-count">96</span></a></nav>
</div>
<div class="sw-table sw-table-tight"><table>
<thead><tr><th class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick every member on this page" data-sw-mixed></label></th><th><a class="sw-table-sort" href="#top">Member{{icon sort 14}}</a></th><th class="sw-table-extra">The letter</th><th aria-sort="descending"><a class="sw-table-sort" href="#top">Joined{{icon arrow-down 14}}</a></th><th class="sw-table-extra">Last here</th><th class="sw-num sw-table-extra"><a class="sw-table-sort" href="#top">Comments{{icon sort 14}}</a></th></tr></thead>
<tbody>
<tr><td class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick A. Reader"></label></td><th><a class="sw-table-name" href="#top"><span class="sw-face sw-face-sm" aria-hidden="true">A</span><span><b>A. Reader</b><small>a.reader@example.com</small></span></a></th><td class="sw-table-extra">Gets it</td><td>12 Dec</td><td class="sw-table-extra">Today</td><td class="sw-num sw-table-extra">3</td></tr>
<tr><td class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick B. Viewer" checked></label></td><th><a class="sw-table-name" href="#top"><span class="sw-face sw-face-sm" aria-hidden="true">B</span><span><b>B. Viewer</b><small>b.viewer@example.com</small></span></a></th><td class="sw-table-extra">Gets it</td><td>11 Dec</td><td class="sw-table-extra">Yesterday</td><td class="sw-num sw-table-extra">0</td></tr>
<tr><td class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick C. Walker" checked></label></td><th><a class="sw-table-name" href="#top"><span class="sw-face sw-face-sm" aria-hidden="true">C</span><span><b>C. Walker</b><small>c.walker@example.com</small></span></a></th><td class="sw-table-extra">No</td><td>9 Dec</td><td class="sw-table-extra">10 Dec</td><td class="sw-num sw-table-extra">1</td></tr>
<tr><td class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick D. Writer"></label></td><th><a class="sw-table-name" href="#top"><span class="sw-face sw-face-sm" aria-hidden="true">D</span><span><b>D. Writer</b><small>d.writer@example.com</small></span></a></th><td class="sw-table-extra">Gets it</td><td>6 Dec</td><td class="sw-table-extra">Today</td><td class="sw-num sw-table-extra">7</td></tr>
</tbody>
</table></div>
<div class="sw-table-picked" role="group" aria-label="With the picked members"><span><span class="sw-table-count"></span>picked</span><button class="sw-btn sw-btn-sm" type="button">{{icon mail 16}}Write to them</button><button class="sw-btn sw-btn-sm" type="button">{{icon download 16}}Take as a list</button><button class="sw-btn sw-btn-sm sw-btn-quiet" type="button">{{icon trash 16}}Remove</button></div>
<div class="sw-table-foot"><span>1 to 4 of 122, newest first</span><nav class="sw-btns" aria-label="Pages of members"><a class="sw-btn sw-btn-sm" href="#top" aria-disabled="true">{{icon left 16}}Before</a><a class="sw-btn sw-btn-sm" href="#top">Next{{icon right 16}}</a></nav></div>
</div>
:::

- The box in the head stands for every row on the page. With the script it ticks them all, lets go of them all when pressed again, and shows a bar when only some are ticked. Without it the box does nothing by itself (a stylesheet cannot tick a box), so `data-sw-mixed` on it says "some of them" for a page that arrives that way.
- What is done to the ticked rows is said on the buttons: **Write to them**, **Remove**. Something that cannot be undone asks first, in a [dialog](/components/dialog/).
- Never tick a row for the reader.

### A head that sorts

A head that puts the rows in its order holds a link or a button, `sw-table-sort`. The column the rows are in has `aria-sort` on its cell, `ascending` or `descending`, and an arrow that points the same way. The others that can be sorted show the two-way arrow. A head with neither cannot be sorted.

::: example column
<div class="sw-table"><table>
<thead><tr><th><a class="sw-table-sort" href="#top">Post{{icon sort 14}}</a></th><th>Kind</th><th aria-sort="ascending"><a class="sw-table-sort" href="#top">Written{{icon arrow-down 14}}</a></th><th class="sw-num"><a class="sw-table-sort" href="#top">Words{{icon sort 14}}</a></th></tr></thead>
<tbody>
<tr><th>A flat in two weeks</th><td>A post</td><td>2 Nov</td><td class="sw-num">1,240</td></tr>
<tr><th>A desk that fits in a bag</th><td>A post</td><td>13 Nov</td><td class="sw-num">860</td></tr>
<tr><th>What the move cost</th><td>A video</td><td>1 Dec</td><td class="sw-num">410</td></tr>
</tbody>
</table></div>
:::

Only one column is sorted at a time, and the foot says the order in words ("newest first"), because an arrow alone is easy to miss.

### A name with a face, and a number with a bar

::: example two
<div><div class="sw-table sw-table-tight"><table>
<thead><tr><th>Member</th><th>Joined</th></tr></thead>
<tbody>
<tr><th><span class="sw-table-name"><span class="sw-face sw-face-sm" aria-hidden="true">A</span><span><b>A. Reader</b><small>a.reader@example.com</small></span></span></th><td>12 Dec</td></tr>
<tr><th><span class="sw-table-name"><span class="sw-face sw-face-sm" aria-hidden="true">B</span><span><b>B. Viewer</b><small>b.viewer@example.com</small></span></span></th><td>11 Dec</td></tr>
</tbody>
</table></div><p class="sw-small"><b>sw-table-name.</b> A face or a tile, the name, and a line under it. As a link it opens the row</p></div>
<div><div class="sw-table sw-table-tight"><table style="--of:1240">
<thead><tr><th>What</th><th class="sw-num">Visits</th><th><span class="sw-sr">Drawn</span></th></tr></thead>
<tbody>
<tr><th>A desk that fits in a bag</th><td class="sw-num">1,240</td><td class="sw-table-bar" style="--v:1240"><i></i></td></tr>
<tr><th>What the move cost</th><td class="sw-num">960</td><td class="sw-table-bar" style="--v:960"><i></i></td></tr>
<tr><th>A flat in two weeks</th><td class="sw-num">720</td><td class="sw-table-bar" style="--v:720"><i></i></td></tr>
</tbody>
</table></div><p class="sw-small"><b>sw-table-bar.</b> The number written, then drawn: <code>--v</code> on the cell, out of <code>--of</code> on the table</p></div>
:::

### With nothing found

A search that finds nobody takes the table away and puts an [empty](/components/empty/) state in its place. The tools stay, with what was searched still in the box.

::: example column
<div class="sw-table-work">
<div class="sw-table-tools">
<label class="sw-input-with"><span class="sw-sr">Search the members</span>{{icon search 16}}<input class="sw-input sw-input-sm" type="search" value="walter"></label>
<nav class="sw-tabs" aria-label="Which members"><a href="#top" aria-current="true">All<span class="sw-count">122</span></a><a href="#top">Get the letter<span class="sw-count">96</span></a></nav>
</div>
<div class="sw-empty"><span class="sw-tile sw-tile-lg">{{icon search 24}}</span><p class="sw-empty-title">No member is called "walter"</p><p class="sw-empty-line">Names and addresses were searched, in all 122 members.</p><p class="sw-btns"><a class="sw-btn sw-btn-sm" href="#top">{{icon close 16}}Clear the search</a></p></div>
</div>
:::

### In a narrow place

A worked table drops columns before it scrolls sideways. A column marked `sw-table-extra` is left out when the table is narrower than 34rem, so on a phone a row keeps its tick box, its name and one fact. The rest is one press away, in the row's details. See it in the frame of [an admin console](/patterns/admin/).

## On a page

In a post, a table sits in the column of text and takes its width.

::: example column
<div class="sw-prose ds-fit-lg ds-fit-mid">
<h3>What the first month cost</h3>
<p>Every receipt went into one sheet. The deposit is the number everybody expects; the small things are the ones that add up.</p>
<div class="sw-table"><table>
<thead><tr><th>What</th><th>When</th><th class="sw-num">Euros</th></tr></thead>
<tbody>
<tr><th>Deposit</th><td>Day one</td><td class="sw-num">1,800</td></tr>
<tr><th>The agent</th><td>Day one</td><td class="sw-num">600</td></tr>
<tr><th>The kitchen</th><td>The first week</td><td class="sw-num">240</td></tr>
<tr><th>Small things</th><td>All month</td><td class="sw-num">310</td></tr>
</tbody>
</table></div>
<p>The last line is the one worth planning for.</p>
</div>
:::

## On a phone

A table that does not fit scrolls sideways inside its wrapper. Keep the column that names the row first. Past five columns, ask whether it is two tables.

## Rules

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

- Cells are short. A cell that needs a paragraph means the table is the wrong part.
- An empty cell is left empty. Do not fill it with "N/A" or a dash.
- Dense rows (`sw-table-tight`) for a table that is worked or looked things up in. The roomier rows are for a table read in a post.

## Accessibility

- Real `<th>` cells in the head, and a `<th>` at the start of each row when it names the row. A screen reader then reads "Member, Lessons, 6".
- Do not use a table to lay out a page.
- A table that scrolls keeps its words inside its own box; nothing hidden for screen readers may sit outside it.
- A sorted column says so with `aria-sort` on its `<th>`. The thing pressed is a real link or button inside the cell.
- Every tick box has a name: "Pick A. Reader", and "Pick every member on this page" in the head.
- The bar of things to do is a `role="group"` with a name. It is there for a screen reader only while a row is ticked.
- The row that is open says so with `aria-current` on its link.

## Related

[Facts](/components/facts/), [Rows](/components/rows/), [Prose](/components/prose/), [Chart](/components/chart/), [An admin console](/patterns/admin/).
