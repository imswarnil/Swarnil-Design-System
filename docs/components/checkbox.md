---
title: Tick box
summary: A yes or a no that waits for the form to be sent.
group: Inputs
order: 22
css: check
icon: checks
---

::: example column
<fieldset class="sw-checks" style="margin-inline:auto">
<legend class="sw-label">Tell me about</legend>
<label class="sw-check"><input type="checkbox" checked><span>New videos</span></label>
<label class="sw-check"><input type="checkbox"><span>New writing</span></label>
<label class="sw-check"><input type="checkbox"><span>Live streams<small>About an hour before one starts.</small></span></label>
</fieldset>
:::

## When to use it

- For any number of yeses from a list: none, one, or all of them.
- For a single yes that goes with a form: "Remember me on this computer".

If only one of the list can be chosen, use a [radio](/components/radio/). If the yes takes effect the moment it is pressed, with no form to send, use a [switch](/components/switch/).

## How it is built

A real `<input type="checkbox">` inside its `<label>`, with the class on the label. The words are part of the target, so the whole line can be pressed, and the keyboard works with nothing added.

```html
<label class="sw-check">
	<input type="checkbox" name="videos">
	<span>New videos</span>
</label>
```

## The tick draws itself

Tick a box and the tick is drawn from the left: the short stroke, then the long one. Untick it and the tick is simply gone, because taking something back should not be a show. Press these.

::: example
<label class="sw-check"><input type="checkbox"><span>Press me</span></label>
<label class="sw-check"><input type="checkbox" checked><span>And me</span></label>
:::

With less motion asked for, the tick appears at once.

## States

::: example
<label class="sw-check"><input type="checkbox"><span>Off</span></label>
<label class="sw-check"><input type="checkbox" checked><span>On</span></label>
<label class="sw-check"><input type="checkbox" data-sw-mixed><span>Some of them</span></label>
<label class="sw-check"><input type="checkbox" disabled><span>Not available</span></label>
<label class="sw-check"><input type="checkbox" checked disabled><span>On, and fixed</span></label>
:::

"Some of them" is a box that stands for a group in which some are ticked and some are not. HTML has no attribute for it, so the box carries `data-sw-mixed` and `system.js` tells the browser. It draws a bar in place of a tick.

## A second line

A `<small>` inside the words adds a line of explanation under them.

::: example column
<div style="max-width:24rem;margin-inline:auto">
<label class="sw-check"><input type="checkbox" checked><span>Remember me on this computer<small>You will stay signed in for thirty days.</small></span></label>
</div>
:::

## Side by side

`sw-checks-row` sets two or three short answers on one line. Longer lists go one under another, which is easier to read down.

::: example column
<fieldset class="sw-checks sw-checks-row" style="margin-inline:auto">
<legend class="sw-label">Show</legend>
<label class="sw-check"><input type="checkbox" checked><span>Videos</span></label>
<label class="sw-check"><input type="checkbox" checked><span>Writing</span></label>
<label class="sw-check"><input type="checkbox"><span>Shorts</span></label>
</fieldset>
:::

## When one has to be ticked

A box that must be ticked and was not gets a heavier edge, and the reason is written under it.

::: example column
<fieldset class="sw-checks" style="margin-inline:auto">
<legend class="sw-sr">Agreement</legend>
<label class="sw-check"><input type="checkbox" aria-invalid="true" aria-describedby="c-err"><span>I have read the house rules</span></label>
<p class="sw-error" id="c-err">{{icon alert}}Tick this to post your note</p>
</fieldset>
:::

## Words beside a tick box

- Write it so that ticking means yes: **Email me new posts**, not "Do not email me".
- Sentence case, no full stop.
- A group has a question above it as its `<legend>`.

::: do
<label class="sw-check"><input type="checkbox" checked><span>Email me when someone replies</span></label>
---
Ticked means it will happen.
:::
::: dont
<label class="sw-check"><input type="checkbox" checked><span>Do not stop emailing me replies</span></label>
---
A double negative. Nobody knows what the tick means.
:::

## Accessibility

- A group of boxes is a `<fieldset>` with a `<legend>`. The legend is read out before each box in it.
- The box is twenty pixels, but the target is the whole label and is as tall as `--sw-control`.
- Space ticks and unticks. Tab moves to the next box.
- On and off differ by a filled box and a tick, not by a colour.
