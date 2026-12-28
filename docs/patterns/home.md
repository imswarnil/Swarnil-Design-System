---
title: A home page
summary: A short opening, then sections stacked, each with its own treatment and one way to see all of it.
order: 60
icon: home
---

::: shape home

A home page answers two questions in the first screen: who is this, and what is new. After that it is a table of contents with samples. The reader scrolls, sees a few of each kind of thing, and leaves by a link. Nobody reads a home page to the end, so each section has to make sense alone.

## The whole page

::: page "a home page" 900
<a class="sw-skip" href="#main">Skip to the page</a>
<header class="sw-bar"><div class="sw-wrap sw-bar-in">
<a class="sw-mark" href="#main" aria-label="swarnil, first page"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></a>
<nav class="sw-nav" aria-label="Main"><a href="#main">{{icon play 16}}Videos</a><a href="#main">{{icon pen 16}}Writing</a><a href="#main">{{icon cap 16}}Courses</a><a href="#main">{{icon box 16}}Projects</a><a href="#main">{{icon person 16}}About</a></nav>
<div class="sw-bar-end"><button type="button" class="sw-bar-btn" aria-label="Search">{{icon search}}</button><button type="button" class="sw-bar-btn" aria-label="Light or dark" data-sw-theme-toggle>{{icon contrast}}</button><details class="sw-menu sw-menu-end sw-bar-menu" data-sw-menu><summary class="sw-bar-btn" aria-label="Menu">{{icon menu}}</summary><div class="sw-menu-panel"><a href="#main">{{icon play}}Videos</a><a href="#main">{{icon pen}}Writing</a><a href="#main">{{icon cap}}Courses</a><a href="#main">{{icon box}}Projects</a><a href="#main">{{icon person}}About</a></div></details></div>
</div></header>
<main id="main">
<div class="sw-wrap">
<header class="sw-hero sw-hero-lg sw-hero-split">
<div class="sw-hero-text">
<h1 class="sw-hero-title">Videos, writing and a few tools.</h1>
<p class="sw-hero-line">One person with a camera and a keyboard. Something new most weeks.</p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#main">{{icon play}}Watch the latest</a><a class="sw-btn" href="#main">Read the writing</a></p>
</div>
<div class="sw-hero-pic"><video src="/assets/owner/hero.mp4" poster="/assets/owner/hero.jpg" muted loop playsinline preload="none" aria-label="A few seconds from the latest video"></video></div>
<dl class="sw-stats sw-stats-ruled">
<div class="sw-stat"><dt class="sw-stat-label">Videos</dt><dd class="sw-stat-num">12</dd></div>
<div class="sw-stat"><dt class="sw-stat-label">Posts</dt><dd class="sw-stat-num">48</dd></div>
<div class="sw-stat"><dt class="sw-stat-label">Courses</dt><dd class="sw-stat-num">2</dd></div>
<div class="sw-stat"><dt class="sw-stat-label">Projects</dt><dd class="sw-stat-num">5</dd></div>
</dl>
</header>
<section class="sw-section" aria-labelledby="h-videos">
<div class="sw-head">{{icon play}}<h2 class="sw-head-title" id="h-videos">Videos</h2><span class="sw-head-says">The newest three</span><a class="sw-more" href="#main">All videos{{icon right 16}}</a></div>
<div class="sw-grid-3">
<a class="sw-card" href="#main"><span class="sw-card-pic"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook open on a desk beside a laptop" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">What the move cost</span><span class="sw-card-notes"><span>Video</span><span>12 min</span></span></span></a>
<a class="sw-card" href="#main"><span class="sw-card-pic"><img src="/assets/photos/desk-coffee.jpg" alt="A desk with a cup of coffee and a notebook" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">Coffee before code</span><span class="sw-card-notes"><span>Video</span><span>9 min</span></span></span></a>
<a class="sw-card" href="#main"><span class="sw-card-pic"><img src="/assets/photos/camera-street.jpg" alt="A camera held up in a street" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">One lens for a year</span><span class="sw-card-notes"><span>Video</span><span>14 min</span></span></span></a>
</div>
</section>
<section class="sw-section" aria-labelledby="h-next">
<div class="sw-head">{{icon week}}<h2 class="sw-head-title" id="h-next">Schedule</h2><span class="sw-head-says">What goes out next</span><a class="sw-more" href="#main">The whole schedule{{icon right 16}}</a></div>
<div class="sw-agenda-next">
<time class="sw-agenda-date" datetime="2027-03-03"><small>Mar</small><b>3</b></time>
<div class="sw-agenda-next-says">
<p class="sw-agenda-kind">{{icon video}}<b>Next</b><span>Video</span></p>
<p class="sw-agenda-name">A flat in two weeks</p>
<p class="sw-agenda-at"><b>18:00</b><span>Wednesday</span></p>
</div>
</div>
</section>
<section class="sw-section" aria-labelledby="h-writing">
<div class="sw-head">{{icon pen}}<h2 class="sw-head-title" id="h-writing">Writing</h2><span class="sw-head-says">Posts, answers and letters</span><a class="sw-more" href="#main">All writing{{icon right 16}}</a></div>
<div class="sw-grid-2">
<a class="sw-card" href="#main"><span class="sw-card-pic"><img src="/assets/photos/street-laundry.jpg" alt="Washing hung on lines across a street between red houses" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">A flat in two weeks</span><span class="sw-card-line">Eleven viewings, one question, and what the first month cost.</span><span class="sw-card-notes"><span>Post</span><span>12 Nov</span><span>6 min read</span></span></span></a>
<div><ul class="sw-rows">
<li><a class="sw-row" href="#main"><span class="sw-tile">{{icon pen}}</span><span class="sw-row-text"><span class="sw-row-name">The first month, in receipts</span><span class="sw-row-line">What it cost, added up.</span></span><span class="sw-row-end">3 Nov</span></a></li>
<li><a class="sw-row" href="#main"><span class="sw-tile">{{icon ask}}</span><span class="sw-row-text"><span class="sw-row-name">How long before a new place feels like yours?</span><span class="sw-row-line">About as long as it takes to stop noticing the boiler.</span></span><span class="sw-row-end">30 Oct</span></a></li>
<li><a class="sw-row" href="#main"><span class="sw-tile">{{icon pen}}</span><span class="sw-row-text"><span class="sw-row-name">What the boiler taught me</span><span class="sw-row-line">It takes the whole morning to heat.</span></span><span class="sw-row-end">28 Oct</span></a></li>
<li><a class="sw-row" href="#main"><span class="sw-tile">{{icon mail}}</span><span class="sw-row-text"><span class="sw-row-name">Letter 14: the canal in October</span><span class="sw-row-line">One picture and four paragraphs.</span></span><span class="sw-row-end">14 Oct</span></a></li>
</ul></div>
</div>
</section>
</div>
<div class="sw-scene sw-scene-full">
<video src="/assets/owner/hero.mp4" poster="/assets/owner/hero.jpg" muted loop playsinline preload="none" aria-hidden="true"></video>
<blockquote class="sw-scene-says">
<p>Say the one thing. Then stop the camera.</p>
<cite class="sw-scene-by">The first line of the notes for every video</cite>
</blockquote>
</div>
<div class="sw-wrap">
<section class="sw-section" aria-labelledby="h-projects">
<div class="sw-head">{{icon box}}<h2 class="sw-head-title" id="h-projects">Projects</h2><span class="sw-head-says">Things built and still running</span><a class="sw-more" href="#main">All projects{{icon right 16}}</a></div>
<ul class="sw-rows">
<li><a class="sw-row" href="#main"><span class="sw-tile">{{icon receipt}}</span><span class="sw-row-text"><span class="sw-row-name">Receipts</span><span class="sw-row-line">Adds up a folder of receipts and says where the month went.</span></span><span class="sw-row-end">Tool{{icon right 16}}</span></a></li>
<li><a class="sw-row" href="#main"><span class="sw-tile">{{icon swatch}}</span><span class="sw-row-text"><span class="sw-row-name">The design system</span><span class="sw-row-line">The look of this site, written down.</span></span><span class="sw-row-end">Design{{icon right 16}}</span></a></li>
<li><a class="sw-row" href="#main"><span class="sw-tile">{{icon mic}}</span><span class="sw-row-text"><span class="sw-row-name">A kit for going live</span><span class="sw-row-line">Lower thirds and a countdown for a stream.</span></span><span class="sw-row-end">Plugin{{icon right 16}}</span></a></li>
<li><div class="sw-row"><span class="sw-row-text"><span class="sw-row-line">The work behind these, with the dates and the places.</span></span><a class="sw-btn" href="#main">{{icon page}}Resume</a></div></li>
</ul>
</section>
<aside class="sw-ad sw-ad-leaderboard" aria-label="Advert"><span class="sw-ad-says">Advert</span><div class="sw-ad-slot"><span>Leaderboard</span><small>728 by 90</small></div></aside>
</div>
</main>
<footer class="sw-foot"><div class="sw-wrap">
<div class="sw-foot-grid">
<div><p class="sw-foot-title">Watch</p><ul><li><a href="#main">Videos</a></li><li><a href="#main">Shorts</a></li><li><a href="#main">Series</a></li></ul></div>
<div><p class="sw-foot-title">Read</p><ul><li><a href="#main">Writing</a></li><li><a href="#main">Answers</a></li><li><a href="#main">Letters</a></li></ul></div>
<div><p class="sw-foot-title">Learn</p><ul><li><a href="#main">Courses</a></li><li><a href="#main">Prompts</a></li><li><a href="#main">Snippets</a></li></ul></div>
<div><p class="sw-foot-title">Here</p><ul><li><a href="#main">About</a></li><li><a href="#main">Resume</a></li><li><a href="#main">Sitemap</a></li></ul></div>
</div>
<div class="sw-foot-end"><span class="sw-mark sw-mark-sm"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span><span>Made by one person.</span><span class="sw-cluster sw-cluster-4"><a href="#main">Privacy</a><a href="#main">Terms</a></span></div>
</div></footer>
:::

The numbers in the row under the opening are counts of what is on this sample site. On a real page, show a number only if it is true and you would be happy to see it go down.

## What goes where

| Region | The part | Why it sits there |
| --- | --- | --- |
| The opening | [Hero](/components/hero/), the large one, split | One sentence, one line, two buttons, and a few seconds of video beside them. It is shorter than the window, so the first section shows under it. |
| Under the opening | [Stats](/components/stat/), ruled | What is here, as numbers. Four at most. |
| Each section | [Head](/components/head/): an icon, the title, a small line, and one link to all of it | Every section starts the same way, so the page can be scanned by its heads. |
| Things chosen by looking | [Cards](/components/card/), three across | Videos and trips. |
| The next thing | [Agenda](/components/agenda/), the one large entry | One thing, on the soft ground. The only block on the page with a ground. |
| Things chosen by name | One lead [card](/components/card/) and [rows](/components/rows/) beside it | The newest post gets its picture. The rest are rows with a tile that says the kind. |
| Once on the page | [Scene](/components/scene/), from edge to edge | A few seconds of video with one line on it. It breaks the run of lists in two. |
| Near the projects | The last [row](/components/rows/) of the list: a line and one button to the Resume | The reader who looks at projects is the one who wants the Resume. |
| Between two sections | [Advert](/components/advert/) | Never inside a section, never above the opening. |

## Each section its own treatment

A home page is many lists, and many lists drawn the same way look like one long list. So no two neighbouring sections use the same treatment.

| The section holds | Its treatment |
| --- | --- |
| Pictures | Cards in a row of three |
| One thing that is next | A single large entry on the soft ground |
| Writing | One lead card, rows beside it |
| Lessons, episodes, anything in an order | Rows with a number at the start |
| Projects | Rows with a tile, then a line to the Resume |
| Places | Cards with a picture, two or three across |
| One line worth stopping for | The scene |

Pick from this list in an order that never repeats a neighbour. Six or seven sections is a full home page. If there are more kinds of thing than that, the smallest ones are a line with a link, not a section.

## The rules of this shape

::: do
An opening shorter than the window: a title, a line, two buttons. The head of the first section is in view without scrolling.
:::
::: dont
An opening as tall as the window, with a picture behind the words and an arrow asking the reader to scroll.
:::

::: do
One way out of every section: the link at the end of its head, saying where it goes. "All videos".
:::
::: dont
A button under every section as well as the link in its head, or a link that says "View more".
:::

::: do
One scene on the page: a full-width band, a few seconds of video greyed and darkened, one sentence in white.
:::
::: dont
Words on a picture anywhere else. Cards, the opening and every other section leave their pictures alone.
:::

::: do
The Resume offered where the projects are: the last row of the list, a plain sentence with one soft button at its end.
:::
::: dont
A boxed call to action with a ground, a border and an ink button in the middle of the page. The opening already has the one ink button.
:::

::: do
An advert in the gap between two sections, labelled, in its real size.
:::
::: dont
An advert inside a row of cards, standing where a fourth video would be.
:::

## On a phone

1. The bar.
2. The opening: the title, the line, the buttons, then the video under them.
3. The numbers, two to a row.
4. Each section in order. Cards go one to a row. The lead post comes before its rows.
5. The scene keeps its full width and loses nothing but height.
6. The Resume row keeps its sentence and its button on one line, and the sentence wraps.
7. The leaderboard becomes the mobile banner.

The order on a phone is the order of the markup. Nothing is moved, so put the sections in the order that matters.

## Related

- [Page shapes](/patterns/page-shapes/).
- [A list of things](/patterns/list/), which is where each section's link leads.
- [Hero](/components/hero/), [head](/components/head/), [stat](/components/stat/), [scene](/components/scene/), [agenda](/components/agenda/).
- [Entrances](/motion/entrances/), for sections that arrive as they are scrolled to.
