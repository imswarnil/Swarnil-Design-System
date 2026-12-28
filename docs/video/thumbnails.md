---
title: Thumbnails
summary: The photograph is the thumbnail. Nothing is laid over it. When words are wanted they stand beside the picture or under it.
group: Whole frames
order: 90
css: thumb
icon: image
---

::: example flush
<div class="sw-v-frame">
<div class="sw-v-thumb">
<img class="sw-v-thumb-pic" src="/assets/owner/hero.jpg" alt="A person talking to the camera in a room lit pink" loading="lazy">
</div>
</div>
:::

## The picture does the work

A thumbnail is seen for less than a second, at the size of a matchbox, beside a dozen others. What stops a thumb is a face, or a thing, large and clear. Words do not. The title is already printed next to every thumbnail, in type the viewer can read.

So the rule is short: **the photograph is the thumbnail.** One picture, filling the frame, with nothing on it.

- No words over the picture.
- No arrow, circle, outline or sticker.
- No face cut out and pasted onto another ground.
- No mark in the corner. The channel's name is beside it already.

```html
<div class="sw-v-frame">
  <div class="sw-v-thumb">
    <img class="sw-v-thumb-pic" src="shot.jpg" alt="">
  </div>
</div>
```

## Choosing the picture

- **One subject.** A face or a thing, not both fighting.
- **Large.** The subject fills a third of the frame or more. If you have to look for it, crop in.
- **Looking somewhere.** A face looking at the camera, or at the thing the video is about.
- **Light on the subject, quiet behind it.** Busy backgrounds turn to noise when the picture is small.
- **Taken for the purpose.** Take a photograph while you record. A frame pulled from the video is nearly always soft, and mid-blink.

Then look at it small. That is the only test that counts.

::: example 
<div class="sw-v-frame" style="max-width:10.5rem">
<div class="sw-v-thumb">
<img class="sw-v-thumb-pic" src="/assets/owner/hero.jpg" alt="The same picture, small" loading="lazy">
</div>
</div>
<div class="sw-v-frame" style="max-width:10.5rem">
<div class="sw-v-thumb">
<img class="sw-v-thumb-pic" src="/assets/photos/camera-street.jpg" alt="Hands holding an old camera, small" loading="lazy">
</div>
</div>
<div class="sw-v-frame" style="max-width:10.5rem">
<div class="sw-v-thumb">
<img class="sw-v-thumb-pic" src="/assets/photos/coast-cliffs.jpg" alt="A coast road above the sea, small" loading="lazy">
</div>
</div>
<div class="sw-v-frame" style="max-width:10.5rem">
<div class="sw-v-thumb">
<img class="sw-v-thumb-pic" src="/assets/photos/desk-minimal.jpg" alt="A laptop and glasses on a desk, small" loading="lazy">
</div>
</div>
:::

## When words are wanted

Sometimes the picture cannot say it alone: a part in a series, a before and an after, a subject that looks like every other desk. Then the words get a ground of their own, in the page's colour, **beside** the picture or **under** it. The picture stays whole.

### Words beside

The picture takes two thirds of the frame. Three words at most, large.

::: example flush
<div class="sw-v-frame">
<div class="sw-v-thumb sw-v-thumb-side">
<img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street" loading="lazy">
<div class="sw-v-thumb-words"><span class="sw-v-thumb-kicker">A week in</span><b class="sw-v-thumb-title">What I would change</b></div>
</div>
</div>
:::

### Words under

The whole width for the picture, and a strip under it like the caption under a print. One line.

::: example flush
<div class="sw-v-frame">
<div class="sw-v-thumb sw-v-thumb-under">
<img class="sw-v-thumb-pic" src="/assets/photos/coast-cliffs.jpg" alt="A coast road above the sea" loading="lazy">
<div class="sw-v-thumb-words"><b class="sw-v-thumb-title">The road down to the water</b></div>
</div>
</div>
:::

### Two pictures

A before and an after, or this against that. The two share the height with a strip of the page between them, and the words go under.

::: example flush
<div class="sw-v-frame">
<div class="sw-v-thumb sw-v-thumb-under">
<div class="sw-v-thumb-pair"><img class="sw-v-thumb-pic" src="/assets/photos/desk-notebook.jpg" alt="A desk covered in notebooks and cables" loading="lazy"><img class="sw-v-thumb-pic" src="/assets/photos/desk-minimal.jpg" alt="A clear desk with a laptop and glasses" loading="lazy"></div>
<div class="sw-v-thumb-words"><b class="sw-v-thumb-title">Before and after</b></div>
</div>
</div>
:::

## A series

A series keeps **one layout**, and a small number in the square says which part this is. Side by side on a channel page they read as a set, and a viewer who liked part one can find part two without reading anything.

::: example 
<div class="sw-v-frame" style="max-width:22rem">
<div class="sw-v-thumb sw-v-thumb-under">
<img class="sw-v-thumb-pic" src="/assets/photos/desk-hands.jpg" alt="Hands typing on a laptop" loading="lazy">
<div class="sw-v-thumb-words"><span class="sw-v-thumb-no">1</span><b class="sw-v-thumb-title">Why it broke</b></div>
</div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<div class="sw-v-thumb sw-v-thumb-under">
<img class="sw-v-thumb-pic" src="/assets/photos/desk-notebook.jpg" alt="A desk with notebooks" loading="lazy">
<div class="sw-v-thumb-words"><span class="sw-v-thumb-no">2</span><b class="sw-v-thumb-title">The fix</b></div>
</div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<div class="sw-v-thumb sw-v-thumb-under">
<img class="sw-v-thumb-pic" src="/assets/photos/desk-minimal.jpg" alt="A clear desk" loading="lazy">
<div class="sw-v-thumb-words"><span class="sw-v-thumb-no">3</span><b class="sw-v-thumb-title">What I would change</b></div>
</div>
</div>
:::

Change the picture and the words. Keep everything else: the layout, the size of the type, where the number sits.

## The words

- Three words is good. Five is the most.
- Not the title again. The title is printed beside the thumbnail. Say the other half: the title says what the video is, the thumbnail says why it matters.
- Sentence case. No capitals for emphasis, no exclamation marks, no question that the title already asks.
- No numbers you cannot stand behind.

## Light and dark

The ground under the words follows the theme. For a thumbnail choose one and fix it with `data-sw-theme`, because a thumbnail is a picture and will not change with the viewer's settings.

::: example 
<div class="sw-v-frame" style="max-width:22rem">
<div class="sw-v-thumb sw-v-thumb-side">
<img class="sw-v-thumb-pic" src="/assets/photos/camera-street.jpg" alt="Hands holding an old camera" loading="lazy">
<div class="sw-v-thumb-words"><b class="sw-v-thumb-title">Slow on purpose</b></div>
</div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<div class="sw-v-thumb sw-v-thumb-side" data-sw-theme="dark">
<img class="sw-v-thumb-pic" src="/assets/photos/camera-street.jpg" alt="Hands holding an old camera" loading="lazy">
<div class="sw-v-thumb-words"><b class="sw-v-thumb-title">Slow on purpose</b></div>
</div>
</div>
:::

Most video pages are dark, so the light ground is the one that stands out there.

## Making the file

| | |
| --- | --- |
| Size | 1280 by 720 pixels |
| Shape | Sixteen by nine |
| Weight | Under 2 MB |
| Kind | JPG for a photograph. PNG only if there is flat colour that JPG smears |

Everything in the frame is measured in the frame's own unit, so a frame 1280 pixels wide is the finished thumbnail. Open the frame on its own at that width and save a picture of it.

A short takes its thumbnail from a frame of the video. Choose the frame; there is nothing to design.

## Rules

::: do
<div class="sw-v-frame">
<div class="sw-v-thumb">
<img class="sw-v-thumb-pic" src="/assets/owner/hero.jpg" alt="A person talking to the camera" loading="lazy">
</div>
</div>
---
The picture, whole, with nothing on it.
:::
::: dont
<div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/hero.jpg" alt="The same picture with large words laid across it" loading="lazy"><b class="sw-v-thumb-title" style="position:absolute;left:4%;right:4%;bottom:6%;color:var(--sw-on-media)">You will not believe what this cost</b></div></div>
---
Words across the face, and a promise the video cannot keep.
:::
::: do
<div class="sw-v-frame">
<div class="sw-v-thumb sw-v-thumb-side">
<img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person on a city street" loading="lazy">
<div class="sw-v-thumb-words"><b class="sw-v-thumb-title">What I would change</b></div>
</div>
</div>
---
Words on their own ground, beside the picture.
:::
::: dont
<div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="The same picture with a ring drawn round part of it" loading="lazy"><i style="position:absolute;left:52%;top:14%;width:26%;aspect-ratio:1;border:calc(0.6 * var(--sw-v)) solid var(--sw-on-media);border-radius:50%"></i></div></div>
---
A ring drawn round something. If the picture needs pointing at, it is the wrong picture.
:::

- One picture, or two side by side. Never a collage.
- A photograph is never cut to a shape and never has its background taken out.
- No filter that changes what the thing looked like.
- The thumbnail shows something that is in the video.
