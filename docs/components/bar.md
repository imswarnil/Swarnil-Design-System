---
title: Bar
summary: The strip across the top of every page. The mark, a handful of places, and the two or three things that are always wanted.
group: Navigation
order: 60
css: bar
icon: panel
---

::: anatomy
<header class="sw-bar" style="width:min(100%,23rem);position:static;z-index:0"><div class="sw-bar-in" style="padding-inline:.75rem">
<a class="sw-mark" href="#top" aria-label="swarnil, first page"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></a>
<nav class="sw-nav" aria-label="Example"><a href="#top" aria-current="true">Videos</a><a href="#top">Writing</a></nav>
<div class="sw-bar-end"><button type="button" class="sw-bar-btn" aria-label="Search">{{icon search}}</button></div>
</div></header>
---
.sw-mark | The start | The [mark](/components/mark/). It leads to the first page | left
.sw-nav | The middle | The places, in `sw-nav`. Each is a word, with the icon that says what kind of thing is there if it helps | bottom
.sw-bar-end | The end | What is always wanted: search, light or dark, an account. `sw-bar-btn`, an icon with a name each | right
:::

Three groups, always in this order, in a row called `sw-bar-in`. That row sits inside whatever [wrap](/foundations/layout/) the page uses, so the mark lines up with the left edge of the text under it.

## The whole of it

The bar at the top of this page is the same part. Make the window narrow and this one folds as that one does.

::: example flush
<header class="sw-bar" style="width:100%"><div class="sw-bar-in" style="padding-inline:1.25rem">
<a class="sw-mark" href="#top" aria-label="swarnil, first page"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></a>
<nav class="sw-nav" aria-label="Main"><a href="#top" aria-current="true">{{icon play 16}}Videos</a><a href="#top">{{icon pen 16}}Writing</a><a href="#top">{{icon cap 16}}Courses</a><a href="#top">{{icon box 16}}Projects</a></nav>
<div class="sw-bar-end"><button type="button" class="sw-bar-btn" aria-label="Search">{{icon search}}</button><button type="button" class="sw-bar-btn" aria-label="Light or dark">{{icon contrast}}</button><details class="sw-menu sw-menu-end sw-bar-menu" data-sw-menu><summary class="sw-bar-btn" aria-label="Menu">{{icon menu}}</summary><div class="sw-menu-panel"><a href="#top" aria-current="true">{{icon play}}Videos</a><a href="#top">{{icon pen}}Writing</a><a href="#top">{{icon cap}}Courses</a><a href="#top">{{icon box}}Projects</a></div></details></div>
</div></header>
:::

## Three states

::: example grid nocode
<div><div class="ds-window ds-window-bare"><header class="sw-bar"><div class="sw-bar-in"><span class="sw-mark"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span><span class="sw-bar-end"><span class="sw-bar-btn">{{icon search}}</span></span></div></header><div class="ds-window-text"><p class="sw-h3">Writing</p><span class="ds-lines ds-lines-short"></span></div></div><p class="sw-small"><b>At the top of a page.</b> No line between the bar and the title</p></div>
<div><div class="ds-window ds-window-bare"><header class="sw-bar ds-bar-line"><div class="sw-bar-in"><span class="sw-mark"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span><span class="sw-bar-end"><span class="sw-bar-btn">{{icon search}}</span></span></div></header><div class="ds-window-text"><span class="ds-lines" style="min-height:7rem"></span></div></div><p class="sw-small"><b>Once the page has moved.</b> The bar is sticky. It draws its hairline, and the page shows through it a little</p></div>
<div><div class="ds-window ds-window-bare"><header class="sw-bar"><div class="sw-bar-in"><span class="sw-mark"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span><span class="sw-bar-btn">{{icon search}}</span><span class="sw-bar-btn">{{icon menu}}</span></div></header><div class="ds-window-text"><p class="sw-h3">Writing</p><span class="ds-lines ds-lines-short"></span></div></div><p class="sw-small"><b>On a phone.</b> Under 60rem the places go behind one button at the end, which opens <a class="sw-link" href="#on-a-phone-a-whole-section">a whole section</a>. The mark and the buttons stay</p></div>
:::

- Nothing else on a page is sticky at the top. A [sidebar](/components/widget/) that stays in view starts under the bar, at `--sw-bar` plus a little air.
- The phone's menu is a `<details>`, so it opens with no script. With `data-sw-menu` and `system.js` it also closes on a press outside it or on Escape.

## On a phone: a whole section

Under 60rem the button at the end opens a section that hangs from the bar, as wide as the window and as tall as what it holds. It is never taller than the window: with more than fits, it scrolls inside itself. It holds what the bar had no room for, in one order: search, every place, and what the bar asks for.

::: anatomy
<details class="sw-menu sw-bar-menu" open style="display:block;width:min(100%,21rem)"><summary class="sw-sr">Menu</summary>
<div class="sw-menu-panel sw-bar-sheet" style="position:static;height:auto;border:var(--sw-line-width) solid var(--sw-line);border-radius:var(--sw-radius-3)">
<label class="sw-input-with">{{icon search}}<input class="sw-input" type="search" placeholder="Search" aria-label="Search the site"></label>
<nav class="sw-bar-places" aria-label="Example">
<details class="sw-bar-group" open><summary>{{icon play}}Videos{{icon down 16}}</summary><div><a href="#on-a-phone-a-whole-section" aria-current="page">All videos</a><a href="#on-a-phone-a-whole-section">Shorts</a><a href="#on-a-phone-a-whole-section">Series</a></div></details>
<details class="sw-bar-group"><summary>{{icon pen}}Writing{{icon down 16}}</summary><div><a href="#on-a-phone-a-whole-section">All writing</a><a href="#on-a-phone-a-whole-section">Letters</a></div></details>
<a href="#on-a-phone-a-whole-section">{{icon box}}Projects</a>
</nav>
<div class="sw-bar-asks"><a class="sw-btn sw-btn-ink sw-btn-full" href="#on-a-phone-a-whole-section">{{icon mail}}Subscribe</a><a class="sw-btn sw-btn-full" href="#on-a-phone-a-whole-section">Sign in</a></div>
</div></details>
---
.sw-input-with | Search | The same [field](/components/field/) as anywhere, first, because a phone's keyboard is the quickest way to a page | right
.sw-bar-group > summary | A place that folds | A `<details class="sw-bar-group">`. Its `<summary>` is the icon, the name and an arrow that turns. The one that holds the page you are on is written `open` | left
.sw-bar-group > div | Its pages | Links in a `<div>`, set in under the name. The page you are on has `aria-current="page"` | right
.sw-bar-places > a | A place with nothing under it | A plain link, the same height as a fold | left
.sw-bar-asks | The asks | The one [button](/components/button/) the bar has, `sw-btn-full`, at the foot where a thumb is. Two sit side by side, a half each | bottom
:::

```html
<details class="sw-menu sw-menu-end sw-bar-menu" data-sw-menu>
	<summary class="sw-bar-btn" aria-label="Menu"><!-- the menu icon, then the close icon --></summary>
	<div class="sw-menu-panel sw-bar-sheet">
		<label class="sw-input-with"><!-- icon --><input class="sw-input" type="search" placeholder="Search" aria-label="Search the site"></label>
		<nav class="sw-bar-places" aria-label="Every place">
			<details class="sw-bar-group" open>
				<summary><!-- icon -->Videos<!-- the down arrow --></summary>
				<div><a href="/videos/" aria-current="page">All videos</a><a href="/shorts/">Shorts</a></div>
			</details>
			<a href="/shop/"><!-- icon -->Shop</a>
		</nav>
		<div class="sw-bar-asks"><a class="sw-btn sw-btn-ink sw-btn-full" href="/subscribe/">Subscribe</a></div>
	</div>
</details>
```

- Two icons in the `<summary>`: the first shows while the menu is shut, the second while it is open.
- One level of folding, and no deeper. A page that would be a fold inside a fold belongs on the page of its place, not in the menu.
- While it is open the page behind is dimmed and does not scroll. A press on a link closes it, and so does Escape.
- Without `sw-bar-sheet` the panel is the short list it was before, which is still right for a site of four or five places.
- See it in a whole page: [the menu, open](/patterns/navigation/#on-a-phone-the-menu).

## Where you are

The place you are in has the soft ground and a heavier word. Say it with `aria-current`, not with a class, so a screen reader hears it as well: `aria-current="page"` when the link is the page itself, `aria-current="true"` when the page is somewhere inside that place.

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

## When to use it

- Once, on every page of a site, in the same place with the same things in it.
- For the few places a reader goes to from anywhere. No more than six: if a seventh arrives, one of the six was not needed from every page. The rest belong in the [footer](/components/footer/).
- A page that stands alone, such as a sign in, does not need it. Give that page the [mark](/components/mark/) and a way back.

## Do and do not

::: do
<nav class="sw-nav" aria-label="Example"><a href="#do-and-do-not">Videos</a><a href="#do-and-do-not">Writing</a><a href="#do-and-do-not">Courses</a></nav>
---
One word for a place, and a noun. The bar says where things are.
:::
::: dont
<nav class="sw-nav" aria-label="Example"><a href="#do-and-do-not">Watch my videos</a><a href="#do-and-do-not">Read the blog</a></nav>
---
Not what to do. That is a button's job, on the page.
:::

## Accessibility

- The bar is a `<header>` and the places are a `<nav>` with an `aria-label`.
- Every button that is only an icon has an `aria-label`.
- The first thing a keyboard reaches on the page is the [skip link](/components/footer/), which goes past the bar.
- Icons beside words are hidden from screen readers. The word already says it.
