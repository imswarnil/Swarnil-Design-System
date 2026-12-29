---
title: Tick box
summary: A yes or a no that waits for the form to be sent.
group: Inputs
order: 22
css: check
icon: checks
---

::: anatomy
<fieldset class="sw-checks">
<legend class="sw-label">Tell me about</legend>
<label class="sw-check"><input type="checkbox" checked><span>New videos</span></label>
<label class="sw-check"><input type="checkbox"><span>New writing</span></label>
<label class="sw-check"><input type="checkbox"><span>Live streams<small>About an hour before one starts.</small></span></label>
</fieldset>
---
legend | The question | The `<legend>` of a `<fieldset class="sw-checks">`. It is read out before each box | right
.sw-check > input | The box | A real `<input type="checkbox">` inside its `<label>`, so the keyboard works with nothing added | left
.sw-check > span | The words | Part of the target: the whole line can be pressed | right
small | A second line | A `<small>` inside the words | right
:::

```html
<label class="sw-check">
	<input type="checkbox" name="videos">
	<span>New videos</span>
</label>
```

For any number of yeses from a list, or one yes that goes with a form. If only one can be chosen, use a [radio](/components/radio/). If it takes effect the moment it is pressed, use a [switch](/components/switch/).

## The tick draws itself

Tick a box and the tick is drawn from the left: the short stroke, then the long one. Untick it and the tick is simply gone, because taking something back should not be a show. Press these.

::: example
<label class="sw-check"><input type="checkbox"><span>Press me</span></label>
<label class="sw-check"><input type="checkbox" checked><span>And me</span></label>
:::

With less motion asked for, the tick appears at once.

## States

::: example grid nocode
<div><div class="ds-spec"><label class="sw-check"><input type="checkbox"><span>Off</span></label><label class="sw-check"><input type="checkbox" checked><span>On</span></label></div><p class="sw-small"><b>Off and on.</b> A filled box and a tick, not a colour</p></div>
<div><div class="ds-spec"><label class="sw-check"><input type="checkbox" data-sw-mixed><span>Some of them</span></label></div><p class="sw-small"><b>Mixed.</b> A box that stands for a group, some ticked. <code>data-sw-mixed</code>, and <code>system.js</code> tells the browser. A bar in place of a tick</p></div>
<div><div class="ds-spec"><label class="sw-check"><input type="checkbox" disabled><span>Not available</span></label><label class="sw-check"><input type="checkbox" checked disabled><span>Fixed</span></label></div><p class="sw-small"><b>Disabled.</b> Faint, off or on</p></div>
<div><fieldset class="sw-checks"><legend class="sw-sr">Agreement</legend><label class="sw-check"><input type="checkbox" aria-invalid="true" aria-describedby="c-err"><span>I have read the house rules</span></label><p class="sw-error" id="c-err">{{icon alert}}Tick this to post your note</p></fieldset><p class="sw-small"><b>It had to be ticked.</b> <code>aria-invalid="true"</code>. A heavier edge, and the reason under it</p></div>
<div><fieldset class="sw-checks sw-checks-row"><legend class="sw-label">Show</legend><label class="sw-check"><input type="checkbox" checked><span>Videos</span></label><label class="sw-check"><input type="checkbox" checked><span>Writing</span></label></fieldset><p class="sw-small"><b>Side by side.</b> <code>sw-checks-row</code>, for two or three short answers. Longer lists go one under another</p></div>
<div><label class="sw-check"><input type="checkbox" checked><span>Remember me on this computer<small>You will stay signed in for thirty days.</small></span></label><p class="sw-small"><b>One alone.</b> A single yes at the foot of a form</p></div>
:::

## Do and do not

::: do
<label class="sw-check"><input type="checkbox" checked><span>Email me when someone replies</span></label>
---
Ticked means it will happen. Sentence case, no full stop.
:::
::: dont
<label class="sw-check"><input type="checkbox" checked><span>Do not stop emailing me replies</span></label>
---
A double negative. Nobody knows what the tick means.
:::

## Accessibility

- A group of boxes is a `<fieldset>` with a `<legend>`.
- The box is twenty pixels, but the target is the whole label and is as tall as `--sw-control`.
- Space ticks and unticks. Tab moves to the next box.
