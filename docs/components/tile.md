---
title: Tile
summary: A small square that holds an icon. What a row or a card shows when it has no picture.
group: Display
order: 92
css: icon
icon: shapes
---

::: example
<span class="sw-tile sw-tile-sm">{{icon pen 16}}</span>
<span class="sw-tile">{{icon play}}</span>
<span class="sw-tile sw-tile-lg">{{icon cap 24}}</span>
<span class="sw-tile sw-tile-ink">{{icon bell}}</span>
:::

Wherever a thing needs to say what kind it is and has no picture of its own. A tile always holds something that carries meaning: an empty one, or one with an icon chosen to look nice, is decoration.

## What it can hold

::: example four
<div><span><span class="sw-tile">{{icon play}}</span></span><p class="sw-small"><b>An icon.</b> What kind of thing this is</p></div>
<div><span><span class="sw-tile">{{brand youtube}}</span></span><p class="sw-small"><b>sw-brand.</b> Somebody else's mark, in the ink of the page, only to point at its owner</p></div>
<div><span><span class="sw-tile sw-tile-lg"><img src="/assets/photos/hands-camera.jpg" alt="A camera" width="1600" height="1067" loading="lazy"></span></span><p class="sw-small"><b>A picture.</b> The thing itself: a project's icon, a product. It fills the square</p></div>
<div><span><span class="sw-tile sw-tile-ink">{{icon bell}}</span></span><p class="sw-small"><b>sw-tile-ink.</b> One to a view, for the thing that is on or is yours</p></div>
:::

For a person, use a [face](/components/face/).

## Three sizes

::: example four
<div><span><span class="sw-tile sw-tile-sm">{{icon pen 16}}</span></span><p class="sw-small"><b>sw-tile-sm.</b> A tight list</p></div>
<div><span><span class="sw-tile">{{icon pen}}</span></span><p class="sw-small"><b>sw-tile.</b> A row</p></div>
<div><span><span class="sw-tile sw-tile-lg">{{icon pen 24}}</span></span><p class="sw-small"><b>sw-tile-lg.</b> The head of a page about one thing</p></div>
:::

## In a list

Under the pointer the tile goes one step deeper with its row.

::: example column
<div class="ds-fit-lg ds-fit-mid">
<div class="sw-head sw-head-sm"><h3 class="sw-head-title">Newest</h3><span class="sw-head-says">Whatever kind it is</span></div>
<ul class="sw-rows">
<li><a class="sw-row" href="#top"><span class="sw-tile">{{icon play}}</span><span class="sw-row-text"><span class="sw-row-name">What the move cost</span><span class="sw-row-line">Every receipt from the first month.</span></span><span class="sw-row-end">Video</span></a></li>
<li><a class="sw-row" href="#top"><span class="sw-tile">{{icon pen}}</span><span class="sw-row-text"><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">Eleven viewings and one question.</span></span><span class="sw-row-end">Post</span></a></li>
<li><a class="sw-row" href="#top"><span class="sw-tile">{{icon cap}}</span><span class="sw-row-text"><span class="sw-row-name">The camera you already have</span><span class="sw-row-line">Six lessons, no new gear.</span></span><span class="sw-row-end">Course</span></a></li>
<li><a class="sw-row" href="#top"><span class="sw-tile">{{brand github}}</span><span class="sw-row-text"><span class="sw-row-name">A checker for stylesheets</span><span class="sw-row-line">Reads a stylesheet and names the rule it breaks.</span></span><span class="sw-row-end">Project</span></a></li>
</ul>
</div>
:::

## The icon inside

The drawings are Lucide's, on a grid of twenty-four with a stroke of 1.75, in the colour of the words around them. An icon is one short line of HTML, and every one the system carries is on the [Icons](/foundations/icons/) page.

```html
<svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#play"/></svg>
```

::: example
<span class="sw-cluster sw-cluster-4"><svg class="sw-icon sw-icon-xs" aria-hidden="true"><use href="/icons.svg#play"/></svg><svg class="sw-icon sw-icon-sm" aria-hidden="true"><use href="/icons.svg#play"/></svg><svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#play"/></svg><svg class="sw-icon sw-icon-md" aria-hidden="true"><use href="/icons.svg#play"/></svg><svg class="sw-icon sw-icon-lg" aria-hidden="true"><use href="/icons.svg#play"/></svg><svg class="sw-icon sw-icon-xl" aria-hidden="true"><use href="/icons.svg#play"/></svg></span>
:::

| Class | Size | Where |
| --- | --- | --- |
| `sw-icon-xs` | 14 px | In a tag, in small print |
| `sw-icon-sm` | 16 px | In the bar, in a tab, in a small tile |
| `sw-icon` | 18 px | Beside a line of text, in a button |
| `sw-icon-md` | 20 px | Beside a heading |
| `sw-icon-lg` | 24 px | In a large tile |
| `sw-icon-xl` | 32 px | Standing alone, with a lighter stroke |

## Rules

::: do
<span class="sw-cluster sw-cluster-4"><span class="sw-tile">{{icon play}}</span><span class="sw-strong">A video</span></span>
---
The icon says what the thing is.
:::
::: dont
<span class="sw-cluster sw-cluster-4"><span class="sw-tile">{{icon star}}</span><span class="sw-strong">A video</span></span>
---
An icon picked because the row looked bare. A row with no tile is a finished row.
:::
::: dont
<span class="sw-cluster sw-cluster-4"><span class="sw-tile sw-tile-ink">{{icon play}}</span><span class="sw-tile sw-tile-ink">{{icon pen}}</span><span class="sw-tile sw-tile-ink">{{icon cap}}</span></span>
---
Ink on every tile. When all of them shout, none is the one that is yours.
:::

## Accessibility

- An icon beside the word for it is `aria-hidden="true"`.
- An icon standing alone in something you can press needs a name: `aria-label` on the button or link.
- An icon never carries a meaning the words do not. If a lesson is locked, the small print says "Members" as well.

## Related

[Rows](/components/rows/), [Face](/components/face/), [Mark](/components/mark/), [Icons](/foundations/icons/).
