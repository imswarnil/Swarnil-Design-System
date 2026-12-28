---
title: Breadcrumbs
summary: The trail from the first page to this one, set directly above the title it leads to.
group: Navigation
order: 64
css: crumbs
icon: route
---

::: example
<nav class="sw-crumbs" aria-label="Where you are"><ol><li><a href="#top">{{icon home 14}}Home</a></li><li><a href="#top">Writing</a></li><li><span aria-current="page">A flat in two weeks</span></li></ol></nav>
:::

## When to use it

On every page under the first one. It answers "where am I" and "how do I go up a level" without the reader looking for either.

The first page of a site has no trail.

## The shape of it

An ordered list inside a `<nav>`. Home first, with its icon. Then the part. Then the page itself, which is the last entry and is not a link.

```html
<nav class="sw-crumbs" aria-label="Where you are">
  <ol>
    <li><a href="/">Home</a></li>
    <li><a href="/writing/">Writing</a></li>
    <li><span aria-current="page">A flat in two weeks</span></li>
  </ol>
</nav>
```

The mark between two entries is drawn by the stylesheet. Do not type one.

## Near the content

The trail shares its left edge with the title and sits a few pixels above it. It is part of the page's head, not a strip of its own under the bar.

::: do
<div style="display:grid;gap:.5rem;width:100%"><nav class="sw-crumbs" aria-label="Example"><ol><li><a href="#near-the-content">Home</a></li><li><span aria-current="page">Writing</span></li></ol></nav><p class="sw-h2">Writing</p></div>
---
Directly above the title, on the same edge.
:::
::: dont
<div style="display:grid;gap:2.5rem;width:100%"><nav class="sw-crumbs" aria-label="Example" style="padding-bottom:.5rem;border-bottom:1px solid var(--sw-line)"><ol><li><a href="#near-the-content">Home</a></li><li><span aria-current="page">Writing</span></li></ol></nav><p class="sw-h2" style="text-align:center">Writing</p></div>
---
In a band of its own, far from the title or on a different edge. Then it reads as a second bar.
:::

## With tabs on the same line

When a page has a few views, `sw-topline` puts the trail at the start of a line and the [tabs](/components/tabs/) at its end. On a narrow screen the tabs drop to a line of their own.

::: example column
<div class="sw-topline"><nav class="sw-crumbs" aria-label="Where you are"><ol><li><a href="#with-tabs-on-the-same-line">{{icon home 14}}Home</a></li><li><span aria-current="page">Writing</span></li></ol></nav><nav class="sw-tabs sw-tabs-run" aria-label="Kinds of writing"><a href="#with-tabs-on-the-same-line" aria-current="page">All</a><a href="#with-tabs-on-the-same-line">Posts</a><a href="#with-tabs-on-the-same-line">Answers</a><a href="#with-tabs-on-the-same-line">Letters</a></nav></div>
<p class="sw-h1">Writing</p>
:::

## Words

- Each entry is the name of the page it goes to, as that page's own title says it.
- A long title may be cut short in the trail. The full title is right underneath.
- Three or four entries. A trail of six says the site is too deep.

## Accessibility

- `aria-label` on the `<nav>` says what it is: "Where you are".
- The last entry carries `aria-current="page"` and is plain text.
- The trail wraps on a narrow screen. It never scrolls sideways and never hides its middle.
