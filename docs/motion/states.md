---
title: States
summary: How every part answers: the pointer, a press, the keyboard, and where you are. One answer for each, used everywhere.
order: 50
icon: cursor
---

## Six states

A thing you can use is in one of six states, and each state looks the same on every part in the system. Learn it once on a button and you know it on a row, a tab and a link.

| State | What you see | How long it takes |
| --- | --- | --- |
| Rest | The part as drawn | |
| Hover | The ground goes one step deeper | `--sw-time-2` |
| Pressed | A button gives a little | `--sw-time-1` |
| Focus | The ring, in the colour of the words | At once |
| Current | The soft ground and a heavier word | It does not animate |
| Off | Faint, and it does not answer | It does not animate |

## Hover: one ground deeper

There is one rule. Whatever a thing is sitting on, the pointer takes it one step down: something on the page gets `--sw-soft`, something already on soft gets `--sw-soft-2`, and an ink button goes a little paler.

Nothing grows. Nothing lifts. No border sharpens and no shadow appears. The ground is the whole answer.

::: example
<button class="sw-btn">On soft, goes to soft 2</button>
<button class="sw-btn sw-btn-quiet">On the page, goes to soft</button>
<button class="sw-btn sw-btn-ink">Ink, goes a little paler</button>
:::

A row has no box, so its answer is a panel behind it, a little wider than the words, so the words do not move.

::: example column
<ul class="sw-rows" style="width:100%;max-width:30rem;margin-inline:auto">
<li><a class="sw-row" href="#hover-one-ground-deeper"><span><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">The panel comes up behind the row.</span></span><span class="sw-row-end">{{icon right}}</span></a></li>
<li><a class="sw-row" href="#hover-one-ground-deeper"><span><span class="sw-row-name">The first month, in receipts</span><span class="sw-row-line">The arrow moves three pixels.</span></span><span class="sw-row-end">{{icon right}}</span></a></li>
</ul>
:::

The arrow at the end of a row moves three pixels the way it points. It is the one thing in the system that travels on hover, and it is allowed because it says something true: this goes somewhere.

::: do
Hover is a hint. Everything a hover shows is also there without it.
:::
::: dont
Something that can only be reached by hovering: a button that appears, words that are revealed. A phone has no hover, and neither does a keyboard.
:::

## Pressed

A button shrinks to 97% while it is held, in a tenth of a second. It is the smallest movement in the system and the one people would miss most. Only buttons do it. A row or a link that gave under the finger would make a list feel loose.

::: example
<button class="sw-btn sw-btn-ink">Hold me down</button>
<button class="sw-btn">And me</button>
:::

## Focus

The keyboard's place on the page is a ring two pixels wide, in the colour of the words, with three pixels of air round it. It appears at once, with no fade: someone tabbing through a page must never wait to see where they are.

Press Tab in the stage below.

::: example
<button class="sw-btn">First</button>
<button class="sw-btn">Second</button>
<a class="sw-btn sw-btn-quiet" href="#focus">A link</a>
:::

A field is the one part whose focus moves. Its outline turns to ink and a soft ring spreads and settles round it, because stepping into a field is the start of doing something and the page should mark it.

::: example column
<label class="sw-field" style="width:100%;max-width:22rem;margin-inline:auto"><span class="sw-label">Your name</span><input class="sw-input" type="text" placeholder="Click in here"></label>
:::

## Current

The page you are on, the tab that is open, the entry in a list of contents you are reading: each has the soft ground and a heavier word. It is said with `aria-current` or `aria-selected`, so a screen reader hears it too.

It does not animate. Where you are is a fact, not an event.

::: example
<nav class="sw-tabs" aria-label="An example"><a href="#current" aria-current="page">Writing</a><a href="#current">Videos</a><a href="#current">Courses</a><a href="#current">Projects</a></nav>
:::

## On and off

A button that stays on says so with `aria-pressed="true"` and takes the ink ground. The change takes `--sw-time-2`, the same as a hover, so switching a thing on feels like the hover finishing.

::: example
<button class="sw-btn" aria-pressed="true">{{icon mute}}Muted</button>
<button class="sw-btn" aria-pressed="false">{{icon bell}}Notify me</button>
:::

## Off

A part that cannot be used is faint and does not answer the pointer. It does not fade into that state and it does not fade out of it.

::: example
<button class="sw-btn" disabled>Not yet</button>
<button class="sw-btn sw-btn-ink" disabled>Not yet</button>
:::

## Opening

A fold turns its arrow and a menu drops four pixels from its button, both in `--sw-time-3`. They are the two parts that open in place.

::: example column left
<details class="sw-fold" style="width:100%;max-width:30rem"><summary>What happens when this opens{{icon down}}</summary><div><p>The arrow turns in a quarter of a second. The words under it are simply there.</p></div></details>
:::

## Rules

- A hover changes a ground. It never moves a thing, apart from the arrow at the end of a row.
- Only a button gives under a press.
- The ring is never taken away, never recoloured and never animated.
- Where you are does not move. It is already true when the page arrives.
- Every one of these sits inside the reduced-motion guard. Without motion the grounds still change; they just change at once.
