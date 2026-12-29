---
title: Thumbnails
summary: The photograph is the thumbnail, and nothing is laid over it. So the work is in choosing it and cropping it, and in looking at it at the sizes it is really seen.
group: Whole frames
order: 90
css: thumb
icon: image
---

::: example flush
<div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, close" loading="lazy" style="--sw-v-thumb-at: 64% 34%; --sw-v-thumb-zoom: 1.45"></div></div>
:::

**The photograph is the thumbnail.** One picture, filling the frame, with nothing on it. A thumbnail is seen for less than a second, at the size of a matchbox, beside a dozen others. What stops a thumb is a face, or a thing, large and clear. Words do not: the title is already printed next to every thumbnail, in type the viewer can read.

```html
<div class="sw-v-frame">
  <div class="sw-v-thumb">
    <img class="sw-v-thumb-pic" src="shot.jpg" alt="">
  </div>
</div>
```

## Nothing over it, nothing cut out of it

::: do
<div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, close" loading="lazy" style="--sw-v-thumb-at: 64% 34%; --sw-v-thumb-zoom: 1.45"></div></div>
---
The picture, whole, with nothing on it.
:::
::: dont
<div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/hero.jpg" alt="A picture with large words laid across it" loading="lazy"><b class="sw-v-thumb-title" style="position:absolute;left:4%;right:4%;bottom:6%;z-index:1;color:var(--sw-on-media)">You will not believe what this cost</b></div></div>
---
Words across the face, and a promise the video cannot keep.
:::
::: dont
<div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A picture with a ring drawn round part of it" loading="lazy"><i style="position:absolute;left:52%;top:14%;width:26%;aspect-ratio:1;z-index:1;border:calc(0.6 * var(--sw-v)) solid var(--sw-on-media);border-radius:50%"></i></div></div>
---
A ring, an arrow, an outline or a sticker. If the picture needs pointing at, it is the wrong picture.
:::

::: art thumb-cutout thumb-collage

And no mark in the corner. The channel's name and picture are beside the thumbnail already.

## Choosing the picture

::: do
{{art thumb-large}}
---
One subject, large: a third of the frame or more, with something quiet behind it.
:::
::: dont
{{art thumb-lost}}
---
A subject you have to look for. Crop in.
:::
::: dont
{{art thumb-fight}}
---
A face and a thing the same size, fighting.
:::

- **One subject.** A face or a thing, not both fighting.
- **Large.** The subject fills a third of the frame or more. If you have to look for it, crop in.
- **Off centre.** A face on one of the thirds, looking into the room that is left. Dead centre reads as a passport photograph.
- **Looking somewhere.** At the camera, or at the thing the video is about.
- **Light on the subject, quiet behind it.** Busy backgrounds turn to noise when the picture is small.
- **Taken for the purpose.** Take a photograph while the light is set up, before you record. A frame pulled from the video is nearly always soft, and mid-blink.

## The crop

Most pictures are taken too wide. The crop is how a weak picture becomes a strong one, so it is two numbers on the picture and not a new file: the point that stays where it is, and how close to come to it.

::: dont
<div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person on a city street, as the picture was taken" loading="lazy"></div></div>
---
As it was taken. The face is a sixth of the frame and the street is the subject.
:::
::: do
<div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, close" loading="lazy" style="--sw-v-thumb-at: 64% 34%; --sw-v-thumb-zoom: 1.45"></div></div>
---
Closer, the face on the right-hand third, looking into the street. `--sw-v-thumb-at: 64% 34%` and `--sw-v-thumb-zoom: 1.45`.
:::
::: dont
<div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/photos/city-bench.jpg" alt="A wide street with a small figure on a bench" loading="lazy"></div></div>
---
A person you have to look for. At the size of a matchbox there is nobody in this picture.
:::
::: do
<div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/photos/city-bench.jpg" alt="The same picture cropped to the figure on the bench" loading="lazy" style="--sw-v-thumb-at: 56% 50%; --sw-v-thumb-zoom: 2.2"></div></div>
---
The same file, cropped to the bench. One subject, and now it is a picture of somebody.
:::
::: dont
<div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/hero.jpg" alt="A person in the middle of a pink room" loading="lazy"></div></div>
---
Dead centre, with a wardrobe on one side and a light on the other pulling at the eye.
:::
::: do
<div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/hero.jpg" alt="The same person, closer and off centre" loading="lazy" style="--sw-v-thumb-at: 60% 30%; --sw-v-thumb-zoom: 1.5"></div></div>
---
Closer and off centre. The wardrobe has gone and the light is the only other thing left.
:::

```html
<img class="sw-v-thumb-pic" src="shot.jpg" alt=""
     style="--sw-v-thumb-at: 64% 34%; --sw-v-thumb-zoom: 1.45">
```

| | |
| --- | --- |
| `--sw-v-thumb-at` | The point of the picture that stays where it is, across then down. Put it on the nearer eye of a face |
| `--sw-v-thumb-zoom` | How close to come. 1 is the picture as it was taken, 2 is twice as close |
| How far | Until the subject fills a third of the frame. Past about 2.5 a picture from a phone goes soft |

The picture you upload has to be the cropped one. Make the file from the frame, as below, and the crop is in it.

## At the sizes it is seen

Nobody sees a thumbnail at the size you made it. Look at the same picture at each of these before you publish. The platform prints the length of the video over the low right corner of all of them.

::: example nocode
<div class="ds-v-seen">
<div style="--ds-v-w:17rem"><div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, close" loading="lazy" style="--sw-v-thumb-at: 64% 34%; --sw-v-thumb-zoom: 1.45"><span class="sw-v-thumb-time">12:04</span></div></div><p class="sw-small"><b>Large.</b> The first row of a home page, on a desk</p></div>
<div style="--ds-v-w:11.5rem"><div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, close" loading="lazy" style="--sw-v-thumb-at: 64% 34%; --sw-v-thumb-zoom: 1.45"><span class="sw-v-thumb-time">12:04</span></div></div><p class="sw-small"><b>On a phone.</b> A feed, most of the width of the hand</p></div>
<div style="--ds-v-w:8rem"><div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, close" loading="lazy" style="--sw-v-thumb-at: 64% 34%; --sw-v-thumb-zoom: 1.45"><span class="sw-v-thumb-time">12:04</span></div></div><p class="sw-small"><b>In a list.</b> Beside the video that is playing</p></div>
<div style="--ds-v-w:5.5rem"><div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, close" loading="lazy" style="--sw-v-thumb-at: 64% 34%; --sw-v-thumb-zoom: 1.45"><span class="sw-v-thumb-time">12:04</span></div></div><p class="sw-small"><b>Small.</b> A search, a notification, the end of another video</p></div>
</div>
:::

The smallest of them is under a hundred pixels across. Whatever can still be made out there is the thumbnail. The rest is decoration.

### Keep the corner quiet

The length sits on the low right corner, on a dark plate, at every size. Keep the subject out of that corner, and anything bright or sharp too: a plate over a face is the first thing the eye goes to.

::: do
<div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, close" loading="lazy" style="--sw-v-thumb-at: 64% 34%; --sw-v-thumb-zoom: 1.45"><i class="sw-v-thumb-quiet"></i><span class="sw-v-thumb-time">12:04</span></div></div>
---
The dashed corner is what to keep clear. Here it holds a jacket and a car, and loses nothing.
:::
::: dont
<div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A crop that puts the face in the low right corner" loading="lazy" style="--sw-v-thumb-at: 42% 0%; --sw-v-thumb-zoom: 1.8"><i class="sw-v-thumb-quiet"></i><span class="sw-v-thumb-time">12:04</span></div></div>
---
The same picture, cropped so that the face lands in the corner. The plate is on the chin.
:::

`sw-v-thumb-time` and `sw-v-thumb-quiet` are for checking only. Take both out before you make the file: the platform draws the real one.

### Light that survives

Small, a picture is mostly its light and dark. Take the colour out and squint. If the subject is still the first thing you see, the picture will survive at any size.

::: example nocode
<div class="ds-v-seen ds-v-seen-same">
<div style="--ds-v-w:10rem"><div class="sw-v-frame" style="filter:grayscale(1)"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, close" loading="lazy" style="--sw-v-thumb-at: 64% 34%; --sw-v-thumb-zoom: 1.45"></div></div><p class="sw-small"><b>It survives.</b> A dark head against a pale sky</p></div>
<div style="--ds-v-w:10rem"><div class="sw-v-frame" style="filter:grayscale(1)"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/photos/desk-minimal.jpg" alt="A laptop and glasses on a desk, in grey" loading="lazy"></div></div><p class="sw-small"><b>It survives.</b> Dark glasses on a pale laptop</p></div>
<div style="--ds-v-w:10rem"><div class="sw-v-frame" style="filter:grayscale(1)"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/photos/desk-notebook.jpg" alt="A desk covered in things, in grey" loading="lazy"></div></div><p class="sw-small"><b>It does not.</b> Ten things of the same grey</p></div>
<div style="--ds-v-w:10rem"><div class="sw-v-frame" style="filter:grayscale(1)"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/photos/canal-evening.jpg" alt="A canal at dusk, in grey" loading="lazy"></div></div><p class="sw-small"><b>It does not.</b> The colour was the picture</p></div>
</div>
:::

## A series, through the photograph alone

A series belongs together when its pictures do. Take every thumbnail of it the same way: the same distance, the same light, the same height of the camera. Side by side on a channel page they read as a set before anything is read, and nothing has to be added to any of them.

::: do
<div class="ds-v-set"><div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/photos/alley.jpg" alt="A narrow street between old houses" loading="lazy"></div></div><div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/photos/street-laundry.jpg" alt="A street with washing hung across it" loading="lazy"></div></div><div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/photos/canal-town.jpg" alt="Old houses along a canal" loading="lazy"></div></div></div>
---
One old town, walked at the same height, in the same daylight. Three parts of one thing.
:::
::: dont
<div class="ds-v-set"><div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/photos/alley.jpg" alt="A narrow street between old houses" loading="lazy"></div></div><div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/photos/desk-coffee.jpg" alt="A laptop on a wooden desk" loading="lazy"></div></div><div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/photos/film-camera.jpg" alt="An old camera, close" loading="lazy"></div></div></div>
---
A street, a desk and a camera. Three good pictures, and three different channels.
:::

- **The same distance.** If part one is a face from the chest up, so is part six.
- **The same light.** One window, one time of day, or one lamp. Not a different room each time.
- **The same place for the subject.** On the left third in all of them, or on the right in all of them.
- **One thing changes.** Which street it is, what is on the desk, who is in the chair.

When the pictures cannot be taken that way, a number can do it: see the strip under the picture, below.

## When words are wanted

Sometimes the picture cannot say it alone: a part in a series shot in different places, a before and an after, a subject that looks like every other desk. Then the words get a ground of their own, in the page's colour, **beside** the picture or **under** it. The picture stays whole.

::: example grid nocode
<div><div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-side">
<img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street" loading="lazy">
<div class="sw-v-thumb-words"><span class="sw-v-thumb-kicker">A week in</span><b class="sw-v-thumb-title">What I would change</b></div>
</div></div><p class="sw-small"><b>Words beside.</b> The picture takes two thirds. Three words at most, large: <code>sw-v-thumb-side</code></p></div>
<div><div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-under">
<img class="sw-v-thumb-pic" src="/assets/photos/coast-cliffs.jpg" alt="A coast road above the sea" loading="lazy">
<div class="sw-v-thumb-words"><b class="sw-v-thumb-title">The road down to the water</b></div>
</div></div><p class="sw-small"><b>Words under.</b> The whole width for the picture, and a strip under it like the caption under a print. One line: <code>sw-v-thumb-under</code></p></div>
<div><div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-under">
<div class="sw-v-thumb-pair"><img class="sw-v-thumb-pic" src="/assets/photos/desk-notebook.jpg" alt="A desk covered in notebooks and cables" loading="lazy"><img class="sw-v-thumb-pic" src="/assets/photos/desk-minimal.jpg" alt="A clear desk with a laptop and glasses" loading="lazy"></div>
<div class="sw-v-thumb-words"><b class="sw-v-thumb-title">Before and after</b></div>
</div></div><p class="sw-small"><b>Two pictures.</b> A before and an after, or this against that, with a strip of the page between them: <code>sw-v-thumb-pair</code></p></div>
:::

A series shot in different places keeps **one layout**, and a number in the square says which part this is.

::: example grid nocode
<div><div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-under">
<img class="sw-v-thumb-pic" src="/assets/photos/alley.jpg" alt="A narrow street between old houses" loading="lazy">
<div class="sw-v-thumb-words"><span class="sw-v-thumb-no">1</span><b class="sw-v-thumb-title">The alley</b></div>
</div></div></div>
<div><div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-under">
<img class="sw-v-thumb-pic" src="/assets/photos/coast-cliffs.jpg" alt="A coast road above the sea" loading="lazy">
<div class="sw-v-thumb-words"><span class="sw-v-thumb-no">2</span><b class="sw-v-thumb-title">The coast road</b></div>
</div></div></div>
<div><div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-under">
<img class="sw-v-thumb-pic" src="/assets/photos/mountain-road.jpg" alt="A road through mountains" loading="lazy">
<div class="sw-v-thumb-words"><span class="sw-v-thumb-no">3</span><b class="sw-v-thumb-title">The pass</b></div>
</div></div></div>
:::

### The words

| The title under the video | The words on the thumbnail |
| --- | --- |
| A flat in two weeks | What I would change |
| The first month, in receipts | Before and after |

- Three words is good. Five is the most.
- Not the title again. The title says what the video is, the thumbnail says why it matters.
- Sentence case. No capitals for emphasis, no exclamation marks, no question that the title already asks.
- No numbers you cannot stand behind.

The ground under the words follows the theme. A thumbnail is a picture and will not change with the viewer's settings, so choose one and fix it with `data-sw-theme` on the thumbnail. Most video pages are dark, so the light ground is the one that stands out there.

## The cover of a short

A short is upright, and so is its cover: one photograph, nine by sixteen, with nothing on it. Where covers are shown in a grid they are cut down to their middle, so the subject goes in the middle and stays inside the dashed lines.

::: example grid nocode
<div><div class="sw-v-frame sw-v-frame-tall" style="max-width:13rem;margin-inline:auto"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses, upright" loading="lazy" style="--sw-v-thumb-at: 62% 40%"></div></div><p class="sw-small"><b>The cover.</b> The same rules, turned upright: one subject, large, light on it</p></div>
<div><div class="sw-v-frame sw-v-frame-tall" style="max-width:13rem;margin-inline:auto"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="The same cover with its middle square marked" loading="lazy" style="--sw-v-thumb-at: 62% 40%"><i class="sw-v-thumb-crop"></i></div></div><p class="sw-small"><b>Its middle.</b> <code>sw-v-thumb-crop</code> marks the square that is left in a grid. The eyes and the mouth are inside it</p></div>
<div><div class="sw-v-frame sw-v-frame-tall" style="max-width:13rem;margin-inline:auto"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/photos/alley.jpg" alt="A narrow street, upright, with its middle marked" loading="lazy"><i class="sw-v-thumb-crop" style="--sw-v-thumb-crop: 4 / 5"></i></div></div><p class="sw-small"><b>Four by five.</b> <code>--sw-v-thumb-crop: 4 / 5</code> for a grid that cuts less. Check the place you post to</p></div>
:::

A cover is chosen from a frame of the short, or uploaded, depending on the app. Either way it is a photograph: choose the frame the way you would choose a thumbnail.

## Making the file

Make the thumbnail first, before the video: it is the first frame anybody sees.

| | A video | A short |
| --- | --- | --- |
| Size | 1280 by 720 pixels | 1080 by 1920 pixels |
| Shape | Sixteen by nine | Nine by sixteen |
| Weight | Under 2 MB | Under 2 MB |
| Kind | JPG for a photograph. PNG only if there is flat colour that JPG smears | The same |

Everything in the frame is measured in the frame's own unit, so a frame 1280 pixels wide is the finished thumbnail. Open the frame on its own at that width and save a picture of it. The crop is in the picture you save.

## Rules

- One picture, or two side by side. Never a collage.
- A photograph is never cut to a shape and never has its background taken out.
- No words over the picture. No arrow, circle, outline or sticker.
- No filter that changes what the thing looked like.
- The thumbnail shows something that is in the video.
- A crop comes closer. It never stretches a picture or turns it.
- The checking pieces, the length and the dashed lines, are never in the file you upload.
