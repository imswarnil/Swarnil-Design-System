---
title: Mark
summary: The S on its square, and the name beside it. The only logo there is, and it is live text.
group: Display
order: 94
css: mark
icon: stamp
---

::: example
<span class="sw-mark sw-mark-lg"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span>
:::

## What it is

A capital S, heavy, in the wide cut of the reader's own typeface, on a square of ink with soft corners. Beside it, the name in lower case, in the same face.

There is no logo file. Both pieces are text, so the mark is sharp at any size, follows light and dark with everything else, and looks at home on whatever it is read on.

## Two forms

**The square alone.** Where there is only room for a square: a favicon, a profile picture, the corner of a video.

**The square and the name.** Everywhere else.

::: example
<span class="sw-mark"><span class="sw-mark-tile">S</span></span>
<span class="sw-mark"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span>
:::

The name never appears without the square.

## Three sizes

::: example
<span class="sw-mark sw-mark-sm"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span>
<span class="sw-mark"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span>
<span class="sw-mark sw-mark-lg"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span>
:::

| Class | The square | Where |
| --- | --- | --- |
| `sw-mark-sm` | 22 px | The last line of a footer |
| `sw-mark` | 30 px | The bar |
| `sw-mark-lg` | 56 px | A page that stands alone: a sign in, a cover |

Below 22 pixels, use the square alone.

## With what it is the mark of

`sw-mark-of` says, small and after a hairline, which thing of Swarnil's this is. This site uses it for "Design system".

::: example
<span class="sw-mark"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span><span class="sw-mark-of">Design system</span></span>
:::

## Light, dark, and on a picture

The square is ink and the letter is the page's colour, so in the dark the square is light and the letter is dark. Nothing needs to be done.

A photograph is the same in both themes, so on one the mark must not follow the theme. `sw-mark-on` fixes it to its light form.

::: example both
<span class="sw-mark"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span>
:::

::: example flush
<div style="position:relative;width:100%;aspect-ratio:21/9"><img src="/assets/photos/city-sunset.jpg" alt="A city at sunset" width="1600" height="1067" style="width:100%;height:100%;object-fit:cover"><span class="sw-mark sw-mark-on" style="position:absolute;right:1.25rem;top:1.25rem"><span class="sw-mark-tile">S</span></span></div>
:::

On a picture, use the square alone, in a corner, over a part of the picture where it can be seen.

## Room around it

Leave at least the width of the square clear on every side. Nothing sits closer than that: no line, no word, no edge of the page.

## What never to do

::: do
<span class="sw-mark"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span>
---
Ink and the page's colour. Level. Alone.
:::
::: dont
<span class="sw-mark" style="rotate:-8deg"><span class="sw-mark-tile" style="background:linear-gradient(135deg,#d6336c,#f59f00);box-shadow:0 .5rem 1rem rgb(0 0 0/.3)">S</span><span class="sw-mark-word">swarnil</span></span>
---
A colour, a gradient, a shadow, a tilt.
:::
::: dont
<span class="sw-mark"><span class="sw-mark-tile" style="background:none;color:var(--sw-ink);border:2px solid var(--sw-ink)">S</span><span class="sw-mark-word">swarnil<span style="display:inline-block;width:.3em;height:.3em;margin-left:.08em;border-radius:50%;background:currentColor"></span></span></span>
---
An outline in place of the square, or anything added to it: a dot, a tagline, a second letter.
:::
::: dont
<span class="sw-mark"><span class="sw-mark-tile" style="border-radius:50%">S</span><span class="sw-mark-word" style="font-family:Georgia,serif;font-stretch:100%;text-transform:uppercase;letter-spacing:.08em">Swarnil</span></span>
---
A circle in place of the square, another typeface, capitals, or letters spread apart.
:::

Also never: stretched, squeezed, see-through, animated in a loop, or set on a busy part of a photograph.

## In HTML

As a link to the first page, in the bar:

```html
<a class="sw-mark" href="/" aria-label="swarnil, first page">
  <span class="sw-mark-tile">S</span>
  <span class="sw-mark-word">swarnil</span>
</a>
```

## Accessibility

- As a link, the mark has an `aria-label` that says where it goes. Without one a screen reader says "S swarnil".
- The square passes contrast in both themes: it is the same pairing as words on the page.
- It does not move when pointed at. The cursor already says it is a link.
