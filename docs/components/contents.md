---
title: Contents
summary: The headings of the page you are on, down a hairline, with the one you are reading in ink.
group: Navigation
order: 68
css: crumbs
icon: list
---

::: example left
<nav class="sw-toc" aria-label="On this page" style="width:13rem"><p class="sw-toc-title">On this page</p><ol><li><a href="#top">When to use it</a></li><li><a href="#top" aria-current="true">The shape of it</a></li><li class="sw-toc-in"><a href="#top">One level down</a></li><li><a href="#top">Following the reading</a></li><li><a href="#top">Accessibility</a></li></ol></nav>
:::

The list on the right of this page, when the window is wide enough to show it, is the same part.

## When to use it

- On a long page with headings: a post, a page of documentation, a lesson.
- When a reader may want one section and not the whole page.

A page with two headings does not need one. Neither does a page that fits in a window.

## The shape of it

A small title, then an ordered list of links to the headings. A hairline runs down the left of the list. The entry for the section being read is ink, heavier, and the hairline beside it turns to ink too.

```html
<nav class="sw-toc" aria-label="On this page">
  <p class="sw-toc-title">On this page</p>
  <ol>
    <li><a href="#when-to-use-it">When to use it</a></li>
    <li><a href="#the-shape-of-it" aria-current="true">The shape of it</a></li>
    <li class="sw-toc-in"><a href="#one-level-down">One level down</a></li>
  </ol>
</nav>
```

## One level down

`sw-toc-in` on an entry sets it one step in, for a heading inside a section. Go no deeper: list second and third level headings, and leave the rest to the page.

## Following the reading

The part does not move by itself. Something has to put `aria-current="true"` on the entry whose section is at the top of the window, and take it off the others. On this site a few lines of script do it on scroll. Without that script the list is still a working list of links.

## Placing it

In the [sidebar](/components/widget/) of a page with a rail, sticky under the bar. It is the one widget that earns the top of a sticky group, because it is about the page being read.

On a phone there is no rail. Leave it out, or put it once, not sticky, between the title and the text.

## Words

- The entry is the heading, word for word.
- A heading that needs two lines in this list is too long a heading.

## Accessibility

- A `<nav>` with an `aria-label`, so it can be told from the bar and the side navigation.
- An ordered list: the order is the order of the page.
- Headings on the page need an `id` each, and room above them when jumped to. The base stylesheet sets `scroll-padding-top` so a heading does not land under the bar.
