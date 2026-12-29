---
title: Live
summary: What a stream needs that a finished video does not: three waiting scenes, the word Live, a window for comments, a mat for the camera, and a bar that says what is being talked about.
group: Whole frames
order: 100
css: live
icon: record
---

::: anatomy flush
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner">Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
<div class="sw-v-chat">
<span class="sw-v-chat-head">{{icon talk}}Comments</span>
<p class="sw-v-chat-row"><b>Asha</b><span>Which microphone is that?</span></p>
<p class="sw-v-chat-row"><b>Daniel</b><span>The sound is good today</span></p>
<p class="sw-v-chat-row"><b>Mei</b><span>Can you show the folder again?</span></p>
</div>
</div>
---
.sw-v-chip-corner | The word Live | Top left, for as long as the stream is live. It does not blink and it is not red | right
.sw-v-mark | The mark | Top right, as on every video | left
.sw-v-lower | A lower third | Low on the left. Who is talking, or the one question being answered | top
.sw-v-chat | Comments | Low on the right, the one corner still free. Three, four at most, read by somebody first | left
:::

Captions, when there are any, are low in the middle. Nothing else is added: if a new thing wants a place, one of these comes off first.

## A stream is the same video

A stream uses everything on the other pages. A person is named with a [lower third](/video/lower-thirds/). The mark is in the top right. A waiting scene is a [card](/video/titles/). Only five things on this page are new, and they are the things a recording never needs.

| Thing | Where | Class |
| --- | --- | --- |
| The word Live | Top left | `sw-v-chip sw-v-chip-corner` |
| Comments | Low on the right | `sw-v-chat` |
| The camera on a mat | Beside a shared screen | `sw-v-cam` |
| What is being talked about | Along the bottom | `sw-v-topic` |
| A line that keeps moving | On a waiting scene | `sw-v-wait` |

## The first five minutes

What is on screen, and when. The times are an example: yours follow what you say.

::: track 300 minutes
Starting soon | 0 | 120
The word Live | 120 | 300
Who is talking | 125 | 131
Comments | 180 | 300
One comment, answered | 240 | 250
:::

## What is being talked about

A bar along the bottom for the whole stream: the word Live, what is being talked about now, and what comes next. Someone who arrives half way through reads it and is caught up. Try how it arrives.

::: play flush build left
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-topic" data-ds-play>
<span class="sw-v-chip">Live</span>
<span class="sw-v-topic-text"><small>Now</small><b>Naming things before building them</b></span>
<span class="sw-v-topic-text"><small>Next</small><b>Your questions</b></span>
</div>
</div>
:::

Built, the bar opens from the left and Live, Now and Next follow in that order. Use the bar or lower thirds, not both. With the bar up, the word Live in the corner comes off: it is in the bar.

## Three waiting scenes

A stream has edges that a video does not: before it starts, while you are away, after it ends. Each gets a plain card with one line that keeps moving, so nobody arriving thinks the stream has frozen.

::: example replay two nocode
<div><div class="sw-v-frame sw-v-frame-page">
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-mark-word">swarnil</span></span>
<div class="sw-v-card">
<span class="sw-v-card-kicker">Starting soon</span>
<b class="sw-v-card-head">Naming things before building them</b>
<i class="sw-v-wait"></i>
<span class="sw-v-card-line">We start on the hour. Get a drink.</span>
</div>
</div><p class="sw-small"><b>Starting soon.</b> Before it starts</p></div>
<div><div class="sw-v-frame sw-v-frame-page">
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-mark-word">swarnil</span></span>
<div class="sw-v-card">
<span class="sw-v-card-kicker">Be right back</span>
<b class="sw-v-card-head">Two minutes</b>
<i class="sw-v-wait"></i>
<span class="sw-v-card-line">Still here. The chat is open.</span>
</div>
</div><p class="sw-small"><b>Be right back.</b> While you are away</p></div>
<div><div class="sw-v-frame sw-v-frame-page">
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-mark-word">swarnil</span></span>
<div class="sw-v-card">
<span class="sw-v-card-kicker">That is it for today</span>
<b class="sw-v-card-head">Thanks for being here</b>
<ul class="sw-v-places">
<li class="sw-v-place sw-in-build sw-after-2"><span class="sw-v-place-tile">{{brand youtube}}</span><b class="sw-v-place-name">@imswarnil</b><span class="sw-v-place-of">The recording stays here</span></li>
<li class="sw-v-place sw-in-build sw-after-5"><span class="sw-v-place-tile">{{icon globe}}</span><b class="sw-v-place-name">imswarnil.com</b><span class="sw-v-place-of">Everything else</span></li>
</ul>
</div>
</div><p class="sw-small"><b>That is it.</b> The last scene. The line stops, and the places to find you take its room, built a row at a time</p></div>
<div><p class="sw-small"><b>What a waiting scene says</b></p><p class="sw-small"><b>What this is</b>, in the small line: starting soon, be right back, that is it.</p><p class="sw-small"><b>What the stream is about</b>, as the large line. Someone arriving cold should know in one read.</p><p class="sw-small"><b>One plain sentence</b> under the moving line. A time only if you will keep to it.</p><p class="sw-small">It is the one card that keeps the mark, with the name beside it. Someone who has just arrived needs to know whose stream this is.</p></div>
:::

The moving line is the only thing in the whole system that goes round on video, and it is allowed because it says something true: this is still running. For a viewer who has asked for less motion it is still.

## The word Live

A word in a small ink box, top left, for as long as the stream is live. It does not blink, it has no light beside it, and it is not red.

::: example flush nocode
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner">Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
</div>
:::

It comes off the recording. A video watched next week is not live, and should not say so.

## Comments

A window low on the right, clear of the lower third and the mark. Three comments, four at most, the newest at the bottom.

::: example replay two nocode
<div><div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner">Live</span>
<div class="sw-v-chat sw-in-build sw-from-right">
<span class="sw-v-chat-head">{{icon talk}}Comments</span>
<p class="sw-v-chat-row"><b>Asha</b><span>Which microphone is that?</span></p>
<p class="sw-v-chat-row"><b>Daniel</b><span>The sound is good today</span></p>
</div>
</div><p class="sw-small"><b>The window arrives.</b> <code>sw-in-build sw-from-right</code>: it opens from its own edge of the frame, and the comments follow</p></div>
<div><div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner">Live</span>
<div class="sw-v-chat">
<span class="sw-v-chat-head">{{icon talk}}Comments</span>
<p class="sw-v-chat-row"><b>Asha</b><span>Which microphone is that?</span></p>
<p class="sw-v-chat-row"><b>Daniel</b><span>The sound is good today</span></p>
<p class="sw-v-chat-row sw-in-fade sw-from-bottom sw-after-6"><b>Mei</b><span>Can you show the folder again?</span></p>
</div>
</div><p class="sw-small"><b>A new comment.</b> <code>sw-in-fade sw-from-bottom</code> on the row: it rises into place, and the oldest is cut</p></div>
:::

```html
<div class="sw-v-chat sw-in-build sw-from-right">
  <span class="sw-v-chat-head">Comments</span>
  <p class="sw-v-chat-row"><b>Asha</b><span>Which microphone is that?</span></p>
  <p class="sw-v-chat-row"><b>Daniel</b><span>The sound is good today</span></p>
</div>
```

The window shows a name and what was said. It does not show a picture of the person, a badge, a count or the time. Comments go on screen only after somebody has read them: never straight from the chat.

### One comment, answered

When you answer a question, put that one question on screen and take the window away. It is a lower third: the speech mark, the question, and who asked. A guest is named the same way: their name as they write it, and one line they have agreed to.

::: example replay two nocode
<div><div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner">Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-lower sw-in-build"><span class="sw-v-lower-tile">{{icon talk}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Which microphone is that?</b><small class="sw-v-lower-line">Asked by Asha</small></span></div>
</div><p class="sw-small"><b>A question.</b> Shorten a long one to its first sentence. Read the whole of it out loud</p></div>
<div><div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner">Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-lower sw-in-build sw-after-6"><span class="sw-v-lower-tile">{{icon person}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Name of the guest</b><small class="sw-v-lower-line">What they do, in their words</small></span></div>
</div><p class="sw-small"><b>A guest.</b> Once when they first speak and again after any long gap. Two people on screen get one lower third each, one after the other, never together</p></div>
:::

## The camera and a screen

When you are showing a screen, the screen takes the room and the camera sits on a mat beside it, with a name under it. The dashed shape is the place for the screen.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-desk">
<span class="sw-v-slot">Your screen</span>
<div class="sw-v-cam sw-in-build sw-from-right"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"><span class="sw-v-cam-name">Swarnil Singhai<small>imswarnil.com</small></span></div>
</div>
</div>
:::

The mat is the page's colour with a rounded corner. It is not a ring, a glow or a shape: a camera picture is a rectangle and stays one.

## Using these in a streaming tool

Most streaming tools can show a web page as a layer over the camera. Each piece here is plain HTML, so each can be a layer. Give the frame `sw-v-frame-clear` and it has nothing behind it: only the bar, the chip or the window is drawn, and the camera shows through the rest.

```html
<div class="sw-v-frame sw-v-frame-clear">
  <span class="sw-v-chip sw-v-chip-corner">Live</span>
  <div class="sw-v-lower sw-in-build">…</div>
</div>
```

Make the layer the size of the stream, 1920 by 1080, and the frame fills it. Showing the layer plays the entrance. Hiding it is a cut.

## Rules

::: do
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><span class="sw-v-chip sw-v-chip-corner">Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b></span></div></div>
---
The word Live, a name when someone starts talking, and comments that somebody has read.
:::
::: dont
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><span class="sw-v-chip sw-v-chip-corner">Live</span><div class="sw-v-topic"><span class="sw-v-chip">Goal</span><span class="sw-v-topic-text"><small>A count of viewers</small><b>A goal bar</b></span><span class="sw-v-topic-text"><small>An alert</small><b>Every time somebody follows</b></span></div><div class="sw-v-chat" style="bottom:30%"><span class="sw-v-chat-head">{{icon talk}}Straight from the chat</span><p class="sw-v-chat-row"><b>Anyone</b><span>Unread</span></p></div></div>
---
A count of viewers, a goal bar, an alert that takes the frame every time somebody follows. They are for the person streaming, not for the person watching.
:::

- Nothing flashes, and nothing plays a sound on its own.
- No timer counting down on screen unless you will start when it reaches nought.
- Everything a viewer needs is said out loud as well.
- Check the scenes with the camera on. A bar that looked fine on grey can sit across your hands.
