---
title: Timeline
summary: Things that happened, in order, on one joined line. Each has a mark, a date and a name, and may open to say more.
group: Display
order: 104
css: timeline
icon: history
---

::: example column
<ol class="sw-timeline">
<li><div class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">Day 1</span><span class="sw-timeline-head"><span class="sw-timeline-name">Arriving late</span><span class="sw-timeline-at">The last tram, and a key under a mat.</span></span></div></li>
<li><div class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">Day 2</span><span class="sw-timeline-head"><span class="sw-timeline-name">The old town on foot</span><span class="sw-timeline-at">Uphill most of the way.</span></span></div></li>
<li><div class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">Day 3</span><span class="sw-timeline-head"><span class="sw-timeline-name">The road along the coast</span><span class="sw-timeline-at">By bus, in the window seat.</span></span></div></li>
<li><div class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">Day 4</span><span class="sw-timeline-head"><span class="sw-timeline-name">The train home</span><span class="sw-timeline-at">Two changes and a long book.</span></span></div></li>
</ol>
:::

For things that happened at a time, in the order they happened: the jobs on a [Resume](/patterns/resume/), the log of a project, the days of a trip. Things to do in an order are [steps](/components/steps/).

## What an entry holds

::: anatomy column
<ol class="sw-timeline">
<li><div class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when" style="justify-self:end">Day 2</span><span class="sw-timeline-head"><span class="sw-timeline-name" style="width:fit-content">The old town on foot</span><span class="sw-timeline-at" style="width:fit-content">Uphill most of the way.</span></span></div></li>
<li><div class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">Day 3</span><span class="sw-timeline-head"><span class="sw-timeline-name">The road along the coast</span></span></div></li>
</ol>
---
.sw-timeline-when | When | The date, the day or the version, in the third voice | left
.sw-timeline-mark | The mark | A small square of ink on the line. With an icon inside, a soft tile | top
.sw-timeline-name | The name | What happened, or the job, in a few words | right
.sw-timeline-at | The line under it | Where, for whom, or one sentence more | right
:::

```html
<ol class="sw-timeline">
  <li>
    <div class="sw-timeline-row">
      <span class="sw-timeline-mark"></span>
      <span class="sw-timeline-when">Day 2</span>
      <span class="sw-timeline-head">
        <span class="sw-timeline-name">The old town on foot</span>
        <span class="sw-timeline-at">Uphill most of the way.</span>
      </span>
    </div>
  </li>
</ol>
```

The list is an `<ol>`, newest first unless the page tells a story from its start. A hairline joins each mark to the next and stops at the last one, so one entry alone has no line and reads as finished.

## Narrow, and with a kind

::: example two
<div><ol class="sw-timeline" style="width:min(100%,16rem)">
<li><div class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">Day 1</span><span class="sw-timeline-head"><span class="sw-timeline-name">Arriving late</span></span></div></li>
<li><div class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">Day 2</span><span class="sw-timeline-head"><span class="sw-timeline-name">The old town on foot</span></span></div></li>
</ol><p class="sw-small"><b>In a narrow place.</b> The date moves above the name. The part measures its own width, not the window's</p></div>
<div><ol class="sw-timeline">
<li><div class="sw-timeline-row"><span class="sw-timeline-mark">{{icon package 16}}</span><span class="sw-timeline-when">12 Dec</span><span class="sw-timeline-head"><span class="sw-timeline-name">Version 3 is out</span><span class="sw-timeline-at">Release</span></span></div></li>
<li><div class="sw-timeline-row"><span class="sw-timeline-mark">{{icon pen 16}}</span><span class="sw-timeline-when">3 Dec</span><span class="sw-timeline-head"><span class="sw-timeline-name">Why rows took the place of cards</span><span class="sw-timeline-at">Post</span></span></div></li>
<li><div class="sw-timeline-row"><span class="sw-timeline-mark">{{icon play 16}}</span><span class="sw-timeline-when">28 Nov</span><span class="sw-timeline-head"><span class="sw-timeline-name">A walk through what changed</span><span class="sw-timeline-at">Video, 9 min</span></span></div></li>
</ol><p class="sw-small"><b>An icon in the mark.</b> When entries are of different kinds and the kind matters. All of them get one, or none do</p></div>
:::

## An entry that opens

When an entry has more to say, make it a `<details>`. Its first line becomes the thing to press, with a chevron at its end, and the rest folds under it. It works with no script. Here it is the log on a project's page.

::: example column
<div class="ds-fit-lg ds-fit-mid">
<div class="sw-head sw-head-sm">{{icon history}}<h3 class="sw-head-title">The log</h3><span class="sw-head-says">What changed, newest first</span></div>
<ol class="sw-timeline">
<li><details open><summary class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">Version 3</span><span class="sw-timeline-head"><span class="sw-timeline-name">Rows in place of cards</span><span class="sw-timeline-at">The list reads faster and fits a phone.</span></span>{{icon down 16}}</summary><div class="sw-timeline-more"><p>Every list on the site was a grid of boxes. Most of them had no picture worth a box.</p><ul><li>Cards are kept for videos and trips.</li><li>Everything else is a row.</li></ul></div></details></li>
<li><details><summary class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">Version 2</span><span class="sw-timeline-head"><span class="sw-timeline-name">Search</span><span class="sw-timeline-at">One box, in the bar, on every page.</span></span>{{icon down 16}}</summary><div class="sw-timeline-more"><p>It looks through titles first, then through the text.</p></div></details></li>
<li><div class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">Version 1</span><span class="sw-timeline-head"><span class="sw-timeline-name">The first page</span></span></div></li>
</ol>
</div>
:::

An entry with nothing more to say stays a plain row with no chevron.

## Rules

::: do
<ol class="sw-timeline" style="width:100%"><li><div class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">Nov 2026</span><span class="sw-timeline-head"><span class="sw-timeline-name">Search</span></span></div></li><li><div class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">Aug 2026</span><span class="sw-timeline-head"><span class="sw-timeline-name">The first page</span></span></div></li></ol>
---
Two true entries, their dates written the same way.
:::
::: dont
<ol class="sw-timeline" style="width:100%"><li><div class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">Yesterday</span><span class="sw-timeline-head"><span class="sw-timeline-name">Search</span></span></div></li><li><div class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">12/08/26</span><span class="sw-timeline-head"><span class="sw-timeline-name">Big things coming</span></span></div></li></ol>
---
Dates in two styles, and an entry made up to fill the line.
:::

- The date is as exact as it needs to be and no more: **2024 to 2026** for a job, **Nov 2026** for a change, **12 Dec** for a log, **Day 2** for a trip.
- The name is what happened, in the plainest words. A job is its title; where it was goes on the line under it.
- Do not make an entry open onto one line that could have sat under the name.

## Accessibility

- An `<ol>`, so a screen reader says how many entries there are and where you are among them.
- The mark and the line are drawing only. Nothing is said by them that the words do not say.
- An entry that opens is a `<details>`, which a keyboard opens with Enter or Space and a screen reader announces as open or closed.

## Related

[Steps](/components/steps/), [Rows](/components/rows/), [Fold](/components/fold/), [A project](/patterns/project/), [A resume](/patterns/resume/).
