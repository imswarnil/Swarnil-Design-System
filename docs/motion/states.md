---
title: States
summary: How every part answers: the pointer, a press, the keyboard, and where you are. One answer for each, used everywhere.
order: 50
icon: cursor
---

A thing you can use is in one of six states, and each looks the same on every part. Learn it on a button and you know it on a row, a tab and a link.

::: example grid nocode
<div class="ds-state"><button class="sw-btn" type="button" tabindex="-1">Read the post</button><p class="sw-small"><b>Rest.</b> The part as drawn</p></div>
<div class="ds-state"><button class="sw-btn" type="button" tabindex="-1" style="background:var(--sw-soft-2)">Read the post</button><p class="sw-small"><b>Hover.</b> One ground deeper, in <code>--sw-time-2</code></p></div>
<div class="ds-state"><button class="sw-btn" type="button" tabindex="-1" style="background:var(--sw-soft-2);scale:0.97">Read the post</button><p class="sw-small"><b>Pressed.</b> It gives a little, in <code>--sw-time-1</code></p></div>
<div class="ds-state"><button class="sw-btn" type="button" tabindex="-1" style="outline:var(--sw-ring) solid var(--sw-ink);outline-offset:var(--sw-ring-gap)">Read the post</button><p class="sw-small"><b>Focus.</b> The ring, in the colour of the words, at once</p></div>
<div class="ds-state"><button class="sw-btn" type="button" tabindex="-1" aria-pressed="true">Read the post</button><p class="sw-small"><b>Current, or on.</b> The ink ground. Where you are does not animate</p></div>
<div class="ds-state"><button class="sw-btn" type="button" disabled>Read the post</button><p class="sw-small"><b>Off.</b> Faint, and it does not answer</p></div>
:::

Those six are held still so you can compare them. Everything below is live: point, press, and use the Tab key.

## Hover: one ground deeper

Whatever a thing is sitting on, the pointer takes it one step down. Nothing grows, nothing lifts, no border sharpens and no shadow appears. The ground is the whole answer.

::: example two nocode
<div><div style="display:flex;flex-wrap:wrap;gap:.5rem"><button class="sw-btn" type="button">On soft</button><button class="sw-btn sw-btn-quiet" type="button">On the page</button><button class="sw-btn sw-btn-ink" type="button">Ink</button></div><p class="sw-small">Soft goes to soft 2, the page goes to soft, ink goes a little paler</p></div>
<div><ul class="sw-rows" style="width:100%">
<li><a class="sw-row" href="#hover-one-ground-deeper"><span><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">The panel comes up behind the row.</span></span><span class="sw-row-end">{{icon right}}</span></a></li>
<li><a class="sw-row" href="#hover-one-ground-deeper"><span><span class="sw-row-name">The first month, in receipts</span><span class="sw-row-line">The arrow moves three pixels.</span></span><span class="sw-row-end">{{icon right}}</span></a></li>
</ul><p class="sw-small">A row has no box, so its answer is a panel behind it, a little wider than the words, so the words do not move</p></div>
:::

The arrow at the end of a row moves three pixels the way it points. It is the one thing in the system that travels on hover, and it is allowed because it says something true: this goes somewhere.

::: do
Hover is a hint. Everything a hover shows is also there without it.
:::
::: dont
Something that can only be reached by hovering: a button that appears, words that are revealed. A phone has no hover, and neither does a keyboard.
:::

## Pressed

A button shrinks to 97% while it is held, in a tenth of a second. It is the smallest movement in the system and the one people would miss most. Only buttons do it: a row or a link that gave under the finger would make a list feel loose.

::: example
<button class="sw-btn sw-btn-ink" type="button">Hold me down</button>
<button class="sw-btn" type="button">And me</button>
:::

## Focus

The keyboard's place on the page is a ring two pixels wide, in the colour of the words, with three pixels of air round it. It appears at once, with no fade: someone tabbing through a page must never wait to see where they are.

::: example two nocode
<div><div style="display:flex;flex-wrap:wrap;gap:.5rem"><button class="sw-btn" type="button">First</button><button class="sw-btn" type="button">Second</button><a class="sw-btn sw-btn-quiet" href="#focus">A link</a></div><p class="sw-small">Press Tab in here. The ring never fades in</p></div>
<div><label class="sw-field" style="width:100%"><span class="sw-label">Your name</span><input class="sw-input" type="text" placeholder="Click in here"></label><p class="sw-small">A field is the one part whose focus moves: its outline turns to ink and a soft ring settles round it, because stepping into a field is the start of doing something</p></div>
:::

## Current, and on

The page you are on, the tab that is open, a button that stays on: each has a ground and a heavier word, said with `aria-current`, `aria-selected` or `aria-pressed` so a screen reader hears it too. Where you are does not animate: it is a fact, not an event. Switching a thing on takes `--sw-time-2`, the same as a hover, so it feels like the hover finishing.

::: example two nocode
<div><nav class="sw-tabs" aria-label="An example"><a href="#current-and-on" aria-current="page">Writing</a><a href="#current-and-on">Videos</a><a href="#current-and-on">Courses</a></nav><p class="sw-small"><code>aria-current="page"</code>: the soft ground and a heavier word</p></div>
<div><div style="display:flex;flex-wrap:wrap;gap:.5rem;align-items:center"><button class="sw-btn" type="button" aria-pressed="true">{{icon mute}}Muted</button><label class="sw-switch"><input type="checkbox" role="switch" checked><span>Email me new posts</span></label></div><p class="sw-small"><code>aria-pressed="true"</code> takes the ink ground. The knob of a switch slides across in a quarter of a second</p></div>
:::

## Off

A part that cannot be used is faint and does not answer the pointer. It does not fade into that state and it does not fade out of it.

::: example
<button class="sw-btn" disabled>Not yet</button>
<button class="sw-btn sw-btn-ink" disabled>Not yet</button>
:::

## Opening

A fold turns its arrow and a menu drops four pixels from its button, both in `--sw-time-3`. They are the two parts that open in place.

::: example two nocode
<div><details class="sw-fold" style="width:100%"><summary>What happens when this opens{{icon down}}</summary><div><p>The arrow turns in a quarter of a second. The words under it are simply there.</p></div></details><p class="sw-small">A fold</p></div>
<div><div style="min-height:7rem"><details class="sw-menu" data-sw-menu><summary class="sw-btn">Share{{icon down 16}}</summary><div class="sw-menu-panel"><a href="#opening">{{icon link}}<span>Copy the link</span></a><a href="#opening">{{icon mail}}<span>Send by email</span></a></div></details></div><p class="sw-small">A menu</p></div>
:::

## Rules

- A hover changes a ground. It never moves a thing, apart from the arrow at the end of a row.
- Only a button gives under a press.
- The ring is never taken away, never recoloured and never animated.
- Where you are does not move. It is already true when the page arrives.
- Every one of these sits inside the reduced-motion guard. Without motion the grounds still change; they just change at once.
