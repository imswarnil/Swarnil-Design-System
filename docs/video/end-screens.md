---
title: End screens
summary: The last twenty seconds: marked places for the next video, a playlist and the subscribe button, and a few plain words beside them.
group: Whole frames
order: 80
css: end
icon: tv
---

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-end">
<div class="sw-v-end-words">
<b class="sw-v-end-title sw-in-slide sw-from-bottom sw-slow" data-sw-split="words">Watch this next</b>
<span class="sw-v-end-line sw-in-fade sw-from-bottom sw-after-5">The part I left out of this one.</span>
<span class="sw-v-end-sub"><span class="sw-v-slot sw-v-slot-round">Subscribe</span><span class="sw-v-end-label">Subscribe</span></span>
</div>
<div class="sw-v-end-col"><span class="sw-v-end-label">Next video</span><span class="sw-v-slot">Video</span></div>
</div>
</div>
:::

## What an end screen is

YouTube lets you put a few things over the end of a video that a viewer can press: another video, a playlist, the subscribe button. They can be on screen for the last five to twenty seconds, and there can be up to four of them.

Those things are drawn by YouTube, on top of your picture. So the end screen you make is the frame behind them: it leaves room where each one will sit, and says something beside them.

The dashed shapes on this page are **places, not pictures**. They show where YouTube's own elements go. Nothing of yours is drawn where a place is, and the dashes are taken out before you render.

```html
<div class="sw-v-frame sw-v-frame-page">
  <div class="sw-v-end">
    <div class="sw-v-end-words">
      <b class="sw-v-end-title">Watch this next</b>
      <span class="sw-v-end-line">The part I left out of this one.</span>
    </div>
    <div class="sw-v-end-col">
      <span class="sw-v-end-label">Next video</span>
      <span class="sw-v-slot">Video</span>
    </div>
  </div>
</div>
```

## One video

Words on the left, the next video on the right, the subscribe button under the words. This is the one to use when you know exactly which video should follow.

::: example flush
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-end">
<div class="sw-v-end-words">
<b class="sw-v-end-title">Watch this next</b>
<span class="sw-v-end-line">The part I left out of this one.</span>
<span class="sw-v-end-sub"><span class="sw-v-slot sw-v-slot-round">Subscribe</span><span class="sw-v-end-label">Subscribe</span></span>
</div>
<div class="sw-v-end-col"><span class="sw-v-end-label">Next video</span><span class="sw-v-slot">Video</span></div>
</div>
</div>
:::

## Two videos

Two side by side, with the words in a row underneath. One is the video you chose. Let YouTube choose the other for each viewer; it is usually better at it.

::: example flush
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-end sw-v-end-two">
<div class="sw-v-end-col"><span class="sw-v-end-label">Next video</span><span class="sw-v-slot">Video</span></div>
<div class="sw-v-end-col"><span class="sw-v-end-label">Best for you</span><span class="sw-v-slot">Video</span></div>
<div class="sw-v-end-words"><b class="sw-v-end-title">Thanks for watching</b><span class="sw-v-end-sub"><span class="sw-v-slot sw-v-slot-round">Subscribe</span><span class="sw-v-end-label">Subscribe</span></span></div>
</div>
</div>
:::

## A video and a playlist

For a video that is part of a series. The next part is large, and the whole series sits beside it.

::: example flush
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-end sw-v-end-list">
<div class="sw-v-end-col"><span class="sw-v-end-label">Next video</span><span class="sw-v-slot">Video</span></div>
<div class="sw-v-end-col">
<div class="sw-v-end-words"><b class="sw-v-end-title">More like this</b><span class="sw-v-end-line">The whole series, in order.</span></div>
<div class="sw-v-end-col"><span class="sw-v-end-label">The series</span><span class="sw-v-slot">Playlist</span></div>
<span class="sw-v-end-sub"><span class="sw-v-slot sw-v-slot-round">Subscribe</span><span class="sw-v-end-label">Subscribe</span></span>
</div>
</div>
</div>
:::

## On ink

Any of the three on a dark frame: `data-sw-theme="dark"` on the frame. A dark end screen is easier on the eye after a dark video, and YouTube's elements stand out on it.

::: example flush
<div class="sw-v-frame sw-v-frame-page" data-sw-theme="dark">
<div class="sw-v-end sw-v-end-two">
<div class="sw-v-end-col"><span class="sw-v-end-label">Next video</span><span class="sw-v-slot">Video</span></div>
<div class="sw-v-end-col"><span class="sw-v-end-label">Best for you</span><span class="sw-v-slot">Video</span></div>
<div class="sw-v-end-words"><b class="sw-v-end-title">Thanks for watching</b><span class="sw-v-end-sub"><span class="sw-v-slot sw-v-slot-round">Subscribe</span><span class="sw-v-end-label">Subscribe</span></span></div>
</div>
</div>
:::

## The twenty seconds

| Second | What happens |
| --- | --- |
| 0 | A cut, or a dip, from the last shot to the end screen. You are still talking |
| 0 to 1 | The words arrive, a word at a time |
| 1 | YouTube's elements appear in their places. Nothing of yours moves after this |
| 1 to 18 | The frame is still. Say what the next video is and why it follows this one |
| 18 to 20 | The sting, or a fade to ink |

Twenty seconds is the most you get. Ten is often enough: one sentence about the next video, and stop.

## The words

- **The title** is four words at most: "Watch this next", "More like this", "Thanks for watching".
- **The line** is one sentence about the video on the right. What is in it, not that it exists.
- **The label** over a place names what goes there, for you while you are lining things up. Leave it in if it helps the viewer, or take it out with the dashes.
- Do not write "click here", an arrow, or anything that points. The element is the thing to press, and it looks like it.

## Lining it up

The places here are drawn to the shapes YouTube uses: a video is sixteen by nine and the subscribe button is round. Their exact sizes are set in YouTube's own editor, not by you, and they have changed before.

So work in this order.

1. Render the end screen with the dashed places showing.
2. Add the elements in YouTube's editor and drag each one over its place.
3. If one does not fit, change the frame, not the element. Then render again without the dashes.

Keep every place inside the title-safe area. YouTube will not let an element sit at the very edge.

## In a short

There is no end screen in a short: the app loops it or moves on. End on the last frame of the video and let the caption underneath do the asking.

## Rules

::: do
A plain frame, a few words on the left, places on the right.
:::
::: dont
The last shot still playing behind the elements. Two moving things, and the one the viewer can press is the smaller.
:::
::: do
One sentence, said out loud, about the video you are sending them to.
:::
::: dont
A list of everything else: every place you can be found, a discount code and a reminder to like the video. Asked for five things, a viewer does none.
:::

- At most three places and the subscribe button. Four things in all.
- Nothing of yours moves once the elements are up.
- The corner mark comes off. The top right belongs to the platform here.
- The same layout at the end of every video, so a returning viewer knows where to look.
