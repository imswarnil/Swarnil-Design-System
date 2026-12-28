---
title: Range
summary: A value set by feel, on a line with a knob.
group: Inputs
order: 30
css: range
icon: sliders
---

::: example column
<div class="sw-field" style="max-width:24rem;width:100%;margin-inline:auto">
<div class="sw-cluster sw-between"><label class="sw-label" for="r-vol">Volume</label><output class="sw-small sw-num" id="r-vol-says" for="r-vol">60</output></div>
<input class="sw-range" id="r-vol" type="range" min="0" max="100" value="60" style="--sw-at: 60%" data-sw-says="#r-vol-says">
</div>
:::

## When to use it

- For an amount where roughly right is right: a volume, a size, a speed, how much of something.
- When the change can be seen or heard as the knob moves.

Not for anything that needs an exact number, such as a price or a year. That is a [field](/components/field/) with `type="number"`. And not for a choice among a few named things, which is a [choice](/components/choice/).

## How it is built

A real `<input type="range">` with one class. The line is a hairline. Up to the knob it is drawn as a bar of ink, so the amount can be read at a glance.

```html
<input class="sw-range" type="range" min="0" max="100" value="60"
	style="--sw-at: 60%" data-sw-says="#volume-says">
```

`--sw-at` is where the knob is, as a share of the line. `system.js` keeps it up to date as the knob moves, and writes the value into the element named by `data-sw-says`. Set it once in the HTML so the bar is right before the script has run. Without the script the knob still works. The bar just does not follow it in every browser.

## Say the value

A knob on a line does not say what it is set to. Put the number beside the label in an `<output>`, with its unit.

::: example column
<div class="sw-field" style="max-width:24rem;width:100%;margin-inline:auto">
<div class="sw-cluster sw-between"><label class="sw-label" for="r-speed">Playback speed</label><span class="sw-small sw-num"><output id="r-speed-says" for="r-speed">1.25</output> times</span></div>
<input class="sw-range" id="r-speed" type="range" min="0.5" max="2" step="0.25" value="1.25" style="--sw-at: 50%" data-sw-says="#r-speed-says">
</div>
:::

## Steps

`step` makes the knob stop at set places. Use it when only a few values make sense.

::: example column
<div class="sw-field" style="max-width:24rem;width:100%;margin-inline:auto">
<div class="sw-cluster sw-between"><label class="sw-label" for="r-cols">Pictures in a row</label><output class="sw-small sw-num" id="r-cols-says" for="r-cols">3</output></div>
<input class="sw-range" id="r-cols" type="range" min="1" max="5" step="1" value="3" style="--sw-at: 50%" data-sw-says="#r-cols-says">
</div>
:::

## States

::: example column
<div class="sw-field" style="max-width:24rem;width:100%;margin-inline:auto">
<label class="sw-label" for="r-off">Disabled</label>
<input class="sw-range" id="r-off" type="range" value="30" style="--sw-at: 30%" disabled>
</div>
:::

The keyboard's ring is drawn round the knob, because the knob is the thing being moved.

## Rules

::: do
A label above, the value beside it, the range underneath.
:::
::: dont
A range with no number shown. Nobody can tell 60 from 70 by looking at a line.
:::

## Accessibility

- It has a `<label>`, like any other field.
- Left and right move the knob one step. Home and End go to the ends.
- The knob is ink on the page, far above three to one. The line is three to one.
- The knob is twenty pixels, and the input is taller than it looks, so a thumb can find it.
