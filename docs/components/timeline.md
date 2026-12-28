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
<li><div class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">Day 4</span><span class="sw-timeline-head"><span class="sw-timeline-name">The market, then nothing</span><span class="sw-timeline-at">A day with no plan.</span></span></div></li>
<li><div class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">Day 5</span><span class="sw-timeline-head"><span class="sw-timeline-name">The train home</span><span class="sw-timeline-at">Two changes and a long book.</span></span></div></li>
</ol>
:::

## When to use it

For things that happened at a time, shown in the order they happened: the jobs on a [Resume](/patterns/resume/), the log of a project, the days of a trip, the versions of a thing.

For things to do in an order, use [steps](/components/steps/). For a list where the date is only one fact among others, use [rows](/components/rows/).

## What an entry holds

| Piece | Class | What it is |
| --- | --- | --- |
| The mark | `sw-timeline-mark` | A small square of ink on the line. With an icon inside, a soft tile. |
| When | `sw-timeline-when` | The date, the day or the version, in the third voice. |
| The name | `sw-timeline-name` | What happened, or the job, in a few words. |
| The line under it | `sw-timeline-at` | Where, for whom, or one sentence more. |
| More | `sw-timeline-more` | Anything longer, under the first line. |

The list is an `<ol>`, because the order is the point. Newest first, unless the page is telling a story from its start.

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

## The line

A hairline joins each mark to the next and stops at the last one. So one entry alone has no line: it is an entry, and it reads as finished.

::: example column
<ol class="sw-timeline">
<li><div class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">Day 1</span><span class="sw-timeline-head"><span class="sw-timeline-name">Arriving late</span><span class="sw-timeline-at">The only entry so far.</span></span></div></li>
</ol>
:::

## Where the date goes

With room, the date has a column of its own before the line, set against it. In a narrow place, such as a phone or a sidebar, the date moves above the name. The part measures its own width to decide, not the window's.

::: example left
<ol class="sw-timeline" style="width:17rem">
<li><div class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">Day 1</span><span class="sw-timeline-head"><span class="sw-timeline-name">Arriving late</span></span></div></li>
<li><div class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">Day 2</span><span class="sw-timeline-head"><span class="sw-timeline-name">The old town on foot</span></span></div></li>
</ol>
:::

## An entry that opens

When an entry has more to say, make it a `<details>`. Its first line becomes the thing to press, with a chevron at its end, and the rest folds under it. It works with no script.

::: example column
<ol class="sw-timeline">
<li><details open><summary class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">Version 3</span><span class="sw-timeline-head"><span class="sw-timeline-name">Rows in place of cards</span><span class="sw-timeline-at">The list reads faster and fits a phone.</span></span>{{icon down 16}}</summary><div class="sw-timeline-more"><p>Every list on the site was a grid of boxes. Most of them had no picture worth a box.</p><ul><li>Cards are kept for videos and trips.</li><li>Everything else is a row.</li></ul></div></details></li>
<li><details><summary class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">Version 2</span><span class="sw-timeline-head"><span class="sw-timeline-name">Search</span><span class="sw-timeline-at">One box, in the bar, on every page.</span></span>{{icon down 16}}</summary><div class="sw-timeline-more"><p>It looks through titles first, then through the text.</p></div></details></li>
<li><div class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">Version 1</span><span class="sw-timeline-head"><span class="sw-timeline-name">The first page</span></span></div></li>
</ol>
:::

An entry with nothing more to say stays a plain row with no chevron. Do not make an entry open onto one line that could have sat under the name.

## A mark that says what kind

Put an icon in the mark when entries are of different kinds and the kind matters: a release, a note, a video. All entries get one, or none do.

::: example column
<ol class="sw-timeline">
<li><div class="sw-timeline-row"><span class="sw-timeline-mark">{{icon package 16}}</span><span class="sw-timeline-when">12 Dec</span><span class="sw-timeline-head"><span class="sw-timeline-name">Version 3 is out</span><span class="sw-timeline-at">Release</span></span></div></li>
<li><div class="sw-timeline-row"><span class="sw-timeline-mark">{{icon pen 16}}</span><span class="sw-timeline-when">3 Dec</span><span class="sw-timeline-head"><span class="sw-timeline-name">Why rows took the place of cards</span><span class="sw-timeline-at">Post</span></span></div></li>
<li><div class="sw-timeline-row"><span class="sw-timeline-mark">{{icon play 16}}</span><span class="sw-timeline-when">28 Nov</span><span class="sw-timeline-head"><span class="sw-timeline-name">A walk through what changed</span><span class="sw-timeline-at">Video, 9 min</span></span></div></li>
</ol>
:::

## Words

- The date is as exact as it needs to be and no more: **2024 to 2026** for a job, **Nov 2026** for a change, **12 Dec** for a log, **Day 2** for a trip.
- Every entry in a timeline writes its date the same way.
- The name is what happened, in the plainest words. A job is its title; where it was goes on the line under it.
- Do not invent entries to make a line look fuller. Two true entries are a timeline.

## Accessibility

- An `<ol>`, so a screen reader says how many entries there are and where you are among them.
- The mark and the line are drawing only. Nothing is said by them that the words do not say.
- An entry that opens is a `<details>`, which a keyboard opens with Enter or Space and a screen reader announces as open or closed.
