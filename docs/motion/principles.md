---
title: Principles
summary: What motion is for here, what it is never for, and why there is so little of it.
order: 10
icon: scale
---

Motion does three jobs here. A movement that is not doing one of them is taken out.

::: example replay grid nocode
<div><ul class="sw-rows" style="width:100%">
<li><a class="sw-row" href="#three-jobs"><span><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">Point at a row.</span></span></a></li>
<li><a class="sw-row" href="#three-jobs"><span><span class="sw-row-name">The first month, in receipts</span><span class="sw-row-line">The ground is the answer.</span></span></a></li>
</ul><p class="sw-small"><b>It answers.</b> A ground comes up under the pointer, in a sixth of a second</p></div>
<div><div style="display:grid;justify-items:start;min-height:7.5rem"><details class="sw-menu" data-sw-menu><summary class="sw-btn">Share{{icon down 16}}</summary><div class="sw-menu-panel"><a href="#three-jobs">{{icon link}}<span>Copy the link</span></a><a href="#three-jobs">{{icon mail}}<span>Send by email</span></a></div></details></div><p class="sw-small"><b>It shows where a thing came from.</b> Press it. The menu drops from the button you pressed</p></div>
<div><div style="display:grid;align-content:center;min-height:7.5rem"><p class="sw-h2 sw-in-slide sw-from-bottom" data-sw-split="words">What the move actually cost</p></div><p class="sw-small"><b>It gives words an entrance.</b> Press Replay. The one job where motion is meant to be seen</p></div>
:::

## Three jobs

- **It answers.** You point at something and a ground comes up under it. You press and it gives a little. A sixth of a second is fast enough to feel like the thing itself and not like an animation of it. See [States](/motion/states/).
- **It shows where a thing came from.** A menu drops from its button; a picture opens out of its own thumbnail. Something that appears from nowhere has to be found and read. Something that came from where you were already looking does not.
- **It gives a line of words an entrance.** On video, a name that cuts onto the screen is a jolt and a name that is built from the left is a sentence. The same is true, more quietly, of a page's title. This job has the most rules: see [Entrances and exits](/motion/entrances/).

## What it is never for

::: art never-notice never-pointer never-takeover never-round

And never **decoration**. Nothing moves to make a page feel alive. A page is alive when it answers.

One thing may ask for a look, and it asks once: a count that went up, an answer that was wrong, the one step left. It plays one time, because something changed, and is then still. The four of them and their rules are on [Once](/motion/once/).

## Small

Small is a number here, not a mood.

::: example replay two nocode
<div><div class="sw-in-rise" style="width:100%"><p class="sw-h3">Writing</p><ul class="sw-rows"><li><a class="sw-row" href="#small"><span><span class="sw-row-name">A flat in two weeks</span></span><span class="sw-row-end">14 Oct</span></a></li><li><a class="sw-row" href="#small"><span><span class="sw-row-name">The first month, in receipts</span></span><span class="sw-row-end">2 Oct</span></a></li></ul></div><p class="sw-small"><b>Do.</b> The section rises eight pixels as it clears. You notice that it arrived and you are already reading it</p></div>
<div><div class="sw-in-slide sw-from-left" style="width:100%;--sw-in-time:1.1s"><p class="sw-h3">Writing</p><ul class="sw-rows"><li><a class="sw-row" href="#small"><span><span class="sw-row-name">A flat in two weeks</span></span><span class="sw-row-end">14 Oct</span></a></li><li><a class="sw-row" href="#small"><span><span class="sw-row-name">The first month, in receipts</span></span><span class="sw-row-end">2 Oct</span></a></li></ul></div><p class="sw-small"><b>Do not.</b> The section flies in from the edge. You watch it travel, and then you start reading</p></div>
:::

| What | How long | How far |
| --- | --- | --- |
| A ground under the pointer, a press | `--sw-time-2`, a sixth of a second | Nowhere |
| A menu, a fold, a tooltip | `--sw-time-3`, a quarter of a second | Four pixels |
| A section coming into view, a window | `--sw-time-4`, four tenths | `--sw-shift-1`, eight pixels |
| Anything on video | `--sw-time-5`, seven tenths | Its own width, or `--sw-shift-2` |

## One hand

A lower third in a video and a notice on a page arrive on the same curve, in the same lengths, with the same class. The video and the page sit side by side in somebody's afternoon, and they should feel like the same person made both.

::: example replay two nocode
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><div class="sw-v-lower sw-in-build"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><b>In a video.</b> <code>sw-v-lower sw-in-build</code></p></div>
<div><div style="display:grid;place-items:center;aspect-ratio:16/9"><aside class="sw-note sw-in-build" style="width:min(100%,24rem)">{{icon info}}<div><p><strong>Saved.</strong> The next letter goes out on the first of the month.</p></div></aside></div><p class="sw-small"><b>On a page.</b> <code>sw-note sw-in-build</code></p></div>
:::

The numbers are on [Curves and lengths](/motion/timing/), and they are the same numbers on [Numbers for an editor](/video/numbers/).

## It can always be turned off

Every rule that moves anything sits inside a guard that asks whether the reader wants motion. If they have told their machine they do not, a thing with an entrance is simply there and a thing with an exit is simply gone. Nothing is ever left hidden waiting for an animation that will not run. [Less motion](/motion/less/) shows both side by side.

## The test

Take the movement away and look at the page again. If nobody would miss it, it was decoration, and it stays out.
