---
title: A trip
summary: A journey written up. The picture beside the facts, then the route as numbered stops joined by one line.
order: 110
icon: plane
css: trip
---

::: shape trip

Somebody reading about a trip wants two different things from the same page. They want to see the place, and they want to know what it took: how many days, at what time of year, what it cost, how you got between one town and the next. So the picture and the facts sit side by side at the top, and the route is set out as stops in the order they happened.

## The whole page

::: page "a trip" 1240
<a class="sw-skip" href="#main">Skip to the page</a>
<header class="sw-bar"><div class="sw-wrap sw-bar-in"><a class="sw-mark" href="#" aria-label="swarnil, first page"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></a><nav class="sw-nav" aria-label="Main"><a href="#">{{icon play 16}}Videos</a><a href="#">{{icon pen 16}}Writing</a><a href="#" aria-current="true">{{icon plane 16}}Travel</a><a href="#">{{icon box 16}}Projects</a></nav><div class="sw-bar-end"><details class="sw-menu sw-menu-end sw-bar-menu" data-sw-menu><summary class="sw-bar-btn" aria-label="Menu">{{icon menu}}</summary><div class="sw-menu-panel"><a href="#">{{icon play}}Videos</a><a href="#">{{icon pen}}Writing</a><a href="#" aria-current="true">{{icon plane}}Travel</a><a href="#">{{icon box}}Projects</a></div></details></div></div></header>
<main id="main" class="sw-wrap sw-section sw-stack sw-stack-7">
<header class="sw-stack sw-stack-3">
<nav class="sw-crumbs" aria-label="Where you are"><ol><li><a href="#">{{icon home 14}}Home</a></li><li><a href="#">Travel</a></li><li><span aria-current="page">The coast, slowly</span></li></ol></nav>
<h1 class="sw-h1">The coast, slowly</h1>
<p class="sw-lead">Four days, three towns, and no car. What it was like and what it took.</p>
</header>
<div class="sw-trip">
<figure class="sw-trip-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="Cliffs dropping into the sea, a road cut along them" width="1600" height="1067"></figure>
<div class="sw-trip-facts">
<dl class="sw-facts"><div><dt>{{icon pin 14}}Where</dt><dd>The south coast</dd></div><div><dt>{{icon date 14}}When</dt><dd>Early June</dd></div><div><dt>{{icon clock 14}}How long</dt><dd>4 days</dd></div><div><dt>{{icon route 14}}Stops</dt><dd>4</dd></div><div><dt>{{icon train 14}}Got around by</dt><dd>Train, boat and bus</dd></div><div><dt>{{icon wallet 14}}A day cost</dt><dd>About 90, for one</dd></div></dl>
<p class="sw-small sw-quiet">The cost is what I paid, in euros, with a bed in the middle of each town. A year later it will be more.</p>
</div>
</div>
<section class="sw-stack sw-stack-6">
<div class="sw-head"><h2 class="sw-head-title">The route</h2><span class="sw-head-says">In the order it happened</span></div>
<ol class="sw-route">
<li><p class="sw-route-place">The city<small>Day 1, morning</small></p><p class="sw-route-says">Arrive, leave the bag at the station, and walk the old streets until the first train south. Coffee standing up.</p><p class="sw-route-leg">{{icon train}}Train to the first town, 1 h 10 min</p></li>
<li aria-current="step"><p class="sw-route-place">The first town<small>Days 1 and 2</small></p><p class="sw-route-says">Two nights above the harbour. The path along the cliffs starts behind the church and takes a morning.</p><p class="sw-route-leg">{{icon compass}}Boat to the second town, 25 min</p></li>
<li><p class="sw-route-place">The second town<small>Day 3</small></p><p class="sw-route-says">Smaller, steeper and quieter. One street, a beach, and the best lunch of the four days.</p><p class="sw-route-leg">{{icon mile}}Bus up to the village, 40 min</p></li>
<li><p class="sw-route-place">The village on the hill<small>Day 4</small></p><p class="sw-route-says">A garden at the edge of the cliff, and the last bus back down at five.</p></li>
</ol>
</section>
<figure class="sw-gallery sw-gallery-3"><ul><li><img src="/assets/photos/harbour-boat.jpg" alt="A small boat tied up in a harbour" width="1600" height="1067"></li><li><img src="/assets/photos/street-laundry.jpg" alt="Washing hung across a narrow street" width="1600" height="1067"></li><li><img src="/assets/photos/santorini.jpg" alt="White houses stepping down a hillside to the sea" width="1600" height="1067"></li></ul></figure>
<div class="sw-share"><span class="sw-share-label">Share</span><button class="sw-btn sw-btn-sm" type="button">{{icon link 16}}<span>Copy link</span></button><a class="sw-btn sw-btn-sm sw-btn-icon" href="#" aria-label="Send by email">{{icon mail 16}}</a></div>
</main>
<footer class="sw-foot"><div class="sw-wrap"><div class="sw-foot-end"><span class="sw-mark sw-mark-sm"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span><span class="sw-cluster sw-cluster-4"><a href="#">Privacy</a><a href="#">Terms</a></span></div></div></footer>
:::

## The picture beside the facts

One picture, three by two, with the system's largest corner. Beside it the [facts](/components/facts/): where, when, how long, how many stops, how you got around, what a day cost. Six at most, each with the icon that says what kind of fact it is.

Nothing is laid over the picture. The title is above it and the facts are beside it.

Under the facts goes one line of small print that says what the cost includes. A number with no explanation is worse than no number.

## The route

The route is an ordered list. Each stop has a number, the place, when you were there, and two or three sentences. Between one stop and the next, a small line says how you travelled and how long it took: a train, a boat, a bus.

::: example column
<ol class="sw-route ds-fit-md">
<li><p class="sw-route-place">The city<small>Day 1</small></p><p class="sw-route-says">Arrive, and take the first train south.</p><p class="sw-route-leg">{{icon train}}Train, 1 h 10 min</p></li>
<li aria-current="step"><p class="sw-route-place">The first town<small>Days 1 and 2</small></p><p class="sw-route-says">Two nights above the harbour.</p><p class="sw-route-leg">{{icon compass}}Boat, 25 min</p></li>
<li><p class="sw-route-place">The second town<small>Day 3</small></p><p class="sw-route-says">One street and a beach.</p></li>
</ol>
:::

- The list counts its own stops, so a stop can be added in the middle without renumbering.
- One line joins each number to the next. The last stop has none.
- A stop in ink (`aria-current`) is the one this page is about, when a trip is told over several posts, or where the traveller is now.
- A stop's name can be a link to the post about that day.

::: do
Stops numbered in the order they happened, with how you got from each to the next said beside the line that joins them.
:::
::: dont
A timeline with a year in outlined type behind it, or a card for each day with the same picture cut to a different shape.
:::

## A trip that has not happened yet

The same shape, with "Planned" as a [tag](/components/tag/) beside the title, the facts that are known, and the route as it is meant to go. When the trip is over, the tag goes and the sentences change tense. Nothing else on the page has to.

## On a phone

The picture comes first at the full width, then the facts under it, then the route. The route does not change: it was one column already. The three pictures at the foot go two to a line. Press **Phone** on the frame above.

## Related

- [Facts](/components/facts/), [Figure](/components/figure/) and [Gallery](/components/gallery/): the top of the page and the pictures at its foot.
- [Steps](/components/steps/): numbered things done in an order, with no travelling between them.
- [Timeline](/components/timeline/): things that happened at a time, such as the jobs on a [resume](/patterns/resume/).
- [A post](/patterns/post/): the shape for one day of a trip told at length.
