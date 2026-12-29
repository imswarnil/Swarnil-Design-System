---
title: Typography
summary: One typeface, and it is the reader's own. Nine sizes, four weights, three leadings.
group: The look
order: 20
icon: type
---

Every word is set in the typeface the reader's machine already has. There is no font file in this system and there never will be.

::: example column left
<p class="sw-h2">This line is set in your machine's own typeface</p>
<p class="sw-body sw-quiet">So is this one. Open the page on another machine and both will look a little different, and both will look right.</p>
:::

## The typeface already on the machine

```css
--sw-font: ui-sans-serif, -apple-system, system-ui, 'Segoe UI', Roboto, 'Helvetica Neue', 'Noto Sans', Arial, sans-serif;
--sw-mono: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace;
```

That list is read from the left, and the first face the machine has is the one used: San Francisco on a Mac or an iPhone, Segoe UI on Windows, Roboto on Android. Three things come of it.

- **Nothing is fetched.** A page is readable the moment it arrives, and no line jumps when a font lands half a second later.
- **It looks at home.** The page uses the same face as the menus and the settings around it.
- **There is nothing to license, host or update.**

`--sw-mono` is for code, and for a value that has to be read exactly: a token's name, a time, a file.

## Nine sizes

Each size is named for what it sets, never for how big it is. A page asks for "the title of a section", not for 24 pixels.

::: type

The two largest are fluid: they grow with the window between a floor and a ceiling, so a title fills a phone without overflowing it and does not shout on a wide screen. Running text is 17 pixels, one more than most of the web. A page here is read, not glanced at.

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

A heading element has no look of its own. The element says what the line **is** and the class says how it **looks**, so a small heading in a sidebar can be a real `<h2>` and still be set as `sw-h3`. Inside [Prose](/components/prose/) you do not need the classes at all.

```html
<h2 class="sw-h3">Related videos</h2>
```

### Four more, for part of a line

::: example column left
<p class="sw-body">A name that matters is <span class="sw-strong">sw-strong</span>: heavier, and in ink.</p>
<p class="sw-body">A detail is <span class="sw-quiet">sw-quiet: the second voice</span>.</p>
<p class="sw-body">A value read exactly is <span class="sw-mono">sw-mono</span>.</p>
<p class="sw-body">Figures that line up are <span class="sw-num">sw-num: 1,204</span>.</p>
:::

## Four weights

Weight is how this system says "this matters", because it has no colour to say it with. So it is spent carefully.

::: example nocode
<div class="ds-spec-row">
<figure><span class="sw-h1" style="font-weight:var(--sw-weight-body)">Aa</span><figcaption>400 · body</figcaption></figure>
<figure><span class="sw-h1" style="font-weight:var(--sw-weight-strong)">Aa</span><figcaption>600 · strong</figcaption></figure>
<figure><span class="sw-h1" style="font-weight:var(--sw-weight-title)">Aa</span><figcaption>700 · title</figcaption></figure>
<figure><span class="sw-mark sw-mark-lg"><span class="sw-mark-tile">S</span></span><figcaption>800 · mark</figcaption></figure>
</div>
:::

| Token | Weight | What it is for |
| --- | --- | --- |
| `--sw-weight-body` | 400 | Running text |
| `--sw-weight-strong` | 600 | What matters in a line: a name, a button, the page you are on |
| `--sw-weight-title` | 700 | Titles |
| `--sw-weight-mark` | 800 | The letter in the mark, and nothing else |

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

::: example grid nocode
<div><p class="sw-h2" style="line-height:var(--sw-leading-title)">What the move actually cost, added up</p><p class="sw-small"><b>1.1</b> · <code>--sw-leading-title</code>. Large, short, set tight</p></div>
<div><p class="sw-ui" style="line-height:var(--sw-leading-ui)">A morning, from the first cup to the first commit, in nine minutes.</p><p class="sw-small"><b>1.35</b> · <code>--sw-leading-ui</code>. Rows, labels, small print</p></div>
<div><p class="sw-body" style="line-height:var(--sw-leading-body)">Eleven viewings, one question that should have been asked at the first, and a lease signed on day thirteen.</p><p class="sw-small"><b>1.55</b> · <code>--sw-leading-body</code>. Running text</p></div>
:::

A role that falls between two of these carries its own number, as the table of roles shows. You never set a line height by hand.

## The measure

A column of running text is 43rem wide, `--sw-measure`: around eighty characters to a line, which is about as long as a line can be before the eye loses its place.

::: example column left
<div class="sw-prose"><p>This paragraph is as wide as the measure allows and no wider, however wide your window is. Make the window narrower and it follows the window. Make it wider and it stops here, because a line that runs on to the far edge of a large screen is a line nobody finishes reading.</p></div>
:::

[Prose](/components/prose/) holds its text to the measure. `sw-col` centres a column of that width on the page. See [Layout](/foundations/layout/).

## How a title is set

::: do
<p class="sw-h2" style="max-width:17rem">What the move actually cost, added up at last</p>
---
Set close, with `--sw-tracking-title`, and its lines balanced. A role does both for you.
:::
::: dont
<p style="max-width:17rem;font-size:var(--sw-size-h2);font-weight:700;line-height:1.2;letter-spacing:.02em;text-wrap:wrap">What the move actually cost, added up at last</p>
---
Large letters at a loose spacing, and a last line left with a word or two on it.
:::

Running text asks the browser for its best line breaks too, which mostly means no single word left on the last line of a paragraph.

## Numbers

When figures sit under each other, `sw-num` gives every digit the same width so that the columns line up. Use it for durations, counts, prices and anything in a table.

::: example two nocode
<div><ul class="sw-num sw-h3" style="display:grid;gap:.25rem;justify-items:end;width:6rem;margin-inline:auto"><li>1:11</li><li>12:48</li><li>4:07</li><li>21:30</li></ul><p class="sw-small sw-center"><b>With sw-num.</b> The colons line up</p></div>
<div><ul class="sw-h3" style="display:grid;gap:.25rem;justify-items:end;width:6rem;margin-inline:auto"><li>1:11</li><li>12:48</li><li>4:07</li><li>21:30</li></ul><p class="sw-small sw-center"><b>Without.</b> Each digit is as wide as it likes</p></div>
:::

## The mark is the title face

The name in the mark is set in the face the titles are set in, at the same weight and the same width, so the name and a heading beside it are one hand. Only the letter in the square is a step heavier, `--sw-weight-mark`, because it stands alone on ink.

::: example two nocode
<div><span class="sw-mark sw-mark-lg"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span><p class="sw-small">The mark</p></div>
<div><p class="sw-h1" style="margin:0">A heading</p><p class="sw-small">A title: the same face</p></div>
:::

Until 0.4.0 the name used a wider cut of the typeface where the reader's machine had one, and so looked like a second typeface beside a heading. It does not now. `--sw-stretch-mark` is still there and is `100%`. See [Mark](/components/mark/).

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
