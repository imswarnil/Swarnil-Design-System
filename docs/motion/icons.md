---
title: Icons that move
summary: How an icon arrives and leaves, what it does while it waits, and what it does when the thing it stands for changes. Each is one class.
order: 37
icon: shapes
css: icons
---

::: example replay
<div class="ds-y-lead">
<svg class="sw-icon ds-y-big sw-in-land sw-loop-ring" aria-hidden="true"><use href="/icons.svg#bell"/></svg>
<svg class="sw-icon ds-y-big sw-in-land sw-loop-beat sw-after-3" aria-hidden="true"><use href="/icons.svg#heart"/></svg>
<svg class="sw-icon ds-y-big sw-in-land sw-loop-blink sw-after-6" aria-hidden="true"><use href="/icons.svg#eye"/></svg>
<svg class="sw-icon ds-y-big sw-in-land sw-loop-wave sw-after-9" aria-hidden="true"><use href="/icons.svg#hand"/></svg>
<svg class="sw-icon ds-y-big sw-in-land sw-loop-nudge sw-after-12" aria-hidden="true"><use href="/icons.svg#go"/></svg>
</div>
:::

Five icons land on the spring, three beats apart, and then each does the one thing it is for. An entrance is `sw-in-*`, a loop is `sw-loop-*`, and a change of state is `sw-on-*`. Press a class under an icon on this page to copy it.

```html
<svg class="sw-icon sw-in-land sw-loop-ring" aria-hidden="true"><use href="/icons.svg#bell"/></svg>
```

## Arriving

Six ways in. They play in turn here, so that each can be seen. On a page one icon arrives, because it is new or because it is the point of the moment.

::: example replay nocode
<ul class="ds-y-grid ds-y-grid-six">
<li><span class="ds-y-box"><svg class="sw-icon ds-y-big sw-in-land" aria-hidden="true"><use href="/icons.svg#star"/></svg></span><code class="ds-y-class">sw-in-land</code><p>Up from small, on the spring: past its size, a little under, and still</p></li>
<li><span class="ds-y-box"><svg class="sw-icon ds-y-big sw-in-turn" style="--sw-in-delay: 0.6s" aria-hidden="true"><use href="/icons.svg#wrench"/></svg></span><code class="ds-y-class">sw-in-turn</code><p>A quarter turn into place, a little past it and back</p></li>
<li><span class="ds-y-box"><svg class="sw-icon ds-y-big sw-in-drop" style="--sw-in-delay: 1.2s" aria-hidden="true"><use href="/icons.svg#pin"/></svg></span><code class="ds-y-class">sw-in-drop</code><p>It falls a short way, gives where it lands, and comes to rest</p></li>
<li><span class="ds-y-box"><svg class="sw-icon ds-y-big sw-in-grow" style="--sw-in-delay: 1.9s" aria-hidden="true"><use href="/icons.svg#tip"/></svg></span><code class="ds-y-class">sw-in-grow</code><p>Out of a point, and it settles</p></li>
<li><span class="ds-y-box"><svg class="sw-icon ds-y-big sw-in-draw sw-slow" style="--sw-in-delay: 2.5s" aria-hidden="true"><use href="/icons.svg#pen"/></svg></span><code class="ds-y-class">sw-in-draw</code><p>Drawn by the pen. It is on <a href="/motion/drawing/">Drawing a line</a></p></li>
<li><span class="ds-y-box sw-fx-thud" style="--sw-in-delay: 3.4s"><svg class="sw-icon ds-y-big sw-in-stamp" aria-hidden="true"><use href="/icons.svg#verified"/></svg></span><code class="ds-y-class">sw-in-stamp</code><p>Down from large, pressed in, and let go. What it lands on gives once</p></li>
</ul>
:::

A stamp lands on something. Put `sw-fx-thud` on what holds it and that gives a little at the moment the stamp is pressed in. `sw-slow` and `sw-after-N` go on the ground too, and the stamp takes them from it.

```html
<span class="sw-tile sw-tile-lg sw-fx-thud">
  <svg class="sw-icon sw-in-stamp" aria-hidden="true"><use href="/icons.svg#verified"/></svg>
</span>
```

## A side and a pace

A family takes a side where it has one, and `sw-quick`, `sw-slow` and `sw-after-1` to `sw-after-12` like any other [entrance](/motion/entrances/).

::: example replay nocode
<ul class="ds-y-grid ds-y-grid-six">
<li><span class="ds-y-box"><svg class="sw-icon ds-y-big sw-in-turn sw-from-right" aria-hidden="true"><use href="/icons.svg#wrench"/></svg></span><code class="ds-y-class">sw-in-turn sw-from-right</code><p>The other way round</p></li>
<li><span class="ds-y-box"><svg class="sw-icon ds-y-big sw-in-drop sw-from-left" style="--sw-in-delay: 0.5s" aria-hidden="true"><use href="/icons.svg#send"/></svg></span><code class="ds-y-class">sw-in-drop sw-from-left</code><p>Thrown in from the left, and it stops against its place</p></li>
<li><span class="ds-y-box"><svg class="sw-icon ds-y-big sw-in-drop sw-from-bottom" style="--sw-in-delay: 1s" aria-hidden="true"><use href="/icons.svg#talk"/></svg></span><code class="ds-y-class">sw-in-drop sw-from-bottom</code><p>Up from below, the way a reply comes</p></li>
<li><span class="ds-y-box"><svg class="sw-icon ds-y-big sw-in-grow sw-from-bottom" style="--sw-in-delay: 1.5s" aria-hidden="true"><use href="/icons.svg#flag"/></svg></span><code class="ds-y-class">sw-in-grow sw-from-bottom</code><p>Up from its own foot</p></li>
<li><span class="ds-y-box"><svg class="sw-icon ds-y-big sw-in-land sw-slow" style="--sw-in-delay: 2s" aria-hidden="true"><use href="/icons.svg#star"/></svg></span><code class="ds-y-class">sw-in-land sw-slow</code><p>The same spring, a step longer</p></li>
<li><span class="ds-y-box"><svg class="sw-icon ds-y-big sw-in-stamp sw-quick" style="--sw-in-delay: 2.9s" aria-hidden="true"><use href="/icons.svg#check"/></svg></span><code class="ds-y-class">sw-in-stamp sw-quick</code><p>A step shorter: a tick, done</p></li>
</ul>
:::

## Leaving

Four of them have a way out, and it is the way in the other way round. With both classes an icon arrives, stays for `--sw-hold` and leaves. A stamp stays where it was put, so it has none. The two need not match.

::: example replay nocode
<ul class="ds-y-grid ds-y-grid-six">
<li><span class="ds-y-box ds-y-gone"><svg class="sw-icon ds-y-big sw-in-land sw-out-land" style="--sw-hold: 1.2s" aria-hidden="true"><use href="/icons.svg#star"/></svg></span><code class="ds-y-class">sw-in-land sw-out-land</code><p>Back down to small, and clear</p></li>
<li><span class="ds-y-box ds-y-gone"><svg class="sw-icon ds-y-big sw-in-turn sw-out-turn" style="--sw-in-delay: 0.4s; --sw-hold: 1.2s" aria-hidden="true"><use href="/icons.svg#wrench"/></svg></span><code class="ds-y-class">sw-in-turn sw-out-turn</code><p>It turns back the way it came</p></li>
<li><span class="ds-y-box ds-y-gone"><svg class="sw-icon ds-y-big sw-in-drop sw-out-drop" style="--sw-in-delay: 0.8s; --sw-hold: 1.2s" aria-hidden="true"><use href="/icons.svg#pin"/></svg></span><code class="ds-y-class">sw-in-drop sw-out-drop</code><p>Lifted out the way it fell in</p></li>
<li><span class="ds-y-box ds-y-gone"><svg class="sw-icon ds-y-big sw-in-grow sw-out-grow" style="--sw-in-delay: 1.2s; --sw-hold: 1.2s" aria-hidden="true"><use href="/icons.svg#tip"/></svg></span><code class="ds-y-class">sw-in-grow sw-out-grow</code><p>Back into its point</p></li>
<li><span class="ds-y-box ds-y-gone"><svg class="sw-icon ds-y-big sw-in-draw sw-out-draw" style="--sw-in-delay: 1.6s; --sw-hold: 1.2s" aria-hidden="true"><use href="/icons.svg#pen"/></svg></span><code class="ds-y-class">sw-in-draw sw-out-draw</code><p>The line runs back to where it started</p></li>
<li><span class="ds-y-box ds-y-gone"><svg class="sw-icon ds-y-big sw-in-land sw-out-drop sw-to-bottom" style="--sw-in-delay: 2s; --sw-hold: 1.2s" aria-hidden="true"><use href="/icons.svg#heart"/></svg></span><code class="ds-y-class">sw-in-land sw-out-drop sw-to-bottom</code><p>In one way and out another: it lands, and falls away</p></li>
</ul>
:::

## Loops

A loop is a class put there on purpose, because the thing is waiting, working or live. It goes round until the class is taken off, and taking it off is part of the job: a bell that rings after the news has been read is only noise. One loop in the system is none of those three: [the line figure](/components/nil/) doing the one thing its feeling does, which has its own class and its own page.

::: example nocode
<ul class="ds-y-grid">
<li><span class="ds-y-box"><svg class="sw-icon ds-y-big sw-loop-float" aria-hidden="true"><use href="/icons.svg#cloud"/></svg></span><code class="ds-y-class">sw-loop-float</code><p><b>Waiting.</b> A short way up and back. An empty state, an upload not yet begun</p></li>
<li><span class="ds-y-box"><svg class="sw-icon ds-y-big sw-loop-turn" aria-hidden="true"><use href="/icons.svg#repeat"/></svg></span><code class="ds-y-class">sw-loop-turn</code><p><b>Working.</b> Once round, a rest, and again. A sync, a refresh</p></li>
<li><span class="ds-y-box"><svg class="sw-icon ds-y-big sw-loop-ping" aria-hidden="true"><use href="/icons.svg#mic"/></svg></span><code class="ds-y-class">sw-loop-ping</code><p><b>Live.</b> One ring leaves it and clears. Recording, listening, on air</p></li>
<li><span class="ds-y-box"><svg class="sw-icon ds-y-big sw-loop-ring" aria-hidden="true"><use href="/icons.svg#bell"/></svg></span><code class="ds-y-class">sw-loop-ring</code><p><b>Something new.</b> It swings from its top and hangs still. A bell</p></li>
<li><span class="ds-y-box"><svg class="sw-icon ds-y-big sw-loop-nod" aria-hidden="true"><use href="/icons.svg#thumb"/></svg></span><code class="ds-y-class">sw-loop-nod</code><p><b>Yes, go on.</b> Two small dips. A thumb, a person, a bot that is ready</p></li>
<li><span class="ds-y-box"><svg class="sw-icon ds-y-big sw-loop-beat" aria-hidden="true"><use href="/icons.svg#heart"/></svg></span><code class="ds-y-class">sw-loop-beat</code><p><b>Alive.</b> Two beats and a rest. A heart, and little else</p></li>
<li><span class="ds-y-box"><svg class="sw-icon ds-y-big sw-loop-nudge" aria-hidden="true"><use href="/icons.svg#go"/></svg></span><code class="ds-y-class">sw-loop-nudge</code><p><b>This way.</b> It keeps leaning the way it points</p></li>
<li><span class="ds-y-box"><svg class="sw-icon ds-y-big sw-loop-nudge sw-to-bottom" aria-hidden="true"><use href="/icons.svg#arrow-down"/></svg></span><code class="ds-y-class">sw-loop-nudge sw-to-bottom</code><p><b>More below.</b> The same, given a side</p></li>
<li><span class="ds-y-box"><svg class="sw-icon ds-y-big sw-loop-blink" aria-hidden="true"><use href="/icons.svg#eye"/></svg></span><code class="ds-y-class">sw-loop-blink</code><p><b>Watching.</b> Shut and open, then twice, at no steady pace. An eye</p></li>
<li><span class="ds-y-box"><svg class="sw-icon ds-y-big sw-loop-wave" aria-hidden="true"><use href="/icons.svg#hand"/></svg></span><code class="ds-y-class">sw-loop-wave</code><p><b>Hello.</b> From the wrist, four times, and a rest. A hand</p></li>
<li><span class="ds-y-box"><svg class="sw-icon ds-y-big sw-loop-bars" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6"/><path d="M8 5v14"/><path d="M12 3v18"/><path d="M16 7v10"/><path d="M20 10v4"/></svg></span><code class="ds-y-class">sw-loop-bars</code><p><b>Playing.</b> Upright lines, each rising and falling out of step</p></li>
<li><span class="ds-y-box"><svg class="sw-icon ds-y-big" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><g class="sw-loop-signal"><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/></g></svg></span><code class="ds-y-class">sw-loop-signal</code><p><b>Sound on.</b> The arcs light in turn, going out</p></li>
</ul>
:::

The first ten move the whole icon, so they work on an icon as it comes out of the sprite, and on anything else small: a tile, a tag, a button. Each says above which icon it was made for. A hand that beats and a heart that waves are only odd. A loader that goes round at one pace was here already: it is `sw-spin`, and the [loader](/components/loader/) uses it.

### Made of its own lines

`sw-loop-bars` and `sw-loop-signal` move the lines of an icon one by one. An icon out of the sprite keeps its lines out of reach, so for these two the icon is written out in the page, and the class goes on the `<svg>` or on a `<g>` round the lines that move. They go by the order the lines are written in: for a signal, the arc nearest the middle comes first.

```html
<svg class="sw-icon" viewBox="0 0 24 24" aria-hidden="true">
  <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/>
  <g class="sw-loop-signal">
    <path d="M16 9a5 5 0 0 1 0 6"/>
    <path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>
  </g>
</svg>
```

The speaker here is the system's own sound icon with its two arcs in a group. The five upright lines are not in the sprite: they are drawn for this page.

### Arrive, then loop

An entrance and a loop on one icon are two classes. The loop starts when the entrance is done, which is what the row at the top of this page does.

::: example replay
<span class="sw-cluster"><svg class="sw-icon sw-icon-xl sw-in-drop sw-loop-ring" aria-hidden="true"><use href="/icons.svg#bell"/></svg><b class="sw-in-fade sw-after-6">One new reply</b></span>
:::

### One at a time

::: do
<p class="sw-loading"><svg class="sw-icon sw-loop-turn" aria-hidden="true"><use href="/icons.svg#repeat"/></svg>Fetching the newest posts</p>
---
One loop in a view, beside the words that say what is going on, and gone when it is over.
:::
::: dont
<p class="sw-cluster"><svg class="sw-icon sw-loop-ring" aria-hidden="true"><use href="/icons.svg#bell"/></svg><svg class="sw-icon sw-loop-beat" aria-hidden="true"><use href="/icons.svg#heart"/></svg><svg class="sw-icon sw-loop-wave" aria-hidden="true"><use href="/icons.svg#hand"/></svg><svg class="sw-icon sw-loop-nudge" aria-hidden="true"><use href="/icons.svg#go"/></svg></p>
---
A row of icons that never stop, as decoration. An icon says what a thing is. One that moves says something is going on.
:::

`--sw-loop-time` is one whole round, for a loop that should be slower. `--sw-loop-reach` is how far the ring of a ping goes.

## On change

An icon that is the state of a button changes when the state does. The thing that holds it says it is on: `aria-pressed="true"`, `aria-checked="true"`, `aria-expanded="true"`, a `<label>` with a ticked box in it, or an open `<details>`. No script is needed for the last two. Press each one.

::: example nocode
<ul class="ds-y-grid ds-y-grid-six">
<li><label class="ds-y-box"><input class="sw-sr" type="checkbox"><span class="sw-sr">Play</span><span class="sw-on-swap"><svg class="sw-icon ds-y-big" aria-hidden="true"><use href="/icons.svg#start"/></svg><svg class="sw-icon ds-y-big" aria-hidden="true"><use href="/icons.svg#pause"/></svg></span></label><code class="ds-y-class">sw-on-swap</code><p><b>Play to pause.</b> One turns away as the other turns in</p></li>
<li><label class="ds-y-box"><input class="sw-sr" type="checkbox"><span class="sw-sr">Sound</span><span class="sw-on-swap"><svg class="sw-icon ds-y-big" aria-hidden="true"><use href="/icons.svg#sound"/></svg><svg class="sw-icon ds-y-big" aria-hidden="true"><use href="/icons.svg#mute"/></svg></span></label><code class="ds-y-class">sw-on-swap</code><p><b>Sound to none.</b> Any two icons, in one place</p></li>
<li><label class="ds-y-box"><input class="sw-sr" type="checkbox"><span class="sw-sr">Like</span><svg class="sw-icon ds-y-big sw-on-fill" aria-hidden="true"><use href="/icons.svg#heart"/></svg></label><code class="ds-y-class">sw-on-fill</code><p><b>A heart filling.</b> It fills and jumps once. Going off it only clears</p></li>
<li><label class="ds-y-box"><input class="sw-sr" type="checkbox"><span class="sw-sr">Keep</span><svg class="sw-icon ds-y-big sw-on-fill" aria-hidden="true"><use href="/icons.svg#bookmark"/></svg></label><code class="ds-y-class">sw-on-fill</code><p><b>Kept.</b> The same on a bookmark, a star, a bell</p></li>
<li><label class="ds-y-box"><input class="sw-sr" type="checkbox"><span class="sw-sr">Done</span><span class="sw-on-swap"><svg class="sw-icon ds-y-big" aria-hidden="true"><use href="/icons.svg#stop"/></svg><svg class="sw-icon ds-y-big sw-on-tick" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M4 12l5 5L20 6"/></svg></span></label><code class="ds-y-class">sw-on-tick</code><p><b>A tick drawing itself.</b> Not there until on, and then the pen writes it</p></li>
<li><label class="ds-y-box"><input class="sw-sr" type="checkbox"><span class="sw-sr">More</span><svg class="sw-icon ds-y-big sw-on-turn" style="--sw-on-turn: 45deg" aria-hidden="true"><use href="/icons.svg#plus"/></svg></label><code class="ds-y-class">sw-on-turn</code><p><b>A plus to a cross.</b> An eighth of a turn. With no number it goes half way round</p></li>
</ul>
:::

In real buttons they are small. Three of these are buttons a script turns on with `aria-pressed`. The copy button is the system's own `data-sw-copy`, which marks the button for a moment and lets go.

::: example
<ul class="ds-y-ways">
<li><span><label class="sw-btn"><input class="sw-sr" type="checkbox"><span class="sw-on-swap">{{icon start 16}}{{icon pause 16}}</span>Play</label></span><code class="ds-y-class">sw-on-swap</code><p>A label with a tick box in it. No script</p></li>
<li><span><button class="sw-btn" type="button" aria-pressed="false" data-ds-y-press><svg class="sw-icon sw-icon-sm sw-on-fill" aria-hidden="true"><use href="/icons.svg#heart"/></svg>Like</button></span><code class="ds-y-class">sw-on-fill</code><p>A button with <code>aria-pressed</code></p></li>
<li><span><button class="sw-btn" type="button" data-sw-copy="https://example.com/a-week-by-the-canal"><i class="sw-on-swap">{{icon copy 16}}<svg class="sw-icon sw-icon-sm sw-on-tick" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M4 12l5 5L20 6"/></svg></i><span>Copy link</span></button></span><code class="ds-y-class">sw-on-swap sw-on-tick</code><p>A copy mark turns into a tick and back</p></li>
<li><span><details class="sw-menu" data-sw-menu><summary class="sw-btn">Sort<svg class="sw-icon sw-icon-sm sw-on-turn" aria-hidden="true"><use href="/icons.svg#down"/></svg></summary><div class="sw-menu-panel"><a href="#on-change">Newest first</a><a href="#on-change">Oldest first</a></div></details></span><code class="ds-y-class">sw-on-turn</code><p>An open <code>details</code>. No script</p></li>
<li><span><button class="sw-btn" type="button" aria-pressed="false" data-ds-y-press><i class="sw-on-swap">{{icon plus 16}}<svg class="sw-icon sw-icon-sm sw-on-tick" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M4 12l5 5L20 6"/></svg></i>Follow</button></span><code class="ds-y-class">sw-on-swap sw-on-tick</code><p>A plus that becomes a tick</p></li>
<li><span><button class="sw-btn sw-btn-icon" type="button" aria-pressed="false" aria-label="Menu" data-ds-y-press><span class="sw-on-swap">{{icon menu}}{{icon close}}</span></button></span><code class="ds-y-class">sw-on-swap</code><p>A menu to a cross</p></li>
</ul>
:::

- **These are transitions.** They play when the state changes and never as the page arrives, so a page that opens with a heart already filled shows it filled and still.
- **`sw-on-swap` holds exactly two things.** The first shows when off, the second when on.
- **`sw-on-tick` needs `pathLength="1"`** on each line, as [drawing](/motion/drawing/) does. An icon out of the sprite has it. A tick written out can be written the way a hand writes it: `M4 12l5 5L20 6`.
- **The state is said in words too.** The icon changing is for the eye. The button's name and its `aria-pressed` are what a screen reader is told.

## In a video frame

All of it works in a [frame](/video/frame/): the distances are the frame's own, so a drop falls as far on a phone as it does at 1080p.

::: example replay nocode
<ul class="ds-y-grid ds-y-grid-wide">
<li><div class="sw-v-frame sw-v-frame-page"><p class="ds-y-scene"><span class="ds-y-scene-tile sw-fx-thud sw-after-4"><svg class="sw-icon sw-in-stamp" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l5 5L20 6"/></svg></span><span class="sw-in-fade sw-from-bottom sw-after-10">Saved</span></p></div><code class="ds-y-class">sw-in-stamp</code><p>A tick stamped onto its square, and the square gives</p></li>
<li><div class="sw-v-frame sw-v-frame-page"><p class="ds-y-scene"><svg class="sw-icon sw-in-land sw-loop-ping" style="--sw-in-delay: 1s" aria-hidden="true"><use href="/icons.svg#mic"/></svg><span class="sw-in-fade sw-from-bottom" style="--sw-in-delay: 1.3s">Recording</span></p></div><code class="ds-y-class">sw-in-land sw-loop-ping</code><p>It lands, and then a ring keeps leaving it</p></li>
<li><div class="sw-v-frame sw-v-frame-page"><p class="ds-y-scene"><svg class="sw-icon sw-in-drop sw-loop-ring" style="--sw-in-delay: 2s" aria-hidden="true"><use href="/icons.svg#bell"/></svg><span class="sw-in-fade sw-from-bottom" style="--sw-in-delay: 2.4s">One new reply</span></p></div><code class="ds-y-class">sw-in-drop sw-loop-ring</code><p>It drops in, and rings</p></li>
</ul>
:::

## The classes

| Class | What it does | Goes on |
| --- | --- | --- |
| `sw-in-land`, `sw-out-land` | Up from small on the spring, and back down | The icon |
| `sw-in-turn`, `sw-out-turn` | A quarter turn into place. `sw-from-right` turns it the other way | The icon |
| `sw-in-drop`, `sw-out-drop` | It falls, gives, and rests. From the top unless a side is given | The icon |
| `sw-in-grow`, `sw-out-grow` | Out of a point. With a side, the point is on that side | The icon |
| `sw-in-stamp` | Down from large and pressed in | The icon |
| `sw-fx-thud` | Gives once as a stamp lands | What holds a stamped icon |
| `sw-loop-float`, `-turn`, `-ping`, `-ring`, `-nod`, `-beat`, `-nudge`, `-blink`, `-wave` | A loop of the whole icon | The icon, or anything small |
| `sw-loop-bars`, `sw-loop-signal` | A loop of the icon's own lines | An `<svg>` or a `<g>` with the lines in the page |
| `sw-on-swap` | Two icons in one place. The second shows when on | A box round the two |
| `sw-on-fill`, `sw-on-tick`, `sw-on-turn` | Fills, draws itself, or turns when on | The icon |

::: note Less motion
Every animation here sits inside the reduced-motion guard. A reader who asked for less motion sees each icon where it belongs, a loop standing still, and a change of state shown at once: the second icon, the filled heart, the whole tick.
:::
