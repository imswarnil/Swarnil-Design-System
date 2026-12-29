---
title: Social
summary: Where to find you, said with the same bar: the place's mark in the square, the handle, the place's name. One place at a time.
group: Over the picture
order: 30
css: social
icon: hash
---

::: play flush build left
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<div class="sw-v-lower" data-ds-play><span class="sw-v-lower-tile">{{brand youtube}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">@imswarnil</b><small class="sw-v-lower-line">YouTube</small></span></div>
</div>
:::

## The same bar

There is no separate part for this. A place on the internet is a [lower third](/video/lower-thirds/) with three things changed.

::: anatomy flush
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/photos/desk-hands.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile">{{brand instagram}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">@imswarnil</b><small class="sw-v-lower-line">Instagram</small></span></div>
</div>
---
.sw-v-lower-tile | The square | The place's mark, drawn in the colour of the words | left
.sw-v-lower-name | The name | The handle, written the way it is typed there | top
.sw-v-lower-line | The line | The name of the place | bottom
:::

```html
<div class="sw-v-lower sw-in-build sw-out-build">
  <span class="sw-v-lower-tile">{{brand youtube}}</span>
  <span class="sw-v-lower-text">
    <b class="sw-v-lower-name">@imswarnil</b>
    <small class="sw-v-lower-line">YouTube</small>
  </span>
</div>
```

It sits where every lower third sits, arrives the way the others in the video arrive, and stays four seconds. The marks are on [the icons page](/foundations/icons/).

## Built, or faded

The build is the one to reach for: the mark arrives first, so the viewer knows which place this is before the handle is there to read. A plain fade is for a video where nothing else moves.

::: example replay two nocode
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><div class="sw-v-lower sw-in-build sw-out-build" style="--sw-hold: 2.5s"><span class="sw-v-lower-tile">{{brand youtube}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">@imswarnil</b><small class="sw-v-lower-line">YouTube</small></span></div></div><p class="sw-small"><b>Built.</b> <code>sw-in-build sw-out-build</code>: the mark, the bar out of it, the handle, the place</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><div class="sw-v-lower sw-in-fade sw-slow sw-out-fade" style="--sw-hold: 2.5s"><span class="sw-v-lower-tile">{{brand youtube}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">@imswarnil</b><small class="sw-v-lower-line">YouTube</small></span></div></div><p class="sw-small"><b>Faded.</b> <code>sw-in-fade sw-slow sw-out-fade</code>: all of it at once, quietly</p></div>
:::

## When in a video

Once, near the end, and said out loud at the same moment. On the last card the places can stand together, because nothing else is competing.

::: track 600 minutes
Who is talking | 34 | 40
One place, asked for once | 540 | 546
The places, on the last card | 585 | 600
:::

A bar that asks every two minutes is an advert.

## One for each place

Each place has its own bar, and they are shown one at a time. A viewer can take in one handle. A row of five marks is a row of five things nobody will type.

::: example replay two nocode
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><div class="sw-v-lower sw-in-build"><span class="sw-v-lower-tile">{{brand youtube}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">@imswarnil</b><small class="sw-v-lower-line">YouTube</small></span></div></div><p class="sw-small"><b>YouTube.</b> The handle, with its @</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/canal-evening.jpg" alt="" loading="lazy"><div class="sw-v-lower sw-in-build sw-after-3"><span class="sw-v-lower-tile">{{brand instagram}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">@imswarnil</b><small class="sw-v-lower-line">Instagram</small></span></div></div><p class="sw-small"><b>Instagram.</b> The same</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/city-bench.jpg" alt="" loading="lazy"><div class="sw-v-lower sw-in-build sw-after-6"><span class="sw-v-lower-tile">{{brand x}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">@imswarnil</b><small class="sw-v-lower-line">X</small></span></div></div><p class="sw-small"><b>X.</b> The same</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/desk-hands.jpg" alt="" loading="lazy"><div class="sw-v-lower sw-in-build sw-after-9"><span class="sw-v-lower-tile">{{brand github}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">github.com/imswarnil</b><small class="sw-v-lower-line">The code from this video</small></span></div></div><p class="sw-small"><b>GitHub.</b> For code the address is more use than a handle: it is what gets typed</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/desk-minimal.jpg" alt="" loading="lazy"><div class="sw-v-lower sw-in-build sw-after-12"><span class="sw-v-lower-tile">{{icon work}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">in/imswarnil</b><small class="sw-v-lower-line">LinkedIn</small></span></div></div><p class="sw-small"><b>LinkedIn.</b> There is no LinkedIn mark in the set, so the square takes the briefcase and the line says the name</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><div class="sw-v-lower sw-in-build sw-after-12" style="--sw-at: 1.2s"><span class="sw-v-lower-tile">{{icon globe}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">imswarnil.com</b><small class="sw-v-lower-line">Everything in one place</small></span></div></div><p class="sw-small"><b>The site.</b> Your own address is the one that lasts. It gets the globe, and it is the one to end a video on</p></div>
:::

## When you ask for something

The bar on this page tells: here is where I am. The moment you want the viewer to do something about it, it is an [ask](/video/asks/), and an ask has its own shape and stands on the other side, low on the right. The left tells, the right asks.

::: example replay two nocode
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><div class="sw-v-lower sw-in-build sw-out-build" style="--sw-hold: 2.5s"><span class="sw-v-lower-tile">{{brand youtube}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">@imswarnil</b><small class="sw-v-lower-line">YouTube</small></span></div></div><p class="sw-small"><b>Telling.</b> The bar, on the left: where the long version is</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-sub sw-in-build sw-out-build" style="--sw-hold: 3.2s; --sw-in-delay: 0.8s"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-ask-btn">Subscribe</span><span class="sw-v-ask-bell">{{icon bell}}</span></div></div><p class="sw-small"><b>Asking.</b> The subscribe ask, on the right. Like, share, comment, the next one and a follow each have their own: see <a href="/video/asks/">Asks</a></p></div>
:::

## Other places

The same bar takes any mark in the set. The word "handle" stands where yours goes.

::: example grid nocode
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/desk-coffee.jpg" alt="" loading="lazy"><div class="sw-v-lower"><span class="sw-v-lower-tile">{{brand threads}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">@handle</b><small class="sw-v-lower-line">Threads</small></span></div></div></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy"><div class="sw-v-lower"><span class="sw-v-lower-tile">{{brand bluesky}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">@handle</b><small class="sw-v-lower-line">Bluesky</small></span></div></div></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/canal-town.jpg" alt="" loading="lazy"><div class="sw-v-lower"><span class="sw-v-lower-tile">{{brand mastodon}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">@handle@server</b><small class="sw-v-lower-line">Mastodon</small></span></div></div></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/alley.jpg" alt="" loading="lazy"><div class="sw-v-lower"><span class="sw-v-lower-tile">{{brand telegram}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">@handle</b><small class="sw-v-lower-line">Telegram</small></span></div></div></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/mountain-road.jpg" alt="" loading="lazy"><div class="sw-v-lower"><span class="sw-v-lower-tile">{{brand reddit}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">u/handle</b><small class="sw-v-lower-line">Reddit</small></span></div></div></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/camera-street.jpg" alt="" loading="lazy"><div class="sw-v-lower"><span class="sw-v-lower-tile">{{brand spotify}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Name of the show</b><small class="sw-v-lower-line">Spotify</small></span></div></div></div>
:::

A place with no mark in the set gets a plain icon and its name in the line, as LinkedIn does above. Do not draw a mark from memory, and do not paste one in from somewhere else.

## Several at once, at the end

The one time more than one place is on screen is the last card of a video. They are a short list, three at most, and they arrive a row at a time: each row is built, mark first.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card">
<span class="sw-v-card-kicker sw-in-fade">Find me</span>
<ul class="sw-v-places">
<li class="sw-v-place sw-in-build sw-after-2"><span class="sw-v-place-tile">{{brand youtube}}</span><b class="sw-v-place-name">@imswarnil</b><span class="sw-v-place-of">YouTube</span></li>
<li class="sw-v-place sw-in-build sw-after-5"><span class="sw-v-place-tile">{{brand instagram}}</span><b class="sw-v-place-name">@imswarnil</b><span class="sw-v-place-of">Instagram</span></li>
<li class="sw-v-place sw-in-build sw-after-8"><span class="sw-v-place-tile">{{icon globe}}</span><b class="sw-v-place-name">imswarnil.com</b><span class="sw-v-place-of">Everything else</span></li>
</ul>
</div>
</div>
:::

::: track 1500
Find me | 0 | 400
YouTube | 160 | 920
Instagram | 400 | 1160
The site | 640 | 1400
:::

## In a short

::: example two nocode
<div><div class="sw-v-frame sw-v-frame-tall" style="max-width:15rem;margin-inline:auto">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-in-build"><span class="sw-v-lower-tile">{{brand youtube}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">The long version</b><small class="sw-v-lower-line">@imswarnil</small></span></div>
</div></div>
<div><p>In a short the app already shows your handle under the video, so a bar that repeats it is wasted.</p><p>Use the bar for the other place: the long video, the written version.</p></div>
:::

## The words

| Place | Write | Why |
| --- | --- | --- |
| YouTube, Instagram, X, Threads | `@handle` | It is what the search box there takes |
| GitHub | `github.com/name` | People type the address |
| LinkedIn | `in/name` | The end of the address is the only part that differs |
| Mastodon | `@handle@server` | Without the server it finds nobody |
| Your site | `name.com` | Nothing before it, nothing after it |

Copy a handle from the address bar of the page itself. A handle typed from memory is the one with the mistake in it.

## Rules

::: do
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><div class="sw-v-lower"><span class="sw-v-lower-tile">{{brand youtube}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">@imswarnil</b><small class="sw-v-lower-line">YouTube</small></span></div></div>
---
One place, its mark in ink, the handle as it is typed.
:::
::: dont
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><div class="sw-v-lower"><span class="sw-v-lower-tile">{{brand youtube}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">@imswarnil</b><small class="sw-v-lower-line">A count of subscribers here</small></span></div></div>
---
A count beside it: followers, subscribers, likes. It is out of date by the time the video is published, and it is not what the viewer needs to find you.
:::
::: do
The mark in the colour of the words, like every other square on video.
:::
::: dont
The place's own red, blue or gradient. The frame has no colour of its own, and a borrowed one becomes the loudest thing in the shot.
:::

- One place at a time while the video is running. A list only on the last card.
- A mark is used whole and unchanged in shape. Only its colour follows the frame.
- Never a QR code over a moving picture. It cannot be scanned in the time it is up.
