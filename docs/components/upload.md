---
title: Upload
summary: Handing over a file, by choosing it or by dropping it.
group: Inputs
order: 32
css: upload
icon: upload
---

::: example column
<div class="sw-field" style="max-width:26rem;width:100%;margin-inline:auto">
<label class="sw-label" for="u-pic">A picture <small>Optional</small></label>
<input class="sw-file" id="u-pic" type="file" accept="image/*" aria-describedby="u-pic-help">
<p class="sw-help" id="u-pic-help">A JPG, PNG or WebP, up to 8 MB.</p>
</div>
:::

## When to use it

- `sw-file`, above, is the plain way and the one to reach for first. It is the browser's own control with its button dressed. It says the file's name by itself and needs no script.
- `sw-upload`, below, is a place to drop a file. Use it on a page where sending a picture or a video is the point, not for one optional field in a longer form.

## The plain way

One class on an `<input type="file">`. It sits in a `sw-field` like any other [field](/components/field/), with a label above and a line of help below that says what kinds of file and how large.

```html
<input class="sw-file" type="file" accept="image/*">
```

## A place to drop one

A dashed outline, an icon, a line that says what to do and a line that says what is allowed. The file input lies over the whole area, unseen, so pressing anywhere on it opens the chooser and dropping a file anywhere on it works.

::: example column
<label class="sw-upload" style="max-width:30rem;width:100%;margin-inline:auto">
<input type="file" accept="image/*,video/*" aria-describedby="u-drop-line">
{{icon upload 24}}
<span class="sw-upload-title">Choose a file, or drop one here</span>
<span class="sw-upload-line" id="u-drop-line">A picture, a video or a GIF, up to 20 MB.</span>
<span class="sw-upload-says" aria-live="polite"></span>
</label>
:::

`system.js` writes the chosen file's name into `sw-upload-says` and closes the dashed edge to a solid one, so the area can be seen to hold something. It also marks the area while a file is held over it. Without the script the file is still chosen and still sent. Only the name is not said back, so if the script might not be there, use the plain way.

## With something in it

What the area looks like once a file has been chosen.

::: example column
<label class="sw-upload" data-sw-has style="max-width:30rem;width:100%;margin-inline:auto">
<input type="file" accept="image/*,video/*">
{{icon image 24}}
<span class="sw-upload-title">Choose a different file</span>
<span class="sw-upload-says">canal-evening.jpg</span>
</label>
:::

## What happens to the file

Say it before the person sends anything, in the help line or just under the area: who will see it, and when. On a guestbook, for example, a picture is shown to nobody but its sender until the owner lets it show. That sentence belongs beside the upload, not in the terms.

## Words

- Say what kinds of file and how large, before the choosing, not after it fails.
- If a file is refused, say why in the field's [error line](/components/field/): "That file is 31 MB. The most this takes is 20."
- The button says **Choose a file**, not "Browse" or "Upload".

::: do
"A JPG, PNG or WebP, up to 8 MB."
:::
::: dont
"Upload your media." It does not say what is allowed, so the first try is a guess.
:::

## Accessibility

- A file input is a real control: Tab reaches it, and Space or Enter opens the chooser.
- The drop area draws the keyboard's ring round the whole of itself when its input is in focus.
- Dropping is never the only way. Pressing always works too.
- `aria-live="polite"` on `sw-upload-says` has the file's name read out when it changes.
