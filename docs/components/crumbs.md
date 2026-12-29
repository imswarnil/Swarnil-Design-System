---
title: Breadcrumbs
summary: The trail from the first page to this one, set directly above the title it leads to.
group: Navigation
order: 64
css: crumbs
icon: route
---

::: anatomy
<nav class="sw-crumbs" aria-label="Where you are"><ol><li><a href="#top">{{icon home 14}}Home</a></li><li><a href="#top">Writing</a></li><li><span aria-current="page">A flat in two weeks</span></li></ol></nav>
---
li:first-child a | Home | First, with its icon | top
li:nth-child(2) a | The part | A link, named as that page's own title says it. The mark before it is drawn by the stylesheet: do not type one | bottom
[aria-current] | The page itself | The last entry. Plain text, not a link, with `aria-current="page"` | top
:::

```html
<nav class="sw-crumbs" aria-label="Where you are">
	<ol>
		<li><a href="/">Home</a></li>
		<li><a href="/writing/">Writing</a></li>
		<li><span aria-current="page">A flat in two weeks</span></li>
	</ol>
</nav>
```

On every page under the first one. It answers "where am I" and "how do I go up a level" without the reader looking for either. The first page of a site has no trail.

## Near the content

The trail shares its left edge with the title and sits a few pixels above it. It is part of the page's head, not a strip of its own under the bar.

::: example column
<div style="max-width:34rem;width:100%;margin-inline:auto;display:grid;gap:.5rem">
<nav class="sw-crumbs" aria-label="Where you are"><ol><li><a href="#top">{{icon home 14}}Home</a></li><li><a href="#top">Writing</a></li><li><span aria-current="page">A flat in two weeks</span></li></ol></nav>
<p class="sw-h1">A flat in two weeks</p>
<p class="sw-lead">Eleven viewings, one question, and what I would do differently.</p>
</div>
:::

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

## How long

::: example two nocode
<div><div class="ds-window" style="min-height:0"><nav class="sw-crumbs" aria-label="Example"><ol><li><a href="#top">{{icon home 14}}Home</a></li><li><a href="#top">Courses</a></li><li><a href="#top">The camera you already have</a></li><li><span aria-current="page">Lesson two: the sound</span></li></ol></nav></div><p class="sw-small"><b>It wraps.</b> On a narrow screen the trail goes onto a second line. It never scrolls sideways and never hides its middle</p></div>
<div><div class="ds-window" style="min-height:0"><nav class="sw-crumbs" aria-label="Example"><ol><li><a href="#top">{{icon home 14}}Home</a></li><li><a href="#top">Writing</a></li><li><span aria-current="page">A flat in two weeks</span></li></ol></nav><p class="sw-h3">A flat in two weeks, and what I would do differently</p></div><p class="sw-small"><b>A long title may be cut short.</b> The full title is right underneath. Three or four entries: a trail of six says the site is too deep</p></div>
:::

## Accessibility

- `aria-label` on the `<nav>` says what it is: "Where you are".
- An ordered list: the order is the way down from the first page.
- The last entry carries `aria-current="page"` and is plain text.
