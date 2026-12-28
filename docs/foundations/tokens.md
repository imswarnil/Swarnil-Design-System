---
title: Tokens
summary: Every decision in the system has a name. This is all of them, in nine groups, and the three files they are written to.
group: Reference
order: 100
icon: braces
---

## What a token is

A token is a decision with a name. `--sw-ink` is "the colour of words". `--sw-space-5` is "the distance between two things of the same kind". `--sw-time-2` is "how long an answer takes".

No stylesheet in the system writes a colour, a size or a length of time. It asks for the token. That does two things. A decision changed in one place changes everywhere. And a person or a tool reading the system reads the decisions themselves, and does not have to work them out from a thousand places where they were used.

A value that is not a token does not belong in a page.

## How one is named

Every name starts with `--sw-`, then says what kind of thing it is, then which one. There are three ways of saying which.

| Named by | Looks like | Read it as |
| --- | --- | --- |
| Its job | `--sw-ink`, `--sw-soft`, `--sw-line`, `--sw-measure`, `--sw-rail`, `--sw-bar` | "The thing that does this" |
| Its step on a scale | `--sw-space-1` to `--sw-space-9`, `--sw-radius-1` to `--sw-radius-3`, `--sw-time-1` to `--sw-time-5` | "A larger number is more of it" |
| The role it sets | `--sw-size-h1`, `--sw-size-body`, `--sw-weight-strong`, `--sw-ease-leave` | "The value this role uses" |

A token is **never named for how it looks**. There is no `--sw-grey-200` and no `--sw-dark`. A name like that is true until the day the value changes, and then every place that used it is saying something false. `--sw-soft` is still the right name whether the soft ground is a pale grey, a dark one, or one day something else.

A number after a job is a quieter or deeper version of the same job: `--sw-ink-2` and `--sw-ink-3` are the second and third voices, and `--sw-soft-2` is one step deeper than `--sw-soft`.

## Reading one

In CSS, with `var()`.

```css
.my-part {
	padding: var(--sw-space-4);
	border-radius: var(--sw-radius-2);
	background: var(--sw-soft);
	color: var(--sw-ink-2);
	transition: background-color var(--sw-time-2) var(--sw-ease);
}
```

That rule is already right in light and in dark. A colour token holds both of its values and picks one by the theme, so a part never writes a second set of colours. See [Themes](/foundations/themes/).

In any table on this page, press a name to copy it wrapped in `var()`.

## Colour

Seven greys, each with a light value and a dark one. See [Colour](/foundations/colour/).

::: tokens colour

## On a picture

Three values that do not change with the theme, because a photograph does not. See [Pictures](/foundations/pictures/).

::: tokens on-pictures

## Code

The one place with colour, because in code the colour is information. A window of code is dark in both themes. These are used nowhere else.

::: tokens code

## Type

One typeface, nine sizes, four weights, three leadings. See [Typography](/foundations/typography/).

::: tokens type

## Space

Nine distances. See [Space](/foundations/space/).

::: tokens space

## Measure

The widths and heights a page is cut to. See [Layout](/foundations/layout/).

::: tokens measure

## Shape

Corners, the hairline, the ring and the one shadow. See [Shape](/foundations/shape/).

::: tokens shape

## Motion

Five lengths of time, four curves, and the few distances a thing travels. See [Motion](/motion/).

::: tokens motion

## Layers

Four heights above the page. See [Layers](/foundations/layers/).

::: tokens layer

## Widths where a layout changes

These five are names and not custom properties, because a media query cannot read one. They are written out where they are used, and listed in `tokens.json` under `breakpoint`.

::: breakpoints

## Three files

The tokens are kept in one place and written out in three shapes. All three are made by the build from the same source, so they cannot disagree.

| File | What is in it | Who it is for |
| --- | --- | --- |
| [/tokens.css](/tokens.css) | Every token as a custom property on `:root`, and the line that sets the order of the layers | A page. It is already inside `/system.css`, so link it only when you want the tokens and nothing else |
| [/tokens.json](/tokens.json) | The same values in the W3C design tokens shape | A tool: a design program, a build step, an AI |
| [/tailwind.css](/tailwind.css) | A `@theme` block that turns the names into Tailwind 4 utilities | A project on Tailwind. See [Use it](/start/use/) |

In `tokens.json` each token has a `$type`, a `$value` and a `$description`, and its CSS name is kept beside it. A colour has two entries, `light` and `dark`.

```json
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
```

## Knobs are not tokens

You will meet custom properties that are not in any table here: `--sw-min` on a grid, `--sw-stack` on a stack, `--sw-split` on a page with a rail, `--sw-in-time` on something arriving. Those are **knobs**. A token is a decision for the whole system. A knob is a setting for one element, and it is set where it is used.

```html
<div class="sw-grid" style="--sw-min: 12rem">…</div>
```

A knob always has a sensible value when you leave it alone, and the value you give it should itself be a token or a plain measure, never a new colour.

## Changing one

Restate it in your own stylesheet, on `:root` or on any element. Your rule is outside the system's layers, so it wins without `!important`. See [Layers](/foundations/layers/).

```css
:root { --sw-measure: 40rem; }
```

Everything that reads the token follows. To change the greys, read [Themes](/foundations/themes/) first: they have to keep their contrast.

## Adding one

Usually, do not. Ask three things first.

1. **Is there one already that does this job?** There nearly always is. A "slightly darker ground" is `--sw-soft-2`.
2. **Will more than one part use it?** If only one will, it is a measurement inside that part, and it stays there as a plain value.
3. **Can you say what it is for in one sentence?** Every token here has that sentence. If you cannot write it, the token has no job yet.

When the answer is still yes, a token is added in one file, `tokens/tokens.json`, with its name, its value and its sentence. The build writes the three files above, and the tables on these pages, from that.

A new **colour** needs a much better reason than the rest. The system has seven greys on purpose.
