---
title: Use it
summary: One line in the head of a page. There is nothing to install and nothing to build.
order: 30
icon: download
---

Link one stylesheet. That is the whole system.

```html
<link rel="stylesheet" href="https://design.imswarnil.com/system.css">
```

::: example column left open
<article class="sw-col sw-stack">
<h1 class="sw-h1">What the move cost</h1>
<p class="sw-lead">Eleven viewings, one deposit and a van for a day.</p>
<div class="sw-prose"><p>The first month, line by line, with the receipts.</p></div>
<p><a class="sw-btn sw-btn-ink" href="#the-smallest-page">Read the rest</a></p>
</article>
:::

That is what the line gives the HTML under it: the reader's own typeface, a column of text at the measure, light or dark to match the machine, and right on a phone.

## One version, kept

The line above always gives the newest version. A site that should not change until you say so links one version by its number. Those files are kept as they were, and the `integrity` value lets a browser refuse a file that is not the one you chose.

::: release

To move to a newer version, change the number and the two values. [What changed](/start/changes/) lists every rename, and the [checker](/ai/check/) finds each place a page still uses an old name. The newest version as data, with the same values, is at [`/version.json`](/version.json).

## The smallest page

::: details The whole file, to save and open
```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>What the move cost</title>
<link rel="stylesheet" href="https://design.imswarnil.com/system.css">
<script src="https://design.imswarnil.com/system.js" defer></script>
</head>
<body>
<main class="sw-wrap sw-section">
	<article class="sw-col sw-stack">
		<h1 class="sw-h1">What the move cost</h1>
		<p class="sw-lead">Eleven viewings, one deposit and a van for a day.</p>
		<div class="sw-prose">
			<p>The first month, line by line, with the receipts.</p>
		</div>
		<p><a class="sw-btn sw-btn-ink" href="/writing/">Read the rest</a></p>
	</article>
</main>
</body>
</html>
```
:::

Three lines in the head matter.

- **The `viewport` line** lets the page be its own width on a phone. Without it a phone draws the desktop page, very small.
- **The `color-scheme` line** tells the browser that both themes are welcome before the stylesheet arrives. See [Themes](/foundations/themes/).
- **The stylesheet.** There is a smaller copy of the same file at `/system.min.css`. Use that one on a real site and the readable one while you are learning.

## All of it, the tokens, or one part

There are three ways to take it, and each is a line or three in the head.

::: art use-all use-tokens use-part

### Only the tokens

If you have your own CSS and want the greys, the sizes and the distances and nothing else, link the tokens alone. Nothing on your page changes until you ask for one. See [Tokens](/foundations/tokens/).

```html
<link rel="stylesheet" href="https://design.imswarnil.com/tokens.css">
```

```css
.my-card { padding: var(--sw-space-4); border-radius: var(--sw-radius-2); background: var(--sw-soft); }
```

### Only one part

Every part is its own file, and it needs two others under it: the tokens, and the base sheet that holds the reset, the type and the ring.

```html
<link rel="stylesheet" href="https://design.imswarnil.com/tokens.css">
<link rel="stylesheet" href="https://design.imswarnil.com/src/base.css">
<link rel="stylesheet" href="https://design.imswarnil.com/src/components/btn.css">
```

- **Put the tokens first.** That file carries the line that sets the order of the layers, and everything after it falls into place whatever order it arrives in.
- **Add `/src/layout.css`** for the wrap, the split, stacks and grids, and `/src/motion.css` for entrances. Each part's page names its file at the top.
- **The base sheet is a reset.** It takes the margins off headings and paragraphs and sets the page's ground and ink. On a page that already has a look of its own, link only the tokens and write the part yourself from them.

## Which browsers

Chrome and Edge 123, Safari 17.5 and Firefox 121, or newer: every browser out since the first half of 2024. The colours are written with `light-dark()`, and there is no second set for a browser that does not know it. Newer things, such as the fade between two pages and an entrance that follows the scroll, are extras: where a browser lacks one, the page is simply still.

## The files

Everything is a plain file at a plain address, served from `https://design.imswarnil.com`. Nothing here is a package, and none of it needs a build step.

| File | What it is |
| --- | --- |
| `/system.css` | The whole system: tokens, base, layout, every part, motion |
| `/system.min.css` | The same, with the comments and spaces taken out |
| `/system.js` | The optional script |
| `/tokens.css` | Only the tokens, as custom properties |
| `/tokens.json` | The tokens as data, in the W3C design tokens shape |
| `/tailwind.css` | The tokens as Tailwind 4 utilities |
| `/components.json` | Every part as data: its classes, the tokens it reads and its HTML |
| `/icons.svg` | Every icon and mark in one file |
| `/src/base.css`, `/src/layout.css`, `/src/motion.css` | The three sheets under the parts |
| `/src/components/<name>.css` | One part each |
| `/rules.md` | The rule sheet for an AI tool |

::: note Linking or keeping a copy
A page that links to these addresses follows the system as it changes. For a site that must not change under you, save the files into your own site and link to those. Neither the stylesheet nor the script fetches anything, from here or from anywhere else.
:::

## The script

The script is optional. A page with no script is still a whole page: it reads the same, a menu and a fold open and close, a link goes, a form sends. What it adds is the little that HTML cannot do alone yet, and each thing is asked for with an attribute.

::: example
<button class="sw-btn" type="button" data-sw-toast="Link copied">{{icon link}}data-sw-toast</button>
<button class="sw-btn" type="button" data-sw-copy="https://design.imswarnil.com/system.css">{{icon copy}}data-sw-copy</button>
<button class="sw-btn" type="button" data-sw-theme-toggle>{{icon contrast}}data-sw-theme-toggle</button>
:::

Press each. There is nothing to call and nothing to set up.

| Attribute | What it adds | Without the script |
| --- | --- | --- |
| `data-sw-menu` on a `<details>` | The menu closes when you press outside it or press Escape | It still opens and closes on its own button |
| `data-sw-open="#id"`, `data-sw-close` | Opens that `<dialog>`, and closes the one it is in | The window does not open |
| `data-sw-copy` | Copies a line of text, or the code beside it | Nothing is copied |
| `data-sw-tabs` | The tabs show the panel they name | The panels that start closed stay closed |
| `data-sw-theme-toggle` | Changes between light and dark, and remembers | The page follows the machine |
| `data-sw-reveal` | Holds an entrance until the thing is on screen | The entrance plays when the page arrives |
| `data-sw-split` | A title arrives a word at a time | The line arrives whole |
| `data-sw-toast` | A line at the foot of the window says it happened | Nothing is said |
| `data-sw-carousel`, `data-sw-zoom`, `data-sw-audio`, `data-sw-play` | The buttons of a carousel, the lightbox, and the drawn players | The row still scrolls, a picture opens as a file, and sound and video keep the browser's own controls |

Each part's page says exactly what the script does for it. Two rules follow from the right-hand column.

- **Never put the only copy of something behind the script.** A window is for something extra, not for the one thing the page is for.
- **Load it with `defer`.** It listens on the whole page, so a button, a menu, a set of tabs or a window added later works with nothing to call.
- **One call after you add markup by hand: `SwarnilSystem.scan()`.** It is for the four things that are set up when they arrive: an entrance held until it is on screen, a title split into words, the filled line of a range and the buttons of a carousel. Calling it twice changes nothing.

In React, Vue, Svelte or Astro the page changes without loading, and that one call goes after each change. [With a framework](/start/frameworks/) has the lines for each.

## Changing something

Write your own CSS as you always would. The whole system sits inside cascade layers and your stylesheet does not, so your rule wins, with the plainest selector, wherever your file is loaded.

```css
:root { --sw-measure: 40rem; }
.sw-btn { border-radius: var(--sw-radius-2); }
```

::: example two nocode
<div><p class="sw-btns"><button class="sw-btn sw-btn-ink" type="button">Subscribe</button><button class="sw-btn" type="button">Read it</button></p><p class="sw-small"><b>As it ships.</b> What you press is a pill</p></div>
<div><p class="sw-btns"><button class="sw-btn sw-btn-ink" type="button" style="border-radius: var(--sw-radius-2)">Subscribe</button><button class="sw-btn" type="button" style="border-radius: var(--sw-radius-2)">Read it</button></p><p class="sw-small"><b>With the second line.</b> One plain rule, and every button follows</p></div>
:::

No `!important` and no longer selector. The first line changes a decision everywhere. The second changes one part. Reach for the first kind before the second. See [Layers](/foundations/layers/) and [Themes](/foundations/themes/).

## Icons

Every icon is in one file, and a page points at one by name.

::: example
<span class="sw-cluster">{{icon play}}play</span>
<span class="sw-cluster">{{icon pen}}pen</span>
<span class="sw-cluster">{{icon cap}}cap</span>
<span class="sw-cluster">{{brand youtube}}brand-youtube</span>
:::

```html
<svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#play"/></svg>
<svg class="sw-icon sw-brand" aria-hidden="true"><use href="/icons.svg#brand-youtube"/></svg>
```

Save `icons.svg` into your own site first. A browser will not draw a `<use>` that points at a file on another site, so this is the one file that cannot be linked from here. The names, the sizes and the rules are on [Icons](/foundations/icons/).

## With Tailwind 4

`/tailwind.css` is a bridge. It gives the system's tokens Tailwind's names, so a utility such as `text-ink-2` or `gap-sw-4` reads the same value a part does and follows the theme. Tailwind has to see it while it builds, so save the files into the project and import them by path.

```css
@layer theme, base, sw, components, utilities;

@import "tailwindcss";
@import "./swarnil/system.css";
@import "./swarnil/tailwind.css";
```

The first line matters. It puts the system's layers after Tailwind's reset and before its utilities, so the reset cannot undo a part and a utility on a part wins.

::: example two nocode
<div><p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#with-tailwind-4">Read the rest</a></p><p class="sw-small"><b>class="sw-btn sw-btn-ink"</b> The part as it ships</p></div>
<div><p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#with-tailwind-4" style="padding-inline: 2rem; border-radius: var(--sw-radius-2)">Read the rest</a></p><p class="sw-small"><b>class="sw-btn sw-btn-ink px-8 rounded-2"</b> Two utilities on it, and both win</p></div>
:::

```html
<p class="max-w-measure text-body text-ink-2">Eleven viewings, one deposit and a van for a day.</p>
<a class="sw-btn sw-btn-ink px-8 rounded-2 mt-sw-5" href="/writing/">Read the rest</a>
```

If you want the utilities and none of the parts, import `tokens.css` in place of `system.css` and leave the first line out.

::: details Everything the bridge sets
| Tailwind's name | Points at | Classes you get |
| --- | --- | --- |
| `--color-*` | Cleared, then the seven greys | `bg-page`, `text-ink`, `text-ink-2`, `text-ink-3`, `border-line`, `bg-soft`, `bg-soft-2` |
| `--font-sans`, `--font-mono` | `--sw-font`, `--sw-mono` | `font-sans`, `font-mono` |
| `--text-*` | The nine sizes | `text-caption`, `text-small`, `text-ui`, `text-body`, `text-h3`, `text-lead`, `text-h2`, `text-h1`, `text-display` |
| `--font-weight-*` | Two of the weights | `font-strong`, `font-title` |
| `--leading-*`, `--tracking-*` | The three line heights and the title's spacing | `leading-title`, `leading-ui`, `leading-body`, `tracking-title` |
| `--spacing-sw-1` to `--spacing-sw-9` | The nine distances | `p-sw-4`, `gap-sw-5`, `mt-sw-8` and every other spacing class |
| `--spacing-control`, `-control-sm`, `-bar`, `-pad` | Four sizes the parts share | `h-control`, `h-control-sm`, `top-bar`, `scroll-mt-bar`, `px-pad` |
| `--radius-*` | The three corners and the pill | `rounded-1`, `rounded-2`, `rounded-3`, `rounded-pill` |
| `--transition-duration-sw-1` to `-sw-5` | The five lengths of time | `duration-sw-1` to `duration-sw-5` |
| `--ease-*` | The six curves | `ease-arrive`, `ease-leave`, `ease-glide`, `ease-cross`, `ease-over`, `ease-spring` |
| `--container-*` | Four widths | `max-w-measure`, `w-rail`, `max-w-wrap`, `max-w-wrap-wide` |
| `--z-index-*` | The four levels | `z-bar`, `z-menu`, `z-dialog`, `z-top` |
| `--breakpoint-*` | The six widths at which a layout changes | `phone:`, `grid:`, `tablet:`, `rail:`, `page:`, `margins:`, and `max-rail:` for under one |
:::

Five things to know before you use it.

- **Tailwind's own colours are gone.** The bridge clears the whole palette first, so there is no `bg-red-500` and no `bg-white` either. The page is `bg-page` and words are `text-ink`.
- **A bare number is still Tailwind's.** `p-5` is 1.25rem and `duration-150` is 150 milliseconds, as they are anywhere. The system's own steps say so: `p-sw-5` is the fifth distance, 1.5rem, and `duration-sw-2` is the second length of time.
- **`dark:` follows the page's theme.** It answers to `data-sw-theme` where a page or a part sets one, and to the reader's machine where none is set. See [Themes](/foundations/themes/).
- **A part is not a utility.** `@apply sw-btn` stops the build, and `hover:sw-btn-ink` writes nothing. Put the part's class in the HTML and a utility beside it.
- **Tailwind's other names are left alone.** `rounded-md`, `text-lg`, `md:` and the rest still mean what Tailwind means by them. They are not the system's values, so a page that wants to belong uses the names in the table.

[With a framework](/start/frameworks/) has what was built and measured, and the same lines inside React, Vue, Svelte and Astro.

## With an AI tool

Give the tool one file before you ask it for anything: [the rule sheet](/ai/rules/). It is the whole system on a page, written to be followed, and it is also at `/rules.md` as plain text.

```
Read https://design.imswarnil.com/rules.md and follow it exactly.
Then build: a page for one post, with its title, a picture and the text.
```

[For AI](/ai/) has the other files a tool can read, and prompts that work.

## Where next

::: cards
- braces [With a framework](/start/frameworks/) React, Vue, Svelte, Astro and Tailwind, each with its lines.
- feather [The idea](/start/idea/) Where the system came from, in four pictures.
- scale [Principles](/start/principles/) Nine rules, each beside what it rules out.
- layers [Foundations](/foundations/) The decisions: colour, type, space, layout.
- component [Components](/components/) The parts, each with its HTML.
- layout [Page shapes](/patterns/page-shapes/) Whole pages, each with a shape of its own.
:::
