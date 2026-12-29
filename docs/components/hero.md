---
title: Hero
summary: The top of a page. Where you are, the title, one line about it, and at most one row of things to press.
group: Display
order: 116
css: hero
icon: flag
---

::: example column left
<header class="sw-hero" style="padding-block:0">
<nav class="sw-crumbs" aria-label="Where you are"><ol><li><a href="#top">{{icon home 14}}Home</a></li><li><a href="#top">Writing</a></li><li><span aria-current="page">A flat in two weeks</span></li></ol></nav>
<h1 class="sw-hero-title">A flat in two weeks</h1>
<p class="sw-hero-line">Eleven viewings, one question asked at every one of them, and what the answers had in common.</p>
<p class="sw-byline"><a href="#top"><span class="sw-face sw-face-sm"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><b>Swarnil</b></a><time datetime="2026-11-12">12 Nov 2026</time><span>6 min read</span></p>
</header>
:::

Once, at the top of every page, under the [bar](/components/bar/). A section further down opens with a [section head](/components/head/), not with another hero.

## What is in it

In this order. Only the title is needed.

::: anatomy column left
<header class="sw-hero" style="padding-block:0">
<nav class="sw-crumbs" aria-label="Where you are" style="width:fit-content"><ol><li><a href="#top">{{icon home 14}}Home</a></li><li><a href="#top">Courses</a></li><li><span aria-current="page">The camera you already have</span></li></ol></nav>
<h1 class="sw-hero-title" style="width:fit-content">The camera you already have</h1>
<p class="sw-hero-line" style="width:fit-content">Six short lessons on light, sound and where to stand. No new gear.</p>
<p class="sw-btns" style="width:fit-content"><a class="sw-btn sw-btn-ink" href="#top">{{icon play}}Start lesson one</a><a class="sw-btn" href="#top">See the lessons</a></p>
</header>
---
.sw-crumbs | The trail | [Breadcrumbs](/components/crumbs/), on every page under the first | right
.sw-hero-title | The title | The page's `h1`. Lines are balanced | right
.sw-hero-line | The line | One or two sentences in the second voice | right
.sw-btns | Things to press | One row. One of them may be ink. On anything a person signed, a [byline](/components/byline/) goes here | right
:::

```html
<header class="sw-hero">
  <nav class="sw-crumbs" aria-label="Where you are">…</nav>
  <h1 class="sw-hero-title">A flat in two weeks</h1>
  <p class="sw-hero-line">Eleven viewings, one question asked at every one of them.</p>
  <p class="sw-byline">…</p>
</header>
```

## It is short

A reader came for what is under it. So the hero is as tall as its words and no taller.

::: do
<header class="sw-hero" style="padding-block:0;width:100%"><h1 class="sw-hero-title" style="font-size:1.5rem">Writing</h1><p class="sw-hero-line" style="font-size:.9375rem">Posts, answers and letters.</p></header>
---
A title and a line. The list starts right under it.
:::
::: dont
<div style="position:relative;width:100%;min-height:12rem;display:grid;place-items:center;overflow:hidden;border-radius:.875rem"><img src="/assets/photos/valley.jpg" alt="" width="1600" height="1067" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><div style="position:relative;text-align:center;color:#fff"><p style="font-size:1.5rem;font-weight:700">WELCOME</p><p class="sw-btns" style="justify-content:center;margin-top:.5rem"><span class="sw-btn sw-btn-sm">Explore</span><span class="sw-btn sw-btn-sm">Learn more</span><span class="sw-btn sw-btn-sm">Join</span></p></div></div>
---
As tall as the window, words centred over a photograph, three buttons of equal weight, and a title that says nothing.
:::

- It never fills the window, has no ground of its own and no picture behind the words.
- If a hero needs a second paragraph, that paragraph is the start of the page.

## Three more forms

::: example two
<div><header class="sw-hero" style="padding-block:0"><h1 class="sw-hero-title">Swarnil design system</h1><p class="sw-hero-line">Black, white and grey. The reader's own typeface.</p><dl class="sw-stats sw-stats-ruled"><div class="sw-stat"><dt class="sw-stat-label">Greys</dt><dd class="sw-stat-num">7</dd></div><div class="sw-stat"><dt class="sw-stat-label">Tokens in all</dt><dd class="sw-stat-num">96</dd></div><div class="sw-stat"><dt class="sw-stat-label">Font files</dt><dd class="sw-stat-num">0</dd></div></dl></header><p class="sw-small"><b>With a few numbers.</b> A row of <a href="/components/stat/">stats</a> directly in the hero sits under the words, across the full width. Only true numbers</p></div>
<div><header class="sw-hero sw-hero-lg" style="padding-block:0"><h1 class="sw-hero-title">Videos, tools and writing.</h1><p class="sw-hero-line">Made by one person, with a camera and a keyboard.</p><p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#top">Latest video</a><a class="sw-btn" href="#top">Start here</a></p></header><p class="sw-small"><b>sw-hero-lg.</b> The title one size up, at the display size. For the first page of a site only</p></div>
:::

`sw-hero-split` puts a picture next to the words from a wide window up, and under them on a narrow one. The picture is sixteen by nine with the large corner. Put the words in `sw-hero-text` so they stay together.

::: page "split hero" 520
<header class="sw-wrap sw-hero sw-hero-split">
<div class="sw-hero-text">
<nav class="sw-crumbs" aria-label="Where you are"><ol><li><a href="#">{{icon home 14}}Home</a></li><li><a href="#">Travel</a></li><li><span aria-current="page">A week by the canal</span></li></ol></nav>
<h1 class="sw-hero-title">A week by the canal</h1>
<p class="sw-hero-line">Seven days in one small town, on foot, with one bag.</p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#">{{icon play}}Watch the video</a></p>
</div>
<div class="sw-hero-pic"><img src="/assets/photos/canal-town.jpg" alt="A canal between old houses" width="1600" height="1067"></div>
</header>
:::

The picture can be a short, silent video that loops, with a still as its poster. It never plays sound by itself, and it stops for a reader who has asked for less motion.

## On a page

Under the bar, and straight into what the reader came for.

::: example flush column
{{bar Writing}}
<main class="sw-wrap" style="padding-block:var(--sw-space-6) var(--sw-space-7)">
<header class="sw-hero" style="padding-top:0">{{crumbs Home / Writing}}<h1 class="sw-hero-title">Writing</h1><p class="sw-hero-line">Posts, answers and letters, newest first.</p></header>
<ul class="sw-rows">
<li><a class="sw-row" href="#top"><span class="sw-row-text"><b class="sw-row-name">A flat in two weeks</b><span class="sw-row-line">Eleven viewings and one question asked at every one of them.</span></span><span class="sw-row-end">12 Nov</span></a></li>
<li><a class="sw-row" href="#top"><span class="sw-row-text"><b class="sw-row-name">The first month, in receipts</b><span class="sw-row-line">What a new flat cost before the first rent was due.</span></span><span class="sw-row-end">3 Nov</span></a></li>
</ul>
</main>
:::

## Words

- The title is the page's name, the same words as in the bar, the breadcrumb and the browser's tab.
- The line says what the page is, or why to read it. It does not repeat the title.
- No greeting. "Welcome" is not a title.

## Accessibility

- One `<h1>` to a page, and it is here.
- The hero is a `<header>` inside `<main>`, so the skip link lands on it.
- A picture beside the words has `alt` text when it shows something, and `alt=""` when it only sets a mood.

## Related

[Breadcrumbs](/components/crumbs/), [Byline](/components/byline/), [Section head](/components/head/), [Stat](/components/stat/), [Page shapes](/patterns/page-shapes/).
