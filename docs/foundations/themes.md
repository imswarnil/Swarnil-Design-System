---
title: Themes
summary: Light and dark are one design with two sets of greys. How a page picks one, and how to make the greys your own.
group: Reference
order: 120
icon: contrast
---

Dark is not a second design. It is the same page with the other value of each of the seven greys.

::: example two
<div><div data-sw-theme="light" class="sw-round sw-cluster sw-between" style="padding: 1rem 1.25rem; border: 1px solid var(--sw-line)"><span><b class="sw-strong">Always light</b><br><span class="sw-small">Writing · 6 min</span></span><button class="sw-btn sw-btn-ink" type="button">Read it</button></div></div>
<div><div data-sw-theme="dark" class="sw-round sw-cluster sw-between" style="padding: 1rem 1.25rem; border: 1px solid var(--sw-line)"><span><b class="sw-strong">Always dark</b><br><span class="sw-small">Writing · 6 min</span></span><button class="sw-btn sw-btn-ink" type="button">Read it</button></div></div>
:::

The two blocks are the same HTML with one attribute changed. Change this page's theme with the button in the bar and neither of them moves.

## One design, two sets of greys

No part has a rule for dark. It asks for "the page" and "ink" and gets whichever pair the theme holds, because each colour token carries both of its values.

```css
--sw-bg: light-dark(#ffffff, #0d0d0e);
--sw-ink: light-dark(#111112, #f4f4f5);
```

The browser picks the first or the second from one property, `color-scheme`. The system sets it to `light dark` on the whole page, which means: follow the reader's machine.

So a page you build is already right in both, and **you write nothing to get dark**.

## Choosing one yourself

Put `data-sw-theme` on any element and everything inside it is that theme, whatever the machine says.

```html
<html lang="en" data-sw-theme="dark">
```

| On the element | What you get |
| --- | --- |
| Nothing | The reader's own setting |
| `data-sw-theme="light"` | Light, always |
| `data-sw-theme="dark"` | Dark, always |

Use this sparingly. One dark block on a light page is a strong statement, and a page with three of them is a page in two themes. A window of code is dark in both themes for its own reason and needs nothing from you.

## A button that changes it

Any button with `data-sw-theme-toggle` changes the theme of the page. This one needs the script, `system.js`.

::: example
<button class="sw-btn" type="button" data-sw-theme-toggle>{{icon contrast}}Change this page's theme</button>
<button class="sw-btn sw-btn-icon sw-btn-quiet" type="button" data-sw-theme-toggle aria-label="Change between light and dark">{{icon contrast}}</button>
:::

The first press gives the theme the reader does not already have. After that it goes light, dark, and back to the reader's own setting. The choice is kept in the browser as `sw-theme`. The button in the bar of this site is that button.

## Stopping the flash

The script remembers the choice. It does not put it back: by the time a script at the foot of the page runs, the page has already been drawn once in the other theme.

::: dont
{{art theme-flash}}
---
The choice read by a script at the foot of the page. The reader sees one paint in the wrong theme.
:::
::: do
{{art theme-held}}
---
One line in the `<head>`, before the stylesheet. The choice is back before anything is drawn.
:::

```html
<head>
	<meta name="color-scheme" content="light dark">
	<script>try{var t=localStorage.getItem('sw-theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-sw-theme',t)}catch(e){}</script>
	<link rel="stylesheet" href="https://design.imswarnil.com/system.css">
</head>
```

- **It has to be written into the page**, not loaded from a file, and it must not be deferred. That is the whole point of it.
- **The `<meta>` line does a smaller job of the same kind.** Even the blank page before the first paint is the right colour.
- **A page with no theme button needs neither.** It follows the machine.

## Making it your own

The whole look is seven values. To change it, restate them in your own stylesheet. Here they are as the system ships them.

```css
:root {
	--sw-bg:     light-dark(#ffffff, #0d0d0e);  /* the page */
	--sw-ink:    light-dark(#111112, #f4f4f5);  /* words, and anything you can press */
	--sw-ink-2:  light-dark(#52535a, #a9aab1);  /* the second voice */
	--sw-ink-3:  light-dark(#6e6f76, #85868d);  /* small print, and the outline of a field */
	--sw-line:   light-dark(#e8e8eb, #26262a);  /* a hairline */
	--sw-soft:   light-dark(#f4f4f5, #17171a);  /* a ground that sets something apart */
	--sw-soft-2: light-dark(#eaeaec, #202024);  /* that ground, one step deeper */
}
```

Each line is the light value, then the dark one. Your rule is outside the system's layers, so it wins with no `!important`. See [Layers](/foundations/layers/).

Change all seven or none. They are a set: each was chosen against the others, and one new value among six old ones is the usual way a pairing stops being readable.

This is the same set moved a little towards paper. Every pairing still passes.

::: example two nocode
<div><div class="ds-set"><ul class="ds-set-greys" role="img" aria-label="The seven greys as they ship"><li style="background:var(--sw-bg)"></li><li style="background:var(--sw-ink)"></li><li style="background:var(--sw-ink-2)"></li><li style="background:var(--sw-ink-3)"></li><li style="background:var(--sw-line)"></li><li style="background:var(--sw-soft)"></li><li style="background:var(--sw-soft-2)"></li></ul><p class="sw-h3">A flat in two weeks</p><p class="sw-small">Writing · 12 Nov 2026 · 6 min</p><aside class="sw-note sw-note-soft"><div><p>A note, on the soft ground.</p></div></aside><p class="sw-btns"><button class="sw-btn sw-btn-ink" type="button">Read it</button><button class="sw-btn" type="button">Copy link</button></p></div><p class="sw-small"><b>As it ships.</b> Seven greys with no warmth in them</p></div>
<div><div class="ds-set ds-set-paper"><ul class="ds-set-greys" role="img" aria-label="The seven greys moved towards paper"><li style="background:var(--sw-bg)"></li><li style="background:var(--sw-ink)"></li><li style="background:var(--sw-ink-2)"></li><li style="background:var(--sw-ink-3)"></li><li style="background:var(--sw-line)"></li><li style="background:var(--sw-soft)"></li><li style="background:var(--sw-soft-2)"></li></ul><p class="sw-h3">A flat in two weeks</p><p class="sw-small">Writing · 12 Nov 2026 · 6 min</p><aside class="sw-note sw-note-soft"><div><p>A note, on the soft ground.</p></div></aside><p class="sw-btns"><button class="sw-btn sw-btn-ink" type="button">Read it</button><button class="sw-btn" type="button">Copy link</button></p></div><p class="sw-small"><b>Towards paper.</b> The same seven jobs, and the same parts, untouched</p></div>
:::

```css
:root {
	--sw-bg:     light-dark(#fbfaf7, #11100e);
	--sw-ink:    light-dark(#1a1917, #f3f1ec);
	--sw-ink-2:  light-dark(#57544d, #aba79d);
	--sw-ink-3:  light-dark(#706d65, #8b877d);
	--sw-line:   light-dark(#e9e6df, #292723);
	--sw-soft:   light-dark(#f3f1ea, #1a1916);
	--sw-soft-2: light-dark(#e9e6dd, #23211d);
}
```

## What must stay true

If you change the greys, these are the promises the rest of the system leans on.

1. **Ink, the second voice and small print all reach 4.5 to 1 on the page and on the soft ground.** Small print on the soft ground is the tightest of them, and the one a new set usually fails.
2. **Ink reaches 4.5 to 1 on the deeper ground.** A button under the pointer is ink on `--sw-soft-2`.
3. **The page's colour reaches 4.5 to 1 on ink.** An ink button is the page's colour on ink.
4. **Small print reaches 3 to 1 on the page as a line.** It is the outline of a field and of a tick box.
5. **The three grounds can be told apart, and stay close.** Page, soft and deeper are three steps of one staircase. Too close and a note cannot be seen. Too far and the page turns into panels.
6. **The hairline is fainter than anything you read.** It separates. It does not speak.
7. **Dark is the same set turned over**, not a second design: the dark page is nearly black, the dark ink is nearly white, and the order of the seven is the same.
8. **There is still no eighth.** No colour for a link, a tag, an error or a hover. See [Colour](/foundations/colour/).

The table for the greys as they ship, worked out from the tokens every time the site is built.

::: contrast

To check a set of your own, work out the same nine pairings for both themes. Any contrast checker gives the ratio from two values.

## Other things you might change

Three more tokens change the character of a page, and each is one line.

```css
:root {
	--sw-radius-2: 0.5rem;   /* tighter corners on pictures and notes */
	--sw-measure: 40rem;     /* a narrower column of text */
	--sw-wrap: 70rem;        /* a narrower page */
}
```

Three things are better left as they are.

- **The typeface.** `--sw-font` is the reader's own on purpose. Naming a font means loading one, and that is a different system. See [Typography](/foundations/typography/).
- **The scales.** The nine distances and nine sizes are tuned against each other. Change the measures a page is cut to, not the steps.
- **The values on a picture.** `--sw-on-media` and `--sw-scrim` do not change with the theme, because a photograph does not.

## Rules

- Build a part once. If it needs a rule for dark, it is using a value that is not a token.
- Never write `@media (prefers-color-scheme: dark)` in a part. The tokens have already answered that.
- Check a page in both themes before it goes out. It takes one press.
- A picture is the same in both themes. Do not dim photographs in dark.
- Change the seven together, and read the table afterwards.
