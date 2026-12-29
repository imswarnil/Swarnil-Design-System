---
title: Files a tool can read
summary: Every file the site serves for a program and not a person, what is in each, and when to reach for it.
order: 30
icon: json
---

::: art files-kinds

## The short list

Each of these is written by the build from the same sources as the pages, so none of them can fall behind.

| Address | What it is | Reach for it when |
| --- | --- | --- |
| [/rules.md](/rules.md) | The rule sheet: ten rules, the tokens, the layout classes, what never to do. | Always, and first. |
| [/llms.txt](/llms.txt) | An index: every page, its address as Markdown, and one line on what it says. | A tool should choose what to read. |
| [/llms-full.txt](/llms-full.txt) | Every page, one after another, in one file. | A tool has room for all of it and you want nothing missed. |
| [/components.json](/components.json) | Every part: its classes, the tokens it reads, and its HTML. | A program needs the parts as data. |
| [/tokens.json](/tokens.json) | The tokens in the W3C design tokens format. | A design tool or a build step wants the values. |
| [/tokens.css](/tokens.css) | The tokens as custom properties, and nothing else. | You want the values without the parts. |
| [/tailwind.css](/tailwind.css) | The tokens as a Tailwind 4 `@theme`. | The project is on Tailwind. |
| [/system.css](/system.css) | The whole system in one stylesheet. | Building a page. |
| [/icons.svg](/icons.svg) | Every icon as a `<symbol>`, named. | A page needs an icon. |
| [/search.json](/search.json) | Every page's title, headings and opening words. | Building a search of your own. |
| [/sitemap.xml](/sitemap.xml) | Every address on the site. | A crawler. |

## Every page as Markdown

Any page on this site is also served as plain Markdown. Take the page's address and end it in `.md`.

```text
https://design.imswarnil.com/components/button/     the page
https://design.imswarnil.com/components/button.md   the same page, for a tool
```

In the Markdown copy an example is its HTML in a code block, a rule is a sentence that starts "Do" or "Do not", a table of tokens is a table, and a part's page ends with the classes it defines and the tokens it reads. Nothing a tool needs is left behind in the page's styling.

On a wide window, every page has a **Copy this page** button on the right. It copies that Markdown, ready to paste into a chat.

## llms.txt

The index follows the [llms.txt](https://llmstxt.org) convention: a title, a line that says what the site is, then a list of links, each with a sentence.

```text
# Swarnil Design System

> The design system behind imswarnil.com: seven greys, the reader's own typeface, one stylesheet …

## Foundations

- [Colour](https://design.imswarnil.com/foundations/colour.md): Seven greys and nothing else. Each has one job, in light and in dark.
```

`llms-full.txt` is those pages in the same order with a rule between them. It is the file to give a tool that cannot follow links.

## components.json

A list with one entry for each part (the one below is shortened). `classes` and `tokens` are read from the part's stylesheet as the site is built, and `html` is the first example on its page.

```json
{
	"name": "btn",
	"title": "Button",
	"part": "Components",
	"summary": "A pill you press. One is ink, the rest are quiet.",
	"page": "https://design.imswarnil.com/components/button/",
	"markdown": "https://design.imswarnil.com/components/button.md",
	"classes": ["sw-btn", "sw-btn-ink", "sw-btn-quiet", "sw-btn-sm", "sw-btn-icon", "sw-btn-full", "sw-btns"],
	"tokens": ["--sw-space-2", "--sw-control", "--sw-radius-pill", "--sw-soft", "--sw-ink"],
	"html": "<button class=\"sw-btn sw-btn-ink\">Subscribe</button>"
}
```

A tool that is about to write a part should look for it here first. If the name is in the list, the part exists, and its page says how it is used.

## tokens.json

The same tokens the pages show, in the [design tokens format](https://www.designtokens.org): a `$type`, a `$value` and a `$description` for each, grouped as they are in [Tokens](/foundations/tokens/). A grey has two values, so it is two tokens, `light` and `dark`. The custom property each one becomes is under `$extensions`.

```json
{
	"colour": {
		"ink": {
			"light": {
				"$type": "color",
				"$value": "#111112",
				"$description": "Words, and anything you can press.",
				"$extensions": { "com.imswarnil.css": "--sw-ink" }
			},
			"dark": {
				"$type": "color",
				"$value": "#f4f4f5",
				"$description": "Words, and anything you can press.",
				"$extensions": { "com.imswarnil.css": "--sw-ink" }
			}
		}
	}
}
```

A curve is given as its four numbers, a typeface as a list of names, a weight as a number. The widths at which a layout changes are under `breakpoint`.

## tokens.css and tailwind.css

`tokens.css` is the custom properties alone, in the layer `sw.tokens`, for a page that wants the values and its own parts.

`tailwind.css` gives the tokens Tailwind 4's own names, so `bg-soft`, `text-ink-2`, `rounded-2`, `p-sw-5` and `duration-sw-2` exist and follow the theme. It points at the tokens, so import it after `tokens.css`. [With a framework](/start/frameworks/) has the lines for a project that wants the parts as well, and the same for React, Vue, Svelte and Astro.

```css
@import "tailwindcss";
@import "./tokens.css";
@import "./tailwind.css";
```

It also clears Tailwind's own palette. On a project that imports it there is no `bg-blue-500` to reach for.

## icons.svg

One file, every icon, each a `<symbol>` with the name the [Icons](/foundations/icons/) page shows. A mark that belongs to somebody else (a place, a technology) is named `brand-` and then its name.

```html
<svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#play"/></svg>
<svg class="sw-icon sw-brand" aria-hidden="true"><use href="/icons.svg#brand-youtube"/></svg>
```

A browser only reads a sprite from the page's own site, so copy the file next to your pages; do not point at this one.

## search.json

A list with one entry for each page: `t` its title, `s` the part of the site it is in, `u` its address, `d` its summary, `h` its headings, and `x` its first six hundred characters. The search on this site is a few dozen lines of script over this file.
