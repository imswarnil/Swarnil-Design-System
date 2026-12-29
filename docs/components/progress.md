---
title: Progress and meter
summary: How far along, or how much of a whole, as a bar with its words beside it.
group: Feedback
order: 50
css: meter
icon: gauge
---

::: anatomy
<div class="sw-meter" style="width:min(100%,22rem)">
<div class="sw-meter-top"><label class="sw-meter-name" for="p-up">Sending canal-evening.jpg</label><span class="sw-meter-says">62%</span></div>
<progress id="p-up" value="62" max="100">62%</progress>
</div>
---
.sw-meter-name | What is measured | Named as it is happening. A bar alone says "some", so the bar never stands without words | left
.sw-meter-says | How much | In the unit the reader thinks in: "7 of 12 lessons" before "58%" | right
progress | The bar | Ink on the soft ground. There is no green for done and no red for nearly full: the words say that | bottom
:::

```html
<div class="sw-meter">
	<div class="sw-meter-top">
		<label class="sw-meter-name" for="up">Sending canal-evening.jpg</label>
		<span class="sw-meter-says">62%</span>
	</div>
	<progress id="up" value="62" max="100">62%</progress>
</div>
```

## Three that look alike

::: example grid nocode
<div><div class="sw-meter"><div class="sw-meter-top"><label class="sw-meter-name" for="p-three">Sending</label><span class="sw-meter-says">62%</span></div><progress id="p-three" value="62" max="100">62%</progress></div><p class="sw-small"><b>Progress.</b> Something on its way to finishing: a file being sent, a video being read. A <code>&lt;progress&gt;</code></p></div>
<div><div class="sw-meter"><div class="sw-meter-top"><span class="sw-meter-name" id="m-three">Room for pictures</span><span class="sw-meter-says">1.6 of 2 GB</span></div><div class="sw-meter-bar" role="meter" aria-labelledby="m-three" aria-valuemin="0" aria-valuemax="2" aria-valuenow="1.6" aria-valuetext="1.6 of 2 gigabytes used" style="--sw-at: 80%"></div></div><p class="sw-small"><b>A meter.</b> An amount that just is, and is not going anywhere by itself. <code>sw-meter-bar</code> with <code>role="meter"</code></p></div>
<div><div class="sw-meter"><div class="sw-meter-top"><span class="sw-meter-name">Your profile</span><span class="sw-meter-says">Step 2 of 5</span></div><ol class="sw-meter-steps" aria-label="Step 2 of 5"><li></li><li aria-current="step"></li><li></li><li></li><li></li></ol></div><p class="sw-small"><b>Steps.</b> A count of a few. <code>sw-meter-steps</code>, an ordered list with <code>aria-current="step"</code> on the current one</p></div>
:::

- A meter's numbers go in `aria-` attributes, and `--sw-at` says how full to draw it. That inline `style` is data, not decoration.
- Steps before the current one are drawn as done without being told. Up to about seven: beyond that the bars are too short to count, and it is a meter.

```html
<div class="sw-meter-bar" role="meter" aria-labelledby="course"
	aria-valuemin="0" aria-valuemax="12" aria-valuenow="7"
	aria-valuetext="7 of 12 lessons" style="--sw-at: 58.3%"></div>

<ol class="sw-meter-steps" aria-label="Step 2 of 5">
	<li></li><li aria-current="step"></li><li></li><li></li><li></li>
</ol>
```

## When it is not known how far

A `<progress>` with no `value`. A third of the bar is drawn, and it moves from side to side while the wait goes on. With less motion asked for it stands still in the middle, and the words carry it.

::: example
<div class="sw-meter" style="width:min(100%,26rem)">
<div class="sw-meter-top"><label class="sw-meter-name" for="p-wait">Reading the video</label><span class="sw-meter-says">A minute or so</span></div>
<progress id="p-wait">Working</progress>
</div>
:::

For a wait with nothing to show how far and no bar worth drawing, use a [loader](/components/loader/).

## Where it stands

Under the thing it measures, as wide as that thing.

::: example column
<div style="max-width:30rem;width:100%;margin-inline:auto;display:grid;gap:1rem">
<div><p class="sw-h3">The camera you already have</p><p class="sw-small" style="margin-top:.25rem">Six lessons, no new gear.</p></div>
<div class="sw-meter">
<div class="sw-meter-top"><span class="sw-meter-name" id="m-course">Your place</span><span class="sw-meter-says">4 of 6 lessons</span></div>
<div class="sw-meter-bar" role="meter" aria-labelledby="m-course" aria-valuemin="0" aria-valuemax="6" aria-valuenow="4" aria-valuetext="4 of 6 lessons" style="--sw-at: 66.6%"></div>
</div>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#top">Carry on with lesson 5</a></p>
</div>
:::

## Do and do not

::: do
<div class="sw-meter" style="width:100%"><div class="sw-meter-top"><span class="sw-meter-name" id="m-do">The course</span><span class="sw-meter-says">7 of 12 lessons</span></div><div class="sw-meter-bar" role="meter" aria-labelledby="m-do" aria-valuemin="0" aria-valuemax="12" aria-valuenow="7" style="--sw-at: 58.3%"></div></div>
---
What is measured, and the amount as the reader would count it.
:::
::: dont
<div class="sw-meter" style="width:100%"><div class="sw-meter-top"><span class="sw-meter-name" id="m-dont">Progress</span><span class="sw-meter-says">58.3% complete</span></div><div class="sw-meter-bar" role="meter" aria-labelledby="m-dont" aria-valuemin="0" aria-valuemax="100" aria-valuenow="58.3" style="--sw-at: 58.3%"></div></div>
---
Nobody counts a course in tenths of a percent, and "Progress" names nothing.
:::

When it finishes, do not leave a full bar on the page. Replace it with a [message](/components/message/).

## Accessibility

- `<progress>` is announced with its value. Join the name to it with a `<label>`.
- A meter drawn with a `<div>` needs `role="meter"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, and `aria-valuetext` when the plain number would not make sense by itself.
- The amount is always in words beside the bar, so nothing is said by the length of a bar alone.
