---
title: Upload
summary: Handing over a file, by choosing it or by dropping it.
group: Inputs
order: 32
css: upload
icon: upload
---

::: anatomy
<label class="sw-upload" style="width:min(100%,24rem)">
<input type="file" accept="image/*,video/*" aria-describedby="u-drop-line">
{{icon upload 24}}
<span class="sw-upload-title">Choose a file, or drop one here</span>
<span class="sw-upload-line" id="u-drop-line">A picture, a video or a GIF, up to 20 MB.</span>
<span class="sw-upload-says" aria-live="polite"></span>
</label>
---
.sw-upload | The area | A dashed outline. The file input lies over the whole of it, unseen, so pressing anywhere opens the chooser and dropping anywhere works | right
.sw-upload-title | What to do | "Choose a file", not "Browse" or "Upload" | left
.sw-upload-line | What is allowed | Which kinds of file and how large, before the choosing, not after it fails | right
:::

## Two ways

::: example two nocode
<div><div class="sw-field"><label class="sw-label" for="u-pic">A picture <small>Optional</small></label><input class="sw-file" id="u-pic" type="file" accept="image/*" aria-describedby="u-pic-help"><p class="sw-help" id="u-pic-help">A JPG, PNG or WebP, up to 8 MB.</p></div><p class="sw-small"><b>The plain way.</b> <code>sw-file</code> on an <code>&lt;input type="file"&gt;</code>, in a field like any other. Reach for it first: it says the file's name by itself and needs no script</p></div>
<div><label class="sw-upload" data-sw-has><input type="file" accept="image/*,video/*">{{icon image 24}}<span class="sw-upload-title">Choose a different file</span><span class="sw-upload-says">canal-evening.jpg</span></label><p class="sw-small"><b>A place to drop one, with something in it.</b> <code>sw-upload</code>, for a page where sending a picture or a video is the point. The dashed edge closes to a solid one</p></div>
:::

```html
<input class="sw-file" type="file" accept="image/*">

<label class="sw-upload">
	<input type="file" accept="image/*,video/*">
	<svg class="sw-icon sw-icon-lg" aria-hidden="true"><use href="/icons.svg#upload"/></svg>
	<span class="sw-upload-title">Choose a file, or drop one here</span>
	<span class="sw-upload-line">A picture, a video or a GIF, up to 20 MB.</span>
	<span class="sw-upload-says" aria-live="polite"></span>
</label>
```

`system.js` writes the chosen file's name into `sw-upload-says`, closes the dashed edge, and marks the area while a file is held over it. Without the script the file is still chosen and still sent; only the name is not said back. If the script might not be there, use the plain way.

## Above a screen that already shows the files

::: example column
<div class="sw-stack sw-stack-2" style="width:100%">
<label class="sw-upload sw-upload-slim"><input type="file" multiple accept="image/*,video/*,audio/*" aria-describedby="u-slim-line u-slim-kept">{{icon upload 24}}<span class="sw-upload-title">Choose files, or drop them here</span><span class="sw-upload-line" id="u-slim-line">Pictures, videos and sound, up to 20 MB each.</span><span class="sw-upload-says" aria-live="polite"></span></label>
<p class="sw-help" id="u-slim-kept">A photograph's hidden details, such as where it was taken, are removed on the way in.</p>
</div>
:::

`sw-upload-slim` beside `sw-upload` lays the same pieces along one line. The area becomes a strip across the top, and the files under it stay in view. A [library](/components/library/) uses it while files arrive.

## Several files on their way

Each file has a line of its own as soon as it is chosen: its name, how far it has come, and a [line that fills](/components/progress/). One that did not arrive stays in the list and says why, in words.

::: example column
<ul class="sw-rows" style="width:100%">
<li class="sw-row"><span class="sw-tile sw-tile-sm">{{icon image}}</span><span class="sw-row-text sw-stack sw-stack-2"><span class="sw-row-name">harbour-boat.jpg</span><span class="sw-meter"><progress max="100" value="62" aria-label="harbour-boat.jpg, arriving">62%</progress></span></span><span class="sw-row-end">62%</span></li>
<li class="sw-row"><span class="sw-tile sw-tile-sm">{{icon video}}</span><span class="sw-row-text sw-stack sw-stack-2"><span class="sw-row-name">reel-november.mp4</span><span class="sw-meter"><progress max="100" value="18" aria-label="reel-november.mp4, arriving">18%</progress></span></span><span class="sw-row-end">18%</span></li>
<li class="sw-row"><span class="sw-tile sw-tile-sm">{{icon video}}</span><span class="sw-row-text sw-stack sw-stack-2"><span class="sw-row-name">valley-walk.mov</span><span class="sw-error">{{icon alert}}<span>It is 31 MB. The most a file can be is 20.</span></span></span><span class="sw-row-end"><button class="sw-btn sw-btn-quiet sw-btn-sm" type="button">Take it away</button></span></li>
<li class="sw-row"><span class="sw-tile sw-tile-sm">{{icon image}}</span><span class="sw-row-text"><span class="sw-row-name">canal-evening.jpg</span><span class="sw-row-line">218 KB. Its hidden details were removed.</span></span><span class="sw-row-end">{{icon check 16}}<span class="sw-sr">It arrived</span></span></li>
</ul>
:::

It is made of [rows](/components/rows/), the progress line and the field's error line: there is no new part for it. A page keeps what a person chose when one file fails. It does not start the others again.

## What happens to the file

Say it before the person sends anything, beside the upload and not in the terms: who will see it, and when. If something is done to the file on the way in, say that there too.

::: example column
<form class="sw-form" style="width:100%;margin-inline:auto" onsubmit="return false">
<div class="sw-field"><label class="sw-label" for="u-note">Your note</label><textarea class="sw-input" id="u-note" rows="2"></textarea></div>
<div class="sw-field"><label class="sw-label" for="u-gb">A picture <small>Optional</small></label><input class="sw-file" id="u-gb" type="file" accept="image/*" aria-describedby="u-gb-help"><p class="sw-help" id="u-gb-help">A JPG, PNG or WebP, up to 8 MB. Nobody but you sees it until it has been looked at.</p></div>
<div class="sw-form-end"><button class="sw-btn sw-btn-ink" type="submit">Sign the guestbook</button></div>
</form>
:::

## Do and do not

::: do
<div class="sw-field" style="width:100%"><label class="sw-label" for="u-do">A picture</label><input class="sw-file" id="u-do" type="file" accept="image/*"><p class="sw-help">A JPG, PNG or WebP, up to 8 MB.</p></div>
---
What is allowed, said before the first try.
:::
::: dont
<div class="sw-field" style="width:100%"><label class="sw-label" for="u-dont">Upload your media</label><input class="sw-file" id="u-dont" type="file"></div>
---
It does not say what is allowed, so the first try is a guess.
:::

If a file is refused, say why in the field's [error line](/components/field/): "That file is 31 MB. The most this takes is 20."

## Accessibility

- A file input is a real control: Tab reaches it, and Space or Enter opens the chooser.
- The drop area draws the keyboard's ring round the whole of itself when its input is in focus.
- Dropping is never the only way. Pressing always works too.
- `aria-live="polite"` on `sw-upload-says` has the file's name read out when it changes.
