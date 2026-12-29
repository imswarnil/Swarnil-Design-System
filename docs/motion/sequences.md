---
title: Sequences
summary: How to bring in more than one thing: what goes first, how far apart, and how a whole lower third is built from four classes.
order: 40
icon: layers
---

::: example replay flush
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card">
<span class="sw-v-card-kicker sw-in-fade">A video about moving</span>
<b class="sw-v-card-title sw-in-slide sw-from-bottom sw-slow sw-after-2" data-sw-split="words">What the move actually cost</b>
<span class="sw-v-card-line sw-in-fade sw-from-bottom sw-after-8">Eleven viewings, one question, and the receipts.</span>
</div>
</div>
:::

::: track 1500
The small line | 0 | 400
The title, word by word | 160 | 1180
The line under it | 640 | 1040
:::

When several things arrive together the eye does not know where to look. When they arrive one after another it follows them, and the order tells it what matters. The gap is `--sw-beat`, eight hundredths of a second.

## Three ways to say "after"

::: example replay grid nocode
<div><ul class="sw-rows sw-stagger" style="width:100%">
<li class="sw-in-fade sw-from-bottom"><a class="sw-row" href="#a-row-at-a-time"><span><span class="sw-row-name">Plan the week</span></span><span class="sw-row-end">Mon</span></a></li>
<li class="sw-in-fade sw-from-bottom"><a class="sw-row" href="#a-row-at-a-time"><span><span class="sw-row-name">Shoot</span></span><span class="sw-row-end">Tue</span></a></li>
<li class="sw-in-fade sw-from-bottom"><a class="sw-row" href="#a-row-at-a-time"><span><span class="sw-row-name">Cut</span></span><span class="sw-row-end">Thu</span></a></li>
</ul><p class="sw-small"><code>sw-stagger</code> on a parent. Its children arrive a beat apart, in order. For a list, a row of cards</p></div>
<div><div style="display:grid;align-content:center;min-height:9rem"><p class="sw-h2 sw-in-slide sw-from-bottom" data-sw-split="words">Eleven viewings and one question</p></div><p class="sw-small"><code>data-sw-split="words"</code>. Each word gets the entrance, a beat apart. For a title, one line</p></div>
<div><div style="display:grid;gap:.5rem;justify-items:start;align-content:center;min-height:9rem">
<span class="ds-thing sw-in-wipe sw-from-left">First, at once</span>
<span class="ds-thing sw-in-wipe sw-from-left sw-after-3">Three beats later</span>
<span class="ds-thing sw-in-wipe sw-from-left sw-after-6">Six beats later</span>
</div><p class="sw-small"><code>sw-after-1</code> to <code>sw-after-12</code>. This thing, and everything in it, starts that many beats late</p></div>
:::

- **A row at a time.** The stagger stops counting at twelve. Anything after the twelfth child arrives with the twelfth, so a long list does not keep a reader waiting for its last row.
- **Word by word.** One line per view. Two titles arriving word by word at the same moment is a page of confetti.
- **By hand.** Put `sw-after-N` on a group and everything inside is late by the same amount, each still a beat after the one before if the group is also a stagger. For a wait that is not a whole number of beats, set `--sw-at` to a length of time: `style="--sw-at: 0.5s"`.

## Try it on a list

Pick how the rows arrive. They stay one beat apart whatever you choose.

::: play column fade bottom
<ul class="sw-rows sw-stagger" style="width:100%">
<li><a class="sw-row" href="#try-it-on-a-list" data-ds-play><span class="sw-row-num">1</span><span><span class="sw-row-name">Why it broke</span><span class="sw-row-line">Monday, and nothing would start</span></span></a></li>
<li><a class="sw-row" href="#try-it-on-a-list" data-ds-play><span class="sw-row-num">2</span><span><span class="sw-row-name">The fix</span><span class="sw-row-line">One line, found on the third day</span></span></a></li>
<li><a class="sw-row" href="#try-it-on-a-list" data-ds-play><span class="sw-row-num">3</span><span><span class="sw-row-name">What I would do differently</span><span class="sw-row-line">Write it down while it is broken</span></span></a></li>
<li><a class="sw-row" href="#try-it-on-a-list" data-ds-play><span class="sw-row-num">4</span><span><span class="sw-row-name">What it cost</span><span class="sw-row-line">Three evenings and one weekend</span></span></a></li>
</ul>
:::

## The order

Whatever is being built, the order is the same: **the ground**, then **the words**, then **the detail**.

::: art build-1 build-2 build-3 build-4

Each starts before the one before it has finished. Things that overlap read as one movement. Things that queue read as a slideshow.

::: do
Start the words while the ground is still arriving.
:::
::: dont
Wait for each piece to finish before the next begins. A lower third that takes two seconds to assemble is on screen for two seconds before it can be read.
:::

## A lower third, step by step

The same bar four times, with one more thing each time. The fourth is what `sw-in-build` does in one class.

::: example replay two nocode
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><b>1. Nothing.</b> A cut. It is there, and it is a jolt</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><div class="sw-v-lower sw-in-wipe sw-from-left sw-slow"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><b>2. The ground arrives.</b> <code>sw-in-wipe sw-from-left sw-slow</code> on the bar</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><div class="sw-v-lower sw-in-wipe sw-from-left sw-slow"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text sw-stagger sw-after-3"><b class="sw-v-lower-name sw-in-fade sw-from-left">Swarnil Singhai</b><small class="sw-v-lower-line sw-in-fade sw-from-left">imswarnil.com</small></span></div></div><p class="sw-small"><b>3. The words follow.</b> The text is a stagger that starts three beats in, while the bar is still settling</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><div class="sw-v-lower sw-in-build sw-out-build" style="--sw-hold: 2s"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><b>4. Built.</b> <code>sw-in-build sw-out-build</code>: the square, the bar out of it, the name, the line. Then it stays and goes the way it came</p></div>
:::

::: track 800
The square | 0 | 400
The bar | 155 | 700
The name | 220 | 620
The line | 340 | 740
:::

Every bar on [the lower thirds page](/video/lower-thirds/) is this.

## Leaving in order

Things leave together, or in the reverse of how they came, and quickly. Nobody is reading them any more.

::: example replay two nocode
<div><div class="sw-out-fade sw-to-bottom" style="display:grid;gap:.5rem;justify-items:start;--sw-out-delay:1s">
<span class="ds-thing">The whole group</span>
<span class="ds-thing">goes at once, after a second</span>
</div><p class="sw-small">One class on the group: <code>sw-out-fade sw-to-bottom</code></p></div>
<div><aside class="sw-note sw-out-build" style="--sw-out-delay:1s;width:min(100%,24rem)">{{icon info}}<div><p><strong>Saved.</strong> The next letter goes out on the first.</p></div></aside><p class="sw-small"><code>sw-out-build</code>: the words go first, and the ground closes after them</p></div>
:::

## Rules

- One sequence on screen at a time.
- Ground, words, detail. Always in that order.
- A beat apart, overlapping. Never queued.
- At most twelve steps. If there are more things than that, they are a list and arrive as rows.
- The whole of a sequence is in place within a second on a page, and within a second and a half on video.
