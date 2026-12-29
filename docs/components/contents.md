---
title: Contents
summary: The headings of the page you are on, down a hairline, with the one you are reading in ink.
group: Navigation
order: 68
css: crumbs
icon: list
---

::: anatomy
<nav class="sw-toc" aria-label="On this page" style="width:13rem"><p class="sw-toc-title">On this page</p><ol><li><a href="#top">When to use it</a></li><li><a href="#top" aria-current="true">The shape of it</a></li><li class="sw-toc-in"><a href="#top">One level down</a></li><li><a href="#top">Following the reading</a></li><li><a href="#top">Accessibility</a></li></ol></nav>
---
.sw-toc-title | A small title | It says what the list is | top
li:first-child a | An entry | A link to a heading, word for word. An ordered list, with a hairline down its left | right
a[aria-current] | The one being read | Ink and heavier, and the hairline beside it turns to ink too | left
.sw-toc-in a | One level down | `sw-toc-in` sets an entry one step in, for a heading inside a section. Go no deeper | right
:::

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

The list on the right of this page, when the window is wide enough to show it, is the same part.

## Placing it

::: example two nocode
<div><div class="ds-window ds-window-rail"><div style="display:grid;gap:.75rem;align-content:start"><p class="sw-h3">A flat in two weeks</p><span class="ds-lines"></span></div><nav class="sw-toc" aria-label="Example"><p class="sw-toc-title">On this page</p><ol><li><a href="#top">The search</a></li><li><a href="#top" aria-current="true">The question</a></li><li><a href="#top">The cost</a></li></ol></nav></div><p class="sw-small"><b>On a wide page.</b> In the <a class="sw-link" href="/components/widget/">sidebar</a>, sticky under the bar. It is the one widget that earns the top of a sticky group, because it is about the page being read</p></div>
<div><div class="ds-window ds-window-phone" style="min-height:16rem"><p class="sw-h3">A flat in two weeks</p><nav class="sw-toc" aria-label="Example"><p class="sw-toc-title">On this page</p><ol><li><a href="#top">The search</a></li><li><a href="#top">The question</a></li><li><a href="#top">The cost</a></li></ol></nav><span class="ds-lines ds-lines-short"></span></div><p class="sw-small"><b>On a phone.</b> There is no rail. Leave it out, or put it once, not sticky, between the title and the text</p></div>
:::

## Following the reading

The part does not move by itself. Something has to put `aria-current="true"` on the entry whose section is at the top of the window, and take it off the others. On this site a few lines of script do it on scroll. Without that script the list is still a working list of links.

## When to use it

- On a long page with headings: a post, a page of documentation, a lesson.
- When a reader may want one section and not the whole page.
- A page with two headings does not need one. Neither does a page that fits in a window.

## Do and do not

::: do
<nav class="sw-toc" aria-label="Example" style="width:100%"><p class="sw-toc-title">On this page</p><ol><li><a href="#top" aria-current="true">The search</a></li><li><a href="#top">The question</a></li><li class="sw-toc-in"><a href="#top">Why it works</a></li><li><a href="#top">The cost</a></li></ol></nav>
---
Second and third level headings, each on one line. The rest is left to the page.
:::
::: dont
<nav class="sw-toc" aria-label="Example" style="width:100%"><p class="sw-toc-title">On this page</p><ol><li><a href="#top" aria-current="true">How I searched for a flat over eleven viewings in two weeks</a></li><li><a href="#top">The one question that I asked every single landlord I met</a></li></ol></nav>
---
A heading that needs two lines in this list is too long a heading.
:::

## Accessibility

- A `<nav>` with an `aria-label`, so it can be told from the bar and the side navigation.
- An ordered list: the order is the order of the page.
- Headings on the page need an `id` each, and room above them when jumped to. The base stylesheet sets `scroll-padding-top` so a heading does not land under the bar.
