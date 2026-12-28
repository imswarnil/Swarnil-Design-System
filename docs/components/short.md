---
title: Short
summary: The player turned upright for a nine by sixteen video, and the shape of the page it is watched on.
group: Media
order: 126
css: player
icon: phone
---

::: example
<div class="sw-player sw-player-short" style="--sw-short:14rem">
<video src="/assets/owner/hero.mp4" poster="/assets/owner/hero.jpg" preload="none" playsinline muted loop controls></video>
<button type="button" class="sw-player-play" data-sw-play aria-label="Play the short" hidden>{{icon start}}</button>
<span class="sw-player-length">0:09</span>
</div>
:::

## When to use it

- For a video made upright, to be watched on a phone: under a minute, one idea.
- On the short's own page, and nowhere smaller. In a list, a short is a [card](/components/card/) with a tall picture.

Do not put a wide video in this frame to make it look like a short. It would lose two thirds of its picture.

## The frame

It is the [player](/components/player/) with one more class, `sw-player-short`. Everything the player says about the poster, the one button and the length holds here too.

Its width is a length and not a share of the space it is in. A tall frame is nearly always set in a row that is only as wide as what it holds, and a percentage of that comes to nothing. So the frame is `--sw-short` wide, twenty rem unless told otherwise, and never wider than its container.

::: example
<div class="sw-player sw-player-short" style="--sw-short:9rem"><img src="/assets/photos/alley.jpg" alt="A narrow cobbled alley between an ochre wall and a red one" width="1600" height="1067" loading="lazy"><span class="sw-player-length">0:31</span></div>
<div class="sw-player sw-player-short" style="--sw-short:12rem"><img src="/assets/photos/street-laundry.jpg" alt="Washing hung on lines across a street between red houses" width="1600" height="1067" loading="lazy"><span class="sw-player-length">0:48</span></div>
<div class="sw-player sw-player-short" style="--sw-short:15rem"><img src="/assets/photos/canal-evening.jpg" alt="A canal at dusk between two rows of houses" width="1600" height="1067" loading="lazy"><span class="sw-player-length">0:22</span></div>
:::

## The page it is watched on

A short's page has its own shape. `sw-short` puts the frame in the middle of the window, as tall as the window allows, with what the short is about beside it. The two are centred as one group, so there is no empty half of a page. There is no sidebar.

On a phone the words go under the frame.

::: example flush
<div style="width:100%;padding:2rem 1.5rem">
<div class="sw-short" style="--sw-short-height:24rem">
<div class="sw-player sw-player-short">
<video src="/assets/owner/hero.mp4" poster="/assets/owner/hero.jpg" preload="none" playsinline muted loop controls></video>
<button type="button" class="sw-player-play" data-sw-play aria-label="Play: One question before you rent" hidden>{{icon start}}</button>
<span class="sw-player-length">0:09</span>
</div>
<div class="sw-short-says">
<p class="sw-tags"><span class="sw-tag">{{icon phone}}Short</span></p>
<h3 class="sw-h2">One question before you rent</h3>
<p class="sw-ui sw-quiet">Eleven viewings taught one thing: ask who lived there last, and why they left.</p>
<p class="sw-small">12 Nov 2026</p>
<p class="sw-btns"><a class="sw-btn" href="#the-page-it-is-watched-on">{{icon share}}Share</a></p>
</div>
</div>
</div>
:::

On the real page the frame's height is `--sw-short-height`: what is left of the window under the bar, between twenty-six and forty-four rem. The stage above sets it to twenty-four so that it fits on this page.

::: do
The frame in the middle, the words beside it, both centred together.
:::
::: dont
A sidebar of other shorts beside the frame. A short fills a phone held upright, and a column next to it turns it back into a small picture in a web page. More shorts go in a row under it.
:::

## Words

- The title says the one idea, in a sentence someone would say aloud.
- One or two lines under it. A short with a long write-up wanted to be a post.
- The kind is said once, with its icon: "Short".

## Accessibility

- A short has captions burned in or as a track. Most are watched with the sound off.
- The frame never plays by itself, and it starts muted only if the markup says so.
- Everything else is the [player](/components/player/)'s: a real button, a ring from the keyboard, a name that says what will play.
