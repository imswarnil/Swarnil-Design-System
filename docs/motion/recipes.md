---
title: Recipes
summary: Twelve movements to copy whole. Each is plain HTML and classes that are already in the stylesheet.
order: 80
icon: copy
---

Twelve movements, each with the classes that make it. Press **Replay** to see them again; the code for each is below.

::: example replay two nocode
<div><div class="ds-recipe"><h2 class="sw-h2 sw-in-slide sw-from-bottom" data-sw-split="words">What the move actually cost</h2></div><p class="sw-small"><a href="#a-title-word-by-word"><b>1. A title, word by word</b></a><br><code>sw-in-slide sw-from-bottom</code> and <code>data-sw-split="words"</code></p></div>
<div><div class="ds-recipe"><h2 class="sw-h2 sw-in-wipe sw-from-left sw-slow">A flat in two weeks</h2><p class="sw-ui sw-quiet sw-in-fade sw-from-bottom sw-after-3">Eleven viewings, one question.</p></div><p class="sw-small"><a href="#a-title-and-the-line-under-it"><b>2. A title and the line under it</b></a><br><code>sw-in-wipe sw-from-left sw-slow</code>, then <code>sw-in-fade sw-from-bottom sw-after-3</code></p></div>
<div><div class="ds-recipe"><ul class="sw-rows sw-stagger" style="width:100%">
<li class="sw-in-fade sw-from-bottom"><a class="sw-row" href="#a-list-a-row-at-a-time"><span class="sw-row-num">1</span><span><span class="sw-row-name">Why it broke</span></span></a></li>
<li class="sw-in-fade sw-from-bottom"><a class="sw-row" href="#a-list-a-row-at-a-time"><span class="sw-row-num">2</span><span><span class="sw-row-name">The fix</span></span></a></li>
<li class="sw-in-fade sw-from-bottom"><a class="sw-row" href="#a-list-a-row-at-a-time"><span class="sw-row-num">3</span><span><span class="sw-row-name">What I would do differently</span></span></a></li>
</ul></div><p class="sw-small"><a href="#a-list-a-row-at-a-time"><b>3. A list, a row at a time</b></a><br><code>sw-stagger</code> on the list, <code>sw-in-fade sw-from-bottom</code> on each item</p></div>
<div><div class="ds-recipe"><figure style="display:grid;gap:.5rem;width:min(100%,16rem);margin:0">
<img class="sw-in-wipe sw-from-left sw-slow" src="/assets/photos/canal-town.jpg" alt="A canal between old houses, early in the day" width="1600" height="1067" loading="lazy" style="border-radius:.75rem;aspect-ratio:2/1;object-fit:cover">
<figcaption class="sw-small sw-in-rise sw-after-4">The canal, before anyone else was up.</figcaption>
</figure></div><p class="sw-small"><a href="#a-picture-that-opens"><b>4. A picture that opens</b></a><br><code>sw-in-wipe sw-from-left sw-slow</code>, caption <code>sw-in-rise sw-after-4</code></p></div>
<div><div class="ds-recipe ds-recipe-top"><details class="sw-menu" data-sw-menu><summary class="sw-btn">Share{{icon down 16}}</summary><div class="sw-menu-panel"><a href="#a-menu">{{icon link}}<span>Copy the link</span></a><a href="#a-menu">{{icon mail}}<span>Send by email</span></a></div></details></div><p class="sw-small"><a href="#a-menu"><b>5. A menu</b></a><br>Nothing to add. Press it: <code>sw-menu</code> drops from its button by itself</p></div>
<div><div class="ds-recipe"><p class="sw-msg sw-in-fade sw-from-bottom sw-out-fade" style="--sw-hold: 3s">{{icon check}}Copied. The link is on your clipboard.</p></div><p class="sw-small"><a href="#a-message-that-comes-and-goes"><b>6. A message that comes and goes</b></a><br><code>sw-in-fade sw-from-bottom sw-out-fade</code> and <code>--sw-hold: 3s</code></p></div>
<div><div class="ds-recipe"><section class="sw-in-rise" data-sw-reveal style="width:100%"><h3 class="sw-h3">Writing</h3><p class="sw-ui sw-quiet">This block waits until it has been scrolled to.</p></section></div><p class="sw-small"><a href="#a-section-that-waits"><b>7. A section that waits</b></a><br><code>sw-in-rise</code> and <code>data-sw-reveal</code></p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><div class="sw-v-lower sw-in-build sw-out-build" style="--sw-hold: 2.5s"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><a href="#a-lower-third-in-two-classes"><b>8. A lower third in two classes</b></a><br><code>sw-in-build sw-out-build</code></p></div>
<div><div class="ds-recipe"><p class="sw-cluster" style="--sw-cluster:var(--sw-space-3)"><svg class="sw-icon sw-icon-xl sw-in-draw" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M12 2a10 10 0 1 1 0 20a10 10 0 1 1 0-20"/><path pathLength="1" d="M7.5 12.5l3 3 6-7"/></svg><b class="sw-in-fade sw-from-left sw-after-4">Sent. Thank you.</b></p></div><p class="sw-small"><a href="#a-tick-drawn"><b>9. A tick, drawn</b></a><br><code>sw-in-draw</code> on the SVG, then the words <code>sw-in-fade sw-from-left sw-after-4</code></p></div>
<div><div class="ds-recipe"><span class="sw-mark sw-mark-lg"><span class="sw-mark-tile sw-in-pop">S</span><span class="sw-mark-word sw-in-wipe sw-from-left sw-after-2">swarnil</span></span></div><p class="sw-small"><a href="#the-mark-arriving"><b>10. The mark, arriving</b></a><br><code>sw-in-pop</code> on the square, the name <code>sw-in-wipe sw-from-left sw-after-2</code></p></div>
<div><div class="ds-recipe"><button class="sw-btn" type="button" aria-pressed="true">{{icon heart}}<span class="sw-once-count">13</span></button></div><p class="sw-small"><a href="#a-count-that-went-up"><b>11. A count that went up</b></a><br><code>sw-once-count</code> on the figure</p></div>
<div><div class="ds-recipe"><div class="sw-field" style="width:min(100%,17rem)"><label class="sw-label" for="r-code">The code we sent you</label><input class="sw-input sw-once-shake" id="r-code" type="text" inputmode="numeric" value="4471" aria-invalid="true" aria-describedby="r-code-error"><p class="sw-error" id="r-code-error">{{icon alert}}That is not the code. It has six figures.</p></div></div><p class="sw-small"><a href="#a-wrong-answer"><b>12. A wrong answer</b></a><br><code>sw-once-shake</code> on the field that was wrong</p></div>
:::

The first and the seventh need `system.js`. Without it they still arrive, in one piece. The last two play when their class is put on, so a script of yours adds it when the thing happens.

## A title, word by word

Each word comes up from behind its own baseline, one beat after the one before.

```html
<h2 class="sw-h1 sw-in-slide sw-from-bottom" data-sw-split="words">What the move actually cost</h2>
```

## A title and the line under it

The title is wiped on from the left. The line under it clears three beats later.

```html
<h2 class="sw-h1 sw-in-wipe sw-from-left sw-slow">A flat in two weeks</h2>
<p class="sw-lead sw-in-fade sw-from-bottom sw-after-3">Eleven viewings, one question, and what I would ask first next time.</p>
```

## A list, a row at a time

`sw-stagger` on the list, an entrance on each item.

```html
<ul class="sw-rows sw-stagger">
  <li class="sw-in-fade sw-from-bottom"><a class="sw-row" href="/why-it-broke/">…</a></li>
  <li class="sw-in-fade sw-from-bottom"><a class="sw-row" href="/the-fix/">…</a></li>
  <li class="sw-in-fade sw-from-bottom"><a class="sw-row" href="/next-time/">…</a></li>
</ul>
```

## A picture that opens

The picture is uncovered from the left. Its caption rises four beats later, while the picture is still settling.

```html
<figure>
  <img class="sw-in-wipe sw-from-left sw-slow" src="canal-town.jpg" alt="A canal between old houses, early in the day">
  <figcaption class="sw-small sw-in-rise sw-after-4">The canal, before anyone else was up.</figcaption>
</figure>
```

For a picture that opens into a window from a thumbnail, use `sw-in-scale` on the window.

## A menu

Nothing to add. A menu drops from its button and a fold turns its arrow by themselves; both are in the stylesheet.

```html
<details class="sw-menu" data-sw-menu>
  <summary class="sw-btn">Share</summary>
  <div class="sw-menu-panel">
    <a href="/copy/"><span>Copy the link</span></a>
    <a href="/email/"><span>Send by email</span></a>
  </div>
</details>
```

## A message that comes and goes

What a page says back after you did something. It comes up from below, stays for three seconds, and clears. With an entrance and an exit on one element, `--sw-hold` is how long it stays.

```html
<p class="sw-msg sw-in-fade sw-from-bottom sw-out-fade" style="--sw-hold: 3s">Copied. The link is on your clipboard.</p>
```

For one that floats over the page, see [Toast](/components/toast/).

## A section that waits

The section rises when it has scrolled into view, once.

```html
<section class="sw-in-rise" data-sw-reveal>
  <h3 class="sw-h3">Writing</h3>
  …
</section>
```

## A lower third in two classes

The square arrives, the bar opens out of it to the right, and the name and the line follow. It stays, and goes the way it came. One element, two classes.

```html
<div class="sw-v-frame">
  <img class="sw-v-ground" src="talk.jpg" alt="">
  <div class="sw-v-lower sw-in-build sw-out-build">
    <span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span>
    <span class="sw-v-lower-text">
      <b class="sw-v-lower-name">Swarnil Singhai</b>
      <small class="sw-v-lower-line">imswarnil.com</small>
    </span>
  </div>
</div>
```

The rest of them are on [Lower thirds](/video/lower-thirds/).

## A tick, drawn

For the moment after something is sent. The ring is drawn, then the tick, each the way a hand would write it, and the words follow from the left. The lines are in the page, not in the icon file, so each one has `pathLength="1"`.

```html
<p class="sw-cluster">
  <svg class="sw-icon sw-icon-xl sw-in-draw" viewBox="0 0 24 24" aria-hidden="true">
    <path pathLength="1" d="M12 2a10 10 0 1 1 0 20a10 10 0 1 1 0-20"/>
    <path pathLength="1" d="M7.5 12.5l3 3 6-7"/>
  </svg>
  <b class="sw-in-fade sw-from-left sw-after-4">Sent. Thank you.</b>
</p>
```

More of this on [Drawing a line](/motion/drawing/).

## The mark, arriving

For a page that stands alone: a sign-in page, the first frame of a video. The square comes up to its size, a little past it, and back. The name is wiped on two beats later.

```html
<span class="sw-mark sw-mark-lg">
  <span class="sw-mark-tile sw-in-pop">S</span>
  <span class="sw-mark-word sw-in-wipe sw-from-left sw-after-2">swarnil</span>
</span>
```

Not on the bar across the top of every page. A reader meets that on every page, and it should simply be there.

## A count that went up

The new figure comes up from under its own line. The class goes on the figure, at the moment it changes.

```html
<button class="sw-btn" type="button" aria-pressed="true">
  <svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#heart"/></svg>
  <span class="sw-once-count">13</span>
</button>
```

## A wrong answer

The field that was wrong shakes once, and the reason is in words under it. The shake only points at the words.

```html
<div class="sw-field">
  <label class="sw-label" for="code">The code we sent you</label>
  <input class="sw-input sw-once-shake" id="code" inputmode="numeric" aria-invalid="true" aria-describedby="code-error">
  <p class="sw-error" id="code-error">That is not the code. It has six figures.</p>
</div>
```

To play either of these a second time, take the class off and put it back: see [Once](/motion/once/#playing-it).

## Before you copy

- One recipe per view. Two things arriving at once is the thing these rules exist to stop, and two things asking for a look at once get none.
- Do not change the lengths. If something feels slow, it is probably too large, not too slow.
- Check it with less motion switched on. Each of these is simply in place, and the message is simply shown.
