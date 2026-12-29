---
title: Adding to it
summary: The test a new part has to pass before it is written, and then how it is written, step by step.
order: 70
icon: plus
---

::: art add-test

## First, try the page without it

Every part in this system got in the same way: a page was tried without it, and the page was worse. Most of the time the page is better, and the part is never written.

So before anything is added, answer these in order, and stop at the first yes.

1. **Does the page read just as well without it?** Then leave it out.
2. **Does a part that exists do the job?** Look through [components.json](/components.json). A "feature card" is a row with a tile. A "badge" is a tag. A "banner" is a note.
3. **Is it one use on one page?** Then it is that page's own CSS, written with tokens, and not a part.

If all three are no, the thing has earned a place. The rest of this page is how it goes in.

## What a part is made of

Three things, and a part is not done until it has all three.

| Thing | Where | What it holds |
| --- | --- | --- |
| A stylesheet | `src/components/<name>.css` | The part, in the layer `sw.parts`, with tokens for every value. |
| A page | `docs/components/<name>.md` | What it is for, every form it takes as live HTML, its states, its rules. |
| A line in the rule sheet | `docs/ai/rules.md`, under "The parts" | Its root class, beside the job it does. |

Nothing else has to change. The build finds the stylesheet, adds it to `system.css`, draws the page, puts it in the navigation by its `group` and `order`, writes its Markdown copy, and adds it to `components.json` and `llms.txt`.

## The stylesheet

```css
/* Tally. A number that counts something, with the word for what it counts beside it.
   It is not a statistic: it has no trend, no chart and no colour. */
@layer sw.parts {
	.sw-tally { display: inline-flex; align-items: baseline; gap: var(--sw-space-2); font-size: var(--sw-size-ui); color: var(--sw-ink-2); }
	.sw-tally-number { font-weight: var(--sw-weight-strong); font-variant-numeric: tabular-nums; color: var(--sw-ink); }
	a.sw-tally { padding: var(--sw-space-1) var(--sw-space-3); border-radius: var(--sw-radius-pill); transition: background-color var(--sw-time-2); }
	a.sw-tally:hover { background: var(--sw-soft); }
	.sw-tally[aria-current='true'] { background: var(--sw-soft); }
	.sw-tally[aria-current='true'] .sw-tally-number { font-weight: var(--sw-weight-title); }
}
```

What that shows, as rules:

- **One file, one part.** The file is named for the part, and so is its root class: `tally.css`, `sw-tally`.
- **It starts with a comment** of two or three lines: what the part is, and what it is not.
- **Everything is inside `@layer sw.parts`.** A part meant for a video frame goes in `src/video/` and `@layer sw.video`.
- **A piece or a variant adds one word:** `sw-tally-number`. Never a third: if you need `sw-tally-number-large`, the part is doing two jobs.
- **State is an attribute,** the one HTML already has for it: `disabled`, `open`, `aria-current`, `aria-pressed`, `aria-selected`, `aria-invalid`. Not a class like `is-active`.
- **Every value is a token.** A measurement that belongs to this part alone (the size of its own tick, the gap inside its own pill) may be a plain `rem` value. A colour, a type size, a time, a curve and a z-index may not.
- **Under the pointer it takes the soft ground.** If the part already sits on `--sw-soft`, it goes to `--sw-soft-2`. Nothing grows, lifts or gets a shadow.
- **"You are here" is the soft ground and a heavier word.**
- **The focus ring is left alone.** `src/base.css` draws it for everything.
- **Anything that moves is inside the guard,** and the part is whole without it:

```css
@media (prefers-reduced-motion: no-preference) {
	.sw-tally-number { transition: color var(--sw-time-2) var(--sw-ease); }
}
```

- **A grid of one column says `minmax(0, 1fr)`,** or a long word will widen the page on a phone.

Before choosing the name, make sure it is free:

```bash
grep -rn '\.sw-tally\b' src
```

## The page

A page is Markdown with a few lines at its head. The `css` line is what ties it to the stylesheet: the build reads the classes and tokens from that file and prints them at the foot of the page, so that list never has to be written by hand.

```text
---
title: Tally
summary: A number that counts something, with the word for it beside it.
group: Display
order: 95
css: tally
icon: hash
---
```

Then, in this order:

1. **An example first,** before any words: the part as it is most often used.
2. **When to use it,** in two or three lines, and when to use something else.
3. **Each form it takes,** live, with a sentence on why that form exists.
4. **Its states:** at rest, under the pointer, in focus, current, disabled.
5. **The words that go in it:** how long, what case, what never.
6. **Accessibility:** which element it is, what name it needs, what the keyboard does.
7. **Do and do not,** in pairs, for the mistakes that will really be made.

An example is written as the HTML itself, and the page shows it running with its code folded underneath:

```text
  ::: example
  <span class="sw-tally"><span class="sw-tally-number">96</span> tokens</span>
  :::

  ::: do
  <span class="sw-tally"><span class="sw-tally-number">7</span> greys</span>
  ---
  A number and the plain word for what it counts.
  :::
```

(Each of those lines starts at the margin in a real page. They are set in a little here so that this page does not draw them.)

The HTML in an example uses only `sw-` classes. An inline `style` is for laying out the demo and nothing else. An icon is written `{{icon play}}` and becomes the sprite's short form. Read `docs/components/button.md` for a whole page to copy the shape of.

Numbers in an example are the system's own true numbers, or something plainly neutral. Not a count of followers, not a rating, not anything about a person.

## A token

Adding a token is rarer than adding a part, and the test is harder: **would at least three parts read it?** If one part needs a value, the value belongs in that part.

A token goes in `tokens/tokens.json`, in the group it belongs to, with its name, its value and a sentence that says what it is for. A colour needs a light and a dark value, and there are seven of those. An eighth is the one thing this system does not have.

```json
{ "name": "--sw-space-10", "value": "9rem", "for": "The room above the first thing on a long page." }
```

The build writes it into `tokens.css`, `tokens.json` and the table on its foundation's page. Then add it to the table in the [rule sheet](/ai/rules/), which is generated the same way.

## Check it

Three commands, and all three must come back clean.

```bash
npm run dev                  # the site on http://localhost:4700; read /_build.txt for anything the build flags
node tools/check.mjs src     # the stylesheet keeps to the rules
node --test                  # the part has a page, its tokens exist, its examples use real classes
```

Then look at the page three ways: at 1440 pixels wide, at 390, and in dark. Tab through it. Ask your machine for less motion and load it again.

::: note For a tool doing this
Write the stylesheet, then the page, then the line in the rule sheet. Run the checker and the tests and paste what they print. If the checker flags a line and you believe the line is right, do not let it off yourself: say which line and why, and leave that decision to a person.
:::

## Taking something out

A part that no page uses any more comes out the same way it went in: delete the stylesheet, delete the page, delete the line in the rule sheet, and run the tests, which will name any page that still links to it. A smaller system is the point.
