---
title: Follow
summary: Where else this person is. A bar with a mark, a name, one line and one button, and a row of the pictures posted there.
group: Page furniture
order: 152
css: follow
icon: bell
---

::: example column
<aside class="sw-follow sw-follow-lg" aria-label="The channel on YouTube" style="width: 100%">
<span class="sw-tile sw-tile-lg">{{brand youtube 24}}</span>
<div class="sw-follow-text">
<p class="sw-follow-name">The channel<small>@swarnil</small></p>
<p class="sw-follow-line">Everything on this site that moves goes out on YouTube first. Subscribe there and the next one finds you.</p>
</div>
<a class="sw-btn sw-btn-ink" href="#the-bar">{{icon bell 16}}Subscribe</a>
</aside>
:::

## When to use it

- Once on a page that is about videos, or on the first page: the one place a reader can keep up from.
- Beside a video, in the sidebar, as the last thing in it.
- The row, when pictures are posted somewhere else and a few of them are worth showing here.

It is not a list of every network. That is a line of links in the [footer](/components/footer/).

## The bar

`sw-follow` is four things in one line on the soft ground.

1. **A mark**: the place's own, in a [tile](/components/tile/). Or the person's [face](/components/face/).
2. **The name**, `sw-follow-name`, with the handle after it in a `<small>`.
3. **One line**, `sw-follow-line`: what goes out there and how often.
4. **One button.** It leads off the site, and says what pressing it does.

::: example column
<aside class="sw-follow" aria-label="On YouTube" style="width: 100%">
<span class="sw-face sw-face-lg"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span>
<div class="sw-follow-text">
<p class="sw-follow-name">Swarnil<small>@swarnil on YouTube</small></p>
<p class="sw-follow-line">A new video most Tuesdays, a short most Thursdays.</p>
</div>
<a class="sw-btn" href="#the-bar">{{brand youtube 16}}Subscribe</a>
</aside>
:::

`sw-follow-lg` is the bar across a whole page: more room, the name one size up.

### In a narrow place

The button keeps its own width while there is room. In a sidebar or on a phone it takes a line to itself. Nothing is set for this: the bar measures itself.

::: example
<aside class="sw-follow" aria-label="On YouTube" style="width: 18.75rem">
<span class="sw-tile">{{brand youtube}}</span>
<div class="sw-follow-text">
<p class="sw-follow-name">On YouTube</p>
<p class="sw-follow-line">Every video is there first.</p>
</div>
<a class="sw-btn sw-btn-ink" href="#in-a-narrow-place">Subscribe</a>
</aside>
:::

## The row

`sw-strip` is a list of pictures in one line: six across where there is room for six, fewer in a narrow place with the edge of the next showing, moved sideways by hand. Under each picture goes the line it was posted with and one small note. The heading above it is a [head](/components/head/) with the place's mark and the link that follows.

::: example column
<div class="sw-head sw-head-sm" style="width: 100%">{{brand instagram}}<h3 class="sw-head-title">Instagram</h3><span class="sw-head-says">The pictures that fit nowhere else</span><a class="sw-more" href="#the-row">Follow @swarnil{{icon external 16}}</a></div>
<ul class="sw-strip" style="width: 100%" tabindex="0" aria-label="Six pictures from Instagram">
<li><a href="#the-row"><img src="/assets/photos/camera-street.jpg" alt="A camera held up in a street" width="1600" height="1067" loading="lazy"><span class="sw-strip-line">One camera, one lens, all day.</span><small>14 Dec 2026</small></a></li>
<li><a href="#the-row"><img src="/assets/photos/mountain-road.jpg" alt="A road bending along the side of a mountain" width="1600" height="1067" loading="lazy"><span class="sw-strip-line">Two hours for forty kilometres.</span><small>6 Dec 2026</small></a></li>
<li><a href="#the-row"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook open beside a laptop" width="1600" height="1067" loading="lazy"><span class="sw-strip-line">The script, before it is a script.</span><small>28 Nov 2026</small></a></li>
<li><a href="#the-row"><img src="/assets/photos/canal-evening.jpg" alt="A canal at dusk between two rows of houses" width="1600" height="1067" loading="lazy"><span class="sw-strip-line">Walking is still the best edit.</span><small>19 Nov 2026</small></a></li>
<li><a href="#the-row"><img src="/assets/photos/coffee-brew.jpg" alt="Coffee dripping through a paper filter" width="1600" height="1067" loading="lazy"><span class="sw-strip-line">Four minutes that are not for the laptop.</span><small>8 Nov 2026</small></a></li>
<li><a href="#the-row"><img src="/assets/photos/harbour-boat.jpg" alt="A wooden sailing boat moored in a harbour" width="1600" height="1067" loading="lazy"><span class="sw-strip-line">One boat, one take.</span><small>30 Oct 2026</small></a></li>
</ul>
:::

The pictures and lines above are samples. The row reads nothing from Instagram: the pictures are files on the site, and each links to the post it came from.

### Upright

`sw-strip-tall` turns the pictures upright, for reels and for the shorts of a channel. A name in a `<b>` goes under a picture in place of a line.

::: example column
<ul class="sw-strip sw-strip-tall" style="width: 100%" tabindex="0" aria-label="Six shorts">
<li><a href="#upright"><img src="/assets/photos/canal-evening.jpg" alt="A canal at dusk between two rows of houses" width="1600" height="1067" loading="lazy"><b>Blue hour by the canal</b><small>0:41</small></a></li>
<li><a href="#upright"><img src="/assets/photos/coffee-brew.jpg" alt="Coffee dripping through a paper filter" width="1600" height="1067" loading="lazy"><b>Coffee before code</b><small>0:29</small></a></li>
<li><a href="#upright"><img src="/assets/photos/hands-camera.jpg" alt="Two hands holding a small camera" width="1600" height="813" loading="lazy"><b>What is in the bag</b><small>0:52</small></a></li>
<li><a href="#upright"><img src="/assets/photos/film-camera.jpg" alt="An old camera seen from the front" width="1600" height="1060" loading="lazy"><b>One lens for a year</b><small>0:38</small></a></li>
<li><a href="#upright"><img src="/assets/photos/alley.jpg" alt="A narrow cobbled alley between two walls" width="1600" height="1067" loading="lazy"><b>One question before you rent</b><small>0:31</small></a></li>
<li><a href="#upright"><img src="/assets/photos/street-laundry.jpg" alt="Washing hung on lines across a street" width="1600" height="1067" loading="lazy"><b>Run the hot tap</b><small>0:24</small></a></li>
</ul>
:::

How many are across at most is `--sw-strip-n`, and the least width one may have is `--sw-strip-min`. Both are set on the list: `style="--sw-strip-n: 4"`.

## Rules

::: do
<aside class="sw-follow ds-fit-md"><span class="sw-tile">{{brand youtube}}</span><div class="sw-follow-text"><p class="sw-follow-name">The channel</p><p class="sw-follow-line">A new video most Tuesdays.</p></div><a class="sw-btn sw-btn-ink" href="#rules">Subscribe</a></aside>
---
What goes out there, and one button.
:::
::: dont
<aside class="sw-follow ds-fit-md"><span class="sw-tile">{{brand youtube}}</span><div class="sw-follow-text"><p class="sw-follow-name">The channel</p><p class="sw-follow-line">Join thousands of others. Smash that button.</p></div><a class="sw-btn sw-btn-ink" href="#rules">Subscribe</a><a class="sw-btn" href="#rules">{{icon bell 16}}Notify</a><a class="sw-btn" href="#rules">Join</a></aside>
---
A count of the people who already pressed it, a line that begs, three buttons.
:::
::: do
One bar on a page, for the one place that matters most. The other places are links in the footer.
:::
::: dont
A bar for every network, one under another. Five things asking to be followed is none.
:::
::: do
The picture as it was posted, with its line under it.
:::
::: dont
A heart, a count of likes or the network's mark laid over the picture.
:::

## Accessibility

- The bar is an `<aside>` with an `aria-label` that names the place.
- The mark is decoration: the name beside it says the same thing in words.
- The row is a list. It takes `tabindex="0"` and an `aria-label`, so it can be moved with the arrow keys and says what it holds.
- Every picture has an `alt` that says what is in it. The line under it is the caption and does not repeat the `alt`.
