---
title: Typography
summary: One typeface, and it is the reader's own. Nine sizes, four weights, three leadings.
group: The look
order: 20
icon: type
---

## The typeface already on the machine

Every word is set in the typeface the reader's machine already has. There is no font file in this system and there never will be.

```css
--sw-font: ui-sans-serif, -apple-system, system-ui, 'Segoe UI', Roboto, 'Helvetica Neue', 'Noto Sans', Arial, sans-serif;
--sw-mono: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace;
```

That list is read from the left, and the first face the machine has is the one used. On a Mac or an iPhone that is San Francisco. On Windows it is Segoe UI. On Android it is Roboto.

::: example column left
<p class="sw-h2">This line is set in your machine's own typeface</p>
<p class="sw-body sw-quiet">So is this one. Open the page on another machine and both will look a little different, and both will look right.</p>
:::

Three things come of it.

- **Nothing is fetched.** A page is readable the moment it arrives, and no line jumps when a font lands half a second later.
- **It looks at home.** The page uses the same face as the menus and the settings around it, so it reads as part of the machine and not as a poster stuck on it.
- **There is nothing to license, host or update.**

`--sw-mono` is for code, and for a value that has to be read exactly: a token's name, a time, a file.

## Nine sizes

Each size is named for what it sets, never for how big it is. A page asks for "the title of a section", not for 24 pixels.

::: type

The two largest are fluid: they grow with the window between a floor and a ceiling, so a title fills a phone without overflowing it and does not shout on a wide screen. The other seven do not change.

Running text is 17 pixels, one more than most of the web. A page here is read, not glanced at.

## Roles

A role is a size, a weight and a leading that belong together. Put the class on any element and it is that role.

::: example column left
<p class="sw-display">Display</p>
<p class="sw-h1">The title of a page</p>
<p class="sw-h2">The title of a section</p>
<p class="sw-h3">A heading inside a section</p>
<p class="sw-lead">The line under a page's title, said in one breath.</p>
<p class="sw-body">Running text. What a post, an answer or a page of documentation is set in.</p>
<p class="sw-ui">What you press and what you fill in.</p>
<p class="sw-small">Small print: 12 Nov 2026 · 4 min</p>
<p class="sw-caption">A label on a tile</p>
:::

| Class | Size | Weight | Leading | Also sets |
| --- | --- | --- | --- | --- |
| `sw-display` | `--sw-size-display` | 700 | 1.02 | Set close, lines balanced |
| `sw-h1` | `--sw-size-h1` | 700 | 1.1 | Set close, lines balanced |
| `sw-h2` | `--sw-size-h2` | 700 | 1.2 | Lines balanced |
| `sw-h3` | `--sw-size-h3` | 600 | 1.3 | |
| `sw-lead` | `--sw-size-lead` | 400 | 1.45 | The second voice, `--sw-ink-2` |
| `sw-body` | `--sw-size-body` | 400 | 1.55 | |
| `sw-ui` | `--sw-size-ui` | 400 | 1.35 | |
| `sw-small` | `--sw-size-small` | 400 | 1.35 | Small print, `--sw-ink-3` |
| `sw-caption` | `--sw-size-caption` | 400 | 1.35 | Small print, `--sw-ink-3` |

A heading element has no look of its own. The stylesheet takes the size and weight off `h1` to `h4`, so the element says what the line **is** and the class says how it **looks**. That lets a small heading in a sidebar be a real `<h2>` and still be set as `sw-h3`.

```html
<h2 class="sw-h3">Related videos</h2>
```

Inside running text you do not need the classes at all. Wrap the text in [Prose](/components/prose/) and plain `<h2>`, `<p>` and `<ul>` are set for you.

### Four more, for part of a line

::: example column left
<p class="sw-body">A name that matters is <span class="sw-strong">sw-strong</span>: heavier, and in ink.</p>
<p class="sw-body">A detail is <span class="sw-quiet">sw-quiet: the second voice</span>.</p>
<p class="sw-body">A value read exactly is <span class="sw-mono">sw-mono</span>.</p>
<p class="sw-body">Figures that line up are <span class="sw-num">sw-num: 1,204</span>.</p>
:::

## Four weights

| Token | Weight | What it is for |
| --- | --- | --- |
| `--sw-weight-body` | 400 | Running text |
| `--sw-weight-strong` | 600 | What matters in a line: a name, a button, the page you are on |
| `--sw-weight-title` | 700 | Titles |
| `--sw-weight-mark` | 800 | The letter in the mark, and nothing else |

Weight is how this system says "this matters", because it has no colour to say it with. So weight is spent carefully. One heavy thing in a row is the name. Three heavy things in a row is noise.

::: do
<p style="max-width:17rem"><span class="sw-strong">The first month, in receipts</span><br><span class="sw-small">Writing · 12 Nov 2026 · 6 min</span></p>
---
One heavy thing: the name. Everything about it is lighter and smaller.
:::
::: dont
<p style="max-width:17rem"><b class="sw-strong">The first month, in receipts</b><br><b class="sw-strong" style="font-size:.8125rem">Writing · 12 Nov 2026 · 6 min</b></p>
---
Everything heavy. Nothing is the name any more.
:::

## Three leadings

Leading is the height of a line. The longer the line, the more of it the eye needs to find its way back to the start of the next one.

| Token | Value | What it is for |
| --- | --- | --- |
| `--sw-leading-title` | 1.1 | Titles: large, short, set tight |
| `--sw-leading-ui` | 1.35 | Short lines: rows, labels, small print |
| `--sw-leading-body` | 1.55 | Running text |

A role that falls between two of these carries its own number, as the table of roles shows. You never set a line height by hand.

## The measure

A column of running text is 43rem wide, `--sw-measure`. At the size of running text that is around eighty characters to a line, which is about as long as a line can be before the eye loses its place.

::: example column left
<div class="sw-prose"><p>This paragraph is as wide as the measure allows and no wider, however wide your window is. Make the window narrower and it follows the window. Make it wider and it stops here, because a line that runs on to the far edge of a large screen is a line nobody finishes reading.</p></div>
:::

[Prose](/components/prose/) holds its text to the measure. `sw-col` centres a column of that width on the page. See [Layout](/foundations/layout/).

## How a title is set

Titles are set close: `--sw-tracking-title` pulls the letters together by a little, because large letters at their ordinary spacing look loose. A title also balances its lines, so a heading that breaks does not leave one word alone on the second line.

::: example column left
<p class="sw-h1" style="max-width:26rem">What the move actually cost, added up at last</p>
:::

Running text asks the browser for its best line breaks too, which mostly means no single word left on the last line of a paragraph.

## Numbers

Most of the time a figure is part of a sentence and is set like one. When figures sit under each other, `sw-num` gives every digit the same width so that the columns line up.

::: example
<ul class="sw-num" style="display:grid;gap:.25rem;text-align:right"><li>1:11</li><li>12:48</li><li>4:07</li><li>21:30</li></ul>
<ul style="display:grid;gap:.25rem;text-align:right"><li>1:11</li><li>12:48</li><li>4:07</li><li>21:30</li></ul>
:::

On the left, `sw-num`. On the right, the same times without it. Use it for durations, counts, prices and anything in a table.

## The one wide cut

The mark is the only thing set differently. Its letter and its name use the widest cut the typeface has and the heaviest weight, `--sw-stretch-mark` and `--sw-weight-mark`. Nothing else on a page may use either.

::: example
<span class="sw-mark sw-mark-lg"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span>
:::

Not every machine's typeface has a wide cut. Where it does not, the mark is drawn at the ordinary width, and it is still the mark. See [Mark](/components/mark/).

## Rules

::: do
<p style="max-width:16rem"><span class="sw-small">Writing · 6 min</span><br><span class="sw-strong">A flat in two weeks</span></p>
---
A label is small print in sentence case.
:::
::: dont
<p style="max-width:16rem"><span style="font-size:.6875rem;letter-spacing:.14em;text-transform:uppercase;color:var(--sw-ink-3)">Writing · 6 min</span><br><span class="sw-strong">A flat in two weeks</span></p>
---
Capitals with the letters spaced out. It is the most borrowed look there is, and it is harder to read.
:::

::: do
<p class="sw-body" style="max-width:19rem">Eleven viewings, one question that should have been asked at the first, and a lease signed on day thirteen.</p>
---
A paragraph starts at the left, every line.
:::
::: dont
<p class="sw-body sw-center" style="max-width:19rem">Eleven viewings, one question that should have been asked at the first, and a lease signed on day thirteen.</p>
---
A centred paragraph. Every line starts somewhere new and the eye has to hunt for it.
:::

::: do
<div style="max-width:18rem"><p class="sw-h3">Coffee before code</p><p class="sw-ui sw-quiet">A morning, from the first cup to the first commit.</p><p class="sw-small">Video · 9 min</p></div>
---
Three sizes in one view: the name, the line about it, the small print.
:::
::: dont
<div style="max-width:18rem"><p style="font-size:.6875rem">Video</p><p style="font-size:1.4rem;font-weight:700">Coffee before code</p><p style="font-size:1rem">A morning, from the first cup</p><p style="font-size:.875rem">to the first commit.</p><p style="font-size:.75rem">9 min</p></div>
---
Five sizes, some of them invented. The eye cannot tell what belongs with what.
:::

- Ask for a role. Never write a font size, a weight or a line height in a page.
- No typeface is named anywhere but in the two tokens. No font file, no `@font-face`.
- Emphasis inside a sentence is `<strong>`, a word or two at a time. A whole paragraph in bold has no emphasis in it.
- A title of one line may be centred on a first screen. A paragraph never is.
- A link in running text is underlined. That is the only underline on a page.

## Every type token

::: tokens type
