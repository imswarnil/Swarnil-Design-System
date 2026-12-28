---
title: Scene
summary: A band with a few seconds of video, or a picture, as its ground, and one sentence in white on it.
group: Media
order: 134
css: scene
icon: tv
---

::: example flush
<div class="sw-scene" style="width:100%;border-radius:0">
<video src="/assets/owner/hero.mp4" poster="/assets/owner/hero.jpg" muted loop playsinline preload="none" aria-hidden="true"></video>
<blockquote class="sw-scene-says">
<p>Say the one thing. Then stop the camera.</p>
<cite class="sw-scene-by">The first line of the notes for every video</cite>
</blockquote>
</div>
:::

## When to use it

- Once on a page, where the page should pause: between two halves of a long home page, at the foot of an about page.
- For one sentence that is worth giving a whole band to.

This is the only part in the system where words sit on a picture. That is its whole job, so it is rare by design. A page gets one at most.

It is not a hero. A hero in this system is words on the page's own ground, and it is short: see [Hero](/components/hero/). A picture with a line under it is a [figure](/components/figure/). A video to be watched is a [player](/components/player/).

## What it is made of

A ground and a sentence.

The ground is a short silent video or a picture. It is drawn in grey and darkened, more at the foot where the words stand, so the sentence can always be read and the band belongs to a page that has no colour in it. It is the same in the light theme and the dark, because a picture does not change with the theme.

The sentence is white, heavy, low on the left. Under it, if it needs one, a line that says where it is from.

```html
<div class="sw-scene">
	<video src="clip.mp4" poster="clip.jpg" muted loop playsinline preload="none" aria-hidden="true"></video>
	<blockquote class="sw-scene-says">
		<p>Say the one thing. Then stop the camera.</p>
		<cite class="sw-scene-by">The first line of the notes for every video</cite>
	</blockquote>
</div>
```

## With a picture

A picture does the same work with nothing to load or run. Start with this one, and reach for video only when movement adds something.

::: example
<div class="sw-scene" style="width:100%">
<img src="/assets/photos/mountain-road.jpg" alt="" width="1600" height="1067" loading="lazy">
<blockquote class="sw-scene-says">
<p>The long way round is usually the one with something to look at.</p>
</blockquote>
</div>
:::

## The video

The video has no `autoplay` in the markup. Without the script the band shows the poster, still, and is complete.

With the script, the video plays while the band is on screen and pauses when it is scrolled away, so it costs nothing when nobody is looking. It is always muted. If the reader has asked for less motion, it does not play at all.

Keep the clip short and plain: five to ten seconds, one shot, no cuts. It plays without sound, so nothing in it should need hearing. It is only here as a ground.

## From edge to edge

`sw-scene-full` drops the corners and lets the band run the width of whatever holds it. The words keep to the page's own width, so they still line up with the text above and below.

The height is `--sw-scene-height`. It is under half the window and never more than twenty-eight rem. A scene does not fill the screen.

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

## Words

- One sentence, or two short ones. If it needs a paragraph, it is not a scene.
- It ends with a full stop. No exclamation mark, no quotation marks round it; the size already says it is a quotation.
- The line under it says where the sentence is from. Leave it out when it is the page's own voice.

## Accessibility

- The white words stand on a ground darkened twice, so they pass against any picture.
- The video is decoration: it has `aria-hidden="true"`, no sound and no controls. A picture used as a ground has `alt=""`.
- Less motion asked for means no motion: the poster stands in.
- The sentence is real text in a `<blockquote>`, never part of the picture.
