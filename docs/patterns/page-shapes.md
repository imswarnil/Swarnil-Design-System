---
title: Page shapes
summary: Every kind of page has a shape of its own. Twelve of them, drawn small.
order: 10
icon: layout
group: The site
---

::: shapes

A post, a video, a short, a letter, a trip and a resume are different things, and a reader should know which one they are on from the shape alone. The system shares its greys, its type and its parts between pages. It never shares a layout. Each plan is a link to the page that builds it from real parts.

## What every shape keeps

Four things, so the site still feels like one place.

::: art keep-bar keep-crumbs keep-measure keep-share

## A page is its text, a gap and a sidebar

::: do
{{art split-whole}}
---
The page is as wide as its text, the gap and the sidebar together, and that whole is centred in the window.
:::
::: dont
{{art split-dead}}
---
The text on a narrow measure at the left of a wide page, the sidebar far away at the right, and nothing between them.
:::

A page with no sidebar is centred on its measure, with no gap kept where a sidebar would have been. `sw-split` does both: it reads `--sw-measure`, `--sw-rail` and the gap, and sets its own width. See [Layout](/foundations/layout/).

## Choosing a shape

| If the page is mostly | Its shape is | Because |
| --- | --- | --- |
| Words to read | [A post](/patterns/post/) | The measure matters more than anything else on the page. |
| Something to watch | [A video](/patterns/video/) | The player is the page. Everything else waits under it. |
| Something upright and short | [A short](/patterns/short/) | It is watched on a phone, so it is a phone's shape on any screen. |
| Many things of one kind | [A list](/patterns/list/) | Rows can be scanned. A grid of boxes cannot. |
| One thing with facts about it | [A project](/patterns/project/) or [a trip](/patterns/trip/) | The facts are looked up, so they sit still beside the story. |
| A person's working life | [A resume](/patterns/resume/) | It is read in a minute and then printed. |
| A message to one person | [A letter](/patterns/letter/) | It should look like it was written, not published. |
| One job to do | [Signing in](/patterns/forms/) | Nothing else on the page should compete with the field. |

## When a new kind of page comes along

1. **Do not start from the post.** Ask what the page is mostly made of, what a reader does first, and what they look up while they do it.
2. **The first thing goes large and first.** The thing looked up goes beside it and stays still. The rest goes underneath, in sections.
3. **Draw it as a plan** before any HTML, the way these are drawn. If the plan looks like one of the twelve, it probably is one.

## One of them, whole

The first shape, built from the system's parts and nothing else. Press **Phone** for the same page at a phone's width.

::: page "a post" 760
<a class="sw-skip" href="#main">Skip to the page</a>
<header class="sw-bar"><div class="sw-wrap sw-bar-in"><a class="sw-mark" href="#"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></a><nav class="sw-nav" aria-label="Main"><a href="#">Videos</a><a href="#" aria-current="true">Writing</a><a href="#">Projects</a><a href="#">About</a></nav></div></header>
<main id="main" class="sw-split sw-section">
<article class="sw-stack sw-stack-4">
<nav class="sw-crumbs" aria-label="Where you are"><ol><li><a href="#">Home</a></li><li><a href="#">Writing</a></li><li><span aria-current="page">A flat in two weeks</span></li></ol></nav>
<h1 class="sw-h1">A flat in two weeks</h1>
<p class="sw-lead">Eleven viewings, one question, and what the first month cost.</p>
<div class="sw-prose">
<p>The first viewing was on a Tuesday, in the rain, and it set the pattern for the other ten: a stairwell, a stranger with keys, and four minutes to decide whether a room could be lived in.</p>
<h2 id="the-question">The one question</h2>
<p>By the fourth flat there was only one question worth asking, and it was not about the rent. It was what the last person had complained about.</p>
<p>The answers were more honest than any listing. A boiler that took the morning. A neighbour who practised. A window that faced a wall.</p>
<h2 id="the-cost">What it cost</h2>
<p>The deposit was two months. The agent was one. The first shop for the kitchen was more than either of us guessed.</p>
</div>
</article>
<aside class="sw-rail"><div class="sw-rail-stick"><nav class="sw-toc" aria-label="On this page"><p class="sw-toc-title">On this page</p><ol><li><a href="#the-question" aria-current="true">The one question</a></li><li><a href="#the-cost">What it cost</a></li></ol></nav></div></aside>
</main>
:::
