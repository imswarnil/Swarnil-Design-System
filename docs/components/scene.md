---
title: Scene
summary: A band with a few seconds of video, or a picture, as its ground, and one sentence in white on it.
group: Media
order: 134
css: scene
icon: tv
---

::: example flush
<div class="sw-scene" style="width:100%;border-radius:0;--sw-scene-height:14.5rem;padding:1.75rem">
<video src="/assets/owner/hero.mp4" poster="/assets/owner/hero.jpg" muted loop playsinline preload="none" aria-hidden="true"></video>
<blockquote class="sw-scene-says">
<p>Say the one thing. Then stop the camera.</p>
</blockquote>
</div>
:::

Once on a page, where the page should pause, for one sentence that is worth a whole band. This is the only part in the system where words sit on a picture, so it is rare by design.

## What it is made of

::: anatomy flush
<div class="sw-scene" style="width:100%;border-radius:0;--sw-scene-height:17rem">
<img src="/assets/photos/mountain-road.jpg" alt="" width="1600" height="1067" loading="lazy">
<blockquote class="sw-scene-says" style="width:fit-content">
<p>The long way round is usually the one with something to look at.</p>
<cite class="sw-scene-by" style="width:fit-content">From the notes for the coast video</cite>
</blockquote>
</div>
---
.sw-scene > img | The ground | A picture or a short silent video. Drawn in grey and darkened, more at the foot where the words stand. The same in light and dark | top
.sw-scene-says p | The sentence | White, heavy, low on the left. Real text in a `blockquote` | top
.sw-scene-by | Where it is from | One line under it. Leave it out when it is the page's own voice | right
:::

```html
<div class="sw-scene">
	<video src="clip.mp4" poster="clip.jpg" muted loop playsinline preload="none" aria-hidden="true"></video>
	<blockquote class="sw-scene-says">
		<p>Say the one thing. Then stop the camera.</p>
		<cite class="sw-scene-by">The first line of the notes for every video</cite>
	</blockquote>
</div>
```

## A picture, or a video

::: example two
<div><div class="sw-scene" style="--sw-scene-height:13rem;padding:1.5rem"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1067" loading="lazy"><blockquote class="sw-scene-says"><p style="font-size:1.5rem">Leave before the light does.</p></blockquote></div><p class="sw-small"><b>A picture.</b> Nothing to load or run. Start with this one, and reach for video only when movement adds something</p></div>
<div><div class="sw-scene" style="--sw-scene-height:13rem;padding:1.5rem"><video src="/assets/owner/hero.mp4" poster="/assets/owner/hero.jpg" muted loop playsinline preload="none" aria-hidden="true"></video><blockquote class="sw-scene-says"><p style="font-size:1.5rem">Say the one thing.</p></blockquote></div><p class="sw-small"><b>A video.</b> Five to ten seconds, one shot, no cuts, no sound. It plays while the band is on screen and pauses when it is scrolled away</p></div>
:::

- The video has no `autoplay` in the markup. Without the script the band shows the poster, still, and is complete.
- It is always muted. If the reader has asked for less motion, it does not play at all.

## On a page

Between two halves of a long page. `sw-scene-full` drops the corners and lets the band run the width of whatever holds it; the words keep to the page's own width, so they line up with the text above and below.

::: example flush column
<div class="sw-wrap" style="padding-block:var(--sw-space-6)">
<div class="sw-head sw-head-sm">{{icon play}}<h3 class="sw-head-title">Videos</h3><a class="sw-more" href="#top">Every video{{icon right 16}}</a></div>
<ul class="sw-rows sw-rows-tight">
<li><a class="sw-row" href="#top"><span class="sw-row-text"><b class="sw-row-name">Coffee before code</b></span><span class="sw-row-end">9 min</span></a></li>
<li><a class="sw-row" href="#top"><span class="sw-row-text"><b class="sw-row-name">A week by the canal</b></span><span class="sw-row-end">8 min</span></a></li>
</ul>
</div>
<div class="sw-scene sw-scene-full" style="--sw-scene-height:15rem">
<img src="/assets/photos/city-sunset.jpg" alt="" width="1600" height="1067" loading="lazy">
<blockquote class="sw-scene-says"><p>Make the thing you wanted to find.</p></blockquote>
</div>
<div class="sw-wrap" style="padding-block:var(--sw-space-6)">
<div class="sw-head sw-head-sm">{{icon pen}}<h3 class="sw-head-title">Writing</h3><a class="sw-more" href="#top">All writing{{icon right 16}}</a></div>
<ul class="sw-rows sw-rows-tight">
<li><a class="sw-row" href="#top"><span class="sw-row-text"><b class="sw-row-name">A flat in two weeks</b></span><span class="sw-row-end">12 Nov</span></a></li>
</ul>
</div>
:::

The height is `--sw-scene-height`: under half the window and never more than twenty-eight rem. A scene does not fill the screen. The stages on this page set it lower so that they fit.

## Rules

::: do
<div class="sw-scene" style="width:100%;--sw-scene-height:11rem;padding:1.25rem"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1067" loading="lazy"><blockquote class="sw-scene-says"><p style="font-size:1.25rem">One sentence, low on the left.</p></blockquote></div>
---
One sentence. The ground stays in the background.
:::
::: dont
<div class="sw-scene" style="width:100%;--sw-scene-height:11rem;padding:1.25rem;place-items:center;text-align:center"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1067" loading="lazy" style="filter:none"><div style="display:grid;gap:.375rem;justify-items:center"><p class="sw-caption" style="color:var(--sw-on-media)">WELCOME</p><p class="sw-strong" style="color:var(--sw-on-media)">A heading, a paragraph</p><span class="sw-btn sw-btn-sm">Get started</span></div></div>
---
A label, a heading, a paragraph and a button, centred, on a picture in full colour. That is a hero from another kind of site.
:::

- A page gets one at most.
- It is not a [hero](/components/hero/): a hero here is words on the page's own ground, and it is short.
- One sentence, or two short ones. If it needs a paragraph, it is not a scene.
- It ends with a full stop. No quotation marks round it; the size already says it is a quotation.

## Accessibility

- The white words stand on a ground darkened twice, so they pass against any picture.
- The video is decoration: it has `aria-hidden="true"`, no sound and no controls. A picture used as a ground has `alt=""`.
- Less motion asked for means no motion: the poster stands in.
- The sentence is real text in a `<blockquote>`, never part of the picture.

## Related

[Hero](/components/hero/), [Figure](/components/figure/), [Player](/components/player/), [Quote](/components/quote/), [A home page](/patterns/home/).
