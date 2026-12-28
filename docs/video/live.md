---
title: Live
summary: What a stream needs that a finished video does not: three waiting scenes, the word Live, a window for comments, a mat for the camera, and a bar that says what is being talked about.
group: Whole frames
order: 100
css: live
icon: record
---

::: example flush
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner">Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S</span></span>
<div class="sw-v-lower"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
<div class="sw-v-chat">
<span class="sw-v-chat-head">{{icon talk}}Comments</span>
<p class="sw-v-chat-row"><b>Asha</b><span>Which microphone is that?</span></p>
<p class="sw-v-chat-row"><b>Daniel</b><span>The sound is good today</span></p>
<p class="sw-v-chat-row"><b>Mei</b><span>Can you show the folder again?</span></p>
</div>
</div>
:::

## A stream is the same video

A stream uses everything on the other pages. A person is named with a [lower third](/video/lower-thirds/). The mark is in the top right. A waiting scene is a [card](/video/titles/). Only five things on this page are new, and they are the things a recording never needs.

| Thing | Where | Class |
| --- | --- | --- |
| The word Live | Top left | `sw-v-chip sw-v-chip-corner` |
| Comments | Low on the right | `sw-v-chat` |
| The camera on a mat | Beside a shared screen | `sw-v-cam` |
| What is being talked about | Along the bottom | `sw-v-topic` |
| A line that keeps moving | On a waiting scene | `sw-v-wait` |

## Using these in a streaming tool

Most streaming tools can show a web page as a layer over the camera. Each piece here is plain HTML, so each can be a layer.

Give the frame `sw-v-frame-clear` and it has nothing behind it: only the bar, the chip or the window is drawn, and the camera shows through the rest.

```html
<div class="sw-v-frame sw-v-frame-clear">
  <span class="sw-v-chip sw-v-chip-corner">Live</span>
  <div class="sw-v-lower sw-in-slide sw-from-left sw-slow">…</div>
</div>
```

Make the layer the size of the stream, 1920 by 1080, and the frame fills it. Showing the layer plays the entrance. Hiding it is a cut.

## Three waiting scenes

A stream has edges that a video does not: before it starts, while you are away, after it ends. Each gets a plain card with one line that keeps moving, so nobody arriving thinks the stream has frozen.

### Starting soon

::: example flush
<div class="sw-v-frame sw-v-frame-page">
<span class="sw-v-mark"><span class="sw-v-mark-tile">S</span><span class="sw-v-mark-word">swarnil</span></span>
<div class="sw-v-card">
<span class="sw-v-card-kicker">Starting soon</span>
<b class="sw-v-card-head">Naming things before building them</b>
<i class="sw-v-wait"></i>
<span class="sw-v-card-line">We start on the hour. Get a drink.</span>
</div>
</div>
:::

### Be right back

::: example flush
<div class="sw-v-frame sw-v-frame-page">
<span class="sw-v-mark"><span class="sw-v-mark-tile">S</span><span class="sw-v-mark-word">swarnil</span></span>
<div class="sw-v-card">
<span class="sw-v-card-kicker">Be right back</span>
<b class="sw-v-card-head">Two minutes</b>
<i class="sw-v-wait"></i>
<span class="sw-v-card-line">Still here. The chat is open.</span>
</div>
</div>
:::

### That is it

The last scene. The line stops, and the places to find you take its room.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<span class="sw-v-mark"><span class="sw-v-mark-tile">S</span><span class="sw-v-mark-word">swarnil</span></span>
<div class="sw-v-card">
<span class="sw-v-card-kicker">That is it for today</span>
<b class="sw-v-card-head">Thanks for being here</b>
<ul class="sw-v-places sw-stagger sw-after-3">
<li class="sw-v-place sw-in-slide sw-from-bottom"><span class="sw-v-place-tile">{{brand youtube}}</span><b class="sw-v-place-name">@imswarnil</b><span class="sw-v-place-of">The recording stays here</span></li>
<li class="sw-v-place sw-in-slide sw-from-bottom"><span class="sw-v-place-tile">{{icon globe}}</span><b class="sw-v-place-name">imswarnil.com</b><span class="sw-v-place-of">Everything else</span></li>
</ul>
</div>
</div>
:::

What a waiting scene says:

- **What this is**, in the small line: starting soon, be right back, that is it.
- **What the stream is about**, as the large line. Someone arriving cold should know in one read.
- **One plain sentence** under the moving line. A time only if you will keep to it.

A waiting scene is the one card that keeps the mark, with the name beside it. Someone who has just arrived needs to know whose stream this is.

The moving line is the only thing in the whole system that goes round on video, and it is allowed because it says something true: this is still running. For a viewer who has asked for less motion it is still.

## The word Live

A word in a small ink box, top left, for as long as the stream is live. It does not blink, it has no light beside it, and it is not red.

::: example flush
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner">Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S</span></span>
</div>
:::

It comes off the recording. A video watched next week is not live, and should not say so.

## Comments

A window low on the right, clear of the lower third and the mark. Three comments, four at most, the newest at the bottom. A new one rises into place and the oldest is cut.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner">Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S</span></span>
<div class="sw-v-chat">
<span class="sw-v-chat-head">{{icon talk}}Comments</span>
<p class="sw-v-chat-row"><b>Asha</b><span>Which microphone is that?</span></p>
<p class="sw-v-chat-row"><b>Daniel</b><span>The sound is good today</span></p>
<p class="sw-v-chat-row sw-in-fade sw-from-bottom"><b>Mei</b><span>Can you show the folder again?</span></p>
</div>
</div>
:::

```html
<div class="sw-v-chat">
  <span class="sw-v-chat-head">{{icon talk}}Comments</span>
  <p class="sw-v-chat-row"><b>Asha</b><span>Which microphone is that?</span></p>
  <p class="sw-v-chat-row sw-in-fade sw-from-bottom"><b>Mei</b><span>Can you show the folder again?</span></p>
</div>
```

The window shows a name and what was said. It does not show a picture of the person, a badge, a count or the time. Comments go on screen only after somebody has read them: never straight from the chat.

### One comment, answered

When you answer a question, put that one question on screen and take the window away. It is a lower third: the speech mark, the question, and who asked.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner">Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S</span></span>
<div class="sw-v-lower sw-in-slide sw-from-left sw-slow"><span class="sw-v-lower-tile">{{icon talk}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Which microphone is that?</b><small class="sw-v-lower-line">Asked by Asha</small></span></div>
</div>
:::

Shorten a long question to its first sentence. Read the whole of it out loud.

## The camera and a screen

When you are showing a screen, the screen takes the room and the camera sits on a mat beside it, with a name under it. The dashed shape is the place for the screen.

::: example flush
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-desk">
<span class="sw-v-slot">Your screen</span>
<div class="sw-v-cam"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"><span class="sw-v-cam-name">Swarnil Singhai<small>imswarnil.com</small></span></div>
</div>
</div>
:::

The mat is the page's colour with a rounded corner. It is not a ring, a glow or a shape: a camera picture is a rectangle and stays one.

## What is being talked about

A bar along the bottom for the whole stream. The word Live, what is being talked about now, and what comes next. Someone who arrives half way through reads it and is caught up.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<span class="sw-v-mark"><span class="sw-v-mark-tile">S</span></span>
<div class="sw-v-topic sw-in-slide sw-from-bottom sw-slow">
<span class="sw-v-chip">Live</span>
<span class="sw-v-topic-text"><small>Now</small><b>Naming things before building them</b></span>
<span class="sw-v-topic-text"><small>Next</small><b>Your questions</b></span>
</div>
</div>
:::

Use the bar or lower thirds, not both. With the bar up, the word Live in the corner comes off: it is in the bar.

## A guest

A guest is named the way anyone is named: a lower third, once when they first speak and again after any long gap. Their name as they write it, and one line they have agreed to.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner">Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S</span></span>
<div class="sw-v-lower sw-in-slide sw-from-left sw-slow"><span class="sw-v-lower-tile">{{icon person}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Name of the guest</b><small class="sw-v-lower-line">What they do, in their words</small></span></div>
</div>
:::

Two people on screen at once get one lower third each, one after the other, never together.

## What goes where

| Corner | On a stream |
| --- | --- |
| Top left | The word Live |
| Top right | The mark |
| Low on the left | Lower thirds |
| Low on the right | Comments |
| Low in the middle | Captions |

Nothing else is added. If a new thing wants a place, one of these comes off first.

## Rules

::: do
The word Live, a name when someone starts talking, and comments that somebody has read.
:::
::: dont
A count of viewers, a goal bar, an alert that takes the frame every time somebody follows. They are for the person streaming, not for the person watching.
:::

- Nothing flashes, and nothing plays a sound on its own.
- No timer counting down on screen unless you will start when it reaches nought.
- Everything a viewer needs is said out loud as well.
- Check the scenes with the camera on. A bar that looked fine on grey can sit across your hands.
