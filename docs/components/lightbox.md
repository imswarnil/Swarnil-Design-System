---
title: Lightbox
summary: A picture opened as large as the window allows, on the page's own colour, with its caption under it.
group: Media
order: 132
css: lightbox
icon: expand
---

Press the picture.

::: example
<figure class="sw-figure" style="width:min(100%,24rem)">
<a href="/assets/photos/valley.jpg" data-sw-zoom><img class="sw-ratio-3x2" src="/assets/photos/valley.jpg" alt="A river valley with pines on both banks and granite cliffs behind" width="1600" height="1067"></a>
<figcaption>The river at the bottom of the valley, early, before anyone else was on the path.</figcaption>
</figure>
:::

## When to use it

- When a picture has more in it than the column can show: a wide view, a screenshot with small text, a map.
- For the pictures of a [gallery](/components/gallery/) or a [carousel](/components/carousel/), so they can be gone through one at a time at full size.

Do not open a picture that is already as large as its file. And it is for pictures only. A window with words, choices or a form in it is a [dialog](/components/dialog/).

## How to ask for it

There is nothing to build. Wrap the picture in a link to its large file and add `data-sw-zoom`. The script makes one lightbox for the whole page the first time a picture asks.

```html
<a href="valley-large.jpg" data-sw-zoom>
	<img src="valley.jpg" alt="A river valley with pines on both banks" width="1600" height="1067">
</a>
```

Without the script, the link opens the large file in the browser. Nothing is lost but the surroundings.

The caption is the figure's own `<figcaption>` when the picture is alone in its figure. To give one picture its own words, put them in `data-sw-caption`. With neither, the caption is the picture's `alt`.

## Several pictures

Pictures in the same gallery or carousel open as a set. Two buttons appear at the sides, a count at the foot, and the left and right arrow keys move between them. Going past the last comes back to the first.

To make a set out of pictures that are not in a gallery, put `data-sw-zoom-group` on something that holds them all.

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

## What it looks like open

The picture stands in the middle of the window on the page's own colour, white in light and near black in dark, with nothing round it. It is as large as the window allows and never larger than its file. The caption is small print under it, centred, because here it is alone with the picture.

There is one button, a cross at the top right, on the soft ground. It is there for people who look for one. The picture and everything round it close the lightbox too.

::: do
The picture, its caption, a cross. The page's colour behind.
:::
::: dont
A toolbar of zoom, rotate, download and share, a strip of thumbnails, a slideshow timer. It is a picture, opened. Anyone who wants the file has the link it came from.
:::

## Opening and closing

It opens by clearing and coming up to its size over `--sw-time-3`, and closes the same way back. The browser animates both ends itself, so closing never waits on a script. Ask for less motion and it is simply there, then simply gone.

It closes on Escape, on the cross, and on a press anywhere. Focus goes back to the picture it was opened from.

## Words

- The caption is the sentence the picture had in the page. It is not rewritten for the lightbox.
- The buttons are named "Close", "The picture before" and "The next picture".
- The count is `2 / 3`.

## Accessibility

- It is a real `<dialog>` opened as a modal, so the keyboard stays inside it and Escape closes it.
- The large picture carries the same `alt` as the small one.
- The count is a live region: moving to the next picture is said aloud.
- It is never the only way to see a picture. The page already shows it.
