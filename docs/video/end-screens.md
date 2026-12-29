---
title: End screens
summary: The last twenty seconds. The next video, large, as a real picture. One more beside it. Your face, your name and a place for the subscribe button.
group: Whole frames
order: 80
css: end
icon: tv
---

::: anatomy flush
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-end sw-v-end-next">
<div class="sw-v-end-col"><span class="sw-v-end-label">Watch this next</span><span class="sw-v-slot">Video<img src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy"></span><b class="sw-v-end-name">The part I left out</b></div>
<div class="sw-v-end-col"><span class="sw-v-end-label">Or this one</span><span class="sw-v-slot">Video<img src="/assets/photos/desk-minimal.jpg" alt="" loading="lazy"></span><b class="sw-v-end-name">What I would buy again</b></div>
<div class="sw-v-end-sub"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-slot sw-v-slot-round">Subscribe</span></div>
</div>
</div>
---
.sw-v-end-col:first-child .sw-v-slot | The next video | Large, sixteen by nine, and a real picture: its own thumbnail. The platform lays its video element over it | top
.sw-v-end-col:first-child .sw-v-end-name | Its name | As it is written under that video. The platform shows a title only when a pointer is over its element | bottom
.sw-v-end-col:nth-child(2) .sw-v-slot | One more | Smaller. A second video, a playlist, or the one the platform picks for each viewer | right
.sw-v-end-sub .sw-v-ask-tile | Your face | The square, as in a lower third | left
.sw-v-end-sub .sw-v-slot-round | A place for the subscribe button | Round, because the platform's is. Nothing of yours is drawn in it | right
.sw-v-end-label | A label | It says what is in the place under it | left
:::

## Yours, and the platform's

A platform lets you put a few things over the end of a video that a viewer can press. They are drawn by the platform, on top of your picture. So an end screen is two layers, and you make the lower one.

::: example two nocode
<div><div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-end sw-v-end-next">
<div class="sw-v-end-col"><span class="sw-v-end-label">Watch this next</span><span class="sw-v-slot">Video<img src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy"></span><b class="sw-v-end-name">The part I left out</b></div>
<div class="sw-v-end-col"><span class="sw-v-end-label">Or this one</span><span class="sw-v-slot">Video<img src="/assets/photos/desk-minimal.jpg" alt="" loading="lazy"></span><b class="sw-v-end-name">What I would buy again</b></div>
<div class="sw-v-end-sub"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-slot sw-v-slot-round">Subscribe</span></div>
</div>
</div><p class="sw-small"><b>While you line it up.</b> Every place the platform will fill has a dashed edge and says what goes in it</p></div>
<div><div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-end sw-v-end-next sw-v-end-final">
<div class="sw-v-end-col"><span class="sw-v-end-label">Watch this next</span><span class="sw-v-slot">Video<img src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy"></span><b class="sw-v-end-name">The part I left out</b></div>
<div class="sw-v-end-col"><span class="sw-v-end-label">Or this one</span><span class="sw-v-slot">Video<img src="/assets/photos/desk-minimal.jpg" alt="" loading="lazy"></span><b class="sw-v-end-name">What I would buy again</b></div>
<div class="sw-v-end-sub"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-slot sw-v-slot-round">Subscribe</span></div>
</div>
</div><p class="sw-small"><b>What you render.</b> <code>sw-v-end-final</code> on the end screen: the dashes and their words are gone. Your pictures stay</p></div>
:::

Each place is a `sw-v-slot`. A slot may hold your own picture of what goes there, which is the thumbnail of the video the element will lead to. The platform's element lands on top of it. Where the platform draws nothing, your picture is still there and the frame is not full of holes.

What YouTube allows, as its help pages had it when this was written. Check before you rely on a number.

| | |
| --- | --- |
| When | The last 5 to 20 seconds of a video that is at least 25 seconds long |
| How many | Up to four elements on a wide video |
| What they can be | A video or a playlist, the subscribe button, another channel, a link |
| Where they are not shown | On the mobile website, in the music and kids apps, and to a viewer who has hidden them |
| Their size | Set in the platform's own editor, not by you. This page gives no sizes for that reason |

```html
<div class="sw-v-frame sw-v-frame-page">
  <div class="sw-v-end sw-v-end-next sw-in-build">
    <div class="sw-v-end-col">
      <span class="sw-v-end-label">Watch this next</span>
      <span class="sw-v-slot">Video<img src="next.jpg" alt=""></span>
      <b class="sw-v-end-name">The part I left out</b>
    </div>
    <div class="sw-v-end-col">
      <span class="sw-v-end-label">Or this one</span>
      <span class="sw-v-slot">Video<img src="other.jpg" alt=""></span>
      <b class="sw-v-end-name">What I would buy again</b>
    </div>
    <div class="sw-v-end-sub">
      <span class="sw-v-ask-tile">S<img class="sw-v-face" src="me.jpg" alt=""></span>
      <span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span>
      <span class="sw-v-slot sw-v-slot-round">Subscribe</span>
    </div>
  </div>
</div>
```

## How it arrives

In order of what matters: the next video opens from the left, its name comes with it, the second follows, then the row with your name, and your face lands last. It takes a little over a second. After that nothing of yours moves, because the platform's elements are about to sit on it.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-end sw-v-end-next sw-in-build">
<div class="sw-v-end-col"><span class="sw-v-end-label">Watch this next</span><span class="sw-v-slot">Video<img src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy"></span><b class="sw-v-end-name">The part I left out</b></div>
<div class="sw-v-end-col"><span class="sw-v-end-label">Or this one</span><span class="sw-v-slot">Video<img src="/assets/photos/desk-minimal.jpg" alt="" loading="lazy"></span><b class="sw-v-end-name">What I would buy again</b></div>
<div class="sw-v-end-sub"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-slot sw-v-slot-round">Subscribe</span></div>
</div>
</div>
:::

::: track 1500
The next video opens | 0 | 700
Its label and name | 0 | 700
One more | 240 | 940
Your name, the place | 480 | 1180
Your face lands | 720 | 1120
:::

`sw-in-build` on the end screen does all of it. Nothing else is needed on the parts.

## The twenty seconds

::: track 20000
You, still talking | 0 | 18000
The end screen arrives | 0 | 1200
The platform's elements | 1500 | 20000
The sting, or a fade to ink | 18000 | 20000
:::

| Second | What happens |
| --- | --- |
| 0 | A cut, or a dip, from the last shot to the end screen. You are still talking |
| 0 to 1.2 | The end screen is built |
| 1.5 | The platform's elements appear in their places. Set them to start here, not at 0 |
| 1.5 to 18 | The frame is still. Say what the next video is and why it follows this one |
| 18 to 20 | [The sting](/video/mark/#the-sting), or a fade to ink |

Twenty seconds is the most you get. Ten is often enough: one sentence about the next video, and stop.

## A series

For a video that is one part of a series, the large place is the next part. Its label carries the number, and the row of marks under its name says how far along the series this is. The second place is the whole series, as a playlist.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-end sw-v-end-next sw-in-build">
<div class="sw-v-end-col"><span class="sw-v-end-label"><span class="sw-v-end-no">4</span>Next in the series</span><span class="sw-v-slot">Video<img src="/assets/photos/street-laundry.jpg" alt="" loading="lazy"></span><b class="sw-v-end-name">The street with the washing</b><span class="sw-v-end-run"><i></i><i></i><i aria-current="true"></i><i></i><i></i><i></i></span></div>
<div class="sw-v-end-col"><span class="sw-v-end-label">The whole series</span><span class="sw-v-slot">Playlist<img src="/assets/photos/canal-town.jpg" alt="" loading="lazy"></span><b class="sw-v-end-name">Six mornings, in order</b></div>
<div class="sw-v-end-sub"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-slot sw-v-slot-round">Subscribe</span></div>
</div>
</div>
:::

```html
<span class="sw-v-end-label"><span class="sw-v-end-no">4</span>Next in the series</span>
<span class="sw-v-slot">Video<img src="part-4.jpg" alt=""></span>
<b class="sw-v-end-name">The street with the washing</b>
<span class="sw-v-end-run"><i></i><i></i><i aria-current="true"></i><i></i><i></i><i></i></span>
```

The mark with `aria-current` is the part that is ending. The ones before it are behind you and the ones after are still to come.

## Upright

A short has no end screen: the app loops it or moves on, and it draws nothing of yours to press. So the last two seconds are all your own. One column in the clear middle: the picture of the long version, its name, your face and your name. Say it out loud too, and put the link where the app lets you.

::: example grid replay nocode
<div><div class="sw-v-frame sw-v-frame-tall sw-v-frame-page" style="max-width:15rem;margin-inline:auto">
<div class="sw-v-end sw-v-end-next sw-v-end-final sw-in-build">
<div class="sw-v-end-col"><span class="sw-v-end-label">The long version</span><span class="sw-v-slot">Video<img src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy"></span><b class="sw-v-end-name">The part I left out</b></div>
<div class="sw-v-end-sub"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span></div>
</div>
</div></div>
<div><div class="sw-v-frame sw-v-frame-tall sw-v-frame-page" style="max-width:15rem;margin-inline:auto">
<i class="sw-v-guides sw-v-guides-cover"></i><div class="sw-v-end sw-v-end-next sw-v-end-final">
<div class="sw-v-end-col"><span class="sw-v-end-label">The long version</span><span class="sw-v-slot">Video<img src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy"></span><b class="sw-v-end-name">The part I left out</b></div>
<div class="sw-v-end-sub"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span></div>
</div>
</div></div>
<div><div class="sw-v-frame sw-v-frame-square sw-v-frame-page">
<div class="sw-v-end sw-v-end-next sw-v-end-final sw-in-build" style="--sw-in-delay: 0.6s">
<div class="sw-v-end-col"><span class="sw-v-end-label">The long version</span><span class="sw-v-slot">Video<img src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy"></span><b class="sw-v-end-name">The part I left out</b></div>
<div class="sw-v-end-sub"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span></div>
</div>
</div></div>
:::

The second frame shows what the app covers. The third is the same thing in a square cut for a feed.

## Other layouts

The first three are older and plainer: words, and places with nothing in them. Use one when you do not know yet which video will follow.

::: example two nocode
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-end">
<div class="sw-v-end-words">
<b class="sw-v-end-title">Watch this next</b>
<span class="sw-v-end-line">The part I left out of this one.</span>
<span class="sw-v-end-sub"><span class="sw-v-slot sw-v-slot-round">Subscribe</span><span class="sw-v-end-label">Subscribe</span></span>
</div>
<div class="sw-v-end-col"><span class="sw-v-end-label">Next video</span><span class="sw-v-slot">Video</span></div>
</div></div><p class="sw-small"><b>Words and one video.</b> <code>sw-v-end</code> alone</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-end sw-v-end-two">
<div class="sw-v-end-col"><span class="sw-v-end-label">Next video</span><span class="sw-v-slot">Video</span></div>
<div class="sw-v-end-col"><span class="sw-v-end-label">Best for you</span><span class="sw-v-slot">Video</span></div>
<div class="sw-v-end-words"><b class="sw-v-end-title">Thanks for watching</b><span class="sw-v-end-sub"><span class="sw-v-slot sw-v-slot-round">Subscribe</span><span class="sw-v-end-label">Subscribe</span></span></div>
</div></div><p class="sw-small"><b>Two the same size.</b> One is the video you chose. Let the platform choose the other for each viewer; it is usually better at it: <code>sw-v-end-two</code></p></div>
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-end sw-v-end-list">
<div class="sw-v-end-col"><span class="sw-v-end-label">Next video</span><span class="sw-v-slot">Video</span></div>
<div class="sw-v-end-col">
<div class="sw-v-end-words"><b class="sw-v-end-title">More like this</b><span class="sw-v-end-line">The whole series, in order.</span></div>
<div class="sw-v-end-col"><span class="sw-v-end-label">The series</span><span class="sw-v-slot">Playlist</span></div>
<span class="sw-v-end-sub"><span class="sw-v-slot sw-v-slot-round">Subscribe</span><span class="sw-v-end-label">Subscribe</span></span>
</div>
</div></div><p class="sw-small"><b>A video and a playlist.</b> <code>sw-v-end-list</code></p></div>
<div><div class="sw-v-frame sw-v-frame-page" data-sw-theme="dark">
<div class="sw-v-end sw-v-end-next sw-v-end-final">
<div class="sw-v-end-col"><span class="sw-v-end-label">Watch this next</span><span class="sw-v-slot">Video<img src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy"></span><b class="sw-v-end-name">The part I left out</b></div>
<div class="sw-v-end-col"><span class="sw-v-end-label">Or this one</span><span class="sw-v-slot">Video<img src="/assets/photos/desk-minimal.jpg" alt="" loading="lazy"></span><b class="sw-v-end-name">What I would buy again</b></div>
<div class="sw-v-end-sub"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-slot sw-v-slot-round">Subscribe</span></div>
</div>
</div><p class="sw-small"><b>On ink.</b> Any of them with <code>data-sw-theme="dark"</code> on the frame. Easier on the eye after a dark video, and the platform's elements stand out on it</p></div>
:::

## The words

- **A label** is two or three words that say what is in the place: "Watch this next", "Or this one", "Next in the series".
- **A name** is the title of that video, as it is written under it. Never a different one.
- **Your name and your handle**, once, beside your face. Never a count of subscribers.
- Do not write "click here", an arrow, or anything that points. The element is the thing to press, and it looks like it.

::: do
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-end sw-v-end-next sw-v-end-final">
<div class="sw-v-end-col"><span class="sw-v-end-label">Watch this next</span><span class="sw-v-slot">Video<img src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy"></span><b class="sw-v-end-name">The part I left out</b></div>
<div class="sw-v-end-col"><span class="sw-v-end-label">Or this one</span><span class="sw-v-slot">Video<img src="/assets/photos/desk-minimal.jpg" alt="" loading="lazy"></span><b class="sw-v-end-name">What I would buy again</b></div>
<div class="sw-v-end-sub"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-slot sw-v-slot-round">Subscribe</span></div>
</div>
</div>
---
Two videos, each with its own picture and its own name, and who made them.
:::
::: dont
<div class="sw-v-frame sw-v-frame-page"><div class="sw-v-end"><div class="sw-v-end-words"><b class="sw-v-end-title">Click here, like, subscribe, follow, and use my code</b><span class="sw-v-end-line">And every place you can find me, and a reminder to like the video.</span></div><div class="sw-v-end-col"><span class="sw-v-slot">Video</span></div></div></div>
---
A list of everything else: every place you can be found, a discount code and a reminder to like the video. Asked for five things, a viewer does none.
:::

## Lining it up

The places are drawn to the shapes the platform uses: a video is sixteen by nine and the subscribe button is round. Their sizes are set in the platform's own editor and have changed before. So work in this order.

1. Render the end screen with the dashed places showing, as a still.
2. Add the elements in the platform's editor and drag each one over its place.
3. If an element will not grow to fill the large place, make the place smaller: `--sw-v-end-main` on the end screen is how much of the width it takes, and it is 58% unless you say otherwise.
4. Render again with `sw-v-end-final`.

Every place is inside the line words keep to. A platform will not let an element sit at the very edge.

## Rules

::: do
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-end sw-v-end-next sw-v-end-final">
<div class="sw-v-end-col"><span class="sw-v-end-label">Watch this next</span><span class="sw-v-slot">Video<img src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy"></span><b class="sw-v-end-name">The part I left out</b></div>
<div class="sw-v-end-col"><span class="sw-v-end-label">Or this one</span><span class="sw-v-slot">Video<img src="/assets/photos/desk-minimal.jpg" alt="" loading="lazy"></span><b class="sw-v-end-name">What I would buy again</b></div>
<div class="sw-v-end-sub"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-slot sw-v-slot-round">Subscribe</span></div>
</div>
</div>
---
A plain frame, the next video as a picture, and one more.
:::
::: dont
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><div class="sw-v-end sw-v-end-two"><div class="sw-v-end-col"><span class="sw-v-slot">Video</span></div><div class="sw-v-end-col"><span class="sw-v-slot">Video</span></div></div></div>
---
The last shot still playing behind the elements. Two moving things, and the one the viewer can press is the smaller.
:::

- At most three places and the subscribe button. Four things in all.
- The picture in a place is the thumbnail of the video it leads to, and nothing else. Never a picture of a different video.
- Nothing of yours moves once the elements are up.
- The corner mark comes off. Your face is already in the row, and the top right belongs to the platform here.
- The same layout at the end of every video, so a returning viewer knows where to look.
