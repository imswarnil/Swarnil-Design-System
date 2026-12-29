---
title: Range
summary: A value set by feel, on a line with a knob.
group: Inputs
order: 30
css: range
icon: sliders
---

::: anatomy
<div class="sw-field" style="width:min(100%,22rem)">
<div class="sw-cluster sw-between"><label class="sw-label" for="r-vol">Volume</label><output class="sw-small sw-num" id="r-vol-says" for="r-vol">60</output></div>
<input class="sw-range" id="r-vol" type="range" min="0" max="100" value="60" style="--sw-at: 60%" data-sw-says="#r-vol-says">
</div>
---
.sw-label | The label | It has one, like any other [field](/components/field/) | left
output | The value | A knob on a line does not say what it is set to, so the number stands beside the label, with its unit | right
.sw-range | The line and the knob | A real `<input type="range">`. The line is a hairline, and up to the knob it is a bar of ink | bottom
:::

```html
<input class="sw-range" type="range" min="0" max="100" value="60"
	style="--sw-at: 60%" data-sw-says="#volume-says">
```

`--sw-at` is where the knob is, as a share of the line. `system.js` keeps it up to date as the knob moves, and writes the value into the element named by `data-sw-says`. Set it once in the HTML so the bar is right before the script has run. Without the script the knob still works; the bar just does not follow it in every browser.

## Three of them

::: example grid nocode
<div><div class="sw-field"><div class="sw-cluster sw-between"><label class="sw-label" for="r-speed">Playback speed</label><span class="sw-small sw-num"><output id="r-speed-says" for="r-speed">1.25</output> times</span></div><input class="sw-range" id="r-speed" type="range" min="0.5" max="2" step="0.25" value="1.25" style="--sw-at: 50%" data-sw-says="#r-speed-says"></div><p class="sw-small"><b>With a unit.</b> The <code>&lt;output&gt;</code> is the number, and the unit follows it</p></div>
<div><div class="sw-field"><div class="sw-cluster sw-between"><label class="sw-label" for="r-cols">Pictures in a row</label><output class="sw-small sw-num" id="r-cols-says" for="r-cols">3</output></div><input class="sw-range" id="r-cols" type="range" min="1" max="5" step="1" value="3" style="--sw-at: 50%" data-sw-says="#r-cols-says"></div><p class="sw-small"><b>In steps.</b> <code>step</code> makes the knob stop at set places, when only a few values make sense</p></div>
<div><div class="sw-field"><label class="sw-label" for="r-off">Brightness</label><input class="sw-range" id="r-off" type="range" value="30" style="--sw-at: 30%" disabled></div><p class="sw-small"><b>Disabled.</b> Faint, and the knob does not move</p></div>
:::

Move one with the keyboard: the ring is drawn round the knob, because the knob is the thing being moved.

## When to use it

- For an amount where roughly right is right: a volume, a size, a speed.
- When the change can be seen or heard as the knob moves.
- Not for an exact number, such as a price or a year. That is a [field](/components/field/) with `type="number"`.
- Not for a choice among a few named things, which is a [choice](/components/choice/).

## Do and do not

::: do
<div class="sw-field" style="width:100%"><div class="sw-cluster sw-between"><label class="sw-label" for="r-do">Volume</label><output class="sw-small sw-num" for="r-do">60</output></div><input class="sw-range" id="r-do" type="range" value="60" style="--sw-at: 60%"></div>
---
A label above, the value beside it, the range underneath.
:::
::: dont
<div style="width:100%"><input class="sw-range" type="range" value="60" style="--sw-at: 60%" aria-label="Volume"></div>
---
No label and no number. Nobody can tell 60 from 70 by looking at a line.
:::

## Accessibility

- Left and right move the knob one step. Home and End go to the ends.
- The knob is ink on the page, far above three to one. The line is three to one.
- The knob is twenty pixels, and the input is taller than it looks, so a thumb can find it.
