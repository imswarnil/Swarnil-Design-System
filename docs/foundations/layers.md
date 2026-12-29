---
title: Layers
summary: Two kinds of order. Four heights say what sits over what on the screen, and seven layers say which rule wins in the stylesheet.
group: Reference
order: 110
icon: layers
---

"Layer" means two different things, and both are on this page.

::: art layers-screen layers-sheet

## Two kinds of order

- **On the screen:** when two things overlap, which is in front. That is `z-index`, and the system has four values for it.
- **In the stylesheet:** when two rules disagree, which wins. That is `@layer`, and the system has seven.

Without them, "which is on top" is found by trial and error, and the trial ends in a very large number or an `!important`.

## Four heights above the page

Most of a page is flat. Only four kinds of thing are ever over it, and each has its height.

::: raw
<ol class="ds-layers">
<li><code>--sw-z-top</code><span>The skip link, a message that must be seen</span></li>
<li><code>--sw-z-dialog</code><span>A window over the page</span></li>
<li><code>--sw-z-menu</code><span>A menu, a hint</span></li>
<li><code>--sw-z-bar</code><span>The bar across the top</span></li>
<li><code>none</code><span>The page, and everything on it</span></li>
</ol>
:::

::: tokens layer

- **A `z-index` is one of the four tokens.** Never a number, and never 9999. If a thing is none of the four, it should not be in front.
- **Most things need none.** `z-index` only matters between things that overlap, and on a flat page very little does.
- **What happens inside a part stays inside it.** A part may put one of its own pieces behind another with `-1` or `1`, and then seals itself with `isolation: isolate`. A row does this to slide its soft ground in behind its words.
- **A real `<dialog>` needs no height at all.** The browser puts it in a layer of its own, above everything on the page.

## Seven layers in the stylesheet

The whole stylesheet is sorted into seven layers, and their order is set by its first line.

```css
@layer sw.tokens, sw.base, sw.layout, sw.parts, sw.motion, sw.video, sw.helpers;
```

A rule in a later layer beats a rule in an earlier one, **however the two selectors are written.** How specific a selector is only matters between two rules in the same layer.

Read this from the bottom. Each one beats everything under it.

::: raw
<ol class="ds-layers">
<li><code>no layer</code><span>Your own CSS</span></li>
<li><code>sw.helpers</code><span>Classes with one job, which must win</span></li>
<li><code>sw.video</code><span>Parts for a video frame</span></li>
<li><code>sw.motion</code><span>Entrances and exits</span></li>
<li><code>sw.parts</code><span>Every part</span></li>
<li><code>sw.layout</code><span>How a page is cut</span></li>
<li><code>sw.base</code><span>The reset, the page, the type roles</span></li>
<li><code>sw.tokens</code><span>The custom properties</span></li>
</ol>
:::

| Layer | What is in it | Where it comes from |
| --- | --- | --- |
| `sw.tokens` | The custom properties, and nothing else | `tokens.css` |
| `sw.base` | A small reset, the page, the type roles, the ring | `src/base.css` |
| `sw.layout` | The wrap, the split, stacks, clusters, grids | `src/layout.css` |
| `sw.parts` | Every part: a button, a row, a field, a note | `src/components/` |
| `sw.motion` | Entrances and exits | `src/motion.css` |
| `sw.video` | The parts that go in a video frame | `src/video/` |
| `sw.helpers` | A few classes with one job each, which must always win | Beside the parts |

The order is the order of who should have the last word.

- **Tokens are lowest**, so that restating one anywhere changes it.
- **Parts are above layout and base.** A button's `display` is the button's business, and no layout rule can take it away by accident.
- **Motion is above parts**, so an entrance can be put on any part and it will run.
- **Helpers are last**, because a helper is a deliberate exception: `sw-sr` hides words from the eye whatever part they are in.

## Your own CSS wins

**A rule that is in no layer beats every rule that is in one.** Your stylesheet is in no layer, so anything you write wins, with the plainest selector, wherever your file is loaded.

```css
/* your own stylesheet: no @layer round it */
.sw-btn { border-radius: var(--sw-radius-2); }
```

::: example two nocode
<div><p class="sw-btns"><button class="sw-btn sw-btn-ink" type="button">Subscribe</button><button class="sw-btn" type="button">Read it</button></p><p class="sw-small"><b>The system's rule.</b> In <code>sw.parts</code></p></div>
<div><p class="sw-btns"><button class="sw-btn sw-btn-ink" type="button" style="border-radius: var(--sw-radius-2)">Subscribe</button><button class="sw-btn" type="button" style="border-radius: var(--sw-radius-2)">Read it</button></p><p class="sw-small"><b>With yours.</b> The same selector, in no layer, and it wins</p></div>
:::

You never need `!important` or a longer selector. Two cautions.

- **Do not reach for `!important` anyway.** Between layers it runs the order backwards: an important rule in an early layer beats one in a late layer.
- **If you put your CSS in a layer of your own, load it after the system.** A layer that arrives first is an earlier layer, and it loses.

```css
@import url("https://design.imswarnil.com/system.css");

@layer mine {
	.sw-btn { border-radius: var(--sw-radius-2); }
}
```

An inline `style` still beats everything, as it always has. Keep it for a knob on one element, such as `style="--sw-min: 12rem"`. See [Tokens](/foundations/tokens/).

## With Tailwind

Tailwind 4 has layers too. The system's are all named under `sw.`, so the two sets cannot collide, but their order has to be said.

```css
@layer theme, sw, components, utilities;
```

The system sits after Tailwind's theme and before its utilities, so a utility on a part still wins. Tailwind's own reset is left out, because the layer `sw.base` does that work. See [With Tailwind](/start/tailwind/).

## Rules

- A `z-index` is one of four tokens, or a `-1` or `1` sealed inside a part.
- A new part goes in `sw.parts`. A new on-video part goes in `sw.video`. Nothing in the system is written outside a layer.
- To change the system from a page, write a plain rule outside the layers. No `!important`, no long selectors.
- Do not add a layer. Seven is already more than most pages will ever notice.
