---
title: Recipes
summary: Eight movements to copy whole. Each is plain HTML and classes that are already in the stylesheet.
order: 80
icon: copy
---

Every recipe is the code under its stage and nothing else. The first and the seventh need `system.js`; without it they still arrive, in one piece.

## A title, word by word

Each word comes up from behind its own baseline, one beat after the one before.

::: example replay column left open
<h2 class="sw-h1 sw-in-slide sw-from-bottom" data-sw-split="words">What the move actually cost</h2>
:::

## A title and the line under it

The title is wiped on from the left. The line under it clears three beats later.

::: example replay column left open
<h2 class="sw-h1 sw-in-wipe sw-from-left sw-slow">A flat in two weeks</h2>
<p class="sw-lead sw-in-fade sw-from-bottom sw-after-3">Eleven viewings, one question, and what I would ask first next time.</p>
:::

## A list, a row at a time

`sw-stagger` on the list, an entrance on each item.

::: example replay column left open
<ul class="sw-rows sw-stagger" style="width:100%;max-width:30rem">
<li class="sw-in-fade sw-from-bottom"><a class="sw-row" href="#a-list-a-row-at-a-time"><span class="sw-row-num">1</span><span><span class="sw-row-name">Why it broke</span></span></a></li>
<li class="sw-in-fade sw-from-bottom"><a class="sw-row" href="#a-list-a-row-at-a-time"><span class="sw-row-num">2</span><span><span class="sw-row-name">The fix</span></span></a></li>
<li class="sw-in-fade sw-from-bottom"><a class="sw-row" href="#a-list-a-row-at-a-time"><span class="sw-row-num">3</span><span><span class="sw-row-name">What I would do differently</span></span></a></li>
</ul>
:::

## A picture that opens

The picture is uncovered from the left. Its caption rises four beats later, while the picture is still settling.

::: example replay column open
<figure style="display:grid;gap:.625rem;width:100%;max-width:30rem;margin-inline:auto">
<img class="sw-in-wipe sw-from-left sw-slow" src="/assets/photos/canal-town.jpg" alt="A canal between old houses, early in the day" width="1600" height="1067" style="border-radius:.875rem">
<figcaption class="sw-small sw-in-rise sw-after-4">The canal, before anyone else was up.</figcaption>
</figure>
:::

For a picture that opens into a window from a thumbnail, use `sw-in-scale` on the window.

## A menu

Nothing to add. A menu drops from its button and a fold turns its arrow by themselves; both are in the stylesheet.

::: example open
<details class="sw-menu" data-sw-menu><summary class="sw-btn">Share{{icon down 16}}</summary><div class="sw-menu-panel"><a href="#a-menu">{{icon link}}<span>Copy the link</span></a><a href="#a-menu">{{icon mail}}<span>Send by email</span></a></div></details>
:::

## A message that comes and goes

What a page says back after you did something. It comes up from below, stays for three seconds, and clears. With an entrance and an exit on one element, `--sw-hold` is how long it stays.

::: example replay open
<p class="sw-msg sw-in-fade sw-from-bottom sw-out-fade" style="--sw-hold: 3s">{{icon check}}Copied. The link is on your clipboard.</p>
:::

For one that floats over the page, see [Toast](/components/toast/).

## A section that waits

The section rises when it has scrolled into view, once.

::: example replay column left open
<section class="sw-in-rise" data-sw-reveal style="width:100%;max-width:30rem">
<h3 class="sw-h3">Writing</h3>
<p class="sw-ui sw-quiet">This block waited until you had scrolled this far.</p>
</section>
:::

## A lower third in one line

The bar comes out from behind its own left edge, stays, and clears to the left. One element, five classes.

::: example flush replay open
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-in-slide sw-from-left sw-slow sw-out-fade sw-to-left" style="--sw-hold: 2.5s"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
:::

The rest of them are on [Lower thirds](/video/lower-thirds/).

## Before you copy

- One recipe per view. Two things arriving at once is the thing these rules exist to stop.
- Do not change the lengths. If something feels slow, it is probably too large, not too slow.
- Check it with less motion switched on. Each of these is simply in place, and the message is simply shown.
