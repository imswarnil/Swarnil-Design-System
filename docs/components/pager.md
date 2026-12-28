---
title: Pager
summary: The page before and the page after, at the foot of a page that is one of a run.
group: Navigation
order: 70
css: crumbs
icon: go
---

::: example column
<nav class="sw-pager" aria-label="The page before and the page after"><a href="#top" rel="prev"><small>Before</small><b>Breadcrumbs</b></a><a href="#top" rel="next"><small>Next</small><b>Footer</b></a></nav>
:::

The pair at the foot of this page is the same part.

## When to use it

When pages have an order and a reader is likely to go through them: the lessons of a course, the days of a trip, the parts of a series, a section of documentation.

A list of posts that happen to be in date order is not a run. Do not put "older" and "newer" under a post with this; suggest what to read next with [rows](/components/rows/).

## The shape of it

Two links side by side, each a soft block: a small word that says which way, and the title of the page it goes to. The page before is on the left. The next one is on the right and its words sit against the right edge.

```html
<nav class="sw-pager" aria-label="The page before and the page after">
  <a href="/components/crumbs/" rel="prev"><small>Before</small><b>Breadcrumbs</b></a>
  <a href="/components/footer/" rel="next"><small>Next</small><b>Footer</b></a>
</nav>
```

## At the ends

On the first page of a run there is no page before. Leave that link out and the next one stays on the right.

::: example column
<nav class="sw-pager" aria-label="The page before and the page after"><a href="#at-the-ends" rel="next"><small>Next</small><b>Lesson two: the camera you already have</b></a></nav>
:::

On the last page, leave out the next one. Do not show a link that is switched off.

## Words

- The small word is **Before** or **Next**. Not "Previous", not an arrow by itself.
- The large words are the title of the page, as that page says it. Never "Next page".

## Accessibility

- A `<nav>` with an `aria-label` of its own.
- `rel="prev"` and `rel="next"` on the links. The stylesheet reads `rel="next"` to set that link on the right, and a browser can use both.
- Each block is a large thing to hit, the whole of it, on a phone as well.
