---
title: Layers
summary: Two kinds of order. Four heights say what sits over what on the screen, and seven layers say which rule wins in the stylesheet.
group: Reference
order: 110
icon: layers
---

## Two kinds of order

"Layer" means two different things, and both are on this page.

- **On the screen:** when two things overlap, which is in front. That is `z-index`, and the system has four values for it.
- **In the stylesheet:** when two rules disagree, which wins. That is `@layer`, and the system has seven.

Both exist for the same reason. Without them, the answer to "which is on top" is found by trial and error, and the trial usually ends in a very large number or an `!important`.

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

The order is the order of interruption. A menu opens over the bar it dropped from. A window covers the menu. And a message that has to be seen is over all of it.

Three rules.

- **A `z-index` is one of the four tokens.** Never a number, and never 9999. If something will not come to the front, the question is which of the four it is. If it is none of them, it should not be in front.
- **Most things need none.** `z-index` only matters between things that overlap, and on a flat page very little does.
- **What happens inside a part stays inside it.** A part may put one of its own pieces behind another with `-1` or `1`. It then seals itself with `isolation: isolate`, so that small number means nothing to anything outside. A row does this to slide its soft ground in behind its words.

A window opened as a real `<dialog>` does not need a height at all. The browser puts it in a layer of its own, above everything on the page.

## Seven layers in the stylesheet

The whole stylesheet is sorted into seven layers, and their order is set by its first line.

```css
@layer sw.tokens, sw.base, sw.layout, sw.parts, sw.motion, sw.video, sw.helpers;
```

A rule in a later layer beats a rule in an earlier one. That is the whole idea, and the part worth reading twice is this: **it beats it however the two selectors are written.** Inside the system, which layer a rule is in decides who wins. How specific its selector is only matters between two rules in the same layer.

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
- **Parts are above layout and base.** A part knows what it needs. A button's `display` is the button's business, and no layout rule can take it away by accident.
- **Motion is above parts**, so an entrance can be put on any part and it will run.
- **Helpers are last**, because a helper is a deliberate exception: `sw-sr` hides words from the eye whatever part they are in.

## Your own CSS wins

Here is the reason the layers matter to someone using the system. **A rule that is in no layer beats every rule that is in one.**

Your stylesheet is in no layer. So anything you write wins against the system, with the plainest selector you like, whether your file is loaded before the system's or after it.

```css
/* your own stylesheet: no @layer round it */
.sw-btn { border-radius: var(--sw-radius-2); }
```

That rule and the system's own `.sw-btn` rule have the same selector. Yours wins, because the system's is in `sw.parts` and yours is in nothing.

So you never need `!important` to change the system, and you never need to write a longer selector to out-rank it. Two cautions.

- **Do not reach for `!important` anyway.** Between layers it runs the order backwards: an important rule in an early layer beats an important rule in a late one. It makes things harder to change, not easier.
- **If you put your CSS in a layer of your own, load it after the system.** Layers are ordered by when the browser first meets them. A layer of yours that arrives first is an earlier layer, and it loses.

```css
@import url("https://design.imswarnil.com/system.css");

@layer mine {
	.sw-btn { border-radius: var(--sw-radius-2); }
}
```

An inline `style` still beats everything, as it always has. Keep it for a knob on one element, such as `style="--sw-min: 12rem"`. See [Tokens](/foundations/tokens/).

## With Tailwind

Tailwind 4 sorts its own output into layers too. The system's are all named under `sw.`, so the two sets cannot collide, but their order has to be said. One line does it.

```css
@layer theme, base, sw, components, utilities;
```

That puts the whole system after Tailwind's reset and before its utilities. The reset cannot undo a part, and a utility on an element still wins, which is what you expect a utility to do. See [Use it](/start/use/).

## Rules

- A `z-index` is one of four tokens, or a `-1` or `1` sealed inside a part.
- A new part goes in `sw.parts`. A new on-video part goes in `sw.video`. Nothing in the system is written outside a layer.
- To change the system from a page, write a plain rule outside the layers. No `!important`, no long selectors.
- Do not add a layer. Seven is already more than most pages will ever notice.
