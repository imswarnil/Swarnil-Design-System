---
title: Pages
summary: What moves when one page becomes another, and what waits until you have scrolled to it.
order: 60
icon: page
---

## Between two pages

Going from one page to the next is a cross-fade a quarter of a second long, on the crossing curve. It is the browser's own, switched on with one rule in the stylesheet, and it needs no script.

```css
@view-transition { navigation: auto; }
::view-transition-old(root), ::view-transition-new(root) {
  animation-duration: var(--sw-time-3);
  animation-timing-function: var(--sw-ease-cross);
}
```

A browser that does not know the rule ignores it and the next page simply appears, which is fine. A reader who has asked for less motion gets the same: the rule sits inside the guard.

That is all there is. The bar does not slide, the page does not wipe, and nothing is carried from one page to the next.

::: do
A short cross-fade. The reader is somewhere new before they have thought about it.
:::
::: dont
A sheet that covers the window, a logo that spins while the page loads, the old page sliding off to one side. Each one makes every click cost half a second.
:::

## Waiting to be seen

A section far down a page should not play its entrance while it is off screen. Add `data-sw-reveal` and the entrance is held on its first frame until the section has scrolled into view.

```html
<section class="sw-in-rise" data-sw-reveal>
  <h2 class="sw-h2">Writing</h2>
  …
</section>
```

The three things below waited for you. They were held on their first frame until this part of the page came into view, and then they played once.

::: example replay column left
<p class="ds-thing sw-in-rise" data-sw-reveal>It rose as it came into view</p>
<p class="ds-thing sw-in-fade sw-from-left sw-after-2" data-sw-reveal>This one came from the left</p>
<p class="ds-thing sw-in-wipe sw-from-left sw-after-4" data-sw-reveal>And this one was wiped on</p>
:::

How it works, and why it is safe:

- `system.js` marks a waiting thing with `data-sw-wait`, which pauses its animation. An entrance paused at the start shows its first frame, which is the hidden one.
- When the thing comes into view the mark is removed and the entrance plays. It plays once.
- Without the script nothing is ever paused, so every entrance simply plays when the page arrives. Nothing can be left hidden because a script failed to load.
- It measures on scroll and does not use an observer, because an observer says nothing in a tab that is not being drawn.

### What to reveal

A whole section, with `sw-in-rise`. Not each paragraph, not each card, and never running text. A reader scrolling at their own speed should not have to wait for the words to turn up.

A row of cards may rise together, or one beat apart with `sw-stagger` on the row and `data-sw-reveal` on the row.

## Staying put

Two things stay where they are while the page moves: the bar across the top, and a column beside the text. Both are `position: sticky`, and neither animates. The bar does not shrink, hide or change colour as you scroll.

## What must never happen

- **A takeover.** Anything that covers the window between two pages.
- **The pointer being followed.** A disc, a glow, a tilt, a trail.
- **Scroll being taken away.** The page moves as far as the reader moved it, at the speed they moved it. No smoothing, no snapping a page to sections, no sideways scroll driven by scrolling down.
- **A picture scrolling behind the page** at a different speed from the page.
- **Something that plays every time.** A section that has been seen is seen. Scroll back up and it is simply there.
