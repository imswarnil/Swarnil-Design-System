---
title: Side navigation
summary: The pages of one part, listed down the side of a wide page.
group: Navigation
order: 62
css: sidenav
icon: rail
---

::: example left
<nav class="sw-sidenav" aria-label="Example" style="width:15rem">
<div><p class="sw-sidenav-label">Actions</p><ul><li><a href="#top">Button</a></li><li><a href="#top" aria-current="page">Link</a></li><li><a href="#top">Menu</a></li></ul></div>
<div><p class="sw-sidenav-label">Inputs</p><ul><li><a href="#top">Field</a></li><li><a href="#top">Checkbox<span class="sw-tag">New</span></a></li><li><a href="#top">Switch</a></li></ul></div>
</nav>
:::

The list on the left of this page is the same part.

## When to use it

- When a part of a site has more pages than a row of [tabs](/components/tabs/) can hold: documentation, the lessons of a course, the sections of an account.
- When a reader will move between those pages more than once.

For the headings inside one page, use [Contents](/components/contents/). For the few places of the whole site, use the [bar](/components/bar/).

## Groups

A long list is cut into groups, each with a small label in the third voice. A group is a `<div>` holding the label and a list. Five or six links to a group reads well. A group of one is a sign the grouping is wrong.

## With an icon, a tag or a count

An icon goes before the word and says what kind of page it is. A [tag or a count](/components/tag/) goes at the end of the line by itself.

::: example left
<nav class="sw-sidenav" aria-label="Example" style="width:15rem">
<div><ul><li><a href="#with-an-icon-a-tag-or-a-count" aria-current="page">{{icon play 16}}Lesson one<span class="sw-count">12</span></a></li><li><a href="#with-an-icon-a-tag-or-a-count">{{icon page 16}}Notes<span class="sw-count">4</span></a></li><li><a href="#with-an-icon-a-tag-or-a-count">{{icon lock 16}}Lesson two<span class="sw-tag">Members</span></a></li></ul></div>
</nav>
:::

## One level down

A list inside a list item is drawn one step in, with a hairline down its side. Go no deeper than this.

::: example left
<nav class="sw-sidenav" aria-label="Example" style="width:15rem">
<div><ul><li><a href="#one-level-down">Foundations</a><ul><li><a href="#one-level-down">Colour</a></li><li><a href="#one-level-down" aria-current="page">Typography</a></li><li><a href="#one-level-down">Space</a></li></ul></li><li><a href="#one-level-down">Components</a></li></ul></div>
</nav>
:::

## Placing it

The part is only the list. Where it sits is the page's business: beside the text in a [split](/foundations/layout/), and sticky under the bar so it stays in view while the page goes by. On a phone, fold it away above the text behind one line that names the part. This site does exactly that.

## Accessibility

- It is a `<nav>` with an `aria-label` that names the part, so it can be told from the bar.
- The page you are on carries `aria-current="page"`.
- Every entry is a link. Do not put a button that does something else in this list.
