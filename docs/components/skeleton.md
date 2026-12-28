---
title: Skeleton
summary: Soft blocks in the shape of what is coming, to hold its place while it loads.
group: Feedback
order: 54
css: loader
icon: dashed
---

::: example column
<div style="max-width:30rem;width:100%;margin-inline:auto" role="status" aria-label="Loading the latest videos">
<div class="sw-skeleton" aria-hidden="true">
<div class="sw-skeleton-row"><span class="sw-skeleton-pic"></span><span class="sw-skeleton-lines"><span class="sw-skeleton-title"></span><span class="sw-skeleton-line"></span><span class="sw-skeleton-line"></span></span></div>
<div class="sw-skeleton-row"><span class="sw-skeleton-pic"></span><span class="sw-skeleton-lines"><span class="sw-skeleton-title"></span><span class="sw-skeleton-line"></span><span class="sw-skeleton-line"></span></span></div>
</div>
</div>
:::

## When to use it

- For something that has a known shape and arrives a moment after the page does: a list read from somewhere else, a card, a comment thread.
- So that the page does not jump when it lands. The skeleton takes the room the real thing will take.

For a wait with no shape, such as sending a form, use a [loader](/components/loader/). And when the thing can be on the page from the start, put it there. A skeleton is for a wait that cannot be avoided, not a way to make a page look busy.

## The blocks

A skeleton is put together from four blocks, and it should be the same shape as what it stands in for.

::: example grid
<div class="sw-stack sw-stack-2"><span class="sw-skeleton-title"></span><p class="sw-caption">sw-skeleton-title</p></div>
<div class="sw-stack sw-stack-2"><span class="sw-skeleton-line"></span><p class="sw-caption">sw-skeleton-line</p></div>
<div class="sw-stack sw-stack-2"><span class="sw-skeleton-pic"></span><p class="sw-caption">sw-skeleton-pic</p></div>
<div class="sw-stack sw-stack-2"><span class="sw-skeleton-tile"></span><p class="sw-caption">sw-skeleton-tile</p></div>
:::

`sw-skeleton` stacks them. `sw-skeleton-row` sets a picture or a tile beside its lines, and `sw-skeleton-lines` holds the lines. The last line in a set is drawn short, the way a paragraph ends.

## A row with a tile

::: example column
<div style="max-width:26rem;width:100%;margin-inline:auto" role="status" aria-label="Loading the list">
<div class="sw-skeleton" aria-hidden="true">
<div class="sw-skeleton-row"><span class="sw-skeleton-tile"></span><span class="sw-skeleton-lines"><span class="sw-skeleton-title"></span><span class="sw-skeleton-line"></span></span></div>
<div class="sw-skeleton-row"><span class="sw-skeleton-tile"></span><span class="sw-skeleton-lines"><span class="sw-skeleton-title"></span><span class="sw-skeleton-line"></span></span></div>
<div class="sw-skeleton-row"><span class="sw-skeleton-tile"></span><span class="sw-skeleton-lines"><span class="sw-skeleton-title"></span><span class="sw-skeleton-line"></span></span></div>
</div>
</div>
:::

## A card

::: example column
<div style="max-width:18rem;width:100%;margin-inline:auto" role="status" aria-label="Loading a video">
<div class="sw-skeleton" aria-hidden="true"><span class="sw-skeleton-pic"></span><span class="sw-skeleton-title"></span><span class="sw-skeleton-line"></span></div>
</div>
:::

## It passes

A slow band of the lighter ground crosses each block, all of them in step, so the page reads as waiting and not as broken. With less motion asked for the blocks are still.

## Rules

::: do
The same number of rows, at the same height, as what usually arrives. Three rows for a list that shows three.
:::
::: dont
A skeleton for the whole page, bar and footer and all. Draw what is known at once, and hold a place only for what is not.
:::
::: do
Swap it for the real thing in one go.
:::
::: dont
Leave it up when nothing came. After a few seconds with no answer, say so in a [note](/components/note/), and if there is truly nothing, show the [empty](/components/empty/) state.
:::

## Accessibility

- The blocks mean nothing to a screen reader, so the skeleton is `aria-hidden`. Wrap it in something with `role="status"` and an `aria-label` that says what is loading.
- Set `aria-busy="true"` on the region that is being filled, and take it off when the content lands.
- The blocks are faint on purpose. They are not content, and the words carry the meaning.
