---
title: Tabs
summary: A few views of the same thing, in a row. The one you are on has the soft ground.
group: Navigation
order: 66
css: crumbs
icon: strip
---

::: example
<nav class="sw-tabs" aria-label="Kinds of writing"><a href="#top" aria-current="page">All</a><a href="#top">Posts</a><a href="#top">Answers</a><a href="#top">Letters</a></nav>
:::

## When to use it

- To move between a few pages that are views of one thing: all writing, only posts, only answers.
- To show one of a few panels on the same page, when a reader wants one at a time.

Two to six tabs. For more, use [side navigation](/components/sidenav/). For a choice that changes what a form sends, use a [choice](/components/choice/).

## Tabs that are links

The usual kind. Each tab is a page with its own address, so it can be shared and the back button works. The tab you are on carries `aria-current="page"`.

::: example
<nav class="sw-tabs" aria-label="Example"><a href="#tabs-that-are-links">{{icon component 16}}All parts</a><a href="#tabs-that-are-links" aria-current="page">{{icon route 16}}Navigation<span class="sw-count">7</span></a><a href="#tabs-that-are-links">{{icon list 16}}Display<span class="sw-count">20</span></a></nav>
:::

An icon says what kind of thing the tab holds. A [count](/components/tag/) says how many. Neither is needed; use them when they help someone choose.

## Tabs that show a panel

Put `data-sw-tabs` on the element that holds the tabs and the panels. Each tab is a `<button role="tab">` that names its panel with `aria-controls`. The script shows that panel and hides the others. The left and right arrow keys move between tabs.

::: example column left
<div data-sw-tabs class="sw-stack sw-stack-4">
<div class="sw-tabs" role="tablist" aria-label="How to add it"><button type="button" role="tab" aria-selected="true" aria-controls="tab-html" id="t-html">HTML</button><button type="button" role="tab" aria-selected="false" aria-controls="tab-css" id="t-css" tabindex="-1">CSS</button><button type="button" role="tab" aria-selected="false" aria-controls="tab-tokens" id="t-tokens" tabindex="-1">Tokens only</button></div>
<div role="tabpanel" id="tab-html" aria-labelledby="t-html"><p class="sw-quiet">One link in the head of the page puts the whole system on it.</p></div>
<div role="tabpanel" id="tab-css" aria-labelledby="t-css" hidden><p class="sw-quiet">Or bring the stylesheet into your own, in a layer of its own.</p></div>
<div role="tabpanel" id="tab-tokens" aria-labelledby="t-tokens" hidden><p class="sw-quiet">Or take the seven greys and the nine sizes, and nothing else.</p></div>
</div>
:::

This needs `system.js`. Write every panel but the first with `hidden`, so the page is right before the script runs.

## On a phone

`sw-tabs-run` keeps the tabs on one line. When they do not fit, the row scrolls sideways inside itself. The page never does.

::: example column
<div style="max-width:17rem;margin-inline:auto"><nav class="sw-tabs sw-tabs-run" aria-label="Example"><a href="#on-a-phone" aria-current="page">All</a><a href="#on-a-phone">Posts</a><a href="#on-a-phone">Answers</a><a href="#on-a-phone">Letters</a><a href="#on-a-phone">Travel</a><a href="#on-a-phone">Notes</a></nav></div>
:::

Without it, tabs wrap onto a second line, which is fine for three or four short ones.

## Where they sit

Under the title, above what they change. Or on the same line as the [breadcrumbs](/components/crumbs/), with `sw-topline`, when the title needs the room.

## Words

- One or two words. A noun: **Posts**, not "View posts".
- The first tab is the widest view, and it is usually **All**.
- The same order on every page that has these tabs.

::: do
<nav class="sw-tabs" aria-label="Example"><a href="#words" aria-current="page">All</a><a href="#words">Posts</a><a href="#words">Answers</a></nav>
---
The chosen tab is the soft ground and a heavier word.
:::
::: dont
<nav class="sw-tabs" aria-label="Example"><a href="#words" style="border-bottom:2px solid var(--sw-ink);border-radius:0">All</a><a href="#words">Posts</a><a href="#words">Answers</a></nav>
---
An underline under the chosen tab, or a box round the whole set. The system says "you are here" one way.
:::

## Accessibility

- Tabs that are links sit in a `<nav>` with an `aria-label`, and the current one has `aria-current="page"`.
- Tabs that show panels use `role="tablist"`, `role="tab"`, `aria-selected` and `role="tabpanel"`. Only the chosen tab is in the tab order; the arrows reach the rest.
- A tab is at least 2.125rem tall, and the row has a little air between tabs, so a thumb can hit one.
