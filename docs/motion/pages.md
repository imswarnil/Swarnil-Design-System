---
title: Pages
summary: What travels when a card opens its page, what waits until it is seen, and what follows the scroll.
order: 60
icon: page
tile: 1
---

Press a card. Its picture and its name travel to where they stand on the page that opens, and the rest crosses over under them.

::: raw
<figure class="ds-ex ds-ex-page ds-pg-live">
<p class="ds-ex-tools"><a class="sw-btn sw-btn-sm" href="/demos/motion-pages-new-this-month/" target="ds-pg-live">{{icon left 14}}Back to the list</a><button type="button" class="sw-btn sw-btn-sm sw-btn-quiet" data-ds-width="1280" aria-pressed="true">{{icon monitor 14}}Wide</button><button type="button" class="sw-btn sw-btn-sm sw-btn-quiet" data-ds-width="390" aria-pressed="false">{{icon phone 14}}Phone</button><a class="sw-btn sw-btn-sm sw-btn-quiet" href="/demos/motion-pages-new-this-month/">{{icon external 14}}Open</a></p>
<div class="ds-stage ds-page" data-ds-page style="--ds-h: 640px"><iframe name="ds-pg-live" src="/demos/motion-pages-new-this-month/" title="Four new things on one page. Press one to open it."></iframe></div>
</figure>
:::

::: page "new this month" 720
{{skip}}
{{bar}}
<main id="main" class="sw-wrap">
<header class="sw-hero">
{{crumbs Home / New}}
<h1 class="sw-hero-title">New this month</h1>
<p class="sw-hero-line">A post, a video, a course and a tool. Press one, then come back.</p>
</header>
<div class="sw-grid-4 sw-card-level">
<a class="sw-card" href="/demos/patterns-post-with-a-sidebar/"><span class="sw-card-pic" data-sw-shared="picture"><img src="/assets/photos/street-laundry.jpg" alt="Washing hung on lines across a street between red houses" width="1600" height="1067"></span><span><span class="sw-card-name" data-sw-shared="title">A flat in two weeks</span><span class="sw-card-line">Eleven viewings, one question, and what the first month cost.</span><span class="sw-card-notes"><span>{{icon pen 14}}<span class="sw-sr">Post</span></span><span>12 Nov 2026</span><span>6 min read</span></span></span></a>
<a class="sw-card" href="/demos/patterns-video-a-video/"><span class="sw-card-pic" data-sw-shared="picture"><img src="/assets/photos/city-sunset.jpg" alt="A city at sunset" width="1600" height="1067"></span><span><span class="sw-card-name" data-sw-shared="title">What the move cost</span><span class="sw-card-line">Every receipt from the first month, added up on camera.</span><span class="sw-card-notes"><span>{{icon video 14}}<span class="sw-sr">Video</span></span><span>3 Nov 2026</span><span>12:40</span></span></span></a>
<a class="sw-card" href="/demos/patterns-course-a-course/"><span class="sw-card-pic" data-sw-shared="picture"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook of sketches open beside a laptop" width="1600" height="1067"></span><span><span class="sw-card-name" data-sw-shared="title">A website from an empty folder</span><span class="sw-card-line">Eight short lessons that end with a small site of your own.</span><span class="sw-card-notes"><span>{{icon cap 14}}<span class="sw-sr">Course</span></span><span>8 lessons</span><span>1 h 12 min</span></span></span></a>
<a class="sw-card" href="/demos/patterns-project-a-project/"><span class="sw-card-pic" data-sw-shared="picture"><img src="/assets/photos/desk-hands.jpg" alt="A person typing on a laptop at a wooden table" width="1600" height="1067"></span><span><span class="sw-card-name" data-sw-shared="title">Receipts</span><span class="sw-card-line">A small tool that adds up a folder of receipts and says where the month went.</span><span class="sw-card-notes"><span>{{icon terminal 14}}<span class="sw-sr">Tool</span></span><span>Since October 2026</span></span></span></a>
</div>
</main>
{{foot}}
:::

**Back to the list** sends the picture home to its card, and so does Back in the browser. The list is an ordinary page and so are the four it opens: [a post](/patterns/post/), [a video](/patterns/video/), [a course](/patterns/course/) and [a project](/patterns/project/).

::: track 400
The picture | 0 | 400
Its name | 0 | 400
The name changes size | 0 | 160
The rest of the page | 0 | 240
:::

The picture and the name take `--sw-time-4` on the first curve: away fast, slow to land. The words go from one size to the other in the first `--sw-time-2`, while they are moving fastest. Everything else is a cross-fade, `--sw-time-3` on the crossing curve.

## How to write it

Two attributes inside the link, and the same two on the page it opens. Nothing else.

::: anatomy
<div class="ds-pg-pair">
<div class="ds-pg-side"><small>The list</small><span class="sw-card"><span class="sw-card-pic"><img src="/assets/photos/street-laundry.jpg" alt="Washing hung on lines across a street between red houses" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name ds-pg-title">A flat in two weeks</span><span class="sw-card-line">Eleven viewings, one question, and what the first month cost.</span></span></span></div>
<div class="ds-pg-side"><small>The page it opens</small><p class="sw-h2 ds-pg-title ds-pg-head">A flat in two weeks</p><p class="sw-quiet">Eleven viewings, one question, and what the first month cost.</p><img class="sw-ratio-16x9 ds-pg-pic" src="/assets/photos/street-laundry.jpg" alt="Washing hung on lines across a street between red houses" width="1600" height="1067" loading="lazy"></div>
</div>
---
.sw-card-pic | `data-sw-shared="picture"` | In the link, on the box the picture is cut to | top
.sw-card-name | `data-sw-shared="title"` | In the link, on the name | right
.ds-pg-head | `data-sw-shared="title"` | On the page it opens, on the heading | right
.ds-pg-pic | `data-sw-shared="picture"` | On the page it opens, on the lead picture, the player, or the first picture of a set | right
:::

```html
<!-- the list -->
<a class="sw-card" href="/writing/a-flat-in-two-weeks/">
  <span class="sw-card-pic" data-sw-shared="picture">
    <img src="/street.jpg" alt="A street">
  </span>
  <span class="sw-card-name" data-sw-shared="title">A flat in two weeks</span>
</a>

<!-- /writing/a-flat-in-two-weeks/ -->
<h1 class="sw-h1" data-sw-shared="title">A flat in two weeks</h1>
<img class="sw-ratio-16x9" data-sw-shared="picture" src="/street.jpg" alt="A street">
```

The script does the pairing. As the reader leaves, it finds the link that leads to the address they are going to and names the two marks inside it. As the next page is first drawn, it names the two that are not inside a link. Going back, it is the other way round. The names come off again once the change is under way, so twenty cards on one list can carry the same two attributes.

It has to be there before the page is first drawn, so it goes in the `<head>`:

```html
<link rel="stylesheet" href="/system.min.css">
<script src="/system.js" defer blocking="render"></script>
```

At the end of the `<body>` it can arrive a moment too late, and that one opening is then the cross-fade.

| Knob, on the page | What it sets | As it comes |
| --- | --- | --- |
| `--sw-shared-time` | How long the two take to travel | `--sw-time-4` |
| `--sw-shared-ease` | The curve they travel on | `--sw-ease` |
| `--sw-shared-round` | The corner the picture keeps on the way | `--sw-radius-2` |

### When it does not run

| When | What the reader gets |
| --- | --- |
| The script is missing, or late | The cross-fade, a quarter of a second. The two attributes do nothing by themselves |
| Less motion is asked for | The next page, at once. Nothing is named and nothing moves |
| The browser cannot do it | The next page, at once. `@view-transition` is a rule it skips |
| The link opens a new tab, or leads to another site | The page opens as it always did |
| No link on the page leads there, or the next page has no marks | The cross-fade |

### What travels

::: do
<span class="sw-card ds-pg-card"><span class="sw-card-pic ds-pg-ring"><img src="/assets/photos/street-laundry.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name ds-pg-ring">A flat in two weeks</span><span class="sw-card-line">Eleven viewings, one question.</span></span></span>
---
One picture and one name. They are the two things that are on both pages.
:::
::: dont
<span class="sw-card ds-pg-card ds-pg-ring"><span class="sw-card-pic"><img src="/assets/photos/street-laundry.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">A flat in two weeks</span><span class="sw-card-line">Eleven viewings, one question.</span></span></span>
---
The whole card. Its line and its date have nowhere to land, so the card is pulled to the width of the next page and dissolves.
:::

::: do
<div class="ds-pg-go"><span class="sw-card-pic"><img src="/assets/photos/desk-hands.jpg" alt="" width="1600" height="1067" loading="lazy"></span>{{icon right 16}}<span class="sw-card-pic ds-pg-wide"><img src="/assets/photos/desk-hands.jpg" alt="" width="1600" height="1067" loading="lazy"></span></div>
---
The same photograph on both pages. Its shape may change: it is cut to its box all the way across, and never squashed.
:::
::: dont
<div class="ds-pg-go"><span class="sw-card-pic"><img src="/assets/photos/desk-hands.jpg" alt="" width="1600" height="1067" loading="lazy"></span>{{icon right 16}}<span class="sw-card-pic ds-pg-wide"><img src="/assets/photos/desk-notebook.jpg" alt="" width="1600" height="1067" loading="lazy"></span></div>
---
A card with one photograph that opens a page with another. One dissolves into the other on the way and the eye has nothing to follow.
:::

::: do
<div class="ds-pg-go"><span class="sw-card-name">Receipts</span>{{icon right 16}}<p class="sw-h2">Receipts</p></div>
---
A name, marked `title`. Words are never stretched: they keep their own shape at each size and change over while they move.
:::
::: dont
<div class="ds-pg-over"><p class="sw-quiet">Eleven viewings, one question, and what the first month cost.</p><p class="sw-quiet">Eleven viewings, one question, and what the first month cost.</p></div>
---
A line of text sent to a paragraph, or anything in words marked `picture`. A picture is fitted to its box, and words fitted to a box are stretched.
:::

### Without marks

Every other change of page is a cross-fade a quarter of a second long. It is the browser's own, switched on with one rule in the stylesheet, and it needs no script. Press a link in the bar at the top of this page to see it.

::: do
{{art page-cross}}
---
A short cross-fade. The reader is somewhere new before they have thought about it.
:::
::: dont
{{art never-takeover}}
---
A sheet that covers the window, a mark that spins while the page loads, the old page sliding off to one side. Each one makes every click cost half a second.
:::

## Waiting to be seen

A section far down a page should not play its entrance while it is off screen. Add `data-sw-reveal` and the entrance is held on its first frame until the section has scrolled into view. The three things below waited for you.

::: example replay column left
<p class="ds-thing sw-in-rise" data-sw-reveal>It rose as it came into view</p>
<p class="ds-thing sw-in-fade sw-from-left sw-after-2" data-sw-reveal>This one came from the left</p>
<p class="ds-thing sw-in-wipe sw-from-left sw-after-4" data-sw-reveal>And this one was wiped on</p>
:::

::: details How it works, and why it is safe
- `system.js` marks a waiting thing with `data-sw-wait`, which pauses its animation. An entrance paused at the start shows its first frame, which is the hidden one.
- When the thing comes into view the mark is removed and the entrance plays. It plays once.
- Without the script nothing is ever paused, so every entrance simply plays when the page arrives. Nothing can be left hidden because a script failed to load.
- It measures on scroll and does not use an observer, because an observer says nothing in a tab that is not being drawn.
:::

### What to reveal

::: do
<div style="display:grid;gap:.5rem;width:100%"><p class="sw-h3">Writing</p><ul class="sw-rows"><li><a class="sw-row" href="#what-to-reveal"><span><span class="sw-row-name">A flat in two weeks</span></span><span class="sw-row-end">14 Oct</span></a></li><li><a class="sw-row" href="#what-to-reveal"><span><span class="sw-row-name">The first month, in receipts</span></span><span class="sw-row-end">2 Oct</span></a></li></ul></div>
---
A whole section, with `sw-in-rise`. A row of cards may rise together, or one beat apart with `sw-stagger` and `data-sw-reveal` on the row.
:::
::: dont
<div class="sw-prose" style="width:100%"><p>Every paragraph with an entrance of its own.</p><p style="opacity:.35">A reader scrolling at their own speed</p><p style="opacity:.12">has to wait for the words to turn up.</p></div>
---
Each paragraph, each card, or running text. They came to read it, not to watch it arrive.
:::

## With the scroll

Add `sw-with-scroll` and the entrance leaves the clock: it is as far along as the reader has scrolled. Scroll inside the box.

::: example flush nocode
<div class="ds-pg-scroll" tabindex="0" role="group" aria-label="A tall page in a small window, to scroll inside">
<p class="ds-pg-hint">{{icon arrow-down 14}}Scroll in here, slowly, and then back up</p>
<div class="ds-pg-step">
<svg class="sw-icon sw-in-draw sw-with-scroll" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path pathLength="1" d="M13 21h8"/></svg>
<div class="sw-with-scroll"><p class="sw-h3 sw-in-rise">A line, drawn as far as you have scrolled</p><p class="sw-quiet sw-in-rise sw-after-2"><code>sw-in-draw sw-with-scroll</code> on the icon</p></div>
</div>
<div class="ds-pg-step">
<svg class="sw-icon sw-in-draw sw-with-scroll" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/><path pathLength="1" d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path pathLength="1" d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/></svg>
<div><p class="sw-h3 sw-in-rise sw-with-scroll">A row, one beat apart</p><ul class="sw-cluster sw-stagger sw-with-scroll"><li class="ds-thing sw-in-rise">One</li><li class="ds-thing sw-in-rise">Two</li><li class="ds-thing sw-in-rise">Three</li></ul></div>
</div>
<div class="ds-pg-step">
<svg class="sw-icon sw-in-draw sw-with-scroll" viewBox="0 0 24 24" aria-hidden="true"><rect pathLength="1" x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle pathLength="1" cx="9" cy="9" r="2"/><path pathLength="1" d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
<div><p class="sw-h3 sw-in-rise sw-with-scroll">A picture, uncovered from the left</p><span class="sw-card-pic ds-pg-shot sw-in-wipe sw-from-left sw-with-scroll"><img src="/assets/photos/city-sunset.jpg" alt="A city at sunset" width="1600" height="1067" loading="lazy"></span></div>
</div>
<p class="ds-pg-hint ds-pg-end">{{icon arrow-up 14}}Now go back up. Everything runs back the way it came</p>
</div>
:::

```html
<svg class="sw-icon sw-in-draw sw-with-scroll" viewBox="0 0 24 24">
  <path pathLength="1" d="M4 12l5 5L20 6"/>
</svg>

<ul class="sw-stagger sw-with-scroll">
  <li class="sw-in-rise">One</li>
  <li class="sw-in-rise">Two</li>
</ul>
```

Put it on the thing, or on the row that holds a few: everything in the row with an entrance follows the row. A wait keeps its place. What waited longest starts last, and they are all there together.

| Question | Answer |
| --- | --- |
| Where it starts | As the top edge of the thing comes into the window |
| Where it is finished | 12rem after the whole of it is in. That is a length and not a share of the window, so the last thing on a page can always get there: it needs 12rem of page under it, which a footer is |
| To change that | `--sw-in-range`. The box above is small, so it says `entry 0% entry calc(100% + 4rem)` |
| A browser that cannot do it | The entrance plays on the clock, as it always did. With `data-sw-reveal` as well, it waits to be seen first |
| Less motion is asked for | The thing is simply there |

::: do
<svg class="sw-icon ds-pg-big" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M8 17v-3"/><path d="M13 17V5"/><path d="M18 17V9"/></svg>
---
One thing in a section that is worth watching arrive: a drawing, a figure, a row of cards. Below the first window, and small enough to see whole.
:::
::: dont
<div class="sw-prose" style="width:100%"><p style="opacity:.2">Running text that clears as you scroll.</p><p style="opacity:.5">The reader has to scroll further</p><p>to be allowed to read it.</p></div>
---
Running text, a whole section taller than the window, or anything in the first window: there it would be half way through before anyone had scrolled.
:::

Large icons and a whole diagram drawn this way are on [Drawing a line](/motion/drawing/#with-the-scroll).

## Staying put

::: art page-stays

Both are `position: sticky`, and neither animates. The bar does not change colour as the page goes under it.

## What must never happen

::: art never-takeover never-pointer

- **A takeover.** Anything that covers the window between two pages.
- **The pointer being followed.** A disc, a glow, a tilt, a trail.
- **Scroll being taken away.** The page moves as far as the reader moved it, at the speed they moved it. No smoothing, no snapping a page to sections, no sideways scroll driven by scrolling down. An entrance that follows the scroll changes the thing, never the scroll.
- **A picture scrolling behind the page** at a different speed from the page.
- **Something that plays again by itself.** An entrance that waited plays once: scroll back up and the section is simply there. One that follows the scroll is only ever where the reader has put it.
