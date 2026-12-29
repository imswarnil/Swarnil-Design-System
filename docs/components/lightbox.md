---
title: Lightbox
summary: A picture opened as large as the window allows, on the page's own colour, with its caption under it.
group: Media
order: 132
css: lightbox
icon: expand
---

::: example flush nocode
<div class="ds-lightbox">
<figure class="sw-lightbox-figure"><img class="sw-ratio-16x9" src="/assets/photos/valley.jpg" alt="A river valley with pines on both banks and granite cliffs behind" width="1600" height="1067"><figcaption>The river at the bottom of the valley, early, before anyone else was on the path.</figcaption></figure>
<span class="sw-lightbox-close">{{icon close}}</span>
</div>
:::

That is a drawing of one open, held still. Press a picture below for the real thing.

::: example
<figure class="sw-figure" style="width:min(100%,24rem)">
<a href="/assets/photos/valley.jpg" data-sw-zoom><img class="sw-ratio-3x2" src="/assets/photos/valley.jpg" alt="A river valley with pines on both banks and granite cliffs behind" width="1600" height="1067" loading="lazy"></a>
<figcaption>The river at the bottom of the valley, early, before anyone else was on the path.</figcaption>
</figure>
:::

There is nothing to build. Wrap the picture in a link to its large file and add `data-sw-zoom`. The script makes one lightbox for the whole page the first time a picture asks. Without the script, the link opens the large file in the browser.

## What it looks like open

::: anatomy flush
<div class="ds-lightbox ds-lightbox-many">
<figure class="sw-lightbox-figure"><img class="sw-ratio-16x9" src="/assets/photos/hands-camera.jpg" alt="Two hands holding a compact camera" width="1600" height="1067" loading="lazy"><figcaption style="width:fit-content">Small enough to be carried every day.</figcaption></figure>
<span class="sw-lightbox-before">{{icon left}}</span><span class="sw-lightbox-next">{{icon right}}</span>
<span class="sw-lightbox-close">{{icon close}}</span>
<span class="sw-lightbox-count" style="width:fit-content;margin-inline:auto">2 / 3</span>
</div>
---
.sw-lightbox-figure > img | The picture | In the middle of the window, on the page's own colour. As large as the window allows and never larger than its file | top
.sw-lightbox-figure > figcaption | The caption | Small print under it, centred, because here it is alone with the picture | right
.sw-lightbox-close | The cross | The one button, on the soft ground. The picture and everything round it close the lightbox too | left
.sw-lightbox-next | Before and next | Only when the picture is one of a set. The left and right arrow keys do the same | left
.sw-lightbox-count | The count | `2 / 3`, only for a set | right
:::

## Several pictures

Pictures in the same [gallery](/components/gallery/) or [carousel](/components/carousel/) open as a set. Going past the last comes back to the first.

::: example
<figure class="sw-gallery sw-gallery-3" style="width:100%">
<ul>
<li><a href="/assets/photos/film-camera.jpg" data-sw-zoom data-sw-caption="The one that still has a roll in it."><img src="/assets/photos/film-camera.jpg" alt="An old rangefinder camera resting on piano keys" width="1600" height="1067" loading="lazy"></a></li>
<li><a href="/assets/photos/hands-camera.jpg" data-sw-zoom data-sw-caption="Small enough to be carried every day, which is the only reason it gets used."><img src="/assets/photos/hands-camera.jpg" alt="Two hands holding a compact camera" width="1600" height="1067" loading="lazy"></a></li>
<li><a href="/assets/photos/camera-street.jpg" data-sw-zoom data-sw-caption="Looking down into it means nobody notices a picture being taken."><img src="/assets/photos/camera-street.jpg" alt="Someone looking down into a twin-lens camera held at the waist, in black and white" width="1600" height="1067" loading="lazy"></a></li>
</ul>
<figcaption>Three cameras. Press one, then use the arrow keys.</figcaption>
</figure>
:::

| To do this | Write this |
| --- | --- |
| Open one picture | `data-sw-zoom` on a link to its large file |
| Give a picture its own words | `data-sw-caption` on the link. Without it the caption is the figure's own `figcaption`, and failing that the picture's `alt` |
| Make a set of pictures that are not in a gallery | `data-sw-zoom-group` on something that holds them all |

```html
<a href="valley-large.jpg" data-sw-zoom>
	<img src="valley.jpg" alt="A river valley with pines on both banks" width="1600" height="1067">
</a>
```

## Opening and closing

- It opens by clearing and coming up to its size over `--sw-time-3`, and closes the same way back. The browser animates both ends itself, so closing never waits on a script.
- Ask for less motion and it is simply there, then simply gone.
- It closes on Escape, on the cross, and on a press anywhere. Focus goes back to the picture it was opened from.

## Rules

::: do
<div class="ds-lightbox" style="padding-inline:2.75rem"><figure class="sw-lightbox-figure"><img class="sw-ratio-16x9" src="/assets/photos/coast-cliffs.jpg" alt="Green cliffs falling to the sea in evening light" width="1600" height="1067" loading="lazy"><figcaption>The coast road, before sunset.</figcaption></figure><span class="sw-lightbox-close" style="top:0;right:0">{{icon close}}</span></div>
---
The picture, its caption, a cross. The page's colour behind.
:::
::: dont
<div style="position:relative;width:100%;padding:2.25rem .75rem 2.75rem;border-radius:.5rem;background:#000;color:#fff"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1067" loading="lazy" style="width:100%;aspect-ratio:16/9;object-fit:cover"><span style="position:absolute;inset:.5rem .5rem auto auto;display:flex;gap:.625rem">{{icon search 16}}{{icon share 16}}{{icon expand 16}}{{icon close 16}}</span><span style="position:absolute;inset:auto .75rem .5rem .75rem;display:flex;gap:.25rem"><i style="flex:1;height:1.5rem;background:#555"></i><i style="flex:1;height:1.5rem;background:#fff"></i><i style="flex:1;height:1.5rem;background:#555"></i><i style="flex:1;height:1.5rem;background:#555"></i></span></div>
---
A black screen, a toolbar of zoom, share and full screen, a strip of thumbnails. It is a picture, opened. Anyone who wants the file has the link it came from.
:::

- Do not open a picture that is already as large as its file.
- It is for pictures only. A window with words, choices or a form in it is a [dialog](/components/dialog/).
- The caption is the sentence the picture had in the page. It is not rewritten for the lightbox.
- The buttons are named "Close", "The picture before" and "The next picture".

## Accessibility

- It is a real `<dialog>` opened as a modal, so the keyboard stays inside it and Escape closes it.
- The large picture carries the same `alt` as the small one.
- The count is a live region: moving to the next picture is said aloud.
- It is never the only way to see a picture. The page already shows it.

## Related

[Figure](/components/figure/), [Gallery](/components/gallery/), [Carousel](/components/carousel/), [Dialog](/components/dialog/).
