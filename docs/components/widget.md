---
title: Widget
summary: One block in a sidebar, a small title and one thing under it. Ten kinds, each shown where it lives, beside a page.
group: Display
order: 118
css: widget
icon: sticky
---

::: example column
<div class="ds-beside">
<div class="ds-beside-page"><p>A desk that fits in a bag</p><img src="/assets/photos/desk-cafe.jpg" alt="A laptop on a table in a cafe" width="1600" height="1067" loading="lazy"><p>For two years the desk was a room. Then it was a table in somebody else's flat, and then it was whatever the cafe had free. What follows is what survived all three.</p><p>Everything has to earn its weight twice: once on the day it is used, and once on the day it is only carried. A second screen is wonderful on the first kind of day and a brick on the second.</p><p>So the list is short, and nothing on it does one job. Six things, one of them a notebook.</p></div>
<aside class="sw-rail" aria-label="Beside the post">
<section class="sw-widget"><h2 class="sw-widget-title">Written by</h2><a class="sw-widget-who" href="#who-wrote-it"><span class="sw-face"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><b>Swarnil</b><small>Makes videos, writes, builds tools</small></a><p>Writes down how things went, with the numbers left in.</p></section>
<section class="sw-widget sw-widget-soft"><h2 class="sw-widget-title">{{icon mail}}By post</h2><p>One letter a month, when there is something worth sending.</p><form class="sw-ask" method="dialog"><label class="sw-sr" for="w-mail-0">Your email address</label><input class="sw-input" id="w-mail-0" type="email" placeholder="you@example.com" autocomplete="email"><button class="sw-btn sw-btn-ink sw-btn-full" type="submit">Get the letter</button></form></section>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon trend}}Most read</h2><ol class="sw-widget-rank"><li><a href="#where-to-go-next"><b>What the move cost</b><small>Video · 12 min</small></a></li><li><a href="#where-to-go-next"><b>A flat in two weeks</b><small>Post · 6 min</small></a></li><li><a href="#where-to-go-next"><b>The first month, in receipts</b><small>Post · 8 min</small></a></li></ol></section>
</aside>
</div>
:::

## When to use it

In the rail beside a page's text, for what a reader of this page looks up or wants next. A page with nothing useful to put beside its text has no rail. Do not fill one because it is there.

A widget is a `<section class="sw-widget">` with a small title and **one** thing under it. Widgets are set apart by the rail's gap. No box, no hairline, no shadow.

```html
<aside class="sw-rail">
  <section class="sw-widget">
    <h2 class="sw-widget-title">Topics</h2>
    …one thing…
  </section>
</aside>
```

## Who wrote it

`sw-widget-who` is the face with the name and one line beside it, and it leads to the author's page. Where else to find them is a list of links, each with the mark of the place before it and what is there at its end.

::: example column
<div class="ds-beside">
<div class="ds-beside-page"><p>The six things</p><img src="/assets/photos/desk-notebook.jpg" alt="A notebook open beside a laptop" width="1600" height="1067" loading="lazy"><p>A laptop. A notebook with squared paper. One pen. A pair of headphones that fold flat. A stand that is also the notebook's cover. A cable that charges all of it.</p><p>The stand was the last to arrive and the first thing people ask about. It is two pieces of card and a strip of cloth.</p></div>
<aside class="sw-rail" aria-label="About the author">
<section class="sw-widget"><h2 class="sw-widget-title">Written by</h2><a class="sw-widget-who" href="#who-wrote-it"><span class="sw-face"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><b>Swarnil</b><small>Makes videos, writes, builds tools</small></a><p>Writes down how things went, with the numbers left in.</p></section>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon link}}Find me</h2><ul class="sw-widget-links"><li><a href="#who-wrote-it">{{brand youtube}}YouTube<small>Videos</small></a></li><li><a href="#who-wrote-it">{{brand github}}GitHub<small>Code</small></a></li><li><a href="#who-wrote-it">{{brand instagram}}Instagram<small>Pictures</small></a></li><li><a href="#who-wrote-it">{{icon rss}}RSS<small>Everything</small></a></li></ul></section>
</aside>
</div>
:::

## About this page

What is looked up while reading: the [contents](/components/contents/) of the page, its place in a series, a few [facts](/components/facts/). These are the ones that may stay in view. A note at the end of a title says which part of how many.

::: example column
<div class="ds-beside">
<div class="ds-beside-page"><p>What went</p><img src="/assets/photos/desk-hands.jpg" alt="Hands typing on a laptop at a wooden table" width="1600" height="1067" loading="lazy"><p>The second screen, the mouse, the big microphone, and a drawer of cables that each fitted one thing. None of them is missed on a train.</p><p>The microphone is missed in a quiet room. That is the trade, and for now it is the right one.</p><p>A year in, the only thing added was a second pen. It lives in the notebook's spine, so the bag did not get any heavier.</p></div>
<aside class="sw-rail" aria-label="About this page">
<nav class="sw-toc" aria-label="On this page"><p class="sw-toc-title">On this page</p><ol><li><a href="#about-this-page">The rule</a></li><li><a href="#about-this-page">The six things</a></li><li><a href="#about-this-page" aria-current="true">What went</a></li><li><a href="#about-this-page">What it changed</a></li></ol></nav>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon series}}Small tools<small>Part 2 of 4</small></h2><ol class="sw-widget-links"><li><a href="#about-this-page">One pen<small>4 min</small></a></li><li><a href="#about-this-page" aria-current="true">A desk that fits in a bag<small>6 min</small></a></li><li><a href="#about-this-page">The stand, in card<small>3 min</small></a></li><li><a href="#about-this-page">What a year changed<small>5 min</small></a></li></ol></section>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon info}}The bag</h2><dl class="sw-facts"><div><dt>Things in it</dt><dd>6</dd></div><div><dt>Weighs</dt><dd>2.1 kg</dd></div><div><dt>Carried since</dt><dd>2025</dd></div></dl></section>
</aside>
</div>
:::

## Where to go next

Three kinds, and a rail takes one of them. The newest are tight [rows](/components/rows/) with a small picture. The most read is `sw-widget-rank`, an ordered list that sets the place first and counts itself. Topics are [tags](/components/tag/).

::: example column
<div class="ds-beside">
<div class="ds-beside-page"><p>What it changed</p><img src="/assets/photos/desk-coffee.jpg" alt="A laptop open beside a cup of coffee" width="1600" height="1067" loading="lazy"><p>Less than expected. The work is the same work. What changed is how long it takes to start: the bag opens, and the desk is there.</p><p>The desk used to be a place to go to. Now it is a thing that comes along, and most days it stays shut until the second coffee.</p><p>That is the whole list, and it has been the whole list for a year.</p></div>
<aside class="sw-rail" aria-label="Where to go next">
<section class="sw-widget"><h2 class="sw-widget-title">{{icon pen}}Newest<a href="#where-to-go-next">All writing</a></h2><ul class="sw-rows sw-rows-tight"><li><a class="sw-row" href="#where-to-go-next"><span class="sw-row-pic"><img src="/assets/photos/canal-town.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-row-text"><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">3 Nov</span></span></a></li><li><a class="sw-row" href="#where-to-go-next"><span class="sw-row-pic"><img src="/assets/photos/coffee-brew.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-row-text"><span class="sw-row-name">What the first winter cost</span><span class="sw-row-line">28 Oct</span></span></a></li></ul></section>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon trend}}Most read</h2><ol class="sw-widget-rank"><li><a href="#where-to-go-next"><b>What the move cost</b><small>Video · 12 min</small></a></li><li><a href="#where-to-go-next"><b>A flat in two weeks</b><small>Post · 6 min</small></a></li><li><a href="#where-to-go-next"><b>The first month, in receipts</b><small>Post · 8 min</small></a></li></ol></section>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon tag}}Topics</h2><p class="sw-tags"><a class="sw-tag" href="#where-to-go-next">Travel</a><a class="sw-tag" href="#where-to-go-next">Money</a><a class="sw-tag" href="#where-to-go-next">Cameras</a><a class="sw-tag" href="#where-to-go-next">Small tools</a><a class="sw-tag" href="#where-to-go-next">Moving</a></p></section>
</aside>
</div>
:::

The most read is an order and nothing more. It shows no counts.

## The one that asks

`sw-widget-soft` stands a widget on the soft ground with the large corner: the letter, or working together. Buttons, fields and faces on it take the page's colour. One to a rail, for the single thing the page would most like a reader to do.

::: example column
<div class="ds-beside">
<div class="ds-beside-page"><p>The rule</p><img src="/assets/photos/desk-minimal.jpg" alt="A closed laptop, a pair of glasses and a mouse on a wooden desk" width="1600" height="1067" loading="lazy"><p>Everything has to earn its weight twice: once on the day it is used, and once on the day it is only carried. A second screen is wonderful on the first kind of day and a brick on the second.</p><p>So the list is short, and nothing on it does one job.</p></div>
<aside class="sw-rail" aria-label="What the page asks">
<section class="sw-widget sw-widget-soft"><h2 class="sw-widget-title">{{icon mail}}By post</h2><p>One letter a month, when there is something worth sending.</p><form class="sw-ask" method="dialog"><label class="sw-sr" for="w-mail-1">Your email address</label><input class="sw-input" id="w-mail-1" type="email" placeholder="you@example.com" autocomplete="email"><button class="sw-btn sw-btn-ink sw-btn-full" type="submit">Get the letter</button></form></section>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon work}}Work with me</h2><p>Want something like this built, or a hand with what you already have?</p><p class="sw-btns"><a class="sw-btn sw-btn-sm" href="#the-one-that-asks">{{icon work 16}}Hire me</a><a class="sw-btn sw-btn-sm sw-btn-quiet" href="#the-one-that-asks">{{icon page 16}}Resume</a></p></section>
</aside>
</div>
:::

"Hire me" is a link to a profile. A rail never holds a contact form.

## An advert

One [advert](/patterns/adverts/) to a rail, in a slot that holds its size, labelled, and never in the group that stays in view. It is not a widget and has no title of its own.

::: example column
<div class="ds-beside">
<div class="ds-beside-page"><p>A year in</p><p>The bag has been to four countries and one wedding. Nothing in it broke, and nothing new went in that did not push something else out.</p><p>The pen ran dry in March. The second pen was already there.</p><p>If the list ever grows to seven, the first thing to check is which of the six stopped earning its place.</p></div>
<aside class="sw-rail" aria-label="Beside the post">
<section class="sw-widget"><h2 class="sw-widget-title">{{icon tag}}Topics</h2><p class="sw-tags"><a class="sw-tag" href="#an-advert">Small tools</a><a class="sw-tag" href="#an-advert">Travel</a></p></section>
{{ad rectangle}}
</aside>
</div>
:::

## Rules

::: do
<aside class="sw-rail ds-rail"><section class="sw-widget"><h2 class="sw-widget-title">{{icon series}}Small tools<small>Part 2 of 4</small></h2><ol class="sw-widget-links"><li><a href="#rules">One pen</a></li><li><a href="#rules" aria-current="true">A desk that fits in a bag</a></li></ol></section><section class="sw-widget"><h2 class="sw-widget-title">{{icon tag}}Topics</h2><p class="sw-tags"><a class="sw-tag" href="#rules">Travel</a><a class="sw-tag" href="#rules">Money</a></p></section></aside>
---
A title and one thing. Space does the separating.
:::
::: dont
<aside class="ds-rail" style="display:grid;gap:.5rem"><section class="sw-widget" style="padding:.75rem;border:1px solid var(--sw-line);border-radius:.875rem;box-shadow:0 .25rem .75rem rgb(0 0 0/.1)"><h2 class="sw-widget-title">Series</h2><p>Two links</p></section><section class="sw-widget" style="padding:.75rem;border:1px solid var(--sw-line);border-radius:.875rem;box-shadow:0 .25rem .75rem rgb(0 0 0/.1)"><h2 class="sw-widget-title">Subscribe</h2><p>A form</p></section></aside>
---
Every widget in a box with a shadow. The rail becomes louder than the text it sits beside.
:::

- Three or four widgets to a rail. More, and none is read.
- One soft widget and one advert at most, and neither in the group that stays in view.
- Nothing in a rail is needed to understand the page. A reader on a phone meets it last.

Which widgets go beside which kind of page is on [Sidebars](/patterns/sidebars/).

## Accessibility

- The rail is an `<aside>` with a name. Each widget is a `<section>` with a real heading, so a screen reader can jump between them.
- The heading is an `<h2>` or `<h3>` to suit the page. The class sets its size.
- The field in a widget has a label, hidden with `sw-sr` when the title already says what it is for.
- `sw-widget-rank` is an `<ol>`: the place is read aloud as well as drawn.
