---
title: Footer
summary: The foot of every page, where the rest of the site is listed, and the skip link at its very start.
group: Navigation
order: 72
css: foot
icon: layout
---

::: example flush
<footer class="sw-foot" style="width:100%;margin-top:0;padding-inline:1.5rem">
<div class="sw-foot-grid">
<div><p class="sw-foot-title">Watch</p><ul><li><a href="#top">Videos</a></li><li><a href="#top">Shorts</a></li><li><a href="#top">Series</a></li></ul></div>
<div><p class="sw-foot-title">Read</p><ul><li><a href="#top">Writing</a></li><li><a href="#top">Answers</a></li><li><a href="#top">Letters</a></li></ul></div>
<div><p class="sw-foot-title">Learn</p><ul><li><a href="#top">Courses</a></li><li><a href="#top">Prompts</a></li><li><a href="#top">Snippets</a></li></ul></div>
<div><p class="sw-foot-title">Here</p><ul><li><a href="#top">About</a></li><li><a href="#top">Resume</a></li><li><a href="#top">Sitemap</a></li></ul></div>
</div>
<div class="sw-foot-end"><span class="sw-mark sw-mark-sm"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span><span>Made by one person.</span><span class="sw-cluster sw-cluster-4"><a href="#top">Privacy</a><a href="#top">Terms</a></span></div>
</footer>
:::

The foot of this page is the same part.

## When to use it

Once, at the foot of every page. The [bar](/components/bar/) holds the five or six places wanted from anywhere. The footer holds everything else, so nothing on the site is more than one press from any page.

## Two parts

**The groups.** `sw-foot-grid` holds as many columns as fit, each a small title in the third voice and a list of links. Four or five groups, up to seven links each. On a phone they fall to two columns, then one.

**The last line.** `sw-foot-end` holds the small [mark](/components/mark/), one plain line, and the pages nobody visits on purpose: privacy, terms. It wraps when it runs out of room.

## Rules

- The footer has a hairline above it and the page's own ground. Not a dark band, not a soft one.
- Links are the second voice and turn to ink under the pointer. No underline, no icon unless the link leaves the site.
- No form in the footer. A way to subscribe is a section of the page, above it.
- The same footer on every page. If a link is only right on some pages, it is not a footer link.

## The skip link

`sw-skip` is the first thing on the page, before the bar. It is off screen until a keyboard reaches it, and then it appears at the top left. It goes to the main part of the page, past the bar, so nobody has to tab through the same six links on every page.

```html
<body>
  <a class="sw-skip" href="#main">Skip to the page</a>
  <header class="sw-bar">…</header>
  <main id="main">…</main>
```

Press Tab once on this page to see it.

## Helpers that live in the same file

A few classes that are not parts are kept beside the footer, in the last layer, so they win over a part when they are asked for.

| Class | What it does |
| --- | --- |
| `sw-sr` | Words for a screen reader and nobody else. |
| `sw-flip` | A block that reads the other way round: dark on a light page, light on a dark one. Every grey inside follows. |
| `sw-on-soft` | A ground of its own for a part of a page. Buttons and tiles on it answer one step deeper. |
| `sw-center` | Centred words. |
| `sw-round` | The system's middle corner on anything. |

::: example column
<div class="sw-flip sw-round" style="padding:1.5rem"><p class="sw-h3">A block that reads the other way round</p><p class="sw-small" style="margin-top:.25rem">Nothing inside was restyled. It asked for the other theme and every grey followed.</p><p class="sw-btns" style="margin-top:1rem"><a class="sw-btn sw-btn-ink" href="#helpers-that-live-in-the-same-file">Subscribe</a><a class="sw-btn" href="#helpers-that-live-in-the-same-file">Not now</a></p></div>
:::

## Accessibility

- The footer is a `<footer>`. Each group is a list with its title before it.
- The skip link must be the first thing in `<body>` that can take focus.
- Small print in the footer is `--sw-ink-3`, which passes 4.5 to 1 on the page in both themes.
