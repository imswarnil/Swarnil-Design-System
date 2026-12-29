---
title: Tag
summary: A word or two that sorts a thing, and a count beside a word. Small, and never the loudest thing in a row.
group: Display
order: 90
css: tag
icon: tag
---

::: example
<span class="sw-tags"><span class="sw-tag">Travel</span><span class="sw-tag">{{icon play 14}}Video</span><span class="sw-tag">Writing</span><span class="sw-tag sw-tag-line">Draft</span></span>
<span class="sw-count">7</span>
:::

A tag says what a thing is about, what kind it is, or what state it is in. It is not a button for doing something, and not a way to make a word stand out.

## Four forms

::: example four
<div><span><span class="sw-tag">Budapest</span></span><p class="sw-small"><b>sw-tag.</b> A pill on the soft ground, in small print</p></div>
<div><span><span class="sw-tag">{{icon lock 14}}Members</span></span><p class="sw-small"><b>With an icon.</b> When it says what kind of thing is meant</p></div>
<div><span><span class="sw-tag sw-tag-line">Sample</span></span><p class="sw-small"><b>sw-tag-line.</b> A hairline and no ground. For a state that should whisper, or on the soft ground</p></div>
<div><span><span class="sw-count">31</span> <span class="sw-count sw-count-ink">2</span></span><p class="sw-small"><b>sw-count.</b> How many. <code>sw-count-ink</code> for the one count not to miss</p></div>
:::

## A count

A count goes beside the word it counts: in a [tab](/components/tabs/), in [side navigation](/components/sidenav/), or after a heading.

::: example
<span class="sw-cluster">Posts<span class="sw-count">31</span></span>
<span class="sw-cluster">Waiting<span class="sw-count sw-count-ink">2</span></span>
:::

## Tags you can press

As an `<a>` or a `<button>` a tag answers the pointer by going one ground deeper, and the chosen one turns to ink. Say which is chosen with `aria-current` on a link or `aria-pressed` on a button. `sw-tags` sets a few in a row that wraps. A tag that is a link leads to [that tag's own page](/patterns/tag/), where everything filed under the word is gathered.

::: example
<span class="sw-tags"><a class="sw-tag" href="#top" aria-current="true">All</a><a class="sw-tag" href="#top">Travel</a><a class="sw-tag" href="#top">Money</a><a class="sw-tag" href="#top">Cameras</a></span>
:::

## On a page

Above a list, tags choose what it shows. On a thing in the list, one tag says what the title does not.

::: example column
<div class="sw-stack sw-stack-4 ds-fit-lg ds-fit-mid">
<div class="sw-head">{{icon pen}}<h2 class="sw-head-title">Writing</h2><span class="sw-count">31</span></div>
<span class="sw-tags"><a class="sw-tag" href="#top" aria-current="true">All</a><a class="sw-tag" href="#top">Travel</a><a class="sw-tag" href="#top">Money</a><a class="sw-tag" href="#top">Cameras</a><a class="sw-tag" href="#top">The site</a></span>
<ul class="sw-rows">
<li><a class="sw-row" href="#top"><span class="sw-row-text"><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-notes"><span class="sw-tag">Money</span><span>6 min read</span></span></span><span class="sw-row-end">12 Nov</span></a></li>
<li><a class="sw-row" href="#top"><span class="sw-row-text"><span class="sw-row-name">A week by the canal</span><span class="sw-row-notes"><span class="sw-tag">Travel</span><span>8 min read</span></span></span><span class="sw-row-end">14 Oct</span></a></li>
<li><a class="sw-row" href="#top"><span class="sw-row-text"><span class="sw-row-name">Why the site has no web font</span><span class="sw-row-notes"><span class="sw-tag">The site</span><span class="sw-tag sw-tag-line">Draft</span></span></span><span class="sw-row-end">2 Oct</span></a></li>
</ul>
</div>
:::

## Rules

::: do
<span class="sw-cluster"><span class="sw-strong">A week by the canal</span><span class="sw-tag">Travel</span></span>
---
One tag that says something the title does not.
:::
::: dont
<span class="sw-cluster"><span class="sw-strong">A week by the canal</span><span class="sw-tag">New</span><span class="sw-tag">Travel</span><span class="sw-tag">Europe</span><span class="sw-tag">Long read</span></span>
---
Four tags on one title. A row of tags is read as noise and skipped.
:::
::: dont
<span class="sw-card-pic" style="position:relative;width:11rem"><img src="/assets/photos/canal-town.jpg" alt="A canal between old houses" width="1600" height="1067" loading="lazy"><span class="sw-tag" style="position:absolute;left:.5rem;top:.5rem">Travel</span></span>
---
A tag on a photograph. It goes in the small print under it.
:::

- No colour. A state is said by its word, and by an icon if one helps.
- One or two tags on a thing in a list. All of them go on the thing's own page.
- One or two words, sentence case: **Long read**, not "LONG READ".
- A count is a number. Past 99 it is still the number; do not write "99+".

## Accessibility

- A tag that is only a label is a `<span>`. One that filters is a link or a button, and says whether it is chosen.
- A count has no meaning alone. Put it inside the link or beside the word it counts, so both are read together.
- A tag is 1.625rem tall. When tags are pressed with a thumb, keep the `sw-tags` gap between them.

## Related

[Tabs](/components/tabs/), [Choice](/components/choice/), [Rows](/components/rows/).
