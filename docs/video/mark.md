---
title: Mark and sting
summary: The square with a face in it. In the corner for the whole video, alone in the frame for a second at the start or the end, and at the head of every bar that stands for a person.
group: Over the picture
order: 60
css: sting
icon: stamp
---

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-sting"><span class="sw-v-sting-tile sw-in-wipe sw-from-left sw-slow">S<img class="sw-v-face sw-v-face-push" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-sting-word sw-in-slide sw-from-left sw-slow sw-after-5">swarnil</span></div>
</div>
:::

::: track 1500
The square | 0 | 700
The face comes in | 0 | 1400
The name | 400 | 1100
Still | 1100 | 1500
:::

## The square holds a face

Wherever a square stands for the person, it holds a portrait cut close on the face: at the head of a lower third, in the corner of the frame, in the sting, and beside the name on an end screen. One picture, one crop, four places.

::: example two nocode
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><b>A lower third.</b> 100 pixels at 1080p</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/desk-hands.jpg" alt="" loading="lazy"><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span></div><p class="sw-small"><b>The corner.</b> 68 pixels</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-sting"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-sting-word">swarnil</span></div></div><p class="sw-small"><b>The sting.</b> 240 pixels</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-ask sw-v-ask-sub" style="right:auto;left:50%;bottom:50%;translate:-50% 50%"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-ask-btn">Subscribe</span></div></div><p class="sw-small"><b>An ask, and the end screen.</b> 100 pixels</p></div>
:::

The picture is an `img` with `sw-v-face`, written inside the square after its letter. It lies over the letter, so the letter is what shows when there is no picture, or while one is still on its way.

```html
<span class="sw-v-lower-tile">S<img class="sw-v-face" src="me.jpg" alt=""></span>
<span class="sw-v-mark-tile">S<img class="sw-v-face" src="me.jpg" alt=""></span>
<span class="sw-v-sting-tile">S<img class="sw-v-face" src="me.jpg" alt=""></span>
```

::: example nocode
<div class="ds-v-sizes">
<span class="sw-v-frame ds-v-sq" style="--ds-v-sq:15rem"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<span class="sw-v-frame ds-v-sq" style="--ds-v-sq:6.25rem"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<span class="sw-v-frame ds-v-sq" style="--ds-v-sq:4.25rem"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<span class="sw-v-frame ds-v-sq" style="--ds-v-sq:2.5rem"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<span class="sw-v-frame ds-v-sq" style="--ds-v-sq:2.5rem"><span class="sw-v-sting-tile">S</span></span>
</div>
:::

The same crop at 240, 100, 68 and 40 pixels, and last the square with no picture. It stays a square with the system's corner at every size. A face is never put in a circle.

## Choosing the crop

Three numbers say what the square keeps. Set them once on the frame and every square in the video follows.

::: example nocode
<div class="ds-v-crop" style="--ds-v-x:0.5;--ds-v-y:0.45;--ds-v-z:1.4"><img src="/assets/owner/me.jpg" alt="A portrait with a dashed square drawn round the head" loading="lazy"><i></i></div>
<div class="ds-v-crop-says">
<p><code>--sw-v-face-x: 0.5</code><br><small>Where the middle of the head is, across the picture. 0 is the left edge, 1 the right</small></p>
<p><code>--sw-v-face-y: 0.45</code><br><small>The same, down the picture. Half way between the top of the hair and the chin, which is about the eyes</small></p>
<p><code>--sw-v-face-zoom: 1.4</code><br><small>How close. The height of the picture divided by the height of the head, hair to chin</small></p>
</div>
:::

Those three are the defaults, and they fit a head and shoulders portrait with the face in the middle. Another picture gets its own numbers, on the frame or on the one `img`:

```html
<div class="sw-v-frame" style="--sw-v-face-x: 0.57; --sw-v-face-y: 0.36; --sw-v-face-zoom: 2">
```

::: do
<div class="ds-v-sizes"><span class="sw-v-frame ds-v-sq" style="--ds-v-sq:7.5rem"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><span class="sw-v-frame ds-v-sq" style="--ds-v-sq:2.5rem"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span></div>
---
The head fills the square, hair to chin, and it still reads at 40 pixels.
:::
::: dont
<div class="ds-v-sizes"><span class="sw-v-frame ds-v-sq" style="--ds-v-sq:7.5rem;--sw-v-face-zoom:1;--sw-v-face-y:0.5"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><span class="sw-v-frame ds-v-sq" style="--ds-v-sq:2.5rem;--sw-v-face-zoom:1;--sw-v-face-y:0.5"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span></div>
---
The whole photograph. Small, it is a street with somebody in it.
:::
::: dont
<div class="ds-v-sizes"><span class="sw-v-frame ds-v-sq" style="--ds-v-sq:7.5rem;--sw-v-face-zoom:2.4;--sw-v-face-y:0.5"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><span class="sw-v-frame ds-v-sq" style="--ds-v-sq:2.5rem;--sw-v-face-zoom:2.4;--sw-v-face-y:0.5"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span></div>
---
Too close. With no hair and no chin it is a pair of glasses.
:::
::: dont
<div class="ds-v-sizes"><span class="sw-v-frame ds-v-sq" style="--ds-v-sq:7.5rem"><span class="sw-v-sting-tile" style="border-radius:50%">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><span class="sw-v-frame ds-v-sq" style="--ds-v-sq:2.5rem"><span class="sw-v-sting-tile" style="border-radius:50%">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span></div>
---
A circle. The mark is a square, and it is the square that makes this one yours.
:::

### Which picture

Look at it at 40 pixels before anything else. That is the size it has in the corner of a phone.

::: example nocode
<div class="ds-v-sizes ds-v-told">
<div><span class="sw-v-frame ds-v-sq" style="--ds-v-sq:2.5rem"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><small><b>Use this.</b> Head and shoulders, daylight on the face, the whole head in the picture</small></div>
<div><span class="sw-v-frame ds-v-sq" style="--ds-v-sq:2.5rem;--sw-v-face-x:0.53;--sw-v-face-y:0.42;--sw-v-face-zoom:1"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/reel.jpg" alt="" loading="lazy"></span></span><small><b>Cut too close already.</b> The hair is outside the picture, and no crop brings it back</small></div>
<div><span class="sw-v-frame ds-v-sq" style="--ds-v-sq:2.5rem;--sw-v-face-x:0.52;--sw-v-face-y:0.28;--sw-v-face-zoom:2.6"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/hero.jpg" alt="" loading="lazy"></span></span><small><b>A frame from a video.</b> Soft, mid-word, and lit by the room and not for the face</small></div>
</div>
:::

- A portrait made for the purpose: the face lit from the front, the head upright, something plain behind it.
- The whole head in the picture, with room over the hair. A crop can come closer. It cannot go wider.
- The face near the middle. The crop keeps the point you name in the middle of the square.
- The same picture everywhere, for a year at least. It is a mark, and a mark that changes is not one.

## In the corner

Top right, on the action-safe line, for the whole length of a video: 54 pixels from the top and 96 from the right at 1080p. It is 68 pixels across, which is enough to be found and not enough to be watched. It does not animate. It is there from the first frame after the sting and it goes with the last.

::: example two nocode
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/desk-hands.jpg" alt="" loading="lazy"><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span></div><p class="sw-small"><b>Over footage, the square alone.</b> It carries its own ground, so it can be read on anything</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-mark-word">swarnil</span></span></div><p class="sw-small"><b>On a plain frame, with the name.</b> The name has no ground, so it is for a plain frame only</p></div>
:::

```html
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="me.jpg" alt=""></span></span>
```

### When it comes off

- While a card or a sting has the frame.
- On an end screen, where the top right belongs to the platform.
- In a short. The app shows who made it.
- When somebody else's mark is in the shot and the two would sit side by side.

## The sting

A sting is the mark alone in the frame for about a second and a half, at the very start of a video or at the very end. It sits in the middle, because there is nothing else in the frame for it to line up with.

Four of them. Each is built from the entrances on [the motion page](/motion/entrances/), and all four finish on the same still frame. Choose one and use it on every video.

::: example replay two nocode
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-sting"><span class="sw-v-sting-tile sw-in-wipe sw-from-left sw-slow">S<img class="sw-v-face sw-v-face-push" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-sting-word sw-in-slide sw-from-left sw-slow sw-after-5">swarnil</span></div></div><p class="sw-small"><b>The square, and the face comes in.</b> The square is wiped on from the left while the picture comes in from a little wider, and the name comes out from behind the square: <code>sw-v-face-push</code></p></div>
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-sting"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-sting-word sw-in-fade sw-quick sw-after-3" data-sw-split="letters">swarnil</span></div></div><p class="sw-small"><b>The name, typed.</b> The square is there on the first frame. The name arrives a letter at a time, a beat apart: <code>data-sw-split="letters"</code></p></div>
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-sting"><span class="sw-v-sting-tile sw-v-sting-open">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span></div></div><p class="sw-small"><b>From a line.</b> A hairline is drawn left to right and opens into the square. This entrance belongs to the mark and is used nowhere else: <code>sw-v-sting-open</code></p></div>
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-sting"><span class="sw-v-sting-tile sw-in-scale sw-slow"><span class="sw-in-slide sw-from-bottom sw-slow sw-after-2">S</span><img class="sw-v-face sw-in-blur sw-slow sw-after-8" src="/assets/owner/me.jpg" alt=""></span></div></div><p class="sw-small"><b>The letter, then the face.</b> For a short, or a video that should get going. The square comes up to size with its letter, and the face comes into focus over it. No name</p></div>
:::

The first of them, whole:

```html
<div class="sw-v-frame sw-v-frame-page">
  <div class="sw-v-sting">
    <span class="sw-v-sting-tile sw-in-wipe sw-from-left sw-slow">
      S<img class="sw-v-face sw-v-face-push" src="me.jpg" alt="">
    </span>
    <span class="sw-v-sting-word sw-in-slide sw-from-left sw-slow sw-after-5">swarnil</span>
  </div>
</div>
```

## Arrive, stay, leave

Add an exit to the whole sting and it does all three. At the start of a video the sting leaves on a cut to the first shot. At the end it is the last thing, and it fades.

::: example replay two nocode
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-sting sw-out-fade" style="--sw-out-delay: 1.8s"><span class="sw-v-sting-tile sw-in-wipe sw-from-left sw-slow">S<img class="sw-v-face sw-v-face-push" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-sting-word sw-in-slide sw-from-left sw-slow sw-after-5">swarnil</span></div></div><p class="sw-small"><b>And it leaves.</b> <code>sw-out-fade</code> on the sting, with <code>--sw-out-delay: 1.8s</code></p></div>
<div><div class="sw-v-frame sw-v-frame-page" data-sw-theme="dark"><div class="sw-v-sting"><span class="sw-v-sting-tile sw-in-wipe sw-from-left sw-slow">S<img class="sw-v-face sw-v-face-push" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-sting-word sw-in-slide sw-from-left sw-slow sw-after-5">swarnil</span></div></div><p class="sw-small"><b>On ink.</b> <code>data-sw-theme="dark"</code> on the frame. The name turns light and the face stays as it is</p></div>
:::

## How long, and where

A viewer decides in the first five seconds whether to stay. Do not spend two of them on your own name.

::: track 600 minutes
The first shot | 0 | 8
The sting | 8 | 10 | 598 | 600
The mark, in the corner | 10 | 580
The end screen | 580 | 598
:::

| | |
| --- | --- |
| Length | A second and a half in all, and never more than two |
| At the start | After the first shot, not before it. Open on the video, then the sting |
| At the end | The last second and a half, after the end screen's words |
| Sound | None is needed. If there is one, it is one short note, and it is the same every time |
| In a short | The square alone, under a second, or nothing |

## Rules

::: do
<div class="sw-v-frame sw-v-frame-page"><div class="sw-v-sting"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-sting-word">swarnil</span></div></div>
---
The same sting on every video, a second and a half, then the video.
:::
::: dont
<div class="sw-v-frame sw-v-frame-page"><div class="sw-v-sting"><span class="sw-v-sting-tile" style="rotate:-14deg;scale:1.25;box-shadow:0 0 calc(5 * var(--sw-v)) var(--sw-ink-3)">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></div></div>
---
A sting that spins, bounces, glows or lands with a flash. The mark is a square. It arrives the way everything else here arrives.
:::

- One picture and one crop for every square in a video. Set the three numbers on the frame, not on each square.
- The square keeps its corner: 28% of its side in the corner and the sting, the bar's own corner in a lower third. Never a circle.
- The letter and the name are text, in the system's own face. Never a picture of them.
- Nothing is added to the mark: no dot, no ring round the face, no line under it, no second colour.
- The picture is left as it was taken. It is not cut out of its background and nothing is drawn on it.
- The corner mark never moves, and it is never larger than the square in a lower third.
- A square that stands for a thing and not a person keeps its icon or its number: a chapter, a place, a track.
