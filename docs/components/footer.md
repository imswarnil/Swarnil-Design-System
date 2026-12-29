---
title: Footer
summary: The foot of every page, where the rest of the site is listed, and the skip link at its very start.
group: Navigation
order: 72
css: foot
icon: layout
---

::: anatomy
<footer class="sw-foot ds-tight" style="width:min(100%,23rem)">
<div class="sw-foot-grid">
<div><p class="sw-foot-title">Watch</p><ul><li><a href="#top">Videos</a></li><li><a href="#top">Shorts</a></li><li><a href="#top">Series</a></li></ul></div>
<div><p class="sw-foot-title">Read</p><ul><li><a href="#top">Writing</a></li><li><a href="#top">Answers</a></li><li><a href="#top">Letters</a></li></ul></div>
</div>
<div class="sw-foot-end"><span class="sw-mark sw-mark-sm"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span><span class="sw-cluster sw-cluster-4"><a href="#top">Privacy</a><a href="#top">Terms</a></span></div>
</footer>
---
.sw-foot-grid | The groups | `sw-foot-grid` holds as many columns as fit. Four or five groups, up to seven links each. On a phone they fall to two columns, then one | top
.sw-foot-title | A group's title | Small, in the third voice, before its list | left
.sw-foot-end | The last line | The small [mark](/components/mark/), one plain line, and the pages nobody visits on purpose: privacy, terms. It wraps when it runs out of room | bottom
:::

Once, at the foot of every page. The [bar](/components/bar/) holds the five or six places wanted from anywhere. The footer holds everything else, so nothing on the site is more than one press from any page.

## The whole of it

The foot of this page is the same part.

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

## Do and do not

::: do
<footer class="sw-foot ds-tight" style="width:100%"><div class="sw-foot-grid"><div><p class="sw-foot-title">Watch</p><ul><li><a href="#top">Videos</a></li><li><a href="#top">Shorts</a></li></ul></div><div><p class="sw-foot-title">Read</p><ul><li><a href="#top">Writing</a></li><li><a href="#top">Answers</a></li></ul></div></div></footer>
---
A hairline above it and the page's own ground. Links in the second voice, which turn to ink under the pointer.
:::
::: dont
<footer class="sw-foot ds-tight sw-flip sw-round" style="width:100%;padding-inline:1rem"><form class="sw-field" onsubmit="return false"><label class="sw-label" for="ft-mail">Get the letter</label><div class="sw-ask"><input class="sw-input sw-input-sm" id="ft-mail" type="email"><button class="sw-btn sw-btn-sm sw-btn-ink" type="submit">Join</button></div></form><p style="margin-top:1rem"><a href="#top" style="text-decoration:underline">Videos</a></p></footer>
---
A dark band, a form, and underlined links. A way to subscribe is a section of the page, above the footer.
:::

- No icon on a link unless it leaves the site.
- The same footer on every page. If a link is only right on some pages, it is not a footer link.

## The skip link

`sw-skip` is the first thing on the page, before the bar. It is off screen until a keyboard reaches it, and then it appears at the top left. It goes to the main part of the page, past the bar, so nobody has to tab through the same six links on every page. Press Tab once on this page to see it.

::: example nocode
<div class="ds-window ds-window-bare" style="width:min(100%,30rem)"><span class="sw-skip" style="transform:none">Skip to the page</span><header class="sw-bar"><div class="sw-bar-in"><span class="sw-mark" style="visibility:hidden"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span><span class="sw-nav"><a href="#top">Videos</a><a href="#top">Writing</a></span><span class="sw-bar-end"><span class="sw-bar-btn">{{icon search}}</span></span></div></header><div class="ds-window-text"><p class="sw-h3">Writing</p><span class="ds-lines ds-lines-short"></span></div></div>
:::

```html
<body>
	<a class="sw-skip" href="#main">Skip to the page</a>
	<header class="sw-bar">…</header>
	<main id="main">…</main>
```

## Helpers that live in the same file

A few classes that are not parts are kept beside the footer, in the last layer, so they win over a part when they are asked for.

::: example grid nocode
<div><div class="sw-flip sw-round" style="padding:1rem"><p class="sw-strong">The other way round</p><p class="sw-btns" style="margin-top:.75rem"><a class="sw-btn sw-btn-sm sw-btn-ink" href="#top">Subscribe</a><a class="sw-btn sw-btn-sm" href="#top">Not now</a></p></div><p class="sw-small"><b>sw-flip.</b> A block that reads the other way round: dark on a light page, light on a dark one. Every grey inside follows</p></div>
<div><div class="sw-on-soft sw-round" style="padding:1rem"><p class="sw-strong">A ground of its own</p><p class="sw-btns" style="margin-top:.75rem"><a class="sw-btn sw-btn-sm" href="#top">Read on</a><span class="sw-tile">{{icon pen}}</span></p></div><p class="sw-small"><b>sw-on-soft.</b> A ground of its own for a part of a page. Buttons and tiles on it answer one step deeper</p></div>
<div><div class="sw-on-soft sw-round sw-center" style="padding:1rem"><p class="sw-strong">Centred words</p><p class="sw-small" style="margin-top:.25rem">On the middle corner</p></div><p class="sw-small"><b>sw-center, sw-round.</b> Centred words, and the system's middle corner on anything. <code>sw-sr</code> is the one that cannot be drawn: words for a screen reader and nobody else</p></div>
:::

## Accessibility

- The footer is a `<footer>`. Each group is a list with its title before it.
- The skip link must be the first thing in `<body>` that can take focus.
- Small print in the footer is `--sw-ink-3`, which passes 4.5 to 1 on the page in both themes.
