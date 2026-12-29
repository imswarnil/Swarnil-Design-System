---
title: Framing
summary: Where a person sits in the frame, how much room they get, and which corner to leave clear for the words. Shown on real pictures, under guides you can lay over your own.
group: Making one
order: 14
icon: frame
---

::: example flush
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, his eyes on the upper of two lines that cut the frame in three" loading="lazy" style="--sw-v-ground-at: 6% 54%; --sw-v-ground-zoom: 1.2"><i class="sw-v-guides sw-v-guides-thirds"></i><i class="sw-v-guides sw-v-guides-eyes"></i></div>
:::

Three decisions, made before you press record: where the eyes are, how much room the head has, and which corner is left for the words. Everything the system puts over a picture assumes them.

::: art eyes look-room with-lower

## The eyes

Cut the frame in three each way. The eyes go on the upper line. It holds for a wide shot and for a close one, which is why a cut between the two does not jump.

::: raw
<figure class="ds-ex"><div class="ds-stage"><div class="ds-t-sizes">
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, cut wide, middle or close, his eyes on the same line each time" loading="lazy"><i class="sw-v-guides sw-v-guides-eyes"></i></div>
<span class="sw-choice" role="radiogroup" aria-label="How close"><label><input type="radio" name="ds-t-sizes" value="wide" checked><span>Wide</span></label><label><input type="radio" name="ds-t-sizes" value="middle"><span>Middle</span></label><label><input type="radio" name="ds-t-sizes" value="close"><span>Close</span></label></span>
</div></div></figure>
:::

One picture, cut three ways. The line does not move: the picture moves under it.

::: art size-wide size-mid size-close

Three sizes are enough. Change size **on a cut**: no zooming in while talking.

### A crop is two numbers

A picture taken wide can be cut closer afterwards. `--sw-v-ground-at` is the point of the picture that stays where it is, across then down, and `--sw-v-ground-zoom` is how close to come to it.

```html
<div class="sw-v-frame">
  <img class="sw-v-ground" src="shot.jpg" alt="" style="--sw-v-ground-at: 43% 45.5%; --sw-v-ground-zoom: 1.4">
  <i class="sw-v-guides sw-v-guides-eyes"></i>
</div>
```

Past about twice as close, a picture from a phone goes soft. Take the wide one at the highest quality the camera has.

## Room over the head

::: do
<div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-pale" style="--sw-v-thumb-at: 50% 100%; --sw-v-thumb-zoom: 0.94; --sw-v-thumb-move: -7% 0"><img class="sw-v-thumb-cut" src="/assets/owner/talk-cut.webp" alt="A person with a little room above his hair" loading="lazy"><i class="ds-t-span" style="--ds-t-x: 38%; --ds-t-a: 0%; --ds-t-b: 12.5%"></i></div></div>
---
About a hand of room above the hair.
:::
::: dont
<div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-pale" style="--sw-v-thumb-at: 50% 100%; --sw-v-thumb-zoom: 0.56; --sw-v-thumb-move: -4% 0"><img class="sw-v-thumb-cut" src="/assets/owner/talk-cut.webp" alt="A person small and low in the frame, with half of it empty above him" loading="lazy"><i class="ds-t-span" style="--ds-t-x: 43%; --ds-t-a: 0%; --ds-t-b: 47%"></i></div></div>
---
Half a frame of wall. The head is sinking out of the picture.
:::
::: dont
<div class="sw-v-frame"><div class="sw-v-thumb sw-v-thumb-pale" style="--sw-v-thumb-at: 57% 62%; --sw-v-thumb-zoom: 2.5; --sw-v-thumb-move: -7% 0"><img class="sw-v-thumb-cut" src="/assets/owner/talk-cut.webp" alt="A person so close that the top of his head is out of the frame" loading="lazy"></div></div>
---
So close the forehead is gone. Close is the eyes on the upper line, not the top of the frame.
:::

The room gets smaller as the camera comes closer, and it never goes to nothing.

## Room to look into

Facing the camera, stand in the middle or just to one side of it, and let the place be the rest of the frame.

::: do
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, on the right third, the street filling the rest" loading="lazy" style="--sw-v-ground-at: 0% 40%; --sw-v-ground-zoom: 1.3"><i class="sw-v-guides sw-v-guides-thirds"></i></div>
---
On the right third. The street has the other two, and says where this is.
:::
::: dont
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, his face half out of the right edge of the frame" loading="lazy" style="--sw-v-ground-at: 0% 30%; --sw-v-ground-zoom: 1.62"><i class="sw-v-guides sw-v-guides-thirds"></i></div>
---
Against the edge. The frame is about a bus stop, and the face is leaving it.
:::

Turned to one side, the empty room goes **in front** of the face.

::: do
{{art look-room}}
---
The room is where the eyes are going.
:::
::: dont
{{art look-wall}}
---
The room is behind the head, and the face is against the edge.
:::

## The corner the words use

A [lower third](/video/lower-thirds/) lands low on the left unless the picture says otherwise. If you know one is coming, leave it a corner, and stand on the other side.

::: example flush
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, with a dashed box low on the left where a lower third will stand" loading="lazy"><i class="sw-v-guides sw-v-guides-lower"></i></div>
:::

`sw-v-guides-lower` marks the place while you frame. Then the bar goes where the mark was:

::: do
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, right of the middle, a lower third in the clear corner" loading="lazy"><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div>
---
Right of the middle. The lower left is clear, and the bar covers nothing that matters.
:::
::: dont
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="A person talking in a pink room, on the left, a lower third across his chest" loading="lazy" style="--sw-v-ground-at: 100% 0%; --sw-v-ground-zoom: 1.45"><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div>
---
On the left. The bar lands on a shoulder, and one of them has to lose.
:::
::: do
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="A person talking in a pink room, on the left, a lower third low on the right" loading="lazy" style="--sw-v-ground-at: 100% 0%; --sw-v-ground-zoom: 1.45"><div class="sw-v-lower sw-v-lower-right"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div>
---
The same picture. The person is on the left, so the bar goes to the right: `sw-v-lower-right`.
:::

One bar, in whichever corner is free. Never in the middle, under a face.

## One picture, four shapes

A video is cut down for a short (nine by sixteen), a square and a post (four by five). Each cut keeps less of the width, so the subject has to be somewhere all of them can reach.

::: raw
<figure class="ds-ex"><div class="ds-stage"><div class="ds-t-sizes ds-t-keeps">
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, with the part an upright, square or four by five cut keeps left bright" loading="lazy"><i class="sw-v-guides sw-v-guides-cut" style="--sw-v-guides-at: 62%"></i></div>
<span class="sw-choice" role="radiogroup" aria-label="The cut"><label><input type="radio" name="ds-t-keeps" value="tall" checked><span>A short</span></label><label><input type="radio" name="ds-t-keeps" value="square"><span>A square</span></label><label><input type="radio" name="ds-t-keeps" value="feed"><span>A post</span></label></span>
</div></div></figure>
:::

`sw-v-guides-cut` dims what a cut loses. `--sw-v-guides-cut` is its shape and `--sw-v-guides-at` is where across the picture it is taken, the same number the cut's own picture then has in `--sw-v-ground-at`.

::: example nocode
<div class="ds-t-cuts">
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street" loading="lazy"><i class="sw-v-guides sw-v-guides-eyes"></i></div><p class="sw-small"><b>Wide.</b> All of it</p></div>
<div><div class="sw-v-frame sw-v-frame-tall"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="The same person, upright" loading="lazy" style="--sw-v-ground-at: 62% 50%"><i class="sw-v-guides sw-v-guides-eyes"></i></div><p class="sw-small"><b>Upright.</b> A third of the width</p></div>
<div><div class="sw-v-frame sw-v-frame-square"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="The same person, square" loading="lazy" style="--sw-v-ground-at: 62% 50%"><i class="sw-v-guides sw-v-guides-eyes"></i></div><p class="sw-small"><b>Square.</b> Over half</p></div>
<div><div class="sw-v-frame sw-v-frame-feed"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="The same person, four by five" loading="lazy" style="--sw-v-ground-at: 62% 50%"><i class="sw-v-guides sw-v-guides-eyes"></i></div><p class="sw-small"><b>Four by five.</b> Under half</p></div>
</div>
:::

The eyes stay on the upper line in all four, because a cut to the side does not move them. What it loses is the place: the street is gone from the upright one. If the place matters, say it in the first second of the wide video, before the short is cut from it.

- **Stand inside the middle third** when you know a short will be cut from it. Then every shape reaches you without moving.
- **Leave room above and below.** An upright cut from a wide picture cannot add any.
- **Keep hands and things near the body.** Whatever is held out to the side is the first thing lost.

## Try it

Move the picture under the guides until the eyes are on the line.

::: raw
<figure class="ds-t-lab" data-ds-t-lab>
<div class="ds-t-lab-stage"><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street" data-ds-t-target style="--sw-v-ground-at: 6% 54%; --sw-v-ground-zoom: 1.2"><i class="sw-v-guides"></i><i class="sw-v-guides sw-v-guides-thirds"></i><i class="sw-v-guides sw-v-guides-eyes"></i><i class="sw-v-guides sw-v-guides-cross"></i><i class="sw-v-guides sw-v-guides-lower"></i></div></div>
<form class="ds-t-lab-form" data-ds-t-form hidden>
<fieldset><legend class="sw-label">The picture</legend><span class="sw-choice sw-choice-full">
<label><input type="radio" name="ds-t-frame-pic" checked data-ds-t-pic="/assets/owner/talk.jpg" data-ds-t-alt="A person in sunglasses on a city street" data-ds-t-start='{"--sw-v-ground-at": "6 54", "--sw-v-ground-zoom": "1.2"}'><span>Street</span></label>
<label><input type="radio" name="ds-t-frame-pic" data-ds-t-pic="/assets/owner/hero.jpg" data-ds-t-alt="A person talking in a pink room" data-ds-t-start='{"--sw-v-ground-at": "50 50", "--sw-v-ground-zoom": "1"}'><span>Room</span></label>
<label><input type="radio" name="ds-t-frame-pic" data-ds-t-pic="/assets/owner/reel.jpg" data-ds-t-alt="A face in sunglasses, close" data-ds-t-start='{"--sw-v-ground-at": "50 50", "--sw-v-ground-zoom": "1"}'><span>Close</span></label>
</span></fieldset>
<fieldset><legend class="sw-label">The guides</legend><span class="ds-t-lab-ticks">
<label class="sw-check"><input type="checkbox" checked data-ds-t-off="thirds"><span>Thirds</span></label>
<label class="sw-check"><input type="checkbox" checked data-ds-t-off="eyes"><span>Eye line</span></label>
<label class="sw-check"><input type="checkbox" data-ds-t-off="cross"><span>Middle</span></label>
<label class="sw-check"><input type="checkbox" data-ds-t-off="safe"><span>Margins</span></label>
<label class="sw-check"><input type="checkbox" data-ds-t-off="lower"><span>Lower third</span></label>
</span></fieldset>
<div class="ds-t-lab-sliders">
<label><span class="sw-label">Across</span><input class="sw-range" type="range" min="0" max="100" value="6" data-ds-t-set="--sw-v-ground-at" data-ds-t-unit="%"></label>
<label><span class="sw-label">Down</span><input class="sw-range" type="range" min="0" max="100" value="54" data-ds-t-set="--sw-v-ground-at" data-ds-t-unit="%"></label>
<label><span class="sw-label">Closer</span><input class="sw-range" type="range" min="1" max="2.5" step="0.02" value="1.2" data-ds-t-set="--sw-v-ground-zoom"></label>
</div>
<div class="ds-t-lab-out"><code data-ds-t-out></code><button type="button" class="sw-btn sw-btn-sm" data-ds-t-copy data-sw-copy="">{{icon copy 14}}Copy</button></div>
</form>
</figure>
:::

## The guides

Each guide is an element of its own inside the frame, so each can be switched on or off without the others. They are for framing and checking. Take them all out before you make the file.

```html
<div class="sw-v-frame">
  <img class="sw-v-ground" src="shot.jpg" alt="">
  <i class="sw-v-guides sw-v-guides-thirds"></i>
  <i class="sw-v-guides sw-v-guides-eyes"></i>
</div>
```

| Class, beside `sw-v-guides` | What it draws |
| --- | --- |
| none | The two margins: faces inside the outer one, words inside the inner one |
| `sw-v-guides-thirds` | The frame cut in three each way |
| `sw-v-guides-eyes` | The upper of those lines alone, where the eyes go |
| `sw-v-guides-cross` | The middle of the frame |
| `sw-v-guides-title` | The inner margin alone |
| `sw-v-guides-lower` | Where a lower third will stand |
| `sw-v-guides-cut` | What an upright, square or four by five cut keeps |
| `sw-v-guides-cover` | In an upright frame, what the app draws over |

## A border

A guide comes off before the file is made. A border stays: one white line inside the picture, the same distance from every edge. Use it for a picture that is shown and held, a photograph in a video or the frame behind a title, and not for a person talking.

::: example grid
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street, with a thin white line set in from every edge" loading="lazy"><i class="sw-v-border"></i></div><p class="sw-small"><b>A line.</b> <code>sw-v-border</code></p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/film-camera.jpg" alt="An old camera, close, with a mark in each corner of the picture" loading="lazy"><i class="sw-v-border sw-v-border-corners"></i></div><p class="sw-small"><b>The corners alone.</b> <code>sw-v-border-corners</code></p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="A person talking in a pink room, with a thin dark line set in from every edge" loading="lazy"><i class="sw-v-border sw-v-border-ink"></i></div><p class="sw-small"><b>In ink,</b> on a pale picture: <code>sw-v-border-ink</code></p></div>
:::

`--sw-v-border-in` is how far in the line sits, in hundredths of the frame's width. It starts on the outer margin.

A border can be drawn. Written as an `<svg>` holding one `<rect>`, it takes [the drawing entrance](/motion/drawing/): the line goes once round the picture from its top left corner, and `sw-out-draw` takes it back.

::: example flush replay
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/coast-cliffs.jpg" alt="A coast road above the sea, with a white line drawn round the picture" loading="lazy"><svg class="sw-v-border sw-v-border-draw sw-in-draw sw-slow" aria-hidden="true"><rect pathLength="1" width="100%" height="100%"/></svg></div>
:::

- One border, one line. Never two, never a colour, never a shadow.
- Nothing crosses it: words and bars stay inside the line or the border goes.
- Not on a thumbnail. At the size of a matchbox it is a smear at the edge.

## Two margins

::: example flush
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="A person talking in a pink room, inside two dashed margins, with a lower third inside the inner one" loading="lazy"><i class="sw-v-guides"></i><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div>
:::

Nothing that matters outside the outer margin: a television may cut it off. No words outside the inner one. [The frame](/video/frame/) has both as numbers, and `sw-v-guides` draws them while you work.

::: art safe

## Upright

::: art tall-safe

In a short, the app draws over the top, the foot and the right side. The face, the caption and the lower third all stay in the middle box.

## Rules

- The eyes on the upper third, at every size.
- A hand of room above the hair. Never half a frame, never none.
- Room in front of a turned face, not behind it.
- One corner left clear for the words, and the person on the other side.
- Change size on a cut. No zooming while talking.
- The guides are never in the file you upload.

## Related

- [Light and the room](/video/light/): where the light comes from.
- [The frame](/video/frame/): the margins and sizes as numbers.
- [Lower thirds](/video/lower-thirds/): the bar, and the corners it can stand in.
- [Thumbnails](/video/thumbnails/): the same crop, for the picture that stands for the video.
- [A video, start to finish](/video/making/): what goes over the picture, and when.
