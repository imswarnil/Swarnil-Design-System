---
title: All the projects
summary: One project set large with its picture, then the rest as cards that say what each is and what it is made with.
group: Work
order: 52
icon: grid
---

::: page "all the projects" 1500
{{skip}}
<div class="sw-wrap-wide">
{{bar Projects}}
<main id="main" class="sw-wrap">
<header class="sw-hero">
<div class="sw-topline">
{{crumbs Home / Projects}}
<nav class="sw-tabs sw-tabs-run" aria-label="Kinds of project"><a href="#main" aria-current="page">All<span class="sw-count">7</span></a><a href="#main">{{icon terminal}}Tools<span class="sw-count">3</span></a><a href="#main">{{icon globe}}Websites<span class="sw-count">2</span></a><a href="#main">{{icon palette}}Themes<span class="sw-count">2</span></a></nav>
</div>
<h1 class="sw-hero-title">Projects</h1>
<p class="sw-hero-line">Seven things I built and still look after. Most of them are open.</p>
</header>
<div class="sw-stack sw-stack-8">
<a class="sw-card sw-card-side" href="/demos/patterns-project-a-project/"><span class="sw-card-pic" data-sw-shared="picture"><img src="/assets/photos/desk-hands.jpg" alt="A person typing on a laptop at a wooden table" width="1600" height="1067"></span><span><span class="sw-card-name" data-sw-shared="title">Receipts</span><span class="sw-card-line">A small tool that adds up a folder of receipts and says where the month went.</span><span class="sw-card-facts"><span>{{icon terminal 16}}Tool</span><span>Newest, since October 2026</span></span><span class="sw-card-notes"><span class="sw-tag">{{brand node 14}}Node</span><span class="sw-tag">{{brand sqlite 14}}SQLite</span><span class="sw-tag">{{brand markdown 14}}Markdown</span></span></span></a>
<section aria-labelledby="in-use">
<div class="sw-head sw-head-sm">{{icon check}}<h2 class="sw-head-title" id="in-use">In use</h2><span class="sw-head-says">Three more</span></div>
<div class="sw-grid-3 sw-card-level">
<a class="sw-card" href="#main"><span class="sw-card-pic"><img src="/assets/photos/desk-coffee.jpg" alt="A laptop open beside a cup of coffee" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">This site</span><span class="sw-card-line">Videos, writing and courses in one place, from a folder of files.</span><span class="sw-card-facts"><span>{{icon globe 16}}Website</span><span>Since 2024</span></span><span class="sw-card-notes"><span class="sw-tag">{{brand html 14}}HTML</span><span class="sw-tag">{{brand css 14}}CSS</span><span class="sw-tag">{{brand node 14}}Node</span></span></span></a>
<a class="sw-card" href="#main"><span class="sw-card-pic"><img src="/assets/photos/hands-camera.jpg" alt="Two hands holding an old camera" width="1600" height="813" loading="lazy"></span><span><span class="sw-card-name">Lower thirds</span><span class="sw-card-line">Name bars for a recording, drawn by the browser.</span><span class="sw-card-facts"><span>{{icon terminal 16}}Tool</span><span>Since 2025</span></span><span class="sw-card-notes"><span class="sw-tag">{{brand html 14}}HTML</span><span class="sw-tag">{{brand css 14}}CSS</span></span></span></a>
<a class="sw-card" href="#main"><span class="sw-card-pic"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook open beside a laptop" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">Plain</span><span class="sw-card-line">A theme for a blog with one column and nothing else.</span><span class="sw-card-facts"><span>{{icon palette 16}}Theme</span><span>Since 2023</span></span><span class="sw-card-notes"><span class="sw-tag">{{brand jekyll 14}}Jekyll</span><span class="sw-tag">{{brand sass 14}}Sass</span></span></span></a>
</div>
</section>
<section aria-labelledby="building">
<div class="sw-head sw-head-sm">{{icon wrench}}<h2 class="sw-head-title" id="building">Being built</h2><span class="sw-head-says">Nothing to open yet</span></div>
<ul class="sw-rows sw-rows-3">
<li><a class="sw-row" href="#main"><span class="sw-tile">{{icon ruler}}</span><span class="sw-row-text"><span class="sw-row-name">Margins</span><span class="sw-row-line">Reads a page of text and points at the spacing a tired eye misses.</span><span class="sw-row-notes"><span>Tool</span><span>Started October</span></span></span><span class="sw-row-end">{{brand python 16}}<span class="sw-sr">Python</span>{{icon right 16}}</span></a></li>
<li><a class="sw-row" href="#main"><span class="sw-tile">{{icon feather}}</span><span class="sw-row-text"><span class="sw-row-name">Field notes</span><span class="sw-row-line">A theme for a notebook kept in public.</span><span class="sw-row-notes"><span>Theme</span><span>Started September</span></span></span><span class="sw-row-end">{{brand jekyll 16}}<span class="sw-sr">Jekyll</span>{{brand markdown 16}}<span class="sw-sr">Markdown</span>{{icon right 16}}</span></a></li>
<li><a class="sw-row" href="#main"><span class="sw-tile">{{icon route}}</span><span class="sw-row-text"><span class="sw-row-name">Trip log</span><span class="sw-row-line">Every journey as one line of stops, on one page.</span><span class="sw-row-notes"><span>Website</span><span>Started August</span></span></span><span class="sw-row-end">{{brand javascript 16}}<span class="sw-sr">JavaScript</span>{{icon right 16}}</span></a></li>
</ul>
</section>
{{ad leaderboard}}
</div>
</main>
{{foot}}
</div>
:::

## What the page holds

1. **A short head**: where you are and, on the same line, [tabs](/components/tabs/) that narrow the list by kind, each with its count.
2. **One project set large**, the newest, with its picture beside its words.
3. **The ones in use**, as [cards](/components/card/) that stand level: the picture, the name, one line, a ruled line of facts, and what it is made with.
4. **The ones being built**, as [rows](/components/rows/), three to a line on a wide window. There is no picture yet, so there is no card.
5. **One advert**, after the last row.

There is no sidebar, so the page takes the wide wrap: `sw-wrap-wide` on the element round the bar, the page and the foot moves all three out to the same edges.

## A project on the list

The whole card is one link to the project's page. Under the name and the line, every card says the same things in the same places: the kind at the start of a ruled line, with the icon the tabs use for that kind, and since when at its far end. What it is made with is a row of [tags](/components/tag/) under that, each with the mark of the technology.

::: example column
<div class="sw-grid-3 sw-card-level">
<a class="sw-card" href="#a-project-on-the-list"><span class="sw-card-pic"><img src="/assets/photos/desk-coffee.jpg" alt="A laptop open beside a cup of coffee" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">This site</span><span class="sw-card-line">Videos, writing and courses in one place, from a folder of files that one person looks after.</span><span class="sw-card-facts"><span>{{icon globe 16}}Website</span><span>Since 2024</span></span><span class="sw-card-notes"><span class="sw-tag">{{brand html 14}}HTML</span><span class="sw-tag">{{brand css 14}}CSS</span><span class="sw-tag">{{brand node 14}}Node</span></span></span></a>
<a class="sw-card" href="#a-project-on-the-list"><span class="sw-card-pic"><img src="/assets/photos/hands-camera.jpg" alt="Two hands holding an old camera" width="1600" height="813" loading="lazy"></span><span><span class="sw-card-name">Lower thirds</span><span class="sw-card-line">Name bars for a recording.</span><span class="sw-card-facts"><span>{{icon terminal 16}}Tool</span><span>Since 2025</span></span><span class="sw-card-notes"><span class="sw-tag">{{brand html 14}}HTML</span><span class="sw-tag">{{brand css 14}}CSS</span></span></span></a>
<a class="sw-card" href="#a-project-on-the-list"><span class="sw-card-pic"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook open beside a laptop" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">Plain</span><span class="sw-card-line">A theme for a blog with one column and nothing else.</span><span class="sw-card-facts"><span>{{icon palette 16}}Theme</span><span>Since 2023</span></span><span class="sw-card-notes"><span class="sw-tag">{{brand jekyll 14}}Jekyll</span><span class="sw-tag">{{brand sass 14}}Sass</span></span></span></a>
</div>
:::

`sw-card-level` on the grid is what keeps them level. One card's line runs to three lines and the next card's to one, and the facts and the tags still share a line across the row.

::: do
<div class="sw-grid-2 sw-card-level ds-fit-lg"><span class="sw-card"><span><span class="sw-card-name">This site</span><span class="sw-card-line">Videos, writing and courses in one place, from a folder of files.</span><span class="sw-card-facts"><span>{{icon globe 16}}Website</span><span>Since 2024</span></span></span></span><span class="sw-card"><span><span class="sw-card-name">Plain</span><span class="sw-card-line">A theme.</span><span class="sw-card-facts"><span>{{icon palette 16}}Theme</span><span>Since 2023</span></span></span></span></div>
---
The same pieces in the same order on every card, so the eye can run along one line of facts.
:::
::: dont
<div class="sw-grid-2 ds-fit-lg"><span class="sw-card"><span><span class="sw-card-name">This site</span><span class="sw-card-line">Videos, writing and courses in one place, from a folder of files.</span><span class="sw-card-notes"><span>Website</span><span>Since 2024</span></span></span></span><span class="sw-card"><span><span class="sw-card-name">Plain</span><span class="sw-card-line">A theme.</span><span class="sw-card-notes"><span>Theme</span><span>Since 2023</span></span></span></span></div>
---
Small print that starts wherever the line above it happened to end, so no two cards agree.
:::

A project with nothing to show yet is a row: a tile, the name, a line, and the marks at its end. It is never a card with a picture made of words.

::: example column
<ul class="sw-rows ds-fit-md"><li><a class="sw-row" href="#a-project-on-the-list"><span class="sw-tile">{{icon ruler}}</span><span class="sw-row-text"><span class="sw-row-name">Margins</span><span class="sw-row-line">Points at the spacing a tired eye misses.</span><span class="sw-row-notes"><span>Tool</span><span>Started October</span></span></span><span class="sw-row-end">{{brand python 16}}<span class="sw-sr">Python</span>{{icon right 16}}</span></a></li></ul>
:::

::: do
<a class="sw-card ds-fit-sm" href="#a-project-on-the-list"><span class="sw-card-pic"><img src="/assets/photos/hands-camera.jpg" alt="Two hands holding an old camera" width="1600" height="813" loading="lazy"></span><span><span class="sw-card-name">Lower thirds</span><span class="sw-card-facts"><span>{{icon terminal 16}}Tool</span><span>In use</span></span></span></a>
---
The state in words, under the name. The picture is left alone.
:::
::: dont
<div class="sw-card ds-fit-sm"><span class="sw-card-pic"><img src="/assets/photos/hands-camera.jpg" alt="Two hands holding an old camera" width="1600" height="813" loading="lazy"></span><span><span class="sw-card-name">Lower thirds</span><span class="sw-card-notes"><a class="sw-btn sw-btn-sm sw-btn-ink" href="#a-project-on-the-list">Live</a><a class="sw-btn sw-btn-sm" href="#a-project-on-the-list">Repository</a><a class="sw-btn sw-btn-sm sw-btn-quiet" href="#a-project-on-the-list">Details</a></span></span></div>
---
Three buttons under every card, one of them ink, or a "Building" badge laid over the picture. One card, one link.
:::

## Rules

::: do
{{art lead-large}}
---
One project set large. It is the newest, and it changes when a newer one arrives.
:::
::: dont
{{art all-same}}
---
Every project the same size in one long grid, so that nothing says where to start.
:::
::: do
{{art row-filled}}
---
A row of three, filled. Four with pictures are one large and one row of three.
:::
::: dont
{{art row-orphan}}
---
A last row with one card in it and two empty places beside it.
:::

## On a phone

The tabs run sideways on one line and never wrap. The large project stacks, picture first. Cards go one to a line and keep their facts and their tags. Rows go back to one to a line and keep their tile and their marks. Press **Phone** on the frame above.

## Related

- [A project](/patterns/project/): the page a card leads to.
- [Card](/components/card/), [Tabs](/components/tabs/) and [Tag](/components/tag/): the parts.
- [A list of things](/patterns/list/): for a list picked by its words and not by its pictures.
