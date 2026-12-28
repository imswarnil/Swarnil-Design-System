---
title: Progress and meter
summary: How far along, or how much of a whole, as a bar with its words beside it.
group: Feedback
order: 50
css: meter
icon: gauge
---

::: example column
<div class="sw-meter" style="max-width:26rem;width:100%;margin-inline:auto">
<div class="sw-meter-top"><label class="sw-meter-name" for="p-up">Sending canal-evening.jpg</label><span class="sw-meter-says">62%</span></div>
<progress id="p-up" value="62" max="100">62%</progress>
</div>
:::

## When to use it

Three things look alike and are not the same.

- **Progress** is something on its way to finishing: a file being sent, a video being read. It is a `<progress>`.
- **A meter** is an amount that just is: how much room is used, how far through a course. It is not going anywhere by itself.
- **Steps** are a count of a few: lesson 2 of 5.

For a wait with no way of knowing how long, and nothing to show how far, use a [loader](/components/loader/).

## The bar and its words

A bar alone says "some". So the bar never stands without words: what it is measuring on the left, the amount on the right. `sw-meter` holds the two lines.

```html
<div class="sw-meter">
	<div class="sw-meter-top">
		<label class="sw-meter-name" for="up">Sending canal-evening.jpg</label>
		<span class="sw-meter-says">62%</span>
	</div>
	<progress id="up" value="62" max="100">62%</progress>
</div>
```

The bar is ink on the soft ground. There is no green for done and no red for nearly full: the words say that.

## When it is not known how far

A `<progress>` with no `value`. A third of the bar is drawn, and it moves from side to side while the wait goes on. With less motion asked for it stands still in the middle, and the words carry it.

::: example column
<div class="sw-meter" style="max-width:26rem;width:100%;margin-inline:auto">
<div class="sw-meter-top"><label class="sw-meter-name" for="p-wait">Reading the video</label><span class="sw-meter-says">A minute or so</span></div>
<progress id="p-wait">Working</progress>
</div>
:::

## A meter

An amount that is not on its way anywhere. A `<div>` with `role="meter"`, its numbers in `aria-` attributes, and `--sw-at` for how full to draw it.

::: example column
<div class="sw-stack" style="max-width:26rem;width:100%;margin-inline:auto">
<div class="sw-meter">
<div class="sw-meter-top"><span class="sw-meter-name" id="m-course">The course</span><span class="sw-meter-says">7 of 12 lessons</span></div>
<div class="sw-meter-bar" role="meter" aria-labelledby="m-course" aria-valuemin="0" aria-valuemax="12" aria-valuenow="7" aria-valuetext="7 of 12 lessons" style="--sw-at: 58.3%"></div>
</div>
<div class="sw-meter">
<div class="sw-meter-top"><span class="sw-meter-name" id="m-room">Room for pictures</span><span class="sw-meter-says">1.6 of 2 GB used</span></div>
<div class="sw-meter-bar" role="meter" aria-labelledby="m-room" aria-valuemin="0" aria-valuemax="2" aria-valuenow="1.6" aria-valuetext="1.6 of 2 gigabytes used" style="--sw-at: 80%"></div>
</div>
</div>
:::

The inline `style` here is data, not decoration: it is the amount.

## Steps

A short bar for each of a few, ink up to and including where you are. An ordered list, with `aria-current="step"` on the current one. Everything before it is drawn as done without being told.

::: example column
<div class="sw-meter" style="max-width:26rem;width:100%;margin-inline:auto">
<div class="sw-meter-top"><span class="sw-meter-name">Your profile</span><span class="sw-meter-says">Step 2 of 5</span></div>
<ol class="sw-meter-steps" aria-label="Step 2 of 5"><li></li><li aria-current="step"></li><li></li><li></li><li></li></ol>
</div>
:::

Up to about seven. Beyond that the bars are too short to count, and it is a meter.

## Words beside a bar

- Name what is being measured, as it is happening: **Sending canal-evening.jpg**.
- Give the amount in the unit the reader thinks in: "7 of 12 lessons" before "58%", "A minute or so" before a bare bar.
- When it finishes, do not leave a full bar on the page. Replace it with a [message](/components/message/).

::: do
"7 of 12 lessons"
:::
::: dont
"58.3% complete". Nobody counts a course in tenths of a percent.
:::

## Accessibility

- `<progress>` is announced with its value. Join the name to it with a `<label>`.
- A meter drawn with a `<div>` needs `role="meter"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, and `aria-valuetext` when the plain number would not make sense by itself.
- The amount is always in words beside the bar, so nothing is said by the length of a bar alone.
