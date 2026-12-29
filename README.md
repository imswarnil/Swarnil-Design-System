# Swarnil Design System

The design system behind imswarnil.com, and the site that documents it at <https://design.imswarnil.com>.
One stylesheet, one optional script, and a set of rules short enough to hand to a person or to an AI tool.
It has no dependencies: nothing is installed, and Node builds the whole site from the files here.
The same look is described for a page and for a video frame, so both read as one person's work.
The idea is simplicity: a page is tried without a thing before the thing is added.

## The look

Seven greys and no eighth colour, so the only colour on a page is in its photographs. The reader's own typeface, with no font file. Rows with a hairline between them before boxes, and no card with an outline and a shadow. One ink button in a view. An icon only where it says what a thing is. Nothing laid over a picture. Motion that is small, and absent for anyone who asks for less. Plain words in sentence case. Every length, colour, corner and time is a token.

## Use it

One line in the head of a page. There is nothing to install and nothing to build.

```html
<link rel="stylesheet" href="https://design.imswarnil.com/system.min.css">
<script src="https://design.imswarnil.com/system.js" defer></script>
```

Then write plain HTML with the `sw-` classes. The script is optional: every part works without it.

That address always gives the newest version. A site that should not change until you say so links one version by its number; those files are kept as they were, for good:

```html
<link rel="stylesheet" href="https://design.imswarnil.com/v/0.4.0/system.min.css">
```

The page [Use it](https://design.imswarnil.com/start/use/) prints that line for the newest version with its `integrity` value, and has everything as one file to download. The same download is attached to each [release](https://github.com/imswarnil/Swarnil-Design-System/releases).

| To | Read |
| --- | --- |
| Start a page | [Use it](https://design.imswarnil.com/start/use/) |
| Use it from React, Vue, Svelte or Astro | [With a framework](https://design.imswarnil.com/start/frameworks/) |
| Use it with Tailwind 4 | [With Tailwind](https://design.imswarnil.com/start/tailwind/), with a starter project |
| See every part running | [Components](https://design.imswarnil.com/components/) and [whole pages](https://design.imswarnil.com/patterns/) |
| Hand it to an AI tool | [rules.md](https://design.imswarnil.com/rules.md), one sheet |
| See what a version changed | [CHANGELOG.md](CHANGELOG.md), or [What changed](https://design.imswarnil.com/start/changes/) with pictures |

### Browsers

Chrome and Edge 123, Safari 17.5 and Firefox 121, or newer: every browser out since the first half of 2024. The colours are written with `light-dark()`, and there is no second set for a browser that does not know it. Newer things (the fade between two pages, an entrance that follows the scroll) are extras: where a browser lacks one, the page is simply still.

### Versions

The number is in `package.json`. Before 1.0 a class or a token may still be renamed; each rename is listed in the change log with the old name beside the new one, and `node tools/check.mjs` finds the places a page still uses an old name. From 1.0 a name that has shipped is kept.

### Something wrong

Open an [issue](https://github.com/imswarnil/Swarnil-Design-System/issues) with the page it is on, the browser, and a picture if it is something seen.

## Run it

It needs Node 22 or newer (`.nvmrc` has the version it was built with) and nothing else.

```bash
npm run dev      # the site on http://localhost:4700, rebuilt on every save
npm run build    # writes the site to dist/
npm test         # node --test: the build, the system, the words, the checker, the MCP server
npm run check    # what must pass before anything ships: a strict build, the checker over src/, the tests
npm run mcp      # the MCP server, on stdin and stdout
npm run release  # keep the current version's files in releases/ and write CHANGELOG.md
```

`node tools/check.mjs <files or folders>` checks any stylesheet or page against the rules.

## What is where

```
tokens/tokens.json     every value the system has a name for; the source of tokens.css and tokens.json
src/base.css           the page itself: the reset, the type roles, the focus ring
src/layout.css         widths, the split with a sidebar, stacks, clusters, grids
src/components/        one stylesheet for each part
src/motion.css         entrances, exits and the order they run in
src/video/             the same look in a video frame: lower thirds, titles, end screens
src/js/                the scripts that become system.js; every part works without them
docs/                  the documentation, one Markdown file for each page
  sections.json        the parts of the site, in order
  ai/rules.md          the rule sheet: the one file to hand to a tool
site/                  the build: Markdown, tokens, icons, the layout of the docs and their own styles
tools/check.mjs        the checker
tools/release.mjs      keeps a version: its files into releases/<version>/, the change log into CHANGELOG.md
releases/              each version's files as they went out, served for good at /v/<version>/
CHANGELOG.md           every version, written from docs/start/changes.md
mcp/server.mjs         the MCP server
test/                  the tests
assets/                pictures and one sound used by the examples
dist/                  the built site (not kept in the repository)
```

Names: a class is `sw-`, a custom property is `--sw-`, and anything that belongs only to the documentation is `ds-`.

## How the documentation is written

A page is a Markdown file under `docs/<section>/` with a few lines at its head:

```
---
title: Button
summary: A pill you press. One is ink, the rest are quiet.
group: Actions
order: 10
css: btn
icon: press
---
```

`css` names the part's stylesheet, and the build then prints that file's classes and tokens at the foot of the page. An example is its HTML between `::: example` and `:::`, and it is shown running with its code under it. `::: do` and `::: dont` make a pair. `::: anatomy` labels the pieces of a part, `::: track` draws a timeline, `::: play` lets a reader try an entrance, `::: art` sets a drawing, and `::: page` holds a whole page that is also written to `/demos/`; `AGENTS.md` lists them all. `::: tokens colour` draws a table of tokens from `tokens/tokens.json`, so a value is never typed into a page.

The build writes each page three times: as HTML, as Markdown at the same address ending `.md`, and into `llms.txt` and `llms-full.txt`. It also writes `rules.md`, `components.json`, `tokens.json`, `tokens.css`, `tailwind.css`, `icons.svg`, `search.json` and `sitemap.xml`. `docs/ai/adding.md` is the full account of how a part is added.

The site's address is one constant, `host` in `site/site.json`; the build writes `CNAME` from it. Set `SITE_URL` to build for another address.

## What comes from outside

Everything here was written for this system except four things, listed with their licences in `PROVENANCE.md`: the icons (Lucide, ISC), the marks of other people's products (Simple Icons, CC0; each mark is still its owner's trademark), twenty photographs used in examples (Unsplash licence), and the colours of the code window.

## Licence

All rights reserved. See `LICENSE` for what may be done without asking.
