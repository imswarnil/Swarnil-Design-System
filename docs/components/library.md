---
title: Library
summary: Photographs, videos, sound and documents in an even grid. A file is picked by pressing its tile, a ring of ink says it is picked, and a bar of things to do comes up.
group: Media
order: 138
css: library
icon: images
---

::: example
<form class="sw-library" action="#top" method="post">
<ul class="sw-library-grid">
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="canal-evening.jpg" checked><span class="sw-library-pic"><img src="/assets/photos/canal-evening.jpg" alt="" width="1600" height="1067"></span><span class="sw-library-name" title="canal-evening.jpg">canal-evening.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="desk-talk.mp4" checked><span class="sw-library-pic"><img src="/assets/owner/talk.jpg" alt="" width="1280" height="720"></span><span class="sw-library-name" title="desk-talk.mp4">desk-talk.mp4</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Video">{{icon video 14}}<span class="sw-sr">Video, </span>18:42</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="shot-list.pdf"><span class="sw-library-pic"><span class="sw-library-sheet">PDF</span></span><span class="sw-library-name" title="shot-list.pdf">shot-list.pdf</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Document">{{icon page 14}}<span class="sw-sr">Document, </span>3 pages</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="intro-theme.mp3"><span class="sw-library-pic">{{icon audio 24}}</span><span class="sw-library-name" title="intro-theme.mp3">intro-theme.mp3</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Sound">{{icon audio 14}}<span class="sw-sr">Sound, </span>0:42</span></label></li>
</ul>
<div class="sw-library-bar" role="group" aria-label="With the files picked">
<button class="sw-tip" type="reset" aria-label="Let go of them all" data-sw-tip="Let go of them all" data-sw-library-none>{{icon close}}</button>
<span class="sw-library-says" aria-live="polite"><span class="sw-library-count"></span> picked</span>
<button type="button" data-sw-library-all>{{icon checks}}<span>Pick all</span></button>
<button type="button">{{icon folder}}<span>Add to an album</span></button>
<button type="button">{{icon tag}}<span>Tag</span></button>
<button type="button">{{icon download}}<span>Download</span></button>
<hr>
<button type="button" data-sw-library-out>{{icon trash}}<span>Delete</span></button>
</div>
</form>
:::

Press a tile to pick it, and press it again to let it go. The ring is the whole of the mark: there is no tick box to aim for. Hold Shift and press another, and the ones between are picked too.

It is for files that are kept and used again. Pictures a reader looks at are a [gallery](/components/gallery/); one file being handed over is an [upload](/components/upload/).

## One tile

::: anatomy
<ul class="sw-library-grid" style="width:14rem">
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" checked><span class="sw-library-pic"><img src="/assets/owner/talk.jpg" alt="" width="1280" height="720"></span><span class="sw-library-name" title="desk-talk.mp4">desk-talk.mp4</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Video">{{icon video 14}}<span class="sw-sr">Video, </span>18:42</span></label></li>
</ul>
---
.sw-library-pic | The tile | The same shape for every file. Picked, it is ringed in ink from the inside and stands on the page's own colour | right
.sw-library-pic > img | The picture | At its own shape, whole. Picked, it steps back from the ring. Nothing is ever laid over it | left
.sw-library-name | The name | One line. Cut short when it does not fit, with the whole of it as the `title`. Heavier when picked | bottom
.sw-library-line | Its kind | Only on a file that is not a picture: an icon, with the word as its tooltip, and how long it runs | right
:::

The tick box is the first thing inside the tile (`sw-library-pick`). It is real, so a form sends it and a keyboard reaches it, and it is not drawn. The whole tile is its label.

## Four kinds of file

Every tile is the same shape so that the grid is even. A picture keeps its own shape inside: a wide one, a square one and a tall one stand in one row and none of them is cut. A video shows a frame of itself and says how long it runs. A sound has no picture, so its tile holds the icon for one. A document is a small sheet with its kind written on it.

::: example
<ul class="sw-library-grid" style="width:100%">
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/photos/hands-camera.jpg" alt="" width="1600" height="813" loading="lazy"></span><span class="sw-library-name" title="hands-camera.jpg">hands-camera.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/owner/me.jpg" alt="" width="480" height="480" loading="lazy"></span><span class="sw-library-name" title="portrait.jpg">portrait.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/owner/reel.jpg" alt="" width="1280" height="720" loading="lazy"></span><span class="sw-library-name" title="reel-november.mp4">reel-november.mp4</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Video">{{icon video 14}}<span class="sw-sr">Video, </span>0:48</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic">{{icon audio 24}}</span><span class="sw-library-name" title="room-tone.wav">room-tone.wav</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Sound">{{icon audio 14}}<span class="sw-sr">Sound, </span>0:30</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><span class="sw-library-sheet">PDF</span></span><span class="sw-library-name" title="shot-list.pdf">shot-list.pdf</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Document">{{icon page 14}}<span class="sw-sr">Document, </span>3 pages</span></label></li>
</ul>
:::

## The states of a tile

::: example nocode
<div class="ds-b-states">
<div><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1068" loading="lazy"></span><span class="sw-library-name">coast-cliffs.jpg</span></label><p class="sw-small"><b>Plain.</b> The soft ground</p></div>
<div><label class="sw-library-file ds-b-over"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1068" loading="lazy"></span><span class="sw-library-name">coast-cliffs.jpg</span></label><p class="sw-small"><b>Under the pointer.</b> The ground one step deeper. Nothing grows</p></div>
<div><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" checked><span class="sw-library-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1068" loading="lazy"></span><span class="sw-library-name">coast-cliffs.jpg</span></label><p class="sw-small"><b>Picked.</b> A ring of ink, the picture a step back, a heavier name</p></div>
<div><label class="sw-library-file ds-b-focus"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1068" loading="lazy"></span><span class="sw-library-name">coast-cliffs.jpg</span></label><p class="sw-small"><b>The keyboard is on it.</b> The ring every control gets, clear of the tile</p></div>
<div><label class="sw-library-file ds-b-focus"><input class="sw-library-pick" type="checkbox" checked><span class="sw-library-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1068" loading="lazy"></span><span class="sw-library-name">coast-cliffs.jpg</span></label><p class="sw-small"><b>Both.</b> The two rings are different rings, so both can be read</p></div>
<div><div class="sw-library-file" aria-busy="true"><span class="sw-library-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1068" loading="lazy"></span><span class="sw-library-name">coast-cliffs.jpg</span><span class="sw-library-line">62%</span><span class="sw-meter"><progress max="100" value="62" aria-label="coast-cliffs.jpg, arriving">62%</progress></span></div><p class="sw-small"><b>Arriving.</b> <code>aria-busy="true"</code>. The picture at half strength over a line that fills</p></div>
<div><div class="sw-library-file" data-sw-failed><span class="sw-library-pic">{{icon image 24}}</span><span class="sw-library-name">coast-cliffs.tiff</span><span class="sw-error">{{icon alert}}<span>31 MB. The most is 20.</span></span></div><p class="sw-small"><b>It did not arrive.</b> <code>data-sw-failed</code>. A broken edge, and the reason in words</p></div>
</div>
:::

Picked is said three ways at once: the ring, the picture stepping back from it, and the heavier name. None of them is a colour, so it reads the same in the dark and in print. A file that is arriving or that failed cannot be picked yet, so it is a `<div>` and not a `<label>`. The line that fills is the [progress](/components/progress/) part, and the reason is the field's own [error line](/components/field/).

## Picking

One press picks a file and another lets it go. The bar is there for as long as anything is picked, and says how many. Try the keys as well: they are what makes two hundred files workable.

::: example
<form class="sw-library" action="#picking" method="post">
<ul class="sw-library-grid" style="--sw-library-min:7rem">
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="city-sunset.jpg"><span class="sw-library-pic"><img src="/assets/photos/city-sunset.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="city-sunset.jpg">city-sunset.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="desk-notebook.jpg" checked><span class="sw-library-pic"><img src="/assets/photos/desk-notebook.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="desk-notebook.jpg">desk-notebook.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="harbour-boat.jpg"><span class="sw-library-pic"><img src="/assets/photos/harbour-boat.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="harbour-boat.jpg">harbour-boat.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="santorini.jpg"><span class="sw-library-pic"><img src="/assets/photos/santorini.jpg" alt="" width="1600" height="990" loading="lazy"></span><span class="sw-library-name" title="santorini.jpg">santorini.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="mountain-road.jpg"><span class="sw-library-pic"><img src="/assets/photos/mountain-road.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="mountain-road.jpg">mountain-road.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="street-laundry.jpg"><span class="sw-library-pic"><img src="/assets/photos/street-laundry.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="street-laundry.jpg">street-laundry.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="desk-coffee.jpg"><span class="sw-library-pic"><img src="/assets/photos/desk-coffee.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="desk-coffee.jpg">desk-coffee.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="valley.jpg"><span class="sw-library-pic"><img src="/assets/photos/valley.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="valley.jpg">valley.jpg</span></label></li>
</ul>
<div class="sw-library-bar" role="group" aria-label="With the files picked">
<button class="sw-tip" type="reset" aria-label="Let go of them all" data-sw-tip="Let go of them all" data-sw-library-none>{{icon close}}</button>
<span class="sw-library-says" aria-live="polite"><span class="sw-library-count"></span> picked</span>
<button type="button" data-sw-library-all>{{icon checks}}<span>Pick all</span></button>
<button type="button">{{icon folder}}<span>Add to an album</span></button>
<button type="button">{{icon tag}}<span>Tag</span></button>
<button type="button">{{icon download}}<span>Download</span></button>
<hr>
<button type="button" data-sw-library-out>{{icon trash}}<span>Delete</span></button>
</div>
</form>
:::

| With | Do this |
| --- | --- |
| The pointer, or a finger | Press a tile. Hold Shift and press another to pick the run between the two, or to let that run go. |
| The keyboard | Tab to the files, then the arrow keys go from tile to tile. Space picks. Shift with Space picks a run. |
| | Ctrl or Cmd with A picks every file that is showing. Escape lets go of them all. |
| The bar | "Pick all" picks every file that is showing. The cross lets go of them all. |

"Delete" here really takes the files off the page: each fades where it stood and the others close up. That is `data-sw-library-out` on the button. It deletes nothing. It fires `sw-library-out` on the library with the tick boxes that were picked, and a project that wants to ask first calls `preventDefault()` on it.

| Without the script | With it |
| --- | --- |
| Every file is a tick box in a form, and the buttons in the bar send it. | The same, and Shift picks a run, the arrows move, and Ctrl with A picks all. |
| The bar appears, and the stylesheet counts the ticks and draws the number. | The number is written in as words, so a screen reader is told when it changes. |
| The cross puts the whole form back as it arrived. | The cross lets go of the files and leaves the search as it was. |
| "Pick all" is not shown, because it could not work. | "Pick all" is shown, and picks every file. |

In a tall grid the bar stays in view over the foot of the files, and rests under the last row when you reach it.

## The bar above the files

Search, the kind of file and a way to sort. They are ordinary fields of the same form, so with no script they are sent with it. With the script the bar is a [filter](/components/filter/) of the files under it: type, or press a kind, and the files that stay slide together while the others fade where they stood.

::: example column
<form class="sw-library" action="#the-bar-above-the-files" method="get">
<div class="sw-library-tools" data-sw-filter="#lib-narrow">
<label class="sw-input-with"><span class="sw-sr">Search the library</span>{{icon search 16}}<input class="sw-input sw-input-sm" type="search" name="q" placeholder="Search by name" data-sw-filter-find></label>
<div class="sw-choice" role="radiogroup" aria-label="Kind of file"><label><input type="radio" name="kind" value="" data-sw-filter-by="" checked><span>All</span></label><label title="Pictures"><input type="radio" name="kind" value="picture" data-sw-filter-by="picture" aria-label="Pictures"><span>{{icon image 16}}</span></label><label title="Videos"><input type="radio" name="kind" value="video" data-sw-filter-by="video" aria-label="Videos"><span>{{icon video 16}}</span></label><label title="Sound"><input type="radio" name="kind" value="sound" data-sw-filter-by="sound" aria-label="Sound"><span>{{icon audio 16}}</span></label><label title="Documents"><input type="radio" name="kind" value="document" data-sw-filter-by="document" aria-label="Documents"><span>{{icon page 16}}</span></label></div>
<p class="sw-filter-says" role="status" data-sw-shown="{n} of {all} files" data-sw-shown-all="{all} files">12 files</p>
<select class="sw-input sw-input-sm sw-end" name="sort" aria-label="Sorted by" data-sw-sort><option value="">Newest first</option><option value="date">Oldest first</option><option value="name">By name</option><option value="-size">Largest first</option></select>
</div>
<ul class="sw-library-grid" id="lib-narrow">
<li data-sw-is="picture" data-sw-name="canal-evening.jpg" data-sw-date="2026-11-12" data-sw-size="218"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/photos/canal-evening.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="canal-evening.jpg">canal-evening.jpg</span></label></li>
<li data-sw-is="video" data-sw-name="desk-talk.mp4" data-sw-date="2026-11-12" data-sw-size="14200"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/owner/talk.jpg" alt="" width="1280" height="720" loading="lazy"></span><span class="sw-library-name" title="desk-talk.mp4">desk-talk.mp4</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Video">{{icon video 14}}<span class="sw-sr">Video, </span>18:42</span></label></li>
<li data-sw-is="picture" data-sw-name="city-sunset.jpg" data-sw-date="2026-11-10" data-sw-size="245"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/photos/city-sunset.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="city-sunset.jpg">city-sunset.jpg</span></label></li>
<li data-sw-is="sound" data-sw-name="intro-theme.mp3" data-sw-date="2026-11-09" data-sw-size="1100"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic">{{icon audio 24}}</span><span class="sw-library-name" title="intro-theme.mp3">intro-theme.mp3</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Sound">{{icon audio 14}}<span class="sw-sr">Sound, </span>0:42</span></label></li>
<li data-sw-is="document" data-sw-name="shot-list.pdf" data-sw-date="2026-11-08" data-sw-size="86"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><span class="sw-library-sheet">PDF</span></span><span class="sw-library-name" title="shot-list.pdf">shot-list.pdf</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Document">{{icon page 14}}<span class="sw-sr">Document, </span>3 pages</span></label></li>
<li data-sw-is="picture" data-sw-name="coast-cliffs.jpg" data-sw-date="2026-11-06" data-sw-size="304"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1068" loading="lazy"></span><span class="sw-library-name" title="coast-cliffs.jpg">coast-cliffs.jpg</span></label></li>
<li data-sw-is="video" data-sw-name="reel-november.mp4" data-sw-date="2026-11-04" data-sw-size="6400"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/owner/reel.jpg" alt="" width="1280" height="720" loading="lazy"></span><span class="sw-library-name" title="reel-november.mp4">reel-november.mp4</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Video">{{icon video 14}}<span class="sw-sr">Video, </span>0:48</span></label></li>
<li data-sw-is="picture" data-sw-name="city-bench.jpg" data-sw-date="2026-11-02" data-sw-size="432"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/photos/city-bench.jpg" alt="" width="1600" height="1200" loading="lazy"></span><span class="sw-library-name" title="city-bench.jpg">city-bench.jpg</span></label></li>
<li data-sw-is="picture" data-sw-name="portrait.jpg" data-sw-date="2026-10-30" data-sw-size="45"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/owner/me.jpg" alt="" width="480" height="480" loading="lazy"></span><span class="sw-library-name" title="portrait.jpg">portrait.jpg</span></label></li>
<li data-sw-is="sound" data-sw-name="room-tone.wav" data-sw-date="2026-10-27" data-sw-size="5200"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic">{{icon audio 24}}</span><span class="sw-library-name" title="room-tone.wav">room-tone.wav</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Sound">{{icon audio 14}}<span class="sw-sr">Sound, </span>0:30</span></label></li>
<li data-sw-is="picture" data-sw-name="hands-camera.jpg" data-sw-date="2026-10-20" data-sw-size="197"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/photos/hands-camera.jpg" alt="" width="1600" height="813" loading="lazy"></span><span class="sw-library-name" title="hands-camera.jpg">hands-camera.jpg</span></label></li>
<li data-sw-is="video" data-sw-name="opening.mp4" data-sw-date="2026-10-22" data-sw-size="2800"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/owner/hero.jpg" alt="" width="1280" height="720" loading="lazy"></span><span class="sw-library-name" title="opening.mp4">opening.mp4</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Video">{{icon video 14}}<span class="sw-sr">Video, </span>0:12</span></label></li>
<li class="sw-library-none" data-sw-filter-none hidden><div class="sw-empty"><p class="sw-empty-title">No file answers to that</p><p class="sw-empty-line">Try fewer letters, or another kind.</p></div></li>
</ul>
</form>
:::

A kind is an icon, with its word as the tooltip and as its name for a screen reader. The count beside them is kept by the script and read out politely. A file the bar puts away is let go of, so what is picked is always something you can see.

| On | Attribute | What it does |
| --- | --- | --- |
| The bar | `data-sw-filter="#files"` | Names the grid, or the body of the table, that it narrows |
| The search | `data-sw-filter-find` | Keeps the files that hold every word typed |
| Each kind | `data-sw-filter-by="video"` | Keeps the files with that word in `data-sw-is` |
| The sort | `data-sw-sort` | `value="name"` reads `data-sw-name`, `"-size"` reads `data-sw-size` from the largest, `"date"` reads `data-sw-date` |
| Each file's `<li>` or `<tr>` | `data-sw-is`, `data-sw-name`, `data-sw-date`, `data-sw-size` | What it answers to, and what it is sorted by |

Albums go above this bar as [tabs](/components/tabs/): an album is another view of the same files, so it is a tab and not a folder to climb into.

## Three sizes

Small tiles to see a whole shoot at once, large ones to tell two frames apart. The three radios carry `data-sw-library-size`, and the stylesheet answers them with no script. To fix a size without the control, put `sw-library-sm` or `sw-library-lg` on the grid. On [the whole screen](/patterns/media-library/) the three stand in one choice with the list, under the name "Shown as".

::: example column
<form class="sw-library" action="#three-sizes" method="get">
<div class="sw-library-tools">
<div class="sw-choice" role="radiogroup" aria-label="Size of the tiles"><label><input type="radio" name="size" value="sm" data-sw-library-size="sm" checked><span>{{icon image 12}}Small</span></label><label><input type="radio" name="size" value="md" data-sw-library-size="md"><span>{{icon image 16}}Medium</span></label><label><input type="radio" name="size" value="lg" data-sw-library-size="lg"><span>{{icon image 20}}Large</span></label></div>
</div>
<ul class="sw-library-grid">
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/photos/canal-evening.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="canal-evening.jpg">canal-evening.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/owner/talk.jpg" alt="" width="1280" height="720" loading="lazy"></span><span class="sw-library-name" title="desk-talk.mp4">desk-talk.mp4</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Video">{{icon video 14}}<span class="sw-sr">Video, </span>18:42</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/photos/city-sunset.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="city-sunset.jpg">city-sunset.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/photos/desk-notebook.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="desk-notebook.jpg">desk-notebook.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1068" loading="lazy"></span><span class="sw-library-name" title="coast-cliffs.jpg">coast-cliffs.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/photos/harbour-boat.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="harbour-boat.jpg">harbour-boat.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/owner/reel.jpg" alt="" width="1280" height="720" loading="lazy"></span><span class="sw-library-name" title="reel-november.mp4">reel-november.mp4</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Video">{{icon video 14}}<span class="sw-sr">Video, </span>0:48</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/photos/santorini.jpg" alt="" width="1600" height="990" loading="lazy"></span><span class="sw-library-name" title="santorini.jpg">santorini.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/photos/city-bench.jpg" alt="" width="1600" height="1200" loading="lazy"></span><span class="sw-library-name" title="city-bench.jpg">city-bench.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/owner/me.jpg" alt="" width="480" height="480" loading="lazy"></span><span class="sw-library-name" title="portrait.jpg">portrait.jpg</span></label></li>
</ul>
</form>
:::

## As a list

The same files in a [table](/components/table/), with `sw-library-list` on its box, for when the facts matter more than the pictures. There is no column of tick boxes here either. A picked row takes the soft ground and an edge of ink at its start.

::: example column
<form class="sw-library" action="#as-a-list" method="post">
<div class="sw-table sw-table-tight sw-library-list"><table>
<thead><tr><th><span class="sw-sr">Picture</span></th><th>Name</th><th>Kind</th><th class="sw-num">Size</th><th>Used in</th></tr></thead>
<tbody>
<tr data-sw-is="picture" data-sw-name="canal-evening.jpg" data-sw-date="2026-11-12" data-sw-size="218"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="canal-evening.jpg" aria-label="Pick canal-evening.jpg" checked><span class="sw-library-pic"><img src="/assets/photos/canal-evening.jpg" alt="" width="1600" height="1067" loading="lazy"></span></label></td><th scope="row">canal-evening.jpg</th><td>Picture</td><td class="sw-num">218 KB</td><td>2 posts</td></tr>
<tr data-sw-is="video" data-sw-name="desk-talk.mp4" data-sw-date="2026-11-12" data-sw-size="14200"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="desk-talk.mp4" aria-label="Pick desk-talk.mp4"><span class="sw-library-pic"><img src="/assets/owner/talk.jpg" alt="" width="1280" height="720" loading="lazy"></span></label></td><th scope="row">desk-talk.mp4</th><td>Video, 18:42</td><td class="sw-num">14.2 MB</td><td>1 video</td></tr>
<tr data-sw-is="sound" data-sw-name="intro-theme.mp3" data-sw-date="2026-11-09" data-sw-size="1100"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="intro-theme.mp3" aria-label="Pick intro-theme.mp3"><span class="sw-library-pic">{{icon audio 16}}</span></label></td><th scope="row">intro-theme.mp3</th><td>Sound, 0:42</td><td class="sw-num">1.1 MB</td><td>3 videos</td></tr>
<tr data-sw-is="document" data-sw-name="shot-list.pdf" data-sw-date="2026-11-08" data-sw-size="86"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="shot-list.pdf" aria-label="Pick shot-list.pdf"><span class="sw-library-pic"><span class="sw-library-sheet">PDF</span></span></label></td><th scope="row">shot-list.pdf</th><td>Document, 3 pages</td><td class="sw-num">86 KB</td><td>Nothing yet</td></tr>
<tr data-sw-is="picture" data-sw-name="portrait.jpg" data-sw-date="2026-10-30" data-sw-size="45"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="portrait.jpg" aria-label="Pick portrait.jpg"><span class="sw-library-pic"><img src="/assets/owner/me.jpg" alt="" width="480" height="480" loading="lazy"></span></label></td><th scope="row">portrait.jpg</th><td>Picture</td><td class="sw-num">45 KB</td><td>The About page</td></tr>
</tbody>
</table></div>
<div class="sw-library-bar" role="group" aria-label="With the files picked">
<button class="sw-tip" type="reset" aria-label="Let go of them all" data-sw-tip="Let go of them all" data-sw-library-none>{{icon close}}</button>
<span class="sw-library-says" aria-live="polite"><span class="sw-library-count"></span> picked</span>
<button type="button" data-sw-library-all>{{icon checks}}<span>Pick all</span></button>
<button type="button">{{icon folder}}<span>Add to an album</span></button>
<button type="button">{{icon tag}}<span>Tag</span></button>
<button type="button">{{icon download}}<span>Download</span></button>
<hr>
<button type="button" data-sw-library-out>{{icon trash}}<span>Delete</span></button>
</div>
</form>
:::

The tick box of a row is inside its small tile, which is its label: with no script a press on the tile picks the row, and the keyboard reaches every row and picks with Space. With the script a press anywhere on the row does it, and Shift picks a run. A tick box in a column of its own would have been one more thing to read on every line, for something the ground already says.

## One file, closely

Beside the files, or in the panel of an [app frame](/components/app/): the file that is picked, larger, with what is known about it. `sw-library-detail` holds it, and the rest is parts that already exist: a [field](/components/field/) for the words that stand in for the picture, [facts](/components/facts/), a button that copies its address.

::: example
<aside class="sw-library-detail ds-b-panel" aria-label="canal-evening.jpg">
<span class="sw-library-pic"><img src="/assets/photos/canal-evening.jpg" alt="A canal at dusk between two rows of houses, the street lamps already lit" width="1600" height="1067" loading="lazy"></span>
<h3 class="sw-library-name">canal-evening.jpg</h3>
<div class="sw-field"><label class="sw-label" for="d-alt">Description</label><textarea class="sw-input" id="d-alt" name="alt" rows="2" aria-describedby="d-alt-help">A canal at dusk between two rows of houses, the street lamps already lit.</textarea><p class="sw-help" id="d-alt-help">For a reader who cannot see the picture.</p></div>
<dl class="sw-facts">
<div><dt>Kind</dt><dd>Picture, JPG</dd></div>
<div><dt>Size</dt><dd>218 KB</dd></div>
<div><dt>Across and down</dt><dd>1600 by 1067</dd></div>
<div><dt>Used in</dt><dd>2 posts</dd></div>
</dl>
<p class="sw-btns"><button class="sw-btn sw-btn-sm" type="button" data-sw-copy="https://example.com/files/canal-evening.jpg">{{icon link 16}}<span>Copy the link</span></button><a class="sw-btn sw-btn-sm sw-btn-quiet" href="#one-file-closely">{{icon download 16}}Download</a></p>
</aside>
<aside class="sw-library-detail ds-b-panel" aria-label="3 files picked">
<div class="sw-library-pile">
<span class="sw-library-pic"><img src="/assets/photos/canal-evening.jpg" alt="" width="1600" height="1067" loading="lazy"></span>
<span class="sw-library-pic"><img src="/assets/owner/talk.jpg" alt="" width="1280" height="720" loading="lazy"></span>
<span class="sw-library-pic">{{icon audio 16}}</span>
</div>
<h3 class="sw-library-name">3 files picked</h3>
<dl class="sw-facts">
<div><dt>Kinds</dt><dd>A picture, a video, a sound</dd></div>
<div><dt>Size in all</dt><dd>15.5 MB</dd></div>
<div><dt>Used in</dt><dd>2 posts, 4 videos</dd></div>
</dl>
<p class="sw-help">Pick one file to change its description.</p>
</aside>
:::

With several picked there is nothing to describe, so the panel says what they are together: their tiles in a line (`sw-library-pile`), and what they add up to.

## Files on their way in

While a file is carried over the window, the library says it will take it: a broken edge all the way round, the files a step back, and one line where the bar would be. The script puts `data-sw-drop` on a library that has a `sw-library-drop` line in it, and takes it off again. Let go, and the files are handed to the library's own `<input type="file">` if it has one, and `sw-library-drop` is fired with them.

::: example column
<form class="sw-library" action="#files-on-their-way-in" method="post" data-sw-drop>
<ul class="sw-library-grid" style="--sw-library-min:7rem">
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/photos/city-sunset.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="city-sunset.jpg">city-sunset.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/photos/desk-notebook.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="desk-notebook.jpg">desk-notebook.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/photos/harbour-boat.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="harbour-boat.jpg">harbour-boat.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/photos/santorini.jpg" alt="" width="1600" height="990" loading="lazy"></span><span class="sw-library-name" title="santorini.jpg">santorini.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/photos/mountain-road.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="mountain-road.jpg">mountain-road.jpg</span></label></li>
</ul>
<p class="sw-library-drop">{{icon upload}}Let go to add them here</p>
</form>
:::

Then each file takes a tile at once, first in the grid: arriving, and then either a file like the others or one that says why it failed.

::: example column
<ul class="sw-library-grid" style="width:100%;--sw-library-min:7rem">
<li><div class="sw-library-file" aria-busy="true"><span class="sw-library-pic"><img src="/assets/photos/harbour-boat.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="harbour-boat.jpg">harbour-boat.jpg</span><span class="sw-library-line">62%</span><span class="sw-meter"><progress max="100" value="62" aria-label="harbour-boat.jpg, arriving">62%</progress></span></div></li>
<li><div class="sw-library-file" aria-busy="true"><span class="sw-library-pic">{{icon video 24}}</span><span class="sw-library-name" title="reel-november.mp4">reel-november.mp4</span><span class="sw-library-line">18%</span><span class="sw-meter"><progress max="100" value="18" aria-label="reel-november.mp4, arriving">18%</progress></span></div></li>
<li><div class="sw-library-file" data-sw-failed><span class="sw-library-pic">{{icon video 24}}</span><span class="sw-library-name" title="valley-walk.mov">valley-walk.mov</span><span class="sw-error">{{icon alert}}<span>31 MB. The most is 20.</span></span></div></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/photos/santorini.jpg" alt="" width="1600" height="990" loading="lazy"></span><span class="sw-library-name" title="santorini.jpg">santorini.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/photos/canal-evening.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="canal-evening.jpg">canal-evening.jpg</span></label></li>
</ul>
:::

An album with nothing in it says so with the [empty](/components/empty/) part, in the place the files would be.

::: example column
<form class="sw-library" action="#files-on-their-way-in" method="post">
<nav class="sw-tabs sw-tabs-run" aria-label="Albums"><a href="#files-on-their-way-in">All files<span class="sw-count">19</span></a><a href="#files-on-their-way-in">Desk<span class="sw-count">5</span></a><a href="#files-on-their-way-in" aria-current="page">Coast</a><a href="#files-on-their-way-in">{{icon plus 16}}New album</a></nav>
<div class="sw-empty">
<span class="sw-tile">{{icon folder}}</span>
<p class="sw-empty-title">Nothing in Coast yet</p>
<p class="sw-empty-line">Pick files in All files and add them to this album, or carry some over the window and let go.</p>
<p class="sw-btns"><a class="sw-btn" href="#files-on-their-way-in">{{icon upload 16}}Add files</a></p>
</div>
</form>
:::

## Write it

```html
<form class="sw-library" action="/library" method="post">
  <div class="sw-library-tools" data-sw-filter="#files">…search, kind, sort, size…</div>
  <ul class="sw-library-grid" id="files">
    <li data-sw-is="picture" data-sw-name="canal-evening.jpg" data-sw-date="2026-11-12" data-sw-size="218">
      <label class="sw-library-file">
        <input class="sw-library-pick" type="checkbox" name="pick" value="canal-evening.jpg">
        <span class="sw-library-pic"><img src="canal-evening.jpg" alt="" width="1600" height="1067"></span>
        <span class="sw-library-name" title="canal-evening.jpg">canal-evening.jpg</span>
      </label>
    </li>
  </ul>
  <div class="sw-library-bar" role="group" aria-label="With the files picked">
    <button type="reset" aria-label="Let go of them all" data-sw-library-none>…</button>
    <span class="sw-library-says" aria-live="polite"><span class="sw-library-count"></span> picked</span>
    <button type="button" data-sw-library-all>…<span>Pick all</span></button>
    <button type="submit" name="do" value="album">…<span>Add to an album</span></button>
    <hr>
    <button type="submit" name="do" value="delete">…<span>Delete</span></button>
  </div>
  <p class="sw-library-drop">…Let go to add them here</p>
</form>
```

The bar comes after the files in the HTML, and both stand straight inside the library. That is what lets the stylesheet count the ticks before it, and it is the order the keyboard wants: pick, then act.

| Class or attribute | What it is |
| --- | --- |
| `sw-library` | The whole of it, and usually the `<form>`. |
| `sw-library-tools` | The bar above the files. With `data-sw-filter` it narrows and sorts them. |
| `sw-library-grid` | The files. `sw-library-sm` and `sw-library-lg` are the other two sizes; `--sw-library-min` sets the narrowest a tile may be yourself. |
| `sw-library-file` | One file. A `<label>` when it can be picked, a `<div>` with `aria-busy="true"` or `data-sw-failed` when it cannot yet. |
| `sw-library-pick` | The tick box, first inside the tile. Real, and not drawn. |
| `sw-library-pic`, `sw-library-name`, `sw-library-line` | The tile, the name, and the kind of a file that is not a picture. |
| `sw-library-sheet` | Inside the tile of a document: a small sheet with its kind written on it. |
| `sw-library-none` | A line across the whole grid, for when nothing answers. |
| `sw-library-list` | On the box of a table: the same files as a list. |
| `sw-library-detail`, `sw-library-pile` | One file looked at closely, and the tiles of several in a line. |
| `sw-library-bar`, `sw-library-says`, `sw-library-count` | The bar of things to do, its words, and the number in them. Leave the number empty. |
| `sw-library-drop` | The line shown while a file is carried over the window. |
| `data-sw-library-size` | On a radio, `sm`, `md` or `lg`: the size of the tiles, with no script. |
| `data-sw-library-all` | A button, or a tick box, that picks every file. Shown only once the script is there. |
| `data-sw-library-none` | On the bar's `type="reset"` button: with the script it lets go of the files and nothing else. |
| `data-sw-library-out` | On a button of the bar: takes the picked files off the page, and fires `sw-library-out` first. |

A page written for 0.3, with each tick box in a `sw-check` of its own, needs no change: the tick is put away and the ring does its work.

## Rules

::: do
<ul class="sw-library-grid" style="width:min(100%,20rem);--sw-library-min:8rem">
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" checked><span class="sw-library-pic"><img src="/assets/photos/city-bench.jpg" alt="" width="1600" height="1200" loading="lazy"></span><span class="sw-library-name" title="city-bench.jpg">city-bench.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/owner/me.jpg" alt="" width="480" height="480" loading="lazy"></span><span class="sw-library-name" title="portrait.jpg">portrait.jpg</span></label></li>
</ul>
---
The ring says it is picked. The picture is whole, and nothing is on it.
:::

::: dont
<ul class="sw-library-grid" style="width:min(100%,20rem);--sw-library-min:8rem">
<li><div class="sw-library-file"><span class="sw-library-pic" style="position:relative;padding:0;overflow:hidden"><img src="/assets/photos/city-bench.jpg" alt="" width="1600" height="1200" loading="lazy" style="width:100%;height:100%;max-height:none;object-fit:cover;border-radius:0"><span class="sw-tile sw-tile-sm sw-tile-ink" style="position:absolute;left:.5rem;top:.5rem">{{icon check}}</span></span><span class="sw-library-name">city-bench.jpg</span></div></li>
<li><div class="sw-library-file"><span class="sw-library-pic" style="position:relative;padding:0;overflow:hidden"><img src="/assets/owner/me.jpg" alt="" width="480" height="480" loading="lazy" style="width:100%;height:100%;max-height:none;object-fit:cover;border-radius:0"><span class="sw-tag" style="position:absolute;right:.5rem;bottom:.5rem">JPG</span></span><span class="sw-library-name">portrait.jpg</span></div></li>
</ul>
---
A tick and a label laid over the photograph, and both pictures cut to fill the tile. In a library the picture is the thing being looked for.
:::

::: do
<ul class="sw-library-grid" style="width:min(100%,20rem);--sw-library-min:8rem">
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" checked><span class="sw-library-pic"><img src="/assets/photos/city-sunset.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="city-sunset.jpg">city-sunset.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" checked><span class="sw-library-pic"><img src="/assets/photos/desk-notebook.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="desk-notebook.jpg">desk-notebook.jpg</span></label></li>
</ul>
---
One mark for one thing: the ring.
:::

::: dont
<ul class="sw-library-grid" style="width:min(100%,20rem);--sw-library-min:8rem">
<li><div class="sw-library-file" style="grid-template-columns:auto minmax(0,1fr)"><span class="sw-library-pic"><img src="/assets/photos/city-sunset.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-check" style="position:static;opacity:1;pointer-events:auto"><input type="checkbox" checked aria-label="city-sunset.jpg"></span><span class="sw-library-name" style="grid-column:auto">city-sunset.jpg</span></div></li>
<li><div class="sw-library-file" style="grid-template-columns:auto minmax(0,1fr)"><span class="sw-library-pic"><img src="/assets/photos/desk-notebook.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-check" style="position:static;opacity:1;pointer-events:auto"><input type="checkbox" checked aria-label="desk-notebook.jpg"></span><span class="sw-library-name" style="grid-column:auto">desk-notebook.jpg</span></div></li>
</ul>
---
A ring and a tick box under it. Two marks that say the same thing, and one of them is small and has to be aimed for.
:::

- A file's own description, for a reader who cannot see it, is written where the file is kept and travels with it. In the grid the picture's `alt` is empty, because the name beside it is the tile's name.
- What can be done with the picked files is in the bar and nowhere else. No menu on a tile.
- Something that cannot be undone goes last in the bar, after a hairline, and asks first in a [dialog](/components/dialog/).

## Accessibility

- A tile is a `<label>` round a real tick box, so Tab reaches every file, Space picks it, and its name is the file's name. The tick box is not drawn, and the keyboard's ring is drawn round the tile.
- Picked is never a colour alone: the ring, the smaller picture and the heavier name say it together, and a screen reader hears "ticked".
- The arrow keys are an addition. Tab still goes through the files one by one, for anything that expects it to.
- The bar is a `role="group"` with a name. Its count is in an `aria-live="polite"` region, which is why the script writes the number in.
- On a narrow screen the bar's buttons keep their words for a screen reader and show only their icons.
- A file that is arriving has `aria-busy="true"` and a `<progress>` with a name. One that failed says why in words, never by a colour.
- With less motion asked for, files that are put away or taken out are simply gone, and the rest are simply in their new places.

The whole screen, in its frame and with the panel for the file that is picked, is on [A media library](/patterns/media-library/). How things slide when they change place is on [Moving things](/motion/moving/).
