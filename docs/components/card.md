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

When the picture is how a reader picks: videos, trips, things in a shop. When the words are how a reader picks, use [rows](/components/rows/).

## What a card is

::: anatomy
<a class="sw-card" href="#top" style="width:min(100%,19rem)"><span class="sw-card-pic"><img src="/assets/photos/harbour-boat.jpg" alt="A boat in a small harbour" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">Three days on the water</span><span class="sw-card-line">What to pack, where to sleep, and what it cost.</span><span class="sw-card-notes"><span>Travel</span><span>11 min</span></span></span></a>
---
.sw-card-pic | The picture | A photograph at sixteen by nine with the system's corners. Nothing is laid over it | right
.sw-card-name | The name | The link's words. Underlined under the pointer | left
.sw-card-line | A line | One sentence, when the name alone does not say enough | right
.sw-card-notes | Small print | What kind of thing it is, and one fact | left
:::

```html
<a class="sw-card" href="/travel/three-days-on-the-water/">
  <span class="sw-card-pic"><img src="…" alt="…" width="1600" height="900"></span>
  <span>
    <span class="sw-card-name">Three days on the water</span>
    <span class="sw-card-line">What to pack, where to sleep, and what it cost.</span>
    <span class="sw-card-notes"><span>Travel</span><span>11 min</span></span>
  </span>
</a>
```

There is no outline, no ground and no shadow: the gap between cards is what separates them. Cards go in a [grid](/foundations/layout/), and `sw-grid` fits as many columns as there is room for.

## Shapes

::: example four
<div><a class="sw-card" href="#top"><span class="sw-card-pic"><img src="/assets/photos/mountain-road.jpg" alt="A road through mountains" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">The long way round</span></span></a><p class="sw-small"><b>sw-card-pic.</b> Sixteen by nine, for nearly everything</p></div>
<div><a class="sw-card" href="#top" style="width:min(100%,8.5rem)"><span class="sw-card-pic sw-card-pic-tall"><img src="/assets/photos/alley.jpg" alt="A narrow alley" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">One alley, one take</span></span></a><p class="sw-small"><b>sw-card-pic-tall.</b> Nine by sixteen, for shorts</p></div>
<div><a class="sw-card" href="#top"><span class="sw-card-pic sw-card-pic-square"><img src="/assets/photos/hands-camera.jpg" alt="A camera held in two hands" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">One camera, one lens</span></span></a><p class="sw-small"><b>sw-card-pic-square.</b> For things in a shop</p></div>
<div><a class="sw-card" href="#top"><span class="sw-card-pic sw-card-draw">{{icon terminal 24}}</span><span><span class="sw-card-name">A tool with no screen</span></span></a><p class="sw-small"><b>sw-card-draw.</b> Nothing to show: the icon for its kind, on the soft ground</p></div>
:::

Keep one shape to a grid.

## The one at the top

`sw-card-side` sets the picture beside the words, for the newest thing above a grid. On a phone it is an ordinary card.

::: example column
<div class="sw-stack sw-stack-6">
<div class="sw-head">{{icon play}}<h2 class="sw-head-title">Videos</h2><span class="sw-head-says">The newest first</span><a class="sw-more" href="#top">Every video{{icon right 16}}</a></div>
<a class="sw-card sw-card-side" href="#top"><span class="sw-card-pic"><img src="/assets/photos/city-sunset.jpg" alt="A city at sunset" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">What the move cost</span><span class="sw-card-line">Every receipt from the first month in a new city, added up.</span><span class="sw-card-notes"><span>Video</span><span>14 min</span></span></span></a>
<div class="sw-grid sw-grid-3">
<a class="sw-card" href="#top"><span class="sw-card-pic"><img src="/assets/photos/desk-coffee.jpg" alt="A desk with a cup of coffee" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">Coffee before code</span><span class="sw-card-notes"><span>9 min</span><span>2 Nov</span></span></span></a>
<a class="sw-card" href="#top"><span class="sw-card-pic"><img src="/assets/photos/canal-town.jpg" alt="A canal between old houses" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">A week by the canal</span><span class="sw-card-notes"><span>8 min</span><span>14 Oct</span></span></span></a>
<a class="sw-card" href="#top"><span class="sw-card-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="Cliffs over the sea" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">The road along the coast</span><span class="sw-card-notes"><span>11 min</span><span>2 Oct</span></span></span></a>
</div>
</div>
:::

## The one that leads a list

`sw-card-lead` sets the name at the size of a second-level title, for the newest post beside the rows of the rest. One to a page.

::: example column
<div class="sw-grid sw-grid-2">
<a class="sw-card sw-card-lead" href="#top"><span class="sw-card-pic"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook open on a desk" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">A flat in two weeks</span><span class="sw-card-line">Eleven viewings, one question asked at every one of them.</span><span class="sw-card-notes"><span>Post</span><span>12 Nov</span></span></span></a>
<ul class="sw-rows">
<li><a class="sw-row" href="#top"><span class="sw-row-text"><b class="sw-row-name">The first month, in receipts</b><span class="sw-row-line">What a new flat cost before the first rent was due.</span></span><span class="sw-row-end">3 Nov</span></a></li>
<li><a class="sw-row" href="#top"><span class="sw-row-text"><b class="sw-row-name">One bag for a week</b><span class="sw-row-line">What went in it, and what stayed at home.</span></span><span class="sw-row-end">21 Oct</span></a></li>
<li><a class="sw-row" href="#top"><span class="sw-row-text"><b class="sw-row-name">Light before lenses</b><span class="sw-row-line">Why the window matters more than the camera.</span></span><span class="sw-row-end">9 Oct</span></a></li>
</ul>
</div>
:::

## Facts, and a level row

Two things for cards that say more than a name: a project, a product, a place.

`sw-card-facts` is one line of facts under a hairline, between the words and the notes. What kind of thing it is stands first, heavier, and may have an icon. The other fact stands at the far end. Two facts, three at most.

`sw-card-level` goes on the grid that holds the cards, not on a card. It lines the pieces up across the row: every name starts on one line, every line of facts on another, every set of tags on a third, however long each card's words are.

::: example column
<div class="sw-grid sw-grid-3 sw-card-level">
<a class="sw-card" href="#facts-and-a-level-row"><span class="sw-card-pic"><img src="/assets/photos/desk-coffee.jpg" alt="A laptop open beside a cup of coffee" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">This site</span><span class="sw-card-line">Videos, writing and courses in one place, from a folder of files that one person looks after.</span><span class="sw-card-facts"><span>{{icon globe 16}}Website</span><span>Since 2024</span></span><span class="sw-card-notes"><span class="sw-tag">{{brand html 14}}HTML</span><span class="sw-tag">{{brand css 14}}CSS</span><span class="sw-tag">{{brand node 14}}Node</span></span></span></a>
<a class="sw-card" href="#facts-and-a-level-row"><span class="sw-card-pic"><img src="/assets/photos/hands-camera.jpg" alt="Two hands holding an old camera" width="1600" height="813" loading="lazy"></span><span><span class="sw-card-name">Lower thirds</span><span class="sw-card-line">Name bars for a recording.</span><span class="sw-card-facts"><span>{{icon terminal 16}}Tool</span><span>Since 2025</span></span><span class="sw-card-notes"><span class="sw-tag">{{brand html 14}}HTML</span><span class="sw-tag">{{brand css 14}}CSS</span></span></span></a>
<a class="sw-card" href="#facts-and-a-level-row"><span class="sw-card-pic"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook open beside a laptop" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">Plain</span><span class="sw-card-line">A theme for a blog with one column and nothing else.</span><span class="sw-card-facts"><span>{{icon palette 16}}Theme</span><span>Since 2023</span></span><span class="sw-card-notes"><span class="sw-tag">{{brand jekyll 14}}Jekyll</span><span class="sw-tag">{{brand sass 14}}Sass</span></span></span></a>
</div>
:::

```html
<div class="sw-grid-3 sw-card-level">
  <a class="sw-card" href="/projects/this-site/">
    <span class="sw-card-pic"><img src="site.jpg" alt="A laptop open beside a cup of coffee" width="1600" height="1067"></span>
    <span>
      <span class="sw-card-name">This site</span>
      <span class="sw-card-line">Videos, writing and courses in one place.</span>
      <span class="sw-card-facts"><span>Website</span><span>Since 2024</span></span>
      <span class="sw-card-notes"><span class="sw-tag">HTML</span><span class="sw-tag">CSS</span></span>
    </span>
  </a>
  …
</div>
```

A level card always holds the same four pieces under its picture, in this order: name, line, facts, notes. A card with one of them missing leaves that line empty, which is right: the next card's facts still stand where the eye expects them.

## How a card answers

The name is underlined. The picture is left alone: it does not grow, dim or lift.

::: do
<a class="sw-card" href="#top" style="width:11rem"><span class="sw-card-pic"><img src="/assets/photos/desk-minimal.jpg" alt="A tidy desk" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">The picture, then the name</span><span class="sw-card-notes"><span>Video</span><span>9 min</span></span></span></a>
---
Nothing on the picture. What kind of thing it is goes in the small print.
:::
::: dont
<div style="width:11rem;padding:.625rem;border:1px solid var(--sw-line);border-radius:1rem;box-shadow:0 .5rem 1.25rem rgb(0 0 0/.12)"><span class="sw-card-pic" style="position:relative"><img src="/assets/photos/desk-minimal.jpg" alt="A tidy desk" width="1600" height="1067" loading="lazy"><span class="sw-tag" style="position:absolute;left:.5rem;top:.5rem">New</span></span><p class="sw-card-name" style="margin-top:.625rem">A box, a shadow, a tag</p></div>
---
A box round the card, a shadow under it, and a tag laid over the photograph.
:::
::: dont
<a class="sw-card" href="#top" style="width:11rem"><span class="sw-card-pic" style="aspect-ratio:1;border-radius:50%"><img src="/assets/photos/desk-minimal.jpg" alt="A tidy desk" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name" style="text-align:center">Cut to a circle</span></span></a>
---
A photograph cut to a shape. The picture keeps its corners and its edges.
:::

## Pictures

- A photograph of the thing, at the card's shape. See [Pictures](/foundations/pictures/).
- No tag, no length, no play mark and no gradient on it.
- Every picture has `alt` text that says what is in it, and a `width` and `height` so the page does not jump.

## Accessibility

- The whole card is one link, and the name is the link's words. Do not add a second link inside it.
- Small print is `--sw-ink-3`, which passes on the page in both themes.
- In a grid, cards are read in the order they are written. Do not reorder them with CSS.

## Related

[Rows](/components/rows/), [Section head](/components/head/), [Carousel](/components/carousel/), [The videos page](/patterns/videos/).
