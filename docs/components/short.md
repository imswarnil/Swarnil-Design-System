---
title: Short
summary: The player turned upright for a nine by sixteen video, and the shape of the page it is watched on.
group: Media
order: 126
css: player
icon: phone
---

::: example
<div class="sw-player sw-player-short" style="--sw-short:8.25rem">
<video src="/assets/owner/hero.mp4" poster="/assets/owner/hero.jpg" preload="none" playsinline muted loop controls></video>
<button type="button" class="sw-player-play" data-sw-play aria-label="Play the short" hidden>{{icon start}}</button>
<span class="sw-player-length">0:09</span>
</div>
<div class="sw-stack sw-stack-2" style="max-width:11rem">
<p class="sw-tags"><span class="sw-tag">{{icon phone}}Short</span></p>
<p class="sw-h3">One question before you rent</p>
<p class="sw-small">12 Nov 2026</p>
</div>
:::

For a video made upright, to be watched on a phone: under a minute, one idea. On the short's own page, and nowhere smaller. In a list, a short is a [card](/components/card/) with a tall picture.

## The frame

It is the [player](/components/player/) with one more class, `sw-player-short`. Everything the player says about the poster, the one button and the length holds here too.

::: example
<div class="sw-player sw-player-short" style="--sw-short:9rem"><img src="/assets/photos/alley.jpg" alt="A narrow cobbled alley between an ochre wall and a red one" width="1600" height="1067" loading="lazy"><span class="sw-player-length">0:31</span></div>
<div class="sw-player sw-player-short" style="--sw-short:12rem"><img src="/assets/photos/street-laundry.jpg" alt="Washing hung on lines across a street between red houses" width="1600" height="1067" loading="lazy"><span class="sw-player-length">0:48</span></div>
<div class="sw-player sw-player-short" style="--sw-short:15rem"><img src="/assets/photos/canal-evening.jpg" alt="A canal at dusk between two rows of houses" width="1600" height="1067" loading="lazy"><span class="sw-player-length">0:22</span></div>
:::

Its width is a length, not a share of the space it is in: `--sw-short`, twenty rem unless told otherwise, and never wider than its container. In a row sized by what it holds, a percentage would come to nothing.

## The page it is watched on

`sw-short` puts the frame in the middle of the window, as tall as the window allows, with what the short is about beside it. The two are centred as one group, so there is no empty half of a page. On a phone the words go under the frame.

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
<p class="sw-btns"><a class="sw-btn" href="#top">{{icon share}}Share</a></p>
</div>
</div>
</div>
:::

The frame's height is `--sw-short-height`: what is left of the window under the bar, between twenty-six and forty-four rem. This stage sets it to twenty-four so that it fits. [A short](/patterns/short/) shows the whole page.

## Rules

::: do
<div style="display:flex;align-items:center;justify-content:center;gap:1rem;width:100%"><div class="sw-player sw-player-short" style="--sw-short:5.5rem"><img src="/assets/photos/alley.jpg" alt="A narrow cobbled alley" width="1600" height="1067" loading="lazy"></div><div class="sw-stack sw-stack-1" style="max-width:8rem"><p class="sw-ui sw-strong">One alley, one take</p><p class="sw-small">0:31</p></div></div>
---
The frame in the middle, the words beside it, both centred together.
:::
::: dont
<div style="display:flex;align-items:flex-start;gap:.75rem;width:100%"><div class="sw-player sw-player-short" style="--sw-short:5.5rem"><img src="/assets/photos/alley.jpg" alt="" width="1600" height="1067" loading="lazy"></div><div style="display:grid;gap:.375rem;flex:1;padding:.5rem;border-radius:.5rem;background:var(--sw-soft)"><p class="sw-small"><b>Up next</b></p><img src="/assets/photos/canal-evening.jpg" alt="" width="1600" height="1067" loading="lazy" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:.25rem"><img src="/assets/photos/street-laundry.jpg" alt="" width="1600" height="1067" loading="lazy" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:.25rem"></div></div>
---
A sidebar of other shorts. It turns the short back into a small picture in a web page. More shorts go in a row under it.
:::
::: dont
<div style="display:flex;justify-content:center;width:100%"><div class="sw-player sw-player-short" style="--sw-short:5.5rem;background:#111"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1067" loading="lazy" style="object-fit:contain"></div></div>
---
A wide video put in the upright frame to look like a short. It is a wide video with two thirds of the frame empty.
:::

- The title says the one idea, in a sentence someone would say aloud.
- One or two lines under it. A short with a long write-up wanted to be a post.
- The kind is said once, with its icon: "Short".

## Accessibility

- A short has captions burned in or as a track. Most are watched with the sound off.
- The frame never plays by itself, and it starts muted only if the markup says so.
- Everything else is the [player](/components/player/)'s: a real button, a ring from the keyboard, a name that says what will play.

## Related

[Player](/components/player/), [Card](/components/card/), [A short](/patterns/short/).
