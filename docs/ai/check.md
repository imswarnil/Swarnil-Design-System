---
title: The checker
summary: One command that reads a stylesheet and says where it stops keeping to the system, line by line.
order: 60
icon: checks
---

::: art check-catches

## What it is for

A person can see that a page does not belong. A tool cannot, and neither can a build. The checker is the part of the rules that a machine can hold someone to: it reads CSS and flags a colour that is not a token, a font by name, a drop shadow, a length of time typed in by hand.

It is one file with nothing to install. The system's own stylesheets pass it, and the tests make sure they go on passing.

## Run it

```bash
node tools/check.mjs src
```

Give it files or folders. In a folder it reads every `.css` and `.html`. It prints each finding with its file and line, the rule, what to do, and the line itself:

```text
page.css:2  colour
    A colour written by hand. Use one of the seven greys by its token (var(--sw-ink), var(--sw-soft) …). (#d6336c)
    color: #d6336c

page.css:3  shadow
    A shadow. The only one is var(--sw-float), for a thing that floats over the page; a hairline drawn inside is fine.
    box-shadow: 0 4px 12px var(--sw-line)

page.css:4  time
    A length of time typed in by hand. Use var(--sw-time-1) to var(--sw-time-5). (0.2s)
    transition: background-color 0.2s

3 to fix in 1 of 1 files.
```

It ends with 0 when there is nothing to fix and 1 when there is, so a build can stop on it.

| Flag | What it does |
| --- | --- |
| `--json` | Prints `{ "files": 1, "findings": [ … ] }` for a program to read. Each finding has `file`, `line`, `rule`, `message` and `text`. |
| `--quiet` | Prints only the last line, the count. |
| `--rules` | Lists the rules and stops. |

In a page of HTML it reads the `<style>` blocks and every `style=""`. A Markdown file is read the same way when you name it, and a block marked "do not" is skipped, because it is there to show a mistake.

## The rules

Fifteen. Each is shown with a line that is flagged and the line that passes.

### colour

A colour written by hand: a hex value, `rgb()`, `hsl()`, `oklch()` or a name. A literal is allowed in one place only, where one of the system's own colour tokens is being given its value. Mixing a token with nothing, to make it fainter, is fine.

```css
/* flagged */
.card { color: #d6336c; }

/* passes */
.card { color: var(--sw-ink); }
```

A darkened edge on a picture is a token too, `--sw-scrim`. No stylesheet writes its own black with some of it taken away.

### token

A `--sw-` token that is read and does not exist. This is the mistake a tool makes most: a name that sounds right.

```css
/* flagged */
.card { padding: var(--sw-space-12); }

/* passes */
.card { padding: var(--sw-space-5); }
```

A knob of your own is fine if the same run declares it, or if it is read with a fallback: `var(--sw-stack, var(--sw-space-5))`.

### font and font-face

A typeface by name, a font file, or a stylesheet imported from a font service.

```css
/* flagged */
.title { font-family: Inter, sans-serif; }

/* passes */
.title { font-family: var(--sw-font); }
```

### shadow

A shadow with an offset or a blur, a `text-shadow`, or a `drop-shadow()`. What passes: `none`, `var(--sw-float)`, a hairline drawn inside with `inset`, and a ring with no offset and no blur.

```css
/* flagged */
.card { box-shadow: 0 4px 12px var(--sw-line); }

/* passes */
.field { box-shadow: inset 0 0 0 var(--sw-line-width) var(--sw-ink); }
```

### time and curve

A length of time or a `cubic-bezier()` typed into a transition or an animation. Zero is allowed, and so is arithmetic on a token.

```css
/* flagged */
.row { transition: background-color 0.2s cubic-bezier(0.4, 0, 0.2, 1); }

/* passes */
.row { transition: background-color var(--sw-time-2) var(--sw-ease); }
```

### layer

A `z-index` typed in by hand. Whatever sits over the page takes a token. Inside one part, the numbers from -2 to 2 are enough to put a picture behind its words.

```css
/* flagged */
.menu { z-index: 999; }

/* passes */
.menu { z-index: var(--sw-z-menu); }
```

### important

`!important`. Your own rules already win over the system's, because the system is in layers and yours are not. It is let through in three places: on `[hidden]`, on `animation-play-state`, and inside a block for less motion, for print or for forced colours.

```css
/* flagged */
.title { color: var(--sw-ink) !important; }

/* passes */
.title { color: var(--sw-ink); }
```

### outline

The keyboard's ring taken away with nothing in its place. It passes when the same rule, or a rule beside it for the same thing in focus, draws something: an outline, a hairline, a ground.

```css
/* flagged */
.field:focus { outline: none; }

/* passes */
.field:focus { outline: none; border-color: var(--sw-ink); box-shadow: inset 0 0 0 var(--sw-line-width) var(--sw-ink); }
```

### motion and loop

An animation outside the guard. Anyone can ask their machine for less motion, and must then get none. `loop` is the same finding for an animation that never ends.

```css
/* flagged */
.title { animation: arrive var(--sw-time-4) var(--sw-ease) both; }

/* passes */
@media (prefers-reduced-motion: no-preference) { .title { animation: arrive var(--sw-time-4) var(--sw-ease) both; } }
```

An animation tied to the scroll bar with `animation-timeline` is let through, because it only moves when the reader does. Keep those to a colour or a hairline.

### caps and tracking

Capitals forced with `text-transform`, and letters spaced apart. Labels are sentence case. Only titles are tracked, and only tighter.

```css
/* flagged */
.label { text-transform: uppercase; letter-spacing: 0.08em; }

/* passes */
.label { font-size: var(--sw-size-caption); color: var(--sw-ink-3); }
```

### gradient

A gradient that runs from one colour to another. A ground is one flat grey. A scrim that fades to nothing passes, and so does an edge drawn with a single grey.

```css
/* flagged */
.hero { background: linear-gradient(120deg, var(--sw-soft), var(--sw-bg)); }

/* passes */
.shade { background: linear-gradient(to top, var(--sw-scrim), transparent); }
```

## Letting one line off

Sometimes a rule is right in general and wrong for one line. Say so in the open, on that line or the line above, with the rule's name and the reason:

```css
/* sw-check: allow gradient, the sweep of a loader */
.sweep { background: linear-gradient(90deg, var(--sw-soft), var(--sw-soft-2), var(--sw-soft)); }
```

The comment lets off that rule on that line and nothing else. A reviewer can search for `sw-check` and read every exception the system has made.

## In a build

The workflow that publishes this site runs three commands, and stops at the first that fails:

```bash
node site/build.mjs --strict   # the pages: no link that leads nowhere, no class that does not exist
node tools/check.mjs src       # the stylesheets: this page
node --test                    # everything else
```

In another project, one line is enough:

```bash
node path/to/tools/check.mjs styles/ pages/ || exit 1
```

## From a program

The function behind the command can be imported. It takes the text and a name for it, and returns the findings.

```js
import { check } from './tools/check.mjs';

const findings = check('.card { color: #d6336c; }', 'card.css');
// [{ file: 'card.css', line: 1, rule: 'colour', message: '…', text: 'color: #d6336c' }]
```

`checkMarkup(text, file)` does the same for a page of HTML, and `checkPaths([paths])` for files and folders. The [MCP server](/ai/mcp/) offers the same check as a tool, so a model can run it on what it has just written.

## What it cannot see

It reads values. It does not see a page. It will not tell you that there are three ink buttons in a view, that a card has a ground and an outline, that a hero is too tall, that an icon is decoration, or that a sentence sounds like an advertisement. Those are in the [rule sheet](/ai/rules/), and a person has to look. The [Review a page](/ai/prompts/) prompt asks a tool to look the same way.

Contrast is not here either: it belongs to the tokens, and `test/system.test.mjs` works out every pairing.
