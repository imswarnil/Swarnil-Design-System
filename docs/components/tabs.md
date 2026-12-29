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

Two to six. For more, use [side navigation](/components/sidenav/). For a choice that changes what a form sends, use a [choice](/components/choice/).

## Where they sit

Under the title, above what they change. Or on the same line as the [breadcrumbs](/components/crumbs/), with `sw-topline`, when the title needs the room.

::: example column
<div style="max-width:34rem;width:100%;margin-inline:auto;display:grid;gap:.75rem">
<p class="sw-h2">Writing</p>
<nav class="sw-tabs" aria-label="Kinds of writing"><a href="#top" aria-current="page">All</a><a href="#top">Posts</a><a href="#top">Answers</a><a href="#top">Letters</a></nav>
<ul class="sw-rows">
<li><a class="sw-row" href="#top"><span class="sw-tile">{{icon pen}}</span><span class="sw-row-text"><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">Eleven viewings and one question.</span></span><span class="sw-row-end">12 Nov</span></a></li>
<li><a class="sw-row" href="#top"><span class="sw-tile">{{icon ask}}</span><span class="sw-row-text"><span class="sw-row-name">Which camera should I buy first?</span><span class="sw-row-line">An answer, and it is shorter than you hope.</span></span><span class="sw-row-end">3 Nov</span></a></li>
</ul>
</div>
:::

## Two kinds

::: example two nocode
<div><div class="ds-spec"><nav class="sw-tabs" aria-label="Example"><a href="#top">{{icon component 16}}All parts</a><a href="#top" aria-current="page">{{icon route 16}}Navigation<span class="sw-count">7</span></a></nav></div><p class="sw-small"><b>Tabs that are links.</b> The usual kind. Each tab is a page with its own address, so it can be shared and the back button works. The one you are on carries <code>aria-current="page"</code>. An icon or a <a class="sw-link" href="/components/tag/">count</a> only when it helps someone choose</p></div>
<div><div class="ds-spec"><div class="sw-tabs" role="tablist" aria-label="Example"><button type="button" role="tab" aria-selected="true">HTML</button><button type="button" role="tab" aria-selected="false" tabindex="-1">CSS</button><button type="button" role="tab" aria-selected="false" tabindex="-1">Tokens only</button></div></div><p class="sw-small"><b>Tabs that show a panel.</b> Buttons, for one of a few panels on the same page when a reader wants one at a time. The working one is below</p></div>
:::

## Tabs that show a panel

Put `data-sw-tabs` on the element that holds the tabs and the panels. Each tab is a `<button role="tab">` that names its panel with `aria-controls`. `system.js` shows that panel and hides the others, and the left and right arrow keys move between tabs.

::: example column left
<div data-sw-tabs class="sw-stack sw-stack-4">
<div class="sw-tabs" role="tablist" aria-label="How to add it"><button type="button" role="tab" aria-selected="true" aria-controls="tab-html" id="t-html">HTML</button><button type="button" role="tab" aria-selected="false" aria-controls="tab-css" id="t-css" tabindex="-1">CSS</button><button type="button" role="tab" aria-selected="false" aria-controls="tab-tokens" id="t-tokens" tabindex="-1">Tokens only</button></div>
<div role="tabpanel" id="tab-html" aria-labelledby="t-html"><p class="sw-quiet">One link in the head of the page puts the whole system on it.</p></div>
<div role="tabpanel" id="tab-css" aria-labelledby="t-css" hidden><p class="sw-quiet">Or bring the stylesheet into your own, in a layer of its own.</p></div>
<div role="tabpanel" id="tab-tokens" aria-labelledby="t-tokens" hidden><p class="sw-quiet">Or take the seven greys and the nine sizes, and nothing else.</p></div>
</div>
:::

Write every panel but the first with `hidden`, so the page is right before the script runs.

## On a phone

::: example two nocode
<div><div class="ds-window" style="min-height:0;width:min(100%,17rem);margin-inline:auto"><nav class="sw-tabs sw-tabs-run" aria-label="Example"><a href="#top" aria-current="page">All</a><a href="#top">Posts</a><a href="#top">Answers</a><a href="#top">Letters</a><a href="#top">Travel</a><a href="#top">Notes</a></nav></div><p class="sw-small"><b>On one line.</b> <code>sw-tabs-run</code>. When the tabs do not fit, the row scrolls sideways inside itself. The page never does</p></div>
<div><div class="ds-window" style="min-height:0;width:min(100%,17rem);margin-inline:auto"><nav class="sw-tabs" aria-label="Example"><a href="#top" aria-current="page">All</a><a href="#top">Posts</a><a href="#top">Answers</a><a href="#top">Letters</a><a href="#top">Travel</a></nav></div><p class="sw-small"><b>Wrapped.</b> Without it, tabs go onto a second line, which is fine for three or four short ones</p></div>
:::

Beside the trail, in `sw-topline`, the tabs of a phone are one strip as wide as the page: a soft track, a share of it each, and the one you are on standing on the page's own ground. Nothing to add to the markup. With more than fit, the strip scrolls inside itself.

::: phones 520
patterns/videos/all videos | Three tabs | Each takes a third of the strip
:::

## Do and do not

::: do
<nav class="sw-tabs" aria-label="Example"><a href="#do-and-do-not" aria-current="page">All</a><a href="#do-and-do-not">Posts</a><a href="#do-and-do-not">Answers</a></nav>
---
The chosen tab is the soft ground and a heavier word. One or two words each, nouns, the widest view first.
:::
::: dont
<nav class="sw-tabs" aria-label="Example"><a href="#do-and-do-not" style="border-bottom:2px solid var(--sw-ink);border-radius:0">View all</a><a href="#do-and-do-not">View posts</a></nav>
---
An underline under the chosen tab, and a verb on every one. The system says "you are here" one way.
:::

Keep the same order on every page that has these tabs.

## Accessibility

- Tabs that are links sit in a `<nav>` with an `aria-label`, and the current one has `aria-current="page"`.
- Tabs that show panels use `role="tablist"`, `role="tab"`, `aria-selected` and `role="tabpanel"`. Only the chosen tab is in the tab order; the arrows reach the rest.
- A tab is `--sw-control-sm` tall, 32 pixels, and the row has a little air between tabs, so a thumb can hit one.
