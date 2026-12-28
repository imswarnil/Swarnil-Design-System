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

## When to use it

At the start of a [row](/components/rows/), beside a [stat](/components/stat/), in a list of links: wherever a thing needs to say what kind it is and has no picture of its own.

A tile always holds something that carries meaning. An empty tile, or one with an icon chosen to look nice, is decoration.

## The icon inside

The drawings are Lucide's, on a grid of twenty-four with a stroke of 1.75, in the colour of the words around them. On this site they come from one file, `/icons.svg`, and an icon is one short line of HTML.

```html
<svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#play"/></svg>
```

`sw-icon` is 18 pixels. Five more sizes exist and each is a class.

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

Every icon the system carries is on the [Icons](/foundations/icons/) page.

## Three sizes

`sw-tile-sm` for a tight list, the default for a row, `sw-tile-lg` for the head of a page about one thing.

::: example column left
<ul class="sw-rows" style="max-width:24rem">
<li><a class="sw-row" href="#three-sizes"><span class="sw-tile">{{icon box}}</span><span class="sw-row-text"><span class="sw-row-name">A project</span><span class="sw-row-line">The tile says what kind of thing this is.</span></span></a></li>
<li><a class="sw-row" href="#three-sizes"><span class="sw-tile">{{icon cap}}</span><span class="sw-row-text"><span class="sw-row-name">A course</span><span class="sw-row-line">Under the pointer the tile goes one step deeper.</span></span></a></li>
</ul>
:::

## In ink

`sw-tile-ink` is the tile in ink with the icon in the page's colour. One to a view, for the thing that is on or is yours.

## A mark that belongs to somebody else

`sw-brand` draws a mark that belongs to somebody else, such as a place a link goes to or a tool a project is built with. It is filled, one colour, the ink of the page. It is still its owner's trademark and is used only to point at that owner.

::: example
<span class="sw-tile">{{brand youtube}}</span>
<span class="sw-tile">{{brand github}}</span>
<span class="sw-tile">{{brand javascript}}</span>
:::

## A picture in a tile

A tile can hold a small picture of the thing itself: a project's own icon, a product. The picture fills the square.

::: example
<span class="sw-tile sw-tile-lg"><img src="/assets/photos/hands-camera.jpg" alt="A camera" width="1600" height="1067"></span>
:::

For a person, use a [face](/components/face/).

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

## Accessibility

- An icon beside the word for it is `aria-hidden="true"`.
- An icon standing alone in something you can press needs a name: `aria-label` on the button or link.
- An icon never carries a meaning the words do not. If a lesson is locked, the small print says "Members" as well.
