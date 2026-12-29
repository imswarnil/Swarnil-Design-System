---
title: Pictures
summary: A photograph is the most colourful thing on the page. It is shown whole, at one of four shapes, with nothing laid over it.
group: The look
order: 60
icon: image
---

Everything that surrounds a picture is grey, so the picture is not competing with anything. It is shown whole, in its own colours, at a shape the system knows, and it is left alone.

::: example column
<img src="/assets/photos/valley.jpg" alt="A river running between tall pines, with a granite cliff behind them" width="1600" height="1067" class="sw-round" style="aspect-ratio: 16 / 9; object-fit: cover; width: 100%">
:::

## Four shapes

::: example nocode
<div class="ds-spec-row">
<figure><img src="/assets/photos/mountain-road.jpg" alt="A road curving along a cliff above a green valley" width="1600" height="1067" class="sw-round" style="aspect-ratio: 16 / 9; object-fit: cover; width: 15rem" loading="lazy"><figcaption>16 by 9</figcaption></figure>
<figure><img src="/assets/photos/alley.jpg" alt="A narrow cobbled alley between two ochre walls" width="1600" height="1067" class="sw-round" style="aspect-ratio: 9 / 16; object-fit: cover; width: 6rem" loading="lazy"><figcaption>9 by 16</figcaption></figure>
<figure><img src="/assets/owner/me.jpg" alt="A portrait of the author" width="480" height="480" class="sw-round" style="aspect-ratio: 1; object-fit: cover; width: 6rem" loading="lazy"><figcaption>1 by 1</figcaption></figure>
<figure><img src="/assets/photos/street-laundry.jpg" alt="Washing strung between two houses across a quiet street" width="1600" height="1067" class="sw-round" style="aspect-ratio: 3 / 2; object-fit: cover; width: 13rem" loading="lazy"><figcaption>3 by 2</figcaption></figure>
</div>
:::

| Shape | What it is for |
| --- | --- |
| 16 by 9 | A video, the cover of a post, a card. The shape of most screens |
| 9 by 16 | A short. The shape of a phone held upright |
| 1 by 1 | A face, and a small picture in a row |
| 3 by 2 | A photograph shown as a photograph: a gallery, a trip. The shape most cameras take |

A list uses one shape. Six cards at 16 by 9 are a shelf. Six cards at six shapes are a pile. There is no fifth shape: a picture that is none of these, such as a very wide banner, is cropped to the nearest one.

## Cut, never stretched

::: do
<img src="/assets/photos/alley.jpg" alt="A narrow cobbled alley between two ochre walls" width="1600" height="1067" class="sw-round" style="aspect-ratio: 16 / 9; object-fit: cover; width: 100%" loading="lazy">
---
`object-fit: cover`. The picture fills the shape, and what does not fit is cut off evenly.
:::
::: dont
<img src="/assets/photos/alley.jpg" alt="The same alley, squeezed flat to fit a wide shape" width="1600" height="1067" class="sw-round" style="aspect-ratio: 16 / 5; object-fit: fill; width: 100%" loading="lazy">
---
Squeezed to fit. Everything in it is now the wrong shape.
:::

```html
<img src="/assets/photos/mountain-road.jpg" alt="A road curving along a cliff above a green valley"
     width="1600" height="1067" style="aspect-ratio: 16 / 9; object-fit: cover">
```

Because the cut is even, pick pictures whose subject is near the middle. When it is not, `object-position` moves the cut: `object-position: top` keeps a face that sits high in the frame. The [Figure](/components/figure/) part has a class for each of the four shapes, so a page does not write the ratio by hand.

## Corners

| Where the picture is | Corner |
| --- | --- |
| In a card, a row, or running text | `--sw-radius-2` |
| Large: opened in a window, or the one picture at the top of a page | `--sw-radius-3` |
| Running from edge to edge of the window | None |

A face is round, and it is the only round picture there is: that is how you can tell a person from a post. See [Face](/components/face/).

## Captions

A caption goes under the picture, in small print, and says what the picture alone cannot: where this is, when, what to look at. It does not repeat the title of the page.

::: example column
<figure style="display: grid; gap: .5rem; max-width: 30rem; margin-inline: auto"><img src="/assets/photos/canal-evening.jpg" alt="A canal between two rows of old houses at dusk, with the street lamps coming on" width="1600" height="1067" class="sw-round" style="aspect-ratio: 3 / 2; object-fit: cover; width: 100%" loading="lazy"><figcaption class="sw-small">The canal at about six, a few minutes after the lamps came on.</figcaption></figure>
:::

Use a real `<figure>` and `<figcaption>`, so the two are tied together for someone who cannot see either.

## Words on a picture

Words go **under** a picture or **beside** it. They go **on** one only when that is the whole point of the block: the cover of a section, a still from a video with a line from it.

::: example flush
<div style="display: grid; align-content: end; width: 100%; aspect-ratio: 16 / 9; padding: 1.5rem; background: linear-gradient(to top, var(--sw-scrim), transparent 60%), url(/assets/photos/coast-cliffs.jpg) center / cover" role="img" aria-label="A green cliff dropping into a calm sea under a wide sky"><p style="font-size: 1.375rem; font-weight: 700; color: var(--sw-on-media)">The coast road, end to end</p><p style="font-size: .9375rem; color: var(--sw-on-media-2)">Four days, one small car</p></div>
:::

- **The words are white.** They use `--sw-on-media`, never `--sw-ink`, because ink turns white in the dark theme and black on a dark photograph cannot be read.
- **The picture is darkened where the words are**, along its lower edge, with `--sw-scrim`. The rest of it is left as it was.
- **The words sit low on the left.** One line and a smaller one under it. Not a paragraph.

::: tokens on-pictures

## Left alone

Nothing is laid over a photograph, cut out of it, or done to its colours.

::: do
<img src="/assets/photos/harbour-boat.jpg" alt="A wooden sailing boat tied up in a harbour" width="1600" height="1067" class="sw-round" style="aspect-ratio: 16 / 9; object-fit: cover; width: 100%" loading="lazy">
---
The photograph, whole, with the system's corners.
:::
::: dont
<img src="/assets/photos/harbour-boat.jpg" alt="A wooden sailing boat tied up in a harbour, cut to a circle" width="1600" height="1067" style="aspect-ratio: 1; object-fit: cover; width: 9rem; border-radius: 50%" loading="lazy">
---
A circle mask. Most of the picture is thrown away to make a shape.
:::

::: do
<figure style="display: grid; gap: .5rem; width: 100%"><img src="/assets/photos/santorini.jpg" alt="White houses and a windmill on a hillside above the sea" width="1600" height="990" class="sw-round" style="aspect-ratio: 16 / 9; object-fit: cover; width: 100%" loading="lazy"><figcaption class="sw-small">Day three. The windmill is a house now.</figcaption></figure>
---
What you want to say about it goes underneath.
:::
::: dont
<div style="position: relative; width: 100%"><img src="/assets/photos/santorini.jpg" alt="White houses and a windmill on a hillside above the sea, with a label covering part of it" width="1600" height="990" class="sw-round" style="aspect-ratio: 16 / 9; object-fit: cover; width: 100%" loading="lazy"><span style="position: absolute; left: .75rem; top: .75rem; padding: .375rem .75rem; border-radius: .5rem; background: var(--sw-bg); font-size: .8125rem; font-weight: 600">Day three</span></div>
---
A plate over the picture. It covers part of the thing you came to show.
:::

::: do
<img src="/assets/photos/coffee-brew.jpg" alt="Hot water being poured from a kettle over a paper coffee filter" width="1600" height="1067" class="sw-round" style="aspect-ratio: 16 / 9; object-fit: cover; width: 100%" loading="lazy">
---
In its own colours. The page is grey so that this does not have to be.
:::
::: dont
<img src="/assets/photos/coffee-brew.jpg" alt="The same picture of coffee being poured, drained of its colour" width="1600" height="1067" class="sw-round" style="aspect-ratio: 16 / 9; object-fit: cover; width: 100%; filter: grayscale(1) contrast(1.1)" loading="lazy">
---
Drained to grey to "match the page". The greys are there to stay out of the way of the colour, not to replace it.
:::

The same goes for the things a stage cannot show: no person cut out of their background and set on a flat colour, no shape poking out from behind a picture, no frame drawn round one. And a thumbnail is a photograph. It is not a poster made of words.

## What a picture says to someone who cannot see it

Every picture has an `alt`. Write it the way you would describe the picture to a friend on the phone: one sentence, what is in it, nothing about it being a picture.

::: do
`alt="A canal between two rows of old houses at dusk"`

What is in it, in one plain sentence.
:::
::: dont
`alt="Image"`, `alt="canal-evening.jpg"`, `alt="Picture of a beautiful canal"`

Nothing, a file name, or an opinion with "picture of" in front of it.
:::

When the picture is a link, say where the link goes. When the same thing is already said in words right beside it, such as a face next to its owner's name, the picture is decoration and gets `alt=""` so that the name is not read twice.

## So the page does not jump

- **Always give `width` and `height`.** They are the picture's real size in pixels, and they let the browser keep the right room for it before it arrives. Without them the text jumps down when the picture lands.
- **`loading="lazy"`** on every picture below the first screen. Never on the first one, which should arrive as soon as it can.
- **A file no larger than it needs to be.** The page is 76rem wide, so a picture is never shown wider than that. Twice that many pixels is enough for a sharp screen.

## A video is a picture that moves

Everything above holds for a video: the same four shapes, the same corners, nothing laid over it but its own controls. Give it a `poster`, which is a picture and follows these rules too. A video that starts by itself is muted, short, and stops when it is out of view. See [Player](/components/player/).

## The pictures on this site

The photographs in these examples are stock, from Unsplash, used under its licence. Who took each one is listed in [the credits file](/assets/photos/credits.json). The portrait is the author's own.

## Rules

- A picture is one of four shapes: 16 by 9, 9 by 16, 1 by 1, 3 by 2.
- Cut to its shape, never stretched.
- Nothing over it. No plate, no label, no badge, no shape, no icon. The one exception is white words on a darkened lower edge, when that is what the block is for.
- No circle masks on anything but a person's face.
- No cut-outs, no tints, no filters, except the one [look](/video/grade/) a whole site wears.
- Every picture has `alt`, `width` and `height`.
