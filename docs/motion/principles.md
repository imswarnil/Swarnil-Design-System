---
title: Principles
summary: What motion is for here, what it is never for, and why there is so little of it.
order: 10
icon: scale
---

## Three jobs

Motion does three things in this system. If a movement is not doing one of them, it is taken out.

### It answers

You point at something and a ground comes up under it. You press and it gives a little. That is the page saying "yes, this one". It takes a sixth of a second, which is fast enough to feel like the thing itself and not like an animation of it.

::: example column
<ul class="sw-rows" style="width:100%;max-width:30rem;margin-inline:auto">
<li><a class="sw-row" href="#it-answers"><span><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">Point at a row. The ground is the answer.</span></span></a></li>
<li><a class="sw-row" href="#it-answers"><span><span class="sw-row-name">The first month, in receipts</span><span class="sw-row-line">Nothing grows and nothing gets a shadow.</span></span></a></li>
</ul>
:::

### It shows where a thing came from

A menu drops from the button that opened it. A picture opens out of its own thumbnail. Something that appears from nowhere has to be found and read; something that came from where you were already looking does not.

::: example
<details class="sw-menu" data-sw-menu><summary class="sw-btn">Share{{icon down 16}}</summary><div class="sw-menu-panel"><a href="#it-shows-where-a-thing-came-from">{{icon link}}<span>Copy the link</span></a><a href="#it-shows-where-a-thing-came-from">{{icon mail}}<span>Send by email</span></a></div></details>
:::

### It gives a line of words an entrance

On video, a name that cuts onto the screen is a jolt and a name that slides in from the left is a sentence. The same is true, more quietly, of the title of a page and of a section seen for the first time. This is the only job where motion is noticed, so it is the one with the most rules. See [Entrances and exits](/motion/entrances/).

::: example replay
<p class="sw-h1 sw-in-slide sw-from-bottom" data-sw-split="words">What the move actually cost</p>
:::

## What it is never for

- **Decoration.** Nothing moves to make a page feel alive. A page is alive when it answers.
- **Attention.** Nothing bounces, shakes, flashes or throbs to be noticed. If a thing matters it is larger, heavier or first.
- **The pointer.** Nothing follows it, leans towards it or leaves a trail behind it.
- **The whole screen.** Going from one page to the next is a short cross-fade. Nothing covers the window to do it.
- **Going round.** Two things may loop: something that is loading, and something that is live. Everything else moves once and stops.

## Small

Small is a number here, not a mood.

| What | How long | How far |
| --- | --- | --- |
| A ground under the pointer, a press | `--sw-time-2`, a sixth of a second | Nowhere |
| A menu, a fold, a tooltip | `--sw-time-3`, a quarter of a second | Four pixels |
| A section coming into view, a window | `--sw-time-4`, four tenths | `--sw-shift-1`, eight pixels |
| Anything on video | `--sw-time-5`, seven tenths | Its own width, or `--sw-shift-2` |

::: do
A section rises eight pixels as it clears. You notice that it arrived and you are already reading it.
:::
::: dont
A section flies in from the edge of the window. You watch it travel, and then you start reading.
:::

## One hand

A lower third in a video and a section on a page use the same four curves and the same five lengths. That is deliberate. The video and the page sit side by side in somebody's afternoon, and they should feel like the same person made both. The numbers are on [Curves and lengths](/motion/timing/), and they are the same numbers on [Numbers for an editor](/video/numbers/).

## It can always be turned off

Every rule that moves anything is written inside a guard that asks whether the reader wants motion. If they have told their machine they do not, nothing moves: a thing with an entrance is simply there, and a thing with an exit is simply gone. Nothing is ever left hidden waiting for an animation that will not run. See [Less motion](/motion/less/).

## The test

Take the movement away and look at the page again. If nobody would miss it, it was decoration, and it stays out.
