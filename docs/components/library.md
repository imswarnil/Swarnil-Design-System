---
title: Library
summary: Photographs, videos and sound in an even grid. Every file is a tick box, and a bar of things to do appears once one is picked.
group: Media
order: 138
css: library
icon: images
---

::: example
<form class="sw-library" action="#top" method="post">
<ul class="sw-library-grid">
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/canal-evening.jpg" alt="" width="1600" height="1067"></span><span class="sw-check"><input type="checkbox" name="pick" value="canal-evening.jpg" checked></span><span class="sw-library-name" title="canal-evening.jpg">canal-evening.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/owner/talk.jpg" alt="" width="1280" height="720"></span><span class="sw-check"><input type="checkbox" name="pick" value="desk-talk.mp4" checked></span><span class="sw-library-name" title="desk-talk.mp4">desk-talk.mp4</span><span class="sw-library-line">{{icon video 14}}<span class="sw-sr">Video, </span>18:42</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><span class="sw-check"><input type="checkbox" name="pick" value="portrait.jpg"></span><span class="sw-library-name" title="portrait.jpg">portrait.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic">{{icon audio 24}}</span><span class="sw-check"><input type="checkbox" name="pick" value="intro-theme.mp3"></span><span class="sw-library-name" title="intro-theme.mp3">intro-theme.mp3</span><span class="sw-library-line">{{icon audio 14}}<span class="sw-sr">Sound, </span>0:42</span></label></li>
</ul>
<div class="sw-library-bar" role="group" aria-label="With the files picked">
<button class="sw-tip" type="reset" aria-label="Let go of them all" data-sw-tip="Let go of them all" data-sw-library-none>{{icon close}}</button>
<span class="sw-library-says" aria-live="polite"><span class="sw-library-count"></span> picked</span>
<button type="button" data-sw-library-all>{{icon checks}}<span>Pick all</span></button>
<button type="button">{{icon folder}}<span>Add to an album</span></button>
<button type="button">{{icon tag}}<span>Tag</span></button>
<button type="button">{{icon download}}<span>Download</span></button>
<button type="button">{{icon trash}}<span>Delete</span></button>
</div>
</form>
:::

Press a tile to pick it. Hold Shift and press another, and the ones between are picked too.

It is for files that are kept and used again. Pictures a reader looks at are a [gallery](/components/gallery/); one file being handed over is an [upload](/components/upload/).

## One tile

::: anatomy
<ul class="sw-library-grid" style="width:14rem">
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/owner/talk.jpg" alt="" width="1280" height="720"></span><span class="sw-check"><input type="checkbox" checked></span><span class="sw-library-name" title="desk-talk.mp4">desk-talk.mp4</span><span class="sw-library-line">{{icon video 14}}<span class="sw-sr">Video, </span>18:42</span></label></li>
</ul>
---
.sw-library-pic | The tile | The same shape for every file, on the soft ground. Picked, it is ringed in ink from the inside | right
.sw-library-pic > img | The picture | At its own shape, whole. Nothing is ever laid over it | left
.sw-check | The tick | A real tick box, under the picture and not on it. The whole tile is its label | left
.sw-library-name | The name | One line. Cut short when it does not fit, with the whole of it as the `title` | bottom
.sw-library-line | How long it runs | Only on a video or a sound, with the icon that says which | right
:::

Every tile is the same shape so that the grid is even. The picture inside keeps its own: a wide one, a square one and a tall one stand in one row and none of them is cut.

::: example
<ul class="sw-library-grid" style="width:100%">
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/hands-camera.jpg" alt="" width="1600" height="813" loading="lazy"></span><span class="sw-check"><input type="checkbox"></span><span class="sw-library-name">hands-camera.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/city-bench.jpg" alt="" width="1600" height="1200" loading="lazy"></span><span class="sw-check"><input type="checkbox"></span><span class="sw-library-name">city-bench.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/owner/me.jpg" alt="" width="480" height="480" loading="lazy"></span><span class="sw-check"><input type="checkbox"></span><span class="sw-library-name">portrait.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/owner/reel.jpg" alt="" width="1280" height="720" loading="lazy"></span><span class="sw-check"><input type="checkbox"></span><span class="sw-library-name" title="reel-november.mp4">reel-november.mp4</span><span class="sw-library-line">{{icon video 14}}<span class="sw-sr">Video, </span>0:48</span></label></li>
</ul>
:::

## The states of a tile

::: example nocode
<div class="ds-a2-tiles">
<div><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1068" loading="lazy"></span><span class="sw-check"><input type="checkbox"></span><span class="sw-library-name">coast-cliffs.jpg</span></label><p class="sw-small"><b>Plain.</b> The soft ground, an empty tick</p></div>
<div><label class="sw-library-file ds-a2-over"><span class="sw-library-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1068" loading="lazy"></span><span class="sw-check"><input type="checkbox"></span><span class="sw-library-name">coast-cliffs.jpg</span></label><p class="sw-small"><b>Under the pointer.</b> The ground one step deeper. Nothing grows</p></div>
<div><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1068" loading="lazy"></span><span class="sw-check"><input type="checkbox" checked></span><span class="sw-library-name">coast-cliffs.jpg</span></label><p class="sw-small"><b>Picked.</b> A ring of ink inside the tile, the tick, a heavier name</p></div>
<div><div class="sw-library-file" aria-busy="true"><span class="sw-library-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1068" loading="lazy"></span><span class="sw-library-name">coast-cliffs.jpg</span><span class="sw-library-line">62%</span><span class="sw-meter"><progress max="100" value="62" aria-label="coast-cliffs.jpg, arriving">62%</progress></span></div><p class="sw-small"><b>Arriving.</b> <code>aria-busy="true"</code>. No tick yet: the picture at half strength over a line that fills</p></div>
<div><div class="sw-library-file" data-sw-failed><span class="sw-library-pic">{{icon image 24}}</span><span class="sw-library-name">coast-cliffs.tiff</span><span class="sw-error">{{icon alert}}<span>31 MB. The most is 20.</span></span></div><p class="sw-small"><b>It did not arrive.</b> <code>data-sw-failed</code>. A broken edge where the picture would be, and the reason in words</p></div>
</div>
:::

A file that is arriving or that failed is not a tick box yet, so it is a `<div>` and not a `<label>`. The line that fills is the [progress](/components/progress/) part, and the reason is the field's own [error line](/components/field/).

## Picking

One press picks a file and another lets it go. With Shift held, a press picks everything between the last file pressed and this one, or lets all of that go if the press unticks. The bar is there for as long as anything is picked, and says how many.

::: example
<form class="sw-library" action="#picking" method="post">
<ul class="sw-library-grid" style="--sw-library-min:7rem">
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/city-sunset.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="1"></span><span class="sw-library-name">city-sunset.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/desk-notebook.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="2" checked></span><span class="sw-library-name">desk-notebook.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/harbour-boat.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="3"></span><span class="sw-library-name">harbour-boat.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/santorini.jpg" alt="" width="1600" height="990" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="4"></span><span class="sw-library-name">santorini.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/mountain-road.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="5"></span><span class="sw-library-name">mountain-road.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/street-laundry.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="6"></span><span class="sw-library-name">street-laundry.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/desk-coffee.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="7"></span><span class="sw-library-name">desk-coffee.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/valley.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="8"></span><span class="sw-library-name">valley.jpg</span></label></li>
</ul>
<div class="sw-library-bar" role="group" aria-label="With the files picked">
<button class="sw-tip" type="reset" aria-label="Let go of them all" data-sw-tip="Let go of them all" data-sw-library-none>{{icon close}}</button>
<span class="sw-library-says" aria-live="polite"><span class="sw-library-count"></span> picked</span>
<button type="button" data-sw-library-all>{{icon checks}}<span>Pick all</span></button>
<button type="button">{{icon folder}}<span>Add to an album</span></button>
<button type="button">{{icon tag}}<span>Tag</span></button>
<button type="button">{{icon download}}<span>Download</span></button>
<button type="button">{{icon trash}}<span>Delete</span></button>
</div>
</form>
:::

| Without the script | With it |
| --- | --- |
| Every file is a tick box in a form, and the buttons in the bar send it. | The same, and Shift picks a run. |
| The bar appears, and the stylesheet counts the ticks and draws the number. | The number is written in as words, so a screen reader is told when it changes. |
| The cross puts the whole form back as it arrived. | The cross lets go of the files and leaves the search as it was. |
| "Pick all" is not shown, because it could not work. | "Pick all" is shown, and picks every file. |

In a tall grid the bar stays in view over the foot of the files, and rests under the last row when you reach it.

## The bar above the files

Search, a [choice](/components/choice/) of kind, a way to sort, and the switch between a grid and a list. They are ordinary fields of the same form, so with no script they are sent with it.

::: example column
<form class="sw-library" action="#the-bar-above-the-files" method="get">
<div class="sw-library-tools">
<label class="sw-input-with"><span class="sw-sr">Search the library</span>{{icon search 16}}<input class="sw-input sw-input-sm" type="search" name="q" placeholder="Search names and descriptions"></label>
<div class="sw-choice" role="radiogroup" aria-label="Kind of file"><label><input type="radio" name="kind" value="" checked><span>All</span></label><label><input type="radio" name="kind" value="picture"><span>Pictures</span></label><label><input type="radio" name="kind" value="video"><span>Videos</span></label><label><input type="radio" name="kind" value="sound"><span>Sound</span></label></div>
<select class="sw-input sw-input-sm sw-end" name="sort" aria-label="Sorted by"><option>Newest first</option><option>Oldest first</option><option>By name</option><option>Largest first</option></select>
<div class="sw-choice" role="radiogroup" aria-label="Shown as"><label title="A grid"><input type="radio" name="view" value="grid" aria-label="A grid" checked><span>{{icon grid 16}}</span></label><label title="A list"><input type="radio" name="view" value="list" aria-label="A list"><span>{{icon list 16}}</span></label></div>
</div>
</form>
:::

Albums go above this bar as [tabs](/components/tabs/): an album is another view of the same files.

## As a list

The same files in a [table](/components/table/), with `sw-library-list` on its box. The tick box is the first cell of each row, a small tile stands beside the name, and a row that is picked takes the soft ground. The tick box in the head picks every file.

::: example column
<form class="sw-library" action="#as-a-list" method="post">
<div class="sw-table sw-table-tight sw-library-list"><table>
<thead><tr><th><label class="sw-check"><input type="checkbox" data-sw-library-all aria-label="Pick every file"></label></th><th aria-label="Picture"></th><th>Name</th><th>Kind</th><th class="sw-num">Size</th><th>Used in</th></tr></thead>
<tbody>
<tr><td><label class="sw-check"><input type="checkbox" name="pick" value="canal-evening.jpg" aria-label="Pick canal-evening.jpg" checked></label></td><td><span class="sw-library-pic"><img src="/assets/photos/canal-evening.jpg" alt="" width="1600" height="1067" loading="lazy"></span></td><th scope="row">canal-evening.jpg</th><td>Picture</td><td class="sw-num">218 KB</td><td>2 posts</td></tr>
<tr><td><label class="sw-check"><input type="checkbox" name="pick" value="desk-talk.mp4" aria-label="Pick desk-talk.mp4"></label></td><td><span class="sw-library-pic"><img src="/assets/owner/talk.jpg" alt="" width="1280" height="720" loading="lazy"></span></td><th scope="row">desk-talk.mp4</th><td>Video, 18:42</td><td class="sw-num">14.2 MB</td><td>1 video</td></tr>
<tr><td><label class="sw-check"><input type="checkbox" name="pick" value="intro-theme.mp3" aria-label="Pick intro-theme.mp3"></label></td><td><span class="sw-library-pic">{{icon audio}}</span></td><th scope="row">intro-theme.mp3</th><td>Sound, 0:42</td><td class="sw-num">1.1 MB</td><td>3 videos</td></tr>
<tr><td><label class="sw-check"><input type="checkbox" name="pick" value="portrait.jpg" aria-label="Pick portrait.jpg"></label></td><td><span class="sw-library-pic"><img src="/assets/owner/me.jpg" alt="" width="480" height="480" loading="lazy"></span></td><th scope="row">portrait.jpg</th><td>Picture</td><td class="sw-num">45 KB</td><td>The About page</td></tr>
</tbody>
</table></div>
<div class="sw-library-bar" role="group" aria-label="With the files picked">
<button class="sw-tip" type="reset" aria-label="Let go of them all" data-sw-tip="Let go of them all" data-sw-library-none>{{icon close}}</button>
<span class="sw-library-says" aria-live="polite"><span class="sw-library-count"></span> picked</span>
<button type="button">{{icon folder}}<span>Add to an album</span></button>
<button type="button">{{icon tag}}<span>Tag</span></button>
<button type="button">{{icon download}}<span>Download</span></button>
<button type="button">{{icon trash}}<span>Delete</span></button>
</div>
</form>
:::

## Write it

```html
<form class="sw-library" action="/library" method="post">
  <div class="sw-library-tools">…search, kind, sort, grid or list…</div>
  <ul class="sw-library-grid">
    <li>
      <label class="sw-library-file">
        <span class="sw-library-pic"><img src="canal-evening.jpg" alt="" width="1600" height="1067"></span>
        <span class="sw-check"><input type="checkbox" name="pick" value="canal-evening.jpg"></span>
        <span class="sw-library-name" title="canal-evening.jpg">canal-evening.jpg</span>
      </label>
    </li>
  </ul>
  <div class="sw-library-bar" role="group" aria-label="With the files picked">
    <button type="reset" aria-label="Let go of them all" data-sw-library-none>…</button>
    <span class="sw-library-says" aria-live="polite"><span class="sw-library-count"></span> picked</span>
    <button type="button" data-sw-library-all>…<span>Pick all</span></button>
    <button type="submit" name="do" value="album">…<span>Add to an album</span></button>
    <button type="submit" name="do" value="delete">…<span>Delete</span></button>
  </div>
</form>
```

The bar comes after the files in the HTML, and both stand straight inside the library. That is what lets the stylesheet count the ticks before it, and it is the order the keyboard wants: pick, then act.

| Class or attribute | What it is |
| --- | --- |
| `sw-library` | The whole of it, and usually the `<form>`. |
| `sw-library-tools` | The bar above the files. |
| `sw-library-grid` | The files. Set `--sw-library-min` on it to change the narrowest a tile may be; it is 9.5rem. |
| `sw-library-file` | One file. A `<label>` when it can be picked, a `<div>` with `aria-busy="true"` or `data-sw-failed` when it cannot yet. |
| `sw-library-pic`, `sw-library-name`, `sw-library-line` | The tile, the name, and how long a video or a sound runs. |
| `sw-library-list` | On the box of a table: the same files as a list. |
| `sw-library-bar`, `sw-library-says`, `sw-library-count` | The bar of things to do, its words, and the number in them. Leave the number empty. |
| `data-sw-library-all` | A button, or a tick box, that picks every file. Shown only once the script is there. |
| `data-sw-library-none` | On the bar's `type="reset"` button: with the script it lets go of the files and nothing else. |

## Rules

::: do
<ul class="sw-library-grid" style="width:min(100%,20rem);--sw-library-min:8rem">
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/city-bench.jpg" alt="" width="1600" height="1200" loading="lazy"></span><span class="sw-check"><input type="checkbox" checked></span><span class="sw-library-name">city-bench.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/owner/me.jpg" alt="" width="480" height="480" loading="lazy"></span><span class="sw-check"><input type="checkbox"></span><span class="sw-library-name">portrait.jpg</span></label></li>
</ul>
---
The tick is under the picture and the tile is ringed. The picture is whole, and nothing is on it.
:::

::: dont
<ul class="sw-library-grid" style="width:min(100%,20rem);--sw-library-min:8rem">
<li><div class="sw-library-file"><span class="sw-library-pic" style="position:relative;padding:0;overflow:hidden"><img src="/assets/photos/city-bench.jpg" alt="" width="1600" height="1200" loading="lazy" style="width:100%;height:100%;max-height:none;object-fit:cover;border-radius:0"><span class="sw-tile sw-tile-sm sw-tile-ink" style="position:absolute;left:.5rem;top:.5rem">{{icon check}}</span></span><span class="sw-library-name">city-bench.jpg</span></div></li>
<li><div class="sw-library-file"><span class="sw-library-pic" style="position:relative;padding:0;overflow:hidden"><img src="/assets/owner/me.jpg" alt="" width="480" height="480" loading="lazy" style="width:100%;height:100%;max-height:none;object-fit:cover;border-radius:0"><span class="sw-tag" style="position:absolute;right:.5rem;bottom:.5rem">JPG</span></span><span class="sw-library-name">portrait.jpg</span></div></li>
</ul>
---
A tick and a label laid over the photograph, and both pictures cut to fill the tile. In a library the picture is the thing being looked for.
:::

- A file's own description, for a reader who cannot see it, is written where the file is kept and travels with it. In the grid the picture's `alt` is empty, because the name beside it is the tile's name.
- What can be done with the picked files is in the bar and nowhere else. No menu on a tile.
- Something that cannot be undone goes last in the bar, and asks first in a [dialog](/components/dialog/).

## Accessibility

- A tile is a `<label>` round a real tick box, so Tab reaches every file, Space picks it, and its name is the file's name.
- The bar is a `role="group"` with a name. Its count is in an `aria-live="polite"` region, which is why the script writes the number in.
- On a narrow screen the bar's buttons keep their words for a screen reader and show only their icons.
- A file that is arriving has `aria-busy="true"` and a `<progress>` with a name. One that failed says why in words, never by a colour.

The whole screen, in its frame and with the panel for the file that is picked, is on [A media library](/patterns/media-library/).
