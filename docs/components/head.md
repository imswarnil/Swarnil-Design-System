---
title: Section head
summary: The line that opens a section of a page. Its title, a few words about it, and a way to see all of it.
group: Display
order: 80
css: row
icon: heading
---

::: example column
<div class="sw-head">{{icon pen}}<h2 class="sw-head-title">Writing</h2><span class="sw-head-says">Posts, answers and letters</span><a class="sw-more" href="#top">All writing{{icon right 16}}</a></div>
<ul class="sw-rows"><li><a class="sw-row" href="#top"><span class="sw-row-text"><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">Eleven viewings and one question.</span></span><span class="sw-row-end">12 Nov</span></a></li><li><a class="sw-row" href="#top"><span class="sw-row-text"><span class="sw-row-name">The first month, in receipts</span><span class="sw-row-line">What it cost, added up.</span></span><span class="sw-row-end">3 Nov</span></a></li></ul>
:::

## When to use it

At the top of each section of a page that has several: the shelves of a home page, the parts of an author's page, a list inside a long page. It says what the section is and gives one way to the rest of it.

A page's own title is not this. That is the [hero](/components/hero/).

## What is in it

| Piece | Class | Needed |
| --- | --- | --- |
| An icon that says what kind of thing the section lists | `sw-icon` | No |
| The title, as a real heading | `sw-head-title` | Yes |
| A few words in small print | `sw-head-says` | No |
| The way to all of it, pushed to the end of the line | `sw-more` | No |

The pieces sit on one baseline and wrap when they run out of room. On a phone the link drops under the title and stays against the right edge.

## The way to all of it

`sw-more` is a quiet link with an arrow. It says where it goes: **All writing**, **Every video**. Under the pointer it turns to ink and the arrow moves a step.

::: example
<a class="sw-more" href="#the-way-to-all-of-it" style="margin-left:0">All writing{{icon right 16}}</a>
:::

Leave it out when the section already shows everything.

## A smaller head

`sw-head-sm` is for a list inside a section that already has a head, or for a group in a sidebar.

::: example column
<div class="sw-head sw-head-sm"><h3 class="sw-head-title">Made with</h3><span class="sw-head-says">What this video was shot on</span></div>
<p class="sw-quiet">The list goes here.</p>
:::

## Words

- The title is a noun: **Writing**, **Projects**, **Where I have been**.
- The small print adds something the title does not say. If it only repeats the title, leave it out.
- The link names the place. Never "View all" or "See more".

::: do
<div class="sw-head" style="width:100%;margin:0"><h2 class="sw-head-title">Projects</h2><a class="sw-more" href="#words">All projects{{icon right 16}}</a></div>
---
One title, one way on.
:::
::: dont
<div class="sw-head" style="width:100%;margin:0"><h2 class="sw-head-title">Projects</h2><span class="sw-tag">New</span><span class="sw-tag">12</span><a class="sw-btn sw-btn-ink sw-btn-sm" href="#words" style="margin-left:auto">View all</a></div>
---
Tags, counts and an ink button. The head is a signpost, and the section under it is what matters.
:::

## Accessibility

- The title is a heading of the right level for where it sits, usually `<h2>`. The class sets its size, not the tag.
- The icon is hidden from screen readers.
- The link's words make sense alone, because a screen reader may list links without the heading beside them.
