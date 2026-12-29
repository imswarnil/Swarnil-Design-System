---
title: Travel and a trip
summary: The page that lists every trip, and one trip written up. The picture beside the facts, then the route as numbered stops joined by one line.
group: Reading
order: 35
icon: plane
css: trip
---

::: page "the travel page" 1160
{{skip}}
{{bar Travel}}
<main id="main" class="sw-wrap sw-section sw-stack sw-stack-7">
<header class="sw-stack sw-stack-3">
<div class="sw-topline">{{crumbs Home / Travel}}<nav class="sw-tabs sw-tabs-run" aria-label="Kinds of travel page"><a href="#main" aria-current="page">Trips</a><a href="#main">Posts</a><a href="#main">Places</a></nav></div>
<h1 class="sw-h1">Travel</h1>
<p class="sw-lead">Trips written up part by part: the plan, each day, and what it took.</p>
</header>
<dl class="sw-stats sw-stats-ruled">
<div class="sw-stat sw-stat-with"><span class="sw-tile">{{icon plane}}</span><dt class="sw-stat-label">Trips written up</dt><dd class="sw-stat-num">2</dd></div>
<div class="sw-stat sw-stat-with"><span class="sw-tile">{{icon globe}}</span><dt class="sw-stat-label">Countries</dt><dd class="sw-stat-num">3</dd></div>
<div class="sw-stat sw-stat-with"><span class="sw-tile">{{icon date}}</span><dt class="sw-stat-label">Days on the road</dt><dd class="sw-stat-num">11</dd></div>
<div class="sw-stat sw-stat-with"><span class="sw-tile">{{icon pin}}</span><dt class="sw-stat-label">The last one, 2026</dt><dd class="sw-stat-num">June</dd></div>
</dl>
<section>
<div class="sw-head">{{icon plane}}<h2 class="sw-head-title">Trips</h2><span class="sw-head-says">Newest first</span></div>
<ul class="sw-trips">
<li><a class="sw-card sw-card-side" href="#main"><span class="sw-card-pic"><img src="/assets/photos/mountain-road.jpg" alt="A road winding up into mountains" width="1600" height="1067"></span><div><p class="sw-tags"><span class="sw-tag sw-tag-line">Planned</span><span class="sw-tag">The mountains</span><span class="sw-tag">February 2027</span></p><span class="sw-card-name">The pass, before it closes</span><span class="sw-card-line">Five days and one road. The plan, before it happens.</span><span class="sw-card-notes"><span>5 days</span><span>By bus and on foot</span></span><ol class="sw-trip-stops" aria-label="Stops"><li>The valley</li><li>The pass</li><li>The lake</li></ol></div></a></li>
<li><a class="sw-card sw-card-side" href="#main"><span class="sw-card-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="Cliffs dropping into the sea, a road cut along them" width="1600" height="1068" loading="lazy"></span><div><p class="sw-tags"><span class="sw-tag">The south coast</span><span class="sw-tag">June 2026</span></p><span class="sw-card-name">The coast, slowly</span><span class="sw-card-line">Four days, three towns, and no car. What it was like and what it took.</span><span class="sw-card-notes"><span>4 days</span><span>By train, boat and bus</span></span><ol class="sw-trip-stops" aria-label="Stops"><li>The city</li><li>The first town</li><li>The second town</li><li>The village</li></ol></div></a></li>
<li><a class="sw-card sw-card-side" href="#main"><span class="sw-card-pic"><img src="/assets/photos/canal-evening.jpg" alt="A canal at dusk with lights on the water" width="1600" height="1067" loading="lazy"></span><div><p class="sw-tags"><span class="sw-tag">The north</span><span class="sw-tag">October 2025</span></p><span class="sw-card-name">Two cities by night train</span><span class="sw-card-line">Seven days with one bag, and the canal at the right hour.</span><span class="sw-card-notes"><span>7 days</span><span>By night train</span></span><ol class="sw-trip-stops" aria-label="Stops"><li>The port</li><li>The old town</li></ol></div></a></li>
</ul>
</section>
<section>
<div class="sw-head sw-head-sm">{{icon pen}}<h2 class="sw-head-title">Posts from the road</h2><a class="sw-more" href="#main">All posts{{icon right 16}}</a></div>
<ul class="sw-rows">
<li><a class="sw-row" href="#main"><span class="sw-row-pic"><img src="/assets/photos/harbour-boat.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-row-text"><span class="sw-row-name">What four days on the coast cost</span><span class="sw-row-line">Every ticket and every lunch. The boat was the cheap part.</span></span><span class="sw-row-end">9 Jun 2026</span></a></li>
<li><a class="sw-row" href="#main"><span class="sw-row-pic"><img src="/assets/photos/street-laundry.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-row-text"><span class="sw-row-name">One bag for seven days</span><span class="sw-row-line">What went in it, and the one thing that came back unused.</span></span><span class="sw-row-end">2 Nov 2025</span></a></li>
</ul>
</section>
{{share}}
</main>
{{foot}}
:::

## What the travel page holds

1. **A short top**: where you are, the kinds of travel page as tabs on the same line, the title and one line.
2. **A few true numbers** in a ruled row: trips, countries, days, and when the last one was.
3. **Every trip as a card**, the picture beside the words: where, when, its name, one line, how long and how, and its stops said on one line.
4. **Posts from the road** as rows, then the share row.

It has no map and no sidebar. A trip that has not happened yet is in the same list, first, with "Planned" beside its place.

## A trip in a card

`sw-trips` stacks the cards. Each is a [card](/components/card/) with `sw-card-side`, and `sw-trip-stops` is the route on one line: an ordered list that numbers itself the way the route on the trip's own page does.

::: example column
<ul class="sw-trips">
<li><a class="sw-card sw-card-side" href="#a-trip-in-a-card"><span class="sw-card-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="Cliffs dropping into the sea" width="1600" height="1068" loading="lazy"></span><div><p class="sw-tags"><span class="sw-tag">The south coast</span><span class="sw-tag">June 2026</span></p><span class="sw-card-name">The coast, slowly</span><span class="sw-card-line">Four days, three towns, and no car.</span><span class="sw-card-notes"><span>4 days</span><span>By train, boat and bus</span></span><ol class="sw-trip-stops" aria-label="Stops"><li>The city</li><li>The first town</li><li>The village</li></ol></div></a></li>
</ul>
:::

::: do
<ol class="sw-trip-stops"><li>The city</li><li>The first town</li><li>The village</li></ol>
---
The stops in the order they happened, numbered by the list.
:::
::: dont
<p class="sw-tags"><span class="sw-tag">{{icon plane}}Flight</span><span class="sw-tag">{{icon bed}}Hotel</span><span class="sw-tag">{{icon coffee}}Food</span><span class="sw-tag">{{icon camera}}Photos</span></p>
---
A row of icons for what every trip has. It says nothing about this one.
:::

## One trip

::: page "a trip" 1240
{{skip}}
{{bar Travel}}
<main id="main" class="sw-wrap sw-section sw-stack sw-stack-7">
<header class="sw-stack sw-stack-3">
{{crumbs Home / Travel / The coast, slowly}}
<h1 class="sw-h1">The coast, slowly</h1>
<p class="sw-lead">Four days, three towns, and no car. What it was like and what it took.</p>
</header>
<div class="sw-trip">
<figure class="sw-trip-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="Cliffs dropping into the sea, a road cut along them" width="1600" height="1068"></figure>
<div class="sw-trip-facts">
<dl class="sw-facts"><div><dt>{{icon pin 14}}Where</dt><dd>The south coast</dd></div><div><dt>{{icon date 14}}When</dt><dd>Early June</dd></div><div><dt>{{icon clock 14}}How long</dt><dd>4 days</dd></div><div><dt>{{icon route 14}}Stops</dt><dd>4</dd></div><div><dt>{{icon train 14}}Got around by</dt><dd>Train, boat and bus</dd></div><div><dt>{{icon bed 14}}Slept in</dt><dd>Three rooms, one each town</dd></div></dl>
<p class="sw-small sw-quiet">Went alone, with one bag, in the week before the season starts.</p>
</div>
</div>
<div class="sw-trip">
<section class="sw-stack sw-stack-4">
<div class="sw-head sw-head-sm">{{icon route}}<h2 class="sw-head-title">The route</h2><span class="sw-head-says">In the order it happened</span></div>
<ol class="sw-route">
<li><p class="sw-route-place">The city<small>Day 1, morning</small></p><p class="sw-route-says">Arrive, leave the bag at the station, and walk the old streets until the first train south. Coffee standing up.</p><p class="sw-route-leg">{{icon train}}Train to the first town, 1 h 10 min</p></li>
<li aria-current="step"><p class="sw-route-place">The first town<small>Days 1 and 2</small></p><p class="sw-route-says">Two nights above the harbour. The path along the cliffs starts behind the church and takes a morning.</p><p class="sw-route-leg">{{icon compass}}Boat to the second town, 25 min</p></li>
<li><p class="sw-route-place">The second town<small>Day 3</small></p><p class="sw-route-says">Smaller, steeper and quieter. One street, a beach, and the best lunch of the four days.</p><p class="sw-route-leg">{{icon mile}}Bus up to the village, 40 min</p></li>
<li><p class="sw-route-place">The village on the hill<small>Day 4</small></p><p class="sw-route-says">A garden at the edge of the cliff, and the last bus back down at five.</p></li>
</ol>
</section>
<section class="sw-stack sw-stack-4">
<div class="sw-head sw-head-sm">{{icon wallet}}<h2 class="sw-head-title">What it took</h2><span class="sw-head-says">For one, in euros</span></div>
<dl class="sw-facts"><div><dt>{{icon train 14}}Train, boat and bus</dt><dd>58</dd></div><div><dt>{{icon bed 14}}Three nights</dt><dd>186</dd></div><div><dt>{{icon coffee 14}}Food and coffee</dt><dd>104</dd></div><div><dt>{{icon tag 14}}Everything else</dt><dd>12</dd></div><div><dt><b class="sw-strong">In all</b></dt><dd>360</dd></div></dl>
<p class="sw-small sw-quiet">What I paid, with a bed in the middle of each town. A year later it will be more.</p>
</section>
</div>
<figure class="sw-gallery sw-gallery-3"><ul><li><img src="/assets/photos/harbour-boat.jpg" alt="A small boat tied up in a harbour" width="1600" height="1067" loading="lazy"></li><li><img src="/assets/photos/street-laundry.jpg" alt="Washing hung across a narrow street" width="1600" height="1067" loading="lazy"></li><li><img src="/assets/photos/santorini.jpg" alt="White houses stepping down a hillside to the sea" width="1600" height="990" loading="lazy"></li></ul></figure>
<nav class="sw-pager" aria-label="The trip before and the one after"><a href="#main" rel="prev"><small>The trip before</small><b>Two cities by night train</b></a><a href="#main" rel="next"><small>Planned</small><b>The pass, before it closes</b></a></nav>
{{share}}
</main>
{{foot short}}
:::

1. **The picture beside the facts.** One picture, three by two. Six facts at most, each with the icon that says what kind of fact it is.
2. **The route**: an ordered list. Each stop has its number, the place, when, and two or three sentences. Between two stops a small line says how you travelled and how long it took.
3. **What it took, beside the route**: the money as a short list that adds up, and one line of small print that says what it includes. It is the same two columns as the picture and the facts, so nothing hangs beside the route.
4. **A few pictures**, the trip before and the one after, and the share row.

Nothing is laid over the picture. The title is above it and the facts are beside it.

## The route

::: example column
<ol class="sw-route ds-fit-md">
<li><p class="sw-route-place">The city<small>Day 1</small></p><p class="sw-route-says">Arrive, and take the first train south.</p><p class="sw-route-leg">{{icon train}}Train, 1 h 10 min</p></li>
<li aria-current="step"><p class="sw-route-place">The first town<small>Days 1 and 2</small></p><p class="sw-route-says">Two nights above the harbour.</p><p class="sw-route-leg">{{icon compass}}Boat, 25 min</p></li>
<li><p class="sw-route-place">The second town<small>Day 3</small></p><p class="sw-route-says">One street and a beach.</p></li>
</ol>
:::

- The list counts its own stops, so one can be added in the middle without renumbering.
- One line joins each number to the next. The last stop has none.
- A stop in ink (`aria-current`) is the one this page is about, or where the traveller is now.

::: do
Stops numbered in the order they happened, with how you got from each to the next said beside the line that joins them.
:::
::: dont
A timeline with a year in outlined type behind it, or a card for each day with the same picture cut to a different shape.
:::

## On a phone

On the travel page the numbers go two to a line, and each card is its picture, then its words, with the stops wrapping. On a trip the picture comes first at the full width, then the facts, then the route, which was one column already. Press **Phone** on either frame above.

## Related

- [Facts](/components/facts/), [Stat](/components/stat/) and [Card](/components/card/): the parts both pages are built from.
- [Steps](/components/steps/): numbered things done in an order, with no travelling between them.
- [A post](/patterns/post/): the shape for one day of a trip told at length.
