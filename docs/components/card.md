---
title: Card
summary: A picture with words under it, and no box. For lists a reader chooses from by looking.
group: Display
order: 84
css: row
icon: image
---

::: example column
<div class="sw-grid" style="--sw-min:13rem">
<a class="sw-card" href="#top"><span class="sw-card-pic"><img src="/assets/photos/desk-coffee.jpg" alt="A desk with a cup of coffee and a notebook" width="1600" height="1067"></span><span><span class="sw-card-name">Coffee before code</span><span class="sw-card-notes"><span>Video</span><span>9 min</span></span></span></a>
<a class="sw-card" href="#top"><span class="sw-card-pic"><img src="/assets/photos/canal-evening.jpg" alt="A canal in the evening light" width="1600" height="1067"></span><span><span class="sw-card-name">A week by the canal</span><span class="sw-card-notes"><span>Travel</span><span>14 Oct</span></span></span></a>
<a class="sw-card" href="#top"><span class="sw-card-pic"><img src="/assets/photos/camera-street.jpg" alt="A camera held up in a street" width="1600" height="1067"></span><span><span class="sw-card-name">The camera you already have</span><span class="sw-card-notes"><span>Course</span><span>6 lessons</span></span></span></a>
</div>
:::

## When to use it

When the picture is how a reader picks: videos, trips, things in a shop, projects with a screen to show. When the words are how a reader picks, use [rows](/components/rows/).

## What a card is

A picture at sixteen by nine with the system's corners, then the name, then at most a line and some small print. There is no outline, no ground and no shadow. The gap between cards is what separates them.

Cards go in a [grid](/foundations/layout/): `sw-grid` fits as many columns as there is room for.

```html
<a class="sw-card" href="/videos/coffee-before-code/">
  <span class="sw-card-pic"><img src="…" alt="…" width="1600" height="900"></span>
  <span>
    <span class="sw-card-name">Coffee before code</span>
    <span class="sw-card-notes"><span>Video</span><span>9 min</span></span>
  </span>
</a>
```

## How a card answers

The name is underlined. The picture is left alone: it does not grow, dim or lift.

::: do
<a class="sw-card" href="#how-a-card-answers" style="width:11rem"><span class="sw-card-pic"><img src="/assets/photos/desk-minimal.jpg" alt="A tidy desk" width="1600" height="1067"></span><span><span class="sw-card-name">The picture, then the name</span></span></a>
---
Nothing on the picture. The name says what it is.
:::
::: dont
<div style="width:11rem;padding:.625rem;border:1px solid var(--sw-line);border-radius:1rem;box-shadow:0 .5rem 1.25rem rgb(0 0 0/.12)"><span class="sw-card-pic" style="position:relative"><img src="/assets/photos/desk-minimal.jpg" alt="A tidy desk" width="1600" height="1067"><span class="sw-tag" style="position:absolute;left:.5rem;top:.5rem">New</span></span><p class="sw-card-name" style="margin-top:.625rem">A box, a shadow, a tag</p></div>
---
A box round the card, a shadow under it, and a tag laid over the photograph.
:::

## With a line

`sw-card-line` is one sentence under the name, for lists where the name alone does not say enough.

::: example column
<div class="sw-grid" style="--sw-min:15rem">
<a class="sw-card" href="#with-a-line"><span class="sw-card-pic"><img src="/assets/photos/harbour-boat.jpg" alt="A boat in a small harbour" width="1600" height="1067"></span><span><span class="sw-card-name">Three days on the water</span><span class="sw-card-line">What to pack, where to sleep, and what it cost.</span><span class="sw-card-notes"><span>Travel</span><span>11 min</span></span></span></a>
<a class="sw-card" href="#with-a-line"><span class="sw-card-pic"><img src="/assets/photos/mountain-road.jpg" alt="A road through mountains" width="1600" height="1067"></span><span><span class="sw-card-name">The long way round</span><span class="sw-card-line">A road that takes twice as long and is worth it.</span><span class="sw-card-notes"><span>Travel</span><span>7 min</span></span></span></a>
</div>
:::

## Other shapes

`sw-card-pic-tall` is nine by sixteen, for shorts. `sw-card-pic-square` is for things in a shop. Keep one shape to a grid.

::: example
<a class="sw-card" href="#other-shapes" style="width:9rem"><span class="sw-card-pic sw-card-pic-tall"><img src="/assets/photos/alley.jpg" alt="A narrow alley" width="1600" height="1067"></span><span><span class="sw-card-name">One alley, one take</span></span></a>
<a class="sw-card" href="#other-shapes" style="width:11rem"><span class="sw-card-pic sw-card-pic-square"><img src="/assets/photos/hands-camera.jpg" alt="A camera held in two hands" width="1600" height="1067"></span><span><span class="sw-card-name">One camera, one lens</span><span class="sw-card-notes"><span>Things I use</span></span></span></a>
:::

## With no picture

A card with nothing to show draws the icon for its kind on the soft ground: `sw-card-draw` on the picture's box. It keeps the grid even without inventing a picture.

::: example
<a class="sw-card" href="#with-no-picture" style="width:13rem"><span class="sw-card-pic sw-card-draw">{{icon terminal 24}}</span><span><span class="sw-card-name">A tool with no screen</span><span class="sw-card-notes"><span>Project</span></span></span></a>
:::

## The one at the top

`sw-card-side` sets the picture beside the words, for the first and newest thing above a grid. On a phone it is an ordinary card.

::: example column
<a class="sw-card sw-card-side" href="#the-one-at-the-top"><span class="sw-card-pic"><img src="/assets/photos/city-sunset.jpg" alt="A city at sunset" width="1600" height="1067"></span><span><span class="sw-card-name">What the move cost</span><span class="sw-card-line">Every receipt from the first month in a new city, added up.</span><span class="sw-card-notes"><span>Video</span><span>14 min</span></span></span></a>
:::

## Pictures

- A photograph of the thing, at the card's shape. See [Pictures](/foundations/pictures/).
- Nothing is laid over it: no tag, no length, no play mark, no gradient. What kind of thing it is goes in the small print.
- Every picture has `alt` text that says what is in it, and a `width` and `height` so the page does not jump.

## Accessibility

- The whole card is one link, and the name is the link's words. Do not add a second link inside it.
- Small print is `--sw-ink-3`, which passes on the page in both themes.
- In a grid, cards are read in the order they are written. Do not reorder them with CSS.
