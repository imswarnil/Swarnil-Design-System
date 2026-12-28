---
title: Sidebars
summary: What goes beside the text, where it starts, what stays in view, and the rule that nothing empty sits between the two.
order: 130
icon: rail
---

::: shape post

A sidebar is the narrow column beside the text. It holds what a reader looks up while they read: the contents of the page, who wrote it, what to read next. It is never where the page's main thing lives, and a page does not need one.

## The whole page

Scroll inside the frame. The first group goes away with the page. The second stays under the bar.

::: page "a sidebar" 860
<a class="sw-skip" href="#main">Skip to the page</a>
<header class="sw-bar"><div class="sw-wrap sw-bar-in"><a class="sw-mark" href="#" aria-label="swarnil, first page"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></a><nav class="sw-nav" aria-label="Main"><a href="#">{{icon play 16}}Videos</a><a href="#" aria-current="true">{{icon pen 16}}Writing</a><a href="#">{{icon cap 16}}Courses</a><a href="#">{{icon box 16}}Projects</a></nav><div class="sw-bar-end"><details class="sw-menu sw-menu-end sw-bar-menu" data-sw-menu><summary class="sw-bar-btn" aria-label="Menu">{{icon menu}}</summary><div class="sw-menu-panel"><a href="#">{{icon play}}Videos</a><a href="#" aria-current="true">{{icon pen}}Writing</a><a href="#">{{icon cap}}Courses</a><a href="#">{{icon box}}Projects</a></div></details></div></div></header>
<main id="main" class="sw-split sw-section">
<article class="sw-stack sw-stack-4">
<nav class="sw-crumbs" aria-label="Where you are"><ol><li><a href="#">{{icon home 14}}Home</a></li><li><a href="#">Writing</a></li><li><span aria-current="page">A desk that fits in a bag</span></li></ol></nav>
<h1 class="sw-h1">A desk that fits in a bag</h1>
<p class="sw-lead">Six things, one of them a notebook, and what each replaced.</p>
<div class="sw-prose">
<p>For two years the desk was a room. Then it was a table in somebody else's flat, and then it was whatever the cafe had free. What follows is what survived all three.</p>
<h2 id="the-rule">The rule</h2>
<p>Everything has to earn its weight twice: once on the day it is used, and once on the day it is only carried. A second screen is wonderful on the first kind of day and a brick on the second.</p>
<p>So the list is short, and nothing on it does one job.</p>
<h2 id="the-six">The six things</h2>
<p>A laptop. A notebook with squared paper. One pen. A pair of headphones that fold flat. A stand that is also the notebook's cover. A cable that charges all of it.</p>
<p>The stand was the last to arrive and the first thing people ask about. It is two pieces of card and a strip of cloth.</p>
<h2 id="what-went">What went</h2>
<p>The second screen, the mouse, the big microphone, and a drawer of cables that each fitted one thing. None of them is missed on a train.</p>
<p>The microphone is missed in a quiet room. That is the trade, and for now it is the right one.</p>
<h2 id="what-it-changed">What it changed</h2>
<p>Less than expected. The work is the same work. What changed is how long it takes to start: the bag opens, and the desk is there.</p>
<p>A year in, the only thing added was a second pen.</p>
</div>
</article>
<aside class="sw-rail" aria-label="Beside the post">
<div class="sw-rail">
<section class="sw-widget"><div class="sw-author sw-author-stack"><span class="sw-face" aria-hidden="true">A</span><p class="sw-author-name"><a href="#">A. Reader</a></p><p class="sw-author-says">Writes about small tools and the places they get used.</p></div></section>
<section class="sw-widget sw-widget-soft"><h2 class="sw-widget-title">{{icon mail}}By post</h2><p>One letter a month, when there is something worth sending.</p><a class="sw-btn sw-btn-ink sw-btn-full" href="#">Get the letter</a></section>
</div>
<div class="sw-rail sw-rail-stick">
<nav class="sw-toc" aria-label="On this page"><p class="sw-toc-title">On this page</p><ol><li><a href="#the-rule" aria-current="true">The rule</a></li><li><a href="#the-six">The six things</a></li><li><a href="#what-went">What went</a></li><li><a href="#what-it-changed">What it changed</a></li></ol></nav>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon pen}}Read next</h2><ul class="sw-widget-links"><li><a href="#">A flat in two weeks<small>3 Nov</small></a></li><li><a href="#">What the first winter cost<small>28 Oct</small></a></li></ul></section>
</div>
</aside>
</main>
:::

A group can only stay in view inside a column as tall as the text beside it. Inside `sw-split` the rail is that column: it runs the height of the text, so a group marked `sw-rail-stick` has somewhere to stay. Put what may scroll away first and the group that stays last.

```html
<main class="sw-split">
	<article>…</article>
	<aside class="sw-rail">
		<div class="sw-rail">… goes away with the page …</div>
		<div class="sw-rail sw-rail-stick">… stays under the bar …</div>
	</aside>
</main>
```

A sidebar that is one group needs no wrapper: `<aside class="sw-rail sw-rail-stick">` stays by itself.

## No dead space

A page with a sidebar is exactly three things: the text on its measure, one gap, and the sidebar. That whole is centred in the window. Nothing empty is left between the text and the sidebar, and the sidebar does not hang at the far edge of a wide screen.

::: do
The text, a gap of `--sw-space-8`, and a sidebar of `--sw-rail`, cut to their own width and centred together.
:::
::: dont
The text on a narrow measure at the left of a wide page and the sidebar against the right edge, with a band of nothing between them.
:::

[`sw-split`](/foundations/layout/) does the sum for you. It reads the measure, the gap and the rail's width and sets its own width from them, so there is no number to get wrong.

A page with no sidebar is centred on its measure. It does not keep the gap where a sidebar would have been.

## Where it starts

The sidebar starts level with the first line of the page's content: the breadcrumbs, or the title when there are none. Not level with the bar, and not half way down beside the first paragraph.

The sticky group stops under the bar with the same air above it that the text had when the page opened. So when the page scrolls, the sidebar seems not to move at all.

## What goes in it

| Goes in a sidebar | Why |
| --- | --- |
| The [contents](/components/contents/) of the page | Looked up while reading. It belongs in the group that stays. |
| The author, said briefly | Looked at once. It can scroll away. |
| What to read or watch next | Three or four links, not a second list of everything. |
| A few [facts](/components/facts/) about the thing | A trip's days and cost, a project's licence and language. |
| One [widget](/components/widget/) that asks for something | A letter, an account. One to a sidebar, on the soft ground. |
| One [advert](/patterns/adverts/) | Labelled, in a slot that holds its size. |

| Stays out of it | Where it goes |
| --- | --- |
| The page's main action | At the top, with the title. |
| Anything the text cannot be understood without | In the text. |
| A second sidebar's worth of things | Under the text, as sections. |

Three to five blocks is a sidebar. Eight is a second page down the side of the first.

## Blocks are set apart by space

A [widget](/components/widget/) is a small title and one thing under it. Widgets are separated by the gap between them. No border round each, no shadow, no ground, except the single one that asks for something.

::: do
Small titles and what is under them, each a clear distance from the next, all on the page's own colour.
:::
::: dont
A stack of boxes with rounded borders, each with a heading bar, and a boxed call to action at the foot that repeats the buttons already at the top of the page.
:::

On a project's page that last one matters most. The ways in (the code, the live thing) are buttons at the top beside the title. The sidebar holds the facts and then those same ways in as plain links under them, not as a panel.

## What stays in view

Only what is about the page being read: its contents, its place in a series. The group has to be shorter than the window, or its end can never be reached.

An advert, an author card and a sign up do not need to follow a reader down the page. Let them scroll away.

## On the left

`sw-split-left` puts the narrow column first. Use it when the column is how you move, not what you look up: the lessons of a [course](/patterns/course/), the pages of a manual. A sidebar that is looked up goes on the right.

## Pages that have none

A [letter](/patterns/letter/), a lesson's right-hand side, a short, a sign in, and any post that reads better alone. Leaving the sidebar off is always allowed. The text is then centred on its measure and the page is simply narrower.

## On a phone

There is no sidebar. Its blocks follow the text in the same order, each the full width, and nothing sticks. So put them in the order that still makes sense when read after the text: what to read next before the advert, the sign up last. Press **Phone** on the frame above.

## Related

- [Layout](/foundations/layout/): `sw-split`, `sw-rail` and `sw-rail-stick`.
- [Widget](/components/widget/) and [Contents](/components/contents/): what a sidebar is made of.
- [Adverts](/patterns/adverts/): the one that may sit in it.
- [Page shapes](/patterns/page-shapes/): which kinds of page have a sidebar at all.
