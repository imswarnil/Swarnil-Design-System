---
title: Use it
summary: One line in the head of a page. There is nothing to install and nothing to build.
order: 30
icon: download
---

## The smallest page

Link one stylesheet. That is the whole system.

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

Save that as a file and open it. It is a finished page: the reader's own typeface, a column of text at the measure, light or dark to match the machine, and right on a phone.

Three lines in the head matter.

- **The `viewport` line** lets the page be its own width on a phone. Without it a phone draws the desktop page, very small.
- **The `color-scheme` line** tells the browser that both themes are welcome before the stylesheet arrives. See [Themes](/foundations/themes/).
- **The stylesheet.** There is a smaller copy of the same file at `/system.min.css`. Use that one on a real site and the readable one while you are learning.

## The files

Everything is a plain file at a plain address. Nothing here is a package, and none of it needs a build step.

| File | What it is |
| --- | --- |
| `/system.css` | The whole system: tokens, base, layout, every part, motion |
| `/system.min.css` | The same, with the comments and spaces taken out |
| `/system.js` | The optional script |
| `/tokens.css` | Only the tokens, as custom properties |
| `/tokens.json` | The tokens as data, in the W3C design tokens shape |
| `/tailwind.css` | The tokens as Tailwind 4 utilities |
| `/icons.svg` | Every icon and mark in one file |
| `/src/base.css`, `/src/layout.css`, `/src/motion.css` | The three sheets under the parts |
| `/src/components/<name>.css` | One part each |
| `/rules.md` | The rule sheet for an AI tool |

All of them are served from `https://design.imswarnil.com`.

::: note Linking or keeping a copy
A page that links to these addresses follows the system as it changes. For a site that must not change under you, save the files into your own site and link to those. Neither the stylesheet nor the script fetches anything, from here or from anywhere else.
:::

## The script

The script is optional. The stylesheet does not need it, and a page with no script is still a whole page: it reads the same, a menu and a fold open and close, a link goes, a form sends.

What the script adds is the little that HTML cannot do alone yet. Each is asked for with an attribute, so there is nothing to call and nothing to set up.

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
- **Load it with `defer`**, as above. It listens on the whole page, so a button added later still works. For an entrance added later, call `SwarnilSystem.scan()`.

## Only the tokens

If you have your own CSS and want the greys, the sizes and the distances and nothing else, link the tokens alone.

```html
<link rel="stylesheet" href="https://design.imswarnil.com/tokens.css">
```

That file is every token as a custom property on `:root`, and not one rule that touches an element. Nothing on your page changes until you ask for a token.

```css
.my-card { padding: var(--sw-space-4); border-radius: var(--sw-radius-2); background: var(--sw-soft); }
```

See [Tokens](/foundations/tokens/) for all of them.

## Only one part

Every part is its own file, and it needs two others under it: the tokens, and the base sheet that holds the reset, the type and the ring.

```html
<link rel="stylesheet" href="https://design.imswarnil.com/tokens.css">
<link rel="stylesheet" href="https://design.imswarnil.com/src/base.css">
<link rel="stylesheet" href="https://design.imswarnil.com/src/components/btn.css">
```

Put the tokens first. That file carries the line that sets the order of the layers, and everything after it falls into place whatever order it arrives in.

Add `/src/layout.css` if you want the wrap, the split, stacks and grids. Add `/src/motion.css` for entrances. Each part's page names its file at the top.

Mind what the base sheet is: a reset. It takes the margins off headings and paragraphs and sets the page's ground and ink. On a page that already has a look of its own, link only the tokens and write the part yourself from them.

## With Tailwind 4

`/tailwind.css` is a bridge. It is one `@theme` block that points Tailwind's names at the system's tokens, so a utility such as `text-ink` or `p-5` reads the same value a part does.

Tailwind has to see that block while it builds, so save the files into the project and import them by path.

```css
@layer theme, base, sw, components, utilities;

@import "tailwindcss";
@import "./swarnil/system.css";
@import "./swarnil/tailwind.css";
```

The first line matters. It puts the system's layers after Tailwind's reset and before its utilities, so the reset cannot undo a part and a utility on an element still wins. If you want the utilities and none of the parts, import `tokens.css` in place of `system.css` and leave the first line out.

This is everything the bridge sets.

| Tailwind's name | Points at | Classes you get |
| --- | --- | --- |
| `--color-*` | Cleared, then the seven greys | `bg-bg`, `text-ink`, `text-ink-2`, `text-ink-3`, `border-line`, `bg-soft`, `bg-soft-2` |
| `--font-sans`, `--font-mono` | `--sw-font`, `--sw-mono` | `font-sans`, `font-mono` |
| `--text-*` | The nine sizes | `text-caption`, `text-small`, `text-ui`, `text-body`, `text-h3`, `text-lead`, `text-h2`, `text-h1`, `text-display` |
| `--spacing-1` to `--spacing-9` | The nine distances | `p-4`, `gap-5`, `mt-8` and every other spacing class, for 1 to 9 |
| `--radius-*` | The three corners and the pill | `rounded-1`, `rounded-2`, `rounded-3`, `rounded-pill` |
| `--ease-*` | The four curves | `ease-arrive`, `ease-leave`, `ease-glide`, `ease-cross` |
| `--container-*` | Four widths | `max-w-measure`, `w-rail`, `max-w-wrap`, `max-w-wrap-wide` |
| `--transition-duration-1` to `-5` | The five lengths of time | `duration-1` to `duration-5` |

Four things to know before you use it.

- **Tailwind's own colours are gone.** The bridge clears the whole palette first, so there is no `bg-red-500` and no `bg-white` either. The page is `bg-bg` and words are `text-ink`. That is the system's first rule, kept for you.
- **The numbers 1 to 9 are the system's steps, not Tailwind's.** `p-5` is 1.5rem here, where plain Tailwind makes it 1.25rem. The same goes for widths and heights: `w-6` is 2rem. Above 9, and for halves, Tailwind's own arithmetic still answers.
- **`duration-1` to `duration-5` are the system's five lengths of time, not milliseconds.** `duration-2` is 0.16 seconds here. A number above 5 is still Tailwind's own, in milliseconds.
- **Tailwind's other names are left alone.** `rounded-md`, `text-lg` and the rest still work and still mean what Tailwind means by them. They are not the system's values, so a page that wants to belong uses the names in the table.

```html
<p class="max-w-measure text-body text-ink-2">Eleven viewings, one deposit and a van for a day.</p>
<a class="sw-btn sw-btn-ink mt-6" href="/writing/">Read the rest</a>
```

## Changing something

Write your own CSS as you always would. The whole system sits inside cascade layers and your stylesheet does not, so your rule wins, with the plainest selector, wherever your file is loaded.

```css
:root { --sw-measure: 40rem; }
.sw-btn { border-radius: var(--sw-radius-2); }
```

No `!important` and no longer selector. The first line changes a decision everywhere. The second changes one part. Reach for the first kind before the second. See [Layers](/foundations/layers/) and [Themes](/foundations/themes/).

## Icons

Every icon is in one file, and a page points at one by name.

```html
<svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#play"/></svg>
<svg class="sw-icon sw-brand" aria-hidden="true"><use href="/icons.svg#brand-youtube"/></svg>
```

Save `icons.svg` into your own site first. A browser will not draw a `<use>` that points at a file on another site, so this is the one file that cannot be linked from here.

The names, the sizes and the rules for when an icon belongs are on [Icons](/foundations/icons/).

## With an AI tool

Give the tool one file before you ask it for anything: [the rule sheet](/ai/rules/). It is the whole system on a page, written to be followed, and it is also at `/rules.md` as plain text.

```
Read https://design.imswarnil.com/rules.md and follow it exactly.
Then build: a page for one post, with its title, a picture and the text.
```

[For AI](/ai/) has the other files a tool can read, and prompts that work.

## Where next

- [The idea](/start/idea/) and [Principles](/start/principles/), if you have not read them. They are short, and they explain every choice here.
- [Foundations](/foundations/) for the decisions: colour, type, space, layout.
- [Components](/components/) for the parts, each with its HTML.
- [Page shapes](/patterns/page-shapes/) for whole pages.
