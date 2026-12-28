---
title: Tag
summary: A word or two that sorts a thing, and a count beside a word. Small, and never the loudest thing in a row.
group: Display
order: 90
css: tag
icon: tag
---

::: example
<span class="sw-tags"><span class="sw-tag">Travel</span><span class="sw-tag">{{icon play 14}}Video</span><span class="sw-tag sw-tag-line">Draft</span></span>
<span class="sw-count">7</span>
:::

## When to use it

- To say what a thing is about, what kind it is, or what state it is in: a topic, **Video**, **Members**, **Draft**.
- As a link or a button, to show only the things with that tag.

A tag is not a button for doing something, and it is not a way to make a word stand out. If nothing would be lost without it, leave it out.

## A tag

A pill on the soft ground, in small print. An icon before the word is allowed when it says what kind of thing is meant.

::: example
<span class="sw-tag">Budapest</span>
<span class="sw-tag">{{icon lock 14}}Members</span>
<span class="sw-tag">{{icon cap 14}}Course</span>
:::

## With an outline

`sw-tag-line` has a hairline and no ground. Use it for a tag that sits on the soft ground already, or for a state that should whisper, such as **Draft** or **Sample**.

::: example soft
<span class="sw-tag sw-tag-line">Sample</span>
<span class="sw-tag sw-tag-line">Draft</span>
:::

## Tags you can press

As an `<a>` or a `<button>` a tag answers the pointer by going one ground deeper. The chosen one turns to ink. Say which is chosen with `aria-current` on a link or `aria-pressed` on a button.

::: example
<span class="sw-tags"><a class="sw-tag" href="#tags-you-can-press" aria-current="true">All</a><a class="sw-tag" href="#tags-you-can-press">Travel</a><a class="sw-tag" href="#tags-you-can-press">Money</a><a class="sw-tag" href="#tags-you-can-press">Cameras</a></span>
:::

`sw-tags` sets a few tags in a row that wraps.

## A count

`sw-count` is a number beside a word: how many, and nothing else. It goes in a [tab](/components/tabs/), in [side navigation](/components/sidenav/), or after a heading. `sw-count-ink` is for the one count a reader should not miss, such as things waiting for them.

::: example
<span class="sw-cluster">Posts<span class="sw-count">31</span></span>
<span class="sw-cluster">Waiting<span class="sw-count sw-count-ink">2</span></span>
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

- No colour. A state is said by its word, and by an icon if one helps.
- One or two tags on a thing in a list. All of them, if they must be shown, go on the thing's own page.
- A tag never sits on a photograph.

## Words

- One or two words, sentence case: **Long read**, not "LONG READ".
- A topic is a noun. A state is an adjective or a past participle: **Draft**, **Updated**.
- A count is a number. Past 99 it is still the number; do not write "99+".

## Accessibility

- A tag that is only a label is a `<span>`. One that filters is a link or a button, and says whether it is chosen.
- A count has no meaning alone. Put it inside the link or beside the word it counts, so both are read together.
- A tag is 1.625rem tall. When tags are pressed with a thumb, leave the `sw-tags` gap between them and do not pack them tighter.
