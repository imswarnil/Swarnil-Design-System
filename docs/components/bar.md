---
title: Bar
summary: The strip across the top of every page. The mark, a handful of places, and the two or three things that are always wanted.
group: Navigation
order: 60
css: bar
icon: panel
---

::: example flush
<header class="sw-bar" style="width:100%"><div class="sw-bar-in" style="padding-inline:1.25rem">
<a class="sw-mark" href="#top" aria-label="swarnil, first page"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></a>
<nav class="sw-nav" aria-label="Main"><a href="#top" aria-current="true">{{icon play 16}}Videos</a><a href="#top">{{icon pen 16}}Writing</a><a href="#top">{{icon cap 16}}Courses</a><a href="#top">{{icon box 16}}Projects</a></nav>
<div class="sw-bar-end"><button type="button" class="sw-bar-btn" aria-label="Search">{{icon search}}</button><button type="button" class="sw-bar-btn" aria-label="Light or dark">{{icon contrast}}</button><details class="sw-menu sw-menu-end sw-bar-menu" data-sw-menu><summary class="sw-bar-btn" aria-label="Menu">{{icon menu}}</summary><div class="sw-menu-panel"><a href="#top" aria-current="true">{{icon play}}Videos</a><a href="#top">{{icon pen}}Writing</a><a href="#top">{{icon cap}}Courses</a><a href="#top">{{icon box}}Projects</a></div></details></div>
</div></header>
:::

The bar at the top of this page is the same part.

## When to use it

- Once, on every page of a site, in the same place with the same things in it.
- For the few places a reader goes to from anywhere. Five or six. The rest belong in the [footer](/components/footer/).

A page that stands alone, such as a sign in, does not need it. Give that page the [mark](/components/mark/) and a way back.

## What is in it

Three groups, always in this order.

| Where | What | Class |
| --- | --- | --- |
| The start | The mark. It leads to the first page. | `sw-mark` |
| The middle | The places. Each is a word with the icon that says what kind of thing is there. | `sw-nav` |
| The end | What is always wanted: search, light or dark, an account. Icons with a name each. | `sw-bar-end`, `sw-bar-btn` |

The whole row sits in `sw-bar-in`, inside whatever [wrap](/foundations/layout/) the page uses, so the mark lines up with the left edge of the text under it.

## Where you are

The place you are in has the soft ground and a heavier word. Say it with `aria-current`, not with a class, so a screen reader hears it as well.

::: example
<nav class="sw-nav" aria-label="Example"><a href="#where-you-are">{{icon play 16}}Videos</a><a href="#where-you-are" aria-current="true">{{icon pen 16}}Writing</a><a href="#where-you-are">{{icon cap 16}}Courses</a></nav>
:::

Use `aria-current="page"` when the link is the page itself and `aria-current="true"` when the page is somewhere inside that place.

::: do
<nav class="sw-nav" aria-label="Example"><a href="#where-you-are">Videos</a><a href="#where-you-are" aria-current="true">Writing</a></nav>
---
The soft ground and a heavier word. It reads the same in light and in dark.
:::
::: dont
<nav class="sw-nav" aria-label="Example"><a href="#where-you-are">Videos</a><a href="#where-you-are" style="text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:.5em">Writing</a></nav>
---
An underline, a colour, or a mark beside the word. One way of saying "you are here" is enough for the whole system.
:::

## It stays in view

The bar is sticky. The page shows through it a little, and it draws its hairline only once the page has moved under it, so at the top of a page there is no line between the bar and the title.

Nothing else on a page should be sticky at the top. A [sidebar](/components/widget/) that stays in view starts under the bar, at `--sw-bar` plus a little air.

## On a phone

Under 60rem the places leave the bar and go into a [menu](/components/menu/) at its end. The mark and the buttons stay. Make this page narrow to see the example above do it.

The menu is a `<details>`, so it opens with no script. With `data-sw-menu` and `system.js` it also closes when you press outside it or press Escape.

## Words in the bar

- One word for a place where you can: **Videos**, **Writing**, **Courses**.
- Nouns. The bar says where things are, not what to do.
- No more than six. If a seventh arrives, one of the six was not needed from every page.

## Accessibility

- The bar is a `<header>` and the places are a `<nav>` with an `aria-label`.
- Every button that is only an icon has an `aria-label`.
- The first thing a keyboard reaches on the page is the [skip link](/components/footer/), which goes past the bar.
- Icons beside words are hidden from screen readers. The word already says it.
