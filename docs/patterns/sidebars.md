---
title: Sidebars
summary: What goes beside the text on each kind of page, which group stays in view, and the rule that nothing empty sits between the two.
group: The site
order: 13
icon: rail
---

::: page "beside a post" 980
{{skip}}
{{bar Writing}}
<main id="main" class="sw-split sw-section">
<article class="sw-stack sw-stack-4">
{{crumbs Home / Writing / A desk that fits in a bag}}
<h1 class="sw-h1">A desk that fits in a bag</h1>
<p class="sw-byline"><a href="#main"><span class="sw-face sw-face-sm"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><b>Swarnil</b></a><time datetime="2026-11-10">10 Nov 2026</time><span>{{icon clock 14}}6 min</span></p>
<figure class="sw-figure"><img src="/assets/photos/desk-cafe.jpg" alt="A laptop on a table in a cafe" width="1600" height="1067"></figure>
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
{{share}}
</article>
<aside class="sw-rail" aria-label="Beside the post">
<div class="sw-rail">
<section class="sw-widget"><h2 class="sw-widget-title">Written by</h2><a class="sw-widget-who" href="#main"><span class="sw-face"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><b>Swarnil</b><small>Makes videos, writes, builds tools</small></a><p>Writes down how things went, with the numbers left in.</p></section>
<section class="sw-widget sw-widget-soft"><h2 class="sw-widget-title">{{icon mail}}By post</h2><p>One letter a month, when there is something worth sending.</p><form class="sw-ask" method="dialog"><label class="sw-sr" for="sb-mail">Your email address</label><input class="sw-input" id="sb-mail" type="email" placeholder="you@example.com" autocomplete="email"><button class="sw-btn sw-btn-ink sw-btn-full" type="submit">Get the letter</button></form></section>
{{ad rectangle}}
</div>
<div class="sw-rail sw-rail-stick">
<nav class="sw-toc" aria-label="On this page"><p class="sw-toc-title">On this page</p><ol><li><a href="#the-rule" aria-current="true">The rule</a></li><li><a href="#the-six">The six things</a></li><li><a href="#what-went">What went</a></li><li><a href="#what-it-changed">What it changed</a></li></ol></nav>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon series}}Small tools<small>Part 2 of 4</small></h2><ol class="sw-widget-links"><li><a href="#main">One pen<small>4 min</small></a></li><li><a href="#main" aria-current="true">A desk that fits in a bag<small>6 min</small></a></li><li><a href="#main">The stand, in card<small>3 min</small></a></li><li><a href="#main">What a year changed<small>5 min</small></a></li></ol></section>
</div>
</aside>
</main>
{{foot short}}
:::

Scroll inside the frame. The author, the letter and the advert go away with the page. The contents and the series stay under the bar.

## What goes beside which page

| The page | Goes away with the page | Stays in view |
| --- | --- | --- |
| [A post](/patterns/post/) | Who wrote it, the letter, one advert | The contents, its place in a series |
| [A video](/patterns/video/) | What to watch next | The chapters |
| [A project](/patterns/project/) | Nothing | The facts, then the ways to it |
| [A lesson](/patterns/course/) | Nothing | The lessons, down the left |
| A [letter](/patterns/letter/), a short, a sign in | No sidebar at all | |

Every block is a [widget](/components/widget/): a small title and one thing under it. Three to five make a sidebar. Eight is a second page down the side of the first.

## Two groups

A rail can be two groups. What may scroll away goes first, the group that stays goes last, and it has to be shorter than the window or its end can never be reached.

```html
<main class="sw-split">
	<article>…</article>
	<aside class="sw-rail">
		<div class="sw-rail">… goes away with the page …</div>
		<div class="sw-rail sw-rail-stick">… stays under the bar …</div>
	</aside>
</main>
```

The rail starts level with the first line of the page, the breadcrumbs. The group that stays stops under the bar with the same air above it that the text had when the page opened, so the sidebar seems not to move.

## No dead space

A page with a sidebar is exactly three things: the text on its measure, one gap, and the sidebar. [`sw-split`](/foundations/layout/) does the sum and centres the whole.

::: do
<div class="ds-cut"><span>Text</span><span>Rail</span></div>
---
The text, one gap and the rail, cut to their own width and centred together.
:::
::: dont
<div class="ds-cut ds-cut-apart"><span>Text</span><span>Rail</span></div>
---
The text at the left of a wide page and the rail against the far edge, with a band of nothing between them.
:::

A page with no sidebar is centred on its measure. It does not keep the gap where a sidebar would have been.

## Beside a video

The side of [a video](/patterns/video/) starts level with the player. The chapters stay; what to watch next scrolls.

::: page "beside a video" 900
{{skip}}
{{bar Videos}}
<main id="main" class="sw-section">
<div class="sw-watch">
{{crumbs Home / Videos / What the move cost}}
<div class="sw-player"><img src="/assets/photos/canal-town.jpg" alt="Houses along a canal" width="1600" height="1067"><button type="button" class="sw-player-play" aria-label="Play: What the move cost">{{icon start}}</button><span class="sw-player-length">12:40</span></div>
<header class="sw-watch-head">
<h1 class="sw-h1">What the move cost</h1>
<p class="sw-byline"><a href="#main"><span class="sw-face sw-face-sm"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><b>Swarnil</b></a><time datetime="2026-11-03">3 Nov 2026</time><span>{{icon clock 14}}12 min</span></p>
</header>
<aside class="sw-watch-side" aria-label="Beside the video">
<section class="sw-widget sw-rail-stick"><h2 class="sw-widget-title">{{icon list}}Chapters</h2>
<ol class="sw-chapters" aria-label="Chapters"><li><a href="#main" aria-current="true"><time>0:00</time>Why add it up at all</a></li><li><a href="#main"><time>1:10</time>The deposit and the agent</a></li><li><a href="#main"><time>3:45</time>The first shop for the kitchen</a></li><li><a href="#main"><time>6:20</time>Things nobody lists</a></li><li><a href="#main"><time>11:30</time>The total</a></li></ol>
</section>
</aside>
<div class="sw-watch-about">
<div class="sw-prose"><p>Flights, the deposit, the agent, and the first month of buying things a flat does not come with. Added up in one spreadsheet, with nothing rounded.</p><p>The total is at the end. The part worth watching is the middle, where the things nobody lists turn out to be a third of it.</p></div>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon play}}Watch next<a href="#main">All videos</a></h2><ul class="sw-rows sw-rows-tight"><li><a class="sw-row" href="#main"><span class="sw-row-pic"><img src="/assets/photos/street-laundry.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-row-text"><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">14 min</span></span></a></li><li><a class="sw-row" href="#main"><span class="sw-row-pic"><img src="/assets/photos/coffee-brew.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-row-text"><span class="sw-row-name">The first month, in receipts</span><span class="sw-row-line">15 min</span></span></a></li></ul></section>
{{share}}
</div>
</div>
</main>
{{foot short}}
:::

## Beside a project

The rail of [a project](/patterns/project/) is one group and all of it stays: the facts, ending in where it is hosted, then the ways to it. Working together is a row after the story, never a box at the foot of the rail.

::: page "beside a project" 900
{{skip}}
{{bar Projects}}
<main id="main" class="sw-split sw-section">
<article class="sw-stack sw-stack-6">
<header class="sw-stack sw-stack-3">
{{crumbs Home / Projects / Receipts}}
<h1 class="sw-h1">Receipts</h1>
<p class="sw-lead">A small tool that adds up a folder of receipts and says where the month went.</p>
<p class="sw-tags"><span class="sw-tag">{{brand node 14}}Node</span><span class="sw-tag">{{brand sqlite 14}}SQLite</span><span class="sw-tag">{{brand markdown 14}}Markdown</span></p>
</header>
<figure class="sw-figure"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook open on a desk beside a laptop" width="1600" height="1067"></figure>
<div class="sw-prose">
<h2>Why it exists</h2>
<p>The first month in a new flat produced a shoebox of paper and no idea what any of it added up to. A spreadsheet would have done. Typing the numbers in would not have happened.</p>
<p>So the tool reads the folder the phone already saves its scans to, and writes one page: what was spent, on what, and which week it went.</p>
<h2>What it does</h2>
<ul><li>Reads every scan in a folder and finds the total on each.</li><li>Sorts them into six kinds, and asks only when it cannot tell.</li><li>Writes the month as one page of plain text.</li></ul>
</div>
<ul class="sw-rows"><li><a class="sw-row" href="#main"><span class="sw-tile">{{icon work}}</span><span class="sw-row-text"><span class="sw-row-name">Work with me</span><span class="sw-row-line">Want something like this built, or a hand with what you already have?</span></span><span class="sw-row-end">Hire me{{icon right 16}}</span></a></li></ul>
{{share}}
</article>
<aside class="sw-rail sw-rail-stick" aria-label="About the project">
<section class="sw-widget"><h2 class="sw-widget-title">{{icon info}}The facts</h2><dl class="sw-facts"><div><dt>{{icon shapes 16}}Kind</dt><dd>Command-line tool</dd></div><div><dt>{{icon date 16}}Started</dt><dd>November 2026</dd></div><div><dt>{{icon gauge 16}}State</dt><dd>In use</dd></div><div><dt>{{icon scale 16}}Licence</dt><dd>MIT</dd></div><div><dt>{{icon cloud 16}}Hosting</dt><dd>Your own machine</dd></div></dl></section>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon go}}Go to it</h2><div class="sw-btns"><a class="sw-btn sw-btn-ink sw-btn-full" href="#main">{{icon external}}Live demo</a><a class="sw-btn sw-btn-full" href="#main">{{brand github}}Repository</a></div></section>
</aside>
</main>
{{foot short}}
:::

## Beside a lesson, on the left

When the narrow column is how you move, not what you look up, it goes first: the lessons of [a course](/patterns/course/). It is one window tall, stays where it is, and scrolls by itself. The lesson has nothing on its right. For a plain page that wants its rail on the left, `sw-split-left` does the same.

::: page "beside a lesson" 860
{{skip}}
{{bar Courses}}
<div class="sw-lesson">
<main id="main" class="sw-lesson-main">
<div class="sw-topline">{{crumbs Home / Courses / A website from an empty folder / Lesson 3}}<p class="sw-lesson-jump"><a class="sw-link-more" href="#lessons">{{icon list 14}}All lessons</a></p></div>
<div class="sw-stack sw-stack-2"><h1 class="sw-h1">One stylesheet, twenty lines</h1><p class="sw-lead">The page works. Now it should be pleasant to read, and twenty lines are enough.</p></div>
<div class="sw-player"><img src="/assets/photos/desk-minimal.jpg" alt="A closed laptop on a wooden desk" width="1600" height="1067"><button type="button" class="sw-player-play" aria-label="Play the lesson">{{icon start}}</button><span class="sw-player-length">11:04</span></div>
<div class="sw-prose"><h2>What to do</h2><p>Make a second file beside the first and call it <code>site.css</code>. Tell the page about it with one line in its head. Then write the rules in the video, one at a time, and look at the page after each.</p></div>
<nav class="sw-pager" aria-label="Lessons before and after"><a href="#main" rel="prev"><small>Lesson 2</small><b>What a tag is for</b></a><a href="#main" rel="next"><small>Lesson 4</small><b>The words: a page somebody can read</b></a></nav>
</main>
<nav class="sw-lesson-list" id="lessons" aria-label="Lessons in this course">
<div class="sw-lesson-of"><small>Course</small><b>A website from an empty folder</b>
<div class="sw-meter"><div class="sw-meter-top"><label class="sw-meter-name sw-sr" for="sb-done">Lessons done</label><span class="sw-meter-says">2 of 6 done</span></div><progress id="sb-done" value="2" max="6">2 of 6</progress></div>
</div>
<ol class="sw-lessons">
<li><a class="sw-tip" data-sw-tip="An empty folder and one file" href="#main" data-done><span><b>An empty folder and one file</b><small><span class="sw-tip" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 14}}</span>6 min</small></span><span class="sw-tip" role="img" aria-label="Done" data-sw-tip="Done">{{icon check 16}}</span></a></li>
<li><a class="sw-tip" data-sw-tip="What a tag is for" href="#main" data-done><span><b>What a tag is for</b><small><span class="sw-tip" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 14}}</span>9 min</small></span><span class="sw-tip" role="img" aria-label="Done" data-sw-tip="Done">{{icon check 16}}</span></a></li>
<li><a class="sw-tip" data-sw-tip="One stylesheet, twenty lines" href="#main" aria-current="page"><span><b>One stylesheet, twenty lines</b><small><span class="sw-tip" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 14}}</span>11 min</small></span></a></li>
<li><a class="sw-tip" data-sw-tip="The words: a page somebody can read" href="#main"><span><b>The words: a page somebody can read</b><small><span class="sw-tip" role="img" aria-label="Article" data-sw-tip="Article">{{icon page 14}}</span>7 min</small></span></a></li>
<li><span class="sw-tip" data-sw-tip="A second page, and a way between them" data-locked><span><b>A second page, and a way between them</b><small><span class="sw-tip" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 14}}</span>10 min</small></span><span class="sw-tip" role="img" aria-label="Needs an account" data-sw-tip="Needs an account">{{icon lock 16}}</span></span></li>
<li><span class="sw-tip" data-sw-tip="Putting it on the web" data-locked><span><b>Putting it on the web</b><small><span class="sw-tip" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 14}}</span>12 min</small></span><span class="sw-tip" role="img" aria-label="Needs an account" data-sw-tip="Needs an account">{{icon lock 16}}</span></span></li>
</ol>
</nav>
</div>
{{foot short}}
:::

## Rules

::: do
{{art rail-plain}}
---
Small titles and what is under them, a clear distance apart, all on the page's own colour, with one soft widget for the thing the page asks.
:::
::: dont
{{art rail-boxes}}
---
A stack of bordered boxes, each with a heading bar, and a boxed call to action at the foot that repeats the buttons already on the page.
:::

- The page's main action is at the top with the title, never in the sidebar alone.
- Nothing the text cannot be understood without goes in the sidebar.
- An advert, the author and the letter do not follow a reader down the page.

## On a phone

There is no sidebar. Its blocks follow the text in the same order, each the full width, and nothing sticks. So order them to make sense read last: what to read next before the advert, the letter after both. Press **Phone** on any frame above.

## Related

- [Widget](/components/widget/): every kind of block, shown in a rail.
- [Layout](/foundations/layout/): `sw-split`, `sw-rail` and `sw-rail-stick`.
- [Contents](/components/contents/) and [Adverts](/patterns/adverts/): two things a rail holds that are not widgets.
- [Page shapes](/patterns/page-shapes/): which kinds of page have a sidebar at all.
