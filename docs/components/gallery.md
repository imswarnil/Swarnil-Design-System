---
title: Gallery
summary: Two, three or four pictures side by side, cut to one shape, with one caption for all of them.
group: Media
order: 122
css: figure
icon: images
---

::: example
<figure class="sw-gallery sw-gallery-3" style="width:100%">
<ul>
<li><a href="/assets/photos/alley.jpg" data-sw-zoom><img src="/assets/photos/alley.jpg" alt="A narrow cobbled alley between an ochre wall and a red one" width="1600" height="1067" loading="lazy"></a></li>
<li><a href="/assets/photos/street-laundry.jpg" data-sw-zoom><img src="/assets/photos/street-laundry.jpg" alt="Washing hung on lines across a street between red houses" width="1600" height="1067" loading="lazy"></a></li>
<li><a href="/assets/photos/canal-town.jpg" data-sw-zoom><img src="/assets/photos/canal-town.jpg" alt="A canal with small boats moored under old gabled houses" width="1600" height="1067" loading="lazy"></a></li>
</ul>
<figcaption>Three streets from the same morning's walk.</figcaption>
</figure>
:::

For a few pictures that belong together and are worth seeing at once: one place, one afternoon, the steps of one job. With more than four, or when each deserves the whole width, use a [carousel](/components/carousel/).

```html
<figure class="sw-gallery sw-gallery-3">
  <ul>
    <li><a href="alley-large.jpg" data-sw-zoom><img src="alley.jpg" alt="A narrow cobbled alley" width="1600" height="1067"></a></li>
    <li>…</li>
    <li>…</li>
  </ul>
  <figcaption>Three streets from the same morning's walk.</figcaption>
</figure>
```

## How many, and what shape

The class says how many stand in a row when there is room. On a phone a gallery is always two across, so nothing gets too small to read. Every picture is cropped to the same shape, so the rows are level whatever the files are.

::: example two
<div><figure class="sw-gallery"><ul>
<li><img src="/assets/photos/desk-cafe.jpg" alt="A laptop on a wooden table in a cafe with white tiled walls" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/desk-minimal.jpg" alt="A closed laptop with a pair of glasses and a mouse on a wooden desk" width="1600" height="1067" loading="lazy"></li>
</ul></figure><p class="sw-small"><b>sw-gallery.</b> Two, which needs no other class. Three by two unless told otherwise</p></div>
<div><figure class="sw-gallery sw-gallery-4"><ul>
<li><img src="/assets/photos/coffee-brew.jpg" alt="Water poured from a kettle into a glass coffee maker" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/desk-coffee.jpg" alt="A laptop, a notebook, a phone and a cup of coffee on a wooden desk" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/desk-hands.jpg" alt="Someone typing on a laptop at a wooden table, seen over the shoulder" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/desk-notebook.jpg" alt="A laptop, an open notebook and a small camera on a wooden table, from above" width="1600" height="1067" loading="lazy"></li>
</ul></figure><p class="sw-small"><b>sw-gallery-4.</b> Four across is the most. <code>sw-gallery-3</code> is three</p></div>
<div><figure class="sw-gallery sw-gallery-3 sw-gallery-square"><ul>
<li><img src="/assets/photos/film-camera.jpg" alt="An old rangefinder camera resting on piano keys" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/hands-camera.jpg" alt="Two hands holding a compact camera" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/camera-street.jpg" alt="Someone looking down into a twin-lens camera held at the waist, in black and white" width="1600" height="1067" loading="lazy"></li>
</ul></figure><p class="sw-small"><b>sw-gallery-square.</b> Every picture square, for things that must look level</p></div>
<div><figure class="sw-gallery sw-gallery-3 sw-gallery-tall"><ul>
<li><img src="/assets/photos/alley.jpg" alt="A narrow cobbled alley between an ochre wall and a red one" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/street-laundry.jpg" alt="Washing hung on lines across a street between red houses" width="1600" height="1067" loading="lazy"></li>
<li><img src="/assets/photos/harbour-boat.jpg" alt="A wooden sailing boat moored in a harbour" width="1600" height="1067" loading="lazy"></li>
</ul></figure><p class="sw-small"><b>sw-gallery-tall.</b> Every picture upright, for streets, doors and people</p></div>
:::

## One leads

With three pictures, `sw-gallery-lead` gives the first the left half and stands the other two beside it. Use it when one picture is the point and the others are detail.

::: example
<figure class="sw-gallery sw-gallery-lead" style="width:min(100%,40rem)">
<ul>
<li><a href="/assets/photos/santorini.jpg" data-sw-zoom><img src="/assets/photos/santorini.jpg" alt="White houses and a windmill on a hillside above the sea" width="1600" height="1067" loading="lazy"></a></li>
<li><a href="/assets/photos/coast-cliffs.jpg" data-sw-zoom><img src="/assets/photos/coast-cliffs.jpg" alt="Green cliffs falling to the sea in evening light" width="1600" height="1067" loading="lazy"></a></li>
<li><a href="/assets/photos/city-sunset.jpg" data-sw-zoom><img src="/assets/photos/city-sunset.jpg" alt="A city of towers beside the water, seen from above at sunset" width="1600" height="1067" loading="lazy"></a></li>
</ul>
<figcaption>The village first, then the two views from the road out of it.</figcaption>
</figure>
:::

## In a post

Between two paragraphs of a trip, as wide as the words. Wrap each picture in a link to its large file and add `data-sw-zoom`: with the script, a press opens the [lightbox](/components/lightbox/) and the arrow keys move through every picture in the same gallery. Without it, each link opens its file.

::: example column
<div class="sw-prose ds-fit-lg ds-fit-mid">
<h3>Day two: the old town on foot</h3>
<p>The streets behind the harbour are too narrow for a car, so the washing goes across them and the deliveries go by hand.</p>
<figure class="sw-gallery sw-gallery-3">
<ul>
<li><a href="/assets/photos/alley.jpg" data-sw-zoom><img src="/assets/photos/alley.jpg" alt="A narrow cobbled alley between an ochre wall and a red one" width="1600" height="1067" loading="lazy"></a></li>
<li><a href="/assets/photos/street-laundry.jpg" data-sw-zoom><img src="/assets/photos/street-laundry.jpg" alt="Washing hung on lines across a street between red houses" width="1600" height="1067" loading="lazy"></a></li>
<li><a href="/assets/photos/canal-town.jpg" data-sw-zoom><img src="/assets/photos/canal-town.jpg" alt="A canal with small boats moored under old gabled houses" width="1600" height="1067" loading="lazy"></a></li>
</ul>
<figcaption>Uphill most of the way, and worth it at the top.</figcaption>
</figure>
<p>By noon the shutters close and the town is quiet until four.</p>
</div>
:::

## Rules

::: do
<figure class="sw-gallery" style="width:100%"><ul><li><img src="/assets/photos/valley.jpg" alt="A river valley with pines and granite cliffs" width="1600" height="1067" loading="lazy"></li><li><img src="/assets/photos/mountain-road.jpg" alt="A road curving round a cliff above a green valley" width="1600" height="1067" loading="lazy"></li></ul></figure>
---
One shape, one gap, level rows.
:::
::: dont
<div style="display:flex;gap:.5rem;align-items:flex-start;width:100%"><img src="/assets/photos/valley.jpg" alt="" width="1600" height="1067" loading="lazy" style="width:38%;aspect-ratio:1;object-fit:cover;border-radius:50%"><img src="/assets/photos/mountain-road.jpg" alt="" width="1600" height="1067" loading="lazy" style="width:58%;aspect-ratio:16/7;object-fit:cover;rotate:-2deg"></div>
---
A different shape for each, a circle, a tilt. The arrangement becomes the subject and the pictures stop being looked at.
:::

- One caption for the gallery, as a sentence. It says what the pictures have in common.
- Each picture still has its own `alt`. The caption is not a substitute for it.
- If each picture needs its own line, they are separate [figures](/components/figure/), one under another.
- Pictures that each lead to their own page are [cards](/components/card/).

## Accessibility

- The pictures sit in a list, so a screen reader says how many there are.
- Each picture that opens is a link. They are reached in order with the keyboard and each keeps the ring.
- Four across is the most. Smaller than that and a picture is a texture, not something to look at.

## Related

[Figure](/components/figure/), [Carousel](/components/carousel/), [Lightbox](/components/lightbox/), [A trip](/patterns/trip/).
