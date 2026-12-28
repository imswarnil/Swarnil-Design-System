---
title: Carousel
summary: A row of things you move sideways. It stops on every one and says where you are.
group: Media
order: 130
css: carousel
icon: strip
---

::: example
<div class="sw-carousel" data-sw-carousel style="width:min(100%,34rem)">
<ul class="sw-carousel-track" tabindex="0" aria-label="Five pictures from the coast">
<li><img src="/assets/photos/coast-cliffs.jpg" alt="Green cliffs falling to the sea in evening light" width="1600" height="1067"></li>
<li><img src="/assets/photos/santorini.jpg" alt="White houses and a windmill on a hillside above the sea" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/harbour-boat.jpg" alt="A wooden sailing boat moored in a harbour" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/mountain-road.jpg" alt="A road curving round a cliff above a green valley" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/valley.jpg" alt="A river valley with pines and granite cliffs" width="1600" height="1067" loading="lazy"></li>
</ul>
<p class="sw-carousel-bar"><button type="button" data-sw-before aria-label="The one before">{{icon left}}</button><span class="sw-carousel-count" aria-live="polite">1 / 5</span><button type="button" data-sw-next aria-label="The next one">{{icon right}}</button></p>
</div>
:::

## When to use it

- For more pictures of one thing than a [gallery](/components/gallery/) can hold: a project's screens, the days of a trip.
- For a shelf of things of one kind on a page that has several shelves: the videos of a series, more shorts.

If the reader must see all of them, do not hide four of five off the edge. Use a gallery or a list. A carousel is for "there is more of this if you want it".

It never moves by itself. A row that drifts is a [marquee](/components/marquee/), and that is for things nobody has to read.

## How it works

The row is a list that scrolls sideways, and the browser does the rest: it stops on every item, so a hard flick cannot skip three, and it takes a finger, a trackpad, the arrow keys or a wheel.

The buttons and the count are extras. They stay hidden until the script has put itself in charge of them, so there is never a button that does nothing.

```html
<div class="sw-carousel" data-sw-carousel>
	<ul class="sw-carousel-track" tabindex="0" aria-label="Five pictures from the coast">
		<li>…</li>
	</ul>
	<p class="sw-carousel-bar">
		<button type="button" data-sw-before aria-label="The one before">…</button>
		<span class="sw-carousel-count" aria-live="polite">1 / 5</span>
		<button type="button" data-sw-next aria-label="The next one">…</button>
	</p>
</div>
```

## More than one in view

`sw-carousel-2`, `-3` and `-4` show up to that many at once. The carousel measures itself and not the window, so in a narrow column it shows fewer, and on a phone it shows one. The count is then of stops, not of items: five cards three at a time is three stops.

::: example
<div class="sw-carousel sw-carousel-3" data-sw-carousel style="width:100%">
<ul class="sw-carousel-track" tabindex="0" aria-label="Five posts about moving">
<li><a class="sw-card" href="#more-than-one-in-view"><span class="sw-card-pic"><img src="/assets/photos/canal-town.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">A flat in two weeks</span><span class="sw-card-notes"><span>Writing</span><span>6 min</span></span></span></a></li>
<li><a class="sw-card" href="#more-than-one-in-view"><span class="sw-card-pic"><img src="/assets/photos/desk-coffee.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">The first month, in receipts</span><span class="sw-card-notes"><span>Writing</span><span>4 min</span></span></span></a></li>
<li><a class="sw-card" href="#more-than-one-in-view"><span class="sw-card-pic"><img src="/assets/photos/city-bench.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">What nobody says about winter</span><span class="sw-card-notes"><span>Writing</span><span>5 min</span></span></span></a></li>
<li><a class="sw-card" href="#more-than-one-in-view"><span class="sw-card-pic"><img src="/assets/photos/street-laundry.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">Learning the street by its laundry</span><span class="sw-card-notes"><span>Writing</span><span>3 min</span></span></span></a></li>
<li><a class="sw-card" href="#more-than-one-in-view"><span class="sw-card-pic"><img src="/assets/photos/coffee-brew.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">Coffee before code</span><span class="sw-card-notes"><span>Video</span><span>12:40</span></span></span></a></li>
</ul>
<p class="sw-carousel-bar sw-carousel-bar-end"><button type="button" data-sw-before aria-label="The ones before">{{icon left}}</button><span class="sw-carousel-count" aria-live="polite">1 / 3</span><button type="button" data-sw-next aria-label="The next ones">{{icon right}}</button></p>
</div>
:::

## A little of the next

`sw-carousel-peek` lets the edge of the next item show. That edge says "there is more" better than any arrow, and it is the form to use on a phone.

::: example
<div class="sw-carousel sw-carousel-2 sw-carousel-peek" data-sw-carousel style="width:min(100%,34rem)">
<ul class="sw-carousel-track" tabindex="0" aria-label="Four desks">
<li><img src="/assets/photos/desk-cafe.jpg" alt="A laptop on a wooden table in a cafe with white tiled walls" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/desk-minimal.jpg" alt="A closed laptop with a pair of glasses and a mouse on a wooden desk" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/desk-hands.jpg" alt="Someone typing on a laptop at a wooden table, seen over the shoulder" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/desk-notebook.jpg" alt="A laptop, an open notebook and a small camera on a wooden table, from above" width="1600" height="1067" loading="lazy"></li>
</ul>
<p class="sw-carousel-bar"><button type="button" data-sw-before aria-label="The one before">{{icon left}}</button><span class="sw-carousel-count" aria-live="polite">1 / 3</span><button type="button" data-sw-next aria-label="The next one">{{icon right}}</button></p>
</div>
:::

## States

At the first item the "before" button is faint and cannot be pressed; at the last, "next" is. The count changes as the row moves, however it was moved. The buttons answer with the soft ground one step deeper, as every round button does.

::: do
Say where the reader is: `2 / 5`. A number is read in a glance and it says how much is left.
:::
::: dont
A row of small dots under the pictures. Five dots tell you less than "2 / 5", they are too small to press, and this system has no dot.
:::

## Words

- The buttons are named for what they bring: "The one before", "The next one".
- The track has an `aria-label` that says what is in the row: "Five pictures from the coast".
- The count is two numbers and a slash.

## Accessibility

- The track takes focus (`tabindex="0"`), so the arrow keys scroll it. The buttons are real buttons.
- The count is a live region, so a screen reader hears "2 of 5" after a move and not before.
- Nothing is cut off: the ring of a focused card is given room inside the track.
- Without the script the bar is not shown, and the row still scrolls.
- It does not move by itself, so there is nothing to pause.
