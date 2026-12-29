---
title: Asks
summary: Like, share, subscribe, comment, the next one, another place. Each ask has a shape of its own, and stands low on the right, where a lower third never does.
group: Over the picture
order: 25
css: ask
icon: megaphone
---

::: play flush build right
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<div class="sw-v-ask sw-v-ask-sub" data-ds-play><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-ask-btn">Subscribe</span><span class="sw-v-ask-bell">{{icon bell}}</span></div>
</div>
:::

An ask is the few seconds in which a video asks the viewer for something. **Build** is the entrance made for each of them, and it means something different to each: press Replay.

## Left tells, right asks

A lower third tells you something and stands on the left. An ask wants something from you and stands on the right, low, on the same line, in the corner of the line words keep to. Which side a thing arrives on says which kind it is before a word of it is read.

::: anatomy flush
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/photos/desk-hands.jpg" alt="" loading="lazy">
<i class="sw-v-guides"></i>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
<p class="sw-v-caption sw-v-caption-up">So write it down before you open the editor.</p>
<div class="sw-v-ask sw-v-ask-like"><span class="sw-v-ask-tile">{{icon thumb}}</span><span class="sw-v-ask-text"><b>Like this video</b></span></div>
</div>
---
.sw-v-lower | A lower third | Low on the left. It tells: who, what, where | top
.sw-v-ask | An ask | Low on the right, on the same line. It asks | top
.sw-v-caption | Captions | Low in the middle, raised while either of the other two is up | top
.sw-v-mark | The mark | Top right, as always. An ask never goes up there | left
:::

The two are drawn together here to show the places. In a video they are never up at the same moment: one thing at a time.

```html
<div class="sw-v-ask sw-v-ask-like sw-in-build sw-out-build">
  <span class="sw-v-ask-tile">{{icon thumb}}</span>
  <span class="sw-v-ask-text"><b>Like this video</b></span>
</div>
```

## Six asks, six shapes

Each has a shape that is its own, so it is known before it is read, and one short entrance that belongs to it.

::: example two replay nocode
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-like sw-in-build sw-out-build" style="--sw-hold: 2.5s"><span class="sw-v-ask-tile">{{icon thumb}}</span><span class="sw-v-ask-text"><b>Like this video</b></span></div></div><p class="sw-small"><b>Like.</b> One button of ink. It lands a little past its size and settles, and the thumb nods once: <code>sw-v-ask-like</code></p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/desk-cafe.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-share sw-in-build sw-out-build" style="--sw-hold: 2.5s; --sw-in-delay: 0.5s"><span class="sw-v-ask-text"><b>Share this video</b><small>With one person who would use it</small></span><span class="sw-v-ask-tile">{{icon send}}</span></div></div><p class="sw-small"><b>Share.</b> A pill that ends in a round button, the way a message does. The button is there first and the pill opens out of it: <code>sw-v-ask-share</code></p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-sub sw-in-build sw-out-build" style="--sw-hold: 3.4s; --sw-in-delay: 1s"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-ask-btn">Subscribe</span><span class="sw-v-ask-bell">{{icon bell}}</span></div></div><p class="sw-small"><b>Subscribe.</b> A bar that starts at the face. Two beats later the button is pressed and the bell takes the ink and rings: <code>sw-v-ask-sub</code></p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/desk-minimal.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-comment sw-in-build sw-out-build" style="--sw-hold: 3s; --sw-in-delay: 1.5s"><span class="sw-v-ask-text"><b>What would you have left out?</b><small>{{icon talk}}Tell me in the comments</small></span></div></div><p class="sw-small"><b>Comment.</b> A speech bubble, with one corner left sharp. It grows out of that corner. It holds a question, not an instruction: <code>sw-v-ask-comment</code></p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-next sw-in-build sw-out-build" style="--sw-hold: 4s; --sw-in-delay: 2s"><img class="sw-v-ask-pic" src="/assets/photos/desk-notebook.jpg" alt=""><span class="sw-v-ask-text"><small>Next</small><b>The part I left out</b></span><i class="sw-v-ask-time"></i></div></div><p class="sw-small"><b>The next one.</b> Its picture on a mat. It slides in from the edge, and a line runs out for as long as it is up: <code>sw-v-ask-next</code></p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/canal-evening.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-follow sw-in-build sw-out-build" style="--sw-hold: 2.5s; --sw-in-delay: 2.5s">{{brand instagram}}<span class="sw-v-ask-text"><b>@imswarnil</b><small>Instagram</small></span></div></div><p class="sw-small"><b>Another place.</b> A pill led by the place's own mark. It comes up from below and the mark lands in it: <code>sw-v-ask-follow</code></p></div>
:::

| Ask | Beside `sw-v-ask` | Its shape | Stays | Leaves |
| --- | --- | --- | --- | --- |
| Like this video | `sw-v-ask-like` | A button of ink, a thumb in a round window | 3 seconds | Shrinks a little and clears |
| Share this video | `sw-v-ask-share` | A pill of the page's colour that ends in a round button | 4 seconds | Closes back into the button |
| Subscribe | `sw-v-ask-sub` | A bar: the face, the name, a button, the bell | 5 seconds, for both beats | Closes back into the face |
| Leave a comment | `sw-v-ask-comment` | A speech bubble with one sharp corner | 5 seconds. It is a question and has to be read | Folds back into the corner |
| Watch the next one | `sw-v-ask-next` | A picture on a mat, its name, a line that runs out | 6 seconds | Slides back out to the right |
| Follow somewhere else | `sw-v-ask-follow` | A pill led by a mark, then the handle | 4 seconds | Goes back down |

`--sw-hold` on the ask is how long it stays. With `sw-out-build` beside `sw-in-build` it arrives, stays that long, and leaves the way it came.

## Subscribe, in two beats

First the ask, then what to do after it. The button holds the ink for the first beat. Then it is pressed and goes quiet, and the bell beside it takes the ink and rings once.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<div class="sw-v-ask sw-v-ask-sub sw-in-build sw-out-build" style="--sw-hold: 3.6s"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-ask-btn">Subscribe</span><span class="sw-v-ask-bell">{{icon bell}}</span></div>
</div>
:::

::: track 5600
The face | 0 | 400
The bar opens | 150 | 700
The name, the button | 350 | 830
The button is pressed | 1400 | 1800
The bell rings | 1640 | 2690
Still | 2690 | 4300
It leaves | 4300 | 5000
:::

```html
<div class="sw-v-ask sw-v-ask-sub sw-in-build sw-out-build">
  <span class="sw-v-ask-tile">S<img class="sw-v-face" src="me.jpg" alt=""></span>
  <span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span>
  <span class="sw-v-ask-btn">Subscribe</span>
  <span class="sw-v-ask-bell">{{icon bell}}</span>
</div>
```

The square holds [the face](/video/mark/#the-square-holds-a-face), as it does in a lower third. Leave the bell out and it is one beat.

## When, in a whole video

Each ask once, after the video has given the viewer a reason, and said out loud at the same moment.

::: track 600 minutes
Who is talking, on the left | 20 | 26
Like, after the first thing worth it | 95 | 98
A question for the comments | 300 | 305
Subscribe, once it has earned it | 470 | 475
The next one | 560 | 566
The end screen | 580 | 600
:::

Four asks in ten minutes is the most. A video that asks every minute is an advert for itself.

## Upright

The right-hand side of a short is the app's own like, comment and share buttons. So an ask stops short of them and stands on the raised line, where a lower third stands in a short. The subscribe bar is too long for the width and is set in two rows.

::: example grid replay nocode
<div><div class="sw-v-frame sw-v-frame-tall" style="max-width:15rem;margin-inline:auto"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy" style="object-position:62% 50%"><i class="sw-v-guides sw-v-guides-cover"></i><div class="sw-v-ask sw-v-ask-like sw-in-build sw-out-build" style="--sw-hold: 2.5s"><span class="sw-v-ask-tile">{{icon thumb}}</span><span class="sw-v-ask-text"><b>Like this video</b></span></div></div></div>
<div><div class="sw-v-frame sw-v-frame-tall" style="max-width:15rem;margin-inline:auto"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><i class="sw-v-guides sw-v-guides-cover"></i><div class="sw-v-ask sw-v-ask-sub sw-in-build sw-out-build" style="--sw-hold: 3.4s; --sw-in-delay: 0.6s"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-ask-btn">Subscribe</span><span class="sw-v-ask-bell">{{icon bell}}</span></div></div></div>
<div><div class="sw-v-frame sw-v-frame-tall" style="max-width:15rem;margin-inline:auto"><img class="sw-v-ground" src="/assets/photos/alley.jpg" alt="" loading="lazy"><i class="sw-v-guides sw-v-guides-cover"></i><div class="sw-v-ask sw-v-ask-comment sw-in-build sw-out-build" style="--sw-hold: 3s; --sw-in-delay: 1.2s"><span class="sw-v-ask-text"><b>Which street was this?</b><small>{{icon talk}}Tell me in the comments</small></span></div></div></div>
:::

In a short the app already has those three buttons, and they are right beside your ask. Say what to press and let the app's own button be the thing that is pressed.

## In a cut for a feed

Square and four by five: low on the right, on the same line as the bar on the left.

::: example two replay nocode
<div><div class="sw-v-frame sw-v-frame-square" style="max-width:20rem;margin-inline:auto"><img class="sw-v-ground" src="/assets/photos/desk-coffee.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-share sw-in-build sw-out-build" style="--sw-hold: 2.5s"><span class="sw-v-ask-text"><b>Share this video</b><small>With one person who would use it</small></span><span class="sw-v-ask-tile">{{icon send}}</span></div></div></div>
<div><div class="sw-v-frame sw-v-frame-feed" style="max-width:20rem;margin-inline:auto"><img class="sw-v-ground" src="/assets/photos/street-laundry.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-follow sw-in-build sw-out-build" style="--sw-hold: 2.5s; --sw-in-delay: 0.5s">{{brand instagram}}<span class="sw-v-ask-text"><b>@imswarnil</b><small>Instagram</small></span></div></div></div>
:::

## Another place

The pill takes any mark in [the set](/foundations/icons/), drawn in the colour of the words. A place with no mark in the set gets a plain icon and its name.

::: example two nocode
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/desk-coffee.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-follow">{{brand youtube}}<span class="sw-v-ask-text"><b>@imswarnil</b><small>YouTube</small></span></div></div></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-follow">{{brand github}}<span class="sw-v-ask-text"><b>imswarnil</b><small>GitHub</small></span></div></div></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/canal-town.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-follow">{{brand instagram}}<span class="sw-v-ask-text"><b>@imswarnil</b><small>Instagram</small></span></div></div></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/street-laundry.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-follow">{{brand x}}<span class="sw-v-ask-text"><b>@imswarnil</b><small>X</small></span></div></div></div>
:::

To say where you are with a name and a line, in the place people are named, use the lower third: that is [Social](/video/social/). The pill here is for the moment you ask somebody to go there.

## With captions

Captions run for the whole video, so an ask has to live with them. Raise the captions while an ask is up, exactly as for a lower third. The next one is narrow enough to stand beside them.

::: example two nocode
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/desk-hands.jpg" alt="" loading="lazy"><p class="sw-v-caption sw-v-caption-up">And that is the number nobody tells you about.</p><div class="sw-v-ask sw-v-ask-sub"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-ask-btn">Subscribe</span><span class="sw-v-ask-bell">{{icon bell}}</span></div></div><p class="sw-small"><b>The captions move.</b> <code>sw-v-caption-up</code> while the ask is up</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/desk-hands.jpg" alt="" loading="lazy"><p class="sw-v-caption">And that is the number nobody tells you about.</p><div class="sw-v-ask sw-v-ask-like sw-v-ask-up"><span class="sw-v-ask-tile">{{icon thumb}}</span><span class="sw-v-ask-text"><b>Like this video</b></span></div></div><p class="sw-small"><b>The ask moves.</b> <code>sw-v-ask-up</code> on every one, when captions are in the picture for the whole video</p></div>
:::

## The words

| Ask | Write | Not |
| --- | --- | --- |
| Like | "Like this video" | A reason, a plea, or a word shouted |
| Share | "Share this video", and who with | "Share with everyone" |
| Subscribe | Your name and your handle. The button says "Subscribe" | A promise of what is coming, or how often |
| Comment | One question with a short answer | "Comment below" |
| The next one | Its title, as it is written under it | "You will not believe" |
| Another place | The handle as it is typed there, then the place | An address with everything before the name |

## Rules

::: do
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-sub"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-ask-btn">Subscribe</span><span class="sw-v-ask-bell">{{icon bell}}</span></div></div>
---
A name, a handle and one button. That is everything the viewer needs.
:::
::: dont
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-sub"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>A count of subscribers here</small></span><span class="sw-v-ask-btn">Subscribe</span><span class="sw-v-ask-bell">{{icon bell}}</span></div></div>
---
A count: subscribers, likes, how many more to a round number. It is out of date the day after, and it turns an ask into a plea.
:::
::: do
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/desk-cafe.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-comment"><span class="sw-v-ask-text"><b>What would you have left out?</b><small>{{icon talk}}Tell me in the comments</small></span></div></div>
---
One ask, alone, low on the right.
:::
::: dont
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/desk-cafe.jpg" alt="" loading="lazy"><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div><div class="sw-v-ask sw-v-ask-like sw-v-ask-up"><span class="sw-v-ask-tile">{{icon thumb}}</span><span class="sw-v-ask-text"><b>Like this video</b></span></div><div class="sw-v-ask sw-v-ask-sub"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-ask-btn">Subscribe</span><span class="sw-v-ask-bell">{{icon bell}}</span></div></div>
---
Everything at once. Three things to read in four seconds, and the picture is gone behind them.
:::
::: do
After the first thing in the video that was worth the viewer's time.
:::
::: dont
In the first half minute, before the video has given anything. Nobody likes a video they have not seen yet.
:::

- One ask at a time, and never while a lower third is up.
- Each ask once in a video. Subscribe is not said twice.
- Never a count of anything, and never a number to reach.
- An ask never covers a face. If the person is on the right of the frame, raise it or wait for another shot.
- Nothing here is a real button. It shows what to press; the platform's own button is the one that is pressed.
- Say it out loud as it arrives. An ask with no voice behind it is a sticker.
