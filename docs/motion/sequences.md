---
title: Sequences
summary: How to bring in more than one thing: what goes first, how far apart, and how a whole lower third is built from four classes.
order: 40
icon: layers
---

## One thing at a time, a beat apart

When several things arrive together the eye does not know where to look. When they arrive one after another it follows them, and the order tells it what matters. The gap between one and the next is `--sw-beat`, eight hundredths of a second.

There are three ways to say "after".

| Way | What it does | Use it for |
| --- | --- | --- |
| `sw-stagger` on a parent | Its children arrive one beat apart, in order | A list, a row of cards |
| `data-sw-split="words"` | Each word gets the entrance, a beat apart | A title, one line |
| `sw-after-1` to `sw-after-12` | This thing, and everything in it, starts that many beats late | Ordering the parts of one thing by hand |

## A row at a time

::: example replay column left
<ul class="sw-rows sw-stagger" style="width:100%;max-width:30rem">
<li class="sw-in-fade sw-from-bottom"><a class="sw-row" href="#a-row-at-a-time"><span><span class="sw-row-name">Plan the week</span><span class="sw-row-line">Monday</span></span></a></li>
<li class="sw-in-fade sw-from-bottom"><a class="sw-row" href="#a-row-at-a-time"><span><span class="sw-row-name">Shoot</span><span class="sw-row-line">Tuesday</span></span></a></li>
<li class="sw-in-fade sw-from-bottom"><a class="sw-row" href="#a-row-at-a-time"><span><span class="sw-row-name">Cut</span><span class="sw-row-line">Thursday</span></span></a></li>
<li class="sw-in-fade sw-from-bottom"><a class="sw-row" href="#a-row-at-a-time"><span><span class="sw-row-name">Out</span><span class="sw-row-line">Saturday</span></span></a></li>
</ul>
:::

The stagger stops counting at twelve. Anything after the twelfth child arrives with the twelfth, so a long list does not keep a reader waiting for its last row.

## Word by word

::: example replay column left
<p class="sw-h1 sw-in-slide sw-from-bottom" data-sw-split="words">Eleven viewings and one question</p>
:::

Use it on one line per view. Two titles arriving word by word at the same moment is a page of confetti.

## Ordering by hand

`sw-after-N` waits N beats. Put it on a thing and that thing is late; put it on a group and everything inside the group is late by the same amount, each still a beat after the one before if the group is also a stagger.

::: example replay column left
<div style="display:grid;gap:.5rem;justify-items:start">
<span class="ds-thing sw-in-wipe sw-from-left">First, at once</span>
<span class="ds-thing sw-in-wipe sw-from-left sw-after-3">Three beats later</span>
<span class="ds-thing sw-in-wipe sw-from-left sw-after-6">Six beats later</span>
</div>
:::

For a wait that is not a whole number of beats, set `--sw-at` to a length of time: `style="--sw-at: 0.5s"`.

## The order

Whatever is being built, the order is the same.

1. **The ground.** The bar, the plate, the sheet: whatever the words will stand on.
2. **The words.** The name first, then the line under it.
3. **The detail.** A rule, an icon, a number.

Each starts before the one before it has finished. If the bar takes seven tenths of a second, the name does not wait seven tenths: it starts three or four beats in, while the bar is still settling. Things that overlap read as one movement. Things that queue read as a slideshow.

::: do
Start the words while the ground is still arriving: `sw-after-3` on the words, nothing on the ground.
:::
::: dont
Wait for each piece to finish before the next begins. A lower third that takes two seconds to assemble is on screen for two seconds before it can be read.
:::

## A lower third, step by step

This is the same bar four times, with one more class each time.

### 1. The bar, with nothing

A cut. It is there, and it is a jolt.

::: example flush
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
:::

### 2. The ground arrives

`sw-in-slide sw-from-left sw-slow` on the bar. It comes out from behind its own left edge, on the glide curve, in one video beat.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-in-slide sw-from-left sw-slow"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
:::

### 3. The words follow

The text becomes a stagger that starts three beats in, and each line comes up from behind its own baseline. The bar is still settling when the name starts.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-in-slide sw-from-left sw-slow"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text sw-stagger sw-after-3"><b class="sw-v-lower-name sw-in-slide sw-from-bottom">Swarnil Singhai</b><small class="sw-v-lower-line sw-in-slide sw-from-bottom">imswarnil.com</small></span></div>
</div>
:::

### 4. It stays, and it leaves

`sw-out-fade sw-to-left` on the bar. With an entrance and an exit on one element it arrives, stays for `--sw-hold` and goes. Here the hold is set to two seconds so you do not have to wait.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-in-slide sw-from-left sw-slow sw-out-fade sw-to-left" style="--sw-hold: 2s"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text sw-stagger sw-after-3"><b class="sw-v-lower-name sw-in-slide sw-from-bottom">Swarnil Singhai</b><small class="sw-v-lower-line sw-in-slide sw-from-bottom">imswarnil.com</small></span></div>
</div>
:::

Every lower third on [the lower thirds page](/video/lower-thirds/) is this, with a different family on the bar.

## Leaving in order

Things leave together, or in the reverse of how they came, and quickly. Nobody is reading them any more. A whole group leaving at once is one class on the group.

::: example replay
<div class="sw-out-fade sw-to-bottom" style="display:grid;gap:.5rem;justify-items:start;--sw-out-delay:1s">
<span class="ds-thing">The whole group</span>
<span class="ds-thing">goes at once, after a second</span>
</div>
:::

## Rules

- One sequence on screen at a time.
- Ground, words, detail. Always in that order.
- A beat apart, overlapping. Never queued.
- At most twelve steps. If there are more things than that, they are a list and arrive as rows.
- The whole of a sequence is in place within a second on a page, and within a second and a half on video.
