---
title: A short
summary: One group in the middle of the window, as tall as the window allows, and no sidebar.
group: Watching
order: 22
icon: phone
---

::: page "a short" 900
{{skip}}
{{bar Shorts}}
<main id="main">
<div class="sw-wrap sw-section">
<div class="sw-short">
<div class="sw-player sw-player-short">
<img src="/assets/photos/alley.jpg" alt="A narrow cobbled alley between an ochre wall and a red one" width="1600" height="1067">
<button type="button" class="sw-player-play" aria-label="Play: One question before you rent">{{icon start}}</button>
<span class="sw-player-length">0:31</span>
</div>
<div class="sw-short-says">
{{crumbs Home / Shorts / One question before you rent}}
<p class="sw-tags"><span class="sw-tag">{{icon phone}}Short</span><span class="sw-tag">31 sec</span></p>
<h1 class="sw-h1">One question before you rent</h1>
<p class="sw-ui sw-quiet">Eleven viewings taught one thing: ask who lived there last, and why they left.</p>
<p class="sw-byline"><a href="#main"><span class="sw-face sw-face-sm"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><b>Swarnil</b></a><time datetime="2026-11-12">12 Nov 2026</time></p>
<div class="sw-share"><button class="sw-btn sw-btn-sm" type="button" data-sw-copy="https://example.com/shorts/one-question">{{icon link 16}}<span>Copy the link</span></button><a class="sw-btn sw-btn-sm sw-btn-icon" href="#main" aria-label="Share on X">{{brand x 16}}</a><a class="sw-btn sw-btn-sm sw-btn-icon" href="#main" aria-label="Share on WhatsApp">{{brand whatsapp 16}}</a><a class="sw-btn sw-btn-sm" href="#main">{{brand youtube 16}}Watch on YouTube</a></div>
<nav class="sw-pager" aria-label="The short before and the short after"><a href="#main" rel="prev"><small>Before</small><b>Run the hot tap</b></a><a href="#main" rel="next"><small>Next</small><b>The window you were not shown</b></a></nav>
</div>
</div>
</div>
<section class="sw-wrap sw-section" aria-label="More shorts">
<div class="sw-head">{{icon phone}}<h2 class="sw-head-title">More shorts</h2><a class="sw-more" href="#main">All shorts{{icon right 16}}</a></div>
<ul class="sw-strip sw-strip-tall" tabindex="0" aria-label="Six more shorts">
<li><a href="#main"><img src="/assets/photos/street-laundry.jpg" alt="Washing hung on lines across a street between red houses" width="1600" height="1067" loading="lazy"><b>Run the hot tap</b><small>0:24</small></a></li>
<li><a href="#main"><img src="/assets/photos/canal-evening.jpg" alt="A canal at dusk between two rows of houses" width="1600" height="1067" loading="lazy"><b>The window you were not shown</b><small>0:40</small></a></li>
<li><a href="#main"><img src="/assets/photos/coffee-brew.jpg" alt="Coffee dripping through a paper filter into a glass jug" width="1600" height="1067" loading="lazy"><b>Four minutes that are not for the laptop</b><small>0:29</small></a></li>
<li><a href="#main"><img src="/assets/photos/city-bench.jpg" alt="A person on a bench looking across the water at a city skyline" width="1600" height="1200" loading="lazy"><b>Sit down before you press record</b><small>0:35</small></a></li>
<li><a href="#main"><img src="/assets/photos/harbour-boat.jpg" alt="A wooden sailing boat moored in a harbour" width="1600" height="1067" loading="lazy"><b>One boat, one take</b><small>0:18</small></a></li>
<li><a href="#main"><img src="/assets/photos/hands-camera.jpg" alt="Two hands holding a small camera" width="1600" height="813" loading="lazy"><b>What is in the bag</b><small>0:52</small></a></li>
</ul>
</section>
</main>
{{foot short}}
:::

## What the page holds

1. **The frame**, in the middle of the window and as tall as the window allows: a [short](/components/short/), which is the player turned upright.
2. **Its words beside it**, centred with it as one group: the trail, the kind, the title, one or two lines, the [byline](/components/byline/).
3. **Pass it on, or go on**: a small [share](/components/share/) row, then the short before and the one after, by name.
4. **Below the window, more shorts** in [one row](/components/follow/). It is under the fold on purpose.

There is no sidebar and no advert. The frame takes the whole window, and anything beside or above it would be the first thing seen.

::: shape short

The frame's height comes from the window: `--sw-short-height` is what is left under the bar, between twenty-six and forty-four rem, and its width follows. Nothing on the page sets either by hand.

```html
<div class="sw-short">
  <div class="sw-player sw-player-short">…</div>
  <div class="sw-short-says">trail, title, line, byline, share, pager</div>
</div>
```

## Rules

::: do
<nav class="sw-pager ds-fit-sm" aria-label="Example"><a href="#rules" rel="prev"><small>Before</small><b>Run the hot tap</b></a><a href="#rules" rel="next"><small>Next</small><b>The window you were not shown</b></a></nav>
---
Before and next as two links under the words, each with the name of where it goes.
:::
::: dont
<p class="sw-btns"><button class="sw-btn sw-btn-icon" type="button" aria-label="Before">{{icon arrow-up}}</button><button class="sw-btn sw-btn-icon" type="button" aria-label="Next">{{icon arrow-down}}</button><button class="sw-btn sw-btn-icon" type="button" aria-label="Like">{{icon heart}}</button><button class="sw-btn sw-btn-icon" type="button" aria-label="Share">{{icon share}}</button></p>
---
A column of round buttons with no words, floating over the picture or beside it.
:::
::: do
{{art short-group}}
---
One group, centred: the frame and its words side by side, the same air on both sides.
:::
::: dont
{{art short-rail}}
---
A sidebar of other shorts, adverts or widgets. It turns the short back into a small picture in a web page.
:::
::: do
The trail at the top of the words, directly above the title.
:::
::: dont
The trail alone in the top corner of the window, a hand's width from everything it describes.
:::
::: do
{{art shorts-row}}
---
More shorts in one row under the window.
:::
::: dont
{{art shorts-wall}}
---
A grid of upright pictures that fills three screens. A page of them is a wall.
:::

## On a phone

One column, in the order of the markup: the bar, the frame centred and as tall as the window allows, then the words, the share row and the two links. More shorts stay in one row, two in view and the edge of a third. Press **Phone** on the frame above and check that the frame is there: an upright frame in a column that is sized by what it holds is the easiest thing on a site to lose.

## Related

- [The videos page](/patterns/videos/), where shorts have a row of their own.
- [A video](/patterns/video/): the wide one, with chapters and a different shape.
- [Short](/components/short/), [player](/components/player/), [pager](/components/pager/), [follow](/components/follow/) for the row.
