---
title: Once
summary: Four small movements that ask for one look when something has changed. Each plays one time and is then still.
order: 45
icon: eye
tile: 4
---

::: example replay four nocode
<div><div class="ds-once"><button class="sw-btn" type="button" aria-pressed="true">{{icon heart}}<span class="sw-once-count" style="--sw-in-delay: 0.2s">13</span></button></div><p class="sw-small"><b>Count.</b> The new figure comes up from under its own line<br><code>sw-once-count</code></p></div>
<div><div class="ds-once"><a class="sw-btn" href="#nudge">Next lesson<svg class="sw-icon sw-icon-sm sw-once-nudge" style="--sw-in-delay: 0.9s" aria-hidden="true"><use href="/icons.svg#go"/></svg></a></div><p class="sw-small"><b>Nudge.</b> A short way and back: this is the way on<br><code>sw-once-nudge</code></p></div>
<div><div class="ds-once"><span class="sw-tag sw-once-pulse" style="--sw-in-delay: 1.6s">3 new</span></div><p class="sw-small"><b>Pulse.</b> A ring leaves it and clears: this is new<br><code>sw-once-pulse</code></p></div>
<div><div class="ds-once"><input class="sw-input sw-once-shake" style="--sw-in-delay: 2.6s" type="text" value="4471" aria-label="The code we sent you" aria-invalid="true"></div><p class="sw-small"><b>Shake.</b> Side to side, less each time: no, not that<br><code>sw-once-shake</code></p></div>
:::

Here they play in turn so each can be seen. On a page there is one, and it has a reason: something changed.

## The rule

Most movement here answers a touch at the place that was touched, or brings a thing in. These four are for what is left: the thing is already on the page, and something about it has just changed. That change is the only reason it may move. It plays one time and stops. Nothing here loops.

::: example replay two nocode
<div><div class="ds-once" style="justify-items:start;gap:.75rem"><span class="sw-cluster">In the basket<span class="sw-count sw-count-ink"><span class="sw-once-count">3</span></span></span><a class="sw-btn" href="#the-rule">Add another</a></div><p class="sw-small"><b>Do.</b> One thing, when it changed. The reader added something and the count went up</p></div>
<div><div class="ds-once" style="justify-items:start;gap:.75rem"><span class="sw-cluster sw-once-nudge">In the basket<span class="sw-count sw-count-ink sw-once-pulse"><span class="sw-once-count">3</span></span></span><a class="sw-btn sw-once-pulse" href="#the-rule">Add another</a></div><p class="sw-small"><b>Do not.</b> Three at a time, as the page arrives. Nothing has changed, and nobody knows where to look</p></div>
:::

- **Once, when something changed.** A count went up, an answer was wrong, one step is left.
- **Never on load, for decoration.** A page that has just arrived has changed nothing yet.
- **Never two at a time.** Two things asking for one look get none.
- **Never the only way a thing is said.** The count is a figure, the wrong answer has its reason in words under it. The movement points at them; it does not replace them.

## Nudge

A short way and back, in four tenths of a second. It says which way to go: on an arrow, or on the one button left to press. It leans to the right unless it is given a side, the same sides an exit takes.

::: example replay two
<div><div class="ds-once"><a class="sw-btn sw-btn-ink" href="#nudge">Next lesson<svg class="sw-icon sw-icon-sm sw-once-nudge" aria-hidden="true"><use href="/icons.svg#go"/></svg></a></div><p class="sw-small"><code>sw-once-nudge</code> on the arrow</p></div>
<div><div class="ds-once"><a class="sw-btn sw-btn-quiet" href="#nudge">Six more below<svg class="sw-icon sw-icon-sm sw-once-nudge sw-to-bottom" aria-hidden="true"><use href="/icons.svg#arrow-down"/></svg></a></div><p class="sw-small"><code>sw-once-nudge sw-to-bottom</code></p></div>
:::

## Pulse

A ring in the colour of the words leaves the thing and clears as it goes, in seven tenths of a second. It says: this is new, or this is the one. For a tag, a count, a tile, one button.

::: example replay two
<div><div class="ds-once"><span class="sw-tag sw-once-pulse">3 new</span></div><p class="sw-small"><code>sw-once-pulse</code> on a tag</p></div>
<div><div class="ds-once"><button class="sw-btn sw-once-pulse" type="button">{{icon save}}Save your changes</button></div><p class="sw-small">On the one button left to press</p></div>
:::

It is drawn as a ring round the thing, so it follows the thing's own corners. It is not for a thing that floats, which already has a shadow where the ring would go.

## Shake

Side to side, less each time. Everybody reads it as no. It goes on the field that was wrong, never on the whole form, and the reason is always there in words.

::: example replay
<div class="sw-field" style="width:min(100%,20rem)">
<label class="sw-label" for="o-code">The code we sent you</label>
<input class="sw-input sw-once-shake" id="o-code" type="text" inputmode="numeric" value="4471" aria-invalid="true" aria-describedby="o-code-error">
<p class="sw-error" id="o-code-error">{{icon alert}}That is not the code. It has six figures.</p>
</div>
:::

## Count

The new figure comes up from under its own line, a little past it, and settles: the one place in this set where the [over curve](/motion/timing/) is used. It goes on the figure, not on the thing that holds it.

::: example replay two
<div><div class="ds-once"><button class="sw-btn" type="button" aria-pressed="true">{{icon heart}}<span class="sw-once-count">13</span></button></div><p class="sw-small">In a button that was just pressed</p></div>
<div><div class="ds-once"><span class="sw-cluster">In the basket<span class="sw-count sw-count-ink"><span class="sw-once-count">3</span></span></span></div><p class="sw-small">In a count</p></div>
:::

It is one tick. A figure that runs up through every number from nought makes a reader wait for something they came to read, and it is not here.

## How long

::: track 800
Nudge | 0 | 400
Pulse | 0 | 700
Shake | 0 | 400
Count | 0 | 400
:::

Every length is a token, and `sw-after-1` to `sw-after-12` make any of them wait, the way they make an entrance wait.

## Playing it

A once-motion plays when its class is put on the thing: when the page that carries it arrives, or when a script adds it after something happened. To play it a second time, take the class off and put it back.

```js
field.classList.remove('sw-once-shake');
void field.offsetWidth;
field.classList.add('sw-once-shake');
```

A thing has an entrance or a once-motion, not both. If something that arrives must also ask for a look, put the once-motion on a piece inside it.

::: note Less motion
All four sit inside the reduced-motion guard. A reader who asked for less motion sees the new figure, the error in words and the button, and nothing moves.
:::
