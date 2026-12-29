---
title: Stings
summary: The mark arriving, alone in the frame, for a second or two. Ten of them, each counted out in frames.
group: Whole frames
order: 62
icon: zap
---

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-sting sw-v-sting-build"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-sting-word">swarnil</span></div>
</div>
:::

::: track 1500
The square lands `0 to 12` | 0 | 400
The bar opens `5 to 21` | 160 | 700
Its edge uncovers the name `5 to 21` | 160 | 700
The face comes in `0 to 42` | 0 | 1400
Still `to 45` | 1400 | 1500
:::

This is the build: the entrance of [a lower third](/video/lower-thirds/), at the size of the frame. A sting is two pieces, the square and the name, and one class on the sting says how they arrive. With less motion asked for they are simply there.

```html
<div class="sw-v-frame sw-v-frame-page">
  <div class="sw-v-sting sw-v-sting-build">
    <span class="sw-v-sting-tile">S<img class="sw-v-face" src="me.jpg" alt=""></span>
    <span class="sw-v-sting-word">swarnil</span>
  </div>
</div>
```

The tracks on this page count in frames, at thirty a second: the figures at the end of each name. The rule under the lanes is in seconds.

## Which one

Choose one for the start and use it on every video. The leaving one is for the end.

::: raw
<ul class="ds-s-pick">
<li><b><a href="#top">The build</a></b><code>sw-v-sting-build</code><span>45 frames</span><p>The one to start with. The first lower third in the video then arrives the same way.</p></li>
<li><b><a href="#the-pop">The pop</a></b><code>sw-v-sting-pop</code><span>45 frames</span><p>A video that should get going. The quickest to read.</p></li>
<li><b><a href="#the-draw">The draw</a></b><code>sw-v-sting-draw</code><span>54 frames</span><p>A video where something is made: a tutorial, a tool, a drawing.</p></li>
<li><b><a href="#typed">Typed</a></b><code>sw-v-sting-typed</code><span>45 frames</span><p>A video about writing, or about code.</p></li>
<li><b><a href="#the-cut">The cut</a></b><code>sw-v-sting-cut</code><span>54 frames</span><p>The first video somebody sees. It says what is made here before it says who makes it.</p></li>
<li><b><a href="#the-wipe">The wipe</a></b><code>sw-v-sting-wipe</code><span>45 frames</span><p>Between two parts of a long video. The sheet covers the cut.</p></li>
<li><b><a href="#the-shutter">The shutter</a></b><code>sw-v-sting-shutter</code><span>48 frames</span><p>The very first frame, or straight out of a dark shot.</p></li>
<li><b><a href="#the-turn">The turn</a></b><code>sw-v-sting-turn</code><span>45 frames</span><p>On a beat of the music. The only one that changes the whole frame at once.</p></li>
<li><b><a href="#from-a-line">From a line</a></b><code>sw-v-sting-open</code><span>48 frames</span><p>A talk, an interview, anything slow. The class goes on the square.</p></li>
<li><b><a href="#leaving">Leaving</a></b><code>sw-v-sting-leave</code><span>45 frames</span><p>The last second and a half of a video.</p></li>
</ul>
:::

## The pop

The square lands a little past its size and settles, the way a count or a badge does. The name comes out from behind it, and the square is moved over as it comes.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-sting sw-v-sting-pop"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-sting-word">swarnil</span></div>
</div>
:::

::: track 1500
The square lands `0 to 12` | 0 | 400
The name comes out `9 to 30` | 300 | 1000
The face comes in `0 to 42` | 0 | 1400
Still `to 45` | 1400 | 1500
:::

## The draw

The outline of the square is drawn the way [a line is drawn](/motion/drawing/) anywhere else here, and fills as it closes. The letter is what the fill shows first. The face comes into focus over it, and the name follows.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-sting sw-v-sting-draw"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""><svg class="sw-v-sting-line" viewBox="0 0 100 100" aria-hidden="true"><rect pathLength="1" x="1" y="1" width="98" height="98" rx="27"/></svg></span><span class="sw-v-sting-word">swarnil</span></div>
</div>
:::

::: track 1800
The line is drawn `0 to 21` | 0 | 700
It fills `14 to 21` | 455 | 700
The face, into focus `18 to 39` | 600 | 1300
The name `24 to 45` | 800 | 1500
Still `to 54` | 1500 | 1800
:::

The square holds one more piece, the line: an `svg` with one `rect` that says `pathLength="1"`.

## Typed

The name, a letter every three frames, with a bar standing after the last one down. Then the square lands and the name makes room for it.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-sting sw-v-sting-typed"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-sting-word" data-sw-split="letters">swarnil</span></div>
</div>
:::

::: track 1500
The name, letter by letter `0 to 21` | 0 | 700
The bar waits `18 to 27` | 600 | 900
The square lands `24 to 36` | 800 | 1200
Still `to 45` | 1200 | 1500
:::

The name says `data-sw-split="letters"`, and the script cuts it into letters. A name that is not seven letters long says how many it has: `style="--sw-v-sting-n: 5"`. With no script the name is there whole, and the square lands as before.

## The cut

Three words on three beats, hard cuts, nine frames each. The mark is the fourth beat, and the only one that lands softly.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-sting sw-v-sting-cut"><b class="sw-v-sting-beat">videos</b><b class="sw-v-sting-beat">writing</b><b class="sw-v-sting-beat">tools</b><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-sting-word">swarnil</span></div>
</div>
:::

::: track 1800
videos `0 to 9` | 0 | 300
writing `9 to 18` | 300 | 600
tools `18 to 27` | 600 | 900
The square lands `27 to 39` | 900 | 1300
The name `30 to 42` | 1000 | 1400
Still `to 54` | 1400 | 1800
:::

Each word is a `sw-v-sting-beat`, written before the square. Two to four of them. A beat is nine frames unless the sting says otherwise: `style="--sw-v-sting-beat: var(--sw-time-4)"` makes it twelve.

## The wipe

One grey sheet crosses the frame, edge to edge, and the mark is what it leaves behind. The sheet covers the whole frame at frame 12, so a cut made there is never seen.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-sting sw-v-sting-wipe"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-sting-word">swarnil</span></div>
</div>
:::

::: track 1500
The sheet crosses `0 to 24` | 0 | 800
The mark is under it `12` | 400 | 430
The mark settles `12 to 33` | 400 | 1100
Still `to 45` | 1100 | 1500
:::

## The shutter

The frame starts as the square: ink from edge to edge, with the letter in the middle of it. It closes down to the size of the mark, the face comes into focus over the letter, and the name comes out.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-sting sw-v-sting-shutter"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-sting-word">swarnil</span></div>
</div>
:::

::: track 1600
The frame closes `0 to 21` | 0 | 700
The face, into focus `18 to 39` | 600 | 1300
The name comes out `21 to 42` | 700 | 1400
Still `to 48` | 1400 | 1600
:::

## The turn

Two beats. The mark is cut to on the page's colour, a little large, and settles. At frame 15 the same frame is ink, and it settles again.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-sting sw-v-sting-turn"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-sting-word">swarnil</span></div>
</div>
:::

::: track 1500
On the page's colour `0 to 15` | 0 | 500
Turned to ink `15` | 500 | 530
It settles again `15 to 36` | 500 | 1200
Still `to 45` | 1200 | 1500
:::

## From a line

A hairline is drawn from left to right and opens into the square. This one is a class on the square, and the name arrives with an entrance from [the motion page](/motion/entrances/).

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-sting"><span class="sw-v-sting-tile sw-v-sting-open">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-sting-word sw-in-slide sw-from-left sw-slow sw-after-8">swarnil</span></div>
</div>
:::

::: track 1600
The line is drawn `0 to 15` | 0 | 495
It opens `15 to 33` | 495 | 1100
The name `19 to 40` | 640 | 1340
Still `to 48` | 1340 | 1600
:::

## Leaving

For the end of a video. The mark is there on the first frame and is read for one video beat. The name goes back behind the square, and the square goes last.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-sting sw-v-sting-leave"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-sting-word">swarnil</span></div>
</div>
:::

::: track 1500
It is read `0 to 21` | 0 | 700
The name goes back `21 to 33` | 700 | 1100
The square goes `33 to 40` | 1100 | 1340
Empty `to 45` | 1340 | 1500
:::

`--sw-out-delay` on the sting says how long it is read first. With less motion asked for, a sting that only leaves has left: its frame is empty.

Any other sting does all three, arrive, stay and leave, when the whole of it is given an exit from [the motion page](/motion/entrances/#arrive-stay-leave). At the start of a video a sting leaves on a cut to the first shot and needs none.

::: example replay two nocode
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-sting sw-v-sting-pop sw-out-fade" style="--sw-out-delay: 1.8s"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-sting-word">swarnil</span></div></div><p class="sw-small"><b>The pop, and it fades.</b> <code>sw-out-fade</code> on the sting, and <code>--sw-out-delay</code> for when</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-sting sw-v-sting-build sw-out-fade" style="--sw-out-delay: 1.8s"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-sting-word">swarnil</span></div></div><p class="sw-small"><b>The build, and it fades.</b> The bar and what it holds go together</p></div>
:::

## On ink, and over a picture

A sting stands on a plain ground. The build carries a ground of its own, so it is the one that can go over a picture.

::: example replay two nocode
<div><div class="sw-v-frame sw-v-frame-page sw-flip"><div class="sw-v-sting sw-v-sting-build"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-sting-word">swarnil</span></div></div><p class="sw-small"><b>On ink.</b> <code>sw-flip</code> on the frame. The bar is the page's colour and the name is ink</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/coast-cliffs.jpg" alt=""><div class="sw-v-sting sw-v-sting-build"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-sting-word">swarnil</span></div></div><p class="sw-small"><b>Over a picture.</b> Nothing is added: the bar is the ground, as it is for a lower third</p></div>
<div><div class="sw-v-frame sw-v-frame-page sw-flip"><div class="sw-v-sting sw-v-sting-pop"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-sting-word">swarnil</span></div></div><p class="sw-small"><b>The pop, on ink.</b> Every sting follows the frame it is in</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-sting sw-v-sting-shutter"><span class="sw-v-sting-tile">S</span><span class="sw-v-sting-word">swarnil</span></div></div><p class="sw-small"><b>With no picture.</b> The letter is the mark, as it is on the website</p></div>
:::

## Upright

In a short there is no room for the name beside the square, and the app already says who made it. The square alone, under a second, or the build made small.

::: example replay grid nocode
<div><div class="sw-v-frame sw-v-frame-tall" style="max-width:13rem"><div class="sw-v-sting sw-v-sting-pop"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span></div></div><p class="sw-small"><b>The pop, the square alone.</b> Twelve frames</p></div>
<div><div class="sw-v-frame sw-v-frame-tall" style="max-width:13rem"><div class="sw-v-sting sw-v-sting-shutter"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span></div></div><p class="sw-small"><b>The shutter, the square alone.</b> The frame closes, and the face comes into focus</p></div>
<div><div class="sw-v-frame sw-v-frame-tall" style="max-width:13rem"><div class="sw-v-sting sw-v-sting-build"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-sting-word">swarnil</span></div></div><p class="sw-small"><b>The build.</b> It stays a bar, and is made small enough to fit across</p></div>
:::

## For an editor

Every sting is made of the same few moves. Lengths are the system's own, and [the numbers page](/video/numbers/) has the four numbers of each curve.

| Move | Frames | Curve |
| --- | --- | --- |
| The square lands | 12 | Over: a little past, and back. From 40% of its size |
| A bar opens, a name comes out or slides | 21 | Glide |
| A line is drawn, the frame closes, a sheet crosses | 21, 21, 24 | Cross: even at both ends |
| The face comes in from a little wider | 42 | Glide, from 88% |
| The face comes into focus | 21 | Glide, from 12 pixels of blur at 1080p |
| A cut | 0 | None. The next thing is simply there |
| A name goes back, a square goes | 12, 7 | Leave |

## Rules

::: do
<div class="sw-v-frame sw-v-frame-page"><div class="sw-v-sting sw-v-sting-build"><span class="sw-v-sting-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-sting-word">swarnil</span></div></div>
---
One sting, the same on every video, under two seconds, after the first shot.
:::
::: dont
<div class="sw-v-frame sw-v-frame-page"><div class="sw-v-sting"><b class="sw-v-sting-beat" style="visibility:visible;place-items:start center;padding-top:calc(6 * var(--sw-v))">videos</b><span class="sw-v-sting-tile" style="rotate:-12deg">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-sting-word">swarnil</span><i style="position:absolute;inset:auto 0 calc(8 * var(--sw-v));height:var(--sw-v-rule);background:var(--sw-ink)"></i></div></div>
---
Two stings at once: a word that stays, a square that turns, a line under it. Each sting is one idea.
:::

- A sting is the square and the name. Nothing is added to them: no line under, no second colour, no sound that changes from video to video.
- The square always arrives before the name, or with it. The name never waits alone, except when it is being typed.
- A hard cut only in the cut and the turn. Everything else arrives on a curve.
- The same sting for a year. It is a mark, and a mark that changes is not one.
- How long a sting may be, and where it goes in a video, is on [the mark's page](/video/mark/#how-long-and-where).
