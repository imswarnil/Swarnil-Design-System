---
title: Lower thirds
summary: One bar, built from its square outward: a face, a name and one line. Where it stands follows the situation, and it is never centred under the person it names.
group: Over the picture
order: 20
css: lower
icon: text
---

::: play flush build left
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<div class="sw-v-lower" data-ds-play><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
:::

Pick how it arrives, from which side and at what pace, and copy the classes. **Build** is the one made for this bar, from the side the bar stands on.

## The situation decides the place

It is the same bar in every one of these. What changes is the frame it is in, and so where it can stand.

::: example nocode
<div class="ds-v-frames">
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><i class="sw-v-guides"></i><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><b>Wide.</b> Low on the left</p></div>
<div><div class="sw-v-frame sw-v-frame-tall"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy" style="object-position:62% 50%"><i class="sw-v-guides sw-v-guides-cover"></i><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><b>Upright.</b> Higher, in the clear middle</p></div>
<div><div class="sw-v-frame sw-v-frame-square"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy" style="object-position:66% 50%"><i class="sw-v-guides"></i><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><b>Square.</b> Low on the left</p></div>
<div><div class="sw-v-frame sw-v-frame-feed"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy" style="object-position:64% 50%"><i class="sw-v-guides"></i><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><b>Four by five.</b> Inside the middle square</p></div>
</div>
:::

The dashed lines are the safe areas: faces inside the outer one, words inside the inner one. Upright, everything outside the inner line is dimmed, because an app draws its own buttons there.

| Situation | Frame | Beside `sw-v-lower` | Where it stands | Built from |
| --- | --- | --- | --- | --- |
| A wide video | `sw-v-frame` | nothing | Low on the left | The left |
| An upright one | `sw-v-frame-tall` | nothing | On the left, a quarter of the way up, short of the buttons | The left |
| A cut for a feed | `sw-v-frame-square`, `sw-v-frame-feed` | nothing | Low on the left. In four by five, inside the middle square | The left |
| A second speaker | any | `sw-v-lower-right` | Low on the right, the square at the right-hand end | The right |
| A place or a date | any | `sw-v-lower-top` | Top left, and smaller | The left |
| A guest with a longer line | any | `sw-v-lower-long` | Where the frame puts it. The line runs to two, the square grows | The side it stands on |

### A wide video

Low on the left, on the line where words may start. A person stands right of the middle, so this corner is the one that is free.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<i class="sw-v-guides"></i>
<div class="sw-v-lower sw-in-build sw-out-build" style="--sw-hold: 2.5s"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
:::

### An upright one

The app a short is watched in covers the top, the foot and the right-hand side. The bar stands a quarter of the way up, above the app's own title, and stops short of the buttons.

::: example two replay nocode
<div><div class="sw-v-frame sw-v-frame-tall" style="max-width:16rem;margin-inline:auto"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy" style="object-position:62% 50%"><i class="sw-v-guides sw-v-guides-cover"></i><div class="sw-v-lower sw-in-build sw-out-build" style="--sw-hold: 2.5s"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div></div>
<div>{{art tall-safe}}<p class="sw-small">Top, foot and right belong to the app. The numbers are a cautious guess that holds across apps today, not a published standard: look at it on a phone before you publish.</p></div>
:::

::: do
<div class="sw-v-frame sw-v-frame-tall" style="max-width:11rem;margin-inline:auto"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><i class="sw-v-guides sw-v-guides-cover"></i><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div>
---
Inside the clear middle. Nothing of the app's lands on it.
:::
::: dont
<div class="sw-v-frame sw-v-frame-tall" style="max-width:11rem;margin-inline:auto"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><i class="sw-v-guides sw-v-guides-cover"></i><div class="sw-v-lower" style="bottom:calc(5 * var(--sw-v));max-width:none"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div>
---
Where it would stand in a wide video. The app's title and buttons are drawn straight over it.
:::

### A cut for a feed

A square or a four by five post has nothing of the app's over it, so the bar goes back low on the left. Four by five is cut down to its middle square where posts are shown in a grid, so there the bar keeps inside that square. A feed plays with the sound off: hold the bar a second or two longer than you would.

::: example two replay nocode
<div><div class="sw-v-frame sw-v-frame-square" style="max-width:20rem;margin-inline:auto"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy" style="object-position:66% 50%"><i class="sw-v-guides"></i><div class="sw-v-lower sw-in-build sw-out-build" style="--sw-hold: 3s"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><b>Square.</b> <code>sw-v-frame-square</code></p></div>
<div><div class="sw-v-frame sw-v-frame-feed" style="max-width:20rem;margin-inline:auto"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy" style="object-position:64% 50%"><i class="sw-v-guides"></i><div class="sw-v-lower sw-in-build sw-out-build" style="--sw-hold: 3s"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><b>Four by five.</b> <code>sw-v-frame-feed</code>. The inner line keeps inside the middle square</p></div>
:::

### A second speaker

Low on the right, with the square at the right-hand end, and built from the right. Which side a bar is on then says who it belongs to before anybody reads it. The first bar has left before the second arrives.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/photos/city-bench.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-in-build sw-out-build" style="--sw-hold: 1.6s"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
<div class="sw-v-lower sw-v-lower-right sw-in-build sw-out-build" style="--sw-in-delay: 3.2s; --sw-hold: 2.5s"><span class="sw-v-lower-tile">{{icon person}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Name of the guest</b><small class="sw-v-lower-line">What they do</small></span></div>
</div>
:::

```html
<div class="sw-v-lower sw-v-lower-right sw-in-build sw-out-build">…</div>
```

### A place or a date

Top left, and smaller. It is a note on the picture, not a person, so it stays out of the corner people are named in. It can be up while somebody is named below.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/photos/canal-evening.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-v-lower-top sw-in-build sw-out-build" style="--sw-hold: 3s"><span class="sw-v-lower-tile">{{icon pin}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">The old town</b><small class="sw-v-lower-line">Day three, six in the morning</small></span></div>
</div>
:::

On a stream the word Live has that corner, so a place goes in the bar at the bottom there.

### A guest with a longer line

A guest needs saying who they are, and that can take more than one line. The line runs to two, and the square grows to stand beside all three. A guest's square holds their portrait, cut the same way as yours. With no picture it holds the person icon.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/photos/desk-cafe.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-v-lower-long sw-in-build sw-out-build" style="--sw-hold: 3s"><span class="sw-v-lower-tile">{{icon person}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Name of the guest</b><small class="sw-v-lower-line">What they do and where, in the words they would use themselves</small></span></div>
</div>
:::

## One construction

::: anatomy flush
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/photos/desk-hands.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
---
.sw-v-lower | The bar | The page's own colour, standing on the line where words may start | right
.sw-v-lower-tile | The square | A portrait cut close on the face, an icon that says what the line is, or a number | left
.sw-v-lower-name | The name | One line, heavy. Who is talking, or what this is | top
.sw-v-lower-line | The line | One line, lighter. It can be left out | bottom
:::

```html
<div class="sw-v-lower sw-in-build sw-out-build">
  <span class="sw-v-lower-tile">S<img class="sw-v-face" src="me.jpg" alt=""></span>
  <span class="sw-v-lower-text">
    <b class="sw-v-lower-name">Swarnil Singhai</b>
    <small class="sw-v-lower-line">imswarnil.com</small>
  </span>
</div>
```

That is every lower third in every video: one bar, a square at the end it is built from, a name and at most one line. The picture in the square is [the face](/video/mark/#the-square-holds-a-face); the letter under it is what shows when there is no picture.

## The build

The bar is put together in front of you, out of its square, and taken apart the same way back.

::: art build-1 build-2 build-3 build-4

::: track 800
The square | 0 | 400
The bar | 155 | 700
The name | 220 | 620
The line | 340 | 740
:::

Nothing waits for anything else to finish: the bar is still opening when the name starts, so four moves read as one. `sw-quick` and `sw-slow` scale all four together.

::: example two replay nocode
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><div class="sw-v-lower sw-in-build sw-out-build" style="--sw-hold: 2.5s"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><b>On the left, from the left.</b> <code>sw-in-build sw-out-build</code></p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/desk-cafe.jpg" alt="" loading="lazy"><div class="sw-v-lower sw-v-lower-right sw-in-build sw-out-build" style="--sw-hold: 2.5s"><span class="sw-v-lower-tile">{{icon person}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Name of the guest</b><small class="sw-v-lower-line">What they do</small></span></div></div><p class="sw-small"><b>On the right, from the right.</b> The same two classes. The bar knows which end its square is at</p></div>
:::

With `sw-out-build` beside it, the bar arrives, stays for `--sw-hold` and leaves: the words go, the bar closes back into the square, and the square goes last. The hold is four seconds unless you say otherwise; here it is two and a half.

## The other entrances

Every family on [the motion page](/motion/entrances/) works on the bar, moving it as one piece. Try them in the stage at the top.

| Entrance | Classes beside `sw-v-lower` | When |
| --- | --- | --- |
| Build | `sw-in-build` | The standard. When in doubt, this one |
| Slide, from its side | `sw-in-slide sw-from-left sw-slow` | Plainer: the bar comes out from behind its own edge, whole |
| Slide up | `sw-in-slide sw-from-bottom sw-slow` | Quieter. For a talk, an interview |
| Slide down | `sw-in-slide sw-from-top sw-slow` | For the small bar at the top |
| Slide fade | `sw-in-fade sw-from-left sw-slow` | It travels a short way and clears. For a soft picture |
| Line | `sw-in-line sw-from-left sw-slow` | One drawn edge crosses and leaves the bar behind it |
| Blur | `sw-in-blur sw-from-left sw-slow` | Over slow footage: a walk, a landscape |
| Wipe | `sw-in-wipe sw-from-left sw-slow` | Nothing moves but the edge. The plainest |

A bar on the right takes `sw-from-right` where these say left. Pick one entrance for a video and use it for every lower third in that video.

### Words only

No bar: white words on a darkened lower edge. A hairline draws from the left, the name comes up out of it and the line drops down from it. Three entrances, one on each part, ordered with `sw-after`.

::: example flush replay
<div class="sw-v-frame sw-v-shade">
<img class="sw-v-ground" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-v-lower-plain"><span class="sw-v-lower-text"><b class="sw-v-lower-name sw-in-slide sw-from-bottom sw-slow sw-after-3">The road down to the water</b><i class="sw-v-lower-rule sw-in-wipe sw-from-left sw-slow"></i><small class="sw-v-lower-line sw-in-slide sw-from-top sw-slow sw-after-5">Day three</small></span></div>
</div>
:::

## How it leaves

The way it came, faster. Each of these waits a second so that you can see it go.

::: example two replay nocode
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><div class="sw-v-lower sw-out-build" style="--sw-out-delay: 1s"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><b>Build.</b> <code>sw-out-build</code></p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><div class="sw-v-lower sw-out-slide sw-to-left" style="--sw-out-delay: 1s"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><b>Slide.</b> <code>sw-out-slide sw-to-left</code></p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/camera-street.jpg" alt="" loading="lazy"><div class="sw-v-lower sw-out-fade sw-to-left" style="--sw-out-delay: 1s"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><b>Fade.</b> <code>sw-out-fade sw-to-left</code>, the safe one for everything</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/mountain-road.jpg" alt="" loading="lazy"><div class="sw-v-lower sw-out-blur" style="--sw-out-delay: 1s"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><b>Blur.</b> <code>sw-out-blur</code></p></div>
:::

How long to hold: four seconds for up to six words, and a second more for every three words after that. A lower third that needs more than eight seconds has too much in it.

## Where the person stands

The bar lands in the corner the situation gives it, so leave it that corner before you press record.

::: do
{{art with-lower}}
---
Right of the middle, eyes on the upper line. The lower left is clear.
:::
::: dont
{{art with-lower-clash}}
---
On the left. The bar lands on a shoulder and one of them has to lose.
:::

## What goes in it

The same bar says different things. The square tells the viewer which: a face for a person, an icon or a number for anything else.

::: example 
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/desk-hands.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile">{{icon talk}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Naming things first</b><small class="sw-v-lower-line">Talking about</small></span></div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/desk-minimal.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile sw-v-lower-tile-no">02</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">The part nobody records</b><small class="sw-v-lower-line">Chapter 2 of 3</small></span></div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/canal-evening.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-v-lower-top"><span class="sw-v-lower-tile">{{icon pin}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">The old town</b><small class="sw-v-lower-line">Recorded here</small></span></div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/city-bench.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile">{{icon globe}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">imswarnil.com</b><small class="sw-v-lower-line">The written version is here</small></span></div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/mountain-road.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile">{{icon audio}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Name of the track</b><small class="sw-v-lower-line">Who made it, and the licence</small></span></div>
</div>
:::

| It says | The square | The name | The line |
| --- | --- | --- | --- |
| Who is talking | Their face | Their name | What they do, or where to find them |
| What this part is about | A speech mark | The topic | "Talking about" |
| A chapter | Its number | The chapter's name, as it is written under the video | "Chapter 2 of 3" |
| A place, at the top | A pin | The place | "Recorded here", or the day of the trip |
| An address | A globe | The address, short enough to type | What is there |
| Music | A note | The track | Who made it, and the licence, as the licence asks |

For a place on the internet with a mark of its own, see [Social](/video/social/). For a bar that asks the viewer to do something, see [Asks](/video/asks/): those stand on the right.

### One line

Leave the second line out and the bar closes up round the name.

::: example 
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b></span></div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/desk-coffee.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile">{{icon info}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Recorded in one take</b></span></div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-text"><b class="sw-v-lower-name">No square, one line</b></span></div>
</div>
:::

## Four grounds

The bar is the page's colour unless the picture gives it a reason not to be.

::: example 
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-v-lower-soft"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/desk-minimal.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-v-lower-ink"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
<div class="sw-v-frame sw-v-shade" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-v-lower-plain"><span class="sw-v-lower-text"><b class="sw-v-lower-name">The road down</b><i class="sw-v-lower-rule"></i><small class="sw-v-lower-line">Day three</small></span></div>
</div>
:::

| Ground | Class | Use it when |
| --- | --- | --- |
| The page's colour | none | Nearly always |
| Soft | `sw-v-lower-soft` | The picture behind is already white, and the bar needs an edge |
| Ink | `sw-v-lower-ink` | The picture is pale or busy and a light bar would be lost |
| Words only | `sw-v-lower-plain`, with `sw-v-shade` on the frame | A quiet shot that a bar would spoil. White words, a rule between them |

One ground per video, like the entrance.

## The words

- The name is the person's name as they write it, or the fewest words that say what this is. Twenty-eight characters at most.
- The line is one fact. Forty characters at most, or two lines for a guest. No full stop.
- Sentence case. No capitals for emphasis.
- An address is written the way it is typed: `imswarnil.com`, with nothing before it.
- A chapter's name is the same words as in the chapter list under the video, so the two agree.

## Rules

::: do
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
---
On the side the situation gives it, one at a time, clear of the face.
:::
::: dont
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<div class="sw-v-lower" style="left:50%;translate:-50% 0"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
---
Centred. It is under the chin of the person it names, and it belongs to neither side.
:::
::: do
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/city-bench.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-v-lower-right"><span class="sw-v-lower-tile">{{icon person}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Name of the guest</b><small class="sw-v-lower-line">What they do</small></span></div>
</div>
---
The second speaker on the right, once the first bar has gone.
:::
::: dont
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/city-bench.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
<div class="sw-v-lower sw-v-lower-right"><span class="sw-v-lower-tile">{{icon person}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Name of the guest</b><small class="sw-v-lower-line">What they do</small></span></div>
</div>
---
Two people named at once. The viewer reads neither, and the picture has a bar across its whole foot.
:::
::: do
One entrance for the whole video. The fourth lower third arrives exactly as the first did.
:::
::: dont
A new entrance each time, to keep things interesting. The viewer starts watching the bars and stops reading them.
:::

- One bar in one style. The place changes with the situation; the bar does not.
- Never centred, and never two people named at once. Name one, let it leave, then name the other.
- Never over a face, a hand that is doing something, or words that are already in the shot.
- Say it out loud as well. A lower third helps a viewer with the sound off; it does not replace telling a listener who is speaking.
- Bring it in once the person has started talking, not on the cut. A beat after the cut is enough.
