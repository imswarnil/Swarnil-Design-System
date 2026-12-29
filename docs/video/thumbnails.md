---
title: Thumbnails
summary: The photograph is still the thumbnail. A word may stand in it, behind its subject, with the subject cut out in front. The rest is choosing the picture, cropping it, and looking at it at the sizes it is really seen.
group: Whole frames
order: 90
css: thumb
icon: image
---

::: example flush
<div class="sw-v-frame"><div class="sw-v-thumb" style="--sw-v-thumb-at: 0% 0%; --sw-v-thumb-zoom: 1.3; --sw-v-thumb-x: 33%; --sw-v-thumb-y: 20%; --sw-v-thumb-size: 14"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, the word Budapest in the sky behind his head" loading="lazy"><b class="sw-v-thumb-word">Budapest</b><img class="sw-v-thumb-cut" src="/assets/owner/talk-cut.webp" alt="" loading="lazy"></div></div>
:::

**The photograph is the thumbnail.** One picture, filling the frame. A thumbnail is seen for less than a second, at the size of a matchbox, beside a dozen others, and what stops a thumb is a face or a thing, large and clear. **A word may stand in the picture, behind its subject**: one to three words, large, with the subject cut out of the same photograph and laid back over it. Nothing else goes on the picture.

## Three layers

::: raw
<figure class="ds-ex"><div class="ds-stage"><div class="ds-t-layers">
<div class="ds-t-apart">
<div class="sw-v-frame"><div class="sw-v-thumb" style="--sw-v-thumb-at: 0% 0%; --sw-v-thumb-zoom: 1.3"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street" loading="lazy"></div></div>
<div class="sw-v-frame sw-v-frame-clear"><div class="sw-v-thumb" style="--sw-v-thumb-x: 33%; --sw-v-thumb-y: 20%; --sw-v-thumb-size: 14"><b class="sw-v-thumb-word">Budapest</b></div></div>
<div class="sw-v-frame sw-v-frame-clear"><div class="sw-v-thumb" style="--sw-v-thumb-at: 0% 0%; --sw-v-thumb-zoom: 1.3"><img class="sw-v-thumb-cut" src="/assets/owner/talk-cut.webp" alt="The same person with everything behind him taken away" loading="lazy"></div></div>
<b>1</b><b>2</b><b>3</b>
</div>
<span class="sw-choice" role="radiogroup" aria-label="The three layers"><label><input type="radio" name="ds-t-layers" value="apart" checked><span>Apart</span></label><label><input type="radio" name="ds-t-layers" value="together"><span>Together</span></label></span>
<ol class="ds-t-key">
<li><b>The photograph</b><span><code>sw-v-thumb-pic</code>, whole, filling the frame</span></li>
<li><b>The word</b><span><code>sw-v-thumb-word</code>, in the heavy face, white or ink</span></li>
<li><b>The subject, cut out</b><span><code>sw-v-thumb-cut</code>: the same photograph with everything else see-through</span></li>
</ol>
</div></div></figure>
:::

The third layer is the first one again, the same size and the same crop, so it lands exactly on itself and the join cannot be seen. The word is between the two. The subject covers part of it, and the eye reads that as depth: the word is in the street, not on the screen.

```html
<div class="sw-v-frame">
  <div class="sw-v-thumb" style="--sw-v-thumb-x: 33%; --sw-v-thumb-y: 20%; --sw-v-thumb-size: 14">
    <img class="sw-v-thumb-pic" src="street.jpg" alt="A person in sunglasses on a city street">
    <b class="sw-v-thumb-word">Budapest</b>
    <img class="sw-v-thumb-cut" src="street-cut.webp" alt="">
  </div>
</div>
```

| On the thumbnail | What it sets |
| --- | --- |
| `--sw-v-thumb-x`, `--sw-v-thumb-y` | Where the middle of the word is, across and down. 50% and 32% if you say nothing |
| `--sw-v-thumb-size` | How large the word is, in hundredths of the frame's width. 20 if you say nothing |
| `--sw-v-thumb-at`, `--sw-v-thumb-zoom` | [The crop](#the-crop). Written on the thumbnail, it reaches the photograph and its cut-out alike, so the two cannot part |
| `--sw-v-thumb-move` | A push across and down, for a cut-out that stands on a plain ground |
| `sw-v-thumb-pale` | Beside `sw-v-thumb`: the word in ink, for a pale picture |

## Eight more ways

Each one is a single idea, and each is a file you could upload. The first way is at the top of this page: one word, behind the head.

::: example two
<div><div class="sw-v-frame"><div class="sw-v-thumb" style="--sw-v-thumb-at: 50% 0%; --sw-v-thumb-x: 25%; --sw-v-thumb-y: 40%; --sw-v-thumb-size: 40"><img class="sw-v-thumb-pic" src="/assets/photos/film-camera.jpg" alt="An old camera, close, with the number 35 behind it" loading="lazy"><b class="sw-v-thumb-word">35</b><img class="sw-v-thumb-cut" src="/assets/photos/film-camera-cut.webp" alt="" loading="lazy"></div></div><p class="sw-small"><b>A number.</b> Two figures say more than a sentence, and the thing covers half of one</p></div>
<div><div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-pale" style="--sw-v-thumb-x: 47%; --sw-v-thumb-y: 40%; --sw-v-thumb-size: 64"><img class="sw-v-thumb-pic" src="/assets/owner/hero.jpg" alt="A person talking in a pink room, the word Live behind him, larger than the frame" loading="lazy"><b class="sw-v-thumb-word">Live</b><img class="sw-v-thumb-cut" src="/assets/owner/hero-cut.webp" alt="" loading="lazy"></div></div><p class="sw-small"><b>Larger than the frame.</b> The frame crops the word, the head covers its middle, and it still reads</p></div>
<div><div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-pale" style="--sw-v-thumb-at: 0% 0%; --sw-v-thumb-zoom: 1.15; --sw-v-thumb-x: 28.5%; --sw-v-thumb-y: 37%; --sw-v-thumb-size: 10.5"><img class="sw-v-thumb-pic" src="/assets/owner/hero.jpg" alt="A person talking in a pink room, two lines of words on the wall beside him" loading="lazy"><b class="sw-v-thumb-word">One light,<br>one room</b><img class="sw-v-thumb-cut" src="/assets/owner/hero-cut.webp" alt="" loading="lazy"></div></div><p class="sw-small"><b>Two short lines, to one side.</b> In the room the picture leaves free, ending behind a shoulder</p></div>
<div><div class="sw-v-frame"><div class="sw-v-thumb" style="--sw-v-thumb-at: 50% 62%; --sw-v-thumb-zoom: 1.08; --sw-v-thumb-x: 24%; --sw-v-thumb-y: 52%; --sw-v-thumb-size: 12.5"><img class="sw-v-thumb-pic" src="/assets/photos/coffee-brew.jpg" alt="Water poured over coffee in a glass brewer, two lines of words beside it" loading="lazy"><b class="sw-v-thumb-word">Four<br>minutes</b><img class="sw-v-thumb-cut" src="/assets/photos/coffee-brew-cut.webp" alt="" loading="lazy"></div></div><p class="sw-small"><b>A thing, not a face.</b> The same idea with whatever the video is about in front</p></div>
<div><div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-grey" style="--sw-v-thumb-at: 50% 100%; --sw-v-thumb-zoom: 0.82; --sw-v-thumb-move: 2.5% 0; --sw-v-thumb-x: 50%; --sw-v-thumb-y: 27%; --sw-v-thumb-size: 25"><b class="sw-v-thumb-word">Ask me</b><img class="sw-v-thumb-cut" src="/assets/owner/hero-cut.webp" alt="A person talking, cut out on a grey ground, the words Ask me behind his head" loading="lazy"></div></div><p class="sw-small"><b>No photograph.</b> The cut-out on one flat grey, and the head in the gap between two words</p></div>
<div><div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-pale" style="--sw-v-thumb-box: 20% 5% -8% 47%; --sw-v-thumb-x: 26%; --sw-v-thumb-y: 60%; --sw-v-thumb-size: 16.5"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person whose head and shoulder stand out past the edge of his own photograph, the words Day one beside him" loading="lazy"><i class="sw-v-thumb-box"></i><b class="sw-v-thumb-word">Day<br>one</b><img class="sw-v-thumb-cut" src="/assets/owner/talk-cut.webp" alt="" loading="lazy"></div></div><p class="sw-small"><b>Out of its own picture.</b> The photograph is kept as a box, and the subject stands past its edge</p></div>
<div><div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-split"><div class="sw-v-thumb-half" style="--sw-v-thumb-at: 86% 100%; --sw-v-thumb-zoom: 0.8; --sw-v-thumb-x: 50%; --sw-v-thumb-y: 21%; --sw-v-thumb-size: 14.5"><b class="sw-v-thumb-word">Shoot</b><img class="sw-v-thumb-cut" src="/assets/photos/film-camera-cut.webp" alt="An old camera on a dark ground" loading="lazy"></div><div class="sw-v-thumb-half" style="--sw-v-thumb-at: 51% 100%; --sw-v-thumb-zoom: 0.66; --sw-v-thumb-move: -2% -9%; --sw-v-thumb-x: 50%; --sw-v-thumb-y: 21%; --sw-v-thumb-size: 14.5"><b class="sw-v-thumb-word">Edit</b><img class="sw-v-thumb-cut" src="/assets/photos/desk-coffee-cut.webp" alt="A laptop on a pale ground" loading="lazy"></div></div></div><p class="sw-small"><b>Two halves.</b> This and that, each with its own word and its own subject</p></div>
<div><div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/reel.jpg" alt="A face in sunglasses, close" loading="lazy"></div></div><p class="sw-small"><b>The photograph alone.</b> Still the default. When the picture says it, add nothing</p></div>
:::

### Out of its own picture

`sw-v-thumb-box` is the part of the photograph that is kept. The rest becomes the ground, and the cut-out is laid over both, so whatever of the subject is outside the box stands past its edge. The four numbers are how far the box is from the top, the right, the bottom and the left of the frame. A number below nought runs the box off that edge, so it has no corner there.

```html
<div class="sw-v-thumb sw-v-thumb-pale" style="--sw-v-thumb-box: 20% 5% -8% 47%">
  <img class="sw-v-thumb-pic" src="street.jpg" alt="">
  <i class="sw-v-thumb-box"></i>
  <b class="sw-v-thumb-word">Day<br>one</b>
  <img class="sw-v-thumb-cut" src="street-cut.webp" alt="">
</div>
```

### Two halves

`sw-v-thumb-split` holds two of `sw-v-thumb-half`. The first is dark and the second pale, and each takes a word and a cut-out, with the same numbers as a whole thumbnail.

```html
<div class="sw-v-thumb sw-v-thumb-split">
  <div class="sw-v-thumb-half" style="--sw-v-thumb-y: 21%; --sw-v-thumb-size: 14.5">
    <b class="sw-v-thumb-word">Shoot</b>
    <img class="sw-v-thumb-cut" src="camera-cut.webp" alt="An old camera">
  </div>
  <div class="sw-v-thumb-half" style="--sw-v-thumb-y: 21%; --sw-v-thumb-size: 14.5">
    <b class="sw-v-thumb-word">Edit</b>
    <img class="sw-v-thumb-cut" src="laptop-cut.webp" alt="A laptop">
  </div>
</div>
```

## No photograph at all

Cut out, a subject can leave its picture. Then the ground is one flat grey, and it is fixed: a thumbnail is a picture, and does not turn with the viewer's light or dark.

::: example grid
<div><div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-pale" style="--sw-v-thumb-at: 50% 100%; --sw-v-thumb-zoom: 0.78; --sw-v-thumb-move: 8.5% 0; --sw-v-thumb-x: 50%; --sw-v-thumb-y: 27%; --sw-v-thumb-size: 30"><b class="sw-v-thumb-word">Hello</b><img class="sw-v-thumb-cut" src="/assets/owner/talk-cut.webp" alt="A person in sunglasses, cut out on a pale ground, the word Hello behind his head" loading="lazy"></div></div><p class="sw-small"><b>Pale.</b> The word in ink: <code>sw-v-thumb-pale</code></p></div>
<div><div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-grey" style="--sw-v-thumb-at: 64% 100%; --sw-v-thumb-zoom: 0.62; --sw-v-thumb-move: 0 4%; --sw-v-thumb-x: 50%; --sw-v-thumb-y: 27%; --sw-v-thumb-size: 26"><b class="sw-v-thumb-word">Analog</b><img class="sw-v-thumb-cut" src="/assets/photos/film-camera-cut.webp" alt="An old camera, cut out on a grey ground, the word Analog behind it" loading="lazy"></div></div><p class="sw-small"><b>Grey.</b> The word in white: <code>sw-v-thumb-grey</code></p></div>
<div><div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-dark" style="--sw-v-thumb-at: 51% 100%; --sw-v-thumb-zoom: 0.7; --sw-v-thumb-move: 2% 14%; --sw-v-thumb-x: 50%; --sw-v-thumb-y: 28%; --sw-v-thumb-size: 31"><b class="sw-v-thumb-word">Setup</b><img class="sw-v-thumb-cut" src="/assets/photos/desk-coffee-cut.webp" alt="A laptop, cut out on a dark ground, the word Setup behind it" loading="lazy"></div></div><p class="sw-small"><b>Dark.</b> The word in white: <code>sw-v-thumb-dark</code></p></div>
:::

A plain ground shows the edge of a cut-out as a photograph never does. Look at it large before you use it.

## At the sizes it is seen

Nobody sees a thumbnail at the size you made it. Look at the same picture at each of these before you publish. The platform prints the length of the video over the low right corner of all of them.

::: example nocode
<div class="ds-v-seen">
<div style="--ds-v-w:17rem"><div class="sw-v-frame"><div class="sw-v-thumb" style="--sw-v-thumb-at: 0% 0%; --sw-v-thumb-zoom: 1.3; --sw-v-thumb-x: 33%; --sw-v-thumb-y: 20%; --sw-v-thumb-size: 14"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, the word Budapest in the sky behind his head" loading="lazy"><b class="sw-v-thumb-word">Budapest</b><img class="sw-v-thumb-cut" src="/assets/owner/talk-cut.webp" alt="" loading="lazy"><span class="sw-v-thumb-time">12:04</span></div></div><p class="sw-small"><b>Large.</b> The first row of a home page, on a desk</p></div>
<div style="--ds-v-w:11.5rem"><div class="sw-v-frame"><div class="sw-v-thumb" style="--sw-v-thumb-at: 0% 0%; --sw-v-thumb-zoom: 1.3; --sw-v-thumb-x: 33%; --sw-v-thumb-y: 20%; --sw-v-thumb-size: 14"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, the word Budapest in the sky behind his head" loading="lazy"><b class="sw-v-thumb-word">Budapest</b><img class="sw-v-thumb-cut" src="/assets/owner/talk-cut.webp" alt="" loading="lazy"><span class="sw-v-thumb-time">12:04</span></div></div><p class="sw-small"><b>On a phone.</b> A feed, most of the width of the hand</p></div>
<div style="--ds-v-w:8rem"><div class="sw-v-frame"><div class="sw-v-thumb" style="--sw-v-thumb-at: 0% 0%; --sw-v-thumb-zoom: 1.3; --sw-v-thumb-x: 33%; --sw-v-thumb-y: 20%; --sw-v-thumb-size: 14"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, the word Budapest in the sky behind his head" loading="lazy"><b class="sw-v-thumb-word">Budapest</b><img class="sw-v-thumb-cut" src="/assets/owner/talk-cut.webp" alt="" loading="lazy"><span class="sw-v-thumb-time">12:04</span></div></div><p class="sw-small"><b>In a list.</b> Beside the video that is playing</p></div>
<div style="--ds-v-w:5.5rem"><div class="sw-v-frame"><div class="sw-v-thumb" style="--sw-v-thumb-at: 0% 0%; --sw-v-thumb-zoom: 1.3; --sw-v-thumb-x: 33%; --sw-v-thumb-y: 20%; --sw-v-thumb-size: 14"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, the word Budapest in the sky behind his head" loading="lazy"><b class="sw-v-thumb-word">Budapest</b><img class="sw-v-thumb-cut" src="/assets/owner/talk-cut.webp" alt="" loading="lazy"><span class="sw-v-thumb-time">12:04</span></div></div><p class="sw-small"><b>Small.</b> A search, a notification, the end of another video</p></div>
</div>
:::

And nobody sees it alone. In a list every other thumbnail is a photograph too, and each has its title printed under it.

::: example nocode
<div class="ds-t-feed">
<div><div class="sw-v-frame"><div class="sw-v-thumb" style="--sw-v-thumb-at: 0% 0%; --sw-v-thumb-zoom: 1.3; --sw-v-thumb-x: 33%; --sw-v-thumb-y: 20%; --sw-v-thumb-size: 14"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, the word Budapest in the sky behind his head" loading="lazy"><b class="sw-v-thumb-word">Budapest</b><img class="sw-v-thumb-cut" src="/assets/owner/talk-cut.webp" alt="" loading="lazy"><span class="sw-v-thumb-time">12:04</span></div></div><p><b>Three days in Budapest</b></p></div>
<div><div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/photos/alley.jpg" alt="A narrow street between old houses" loading="lazy"><span class="sw-v-thumb-time">12:04</span></div></div><p><b>The old town on foot</b></p></div>
<div><div class="sw-v-frame"><div class="sw-v-thumb" style="--sw-v-thumb-at: 50% 0%; --sw-v-thumb-x: 25%; --sw-v-thumb-y: 40%; --sw-v-thumb-size: 40"><img class="sw-v-thumb-pic" src="/assets/photos/film-camera.jpg" alt="An old camera, close, with the number 35 behind it" loading="lazy"><b class="sw-v-thumb-word">35</b><img class="sw-v-thumb-cut" src="/assets/photos/film-camera-cut.webp" alt="" loading="lazy"><span class="sw-v-thumb-time">12:04</span></div></div><p><b>A week with one lens</b></p></div>
<div><div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/photos/coast-cliffs.jpg" alt="A coast road above the sea" loading="lazy"><span class="sw-v-thumb-time">12:04</span></div></div><p><b>The road to the water</b></p></div>
<div><div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-pale" style="--sw-v-thumb-at: 0% 0%; --sw-v-thumb-zoom: 1.15; --sw-v-thumb-x: 28.5%; --sw-v-thumb-y: 37%; --sw-v-thumb-size: 10.5"><img class="sw-v-thumb-pic" src="/assets/owner/hero.jpg" alt="A person talking in a pink room, two lines of words on the wall beside him" loading="lazy"><b class="sw-v-thumb-word">One light,<br>one room</b><img class="sw-v-thumb-cut" src="/assets/owner/hero-cut.webp" alt="" loading="lazy"><span class="sw-v-thumb-time">12:04</span></div></div><p><b>Lighting a small room</b></p></div>
<div><div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/photos/desk-minimal.jpg" alt="A laptop and glasses on a clear desk" loading="lazy"><span class="sw-v-thumb-time">12:04</span></div></div><p><b>A clear desk</b></p></div>
</div>
:::

The smallest of them is under a hundred pixels across. Whatever can still be made out there is the thumbnail. A word that cannot be read at that size is not helping: make it larger, or take it out.

### Keep the corner quiet

The length sits on the low right corner, on a dark plate, at every size. Keep the subject out of that corner, and the word, and anything bright or sharp: a plate over a face is the first thing the eye goes to.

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

## The word

Seven rules, each shown kept and broken.

### Behind, never over

::: do
<div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-pale" style="--sw-v-thumb-x: 47%; --sw-v-thumb-y: 40%; --sw-v-thumb-size: 64"><img class="sw-v-thumb-pic" src="/assets/owner/hero.jpg" alt="A person talking in a pink room, the word Live behind him, larger than the frame" loading="lazy"><b class="sw-v-thumb-word">Live</b><img class="sw-v-thumb-cut" src="/assets/owner/hero-cut.webp" alt="" loading="lazy"></div></div>
---
Behind the subject. The head covers part of the word and the word is still whole in the mind.
:::
::: dont
<div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-pale" style="--sw-v-thumb-x: 47%; --sw-v-thumb-y: 40%; --sw-v-thumb-size: 64"><img class="sw-v-thumb-pic" src="/assets/owner/hero.jpg" alt="A person talking in a pink room, the word Live behind him, larger than the frame" loading="lazy"><b class="sw-v-thumb-word">Live</b></div></div>
---
The same word with nothing in front of it. Now it is laid over a face, which is the one place a word never goes.
:::

### It still reads

::: do
<div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-pale" style="--sw-v-thumb-at: 50% 100%; --sw-v-thumb-zoom: 0.78; --sw-v-thumb-move: 8.5% 0; --sw-v-thumb-x: 50%; --sw-v-thumb-y: 27%; --sw-v-thumb-size: 30"><b class="sw-v-thumb-word">Hello</b><img class="sw-v-thumb-cut" src="/assets/owner/talk-cut.webp" alt="A person in sunglasses, cut out on a pale ground, the word Hello behind his head" loading="lazy"></div></div>
---
The head hides the foot of two letters. Every letter can still be told.
:::
::: dont
<div class="sw-v-frame"><div class="sw-v-thumb" style="--sw-v-thumb-x: 49%; --sw-v-thumb-y: 20%; --sw-v-thumb-size: 23.5"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, the word Budapest in the sky behind his head" loading="lazy"><b class="sw-v-thumb-word">Budapest</b><img class="sw-v-thumb-cut" src="/assets/owner/talk-cut.webp" alt="" loading="lazy"></div></div>
---
The head hides two whole letters. Move the word, make it smaller, or choose another.
:::

### One to three words

::: do
<div class="sw-v-frame"><div class="sw-v-thumb" style="--sw-v-thumb-at: 50% 62%; --sw-v-thumb-zoom: 1.08; --sw-v-thumb-x: 24%; --sw-v-thumb-y: 52%; --sw-v-thumb-size: 12.5"><img class="sw-v-thumb-pic" src="/assets/photos/coffee-brew.jpg" alt="Water poured over coffee in a glass brewer, two lines of words beside it" loading="lazy"><b class="sw-v-thumb-word">Four<br>minutes</b><img class="sw-v-thumb-cut" src="/assets/photos/coffee-brew-cut.webp" alt="" loading="lazy"></div></div>
---
Two words. It can be read in the time a thumb takes to pass.
:::
::: dont
<div class="sw-v-frame"><div class="sw-v-thumb" style="--sw-v-thumb-at: 50% 62%; --sw-v-thumb-zoom: 1.08; --sw-v-thumb-x: 31%; --sw-v-thumb-y: 50%; --sw-v-thumb-size: 5"><img class="sw-v-thumb-pic" src="/assets/photos/coffee-brew.jpg" alt="Water poured over coffee in a glass brewer, two lines of words beside it" loading="lazy"><b class="sw-v-thumb-word">The only way I have<br>found to make a good<br>cup at home in<br>under four minutes</b><img class="sw-v-thumb-cut" src="/assets/photos/coffee-brew-cut.webp" alt="" loading="lazy"></div></div>
---
A sentence. It is the title again, in type nobody can read at the size of a matchbox.
:::

### White or ink, and flat

::: do
<div class="sw-v-frame"><div class="sw-v-thumb" style="--sw-v-thumb-at: 0% 0%; --sw-v-thumb-zoom: 1.3; --sw-v-thumb-x: 33%; --sw-v-thumb-y: 20%; --sw-v-thumb-size: 14"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, the word Budapest in the sky behind his head" loading="lazy"><b class="sw-v-thumb-word">Budapest</b><img class="sw-v-thumb-cut" src="/assets/owner/talk-cut.webp" alt="" loading="lazy"></div></div>
---
The heavy face in white, with nothing done to it. On a pale picture, ink.
:::
::: dont
<div class="sw-v-frame"><div class="sw-v-thumb" style="--sw-v-thumb-at: 0% 0%; --sw-v-thumb-zoom: 1.3; --sw-v-thumb-x: 33%; --sw-v-thumb-y: 20%; --sw-v-thumb-size: 14"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, the word Budapest in the sky behind his head" loading="lazy"><b class="sw-v-thumb-word" style="color:#ffe14d;-webkit-text-stroke:calc(0.45 * var(--sw-v)) #111;paint-order:stroke fill;text-shadow:0 calc(0.7 * var(--sw-v)) calc(1.4 * var(--sw-v)) rgb(0 0 0 / 0.7)">Budapest</b><img class="sw-v-thumb-cut" src="/assets/owner/talk-cut.webp" alt="" loading="lazy"></div></div>
---
A colour, an outline, a shadow, a glow. Each one says the picture could not hold the word.
:::

### A quiet place for it

::: do
<div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-pale" style="--sw-v-thumb-at: 0% 0%; --sw-v-thumb-zoom: 1.15; --sw-v-thumb-x: 28.5%; --sw-v-thumb-y: 37%; --sw-v-thumb-size: 10.5"><img class="sw-v-thumb-pic" src="/assets/owner/hero.jpg" alt="A person talking in a pink room, two lines of words on the wall beside him" loading="lazy"><b class="sw-v-thumb-word">One light,<br>one room</b><img class="sw-v-thumb-cut" src="/assets/owner/hero-cut.webp" alt="" loading="lazy"></div></div>
---
On a bare wall. Sky, a wall, a table, water: somewhere with nothing in it.
:::
::: dont
<div class="sw-v-frame"><div class="sw-v-thumb" style="--sw-v-thumb-x: 26%; --sw-v-thumb-y: 70%; --sw-v-thumb-size: 12"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, the word Budapest in the sky behind his head" loading="lazy"><b class="sw-v-thumb-word">Budapest</b><img class="sw-v-thumb-cut" src="/assets/owner/talk-cut.webp" alt="" loading="lazy"></div></div>
---
Over people, cars and paving. The word and the street are both lost.
:::

### The cut-out lands on itself

::: do
<div class="sw-v-frame"><div class="sw-v-thumb" style="--sw-v-thumb-at: 50% 0%; --sw-v-thumb-x: 25%; --sw-v-thumb-y: 40%; --sw-v-thumb-size: 40"><img class="sw-v-thumb-pic" src="/assets/photos/film-camera.jpg" alt="An old camera, close, with the number 35 behind it" loading="lazy"><b class="sw-v-thumb-word">35</b><img class="sw-v-thumb-cut" src="/assets/photos/film-camera-cut.webp" alt="" loading="lazy"></div></div>
---
The same size and the same crop as the photograph under it. There is no edge to see.
:::
::: dont
<div class="sw-v-frame"><div class="sw-v-thumb" style="--sw-v-thumb-at: 50% 0%; --sw-v-thumb-x: 25%; --sw-v-thumb-y: 40%; --sw-v-thumb-size: 40"><img class="sw-v-thumb-pic" src="/assets/photos/film-camera.jpg" alt="An old camera, close, with the number 35 behind it" loading="lazy"><b class="sw-v-thumb-word">35</b><img class="sw-v-thumb-cut" style="translate:3.4% 1.8%" src="/assets/photos/film-camera-cut.webp" alt="" loading="lazy"></div></div>
---
A cut-out that has slipped. Everything has two edges.
:::

### A clean edge

::: do
<div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-dark" style="--sw-v-thumb-at: 70% 20%; --sw-v-thumb-zoom: 2.4"><img class="sw-v-thumb-cut" src="/assets/owner/talk-cut.webp" alt="The edge of a cut-out, close, on a dark ground: hair and nothing else" loading="lazy"></div></div>
---
Close, on a plain ground. The hair ends where the hair ends.
:::
::: dont
<div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-dark" style="--sw-v-thumb-at: 22% 40%; --sw-v-thumb-zoom: 3.2"><img class="sw-v-thumb-cut" src="/assets/photos/camera-street-cut.webp" alt="The edge of a cut-out, close, on a dark ground: a pale line of the old background runs down a sleeve" loading="lazy"></div></div>
---
A pale line of the old background down the sleeve. Over its own photograph nobody would see it. On a plain ground it is the first thing seen.
:::

## Nothing else on it

::: do
<div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/reel.jpg" alt="A face in sunglasses, close" loading="lazy"></div></div>
---
The picture, and at most a word behind its subject.
:::
::: dont
<div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/hero.jpg" alt="A picture with large words laid across it" loading="lazy"><b class="sw-v-thumb-title" style="position:absolute;left:4%;right:4%;bottom:6%;z-index:1;color:var(--sw-on-media)">You will not believe what this cost</b></div></div>
---
Words across the subject, and a promise the video cannot keep.
:::
::: dont
<div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A picture with a ring drawn round part of it" loading="lazy"><i style="position:absolute;left:52%;top:14%;width:26%;aspect-ratio:1;z-index:1;border:calc(0.6 * var(--sw-v)) solid var(--sw-on-media);border-radius:50%"></i></div></div>
---
A ring, an arrow, an outline or a sticker. If the picture needs pointing at, it is the wrong picture.
:::

::: art thumb-cutout thumb-collage

And no mark in the corner. The channel's name and picture are beside the thumbnail already.

## Try it

Type a word, choose a picture, and move the word until the subject covers a little of it and no more.

::: raw
<figure class="ds-t-lab" data-ds-t-lab>
<div class="ds-t-lab-stage"><div class="sw-v-frame"><div class="sw-v-thumb" data-ds-t-target style="--sw-v-thumb-at: 0% 0%; --sw-v-thumb-zoom: 1.3; --sw-v-thumb-x: 33%; --sw-v-thumb-y: 20%; --sw-v-thumb-size: 14"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street"><b class="sw-v-thumb-word">Budapest</b><img class="sw-v-thumb-cut" src="/assets/owner/talk-cut.webp" alt=""></div></div></div>
<form class="ds-t-lab-form" data-ds-t-form hidden>
<label class="sw-field"><span class="sw-label">The word</span><input class="sw-input" type="text" value="Budapest" maxlength="24" autocomplete="off" spellcheck="false" data-ds-t-word></label>
<fieldset><legend class="sw-label">The picture</legend><span class="sw-choice sw-choice-full">
<label><input type="radio" name="ds-t-lab-pic" checked data-ds-t-pic="/assets/owner/talk.jpg" data-ds-t-cut="/assets/owner/talk-cut.webp" data-ds-t-alt="A person in sunglasses on a city street" data-ds-t-says="Budapest" data-ds-t-start='{"--sw-v-thumb-at": "0% 0%", "--sw-v-thumb-zoom": "1.3", "--sw-v-thumb-x": "33", "--sw-v-thumb-y": "20", "--sw-v-thumb-size": "14"}'><span>Street</span></label>
<label><input type="radio" name="ds-t-lab-pic" data-ds-t-pic="/assets/owner/hero.jpg" data-ds-t-cut="/assets/owner/hero-cut.webp" data-ds-t-alt="A person talking in a pink room" data-ds-t-says="Live" data-ds-t-pale data-ds-t-start='{"--sw-v-thumb-at": "50% 50%", "--sw-v-thumb-zoom": "1", "--sw-v-thumb-x": "41", "--sw-v-thumb-y": "38", "--sw-v-thumb-size": "46"}'><span>Room</span></label>
<label><input type="radio" name="ds-t-lab-pic" data-ds-t-pic="/assets/photos/film-camera.jpg" data-ds-t-cut="/assets/photos/film-camera-cut.webp" data-ds-t-alt="An old camera, close" data-ds-t-says="35" data-ds-t-start='{"--sw-v-thumb-at": "50% 0%", "--sw-v-thumb-zoom": "1", "--sw-v-thumb-x": "25", "--sw-v-thumb-y": "40", "--sw-v-thumb-size": "40"}'><span>Camera</span></label>
</span></fieldset>
<div class="ds-t-lab-sliders">
<label><span class="sw-label">Across</span><input class="sw-range" type="range" min="0" max="100" value="33" data-ds-t-set="--sw-v-thumb-x" data-ds-t-unit="%"></label>
<label><span class="sw-label">Down</span><input class="sw-range" type="range" min="0" max="100" value="20" data-ds-t-set="--sw-v-thumb-y" data-ds-t-unit="%"></label>
<label><span class="sw-label">Size</span><input class="sw-range" type="range" min="6" max="70" step="0.5" value="14" data-ds-t-set="--sw-v-thumb-size"></label>
</div>
<div class="ds-t-lab-out"><label class="sw-switch"><input type="checkbox" role="switch" checked data-ds-t-off="cut"><span>The subject in front</span></label><code data-ds-t-out></code><button type="button" class="sw-btn sw-btn-sm" data-ds-t-copy data-sw-copy="">{{icon copy 14}}Copy</button></div>
</form>
</figure>
:::

The numbers under the frame are the ones to write on the thumbnail.

## Making the cut-out

The cut-out is made last, from the finished photograph. Any recent photo editor does it with one button, usually called select subject or remove background. On a Mac it needs no editor: open the picture in Preview or Photos, hold on the subject until its edge lights up, and copy it.

::: example grid nocode
<div><div class="sw-v-frame"><div class="sw-v-thumb"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street" loading="lazy" style="--sw-v-thumb-at: 0% 0%; --sw-v-thumb-zoom: 1.3"></div></div><p class="sw-small"><b>The photograph.</b> Cropped and finished first, at the size you will upload</p></div>
<div><div class="sw-v-frame"><div class="sw-v-thumb ds-t-clear" style="--sw-v-thumb-at: 0% 0%; --sw-v-thumb-zoom: 1.3"><img class="sw-v-thumb-cut" src="/assets/owner/talk-cut.webp" alt="The same person with everything behind him taken away" loading="lazy"></div></div><p class="sw-small"><b>Its subject.</b> Copied out of that file into a new one of the same size, in the same place</p></div>
<div><div class="sw-v-frame"><div class="sw-v-thumb" style="--sw-v-thumb-at: 0% 0%; --sw-v-thumb-zoom: 1.3; --sw-v-thumb-x: 33%; --sw-v-thumb-y: 20%; --sw-v-thumb-size: 14"><img class="sw-v-thumb-pic" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, the word Budapest in the sky behind his head" loading="lazy"><b class="sw-v-thumb-word">Budapest</b><img class="sw-v-thumb-cut" src="/assets/owner/talk-cut.webp" alt="" loading="lazy"></div></div><p class="sw-small"><b>Back together.</b> The word goes between them</p></div>
:::

1. Finish the photograph first. Crop it, and save it at 1280 by 720.
2. Cut the subject out of that file, not out of the one the camera made, so that the two are the same size.
3. Save the cut-out as a PNG or a WebP. A JPG has no see-through part.
4. Look at the edge, large. Hair against sky is where it goes wrong.

Nothing is sent anywhere to do this, and no picture has to leave your machine.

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

When there is a cut-out, write the two numbers on `sw-v-thumb` and not on the picture. Both layers take them from there.

| | |
| --- | --- |
| `--sw-v-thumb-at` | The point of the picture that stays where it is, across then down. Put it on the nearer eye of a face |
| `--sw-v-thumb-zoom` | How close to come. 1 is the picture as it was taken, 2 is twice as close |
| How far | Until the subject fills a third of the frame. Past about 2.5 a picture from a phone goes soft |

The picture you upload has to be the cropped one. Make the file from the frame, as below, and the crop is in it.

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

## Words beside it, or under it

Sometimes the picture cannot say it alone: a part in a series shot in different places, a before and an after, a subject that looks like every other desk. When it takes more than three words, the words get a ground of their own, in the page's colour, **beside** the picture or **under** it. The picture stays whole.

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

### What the words say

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

A short is upright, and so is its cover: one photograph, nine by sixteen. Where covers are shown in a grid they are cut down to their middle, so the subject goes in the middle and stays inside the dashed lines.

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
| Kind | JPG for a photograph. PNG if there is a word or a flat ground, which JPG smears | The same |
| The cut-out | PNG or WebP, the same size as the photograph | The same |

Everything in the frame is measured in the frame's own unit, so a frame 1280 pixels wide is the finished thumbnail. Open the frame on its own at that width and save a picture of it. The crop is in the picture you save.

## Rules

- One picture, or two side by side. Never a collage.
- A word in the picture stands behind its subject. One to three words, in the heavy face, white or ink.
- A word is never laid over a face.
- No outline, glow, shadow or colour on a word. No arrow, circle or sticker anywhere.
- A cut-out is the subject of its own photograph, laid back over that photograph or stood on one flat grey. It is never cut to a circle or a shape, and never pasted into another scene.
- No filter that changes what the thing looked like.
- The thumbnail shows something that is in the video.
- A crop comes closer. It never stretches a picture or turns it.
- The checking pieces, the length and the dashed lines, are never in the file you upload.
