---
title: Figure
summary: A picture with what it shows written under it. The picture is left alone.
group: Media
order: 120
css: figure
icon: image
---

::: example
<figure class="sw-figure" style="width:min(100%,32rem)">
<img src="/assets/photos/canal-evening.jpg" alt="A canal at dusk between two rows of houses, the street lamps already lit" width="1600" height="1067" loading="lazy">
<figcaption>The canal at dusk, a few minutes after the lamps came on.</figcaption>
</figure>
:::

## When to use it

- For a photograph, a screenshot or a diagram that the text is talking about.
- When the picture needs a line under it: where it was taken, what to look at, who made it.

A picture that leads somewhere, with a name under it, is a [card](/components/card/). Several pictures together are a [gallery](/components/gallery/) or a [carousel](/components/carousel/). A few seconds of video behind a sentence is a [scene](/components/scene/).

## The picture is left alone

Nothing is laid over a photograph: no words, no tag in the corner, no gradient. It keeps its four corners, gently rounded, and it is never cut to a circle or a shape. What needs saying is said in the caption.

::: do
<figure class="sw-figure" style="width:100%"><img class="sw-ratio-3x2" src="/assets/photos/coast-cliffs.jpg" alt="Green cliffs falling to the sea in evening light" width="1600" height="1067" loading="lazy"><figcaption>The coast road, about an hour before sunset.</figcaption></figure>
---
The picture, then a line of small print under its left edge.
:::
::: dont
<div style="position:relative;width:100%"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1067" loading="lazy" style="width:100%;aspect-ratio:3/2;object-fit:cover;border-radius:50%"><b style="position:absolute;inset:auto 0 40% 0;text-align:center;color:var(--sw-on-media);font-size:1.25rem">THE COAST ROAD</b></div>
---
A shape cut out of the picture and words set on top of it. Both get in the way of the one thing the reader came to see.
:::

## The caption

A caption is small print, in the third voice, under the left edge of the picture. It is a sentence, so it ends with a full stop. It can hold a link.

::: example
<figure class="sw-figure" style="width:min(100%,32rem)">
<img src="/assets/photos/desk-notebook.jpg" alt="A laptop, an open notebook with a pen across it and a small camera on a wooden table, seen from above" width="1600" height="1067" loading="lazy">
<figcaption>Everything the first draft was written with. The notebook is the part that gets used most. <a href="#the-caption">More about the desk</a></figcaption>
</figure>
:::

A caption says what the picture does not already show: when, where, why it is here. If the only thing to write is a description of the picture, that belongs in `alt` and the figure needs no caption.

## Ratios

Four shapes, each a class on the picture. The picture is cropped to the shape from its middle and keeps its own proportions inside it.

| Class | Shape | Use it for |
| --- | --- | --- |
| `sw-ratio-16x9` | Sixteen by nine | A frame from a video, and anything that stands beside one. |
| `sw-ratio-3x2` | Three by two | A photograph. The default when nothing else decides. |
| `sw-ratio-1x1` | Square | A row of pictures of different things that must look level. |
| `sw-ratio-9x16` | Nine by sixteen | A frame from a short. |

::: example grid
<figure class="sw-figure"><img class="sw-ratio-16x9" src="/assets/photos/mountain-road.jpg" alt="A road curving round a cliff above a green valley" width="1600" height="1067" loading="lazy"><figcaption>16 by 9.</figcaption></figure>
<figure class="sw-figure"><img class="sw-ratio-3x2" src="/assets/photos/mountain-road.jpg" alt="A road curving round a cliff above a green valley" width="1600" height="1067" loading="lazy"><figcaption>3 by 2.</figcaption></figure>
<figure class="sw-figure"><img class="sw-ratio-1x1" src="/assets/photos/mountain-road.jpg" alt="A road curving round a cliff above a green valley" width="1600" height="1067" loading="lazy"><figcaption>1 by 1.</figcaption></figure>
<figure class="sw-figure" style="max-width:11rem"><img class="sw-ratio-9x16" src="/assets/photos/mountain-road.jpg" alt="A road curving round a cliff above a green valley" width="1600" height="1067" loading="lazy"><figcaption>9 by 16.</figcaption></figure>
:::

The same classes work on a box that holds a picture, a video or an embedded player, which then fills the box.

```html
<div class="sw-ratio-16x9"><iframe src="…" title="What the video is"></iframe></div>
```

Always give the picture its `width` and `height` as well. The browser then keeps the right amount of room before the file arrives and the page does not jump.

## Wider than the text

In a column of running text, a picture can run out past both edges of the words. `sw-figure-wide` takes it to the width of the page. `sw-figure-full` takes it from one edge of the window to the other and drops the corners. The caption stays on the text's own measure, under the words.

::: example flush column
<div style="container-type:inline-size;width:100%;padding-block:2rem">
<div style="width:min(100% - 3rem, 22rem);margin-inline:auto;display:grid;gap:1rem">
<p class="sw-ui sw-quiet">The text keeps to its measure, which is narrow on purpose. A line of more than about seventy characters is hard to find the start of again.</p>
<figure class="sw-figure sw-figure-wide" style="--sw-wrap:36rem;--sw-pad:1.5rem;--sw-measure:22rem">
<img class="sw-ratio-16x9" src="/assets/photos/valley.jpg" alt="A river valley with pines on both banks and granite cliffs behind" width="1600" height="1067" loading="lazy">
<figcaption>A picture has no such limit, so it is allowed to take the room.</figcaption>
</figure>
<p class="sw-ui sw-quiet">Then the text carries on where it was, on the same left edge as before.</p>
</div>
</div>
:::

Both measure against the window, or against the nearest ancestor that is a container, and they pull out by the same amount on each side. So the column they sit in has to be centred there. In a page with a sidebar the text is not in the middle, and a picture stays inside its column.

## A picture that opens

Wrap the picture in a link to its large file and add `data-sw-zoom`. With the script, it opens in the [lightbox](/components/lightbox/). Without it, the link opens the file.

::: example
<figure class="sw-figure" style="width:min(100%,26rem)">
<a href="/assets/photos/santorini.jpg" data-sw-zoom><img class="sw-ratio-3x2" src="/assets/photos/santorini.jpg" alt="White houses and a windmill on a hillside above the sea" width="1600" height="1067" loading="lazy"></a>
<figcaption>The pointer becomes a magnifier over a picture that opens. Nothing else marks it.</figcaption>
</figure>
:::

## Words for a picture

- `alt` says what is in the picture, in one plain sentence, for someone who cannot see it: "A road curving round a cliff above a green valley". Not "image of", not the file name.
- A picture that is only there for looks gets `alt=""`, and a system this plain has very few of those.
- A caption adds. It does not repeat the `alt`.
- No credit line in capitals. "Photograph by" and a name, as part of the sentence.

## Accessibility

- Every picture has an `alt` attribute. Empty is a decision; missing is a mistake.
- A figure and its caption are tied together by the `<figure>` and `<figcaption>` elements. Use them and nothing more is needed.
- Text that matters is never inside a picture. A screenshot of a table is not a table.
- A picture that opens is a real link, so it takes the keyboard and it says where it goes.
