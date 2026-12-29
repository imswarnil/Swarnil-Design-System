---
title: Figure
summary: A picture with what it shows written under it. The picture is left alone.
group: Media
order: 120
css: figure
icon: image
---

::: example
<figure class="sw-figure" style="width:min(100%,24rem)">
<img class="sw-ratio-16x9" src="/assets/photos/canal-evening.jpg" alt="A canal at dusk between two rows of houses, the street lamps already lit" width="1600" height="1067" loading="lazy">
<figcaption>The canal at dusk, a few minutes after the lamps came on.</figcaption>
</figure>
:::

For a photograph, a screenshot or a diagram that the text is talking about. A picture that leads somewhere is a [card](/components/card/); several together are a [gallery](/components/gallery/) or a [carousel](/components/carousel/).

## What it is made of

::: anatomy
<figure class="sw-figure" style="width:min(100%,30rem)">
<img class="sw-ratio-16x9" src="/assets/photos/desk-notebook.jpg" alt="A laptop, an open notebook with a pen across it and a small camera on a wooden table, seen from above" width="1600" height="1067" loading="lazy">
<figcaption style="width:fit-content">Everything the first draft was written with. <a href="#top">More about the desk</a></figcaption>
</figure>
---
.sw-figure > img | The picture | Left alone. Its four corners, gently rounded, and a shape from a `sw-ratio-` class | top
.sw-figure > figcaption | The caption | Small print in the third voice, under the left edge. A sentence, so it ends with a full stop | left
.sw-figure > figcaption a | A link | A caption can hold one | bottom
:::

```html
<figure class="sw-figure">
  <img class="sw-ratio-16x9" src="canal.jpg" alt="A canal at dusk, the street lamps already lit" width="1600" height="1067">
  <figcaption>The canal at dusk, a few minutes after the lamps came on.</figcaption>
</figure>
```

## The picture is left alone

Nothing is laid over a photograph: no words, no tag in the corner, no gradient. It is never cut to a circle or a shape. What needs saying is said in the caption.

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

## Four shapes

Each is a class on the picture, which is cropped to the shape from its middle.

::: example four
<div><figure class="sw-figure"><img class="sw-ratio-16x9" src="/assets/photos/mountain-road.jpg" alt="A road curving round a cliff above a green valley" width="1600" height="1067" loading="lazy"></figure><p class="sw-small"><b>sw-ratio-16x9.</b> A frame from a video, and anything that stands beside one</p></div>
<div><figure class="sw-figure"><img class="sw-ratio-3x2" src="/assets/photos/mountain-road.jpg" alt="A road curving round a cliff above a green valley" width="1600" height="1067" loading="lazy"></figure><p class="sw-small"><b>sw-ratio-3x2.</b> A photograph. The default when nothing else decides</p></div>
<div><figure class="sw-figure"><img class="sw-ratio-1x1" src="/assets/photos/mountain-road.jpg" alt="A road curving round a cliff above a green valley" width="1600" height="1067" loading="lazy"></figure><p class="sw-small"><b>sw-ratio-1x1.</b> A row of pictures of different things that must look level</p></div>
<div><figure class="sw-figure"><img class="sw-ratio-9x16" src="/assets/photos/mountain-road.jpg" alt="A road curving round a cliff above a green valley" width="1600" height="1067" loading="lazy"></figure><p class="sw-small"><b>sw-ratio-9x16.</b> A frame from a short</p></div>
:::

The same classes work on a box that holds a picture, a video or an embedded player, which then fills the box. Always give the picture its `width` and `height` as well, so the page does not jump when the file arrives.

```html
<div class="sw-ratio-16x9"><iframe src="…" title="What the video is"></iframe></div>
```

## In a post, wider than the text

In a column of running text a picture can run out past both edges of the words. `sw-figure-wide` takes it to the width of the page. `sw-figure-full` takes it from one edge of the window to the other and drops the corners. The caption stays on the text's own measure.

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

Both measure against the window, or the nearest ancestor that is a container, and pull out by the same amount on each side. So the column has to be centred there. In a page with a sidebar the text is not in the middle, and a picture stays inside its column.

## A picture that opens

Wrap the picture in a link to its large file and add `data-sw-zoom`. With the script, it opens in the [lightbox](/components/lightbox/). Without it, the link opens the file.

::: example
<figure class="sw-figure" style="width:min(100%,26rem)">
<a href="/assets/photos/santorini.jpg" data-sw-zoom><img class="sw-ratio-3x2" src="/assets/photos/santorini.jpg" alt="White houses and a windmill on a hillside above the sea" width="1600" height="1067" loading="lazy"></a>
<figcaption>The pointer becomes a magnifier over a picture that opens. Nothing else marks it.</figcaption>
</figure>
:::

## Words for a picture

::: do
<figure class="sw-figure" style="width:100%"><img class="sw-ratio-16x9" src="/assets/photos/harbour-boat.jpg" alt="A wooden sailing boat moored in a harbour" width="1600" height="1067" loading="lazy"><figcaption>The boat we did not take. The ferry was an hour faster.</figcaption></figure>
---
The caption adds what the picture cannot show: when, where, why it is here.
:::
::: dont
<figure class="sw-figure" style="width:100%"><img class="sw-ratio-16x9" src="/assets/photos/harbour-boat.jpg" alt="" width="1600" height="1067" loading="lazy"><figcaption style="text-transform:uppercase;letter-spacing:.08em">Image of a boat. Photo credit: staff</figcaption></figure>
---
A caption that describes the picture, and a credit line in capitals.
:::

- `alt` says what is in the picture, in one plain sentence, for someone who cannot see it. Not "image of", not the file name.
- If the only thing to write is a description, that belongs in `alt` and the figure needs no caption.
- A picture that is only there for looks gets `alt=""`, and a system this plain has very few of those.
- "Photograph by" and a name, as part of the sentence.

## Accessibility

- Every picture has an `alt` attribute. Empty is a decision; missing is a mistake.
- A figure and its caption are tied together by the `<figure>` and `<figcaption>` elements. Use them and nothing more is needed.
- Text that matters is never inside a picture. A screenshot of a table is not a table.
- A picture that opens is a real link, so it takes the keyboard and it says where it goes.

## Related

[Gallery](/components/gallery/), [Carousel](/components/carousel/), [Lightbox](/components/lightbox/), [Card](/components/card/), [Prose](/components/prose/).
