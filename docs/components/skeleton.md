---
title: Skeleton
summary: Soft blocks in the shape of what is coming, to hold its place while it loads.
group: Feedback
order: 54
css: loader
icon: dashed
---

::: example
<div style="width:min(100%,24rem)" role="status" aria-label="Loading the latest videos">
<div class="sw-skeleton" aria-hidden="true">
<div class="sw-skeleton-row"><span class="sw-skeleton-pic"></span><span class="sw-skeleton-lines"><span class="sw-skeleton-title"></span><span class="sw-skeleton-line"></span><span class="sw-skeleton-line"></span></span></div>
<div class="sw-skeleton-row"><span class="sw-skeleton-pic"></span><span class="sw-skeleton-lines"><span class="sw-skeleton-title"></span><span class="sw-skeleton-line"></span><span class="sw-skeleton-line"></span></span></div>
</div>
</div>
:::

A slow band of the lighter ground crosses each block, all of them in step, so the page reads as waiting and not as broken. With less motion asked for the blocks are still.

## The same shape as what is coming

The skeleton takes the room the real thing will take, so the page does not jump when it lands.

::: example two nocode
<div><div class="sw-skeleton" aria-hidden="true" style="gap:2.125rem;padding-block:1.0625rem"><div class="sw-skeleton-row"><span class="sw-skeleton-tile"></span><span class="sw-skeleton-lines"><span class="sw-skeleton-title"></span><span class="sw-skeleton-line"></span></span></div><div class="sw-skeleton-row"><span class="sw-skeleton-tile"></span><span class="sw-skeleton-lines"><span class="sw-skeleton-title"></span><span class="sw-skeleton-line"></span></span></div><div class="sw-skeleton-row"><span class="sw-skeleton-tile"></span><span class="sw-skeleton-lines"><span class="sw-skeleton-title"></span><span class="sw-skeleton-line"></span></span></div></div><p class="sw-small"><b>While it loads.</b> Three rows, because the list shows three, set as far apart as the rows will be</p></div>
<div><ul class="sw-rows"><li><a class="sw-row" href="#top"><span class="sw-tile">{{icon pen}}</span><span class="sw-row-text"><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">Eleven viewings and one question.</span></span></a></li><li><a class="sw-row" href="#top"><span class="sw-tile">{{icon play}}</span><span class="sw-row-text"><span class="sw-row-name">What the move cost</span><span class="sw-row-line">Every receipt from the first month.</span></span></a></li><li><a class="sw-row" href="#top"><span class="sw-tile">{{icon cap}}</span><span class="sw-row-text"><span class="sw-row-name">The camera you already have</span><span class="sw-row-line">Six lessons, no new gear.</span></span></a></li></ul><p class="sw-small"><b>When it lands.</b> Swapped in one go, each row where its blocks were</p></div>
:::

## The blocks

::: example four nocode
<div><div class="sw-skeleton"><span class="sw-skeleton-title"></span></div><p class="sw-small"><b>A title.</b> <code>sw-skeleton-title</code></p></div>
<div><div class="sw-skeleton"><span class="sw-skeleton-line"></span></div><p class="sw-small"><b>A line.</b> <code>sw-skeleton-line</code>. The last in a set is drawn short, the way a paragraph ends</p></div>
<div><div class="sw-skeleton"><span class="sw-skeleton-pic"></span></div><p class="sw-small"><b>A picture.</b> <code>sw-skeleton-pic</code></p></div>
<div><div class="sw-skeleton"><span class="sw-skeleton-tile"></span></div><p class="sw-small"><b>A tile.</b> <code>sw-skeleton-tile</code></p></div>
:::

`sw-skeleton` stacks them. `sw-skeleton-row` sets a picture or a tile beside its lines, and `sw-skeleton-lines` holds the lines.

::: example two
<div><div role="status" aria-label="Loading the list"><div class="sw-skeleton" aria-hidden="true"><div class="sw-skeleton-row"><span class="sw-skeleton-pic"></span><span class="sw-skeleton-lines"><span class="sw-skeleton-title"></span><span class="sw-skeleton-line"></span><span class="sw-skeleton-line"></span></span></div></div></div><p class="sw-small"><b>A row with a picture.</b></p></div>
<div><div role="status" aria-label="Loading a video" style="max-width:16rem"><div class="sw-skeleton" aria-hidden="true"><span class="sw-skeleton-pic"></span><span class="sw-skeleton-title"></span><span class="sw-skeleton-line"></span></div></div><p class="sw-small"><b>A card.</b></p></div>
:::

## When to use it

- For something that has a known shape and arrives a moment after the page does: a list read from somewhere else, a card, a comment thread.
- For a wait with no shape, such as sending a form, use a [loader](/components/loader/).
- When the thing can be on the page from the start, put it there. A skeleton is for a wait that cannot be avoided, not a way to make a page look busy.

## Do and do not

::: do
<div style="width:100%;display:grid;gap:1rem"><p class="sw-h3">Latest</p><div class="sw-skeleton" aria-hidden="true"><div class="sw-skeleton-row"><span class="sw-skeleton-tile"></span><span class="sw-skeleton-lines"><span class="sw-skeleton-title"></span><span class="sw-skeleton-line"></span></span></div><div class="sw-skeleton-row"><span class="sw-skeleton-tile"></span><span class="sw-skeleton-lines"><span class="sw-skeleton-title"></span><span class="sw-skeleton-line"></span></span></div></div></div>
---
Draw what is known at once, the heading here, and hold a place only for what is not.
:::
::: dont
<div style="width:100%;display:grid;gap:1rem"><span class="sw-skeleton-title" style="width:30%"></span><div class="sw-skeleton" aria-hidden="true"><div class="sw-skeleton-row"><span class="sw-skeleton-tile"></span><span class="sw-skeleton-lines"><span class="sw-skeleton-title"></span><span class="sw-skeleton-line"></span></span></div><div class="sw-skeleton-row"><span class="sw-skeleton-tile"></span><span class="sw-skeleton-lines"><span class="sw-skeleton-title"></span><span class="sw-skeleton-line"></span></span></div></div></div>
---
A skeleton for the whole page, headings and all. The heading was never in doubt.
:::

Do not leave it up when nothing came. After a few seconds with no answer, say so in a [note](/components/note/), and if there is truly nothing, show the [empty](/components/empty/) state.

## Accessibility

- The blocks mean nothing to a screen reader, so the skeleton is `aria-hidden`. Wrap it in something with `role="status"` and an `aria-label` that says what is loading.
- Set `aria-busy="true"` on the region that is being filled, and take it off when the content lands.
- The blocks are faint on purpose. They are not content, and the words carry the meaning.
