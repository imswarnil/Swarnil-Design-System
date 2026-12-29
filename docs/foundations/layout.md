---
title: Layout
summary: A page is a wrap, holding either one column of text or text with a rail beside it. Nothing is left over.
group: The rules
order: 70
icon: layout
---

A page is cut to a few widths and no others. Each bar is drawn to scale against the widest.

::: measures

## The widths

At the usual size of type those four are 1664, 1216, 688 and 300 pixels. Three more distances belong to the page and not to anything on it.

| Token | Value | Pixels | What it is |
| --- | --- | --- | --- |
| `--sw-gap` | 1.5rem | 24 | The gutter between two columns |
| `--sw-pad` | 1.25rem to 2rem | 20 to 32 | The air between the page and the edge of the window |
| `--sw-bar` | 4.25rem | 68 | The height of the bar across the top |

## The wrap

::: example flush nocode
<div class="ds-mini sw-stack sw-stack-3">
<div class="sw-wrap sw-wrap-wide"><div class="ds-block">sw-wrap sw-wrap-wide</div></div>
<div class="sw-wrap"><div class="ds-block">sw-wrap</div></div>
<div class="sw-col"><div class="ds-block">sw-col</div></div>
</div>
:::

- **`sw-wrap` is the page.** It is as wide as the window lets it be, up to `--sw-wrap`, with the same air on each side. Everything on a page sits in one.
- **`sw-wrap-wide` is for the few pages that want the whole window**: a course with its list of lessons, a series, a player.
- **`sw-col` is one column of running text, centred.** Inside a wrap it takes the wrap's width up to the measure.

```html
<main class="sw-wrap">…</main>
<main class="sw-wrap sw-wrap-wide">…</main>
<article class="sw-col">…</article>
```

The three are drawn small here so that they fit on a stage. On a real page they are the widths in the table.

## Text with a rail

Most pages are text with something beside it: a list of contents, the author, what to read next. `sw-split` lays that out, and it has one rule.

**The pair is exactly its text, a gap and the rail, and the pair is centred.**

::: art split-tight split-phone

It is cut to its own width, 43 + 4.5 + 18.75 = 66.25rem, and not to the page's. So the text fills its column, the rail sits right beside it, and whatever room is left goes equally to the two margins.

::: example flush nocode
<div class="ds-mini"><div class="sw-split">
<div class="ds-lines"></div>
<aside class="sw-rail"><div class="ds-block">On this page</div><div class="ds-block">Author</div></aside>
</div></div>
:::

```html
<div class="sw-split">
	<article>…</article>
	<aside class="sw-rail sw-rail-stick">…</aside>
</div>
```

| Class | What it does |
| --- | --- |
| `sw-split` | Text, a gap, the rail. Two columns from 60rem; one column below that |
| `sw-split-left` | The rail on the left. For a list you steer by, such as the lessons of a course |
| `sw-rail` | The rail itself: a stack of whatever sits in it, `--sw-space-6` apart |
| `sw-rail-stick` | Keeps the rail, or one group inside it, in view while the text goes by. It stops under the bar, level with where the text started |

- **The rail is on the right unless there is a reason.** Reading starts at the left, and the words are what the page is for.
- **To keep all of the rail in view**, put `sw-rail-stick` on the rail itself. To keep only part of it, leave the rail plain and put `sw-rail-stick` on a group inside: the rail runs the height of the text, so the group has somewhere to stay.
- **A page that needs wider text**, such as a video with its player, sets the whole width with `--sw-split`. The rail keeps its width and the text takes the rest.

```html
<div class="sw-split" style="--sw-split: 76rem">…</div>
```

::: do
<div style="display:grid;grid-template-columns:10rem 4.5rem;gap:1rem;justify-content:center;width:100%"><div class="ds-lines ds-lines-short"></div><div class="ds-block">Rail</div></div>
---
Text, a gap, the rail. The room left over is two equal margins.
:::
::: dont
<div style="display:grid;grid-template-columns:8rem minmax(0,1fr) 4.5rem;gap:.5rem;width:100%"><div class="ds-lines ds-lines-short"></div><div class="ds-block ds-block-empty">nothing</div><div class="ds-block">Rail</div></div>
---
The text at one edge of a wide page and the rail at the other, with a hole between them. It looks unfinished because it is.
:::

A page with no rail does not use a split with an empty side. It is a `sw-col`, centred on its measure.

## Grids

`sw-grid` gives you as many equal columns as fit. You say how narrow a column may get, with `--sw-min`, and the grid works out the count. There is no breakpoint to choose.

::: example column
<div class="sw-grid" style="--sw-min: 11rem">
<div class="ds-block">1</div><div class="ds-block">2</div><div class="ds-block">3</div><div class="ds-block">4</div><div class="ds-block">5</div><div class="ds-block">6</div>
</div>
:::

When the count matters, ask for it. `sw-grid-2`, `sw-grid-3` and `sw-grid-4` are one column on a phone, two from 40rem, and their full count from 60rem.

::: example column
<div class="sw-grid-3">
<div class="ds-block">1</div><div class="ds-block">2</div><div class="ds-block">3</div>
</div>
:::

Columns are `--sw-gap` apart and rows are `--sw-space-6` apart. Rows are further apart than columns on purpose: a card's words sit under its picture, and the next row has to be clearly the next row.

::: do
<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.5rem;width:100%"><div class="ds-block">1</div><div class="ds-block">2</div><div class="ds-block">3</div><div class="ds-block">4</div><div class="ds-block">5</div><div class="ds-block">6</div></div>
---
Show as many things as fill the rows: three or six in three columns.
:::
::: dont
<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.5rem;width:100%"><div class="ds-block">1</div><div class="ds-block">2</div><div class="ds-block">3</div><div class="ds-block">4</div></div>
---
Four things in three columns. One hangs on a row of its own with a hole beside it.
:::

When you cannot choose the number, as with a list that grows, use rows and not a grid. A list of rows has no last row to leave half empty.

## Where a layout changes

The system names five widths. A part that has to change with the window changes at one of them.

::: breakpoints

The layout classes on this page change at two widths only.

| From | What changes |
| --- | --- |
| 40rem | `sw-grid-2`, `sw-grid-3` and `sw-grid-4` go from one column to two |
| 60rem | `sw-split` puts the rail beside the text, `sw-rail-stick` starts to hold, and `sw-grid-3` and `sw-grid-4` reach their full count |

Widths are written in rem, so a reader who has set larger type gets the narrower layout sooner, which is what they need.

## On a phone

Nothing on this page needs a second design for a phone. Each class already says what it does when the room runs out.

- A wrap is the window, less `--sw-pad` on each side.
- A split is one column. The rail goes under the text, in the order it is written.
- A grid is one column. `sw-grid` never lets a column be wider than the window, whatever `--sw-min` says.
- A cluster wraps onto a second line.
- Nothing scrolls sideways. If a page does, something on it has a fixed width, and that is the bug.

## The bar and what it covers

The bar across the top is `--sw-bar` tall and stays in view. Two things account for it so that you do not have to: a link to a heading lands with the heading clear of the bar, and a sticky rail stops below it.

## Rules

- Everything sits in a wrap. Nothing touches the edge of the window except a picture that is meant to.
- A page has a rail or it does not. With one, it is a split. Without one, it is a column on its measure.
- No dead space between the text and the rail. If there is a gap you did not ask for, the pair is in a container wider than itself.
- Running text is never wider than the measure, however wide the window.
- A width is one of the tokens. Never a number of pixels chosen to make one page look right.
- Every kind of page has its own shape, built from these same pieces. See [Page shapes](/patterns/page-shapes/).

## Every measure token

::: tokens measure
