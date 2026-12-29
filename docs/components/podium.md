---
title: Podium
summary: The first three of anything that is counted, first in the middle and highest.
group: Display
order: 117
icon: badge
css: podium
---

::: example column
<ol class="sw-podium">
<li><p class="sw-podium-who"><span class="sw-face" aria-hidden="true">M</span>Walker</p><p class="sw-podium-step"><b>1</b><span>8<small>lessons</small></span></p></li>
<li><p class="sw-podium-who"><span class="sw-face" aria-hidden="true">I</span>Santos</p><p class="sw-podium-step"><b>2</b><span>8<small>lessons</small></span></p></li>
<li><p class="sw-podium-who"><span class="sw-face" aria-hidden="true">T</span>Novak</p><p class="sw-podium-step"><b>3</b><span>7<small>lessons</small></span></p></li>
</ol>
:::

When three people, or three things, are being thanked for a number that is true and that you wrote down: who left the most notes, who finished the most lessons. The names and numbers on this page are samples.

## What a place is made of

::: anatomy column
<ol class="sw-podium ds-fit-lg ds-fit-mid">
<li><p class="sw-podium-who" style="width:fit-content"><span class="sw-face" aria-hidden="true">M</span>M. Walker</p><p class="sw-podium-says">Finished every lesson the week it came out.</p><p class="sw-podium-step"><b>1</b><span>8 lessons<small>In 6 days</small></span></p></li>
<li><p class="sw-podium-who"><span class="sw-face" aria-hidden="true">I</span>I. Santos</p><p class="sw-podium-says">Asked the question the next lesson answers.</p><p class="sw-podium-step"><b>2</b><span>8 lessons<small>In 11 days</small></span></p></li>
<li><p class="sw-podium-who"><span class="sw-face" aria-hidden="true">T</span>T. Novak</p><p class="sw-podium-says">Sent a picture of the finished page.</p><p class="sw-podium-step"><b>3</b><span>7 lessons<small>So far</small></span></p></li>
</ol>
---
.sw-podium > li:first-child .sw-podium-who | Who | A [face](/components/face/) and a name | top
.sw-podium > li:first-child .sw-podium-says | What they did | One or two lines. It can be left out | right
.sw-podium > li:first-child .sw-podium-step > b | The place | A large numeral. Decoration for the eye: the list already says which place is which | left
.sw-podium > li:first-child .sw-podium-step > span | The count | With its unit, so the order can be checked by looking | right
:::

```html
<ol class="sw-podium">
  <li>
    <p class="sw-podium-who"><span class="sw-face" aria-hidden="true">M</span>M. Walker</p>
    <p class="sw-podium-says">Finished every lesson the week it came out.</p>
    <p class="sw-podium-step"><b>1</b><span>8 lessons<small>In 6 days</small></span></p>
  </li>
  <li>…second…</li>
  <li>…third…</li>
</ol>
```

The list is written first, second, third, and it is read aloud in that order. On a wide window the first place is drawn in the middle and stands highest. On a phone the three are stacked, first on top.

## On a page

Three places and no more. Everybody after third is a plain [list](/components/rows/) under it.

::: example column
<section class="sw-stack sw-stack-6 ds-fit-lg ds-fit-mid">
<div class="sw-head sw-head-sm">{{icon cap}}<h3 class="sw-head-title">First to finish the course</h3><span class="sw-head-says">Counted from the lessons marked done</span></div>
<ol class="sw-podium">
<li><p class="sw-podium-who"><span class="sw-face" aria-hidden="true">M</span>M. Walker</p><p class="sw-podium-step"><b>1</b><span>8 lessons<small>In 6 days</small></span></p></li>
<li><p class="sw-podium-who"><span class="sw-face" aria-hidden="true">I</span>I. Santos</p><p class="sw-podium-step"><b>2</b><span>8 lessons<small>In 11 days</small></span></p></li>
<li><p class="sw-podium-who"><span class="sw-face" aria-hidden="true">T</span>T. Novak</p><p class="sw-podium-step"><b>3</b><span>7 lessons<small>So far</small></span></p></li>
</ol>
<ol class="sw-rows sw-rows-tight" start="4">
<li><div class="sw-row"><span class="sw-row-num">4</span><span class="sw-row-text"><b class="sw-row-name">J. Lindqvist</b></span><span class="sw-row-end">6 lessons</span></div></li>
<li><div class="sw-row"><span class="sw-row-num">5</span><span class="sw-row-text"><b class="sw-row-name">B. Kovacs</b></span><span class="sw-row-end">5 lessons</span></div></li>
</ol>
</section>
:::

## Rules

::: do
<p class="sw-podium-step" style="width:100%;background:var(--sw-ink);color:var(--sw-bg)"><b>1</b><span>8 lessons<small style="color:inherit;opacity:.72">In 6 days</small></span></p>
---
First stands on ink, with a count anybody can check.
:::
::: dont
<p style="width:100%;display:flex;align-items:center;gap:.75rem;padding:.875rem 1rem;border-radius:.75rem;background:linear-gradient(135deg,#f6d365,#d4a017);color:#3b2a00;box-shadow:0 .5rem 1rem rgb(0 0 0/.2);font-weight:700">{{icon star}}<span>Top fan of the month</span></p>
---
Gold, a star and a shadow, for a rank with no number behind it.
:::

- Never a number that was made up. If there is no honest count, there is no podium.
- Not for a ranking nobody asked to be in.
- Second and third stand on the soft ground. Nothing is gold.

## Accessibility

- It is an `ol`, so the order is in the markup and not only in the picture.
- The numeral on a step is decoration for the eye: the list already says which place is which.

## Related

[People](/patterns/people/), [Face](/components/face/), [Stat](/components/stat/), [Rows](/components/rows/).
