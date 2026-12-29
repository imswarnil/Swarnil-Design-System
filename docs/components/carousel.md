---
title: Carousel
summary: A row of things you move sideways. It stops on every one and says where you are.
group: Media
order: 130
css: carousel
icon: strip
---

::: example
<div class="sw-carousel sw-carousel-2 sw-carousel-peek" data-sw-carousel style="width:min(100%,36rem)">
<ul class="sw-carousel-track" tabindex="0" aria-label="Five pictures from the coast">
<li><img src="/assets/photos/coast-cliffs.jpg" alt="Green cliffs falling to the sea in evening light" width="1600" height="1067"></li>
<li><img src="/assets/photos/santorini.jpg" alt="White houses and a windmill on a hillside above the sea" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/harbour-boat.jpg" alt="A wooden sailing boat moored in a harbour" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/mountain-road.jpg" alt="A road curving round a cliff above a green valley" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/valley.jpg" alt="A river valley with pines and granite cliffs" width="1600" height="1067" loading="lazy"></li>
</ul>
<p class="sw-carousel-bar"><button type="button" data-sw-before aria-label="The ones before">{{icon left}}</button><span class="sw-carousel-count" aria-live="polite">1 / 4</span><button type="button" data-sw-next aria-label="The next ones">{{icon right}}</button></p>
</div>
:::

For "there is more of this if you want it": more pictures of one thing than a [gallery](/components/gallery/) can hold, or a shelf of one kind on a page that has several. It never moves by itself. A row that drifts is a [marquee](/components/marquee/).

## What it is made of

::: anatomy
<div class="sw-carousel" data-sw-carousel style="width:min(100%,26rem)">
<ul class="sw-carousel-track" tabindex="0" aria-label="Three desks">
<li><img src="/assets/photos/desk-cafe.jpg" alt="A laptop on a wooden table in a cafe with white tiled walls" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/desk-minimal.jpg" alt="A closed laptop with a pair of glasses and a mouse on a wooden desk" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/desk-hands.jpg" alt="Someone typing on a laptop at a wooden table, seen over the shoulder" width="1600" height="1067" loading="lazy"></li>
</ul>
<p class="sw-carousel-bar"><button type="button" data-sw-before aria-label="The one before">{{icon left}}</button><span class="sw-carousel-count" aria-live="polite">1 / 3</span><button type="button" data-sw-next aria-label="The next one">{{icon right}}</button></p>
</div>
---
.sw-carousel-track | The track | A list that scrolls sideways. The browser stops it on every item, so a hard flick cannot skip three. It takes a finger, a trackpad, the arrow keys or a wheel | top
[data-sw-before] | Before | Faint at the first item, where it cannot be pressed | left
.sw-carousel-count | The count | Two numbers and a slash. It changes as the row moves, however it was moved | bottom
[data-sw-next] | Next | Faint at the last item | right
:::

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

The buttons and the count are extras. They stay hidden until the script has put itself in charge of them, so there is never a button that does nothing. Without the script the row still scrolls.

## One at a time, or a little of the next

::: example two
<div><div class="sw-carousel" data-sw-carousel>
<ul class="sw-carousel-track" tabindex="0" aria-label="Three streets">
<li><img src="/assets/photos/alley.jpg" alt="A narrow cobbled alley between an ochre wall and a red one" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/street-laundry.jpg" alt="Washing hung on lines across a street between red houses" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/canal-town.jpg" alt="A canal with small boats moored under old gabled houses" width="1600" height="1067" loading="lazy"></li>
</ul>
<p class="sw-carousel-bar"><button type="button" data-sw-before aria-label="The one before">{{icon left}}</button><span class="sw-carousel-count" aria-live="polite">1 / 3</span><button type="button" data-sw-next aria-label="The next one">{{icon right}}</button></p>
</div><p class="sw-small"><b>sw-carousel.</b> One in view, each given the whole width</p></div>
<div><div class="sw-carousel sw-carousel-peek" data-sw-carousel>
<ul class="sw-carousel-track" tabindex="0" aria-label="Three desks">
<li><img src="/assets/photos/desk-coffee.jpg" alt="A laptop, a notebook, a phone and a cup of coffee on a wooden desk" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/desk-notebook.jpg" alt="A laptop, an open notebook and a small camera on a wooden table, from above" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/desk-hands.jpg" alt="Someone typing on a laptop at a wooden table, seen over the shoulder" width="1600" height="1067" loading="lazy"></li>
</ul>
<p class="sw-carousel-bar"><button type="button" data-sw-before aria-label="The one before">{{icon left}}</button><span class="sw-carousel-count" aria-live="polite">1 / 3</span><button type="button" data-sw-next aria-label="The next one">{{icon right}}</button></p>
</div><p class="sw-small"><b>sw-carousel-peek.</b> The edge of the next one shows. That edge says "there is more" better than any arrow, and it is the form to use on a phone</p></div>
:::

## A shelf on a page

`sw-carousel-2`, `-3` and `-4` show up to that many at once. The carousel measures itself and not the window, so in a narrow column it shows fewer, and on a phone it shows one. The count is then of stops, not of items: five cards three at a time is three stops. `sw-carousel-bar-end` puts the bar at the far end.

::: example column
<section class="sw-stack sw-stack-4">
<div class="sw-head sw-head-sm">{{icon pen}}<h3 class="sw-head-title">More about moving</h3><span class="sw-head-says">Five posts</span></div>
<div class="sw-carousel sw-carousel-3" data-sw-carousel>
<ul class="sw-carousel-track" tabindex="0" aria-label="Five posts about moving">
<li><a class="sw-card" href="#top"><span class="sw-card-pic"><img src="/assets/photos/canal-town.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">A flat in two weeks</span><span class="sw-card-notes"><span>Writing</span><span>6 min</span></span></span></a></li>
<li><a class="sw-card" href="#top"><span class="sw-card-pic"><img src="/assets/photos/desk-coffee.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">The first month, in receipts</span><span class="sw-card-notes"><span>Writing</span><span>4 min</span></span></span></a></li>
<li><a class="sw-card" href="#top"><span class="sw-card-pic"><img src="/assets/photos/city-bench.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">What nobody says about winter</span><span class="sw-card-notes"><span>Writing</span><span>5 min</span></span></span></a></li>
<li><a class="sw-card" href="#top"><span class="sw-card-pic"><img src="/assets/photos/street-laundry.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">Learning the street by its laundry</span><span class="sw-card-notes"><span>Writing</span><span>3 min</span></span></span></a></li>
<li><a class="sw-card" href="#top"><span class="sw-card-pic"><img src="/assets/photos/coffee-brew.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">Coffee before code</span><span class="sw-card-notes"><span>Video</span><span>12:40</span></span></span></a></li>
</ul>
<p class="sw-carousel-bar sw-carousel-bar-end"><button type="button" data-sw-before aria-label="The ones before">{{icon left}}</button><span class="sw-carousel-count" aria-live="polite">1 / 3</span><button type="button" data-sw-next aria-label="The next ones">{{icon right}}</button></p>
</div>
</section>
:::

## With the pictures underneath

When the pictures are the point (a project, a product), say so: `sw-carousel-thumbs` is a strip of small pictures under the large one. The one being shown is at full strength with a line under it, the others are dimmed. Each is a link to its picture, so pressing it brings that picture in. The arrows and the count stand at the far end of the same line. Nothing is laid over the photograph.

::: example
<div class="sw-carousel" data-sw-carousel style="width:min(100%,36rem)">
<ul class="sw-carousel-track" tabindex="0" aria-label="Four pictures of the desk">
<li id="cr-pic-1"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook open beside a laptop on a wooden desk" width="1600" height="1067"></li>
<li id="cr-pic-2"><img src="/assets/photos/desk-hands.jpg" alt="A person typing on a laptop at a wooden table" width="1600" height="1067" loading="lazy"></li>
<li id="cr-pic-3"><img src="/assets/photos/desk-coffee.jpg" alt="A laptop open beside a cup of coffee" width="1600" height="1067" loading="lazy"></li>
<li id="cr-pic-4"><img src="/assets/photos/desk-minimal.jpg" alt="A closed laptop and a pair of glasses on a wooden desk" width="1600" height="1067" loading="lazy"></li>
</ul>
<ul class="sw-carousel-thumbs" aria-label="Go to a picture">
<li><a href="#cr-pic-1" aria-label="Picture 1, the notebook"><img src="/assets/photos/desk-notebook.jpg" alt="" width="1600" height="1067" loading="lazy"></a></li>
<li><a href="#cr-pic-2" aria-label="Picture 2, typing"><img src="/assets/photos/desk-hands.jpg" alt="" width="1600" height="1067" loading="lazy"></a></li>
<li><a href="#cr-pic-3" aria-label="Picture 3, the desk with coffee"><img src="/assets/photos/desk-coffee.jpg" alt="" width="1600" height="1067" loading="lazy"></a></li>
<li><a href="#cr-pic-4" aria-label="Picture 4, the laptop closed"><img src="/assets/photos/desk-minimal.jpg" alt="" width="1600" height="1067" loading="lazy"></a></li>
</ul>
<p class="sw-carousel-bar"><button type="button" data-sw-before aria-label="The one before">{{icon left}}</button><span class="sw-carousel-count" aria-live="polite">1 / 4</span><button type="button" data-sw-next aria-label="The next one">{{icon right}}</button></p>
</div>
:::

```html
<div class="sw-carousel" data-sw-carousel>
  <ul class="sw-carousel-track" tabindex="0" aria-label="Four pictures of the desk">
    <li id="pic-1"><img src="one.jpg" alt="A notebook open beside a laptop" width="1600" height="1067"></li>
    <li id="pic-2">…</li>
  </ul>
  <ul class="sw-carousel-thumbs" aria-label="Go to a picture">
    <li><a href="#pic-1" aria-label="Picture 1, the notebook"><img src="one-small.jpg" alt="" width="160" height="107"></a></li>
    <li><a href="#pic-2" aria-label="Picture 2, typing">…</a></li>
  </ul>
  <p class="sw-carousel-bar">…</p>
</div>
```

- Each large picture has an `id`, and each small one is a link to it. That is all the wiring there is, and it works with no script.
- The small picture's `alt` is empty and the link carries the name: "Picture 2, typing".
- Up to eight. With more than eight the strip is a second thing to scroll, and a [gallery](/components/gallery/) is the better part.
- The strip marks the picture being shown where the browser can follow the track by itself. Where it cannot, and with less motion asked for, every small picture is dimmed alike until it is pointed at, and the count still says where you are.

## Rules

::: do
<p class="sw-carousel-bar" style="display:flex;width:100%"><span class="sw-btn sw-btn-sm sw-btn-icon">{{icon left}}</span><span class="sw-carousel-count">2 / 5</span><span class="sw-btn sw-btn-sm sw-btn-icon">{{icon right}}</span></p>
---
Say where the reader is: a number is read in a glance and it says how much is left.
:::
::: dont
<p style="display:flex;justify-content:center;gap:.375rem;width:100%"><i style="width:.375rem;height:.375rem;border-radius:50%;background:var(--sw-soft-2)"></i><i style="width:.375rem;height:.375rem;border-radius:50%;background:var(--sw-ink)"></i><i style="width:.375rem;height:.375rem;border-radius:50%;background:var(--sw-soft-2)"></i><i style="width:.375rem;height:.375rem;border-radius:50%;background:var(--sw-soft-2)"></i><i style="width:.375rem;height:.375rem;border-radius:50%;background:var(--sw-soft-2)"></i></p>
---
A row of small dots. Five dots tell you less than "2 / 5", they are too small to press, and this system has no dot.
:::

- If the reader must see all of them, do not hide four of five off the edge. Use a gallery or a list.
- It does not move by itself, so there is nothing to pause.
- The buttons are named for what they bring: "The one before", "The next one".
- The track has an `aria-label` that says what is in the row: "Five pictures from the coast".

## Accessibility

- The track takes focus (`tabindex="0"`), so the arrow keys scroll it. The buttons are real buttons.
- The count is a live region, so a screen reader hears "2 of 5" after a move and not before.
- Nothing is cut off: the ring of a focused card is given room inside the track.
- Without the script the bar is not shown, and the row still scrolls.

## Related

[Gallery](/components/gallery/), [Lightbox](/components/lightbox/), [Marquee](/components/marquee/), [Card](/components/card/). On a page: [a project](/patterns/project/) and [a product](/patterns/shop/).
