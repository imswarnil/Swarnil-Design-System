---
title: Colour grading
summary: One look for every picture and every video. A class for a page and a file for an editor, both made from the same few numbers.
group: Making one
order: 18
css: grade
icon: sliders
---

Everything round a picture is grey, so the picture is the colour. A channel looks like one channel when every picture has had the same last step. This is that step: four looks, and you pick one.

::: example column nocode
<div class="ds-v2-looks">
<figure class="sw-figure"><img class="sw-ratio-1x1" src="/assets/owner/talk.jpg" alt="The author on a street in daylight, a tram stop and pale buildings behind him" width="1280" height="720" style="object-position:58% 40%"><figcaption><b>As it came</b>No class</figcaption></figure>
<figure class="sw-figure"><img class="sw-ratio-1x1 sw-grade-base" src="/assets/owner/talk.jpg" alt="" width="1280" height="720" style="object-position:58% 40%"><figcaption><b>Base</b><code>sw-grade-base</code></figcaption></figure>
<figure class="sw-figure"><img class="sw-ratio-1x1 sw-grade-warm" src="/assets/owner/talk.jpg" alt="" width="1280" height="720" style="object-position:58% 40%"><figcaption><b>Warm</b><code>sw-grade-warm</code></figcaption></figure>
<figure class="sw-figure"><img class="sw-ratio-1x1 sw-grade-cool" src="/assets/owner/talk.jpg" alt="" width="1280" height="720" style="object-position:58% 40%"><figcaption><b>Cool</b><code>sw-grade-cool</code></figcaption></figure>
<figure class="sw-figure"><img class="sw-ratio-1x1 sw-grade-mono" src="/assets/owner/talk.jpg" alt="" width="1280" height="720" style="object-position:58% 40%"><figcaption><b>Mono</b><code>sw-grade-mono</code></figcaption></figure>
</div>
:::

## Six pictures, one look

Six photographs, in six kinds of light. Pick a look and they move together. Pick **None** to see them as they came.

::: example column nocode
<div class="ds-v2-pick">
<div class="sw-choice sw-choice-full" role="radiogroup" aria-label="Look">
<label><input type="radio" name="v2-look" value="none"><span>None</span></label>
<label><input type="radio" name="v2-look" value="base"><span>Base</span></label>
<label><input type="radio" name="v2-look" value="warm" checked><span>Warm</span></label>
<label><input type="radio" name="v2-look" value="cool"><span>Cool</span></label>
<label><input type="radio" name="v2-look" value="mono"><span>Mono</span></label>
</div>
<div class="ds-v2-strip" data-v2="none"><img class="sw-ratio-3x2" src="/assets/owner/talk.jpg" alt="The author on a street in daylight" width="1280" height="720" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/coast-cliffs.jpg" alt="A green cliff dropping into a calm sea under a wide sky" width="1600" height="1068" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/desk-coffee.jpg" alt="A laptop, a notebook and a cup of coffee on a wooden table" width="1600" height="1067" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/street-laundry.jpg" alt="Washing strung between two houses across a quiet street" width="1600" height="1067" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/mountain-road.jpg" alt="A road curving along a cliff above a green valley" width="1600" height="1067" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/coffee-brew.jpg" alt="Hot water being poured from a kettle over a paper coffee filter" width="1600" height="1067" loading="lazy"></div>
<div class="ds-v2-strip sw-grade-base" data-v2="base"><img class="sw-ratio-3x2" src="/assets/owner/talk.jpg" alt="The author on a street in daylight" width="1280" height="720" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/coast-cliffs.jpg" alt="A green cliff dropping into a calm sea under a wide sky" width="1600" height="1068" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/desk-coffee.jpg" alt="A laptop, a notebook and a cup of coffee on a wooden table" width="1600" height="1067" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/street-laundry.jpg" alt="Washing strung between two houses across a quiet street" width="1600" height="1067" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/mountain-road.jpg" alt="A road curving along a cliff above a green valley" width="1600" height="1067" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/coffee-brew.jpg" alt="Hot water being poured from a kettle over a paper coffee filter" width="1600" height="1067" loading="lazy"></div>
<div class="ds-v2-strip sw-grade-warm" data-v2="warm"><img class="sw-ratio-3x2" src="/assets/owner/talk.jpg" alt="The author on a street in daylight" width="1280" height="720" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/coast-cliffs.jpg" alt="A green cliff dropping into a calm sea under a wide sky" width="1600" height="1068" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/desk-coffee.jpg" alt="A laptop, a notebook and a cup of coffee on a wooden table" width="1600" height="1067" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/street-laundry.jpg" alt="Washing strung between two houses across a quiet street" width="1600" height="1067" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/mountain-road.jpg" alt="A road curving along a cliff above a green valley" width="1600" height="1067" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/coffee-brew.jpg" alt="Hot water being poured from a kettle over a paper coffee filter" width="1600" height="1067" loading="lazy"></div>
<div class="ds-v2-strip sw-grade-cool" data-v2="cool"><img class="sw-ratio-3x2" src="/assets/owner/talk.jpg" alt="The author on a street in daylight" width="1280" height="720" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/coast-cliffs.jpg" alt="A green cliff dropping into a calm sea under a wide sky" width="1600" height="1068" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/desk-coffee.jpg" alt="A laptop, a notebook and a cup of coffee on a wooden table" width="1600" height="1067" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/street-laundry.jpg" alt="Washing strung between two houses across a quiet street" width="1600" height="1067" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/mountain-road.jpg" alt="A road curving along a cliff above a green valley" width="1600" height="1067" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/coffee-brew.jpg" alt="Hot water being poured from a kettle over a paper coffee filter" width="1600" height="1067" loading="lazy"></div>
<div class="ds-v2-strip sw-grade-mono" data-v2="mono"><img class="sw-ratio-3x2" src="/assets/owner/talk.jpg" alt="The author on a street in daylight" width="1280" height="720" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/coast-cliffs.jpg" alt="A green cliff dropping into a calm sea under a wide sky" width="1600" height="1068" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/desk-coffee.jpg" alt="A laptop, a notebook and a cup of coffee on a wooden table" width="1600" height="1067" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/street-laundry.jpg" alt="Washing strung between two houses across a quiet street" width="1600" height="1067" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/mountain-road.jpg" alt="A road curving along a cliff above a green valley" width="1600" height="1067" loading="lazy"><img class="sw-ratio-3x2" src="/assets/photos/coffee-brew.jpg" alt="Hot water being poured from a kettle over a paper coffee filter" width="1600" height="1067" loading="lazy"></div>
<p data-v2="none"><b>None.</b> Six pictures that have nothing to do with each other.</p>
<p data-v2="base"><b>Base.</b> A little more contrast, a little less colour. Nothing is tinted. Start here, and stay here if nothing argues for another.</p>
<p data-v2="warm"><b>Warm.</b> The base, with the light pulled toward a lamp. For a room, a desk, a face indoors.</p>
<p data-v2="cool"><b>Cool.</b> The base, with the shadows pulled toward blue. For daylight outdoors: a street, a coast, an overcast sky.</p>
<p data-v2="mono"><b>Mono.</b> Black and white, with a firmer contrast. For a video or a series that is black and white from its first frame to its last.</p>
</div>
:::

A look is gentle on purpose. It does not repair a picture, and it does not make six strangers into one photographer. It gives all of them the same last step, and over a year of videos that is what reads as one hand.

## On a page

Put the class on the thing that holds the pictures, once: the page, a post, a gallery. Every `<img>` and `<video>` inside wears the look. Nothing else does: the words, the bars and the grounds stay the seven greys.

```html
<body class="sw-grade-warm">
  <img src="street.jpg" alt="A street in daylight">
  <img class="sw-grade-none" src="screen.png" alt="The settings window">
</body>
```

The first picture is warm. The second is left alone.

The class also works on one picture: `<img class="sw-grade-warm">`. `sw-grade-none` takes the look off a single picture that should not have it: a screenshot, a diagram, a still that was already graded in the edit. A picture set as a CSS background is not reached, and neither is a video inside an `<iframe>`: that one was graded before it was uploaded.

## In a frame

In a frame the class is `sw-v-grade-` and the name, on the frame. The picture is graded. The bar over it is not: its white is still the page's white.

::: example flush
<div class="sw-v-frame sw-v-grade-warm">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
:::

That is the order in an edit as well.

::: art grade-order

## The four looks, as numbers

Each look is a short list of steps, done in order. A step is one of the filter functions a browser already has, because the arithmetic of each is written down exactly: a slope and an offset, or a small matrix. The same list gives the class and the file.

::: art grade-base grade-warm grade-cool grade-mono

| Look | The steps, in order | A mid grey, 128, becomes |
| --- | --- | --- |
| Base | `contrast(1.1) saturate(0.9)` | 128, 128, 128 |
| Warm | `sepia(0.2) contrast(1.1) saturate(1.12)` | 138, 134, 125 |
| Cool | `invert(1) sepia(0.2) invert(1) contrast(1.06) saturate(1.12)` | 118, 123, 131 |
| Mono | `grayscale(1) contrast(1.15)` | 128, 128, 128 |

Black stays black and white stays white in all four. Cool is the warm step done to the negative of the picture, which is why it lands in the shadows and comes out blue. The numbers live in one file, `site/grade.mjs`, and a test fails if the stylesheet or this table stops agreeing with it.

## The files

One file for each look, in the `.cube` format every editor reads: 33 points a side, 35,937 colours in and the same number out.

::: example column nocode
<ul class="sw-rows" style="width:min(100%,34rem);margin-inline:auto">
<li><a class="sw-row" href="/luts/swarnil-base.cube" download><span class="sw-tile">{{icon download}}</span><span class="sw-row-text"><span class="sw-row-name">swarnil-base.cube</span><span class="sw-row-line">Base. More contrast, less colour, no tint.</span></span><span class="sw-row-end">1 MB</span></a></li>
<li><a class="sw-row" href="/luts/swarnil-warm.cube" download><span class="sw-tile">{{icon download}}</span><span class="sw-row-text"><span class="sw-row-name">swarnil-warm.cube</span><span class="sw-row-line">Warm. For a room, a desk, a face indoors.</span></span><span class="sw-row-end">1 MB</span></a></li>
<li><a class="sw-row" href="/luts/swarnil-cool.cube" download><span class="sw-tile">{{icon download}}</span><span class="sw-row-text"><span class="sw-row-name">swarnil-cool.cube</span><span class="sw-row-line">Cool. For daylight outdoors.</span></span><span class="sw-row-end">1 MB</span></a></li>
<li><a class="sw-row" href="/luts/swarnil-mono.cube" download><span class="sw-tile">{{icon download}}</span><span class="sw-row-text"><span class="sw-row-name">swarnil-mono.cube</span><span class="sw-row-line">Mono. Black and white.</span></span><span class="sw-row-end">1 MB</span></a></li>
</ul>
:::

::: art grade-same

### Loading one

- **DaVinci Resolve.** Open Project Settings, then Color Management, and press Open LUT Folder. Copy the file in and press Update Lists. On the Color page, right click a node and choose it under LUT. Put it on a node of the whole timeline, after the nodes that correct each clip.
- **Premiere Pro.** Put an adjustment layer over the whole sequence, under the titles. In Lumetri Color, open Creative, and under Look choose Browse. The Intensity slider under it stays at 100.
- **Final Cut Pro.** In the Effects browser, under Color, drag Custom LUT onto a clip. In the inspector, choose the file under LUT, with Rec. 709 as both the input and the output. Copy the effect to the other clips.
- **OBS.** Right click the camera, choose Filters, and under Effect Filters add Apply LUT. Browse to the file and leave Amount at 1.

::: note What a file like this can and cannot do
It is a gentle last step for a picture that is already right: exposed properly, with white looking white, in the ordinary colour of a finished video (Rec. 709) or a photograph (sRGB). It does not convert footage shot in a camera's log profile: convert that first, with the camera maker's own file, and correct each shot. Then lay the look over all of it. If a shot looks wrong under the look, the shot needs correcting, not the look.
:::

## The class and the file agree

The file is not a copy made by eye. The class and the file come from the same list, and each was checked against it: the class on 6,376 known colours, the file on 24,352.

| What was checked | Largest difference, out of 255 |
| --- | --- |
| The class on a page, photographed in Chrome and read back | 1, on one colour in one look. Every other colour came back exact |
| A colour that falls between the 33 points of the file, filled in with straight lines the way an editor fills it | 2, and only where a step clips to black or to white. Everywhere else it is exact |

One or two parts in 255 cannot be seen.

## Rules

::: do
<div class="ds-v2-three sw-grade-warm"><img class="sw-ratio-16x9" src="/assets/owner/talk.jpg" alt="The author on a street" width="1280" height="720" loading="lazy"><img class="sw-ratio-16x9" src="/assets/photos/desk-coffee.jpg" alt="A laptop and a cup of coffee on a wooden table" width="1600" height="1067" loading="lazy"><img class="sw-ratio-16x9" src="/assets/photos/coast-cliffs.jpg" alt="A green cliff above the sea" width="1600" height="1068" loading="lazy"></div>
---
One look for the channel. Three videos, months apart, and the same last step on each.
:::
::: dont
<div class="ds-v2-three"><img class="sw-ratio-16x9 sw-grade-mono" src="/assets/owner/talk.jpg" alt="The author on a street, in black and white" width="1280" height="720" loading="lazy"><img class="sw-ratio-16x9 sw-grade-warm" src="/assets/photos/desk-coffee.jpg" alt="A laptop and a cup of coffee, warm" width="1600" height="1067" loading="lazy"><img class="sw-ratio-16x9 sw-grade-cool" src="/assets/photos/coast-cliffs.jpg" alt="A green cliff above the sea, cool" width="1600" height="1068" loading="lazy"></div>
---
A different look for each video. Now they are three channels.
:::
::: do
<img class="ds-v2-one sw-ratio-16x9 sw-grade-warm" src="/assets/owner/talk.jpg" alt="The author's face in daylight, in the warm look" width="1280" height="720" loading="lazy" style="object-position:58% 30%">
---
Skin still looks like skin. Look at a face first, and at everything else after.
:::
::: dont
<img class="ds-v2-one sw-ratio-16x9" src="/assets/owner/talk.jpg" alt="The same face pushed far toward orange" width="1280" height="720" loading="lazy" style="object-position:58% 30%;filter:sepia(0.75) saturate(1.9) contrast(1.25)">
---
A look pushed until it shows. The sky is gone and the face is the colour of the wall.
:::
::: do
<img class="ds-v2-one sw-ratio-16x9 sw-grade-warm" src="/assets/photos/desk-coffee.jpg" alt="A laptop and a cup of coffee on a wooden table, well lit, in the warm look" width="1600" height="1067" loading="lazy">
---
Corrected first, then the look.
:::
::: dont
<img class="ds-v2-one sw-ratio-16x9" src="/assets/photos/desk-coffee.jpg" alt="The same table, far too dark, in the warm look" width="1600" height="1067" loading="lazy" style="filter:brightness(0.5) contrast(0.8) sepia(0.2) contrast(1.1) saturate(1.12)">
---
The look on a shot that was never corrected. It was too dark, and now it is too dark and warm.
:::

- One look, chosen once. Changing it is a new season, not a new video.
- The look goes under the words. A lower third laid under it takes the tint, and its grey stops matching the page.
- A still taken from a graded video already has the look. Give it `sw-grade-none` on a page, or it is graded twice.
- Mono is a decision about a whole video. It is not a way to make a photograph match the page: [the page is grey so that the picture does not have to be](/foundations/pictures/).

## Related

- [Light and the room](/video/light/): a look cannot add light that was not there.
- [Thumbnails](/video/thumbnails/): the thumbnail is a still from the video, so it has the look already.
- [Pictures](/foundations/pictures/): what else is, and is not, done to a photograph.
