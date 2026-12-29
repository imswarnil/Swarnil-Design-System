---
title: Page not found
summary: What a wrong address lands on. What happened in plain words, the address that was asked for, a search, the places most people wanted, the newest things, and a way to report a broken link.
group: The site
order: 16.5
icon: compass
css: lost
---

::: page "page not found" 1250
{{skip}}
{{bar}}
<main id="main" class="sw-wrap sw-section sw-stack sw-stack-8">
<div class="sw-lost">
<div class="sw-lost-says">
{{crumbs Home / Page not found}}
<h1 class="sw-h1">This page is not here</h1>
<p class="sw-lead">The address may be mistyped, or the page was moved or taken down. Nothing is broken on your side.</p>
<p class="sw-lost-asked"><span>You asked for</span><code>/writing/a-flat-in-two-weks</code><span>Error 404</span></p>
<form class="sw-lost-find" role="search" method="dialog"><label class="sw-input-with"><span class="sw-sr">Search the site</span>{{icon search}}<input class="sw-input" type="search" placeholder="A video, a post, a lesson"></label><button class="sw-btn sw-btn-ink" type="submit">Search</button></form>
</div>
<nav aria-labelledby="lost-places">
<div class="sw-head sw-head-sm"><h2 class="sw-head-title" id="lost-places">Most people wanted one of these</h2></div>
<ul class="sw-rows">
<li><a class="sw-row" href="#main"><span class="sw-tile">{{icon play}}</span><span class="sw-row-text"><span class="sw-row-name">Videos</span><span class="sw-row-line">Every video, the newest first.</span></span><span class="sw-row-end">{{icon right 16}}</span></a></li>
<li><a class="sw-row" href="#main"><span class="sw-tile">{{icon pen}}</span><span class="sw-row-text"><span class="sw-row-name">Writing</span><span class="sw-row-line">Posts, answers and letters.</span></span><span class="sw-row-end">{{icon right 16}}</span></a></li>
<li><a class="sw-row" href="#main"><span class="sw-tile">{{icon cap}}</span><span class="sw-row-text"><span class="sw-row-name">Courses</span><span class="sw-row-line">Lessons in order, each with its files.</span></span><span class="sw-row-end">{{icon right 16}}</span></a></li>
<li><a class="sw-row" href="#main"><span class="sw-tile">{{icon home}}</span><span class="sw-row-text"><span class="sw-row-name">The first page</span><span class="sw-row-line">Start again from the top.</span></span><span class="sw-row-end">{{icon right 16}}</span></a></li>
</ul>
</nav>
</div>
<section aria-labelledby="lost-new">
<div class="sw-head sw-head-sm"><h2 class="sw-head-title" id="lost-new">Or the newest three</h2></div>
<div class="sw-grid-3">
<a class="sw-card" href="#main"><span class="sw-card-pic"><img src="/assets/photos/canal-evening.jpg" alt="A canal at dusk between two rows of houses" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">Blue hour by the canal</span><span class="sw-card-notes"><span>{{icon video 14}}<span class="sw-sr">Video</span></span><span>18 Nov 2026</span><span>6 min</span></span></span></a>
<a class="sw-card" href="#main"><span class="sw-card-pic"><img src="/assets/photos/street-laundry.jpg" alt="Washing hung on lines across a street between red houses" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">A flat in two weeks</span><span class="sw-card-notes"><span>{{icon pen 14}}<span class="sw-sr">Post</span></span><span>12 Nov 2026</span><span>6 min read</span></span></span></a>
<a class="sw-card" href="#main"><span class="sw-card-pic"><img src="/assets/photos/desk-notebook.jpg" alt="A laptop and an open notebook on a wooden desk" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">Light from one window</span><span class="sw-card-notes"><span>{{icon cap 14}}<span class="sw-sr">Lesson</span></span><span>9 Nov 2026</span><span>Lesson 4 of 9</span></span></span></a>
</div>
</section>
<aside class="sw-note" aria-label="A broken link">{{icon flag}}<div><p><strong>Did a link on this site bring you here?</strong> Then the link is broken, and it can be mended today.</p><p class="sw-btns"><button class="sw-btn sw-btn-sm" type="button" data-sw-toast="Thank you. The broken link was sent">{{icon send 16}}Say the link is broken</button><span class="sw-small">It sends this address and the page you came from. Nothing else.</span></p></div></aside>
</main>
{{foot}}
:::

A wrong address is the reader's bad moment, so any joke is on the site and never on the reader. The page says what happened, keeps every way out in view, and gives the reader four things to try without scrolling: the address they typed, a search, the main parts of the site, and the first page.

## What the page holds

1. **The bar and the footer stay.** They are the ways out, so this page is never a blank sheet with one button.
2. **What happened, in plain words**: the page is not here, why that might be, and that nothing is wrong on the reader's side.
3. **The address that was asked for**, as it was typed, so that a slip in it can be seen. The number is beside it, small, as a fact for whoever needs one.
4. **A search**, one field and its button. It is the one ink button on the page.
5. **The places most people wanted**: three or four [rows](/components/rows/), the main parts of the site and the first page.
6. **The newest three things**, as [cards](/components/card/), for the reader who had no place in mind.
7. **A way to say the link is broken**, for a reader who followed a link on this site. It sends the address and where they came from.

## The top of it

::: anatomy
<div class="sw-lost-says ds-fit-lg">
<p class="sw-h2">This page is not here</p>
<p class="sw-lost-asked"><span>You asked for</span><code>/writing/a-flat-in-two-weks</code><span>Error 404</span></p>
<form class="sw-lost-find" role="search" method="dialog"><label class="sw-input-with"><span class="sw-sr">Search the site</span>{{icon search}}<input class="sw-input" type="search" placeholder="A video, a post, a lesson"></label><button class="sw-btn sw-btn-ink" type="submit">Search</button></form>
</div>
---
.sw-h2 | What happened | The title of the page. A sentence, not a number | left
.sw-lost-asked | The address | As the reader typed it, in the typeface of code. A long one breaks where it has to | left
.sw-lost-asked span:last-child | The number | Small print. It is there for whoever writes to say a page is missing | right
.sw-lost-find | The search | One field with its icon, and the one ink button on the page | bottom
:::

| Piece | Class | What it is |
| --- | --- | --- |
| The page's top | `sw-lost` | Two sides: what happened, and the places to go. One under the other on a phone |
| What happened | `sw-lost-says` | The trail, the title, one or two sentences, then the address and the search |
| The address | `sw-lost-asked` | The words "You asked for", the address in a `code`, and the number |
| The search | `sw-lost-find` | A `form` with `role="search"` |

## When it is not the reader's slip

Some addresses are missing on purpose. Say which, in the same place, with the same parts.

::: example two nocode
<div><div class="sw-lost-says"><p class="sw-h3">This post was taken down</p><p class="sw-quiet">It was out of date and nothing replaced it. The posts beside it are still here.</p><p class="sw-btns"><a class="sw-btn sw-btn-sm" href="#when-it-is-not-the-readers-slip">All writing</a></p></div><p class="sw-small"><b>Gone for good.</b> Say so, and offer the list it was in</p></div>
<div><div class="sw-lost-says"><p class="sw-h3">This page has moved</p><p class="sw-quiet">It lives under Courses now. Links to the old address will keep working.</p><p class="sw-btns"><a class="sw-btn sw-btn-sm" href="#when-it-is-not-the-readers-slip">Go to it{{icon right 16}}</a></p></div><p class="sw-small"><b>Moved.</b> Better still, send the reader on without showing a page at all</p></div>
:::

## Rules

::: do
<div class="sw-lost-says ds-fit"><p class="sw-h3">This page is not here</p><p class="sw-lost-asked"><span>You asked for</span><code>/writting</code><span>Error 404</span></p></div>
---
A sentence for a title, and the number in small print beside the address.
:::
::: dont
<div class="ds-fit" style="text-align:center"><p style="font-size:4.5rem;font-weight:800;line-height:1;letter-spacing:-.05em">404</p><p class="sw-small">Oops. Looks like you are lost in space.</p></div>
---
The number as a poster, and a joke about being lost. The number means nothing to the person who mistyped an address.
:::
::: do
Keep the bar, the footer and the search. Offer the main parts of the site by name.
:::
::: dont
One button that says "Go home", on an otherwise empty page, or a page that sends the reader to the first page without a word.
:::

- The server still answers with the right number. This page is what it sends along with it.
- No drawing and no game on this page: it has enough to show. The short form of it, in [States](/patterns/states/), has little else, and there [the line figure](/components/nil/) may stand, once.
- Never blame: "the address may be mistyped", not "you typed it wrong".
- This page is for an address that leads nowhere. A search that finds nothing is an [empty state](/patterns/states/), on the page the search was made from.

## On a phone

One column: what happened, the address, the search with its button under the field when they do not fit side by side, then the places as rows, then the three cards one under another. The address breaks in the middle if it is long. Press **Phone** on the frame above.

## Related

- [Empty, loading and wrong](/patterns/states/): the other states a page can be in.
- [Navigation](/patterns/navigation/): the bar, the footer and the search this page leans on.
- [Rows](/components/rows/), [Card](/components/card/), [Field](/components/field/), [Note](/components/note/).
