---
title: Adverts
summary: Where an advert may sit and where it may not. It is always labelled, its place is held before it loads, and it is never inside a sentence.
order: 150
icon: megaphone
---

An advert is somebody else's message on your page. The system gives it a place and a label and nothing more: the [advert](/components/advert/) part is a slot that says "Advert" above it and holds its size. It loads nothing by itself.

Three rules cover every case.

1. **It is labelled.** The word "Advert" is above every slot, in plain small print, always.
2. **Its place is held.** The slot is the size of what will arrive before anything arrives, so the page never jumps.
3. **It sits between things, never inside one.** Between two sections, between two rows, beside the text. Never inside a paragraph, a sentence, a form or a picture.

## The whole page

One post with all three places an advert is allowed on it: between two sections of the text, in the sidebar, and at the foot before the footer.

::: page "a post with adverts" 1180
<a class="sw-skip" href="#main">Skip to the page</a>
<header class="sw-bar"><div class="sw-wrap sw-bar-in"><a class="sw-mark" href="#" aria-label="swarnil, first page"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></a><nav class="sw-nav" aria-label="Main"><a href="#">{{icon play 16}}Videos</a><a href="#" aria-current="true">{{icon pen 16}}Writing</a><a href="#">{{icon cap 16}}Courses</a><a href="#">{{icon box 16}}Projects</a></nav><div class="sw-bar-end"><details class="sw-menu sw-menu-end sw-bar-menu" data-sw-menu><summary class="sw-bar-btn" aria-label="Menu">{{icon menu}}</summary><div class="sw-menu-panel"><a href="#">{{icon play}}Videos</a><a href="#" aria-current="true">{{icon pen}}Writing</a><a href="#">{{icon cap}}Courses</a><a href="#">{{icon box}}Projects</a></div></details></div></div></header>
<main id="main" class="sw-stack sw-stack-8 sw-section">
<div class="sw-split">
<article class="sw-stack sw-stack-4">
<nav class="sw-crumbs" aria-label="Where you are"><ol><li><a href="#">{{icon home 14}}Home</a></li><li><a href="#">Writing</a></li><li><span aria-current="page">What the first winter cost</span></li></ol></nav>
<h1 class="sw-h1">What the first winter cost</h1>
<p class="sw-lead">Heating, a coat, and the three things nobody mentioned.</p>
<div class="sw-prose">
<p>The flat was chosen in June, with the windows open. Nobody asks about the heating in June. By November the question had answered itself.</p>
<h2 id="the-heating">The heating</h2>
<p>One radiator in each room and a boiler older than the lease. The first bill was a surprise and the second was a plan: one warm room, doors shut, and a timer.</p>
</div>
<aside class="sw-ad sw-ad-article" aria-label="Advert"><span class="sw-ad-says">Advert</span><div class="sw-ad-slot"><span>In the text</span><small>As wide as the text</small></div></aside>
<div class="sw-prose">
<h2 id="the-coat">The coat</h2>
<p>Bought late, in the week everybody else bought theirs. It was the single largest thing the winter cost and the only one still in use in April.</p>
<h2 id="the-three">The three things</h2>
<p>Thick curtains, a draught strip for the front door, and a second duvet. Together they cost less than a week of the first bill.</p>
</div>
</article>
<aside class="sw-rail sw-rail-stick" aria-label="Beside the post">
<nav class="sw-toc" aria-label="On this page"><p class="sw-toc-title">On this page</p><ol><li><a href="#the-heating" aria-current="true">The heating</a></li><li><a href="#the-coat">The coat</a></li><li><a href="#the-three">The three things</a></li></ol></nav>
<aside class="sw-ad sw-ad-rectangle" aria-label="Advert"><span class="sw-ad-says">Advert</span><div class="sw-ad-slot"><span>Rectangle</span><small>300 by 250</small></div></aside>
</aside>
</div>
<div class="sw-wrap"><aside class="sw-ad sw-ad-leaderboard" aria-label="Advert"><span class="sw-ad-says">Advert</span><div class="sw-ad-slot"><span>Leaderboard</span><small>728 by 90</small></div></aside></div>
</main>
<footer class="sw-foot"><div class="sw-wrap"><div class="sw-foot-end"><span class="sw-mark sw-mark-sm"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span><span class="sw-cluster sw-cluster-4"><a href="#">Privacy</a><a href="#">Terms</a></span></div></div></footer>
:::

## Where one may sit

| Place | Size | Rule |
| --- | --- | --- |
| Between two sections of a long text | In the text: as wide as the text | After a section ends and before the next heading. At least three paragraphs from the top, and never two in a row. |
| In the sidebar | Rectangle, 300 by 250 | One. It may stay in view with the contents, or scroll away with the rest. |
| In a list, as one of the rows | In the list | A row among rows, with the same line above it as its neighbours. No more than one to every six rows. |
| At the foot, after the content and before the footer | Leaderboard, 728 by 90 | Centred in the page's width. On a phone the same slot is the 320 by 100 banner. |
| Under a video and above what to watch next | Leaderboard | Between the two, never over the player. |

::: example column
<ul class="sw-rows ds-fit-md">
<li><a class="sw-row" href="#where-one-may-sit"><span class="sw-tile">{{icon pen}}</span><span><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">Eleven viewings and one question.</span></span><span class="sw-row-end">3 Nov</span></a></li>
<li><aside class="sw-ad sw-ad-feed" aria-label="Advert"><span class="sw-ad-says">Advert</span><div class="sw-ad-slot"><span>In the list</span></div></aside></li>
<li><a class="sw-row" href="#where-one-may-sit"><span class="sw-tile">{{icon pen}}</span><span><span class="sw-row-name">What the first winter cost</span><span class="sw-row-line">Heating, a coat, and three small things.</span></span><span class="sw-row-end">28 Oct</span></a></li>
</ul>
:::

## Where one may not

- **Above the title.** The first thing on a page is what the page is.
- **Inside a paragraph, or between a heading and its first paragraph.** An advert never interrupts a sentence or a thought.
- **Over a picture or a video**, or laid on anything.
- **In the bar or the footer.**
- **Fixed to the edge of the window**, following the reader down the page.
- **On a [letter](/patterns/letter/), a lesson, a [resume](/patterns/resume/), a [sign in](/patterns/forms/), an account page or any form.** Those pages have one job and it is not this.
- **Dressed as content.** A slot never borrows the look of a row, a card or a post. The label stays even when the advert is for something of your own.

::: do
<aside class="sw-ad sw-ad-mobile" aria-label="Advert"><span class="sw-ad-says">Advert</span><div class="sw-ad-slot"><span>Banner</span><small>320 by 100</small></div></aside>
---
The word above it, a slot the right size on the soft ground, standing between two things.
:::
::: dont
<p class="ds-wrong-line">The first bill was a surprise <span class="ds-wrong-ad">Sponsored: warm socks</span> and the second was a plan.</p>
---
An advert in the middle of a sentence, with no label a reader would recognise, in a space that was not there before it loaded.
:::

## The place is held

A slot knows its size from its class, so it takes that room the moment the page is drawn. When the advert arrives nothing below it moves, and if nothing arrives the slot stays a quiet block of the soft ground.

| Class | Size | Where |
| --- | --- | --- |
| `sw-ad-leaderboard` | 728 by 90, and 320 by 100 on a phone | The foot of a page, under a video |
| `sw-ad-rectangle` | 300 by 250 | A sidebar |
| `sw-ad-halfpage` | 300 by 600 | A sidebar beside a very long text |
| `sw-ad-skyscraper` | 160 by 600 | A narrow left-hand column |
| `sw-ad-mobile` | 320 by 100 | A phone |
| `sw-ad-article` | As wide as the text | Between two sections |
| `sw-ad-feed` | As wide as the list | A row in a list |

## How many

A page is for its reader first. On a post: one in the text for every six or so sections, one in the sidebar, one at the foot. On a list: one to every six rows. If a page would need more than three to be worth it, the page is too thin, not the adverts too few.

## Nothing loads until you say so

The slot is HTML and CSS. No script from an advertising network is on the page until the site's owner has an account with one and puts its code in the slot. Until then the slot shows its name and its size, which is also what it shows in a design.

## On a phone

A leaderboard does not fit, so the same slot becomes the 320 by 100 banner by itself. The sidebar's rectangle follows the text with the rest of the sidebar. An advert in the text or in a list is already as wide as what it sits in. Nothing is ever fixed to the bottom of the screen. Press **Phone** on the frame above.

## Related

- [Advert](/components/advert/): the slot itself, and every size.
- [Sidebars](/patterns/sidebars/): what else sits beside the text.
- [A post](/patterns/post/) and [A list](/patterns/list/): the pages an advert appears on.
- [A letter](/patterns/letter/): one of the pages it never does.
