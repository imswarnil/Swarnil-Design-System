---
title: Colour
summary: Seven greys and nothing else. Each has one job, in light and in dark.
group: The look
order: 10
icon: swatch
---

There is no accent colour. A page is the page's colour, the words on it, two quieter voices, a hairline and two soft grounds, and every part in the system is drawn with those seven.

::: example nocode
<div style="display:grid;gap:.75rem;width:min(100%,26rem)">
<div class="ds-set ds-set-tight" data-sw-theme="light"><ul class="ds-set-greys" role="img" aria-label="The seven greys in light"><li style="background:var(--sw-bg)"></li><li style="background:var(--sw-ink)"></li><li style="background:var(--sw-ink-2)"></li><li style="background:var(--sw-ink-3)"></li><li style="background:var(--sw-line)"></li><li style="background:var(--sw-soft)"></li><li style="background:var(--sw-soft-2)"></li></ul><p class="sw-small">The seven, in light</p></div>
<div class="ds-set ds-set-tight" data-sw-theme="dark"><ul class="ds-set-greys" role="img" aria-label="The seven greys in dark"><li style="background:var(--sw-bg)"></li><li style="background:var(--sw-ink)"></li><li style="background:var(--sw-ink-2)"></li><li style="background:var(--sw-ink-3)"></li><li style="background:var(--sw-line)"></li><li style="background:var(--sw-soft)"></li><li style="background:var(--sw-soft-2)"></li></ul><p class="sw-small">The same seven, in dark</p></div>
</div>
:::

## What each one is for

A grey is chosen by its **job**, never by how it looks. If you need "a slightly darker grey here", the answer is one of these seven, picked by what the thing is.

::: swatches

Each swatch shows the light value on the left and the dark value on the right. Press a name to copy it.

## Three voices

Words come in three strengths, and that is how a page says what matters without colour.

::: example column left
<p class="sw-h3">Ink is what you came to read</p>
<p class="sw-body sw-quiet">The second voice is what explains it: the line under a title, the excerpt under a name.</p>
<p class="sw-small">The third is small print: a date, a count, a label. 12 Nov 2026 · 4 min</p>
:::

::: do
<p style="max-width:16rem"><b class="sw-strong">A flat in two weeks</b><br><span class="sw-small">Writing · 6 min</span></p>
---
Say importance with weight and size. The title is heavier and darker; the detail is smaller and quieter.
:::
::: dont
<p style="max-width:16rem"><b style="color:#d6336c">A flat in two weeks</b><br><span style="color:#1c7ed6;font-size:.8125rem">Writing · 6 min</span></p>
---
A colour to make something stand out. There is no eighth colour to reach for, and a page with one soon has five.
:::

## Three grounds

One staircase of three steps. A thing that has to stand apart from the page goes one step up, and it answers the pointer one step deeper.

::: example nocode
<div class="ds-steps3"><div style="background:var(--sw-bg)"><code>--sw-bg</code>The page</div><div style="background:var(--sw-soft)"><code>--sw-soft</code>A note, a field, a tile, a code chip</div><div style="background:var(--sw-soft-2)"><code>--sw-soft-2</code>The same thing, under the pointer</div></div>
:::

::: example
<aside class="sw-note sw-note-soft" style="max-width:26rem"><div><p><strong>On the soft ground</strong></p><p>A thing that has to stand apart from the page gets this, and no outline.</p></div></aside>
<button class="sw-btn">It answers one step deeper</button>
:::

Never draw a ground and an outline on the same thing. A ground already separates it.

## A state, with no colour to say it

A link cannot be blue, an error cannot be red and a warning cannot be amber, so each is said another way, and each survives being printed in grey.

::: example grid nocode
<div><div class="sw-prose"><p>The numbers are in <a href="#a-state-with-no-colour-to-say-it">the first month</a>.</p></div><p class="sw-small"><b>A link</b> is underlined</p></div>
<div><nav class="sw-tabs" aria-label="Example"><a href="#a-state-with-no-colour-to-say-it" aria-current="page">Writing</a><a href="#a-state-with-no-colour-to-say-it">Videos</a></nav><p class="sw-small"><b>Where you are</b> is the soft ground and a heavier word</p></div>
<div><p class="sw-error">{{icon warn 16}}That link has expired. Ask for a new one.</p><p class="sw-small"><b>An error</b> is a mark and a sentence</p></div>
<div><aside class="sw-note sw-note-warn">{{icon warn}}<div><p><strong>This cannot be undone</strong></p></div></aside><p class="sw-small"><b>A warning</b> is a broken rule, its own icon and a title that says so</p></div>
:::

See [Note](/components/note/) and [Words](/foundations/words/).

## Light and dark

Every grey has two values and the right one is chosen by `light-dark()`, following the reader's own setting. Nothing else changes between the two. Dark is not a second design.

::: example both
<div class="sw-stack sw-stack-3" style="max-width:18rem"><p class="sw-h3">The same thing, twice</p><p class="sw-small">Nothing was restyled for the second one. The seven greys changed and everything read them.</p><p class="sw-btns"><button class="sw-btn sw-btn-ink">Subscribe</button><button class="sw-btn">Not now</button></p></div>
:::

To set one part of a page the other way, or to let a reader choose, put `data-sw-theme` on any element. Everything inside follows. See [Themes](/foundations/themes/).

```html
<html data-sw-theme="dark">     <!-- the whole page -->
<section data-sw-theme="light"> <!-- or one part of it -->
```

## Contrast

Every pairing the system uses, worked out from the tokens as this page was built. Body text needs 4.5 to 1. The outline of a control needs 3 to 1.

::: contrast

`--sw-line` is a hairline between rows and is decoration: the rows are still rows without it. That is why it is allowed to be faint, and why it is never the only thing that marks a field you can type in. A field's outline is `--sw-ink-3`.

## On a picture

A photograph does not change with the theme, so words on one cannot use the greys: ink would turn white in the dark and vanish on a bright sky. Three fixed values exist for this and only this.

::: example flush
<div style="display:grid;align-content:end;width:100%;aspect-ratio:21/9;padding:1.5rem;background:linear-gradient(to top,var(--sw-scrim),transparent 70%),url(/assets/photos/coast-cliffs.jpg) center/cover" role="img" aria-label="A green cliff dropping into a calm sea under a wide sky"><p style="font-size:1.375rem;font-weight:700;color:var(--sw-on-media)">The coast road, end to end</p><p style="color:var(--sw-on-media-2);font-size:.9375rem">Words on a picture are white, on a darkened lower edge.</p></div>
:::

::: tokens on-pictures

## In a window of code

Code is the one place colour carries information: what is a string, what is a keyword. So a window of code has its own small palette, dark in both themes, the one most editors open with. It is used nowhere else.

```css
.my-part { background: var(--sw-soft); color: var(--sw-ink-2); } /* a ground, and the second voice */
```

::: tokens code

## Rules

- Pick a grey by its job. Never write a hex value in a page; every colour is a token.
- No eighth colour. Not for links, not for errors, not for "new".
- A ground or a hairline, never both.
- The most colourful thing on a page is a photograph.

## Every colour token

::: tokens colour
