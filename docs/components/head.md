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

At the top of each section of a page that has several. A page's own title is not this: that is the [hero](/components/hero/).

## What is in it

::: anatomy column
<div class="sw-head">{{icon play}}<h2 class="sw-head-title">Videos</h2><span class="sw-head-says">The newest three</span><a class="sw-more" href="#top">Every video{{icon right 16}}</a></div>
---
.sw-head > .sw-icon | The icon | What kind of thing the section lists. It can be left out | bottom
.sw-head-title | The title | A real heading, usually an `h2`. The only piece that is needed | top
.sw-head-says | A few words | Small print that adds what the title does not say | bottom
.sw-more | The way to all of it | A quiet link pushed to the end of the line, named for where it goes | top
:::

```html
<div class="sw-head">
  <svg class="sw-icon">…</svg>
  <h2 class="sw-head-title">Videos</h2>
  <span class="sw-head-says">The newest three</span>
  <a class="sw-more" href="/videos/">Every video <svg class="sw-icon">…</svg></a>
</div>
```

The pieces sit on one baseline and wrap when they run out of room. On a phone the link drops under the title and stays against the right edge. Under the pointer the link turns to ink and its arrow moves a step.

## Two sizes

::: example two
<div><div class="sw-head"><h2 class="sw-head-title">Projects</h2><span class="sw-head-says">Things that are live</span><a class="sw-more" href="#top">All projects{{icon right 16}}</a></div><ul class="sw-rows"><li><a class="sw-row" href="#top"><span class="sw-tile">{{icon terminal}}</span><span class="sw-row-text"><span class="sw-row-name">A checker for stylesheets</span></span><span class="sw-row-end">Tool</span></a></li></ul><p class="sw-small"><b>sw-head.</b> A section of a page</p></div>
<div><div class="sw-head sw-head-sm"><h3 class="sw-head-title">Made with</h3><span class="sw-head-says">What this video was shot on</span></div><ul class="sw-rows sw-rows-tight"><li><span class="sw-row"><span class="sw-tile sw-tile-sm">{{icon camera 16}}</span><span class="sw-row-text"><span class="sw-row-name">One camera, one lens</span></span></span></li></ul><p class="sw-small"><b>sw-head-sm.</b> A list inside a section, or a group in a sidebar</p></div>
:::

## On a page

Each shelf of a home page opens the same way, so the eye learns where a section starts.

::: example column
<div class="sw-stack sw-stack-7">
<section>
<div class="sw-head">{{icon play}}<h2 class="sw-head-title">Videos</h2><span class="sw-head-says">The newest three</span><a class="sw-more" href="#top">Every video{{icon right 16}}</a></div>
<div class="sw-grid sw-grid-3">
<a class="sw-card" href="#top"><span class="sw-card-pic"><img src="/assets/photos/city-sunset.jpg" alt="A city at sunset" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">What the move cost</span><span class="sw-card-notes"><span>14 min</span></span></span></a>
<a class="sw-card" href="#top"><span class="sw-card-pic"><img src="/assets/photos/desk-coffee.jpg" alt="A desk with a cup of coffee" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">Coffee before code</span><span class="sw-card-notes"><span>9 min</span></span></span></a>
<a class="sw-card" href="#top"><span class="sw-card-pic"><img src="/assets/photos/canal-evening.jpg" alt="A canal in the evening" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">A week by the canal</span><span class="sw-card-notes"><span>8 min</span></span></span></a>
</div>
</section>
<section>
<div class="sw-head">{{icon pen}}<h2 class="sw-head-title">Writing</h2><span class="sw-head-says">Posts, answers and letters</span><a class="sw-more" href="#top">All writing{{icon right 16}}</a></div>
<ul class="sw-rows"><li><a class="sw-row" href="#top"><span class="sw-row-text"><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">Eleven viewings and one question.</span></span><span class="sw-row-end">12 Nov</span></a></li><li><a class="sw-row" href="#top"><span class="sw-row-text"><span class="sw-row-name">The first month, in receipts</span><span class="sw-row-line">What it cost, added up.</span></span><span class="sw-row-end">3 Nov</span></a></li></ul>
</section>
</div>
:::

## Rules

::: do
<div class="sw-head" style="width:100%;margin:0"><h2 class="sw-head-title">Projects</h2><a class="sw-more" href="#top">All projects{{icon right 16}}</a></div>
---
One title, one way on.
:::
::: dont
<div class="sw-head" style="width:100%;margin:0"><h2 class="sw-head-title">Projects</h2><span class="sw-tag">New</span><span class="sw-tag">12</span><a class="sw-btn sw-btn-ink sw-btn-sm" href="#top" style="margin-left:auto">View all</a></div>
---
Tags, counts and an ink button. The head is a signpost, and the section under it is what matters.
:::

- The title is a noun: **Writing**, **Projects**, **Where I have been**.
- The small print adds something. If it only repeats the title, leave it out.
- The link names the place: **All writing**, **Every video**. Never "View all" or "See more".
- Leave the link out when the section already shows everything.

## Accessibility

- The title is a heading of the right level for where it sits. The class sets its size, not the tag.
- The icon is hidden from screen readers.
- The link's words make sense alone, because a screen reader may list links without the heading beside them.

## Related

[Rows](/components/rows/), [Card](/components/card/), [Hero](/components/hero/), [A home page](/patterns/home/).
