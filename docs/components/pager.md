---
title: Pager
summary: The page before and the page after, at the foot of a page that is one of a run.
group: Navigation
order: 70
css: crumbs
icon: go
---

::: anatomy
<nav class="sw-pager" aria-label="The page before and the page after" style="width:min(100%,24rem)"><a href="#top" rel="prev"><small>Before</small><b>Breadcrumbs</b></a><a href="#top" rel="next"><small>Next</small><b>Footer</b></a></nav>
---
a[rel="prev"] | The page before | On the left. A soft block, and the whole of it can be pressed | left
a[rel="next"] small | Which way | **Before** or **Next**. Not "Previous", not an arrow by itself | top
a[rel="next"] b | Where it goes | The title of the page, as that page says it. Never "Next page". The next one sits against the right edge | bottom
:::

```html
<nav class="sw-pager" aria-label="The page before and the page after">
	<a href="/components/crumbs/" rel="prev"><small>Before</small><b>Breadcrumbs</b></a>
	<a href="/components/footer/" rel="next"><small>Next</small><b>Footer</b></a>
</nav>
```

The pair at the foot of this page is the same part.

## At the foot of a lesson

::: example column
<div style="max-width:34rem;width:100%;margin-inline:auto;display:grid;gap:1.25rem">
<div class="sw-prose"><p>That is the sound sorted. Record ten seconds of the room before you say a word, and keep it: you will want it in the cut.</p></div>
<nav class="sw-pager" aria-label="The lesson before and the lesson after"><a href="#top" rel="prev"><small>Before</small><b>Lesson one: the light</b></a><a href="#top" rel="next"><small>Next</small><b>Lesson three: the cut</b></a></nav>
</div>
:::

## At the ends

::: example two nocode
<div><nav class="sw-pager" aria-label="Example"><a href="#top" rel="next"><small>Next</small><b>Lesson two: the sound</b></a></nav><p class="sw-small"><b>The first page of a run.</b> There is no page before. Leave that link out and the next one stays on the right</p></div>
<div><nav class="sw-pager" aria-label="Example"><a href="#top" rel="prev"><small>Before</small><b>Lesson five: the upload</b></a></nav><p class="sw-small"><b>The last page.</b> Leave out the next one. Do not show a link that is switched off</p></div>
:::

## When to use it

- When pages have an order and a reader is likely to go through them: the lessons of a course, the days of a trip, the parts of a series, a section of documentation.
- A list of posts that happen to be in date order is not a run. Do not put "older" and "newer" under a post with this. Suggest what to read next with [rows](/components/rows/).

## Do and do not

::: do
<nav class="sw-pager" aria-label="Example" style="width:100%"><a href="#top" rel="prev"><small>Before</small><b>The light</b></a><a href="#top" rel="next"><small>Next</small><b>The cut</b></a></nav>
---
The small word says which way. The large words say where.
:::
::: dont
<nav class="sw-pager" aria-label="Example" style="width:100%"><a href="#top" rel="prev"><small>Previous</small><b>Previous page</b></a><a href="#top" rel="next"><small>Next</small><b>Next page</b></a></nav>
---
Both blocks say which way twice, and neither says where.
:::

## Accessibility

- A `<nav>` with an `aria-label` of its own.
- `rel="prev"` and `rel="next"` on the links. The stylesheet reads `rel="next"` to set that link on the right, and a browser can use both.
- Each block is a large thing to hit, the whole of it, on a phone as well.
