---
title: Agenda
summary: What is coming and when. The next thing set large, then the days in order, the hour first, then what goes out most weeks.
group: Data
order: 142
css: agenda
icon: date
---

::: example column
<div class="sw-agenda-next" style="width:100%">
<time class="sw-agenda-date" datetime="2027-03-03"><small>Mar</small><b>3</b></time>
<div class="sw-agenda-next-says">
<p class="sw-agenda-kind">{{icon video}}<b>Next</b><span>Video</span></p>
<p class="sw-agenda-name">A flat in two weeks</p>
<p class="sw-agenda-at"><b>18:00</b><span>Wednesday</span></p>
</div>
<p class="sw-agenda-in">{{icon timer}}In 3 days</p>
</div>
<ol class="sw-agenda" style="width:100%">
<li class="sw-agenda-week"><b>This week</b><small>1 to 7 March</small></li>
<li class="sw-agenda-day" data-sw-past>
<time class="sw-agenda-date" datetime="2027-03-01"><small>Mar</small><b>1</b></time>
<ul>
<li><div class="sw-agenda-row"><time class="sw-agenda-hour">09:00</time><span class="sw-agenda-what"><b>Notes for the week</b><span>Monday</span></span><span class="sw-agenda-in">Letter</span></div></li>
</ul>
</li>
<li class="sw-agenda-day">
<time class="sw-agenda-date" datetime="2027-03-03"><small>Mar</small><b>3</b></time>
<ul>
<li><div class="sw-agenda-row"><time class="sw-agenda-hour">18:00</time><span class="sw-agenda-what"><b>A flat in two weeks</b><span>Wednesday, 12 minutes</span></span><span class="sw-agenda-in">Video</span></div></li>
</ul>
</li>
<li class="sw-agenda-day">
<time class="sw-agenda-date" datetime="2027-03-06"><small>Mar</small><b>6</b></time>
<ul>
<li><div class="sw-agenda-row"><time class="sw-agenda-hour">10:00</time><span class="sw-agenda-what"><b>One question before you rent</b><span>Saturday, under a minute</span></span><span class="sw-agenda-in">Short</span></div></li>
<li><div class="sw-agenda-row"><time class="sw-agenda-hour">16:00</time><span class="sw-agenda-what"><b>Questions about moving, answered live</b><span>Saturday, about an hour</span></span><span class="sw-agenda-in">Live</span></div></li>
</ul>
</li>
<li class="sw-agenda-week"><b>Next week</b><small>8 to 14 March</small></li>
<li class="sw-agenda-day">
<time class="sw-agenda-date" datetime="2027-03-10"><small>Mar</small><b>10</b></time>
<ul>
<li><div class="sw-agenda-row"><time class="sw-agenda-hour">18:00</time><span class="sw-agenda-what"><b>The first month, in receipts</b><span>Wednesday, a four minute read</span></span><span class="sw-agenda-in">Writing</span></div></li>
</ul>
</li>
</ol>
:::

## When to use it

- For a schedule: what is being published, streamed or held, and when.
- When the reader's question is "what is next, and what is after that".

It is a list read from the top. A list of things that have already happened, newest first, is [rows](/components/rows/). The steps of one job in order are a [timeline](/components/timeline/).

## It is not a calendar

There is no grid of seven days and no table of hours. A week on a personal schedule has two or three things in it, so a grid would be mostly empty boxes, and on a phone it would be seven columns too narrow to read.

The agenda shows only the days that have something on them, in order, and gives each as much room as it has things.

::: do
The days that have something, one under another, the hour first.
:::
::: dont
Monday to Sunday across the top with a column each. Five of the seven are empty, and the one thing on Saturday is cut off after two words.
:::

## The next thing

`sw-agenda-next` is the one thing that is coming soonest, set large on the soft ground: its date in a block, what kind of thing it is, its name, the hour, and how long until then. A page has one.

::: example
<div class="sw-agenda-next" style="width:100%">
<time class="sw-agenda-date" datetime="2027-03-06"><small>Mar</small><b>6</b></time>
<div class="sw-agenda-next-says">
<p class="sw-agenda-kind">{{icon record}}<b>Next</b><span>Live</span></p>
<p class="sw-agenda-name">Questions about moving, answered live</p>
<p class="sw-agenda-at"><b>16:00</b><span>Saturday, about an hour</span></p>
</div>
<p class="sw-agenda-in">{{icon timer}}Tomorrow</p>
</div>
:::

### Counted in blocks

`sw-agenda-count` in place of `sw-agenda-in` writes the same wait as blocks: days, hours, minutes. Give it an `aria-label` that says the wait as one sentence.

::: example
<div class="sw-agenda-next" style="width:100%">
<time class="sw-agenda-date" datetime="2027-03-06"><small>Mar</small><b>6</b></time>
<div class="sw-agenda-next-says">
<p class="sw-agenda-kind">{{icon record}}<b>Next</b><span>Live</span></p>
<p class="sw-agenda-name">Questions about moving, answered live</p>
<p class="sw-agenda-at"><b>16:00</b><span>Saturday, about an hour</span></p>
</div>
<p class="sw-agenda-count" role="timer" aria-label="In 2 days, 5 hours and 12 minutes"><span><b>2</b><small>days</small></span><span><b>5</b><small>hours</small></span><span><b>12</b><small>min</small></span></p>
</div>
:::

The blocks are only as true as the moment they were written. Use them where a server writes the page as it is asked for, or a script keeps them. On a page built once, use the words.

## The days

`sw-agenda` is an ordered list. Each `sw-agenda-day` has a block for its date and a list of what is on it. One thin line runs down behind the date blocks and joins the days into one run.

A `sw-agenda-week` between two days names the week that follows: "This week", "Next week", then the dates.

A day that has gone by gets `data-sw-past`. It stays in the list and reads quieter.

```html
<ol class="sw-agenda">
	<li class="sw-agenda-week"><b>This week</b><small>1 to 7 March</small></li>
	<li class="sw-agenda-day">
		<time class="sw-agenda-date" datetime="2027-03-03"><small>Mar</small><b>3</b></time>
		<ul>
			<li><div class="sw-agenda-row">
				<time class="sw-agenda-hour">18:00</time>
				<span class="sw-agenda-what"><b>A flat in two weeks</b><span>Wednesday, 12 minutes</span></span>
				<span class="sw-agenda-in">Video</span>
			</div></li>
		</ul>
	</li>
</ol>
```

## Most weeks

`sw-agenda-usual` is the habit and not the promise: a block for each day something usually goes out, with a [tile](/components/tile/) for the kind, the hour, the day and what it is. It goes under the days.

::: example column
<ul class="sw-agenda-usual" style="width:100%">
<li><span class="sw-tile">{{icon video}}</span><time class="sw-agenda-hour">18:00</time><span class="sw-agenda-what"><b>Wednesdays</b><span>A new video</span></span></li>
<li><span class="sw-tile">{{icon phone}}</span><time class="sw-agenda-hour">10:00</time><span class="sw-agenda-what"><b>Saturdays</b><span>A short</span></span></li>
<li><span class="sw-tile">{{icon mail}}</span><time class="sw-agenda-hour">09:00</time><span class="sw-agenda-what"><b>Mondays</b><span>Notes for the week</span></span></li>
</ul>
:::

## A row

The hour comes first, in heavy figures that line up down the page, because "when" is what the reader is scanning for. Then the name, with a small line under it. Then one word at the end for the kind of thing.

On a phone the kind moves under the name and the date block gets smaller. Nothing is dropped.

## Words

- Hours are on the twenty-four hour clock, `18:00`. Say whose time it is once, above the list, if readers are in more than one place.
- The month is three letters, the day is a number: `Mar` over `3`.
- How long until then is said the way a person would: "Tomorrow", "In 3 days". Past a fortnight, the date alone is enough.
- The small line under a name is the weekday and how long the thing runs.

## Accessibility

- Every date is a `<time>` with a `datetime`, so it can be read as a date and not as two loose words.
- It is an ordered list of days, each with its own list. A screen reader says how many days and how many things.
- A past day is quieter and still passes for contrast. It is never struck through.
- The blocks that count the wait carry `role="timer"` and one sentence in an `aria-label`, so they are read as a length of time and not as three loose numbers.
- Nothing here depends on the script, and nothing moves.
