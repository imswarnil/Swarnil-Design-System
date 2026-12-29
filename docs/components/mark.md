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

There is no logo file. Both pieces are text, so the mark is sharp at any size and follows light and dark with everything else.

## What it is made of

::: anatomy
<span class="sw-mark sw-mark-lg"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span><span class="sw-mark-of">Design system</span></span>
---
.sw-mark-tile | The square | A capital S, heavy, in the wide cut of the reader's own typeface, on ink with soft corners | left
.sw-mark-word | The name | Lower case, in the same face. It never appears without the square | top
.sw-mark-of | What it is the mark of | Small, after a hairline: which thing of Swarnil's this is. It can be left out | bottom
:::

```html
<a class="sw-mark" href="/" aria-label="swarnil, first page">
  <span class="sw-mark-tile">S</span>
  <span class="sw-mark-word">swarnil</span>
</a>
```

## Two forms, three sizes

::: example two
<div><span><span class="sw-mark"><span class="sw-mark-tile">S</span></span></span><p class="sw-small"><b>The square alone.</b> A favicon, a profile picture, the corner of a video, and anything under 22 pixels</p></div>
<div><span><span class="sw-mark sw-mark-sm"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span></span><p class="sw-small"><b>sw-mark-sm.</b> 22 px. The last line of a footer</p></div>
<div><span><span class="sw-mark"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span></span><p class="sw-small"><b>sw-mark.</b> 30 px. The bar</p></div>
<div><span><span class="sw-mark sw-mark-lg"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span></span><p class="sw-small"><b>sw-mark-lg.</b> 56 px. A page that stands alone: a sign in, a cover</p></div>
:::

## Light, dark, and on a picture

The square is ink and the letter is the page's colour, so in the dark the square is light and the letter is dark. Nothing needs to be done.

::: example both
<span class="sw-mark"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span>
:::

A photograph is the same in both themes, so on one the mark must not follow the theme: `sw-mark-on` fixes it to its light form. Use the square alone, in a corner, where it can be seen.

::: example flush
<div style="position:relative;width:100%;aspect-ratio:21/9"><img src="/assets/photos/city-sunset.jpg" alt="A city at sunset" width="1600" height="1067" loading="lazy" style="width:100%;height:100%;object-fit:cover"><span class="sw-mark sw-mark-on" style="position:absolute;right:1.25rem;top:1.25rem"><span class="sw-mark-tile">S</span></span></div>
:::

## Where it lives

In the [bar](/components/bar/), as the way to the first page. On a page that stands alone, large and by itself. On the last line of the [footer](/components/footer/), small.

::: example flush column
<div class="sw-stack sw-stack-3" style="justify-items:center;text-align:center;padding:var(--sw-space-8) var(--sw-space-5)"><span class="sw-mark sw-mark-lg"><span class="sw-mark-tile">S</span></span><p class="sw-h2">Sign in</p><p class="sw-quiet">A link is sent to you. There is no password.</p></div>
{{foot short}}
:::

Leave at least the width of the square clear on every side: no line, no word, no edge of the page.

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

## Accessibility

- As a link, the mark has an `aria-label` that says where it goes. Without one a screen reader says "S swarnil".
- The square passes contrast in both themes: it is the same pairing as words on the page.
- It does not move when pointed at. The cursor already says it is a link.

## Related

[Bar](/components/bar/), [Footer](/components/footer/), [Tile](/components/tile/), [The mark on video](/video/mark/).
