---
title: Navigation
summary: How a reader knows where they are and gets somewhere else. The bar, the menu on a phone, breadcrumbs, contents, the page before and after, the footer and search.
order: 12
icon: compass
group: The site
---

::: page "a page in a section" 980
<a class="sw-skip" href="#main">Skip to the page</a>
<header class="sw-bar"><div class="sw-wrap sw-bar-in"><a class="sw-mark" href="#" aria-label="swarnil, first page"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></a><nav class="sw-nav" aria-label="Main"><a href="#">{{icon play 16}}Videos</a><a href="#" aria-current="true">{{icon pen 16}}Writing</a><a href="#">{{icon cap 16}}Courses</a><a href="#">{{icon box 16}}Projects</a><a href="#">{{icon person 16}}About</a></nav><div class="sw-bar-end"><button type="button" class="sw-bar-btn" aria-label="Search" data-sw-open="#nav-search">{{icon search}}</button><button type="button" class="sw-bar-btn" aria-label="Light or dark" data-sw-theme-toggle>{{icon contrast}}</button>{{menu Writing}}</div></div></header>
<main id="main" class="sw-split sw-section">
<article class="sw-stack sw-stack-4">
<div class="sw-topline"><nav class="sw-crumbs" aria-label="Where you are"><ol><li><a href="#">{{icon home 14}}Home</a></li><li><a href="#">Writing</a></li><li><a href="#">A year without a car</a></li><li><span aria-current="page">Part 2</span></li></ol></nav><nav class="sw-tabs" aria-label="Ways to take this in"><a href="#" aria-current="page">{{icon text 16}}Read</a><a href="#">{{icon audio 16}}Listen</a></nav></div>
<h1 class="sw-h1">The second month: buses</h1>
<p class="sw-lead">Part two of a year without a car. The timetable is a suggestion and the stop is a meeting place.</p>
<div class="sw-prose">
<h2 id="the-timetable">The timetable</h2>
<p>There is one, and it is printed on the pole. Nobody at the stop is looking at it. They are looking down the road, which is the real timetable.</p>
<h2 id="the-stop">The stop</h2>
<p>By the third week the same six people were there each morning. One of them knows when the driver changes and what that does to the time.</p>
<h2 id="the-sum">The sum</h2>
<p>A month of buses came to less than a week of the car's insurance. The time came to more, and most of that time was reading.</p>
</div>
<nav class="sw-pager" aria-label="Parts before and after"><a href="#" rel="prev"><small>Part 1</small><b>The first month: walking</b></a><a href="#" rel="next"><small>Part 3</small><b>The third month: a bicycle</b></a></nav>
</article>
<aside class="sw-rail sw-rail-stick" aria-label="Beside the post">
<nav class="sw-toc" aria-label="On this page"><p class="sw-toc-title">On this page</p><ol><li><a href="#the-timetable" aria-current="true">The timetable</a></li><li><a href="#the-stop">The stop</a></li><li><a href="#the-sum">The sum</a></li></ol></nav>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon list}}In this series</h2><ul class="sw-widget-links"><li><a href="#">The first month: walking<small>1</small></a></li><li><a href="#" aria-current="page">The second month: buses<small>2</small></a></li><li><a href="#">The third month: a bicycle<small>3</small></a></li></ul></section>
</aside>
</main>
<footer class="sw-foot"><div class="sw-wrap">
<div class="sw-foot-grid">
<div><p class="sw-foot-title">Watch</p><ul><li><a href="#">Videos</a></li><li><a href="#">Shorts</a></li><li><a href="#">Series</a></li></ul></div>
<div><p class="sw-foot-title">Read</p><ul><li><a href="#">Writing</a></li><li><a href="#">Answers</a></li><li><a href="#">Letters</a></li></ul></div>
<div><p class="sw-foot-title">Learn</p><ul><li><a href="#">Courses</a></li><li><a href="#">Prompts</a></li><li><a href="#">Snippets</a></li></ul></div>
<div><p class="sw-foot-title">Here</p><ul><li><a href="#">About</a></li><li><a href="#">Resume</a></li><li><a href="#">Sitemap</a></li></ul></div>
</div>
<div class="sw-foot-end"><span class="sw-mark sw-mark-sm"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span><span class="sw-cluster sw-cluster-4"><a href="#">Privacy</a><a href="#">Terms</a></span></div>
</div></footer>
<dialog class="sw-dialog sw-dialog-wide sw-dialog-sheet" id="nav-search" data-sw-dialog aria-labelledby="nav-search-title">
<div class="sw-dialog-head"><h2 class="sw-dialog-title" id="nav-search-title">Search</h2><button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon" type="button" data-sw-close aria-label="Close">{{icon close 16}}</button></div>
<div class="sw-dialog-body">
<form method="dialog" role="search"><label class="sw-input-with">{{icon search}}<input class="sw-input" type="search" placeholder="A word or two" aria-label="Search the site" value="bus"></label></form>
<ul class="sw-rows sw-rows-tight">
<li><a class="sw-row" href="#"><span class="sw-tip sw-tip-start" data-sw-tip="Writing"><span class="sw-tile sw-tile-sm">{{icon pen 16}}</span><span class="sw-sr">Writing</span></span><span class="sw-row-text"><span class="sw-row-name">The second month: buses</span><span class="sw-row-line">A year without a car</span></span></a></li>
<li><a class="sw-row" href="#"><span class="sw-tip sw-tip-start" data-sw-tip="Video"><span class="sw-tile sw-tile-sm">{{icon play 16}}</span><span class="sw-sr">Video</span></span><span class="sw-row-text"><span class="sw-row-name">The last bus down the hill</span><span class="sw-row-line">6 min</span></span></a></li>
<li><a class="sw-row" href="#"><span class="sw-tip sw-tip-start" data-sw-tip="Answer"><span class="sw-tile sw-tile-sm">{{icon ask 16}}</span><span class="sw-sr">Answer</span></span><span class="sw-row-text"><span class="sw-row-name">Is a bus pass worth it for two days a week?</span></span></a></li>
</ul>
</div>
</dialog>
:::

Seven small parts, each with one job, each in the same place on every page. Press **Phone** to see the bar give its words to the menu, and the search button to see search.

::: example nocode
<div style="width:min(100%,34rem)">{{art nav-seven}}</div>
:::

| | Part | Answers | Where it is |
| --- | --- | --- | --- |
| 1 | [Bar](/components/bar/) | Where can I go from anywhere? | Across the top of every page |
| 2 | [The menu](/components/menu/) | The same, on a phone | At the end of the bar |
| 3 | [Breadcrumbs](/components/crumbs/) | Where am I, and what is this page inside? | Directly above the title, on its left edge |
| 4 | [Tabs](/components/tabs/) | Which view of this am I looking at? | On the breadcrumbs' line, at its end |
| 5 | [Contents](/components/contents/) | What is on this page, and where am I in it? | In the sidebar, in the group that stays |
| 6 | [Pager](/components/pager/) | What comes before and after this? | At the foot of the content |
| 7 | [Footer](/components/footer/) | Where is everything else? | At the foot of every page |

## The bar

::: example flush
<header class="sw-bar" style="width:100%"><div class="sw-bar-in" style="padding-inline:1.25rem">
<a class="sw-mark" href="#the-bar" aria-label="swarnil, first page"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></a>
<nav class="sw-nav" aria-label="Main"><a href="#the-bar">{{icon play 16}}Videos</a><a href="#the-bar" aria-current="true">{{icon pen 16}}Writing</a><a href="#the-bar">{{icon cap 16}}Courses</a><a href="#the-bar">{{icon box 16}}Projects</a><a href="#the-bar">{{icon person 16}}About</a></nav>
<div class="sw-bar-end"><button type="button" class="sw-bar-btn" aria-label="Search">{{icon search}}</button><button type="button" class="sw-bar-btn" aria-label="Light or dark">{{icon contrast}}</button><details class="sw-menu sw-menu-end sw-bar-menu" data-sw-menu><summary class="sw-bar-btn" aria-label="Menu">{{icon menu}}</summary><div class="sw-menu-panel"><a href="#the-bar">{{icon play}}Videos</a><a href="#the-bar" aria-current="true">{{icon pen}}Writing</a><a href="#the-bar">{{icon cap}}Courses</a><a href="#the-bar">{{icon box}}Projects</a><a href="#the-bar">{{icon person}}About</a></div></details></div>
</div></header>
:::

- **Five or six places.** The ones a reader goes to from anywhere. Everything else is in the footer.
- **Each place has the icon that says what kind of thing is there**: a play mark for videos, a pen for writing. That is how the bar is read at a glance.
- **Where you are has the soft ground and a heavier word.** Said with `aria-current`. Never a colour, an underline or a mark beside the word.
- **One page has no bar**: the [sign in](/patterns/forms/). It has the mark and a way back.

## On a phone: the menu

Under 60rem the words leave the bar and go behind one button at its end. Pressing it opens a whole section under the bar, as wide as the window and as tall as what it holds. The button becomes a cross, and what is left of the page is dimmed and stays where it was.

::: page "the menu, open" 780 phone
{{skip}}
{{bar Videos menu}}
<main id="main">
<div class="sw-wrap">
<header class="sw-hero">
<div class="sw-topline">{{crumbs Home / Videos}}<nav class="sw-tabs sw-tabs-run" aria-label="Kinds of video"><a href="#main" aria-current="page">{{icon play 16}}Videos</a><a href="#main">{{icon phone 16}}Shorts</a><a href="#main">{{icon series 16}}Series</a></nav></div>
<h1 class="sw-h1">Videos</h1>
<p class="sw-lead">Builds, roads and the honest version of the numbers.</p>
</header>
<ul class="sw-rows">
<li><a class="sw-row" href="#main"><span class="sw-tile">{{icon play}}</span><span class="sw-row-text"><span class="sw-row-name">Why I switched the camera back on</span><span class="sw-row-line">A year of screen recordings, and the afternoon that ended it.</span></span><span class="sw-row-end">12:04</span></a></li>
<li><a class="sw-row" href="#main"><span class="sw-tile">{{icon play}}</span><span class="sw-row-text"><span class="sw-row-name">What the move cost</span><span class="sw-row-line">Every receipt, added up.</span></span><span class="sw-row-end">12:40</span></a></li>
</ul>
</div>
</main>
{{foot}}
:::

Three things, in this order:

- **Search.** One field at the top, because on a phone the keyboard is the quickest way anywhere.
- **Every place.** A place with pages under it folds open, the way a [unit of a course](/patterns/course/#beside-a-lesson-the-units-fold) does, and the place you are in starts open. One level: never a fold inside a fold. A place with nothing under it is a plain line.
- **What the bar asks for.** The one button the bar has, at the foot where a thumb is, with signing in beside it.

::: do
{{art menu-sheet}}
---
A whole section under the bar. Everything the site has is one or two presses away, and what is left of the page is dimmed.
:::
::: dont
{{art menu-deep}}
---
A drawer from the side, with folds inside folds. A place is three presses down, and the page beside it still asks to be read.
:::

It is still a `<details>`, so it opens with no script. The panel is the section when it carries `sw-bar-sheet`; the parts are on the [bar](/components/bar/#on-a-phone-a-whole-section)'s page. Above 60rem none of it is drawn.

## Breadcrumbs sit with the content

::: example column
<div class="sw-stack sw-stack-3 ds-fit-md">
<div class="sw-topline"><nav class="sw-crumbs" aria-label="Where you are"><ol><li><a href="#breadcrumbs-sit-with-the-content">{{icon home 14}}Home</a></li><li><a href="#breadcrumbs-sit-with-the-content">Writing</a></li><li><span aria-current="page">The second month: buses</span></li></ol></nav><nav class="sw-tabs" aria-label="Ways to take this in"><a href="#breadcrumbs-sit-with-the-content" aria-current="page">{{icon text 16}}Read</a><a href="#breadcrumbs-sit-with-the-content">{{icon audio 16}}Listen</a></nav></div>
<h2 class="sw-h1">The second month: buses</h2>
</div>
:::

- Every page under the first page has a trail: home, the section, the page. The last entry is the page itself, in ink, and not a link.
- When a page has tabs, the trail and the tabs share one line: the trail at the start, the tabs at the end. That line is `sw-topline`.

::: do
{{art crumbs-with}}
---
Home, Writing and the page's name on one small line that starts exactly where the title starts.
:::
::: dont
{{art crumbs-far}}
---
The trail alone at the top left of the window, a wide gap, and the title centred a long way under it.
:::

## Contents

::: example left
<nav class="sw-toc" aria-label="On this page" style="width:13rem"><p class="sw-toc-title">On this page</p><ol><li><a href="#contents">The timetable</a></li><li><a href="#contents" aria-current="true">The stop</a></li><li><a href="#contents">The sum</a></li><li><a href="#contents">What I would do again</a></li></ol></nav>
:::

A page long enough to have four headings lists them in the sidebar, in the group that stays in view. The heading being read is in ink with a rule beside it. It is a way to jump and a way to see how long the page is, so a page with two headings does not need one.

## Before and after

::: example column
<nav class="sw-pager" aria-label="Parts before and after"><a href="#before-and-after" rel="prev"><small>Part 1</small><b>The first month: walking</b></a><a href="#before-and-after" rel="next"><small>Part 3</small><b>The third month: a bicycle</b></a></nav>
:::

A page that is one of a run ends in a [pager](/components/pager/): parts of a series, lessons of a [course](/patterns/course/), [letters](/patterns/letter/), the pages of this manual. It comes after the share row and it uses the real titles. "Next" by itself tells a reader nothing.

## The footer

::: example flush
<footer class="sw-foot" style="width:100%;margin-top:0;padding-inline:1.5rem">
<div class="sw-foot-grid">
<div><p class="sw-foot-title">Watch</p><ul><li><a href="#the-footer">Videos</a></li><li><a href="#the-footer">Shorts</a></li><li><a href="#the-footer">Series</a></li></ul></div>
<div><p class="sw-foot-title">Read</p><ul><li><a href="#the-footer">Writing</a></li><li><a href="#the-footer">Answers</a></li><li><a href="#the-footer">Letters</a></li></ul></div>
<div><p class="sw-foot-title">Learn</p><ul><li><a href="#the-footer">Courses</a></li><li><a href="#the-footer">Prompts</a></li><li><a href="#the-footer">Snippets</a></li></ul></div>
<div><p class="sw-foot-title">Here</p><ul><li><a href="#the-footer">About</a></li><li><a href="#the-footer">Resume</a></li><li><a href="#the-footer">Sitemap</a></li></ul></div>
</div>
<div class="sw-foot-end"><span class="sw-mark sw-mark-sm"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span><span class="sw-cluster sw-cluster-4"><a href="#the-footer">Privacy</a><a href="#the-footer">Terms</a></span></div>
</footer>
:::

Everything the bar left out, in a few short columns with a title each, then one line: the mark and the legal links. It is a map of the site, so it lists places, not slogans.

## Search

::: example column
<div class="sw-stack sw-stack-3 ds-fit-md">
<label class="sw-input-with">{{icon search}}<input class="sw-input" type="search" placeholder="A word or two" aria-label="Search the site" value="bus"></label>
<ul class="sw-rows sw-rows-tight">
<li><a class="sw-row" href="#search"><span class="sw-tip sw-tip-start" data-sw-tip="Writing"><span class="sw-tile sw-tile-sm">{{icon pen 16}}</span><span class="sw-sr">Writing</span></span><span class="sw-row-text"><span class="sw-row-name">The second month: buses</span><span class="sw-row-line">A year without a car</span></span></a></li>
<li><a class="sw-row" href="#search"><span class="sw-tip sw-tip-start" data-sw-tip="Video"><span class="sw-tile sw-tile-sm">{{icon play 16}}</span><span class="sw-sr">Video</span></span><span class="sw-row-text"><span class="sw-row-name">The last bus down the hill</span><span class="sw-row-line">6 min</span></span></a></li>
<li><a class="sw-row" href="#search"><span class="sw-tip sw-tip-start" data-sw-tip="Answer"><span class="sw-tile sw-tile-sm">{{icon ask 16}}</span><span class="sw-sr">Answer</span></span><span class="sw-row-text"><span class="sw-row-name">Is a bus pass worth it for two days a week?</span></span></a></li>
</ul>
</div>
:::

Search opens from its button in the bar as a [dialog](/components/dialog/): one field and, under it, results as tight [rows](/components/rows/).

- The field has the keyboard as soon as it opens.
- Each result has the icon of its kind and a line that says where it lives.
- Nothing found is an [empty state](/patterns/states/) that says what was searched for.
- On a phone the same dialog comes up from the foot of the window, where a thumb is.

## Skipping the bar

The first thing a keyboard reaches on any page is a link that jumps past the bar to the content. It is out of sight until it has the keyboard. Every whole page on this site starts with it.

```html
<a class="sw-skip" href="#main">Skip to the page</a>
<header class="sw-bar">…</header>
<main id="main">…</main>
```

## On a phone

The bar keeps the mark and three buttons, and its menu is a whole section. The trail wraps to a second line if it must, and the tabs under it become one strip as wide as the page. The sidebar's contents follow the text and stop being sticky. The pager's two links stay side by side and wrap their titles. The footer's columns go two to a line.

## Related

- [Bar](/components/bar/), [Menu](/components/menu/), [Breadcrumbs](/components/crumbs/), [Tabs](/components/tabs/), [Contents](/components/contents/), [Pager](/components/pager/) and [Footer](/components/footer/): the seven parts.
- [Sidebars](/patterns/sidebars/): where the contents live.
- [States](/patterns/states/): a page that is not there.
- [Accessibility](/foundations/accessibility/): the skip link and the keyboard.
