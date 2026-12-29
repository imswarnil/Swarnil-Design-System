---
title: Player
summary: The frame a video sits in. A poster, one button to play it, how long it runs, and its chapters beside it.
group: Media
order: 124
css: player
icon: video
---

::: example
<div class="sw-player" style="width:min(100%,28rem)">
<video src="/assets/owner/hero.mp4" poster="/assets/owner/hero.jpg" preload="none" playsinline muted controls></video>
<button type="button" class="sw-player-play" data-sw-play aria-label="Play the clip" hidden>{{icon start}}</button>
<span class="sw-player-length">0:09</span>
</div>
:::

Where a video is watched: at the top of its own page, or inside a post that is about it. One player to a page. A page with three is a list of videos, and a list is [cards](/components/card/) that each lead to their own page.

## What is on the picture

Three things and no more. The title, the date and who made it are written under the frame, in the page's own type.

::: anatomy column
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,15rem),1fr));gap:1.5rem;align-items:start;width:100%">
<div class="sw-player"><img src="/assets/owner/hero.jpg" alt="A frame from the clip: talking to the camera across a desk, a microphone in front" width="1280" height="720" loading="lazy"><span class="sw-player-play">{{icon start}}</span><span class="sw-player-length">12:40</span></div>
<ol class="sw-chapters" aria-label="Chapters">
<li><button type="button" aria-current="true"><time>0:00</time>Where this started</button></li>
<li><button type="button"><time>3:10</time>The one question</button></li>
<li><button type="button"><time>8:45</time>What changed after</button></li>
</ol>
</div>
---
.sw-player > img | The poster | A photograph, sixteen by nine. Nothing is written across it | top
.sw-player-play | One button | A white disc with a dark mark, the same in light and dark, because the picture does not change with the theme | left
.sw-player-length | The length | Low on the right. Minutes and seconds, `12:40`. Over an hour, `1:04:10` | bottom
.sw-chapters | The chapters | The time first, then a few words that say what happens. Beside the frame on a wide page, under it on a narrow one | top
:::

::: do
<div style="display:grid;gap:.625rem;width:100%"><div class="sw-player"><img src="/assets/owner/hero.jpg" alt="A frame from the clip: talking to the camera across a desk, a microphone in front" width="1280" height="720" loading="lazy"><span class="sw-player-play">{{icon start}}</span><span class="sw-player-length">0:09</span></div><p class="sw-ui sw-strong">Coffee before code</p></div>
---
The picture is the thumbnail. The name stands under it.
:::
::: dont
<div style="display:grid;width:100%"><div class="sw-player"><img src="/assets/owner/hero.jpg" alt="" width="1280" height="720" loading="lazy"><span style="position:absolute;inset:0;z-index:1;display:grid;place-content:center;gap:.25rem;padding:1rem;background:var(--sw-scrim);color:var(--sw-on-media);text-align:center"><b style="font-size:1.25rem">COFFEE BEFORE CODE</b><small>New video. Watch now</small></span></div></div>
---
A title, a label and a call to action laid over the frame. The picture was the reason to press play, and now it cannot be seen.
:::

## On a video's page

The frame, then its name and who made it, with the chapters beside. Press a chapter: the video moves there, and the one that is playing is marked as it goes.

::: example column
<div class="sw-stack sw-stack-4">
{{crumbs Home / Videos / Coffee before code}}
<div class="ds-beside">
<div class="sw-stack sw-stack-3">
<div class="sw-player">
<video id="player-chapters-clip" src="/assets/owner/hero.mp4" poster="/assets/owner/hero.jpg" preload="none" playsinline muted controls></video>
<button type="button" class="sw-player-play" data-sw-play aria-label="Play: Coffee before code" hidden>{{icon start}}</button>
<span class="sw-player-length">0:09</span>
</div>
<h3 class="sw-h2">Coffee before code</h3>
<p class="sw-byline"><a href="#top"><span class="sw-face sw-face-sm"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><b>Swarnil</b></a><time datetime="2026-11-02">2 Nov 2026</time><span>Video</span></p>
</div>
<ol class="sw-chapters" data-sw-for="#player-chapters-clip" aria-label="Chapters">
<li><button type="button" data-sw-seek="0" aria-current="true"><time>0:00</time>Where this started</button></li>
<li><button type="button" data-sw-seek="3"><time>0:03</time>The one question</button></li>
<li><button type="button" data-sw-seek="6"><time>0:06</time>What changed after</button></li>
</ol>
</div>
</div>
:::

The clip is nine seconds long, so its chapters are three seconds each. A real list is the same thing with longer times.

- Give the video an `id`, name it on the list with `data-sw-for`, and give each chapter its second with `data-sw-seek`.
- Without the script, write each chapter as a link to the video at that time and the list still works.

## A video of your own

Put the `<video>` in the frame with its poster, and the button after it with `data-sw-play` and `hidden`.

```html
<div class="sw-player">
	<video src="clip.mp4" poster="clip.jpg" preload="none" playsinline muted controls></video>
	<button type="button" class="sw-player-play" data-sw-play aria-label="Play the clip" hidden>…</button>
	<span class="sw-player-length">0:09</span>
</div>
```

- With the script, the button appears and the browser's controls wait until it is pressed. Without it the button stays hidden and the browser's own controls are there from the start. Either way it plays.
- `preload="none"` means nothing but the poster is fetched until someone asks.
- Leave `muted` off when the sound is the point; the video starts on a press, so the browser allows it.
- When the video ends, the frame goes back to its poster and its button.

## A video from another site

The same frame holds another site's player. The poster is a picture of yours, and the button is a link to the video's own page with `data-sw-embed` naming the player to load. Nothing is fetched from the other site until the button is pressed, so reading the page tells them nothing.

```html
<div class="sw-player">
	<img src="poster.jpg" alt="A frame from the video" width="1280" height="720">
	<a class="sw-player-play" data-sw-play
		href="https://www.youtube.com/watch?v=VIDEO"
		data-sw-embed="https://www.youtube-nocookie.com/embed/VIDEO"
		aria-label="Play: Coffee before code">…</a>
	<span class="sw-player-length">12:40</span>
</div>
```

Without the script the link does what a link does and opens the video where it lives. This page loads nothing from another site, so this one is code and not a stage.

## States

- The button answers the pointer by darkening one more step, and a press by giving a little.
- From the keyboard it takes a white ring, since ink would vanish on a dark picture.
- Once the video plays, the button and the length step aside and the frame belongs to the video.
- A chapter answers with the soft ground. The one that is playing has the soft ground and a heavier word, the way the page you are on is marked everywhere else.

## Words

- The button's `aria-label` says what will play: "Play: Coffee before code". Never just "Play" when there is more than one on a page.
- A chapter is a few words that say what happens, not "Part 2".

## Accessibility

- The play button is a real `<button>`, or a real link when it leads to another site. Both take the keyboard.
- A video with speech has captions. The frame leaves room for the browser's own, low in the picture.
- Nothing plays by itself. The one part that moves without being asked is a [scene](/components/scene/), which is silent, has no speech, and stops when less motion is asked for.
- The chapter that is playing carries `aria-current="true"`, so it is said as well as shown.

## Related

[Short](/components/short/), [Card](/components/card/), [Scene](/components/scene/), [A video](/patterns/video/).
