---
title: Widget
summary: One block in a sidebar, a small title and one thing under it. Every kind the system has, each at the width of a rail.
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

The same links as a row of marks, what is on now, a line somebody keeps, and the newest note in the guestbook. Each is another part under a widget's title: [buttons](/components/button/) that are only a mark, with the place as a [tooltip](/components/tooltip/), [what is playing](/patterns/now/), and a [quote](/components/quote/).

::: example column
<div class="ds-w-rails">
<section class="sw-widget"><h2 class="sw-widget-title">{{icon link}}Find me</h2><p class="sw-btns"><a class="sw-btn sw-btn-icon sw-tip" href="#who-wrote-it" aria-label="YouTube" data-sw-tip="YouTube">{{brand youtube}}</a><a class="sw-btn sw-btn-icon sw-tip" href="#who-wrote-it" aria-label="GitHub" data-sw-tip="GitHub">{{brand github}}</a><a class="sw-btn sw-btn-icon sw-tip" href="#who-wrote-it" aria-label="Instagram" data-sw-tip="Instagram">{{brand instagram}}</a><a class="sw-btn sw-btn-icon sw-tip" href="#who-wrote-it" aria-label="X" data-sw-tip="X">{{brand x}}</a><a class="sw-btn sw-btn-icon sw-tip" href="#who-wrote-it" aria-label="RSS" data-sw-tip="RSS">{{icon rss}}</a></p></section>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon clock}}Now<a href="#who-wrote-it">All of it</a></h2><div class="sw-np"><span class="sw-np-cover">{{icon audio 24}}</span><div class="sw-np-says"><span class="sw-np-from">{{brand spotify 14}}Spotify<span class="sw-tag">Sample</span></span><b class="sw-np-name">Low Tide, Side A</b><span class="sw-np-by">Harbour Lights</span></div></div></section>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon quote}}A line I keep</h2><figure class="sw-quote"><blockquote><p>Perfection is achieved not when there is nothing more to add, but when there is nothing left to take away.</p></blockquote><figcaption class="sw-quote-by"><cite>Antoine de Saint-Exupéry</cite></figcaption></figure></section>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon book}}Guestbook<a href="#who-wrote-it">Sign it</a></h2><figure class="sw-quote"><blockquote><p>Hello from the south. Found the site through a short about canals.</p></blockquote><figcaption class="sw-quote-by"><b>I. Santos</b><time datetime="2026-12-20">20 Dec</time><span class="sw-tag">Sample</span></figcaption></figure></section>
</div>
:::

A row of marks shows no numbers: not who follows, not how many.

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

How far through a series somebody is, and a file to take away. The first is a [meter](/components/progress/) with the next episode as a row under it. The second is a row that says what kind of file it is and how large.

::: example column
<div class="ds-w-rails">
<section class="sw-widget"><h2 class="sw-widget-title">{{icon series}}Building in public</h2><div class="sw-meter"><div class="sw-meter-top"><span class="sw-meter-name" id="w-run-at">3 of 8 watched</span><span class="sw-meter-says">58 min left</span></div><div class="sw-meter-bar" role="meter" aria-labelledby="w-run-at" aria-valuemin="0" aria-valuemax="8" aria-valuenow="3" style="--sw-at: 37.5%"></div></div><ul class="sw-rows sw-rows-tight"><li><a class="sw-row" href="#about-this-page"><span class="sw-row-pic"><img src="/assets/photos/desk-cafe.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-row-text"><span class="sw-row-name">The first real page</span><span class="sw-row-line">Next · Episode 4 · 12:08</span></span></a></li></ul></section>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon download}}Take it with you</h2><ul class="sw-rows sw-rows-tight"><li><a class="sw-row" href="#about-this-page"><span class="sw-tile sw-tile-sm">{{icon page}}</span><span class="sw-row-text"><span class="sw-row-name">The packing list</span><span class="sw-row-line">PDF · 42 KB</span></span><span class="sw-row-end">{{icon download 16}}</span></a></li><li><a class="sw-row" href="#about-this-page"><span class="sw-tile sw-tile-sm">{{icon code}}</span><span class="sw-row-text"><span class="sw-row-name">The stand, to cut out</span><span class="sw-row-line">SVG · 6 KB</span></span><span class="sw-row-end">{{icon download 16}}</span></a></li></ul></section>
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

Four more. The newest video is `sw-widget-clip`: its picture the width of the rail with the length on it, then its name and one line. Where to start is the same numbered list as the most read, in the order to read them. Topics by how much is filed under each are a [cloud](/components/cloud/). And a search is a field and nothing else.

::: example column
<div class="ds-w-rails">
<section class="sw-widget"><h2 class="sw-widget-title">{{icon video}}Latest video<a href="#where-to-go-next">All videos</a></h2><a class="sw-widget-clip" href="#where-to-go-next"><span class="sw-widget-pic"><img src="/assets/photos/desk-notebook.jpg" alt="" width="1600" height="1067" loading="lazy"><small>12:30</small></span><b>Forty parts, one hover</b><small>20 Aug · Building in public</small></a></section>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon flag}}Start here</h2><ol class="sw-widget-rank"><li><a href="#where-to-go-next"><b>Why the desk had to fit in a bag</b><small>Post · 6 min</small></a></li><li><a href="#where-to-go-next"><b>The six things</b><small>Post · 4 min</small></a></li><li><a href="#where-to-go-next"><b>A year in, on video</b><small>Video · 12 min</small></a></li></ol></section>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon tag}}Topics</h2><ul class="sw-cloud"><li class="sw-cloud-4"><a href="#where-to-go-next">Travel<span class="sw-sr">, the most</span></a></li><li class="sw-cloud-2"><a href="#where-to-go-next">Money<span class="sw-sr">, some</span></a></li><li class="sw-cloud-3"><a href="#where-to-go-next">Cameras<span class="sw-sr">, a lot</span></a></li><li><a href="#where-to-go-next">Moving<span class="sw-sr">, a little</span></a></li><li class="sw-cloud-3"><a href="#where-to-go-next">Small tools<span class="sw-sr">, a lot</span></a></li><li class="sw-cloud-2"><a href="#where-to-go-next">Desks<span class="sw-sr">, some</span></a></li><li><a href="#where-to-go-next">Coffee<span class="sw-sr">, a little</span></a></li></ul><p class="sw-cloud-key">Larger means more is filed under it.</p></section>
<section class="sw-widget"><h2 class="sw-widget-title" id="w-find">Search</h2><form role="search" method="dialog" aria-labelledby="w-find"><label class="sw-input-with"><span class="sw-sr">Search the site</span>{{icon search 16}}<input class="sw-input" type="search" placeholder="A word or two"></label></form></section>
</div>
:::

```html
<section class="sw-widget">
  <h2 class="sw-widget-title">Latest video <a href="/videos/">All videos</a></h2>
  <a class="sw-widget-clip" href="/videos/forty-parts/">
    <span class="sw-widget-pic"><img src="…" alt=""><small>12:30</small></span>
    <b>Forty parts, one hover</b>
    <small>20 Aug · Building in public</small>
  </a>
</section>
```

## What is coming

The next video or the next time live is `sw-widget-when`: the day as a tile from [the schedule](/patterns/schedule/), with what it is and the hour beside it. Under it, the schedule's countdown at the width of the rail. A week is `sw-widget-days`: today on the soft ground, and a day that has gone said more quietly.

::: example column
<div class="ds-w-rails">
<section class="sw-widget"><h2 class="sw-widget-title">{{icon date}}Next video<a href="#what-is-coming">The schedule</a></h2><div class="sw-widget-when"><time class="sw-agenda-date" datetime="2026-09-03"><small>Sep</small><b>3</b></time><span><b>Putting it on the web</b><small>Thursday, 18:00 · Episode 5</small></span></div><p class="sw-agenda-count" role="timer" aria-label="In 2 days, 4 hours and 10 minutes"><span><b>2</b><small>days</small></span><span><b>4</b><small>hours</small></span><span><b>10</b><small>min</small></span></p></section>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon date}}This week</h2><ol class="sw-widget-days"><li data-sw-past><time datetime="2026-08-31">Mon</time><b>A short: one hover</b><small>12:00</small></li><li aria-current="date"><time datetime="2026-09-01">Tue</time><b>Live: your questions</b><small>20:00</small></li><li><time datetime="2026-09-03">Thu</time><b>Episode 5</b><small>18:00</small></li><li><time datetime="2026-09-06">Sun</time><b>The letter</b><small>09:00</small></li></ol></section>
</div>
:::

```html
<div class="sw-widget-when">
  <time class="sw-agenda-date" datetime="2026-09-03"><small>Sep</small><b>3</b></time>
  <span><b>Putting it on the web</b><small>Thursday, 18:00 · Episode 5</small></span>
</div>
<p class="sw-agenda-count" role="timer" aria-label="In 2 days, 4 hours and 10 minutes">
  <span><b>2</b><small>days</small></span><span><b>4</b><small>hours</small></span><span><b>10</b><small>min</small></span>
</p>
```

The system draws the countdown and does not count it. The page writes the three figures when it is made, and its own script may keep them going.

## The one that asks

`sw-widget-soft` stands a widget on the soft ground with the large corner: the letter, or working together. Buttons, fields and faces on it take the page's colour. One to a rail, for the single thing the page would most like a reader to do.

::: example column
<div class="ds-beside">
<div class="ds-beside-page"><p>The rule</p><img src="/assets/photos/desk-minimal.jpg" alt="A closed laptop, a pair of glasses and a mouse on a wooden desk" width="1600" height="1067" loading="lazy"><p>Everything has to earn its weight twice: once on the day it is used, and once on the day it is only carried. A second screen is wonderful on the first kind of day and a brick on the second.</p><p>So the list is short, and nothing on it does one job.</p></div>
<aside class="sw-rail" aria-label="What the page asks">
<section class="sw-widget sw-widget-soft"><h2 class="sw-widget-title">{{icon mail}}By post</h2><p>One letter a month, when there is something worth sending.</p><form class="sw-ask" method="dialog" data-sw-then="#w-mail-1-in"><label class="sw-sr" for="w-mail-1">Your email address</label><input class="sw-input" id="w-mail-1" type="email" placeholder="you@example.com" autocomplete="email" required><button class="sw-btn sw-btn-ink sw-btn-full" type="submit">Get the letter</button></form><p class="sw-widget-done" id="w-mail-1-in" role="status" hidden>{{icon check 16}}<b>You are in</b><small>The next one goes out on 1 Dec.</small></p></section>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon work}}Work with me</h2><p>Want something like this built, or a hand with what you already have?</p><p class="sw-btns"><a class="sw-btn sw-btn-sm" href="#the-one-that-asks">{{icon work 16}}Hire me</a><a class="sw-btn sw-btn-sm sw-btn-quiet" href="#the-one-that-asks">{{icon page 16}}Resume</a></p></section>
</aside>
</div>
:::

"Hire me" is a link to a profile. A rail never holds a contact form.

Send the field above with an address in it: the form goes, and `sw-widget-done` says it worked, in the same place. Here, that line as it stands afterwards, and the short cut of the same widget for a rail with little room: the field and a button that is only a mark, on one line.

::: example column
<div class="ds-w-rails">
<section class="sw-widget sw-widget-soft"><h2 class="sw-widget-title">{{icon mail}}By post</h2><p>One letter a month, when there is something worth sending.</p><p class="sw-widget-done" role="status">{{icon check 16}}<b>You are in</b><small>The next one goes out on 1 Dec.</small></p></section>
<section class="sw-widget sw-widget-soft"><h2 class="sw-widget-title">{{icon mail}}By post</h2><p>One letter a month.</p><form class="sw-ask" method="dialog" data-sw-then="#w-mail-2-in"><label class="sw-sr" for="w-mail-2">Your email address</label><input class="sw-input" id="w-mail-2" type="email" placeholder="you@example.com" autocomplete="email" required><button class="sw-btn sw-btn-icon sw-tip" type="submit" aria-label="Get the letter" data-sw-tip="Get the letter">{{icon send}}</button></form><p class="sw-widget-done" id="w-mail-2-in" role="status" hidden>{{icon check 16}}<b>You are in</b><small>The next one goes out on 1 Dec.</small></p></section>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon heart}}Keep it going<small>Sample</small></h2><ul class="sw-rows sw-rows-tight"><li><a class="sw-row" href="#the-one-that-asks"><span class="sw-tile sw-tile-sm">{{icon coffee}}</span><span class="sw-row-text"><span class="sw-row-name">Buy me a coffee</span><span class="sw-row-line">Once, any amount</span></span><span class="sw-row-end">{{icon external 16}}</span></a></li></ul></section>
</div>
:::

```html
<form class="sw-ask" method="post" action="/letter" data-sw-then="#in">…</form>
<p class="sw-widget-done" id="in" role="status" hidden>
  <svg class="sw-icon">…</svg><b>You are in</b><small>The next one goes out on 1 Dec.</small>
</p>
```

`data-sw-then` names the line. The page says when the form has really been sent (`form.dispatchEvent(new CustomEvent('sw-sent', { bubbles: true }))`), and [the centred ask](/components/cta/) has the rest. With no script the form is posted and the next page carries the line.

Support is a row that leads somewhere else, the same as any other row. It is not a box and has no price on it.

## A poll

`sw-poll` is one question with a few answers: radios in a form, and one button. Once it is answered, each answer is a bar as long as its share with the figure at the end of its line, and the one that was chosen is in ink. Choose one on the left and press **Vote**. On the right, a poll that has been answered.

::: example column
<div class="ds-w-rails">
<section class="sw-widget"><h2 class="sw-widget-title">{{icon chart}}One question<small>Sample</small></h2><form class="sw-poll" method="dialog" data-sw-then><fieldset><legend>What should the next video be about?</legend><label class="sw-poll-pick" style="--v: 46"><input type="radio" name="w-poll" value="desk" required><span>The desk, a year on</span><small>46%</small></label><label class="sw-poll-pick" style="--v: 31"><input type="radio" name="w-poll" value="stand"><span>Making the stand</span><small>31%</small></label><label class="sw-poll-pick" style="--v: 23"><input type="radio" name="w-poll" value="bag"><span>What is in the bag</span><small>23%</small></label></fieldset><button class="sw-btn sw-btn-sm" type="submit">Vote</button><p class="sw-poll-says" role="status">Thank you. These figures are samples.</p></form></section>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon chart}}One question<small>Sample</small></h2><form class="sw-poll" method="dialog" data-sw-sent><fieldset disabled><legend>What should the next video be about?</legend><label class="sw-poll-pick" style="--v: 46"><input type="radio" name="w-poll-2" value="desk"><span>The desk, a year on</span><small>46%</small></label><label class="sw-poll-pick" style="--v: 31"><input type="radio" name="w-poll-2" value="stand" checked><span>Making the stand</span><small>31%</small></label><label class="sw-poll-pick" style="--v: 23"><input type="radio" name="w-poll-2" value="bag"><span>What is in the bag</span><small>23%</small></label></fieldset><p class="sw-poll-says" role="status">Thank you. These figures are samples.</p></form></section>
</div>
:::

```html
<form class="sw-poll" method="post" action="/poll" data-sw-then>
  <fieldset>
    <legend>What should the next video be about?</legend>
    <label class="sw-poll-pick" style="--v: 46"><input type="radio" name="poll" value="desk" required><span>The desk, a year on</span><small>46%</small></label>
    <label class="sw-poll-pick" style="--v: 31"><input type="radio" name="poll" value="stand"><span>Making the stand</span><small>31%</small></label>
  </fieldset>
  <button class="sw-btn sw-btn-sm" type="submit">Vote</button>
  <p class="sw-poll-says" role="status">Thank you. 212 answers so far.</p>
</form>
```

- **`--v`** on each answer is its share, out of a hundred. Leave the figures out of the page until there is a vote, if the shares should not be seen first.
- **`data-sw-sent`** on the form is the answered state. The page that comes back after the vote writes it, with `checked` on the answer that was chosen and `disabled` on the `<fieldset>`. With the script, `data-sw-then` with nothing in it does the same when the page says the vote went.
- One poll to a page, two to five answers, each short enough for one line.

## A figure

One small chart, when a number is the point: [columns](/components/chart/) cut to half their height, with every figure written over its column. Seven columns is as many as a rail holds.

::: example column
<div class="ds-w-rails">
<section class="sw-widget"><h2 class="sw-widget-title">{{icon chart}}Views this week<small>Sample</small></h2><ol class="sw-cols" style="--of: 420" aria-label="Views on each day of this week. Sample figures"><li style="--v: 180" data-sw-quiet><span class="sw-cols-bar"><i></i><b>180</b></span><span class="sw-cols-name">Mon</span></li><li style="--v: 210" data-sw-quiet><span class="sw-cols-bar"><i></i><b>210</b></span><span class="sw-cols-name">Tue</span></li><li style="--v: 160" data-sw-quiet><span class="sw-cols-bar"><i></i><b>160</b></span><span class="sw-cols-name">Wed</span></li><li style="--v: 420"><span class="sw-cols-bar"><i></i><b>420</b></span><span class="sw-cols-name">Thu</span></li><li style="--v: 300" data-sw-quiet><span class="sw-cols-bar"><i></i><b>300</b></span><span class="sw-cols-name">Fri</span></li><li style="--v: 240" data-sw-quiet><span class="sw-cols-bar"><i></i><b>240</b></span><span class="sw-cols-name">Sat</span></li><li style="--v: 190" data-sw-quiet><span class="sw-cols-bar"><i></i><b>190</b></span><span class="sw-cols-name">Sun</span></li></ol></section>
</div>
:::

A figure in a rail is the site's own (views of this page, days in a row). It is never how many follow or subscribe.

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
- Every kind reads at 18rem wide, and nothing in one is wider than the rail.
- Each kind of page gets the widgets that suit it. The same stack beside every page is a template showing.
- One soft widget and one advert at most, and neither in the group that stays in view.
- Nothing in a rail is needed to understand the page. A reader on a phone meets it last.

Which widgets go beside which kind of page is on [Sidebars](/patterns/sidebars/).

## Accessibility

- The rail is an `<aside>` with a name. Each widget is a `<section>` with a real heading, so a screen reader can jump between them.
- The heading is an `<h2>` or `<h3>` to suit the page. The class sets its size.
- The field in a widget has a label, hidden with `sw-sr` when the title already says what it is for.
- `sw-widget-rank` is an `<ol>`: the place is read aloud as well as drawn.
- A mark with no word has an `aria-label`, and the same word as its tooltip.
- The countdown is `role="timer"` with the time left in words as its `aria-label`.
- A poll is a `<fieldset>` with the question as its `<legend>`. Its answers are read with their figures, and the line that says thank you is `role="status"`.
- A chart in a widget has an `aria-label` that says what it counts, and every column carries its figure as text.
