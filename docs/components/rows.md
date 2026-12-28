---
title: Rows
summary: The way to list anything. One line each, a hairline between, and the soft ground when one answers.
group: Display
order: 82
css: row
icon: list
---

::: example column
<ul class="sw-rows">
<li><a class="sw-row" href="#top"><span class="sw-tile">{{icon pen}}</span><span class="sw-row-text"><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">Eleven viewings and one question.</span></span><span class="sw-row-end">12 Nov{{icon right 16}}</span></a></li>
<li><a class="sw-row" href="#top"><span class="sw-tile">{{icon play}}</span><span class="sw-row-text"><span class="sw-row-name">What the move cost</span><span class="sw-row-line">Every receipt from the first month.</span></span><span class="sw-row-end">3 Nov{{icon right 16}}</span></a></li>
<li><a class="sw-row" href="#top"><span class="sw-tile">{{icon cap}}</span><span class="sw-row-text"><span class="sw-row-name">The camera you already have</span><span class="sw-row-line">Six lessons, no new gear.</span></span><span class="sw-row-end">Course{{icon right 16}}</span></a></li>
</ul>
:::

## When to use it

For any list: posts, videos, lessons, projects, search results, things in a sidebar. Rows are the default. Reach for [cards](/components/card/) only when the picture is what a reader chooses by.

## What a row holds

Three places, in this order. Only the middle one is needed.

| Place | What goes there | Class |
| --- | --- | --- |
| The start | What kind of thing it is: a tile with an icon, a small picture, a face, or a number | `sw-tile`, `sw-row-pic`, `sw-face`, `sw-row-num` |
| The middle | Its name, a line about it, and small print | `sw-row-text` holding `sw-row-name`, `sw-row-line`, `sw-row-notes` |
| The end | One small fact, and an arrow if the row goes somewhere | `sw-row-end` |

A list is a `<ul class="sw-rows">`, and a row that goes somewhere is an `<a class="sw-row">` inside its `<li>`.

## With an icon

The icon says what kind of thing the row is: a pen for a post, a play mark for a video, a cap for a course. In a list where every row is the same kind, the icon says nothing, so leave it out.

::: example column
<ul class="sw-rows">
<li><a class="sw-row" href="#with-an-icon"><span class="sw-row-text"><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">Eleven viewings and one question.</span></span><span class="sw-row-end">12 Nov</span></a></li>
<li><a class="sw-row" href="#with-an-icon"><span class="sw-row-text"><span class="sw-row-name">The first month, in receipts</span><span class="sw-row-line">What it cost, added up.</span></span><span class="sw-row-end">3 Nov</span></a></li>
</ul>
:::

## With a small picture

`sw-row-pic` is a picture at sixteen by nine, for a list of videos or places.

::: example column
<ul class="sw-rows">
<li><a class="sw-row" href="#with-a-small-picture"><span class="sw-row-pic"><img src="/assets/photos/canal-town.jpg" alt="A canal between old houses" width="1600" height="1067"></span><span class="sw-row-text"><span class="sw-row-name">A week by the canal</span><span class="sw-row-notes"><span>Travel</span><span>8 min</span></span></span><span class="sw-row-end">14 Oct</span></a></li>
<li><a class="sw-row" href="#with-a-small-picture"><span class="sw-row-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="Cliffs over the sea" width="1600" height="1067"></span><span class="sw-row-text"><span class="sw-row-name">The road along the coast</span><span class="sw-row-notes"><span>Travel</span><span>11 min</span></span></span><span class="sw-row-end">2 Oct</span></a></li>
</ul>
:::

## With a number

`sw-row-num` is for a list that is in an order: the episodes of a series, the lessons of a course.

::: example column
<ol class="sw-rows">
<li><a class="sw-row" href="#with-a-number"><span class="sw-row-num">1</span><span class="sw-row-text"><span class="sw-row-name">Light before lenses</span></span><span class="sw-row-end">{{icon play 16}}9 min</span></a></li>
<li><a class="sw-row" href="#with-a-number"><span class="sw-row-num">2</span><span class="sw-row-text"><span class="sw-row-name">Where to stand</span></span><span class="sw-row-end">{{icon play 16}}12 min</span></a></li>
<li><a class="sw-row" href="#with-a-number"><span class="sw-row-num">3</span><span class="sw-row-text"><span class="sw-row-name">Sound is half of it</span></span><span class="sw-row-end">{{icon lock 16}}Members</span></a></li>
</ol>
:::

## Closer together

`sw-rows-tight` on the list, for many short things: a sidebar, a list of files, search results.

::: example column
<ul class="sw-rows sw-rows-tight" style="max-width:20rem">
<li><a class="sw-row" href="#closer-together"><span class="sw-tile sw-tile-sm">{{icon pen 16}}</span><span class="sw-row-text"><span class="sw-row-name">A flat in two weeks</span></span></a></li>
<li><a class="sw-row" href="#closer-together"><span class="sw-tile sw-tile-sm">{{icon play 16}}</span><span class="sw-row-text"><span class="sw-row-name">What the move cost</span></span></a></li>
<li><a class="sw-row" href="#closer-together"><span class="sw-tile sw-tile-sm">{{icon cap 16}}</span><span class="sw-row-text"><span class="sw-row-name">The camera you already have</span></span></a></li>
</ul>
:::

## How a row answers

The soft ground comes up behind the whole row, a little wider than the row, so nothing in it moves. The arrow at the end steps forward. A row that is not a link does not answer.

::: do
<ul class="sw-rows" style="width:100%"><li><a class="sw-row" href="#how-a-row-answers"><span class="sw-tile">{{icon pen}}</span><span class="sw-row-text"><span class="sw-row-name">One name</span><span class="sw-row-line">One line about it.</span></span><span class="sw-row-end">12 Nov</span></a></li></ul>
---
A kind, a name, a line, one fact.
:::
::: dont
<ul class="sw-rows" style="width:100%"><li><a class="sw-row" href="#how-a-row-answers"><span class="sw-tile">{{icon star}}</span><span class="sw-row-text"><span class="sw-row-name">One name</span><span class="sw-row-line">One line about it.</span><span class="sw-tags" style="margin-top:.375rem"><span class="sw-tag">New</span><span class="sw-tag">Popular</span><span class="sw-tag">Long</span></span></span><span class="sw-row-end">12 Nov · 6 min · 3 notes</span></a></li></ul>
---
A star for decoration, three tags and three facts. A row is read in a glance or it is not read.
:::

## Words

- The name is the thing's own title. Do not cut it short in the HTML; let it wrap.
- The line is one sentence, or less.
- The end holds one fact: a date, a length, a kind. Dates are short: **12 Nov**, and the year only when it is not this year.

## Accessibility

- The list is a real list, so a screen reader says how many rows there are. Use `<ol>` when the order matters.
- The whole row is one link. Do not put a second link or a button inside it.
- The icon at the start is hidden from screen readers when the row's words already say the kind; if they do not, say it in the small print.
