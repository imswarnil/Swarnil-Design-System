---
title: Filter
summary: A line of words over a list that narrows it to one kind, says how many are showing, and puts them in order.
group: Inputs
order: 29
css: filter
icon: filter
---

::: example column
<div class="sw-stack sw-stack-3 ds-fit-lg ds-fit-mid">
<div class="sw-filter" data-sw-filter hidden>
<div class="sw-filter-by" role="group" aria-label="Show">{{icon filter}}<button class="sw-tag" type="button" data-sw-filter-by="" aria-pressed="true">All</button><button class="sw-tag" type="button" data-sw-filter-by="product" aria-pressed="false">Products</button><button class="sw-tag" type="button" data-sw-filter-by="service" aria-pressed="false">Services</button></div>
<div class="sw-filter-end"><p class="sw-filter-says" role="status" data-sw-shown="{n} of {all} things" data-sw-shown-all="{all} things">5 things</p><label class="sw-filter-sort">{{icon sort}}<span class="sw-sr">Put them in order</span><select class="sw-input sw-input-sm" data-sw-sort><option value="">As I set them</option><option value="-date">Newest first</option><option value="name">By name</option></select></label></div>
</div>
<ul class="sw-rows">
<li data-sw-is="product" data-sw-name="microphone" data-sw-date="2024-02"><div class="sw-row"><span class="sw-tile">{{icon mic}}</span><span class="sw-row-text"><span class="sw-row-name">A small shotgun microphone</span><span class="sw-row-line">It hears the mouth and not the room.</span></span><span class="sw-row-end">Since 2024</span></div></li>
<li data-sw-is="service" data-sw-name="server" data-sw-date="2020-06"><div class="sw-row"><span class="sw-tile">{{icon cloud}}</span><span class="sw-row-text"><span class="sw-row-name">A small server</span><span class="sw-row-line">The site and two tools run on it.</span></span><span class="sw-row-end">Since 2020</span></div></li>
<li data-sw-is="product" data-sw-name="keyboard" data-sw-date="2024-09"><div class="sw-row"><span class="sw-tile">{{icon keyboard}}</span><span class="sw-row-text"><span class="sw-row-name">A mechanical keyboard</span><span class="sw-row-line">The third. The first two met coffee.</span></span><span class="sw-row-end">Since 2024</span></div></li>
<li data-sw-is="service" data-sw-name="mail sender" data-sw-date="2023-03"><div class="sw-row"><span class="sw-tile">{{icon mail}}</span><span class="sw-row-text"><span class="sw-row-name">A mail sender</span><span class="sw-row-line">It sends the letter, and it does nothing else.</span></span><span class="sw-row-end">Since 2023</span></div></li>
<li data-sw-is="product" data-sw-name="light" data-sw-date="2022-11"><div class="sw-row"><span class="sw-tile">{{icon sun}}</span><span class="sw-row-text"><span class="sw-row-name">One soft light</span><span class="sw-row-line">A window that also works at night.</span></span><span class="sw-row-end">Since 2022</span></div></li>
</ul>
</div>
:::

Press a word and the list keeps only what answers to it. The line at the end says how many are left, and the sort puts them in order. The filter only ever takes away: with no script it is not drawn, and the whole list shows as it was written.

## The parts of it

::: anatomy
<div class="sw-filter ds-fit">
<div class="sw-filter-by" role="group" aria-label="Show">{{icon filter}}<button class="sw-tag" type="button" aria-pressed="true">All</button><button class="sw-tag" type="button" aria-pressed="false">Products</button><button class="sw-tag" type="button" aria-pressed="false">Services</button><hr><button class="sw-tag" type="button" aria-pressed="false">Desk</button><button class="sw-tag" type="button" aria-pressed="false">Coffee</button></div>
<div class="sw-filter-end"><p class="sw-filter-says">22 things</p><label class="sw-filter-sort">{{icon sort}}<span class="sw-sr">Put them in order</span><select class="sw-input sw-input-sm"><option>As I set them</option><option>Newest first</option><option>By name</option></select></label></div>
</div>
---
.sw-filter-by > .sw-tag | The words | Each a button. One is pressed at a time, and the first means everything | top
.sw-filter-by > hr | A hairline | Between two kinds of word: what a thing is, then which group it is in | bottom
.sw-filter-says | How many | Kept up to date, and read out politely when it changes | top
.sw-filter-sort | The order | A real `select`, with the icon of a sort before it and a name only a screen reader hears | bottom
:::

| Piece | Class or attribute | What it is |
| --- | --- | --- |
| The line | `sw-filter` with `data-sw-filter` and `hidden` | Narrows the element that follows it, or the one it names: `data-sw-filter="#list"`. The script takes `hidden` off |
| The words | `sw-filter-by`, each a `button.sw-tag` with `data-sw-filter-by="word"` and `aria-pressed` | `data-sw-filter-by=""` shows everything. Where the words are a [choice](/components/choice/), a radio with `data-sw-filter-by` does the same |
| A search | an `input` with `data-sw-filter-find`, anywhere in the line | Keeps the things that hold every word typed: in their `data-sw-words`, or with none in their own words. It narrows together with the word that is pressed |
| The end | `sw-filter-end` | The count and the sort, pushed to the end of the line |
| The count | `sw-filter-says` with `role="status"` and `data-sw-shown="{n} of {all} things"` | `data-sw-shown-all="{all} things"` is what it says when nothing is hidden |
| The sort | `sw-filter-sort` holding a `select` with `data-sw-sort` | `value=""` is the order as written, `name` is by name, `-date` is the newest first |

In the list:

| Attribute | On | What it does |
| --- | --- | --- |
| `data-sw-is="product desk"` | each thing | The words it answers to, with spaces between |
| `data-sw-name`, `data-sw-date` | each thing | What it is sorted by. With no `data-sw-name` its own words are used |
| `data-sw-group` | a group of things | Hidden while nothing in it is showing |
| `data-sw-filter-none` and `hidden` | a line of words | Shown only while nothing at all is showing |

Each time it narrows or sorts, the list fires `sw-filter`, with how many are showing and what was put away in `detail.shown`, `detail.all` and `detail.away`. The [library](/components/library/) listens for it, to let go of a picked file that is no longer in view.

## A list in groups

Things are put in order inside the list they were written in, so a list in groups stays in its groups. A group that is left with nothing goes away, heading and all.

::: example column
<div class="sw-stack sw-stack-3 ds-fit-lg ds-fit-mid">
<div class="sw-filter" data-sw-filter="#f-groups" hidden>
<div class="sw-filter-by" role="group" aria-label="Show">{{icon filter}}<button class="sw-tag" type="button" data-sw-filter-by="" aria-pressed="true">All</button><button class="sw-tag" type="button" data-sw-filter-by="free" aria-pressed="false">Free</button><button class="sw-tag" type="button" data-sw-filter-by="paid" aria-pressed="false">Paid monthly</button></div>
<div class="sw-filter-end"><p class="sw-filter-says" role="status" data-sw-shown="{n} of {all}" data-sw-shown-all="{all} things">4 things</p></div>
</div>
<div class="sw-stack sw-stack-4" id="f-groups">
<section data-sw-group aria-labelledby="f-soft"><h3 class="sw-h3" id="f-soft">Software</h3>
<ul class="sw-rows sw-rows-tight">
<li data-sw-is="free"><div class="sw-row"><span class="sw-row-text"><span class="sw-row-name">A free recording tool</span></span><span class="sw-row-end">Open source</span></div></li>
<li data-sw-is="free"><div class="sw-row"><span class="sw-row-text"><span class="sw-row-name">The terminal that came with the machine</span></span><span class="sw-row-end">Built in</span></div></li>
</ul></section>
<section data-sw-group aria-labelledby="f-serv"><h3 class="sw-h3" id="f-serv">Services</h3>
<ul class="sw-rows sw-rows-tight">
<li data-sw-is="paid"><div class="sw-row"><span class="sw-row-text"><span class="sw-row-name">A small server</span></span><span class="sw-row-end">Monthly</span></div></li>
<li data-sw-is="paid"><div class="sw-row"><span class="sw-row-text"><span class="sw-row-name">A music library</span></span><span class="sw-row-end">Monthly</span></div></li>
</ul></section>
</div>
</div>
:::

## When to use it

- A list of twenty things or more on one page, where each thing is plainly of one kind or another.
- Not for a list that runs over pages: pressing a word there has to fetch the rest, so use [tabs](/components/tabs/) that are links, as on [a list of things](/patterns/list/).
- Not for two options that change how a thing is shown: that is a [choice](/components/choice/).

## Do and do not

::: do
<div class="sw-filter ds-fit"><div class="sw-filter-by" role="group" aria-label="Show"><button class="sw-tag" type="button" aria-pressed="true">All</button><button class="sw-tag" type="button" aria-pressed="false">Products</button><button class="sw-tag" type="button" aria-pressed="false">Services</button></div><div class="sw-filter-end"><p class="sw-filter-says">22 things</p></div></div>
---
A first word that means everything, and a count that says what the press did.
:::
::: dont
<div class="sw-filter ds-fit"><div class="sw-filter-by" role="group" aria-label="Show"><button class="sw-tag" type="button" aria-pressed="true">Products</button><button class="sw-tag" type="button" aria-pressed="true">Desk</button><button class="sw-tag" type="button" aria-pressed="false">Since 2024</button><button class="sw-tag" type="button" aria-pressed="false">Second hand</button></div></div>
---
Several pressed at once, with no way to tell whether they add up or narrow down, and no way back to everything.
:::

- Five to eight words. More than that and the list needs a search, not a longer filter.
- A word for every group and no word that finds nothing.
- Never write the filter without `hidden`: a reader with no script would see buttons that do nothing.

## Accessibility

- The words are real buttons in a group with a name, and each says whether it is pressed with `aria-pressed`.
- The count is a `role="status"`: a screen reader hears "4 of 22 things" after a press, without the focus moving.
- What is hidden carries the `hidden` attribute, so it is out of the reading order and out of the tab order too.
- The sort is a `select` with a label of its own. Changing it moves nothing but the order.
- With less motion asked for, what is left simply shows. Otherwise nothing jumps: what stays slides to its new place, what goes fades where it stood, and what comes back fades in. That is [Moving things](/motion/moving/).

## Related

- [Things I use](/patterns/uses/): the page it was made for.
- [Shelf](/components/shelf/): groups with a side, which it narrows there.
- [Tag](/components/tag/), [Choice](/components/choice/), [Tabs](/components/tabs/), [Rows](/components/rows/).
