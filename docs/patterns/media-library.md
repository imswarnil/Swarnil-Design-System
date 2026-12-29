---
title: A media library
summary: Photographs, videos and sound, kept in one place and found again. A grid of files that can be picked, a panel for the one picked, and the same screen while files arrive.
group: Apps
order: 73
icon: images
---

::: page "the library" 900
{{skip}}
{{app Library panel}}
<main class="sw-app-body" id="main">
<div class="sw-app-head"><div><h1>Library</h1><p>18 files: 13 pictures, 3 videos and 2 sounds.</p></div><p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#main">{{icon upload 16}}Add files</a></p></div>
<form class="sw-library" action="#main" method="post">
<nav class="sw-tabs sw-tabs-run" aria-label="Albums"><a href="#main" aria-current="page">All files<span class="sw-count">18</span></a><a href="#main">Desk<span class="sw-count">5</span></a><a href="#main">Canal week<span class="sw-count">4</span></a><a href="#main">Talks<span class="sw-count">3</span></a><a href="#main">Sound<span class="sw-count">2</span></a><a href="#main">{{icon plus 16}}New album</a></nav>
<div class="sw-library-tools">
<label class="sw-input-with"><span class="sw-sr">Search the library</span>{{icon search 16}}<input class="sw-input sw-input-sm" type="search" name="q" placeholder="Search names and descriptions"></label>
<div class="sw-choice" role="radiogroup" aria-label="Kind of file"><label><input type="radio" name="kind" value="" checked><span>All</span></label><label><input type="radio" name="kind" value="picture"><span>Pictures</span></label><label><input type="radio" name="kind" value="video"><span>Videos</span></label><label><input type="radio" name="kind" value="sound"><span>Sound</span></label></div>
<select class="sw-input sw-input-sm sw-end" name="sort" aria-label="Sorted by"><option>Newest first</option><option>Oldest first</option><option>By name</option><option>Largest first</option></select>
<div class="sw-choice" role="radiogroup" aria-label="Shown as"><label title="A grid"><input type="radio" name="view" value="grid" aria-label="A grid" checked><span>{{icon grid 16}}</span></label><label title="A list"><input type="radio" name="view" value="list" aria-label="A list"><span>{{icon list 16}}</span></label></div>
</div>
<ul class="sw-library-grid">
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/canal-evening.jpg" alt="" width="1600" height="1067"></span><span class="sw-check"><input type="checkbox" name="pick" value="canal-evening.jpg" checked></span><span class="sw-library-name" title="canal-evening.jpg">canal-evening.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/owner/talk.jpg" alt="" width="1280" height="720"></span><span class="sw-check"><input type="checkbox" name="pick" value="desk-talk.mp4"></span><span class="sw-library-name" title="desk-talk.mp4">desk-talk.mp4</span><span class="sw-library-line">{{icon video 14}}<span class="sw-sr">Video, </span>18:42</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/city-sunset.jpg" alt="" width="1600" height="1067"></span><span class="sw-check"><input type="checkbox" name="pick" value="city-sunset.jpg"></span><span class="sw-library-name" title="city-sunset.jpg">city-sunset.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/desk-notebook.jpg" alt="" width="1600" height="1067"></span><span class="sw-check"><input type="checkbox" name="pick" value="desk-notebook.jpg"></span><span class="sw-library-name" title="desk-notebook.jpg">desk-notebook.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic">{{icon audio 24}}</span><span class="sw-check"><input type="checkbox" name="pick" value="intro-theme.mp3"></span><span class="sw-library-name" title="intro-theme.mp3">intro-theme.mp3</span><span class="sw-library-line">{{icon audio 14}}<span class="sw-sr">Sound, </span>0:42</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1068" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="coast-cliffs.jpg"></span><span class="sw-library-name" title="coast-cliffs.jpg">coast-cliffs.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/harbour-boat.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="harbour-boat.jpg"></span><span class="sw-library-name" title="harbour-boat.jpg">harbour-boat.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/owner/reel.jpg" alt="" width="1280" height="720" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="reel-november.mp4"></span><span class="sw-library-name" title="reel-november.mp4">reel-november.mp4</span><span class="sw-library-line">{{icon video 14}}<span class="sw-sr">Video, </span>0:48</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/santorini.jpg" alt="" width="1600" height="990" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="santorini.jpg"></span><span class="sw-library-name" title="santorini.jpg">santorini.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/city-bench.jpg" alt="" width="1600" height="1200" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="city-bench.jpg"></span><span class="sw-library-name" title="city-bench.jpg">city-bench.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/owner/me.jpg" alt="" width="480" height="480" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="portrait.jpg"></span><span class="sw-library-name" title="portrait.jpg">portrait.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/mountain-road.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="mountain-road.jpg"></span><span class="sw-library-name" title="mountain-road.jpg">mountain-road.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic">{{icon audio 24}}</span><span class="sw-check"><input type="checkbox" name="pick" value="room-tone.wav"></span><span class="sw-library-name" title="room-tone.wav">room-tone.wav</span><span class="sw-library-line">{{icon audio 14}}<span class="sw-sr">Sound, </span>0:30</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/street-laundry.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="street-laundry.jpg"></span><span class="sw-library-name" title="street-laundry.jpg">street-laundry.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/desk-coffee.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="desk-coffee.jpg"></span><span class="sw-library-name" title="desk-coffee.jpg">desk-coffee.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/owner/hero.jpg" alt="" width="1280" height="720" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="opening.mp4"></span><span class="sw-library-name" title="opening.mp4">opening.mp4</span><span class="sw-library-line">{{icon video 14}}<span class="sw-sr">Video, </span>0:12</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/hands-camera.jpg" alt="" width="1600" height="813" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="hands-camera.jpg"></span><span class="sw-library-name" title="hands-camera.jpg">hands-camera.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/valley.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="valley.jpg"></span><span class="sw-library-name" title="valley.jpg">valley.jpg</span></label></li>
</ul>
<div class="sw-library-bar" role="group" aria-label="With the files picked">
<button class="sw-tip" type="reset" aria-label="Let go of them all" data-sw-tip="Let go of them all" data-sw-library-none>{{icon close}}</button>
<span class="sw-library-says" aria-live="polite"><span class="sw-library-count"></span> picked</span>
<button type="button" data-sw-library-all>{{icon checks}}<span>Pick all</span></button>
<button type="submit" name="do" value="album">{{icon folder}}<span>Add to an album</span></button>
<button type="submit" name="do" value="tag">{{icon tag}}<span>Tag</span></button>
<button type="submit" name="do" value="download">{{icon download}}<span>Download</span></button>
<button type="submit" name="do" value="delete">{{icon trash}}<span>Delete</span></button>
</div>
</form>
</main>
</div>
<aside class="sw-app-panel" aria-label="Details">
<figure class="sw-figure"><img src="/assets/photos/canal-evening.jpg" alt="A canal at dusk between two rows of houses, the street lamps already lit" width="1600" height="1067"></figure>
<h2 class="sw-h3">canal-evening.jpg</h2>
<form class="sw-stack sw-stack-3" action="#main" method="post">
<div class="sw-field"><label class="sw-label" for="f-alt">Description</label><textarea class="sw-input" id="f-alt" name="alt" rows="3" aria-describedby="f-alt-help">A canal at dusk between two rows of houses, the street lamps already lit.</textarea><p class="sw-help" id="f-alt-help">For a reader who cannot see the picture. One sentence on what is in it.</p></div>
<p class="sw-btns"><button class="sw-btn sw-btn-sm" type="submit">Keep the description</button></p>
</form>
<dl class="sw-facts">
<div><dt>Kind</dt><dd>Picture, JPG</dd></div>
<div><dt>Size</dt><dd>218 KB</dd></div>
<div><dt>Across and down</dt><dd>1600 by 1067</dd></div>
<div><dt>Added</dt><dd>12 Nov 2026</dd></div>
<div><dt>Hidden details</dt><dd>Removed</dd></div>
</dl>
<section class="sw-stack sw-stack-2" aria-labelledby="f-used">
<h3 class="sw-label" id="f-used">Used in</h3>
<ul class="sw-rows sw-rows-tight">
<li><a class="sw-row" href="#main"><span class="sw-row-text"><span class="sw-row-name">A week by the canal</span><span class="sw-row-line">A post. Its cover.</span></span>{{icon right 16}}</a></li>
<li><a class="sw-row" href="#main"><span class="sw-row-text"><span class="sw-row-name">What the move cost</span><span class="sw-row-line">A post. Third picture.</span></span>{{icon right 16}}</a></li>
</ul>
</section>
</aside>
</div>
:::

A tool, so it stands in the [app frame](/components/app/). The middle is the [library](/components/library/): every file is a tile, and every tile is a tick box.

## What the screen holds

1. **A title row**: how many files there are, by kind, and the one ink button, "Add files".
2. **Albums**, as [tabs](/components/tabs/). An album is a view of the same files, so it is a tab and not a folder to climb into.
3. **A bar above the files**: search, a [choice](/components/choice/) of kind, a way to sort, and the switch between a grid and a list.
4. **The grid.** Every tile is the same shape, and the picture inside it keeps its own, so a tall one and a wide one stand in the same row without being cut. A video says how long it runs. A sound has no picture, so its tile holds the icon for one.
5. **Picking.** One press picks a file. Hold Shift and press another, and everything between the two is picked. A bar rises over the foot of the grid, says how many, and holds what can be done with them.
6. **The panel**, for the file that is picked: a larger view, its description, the facts, and where it is used.

The description is the field that matters most, so it comes first, straight under the picture. It is what a reader who cannot see the picture is given in its place.

## While files arrive

The same screen, with a place to drop files across its top. A file takes its tile at once: the picture at half strength over a line that fills. One that did not arrive keeps its tile and says why, in words.

::: page "adding files" 900
{{skip}}
{{app Library}}
<main class="sw-app-body" id="main">
<div class="sw-app-head"><div><h1>Library</h1><p>Two files on their way. One did not arrive.</p></div><p class="sw-btns"><a class="sw-btn" href="#main">{{icon check 16}}Done</a></p></div>
<form class="sw-library" action="#main" method="post" enctype="multipart/form-data">
<div class="sw-stack sw-stack-2">
<label class="sw-upload sw-upload-slim"><input type="file" name="files" multiple accept="image/*,video/*,audio/*" aria-describedby="add-line add-kept">{{icon upload 24}}<span class="sw-upload-title">Choose files, or drop them here</span><span class="sw-upload-line" id="add-line">Pictures, videos and sound, up to 20 MB each.</span><span class="sw-upload-says" aria-live="polite"></span></label>
<p class="sw-help" id="add-kept">A photograph's hidden details, such as where it was taken, are removed on the way in.</p>
</div>
<nav class="sw-tabs sw-tabs-run" aria-label="Albums"><a href="#main" aria-current="page">All files<span class="sw-count">18</span></a><a href="#main">Desk<span class="sw-count">5</span></a><a href="#main">Canal week<span class="sw-count">4</span></a><a href="#main">Talks<span class="sw-count">3</span></a><a href="#main">Sound<span class="sw-count">2</span></a><a href="#main">{{icon plus 16}}New album</a></nav>
<div class="sw-library-tools">
<label class="sw-input-with"><span class="sw-sr">Search the library</span>{{icon search 16}}<input class="sw-input sw-input-sm" type="search" name="q" placeholder="Search names and descriptions"></label>
<div class="sw-choice" role="radiogroup" aria-label="Kind of file"><label><input type="radio" name="kind" value="" checked><span>All</span></label><label><input type="radio" name="kind" value="picture"><span>Pictures</span></label><label><input type="radio" name="kind" value="video"><span>Videos</span></label><label><input type="radio" name="kind" value="sound"><span>Sound</span></label></div>
<select class="sw-input sw-input-sm sw-end" name="sort" aria-label="Sorted by"><option>Newest first</option><option>Oldest first</option><option>By name</option><option>Largest first</option></select>
<div class="sw-choice" role="radiogroup" aria-label="Shown as"><label title="A grid"><input type="radio" name="view" value="grid" aria-label="A grid" checked><span>{{icon grid 16}}</span></label><label title="A list"><input type="radio" name="view" value="list" aria-label="A list"><span>{{icon list 16}}</span></label></div>
</div>
<ul class="sw-library-grid">
<li><div class="sw-library-file" aria-busy="true"><span class="sw-library-pic"><img src="/assets/photos/harbour-boat.jpg" alt="" width="1600" height="1067"></span><span class="sw-library-name" title="harbour-boat.jpg">harbour-boat.jpg</span><span class="sw-library-line">62%</span><span class="sw-meter"><progress max="100" value="62" aria-label="harbour-boat.jpg, arriving">62%</progress></span></div></li>
<li><div class="sw-library-file" aria-busy="true"><span class="sw-library-pic">{{icon video 24}}</span><span class="sw-library-name" title="reel-november.mp4">reel-november.mp4</span><span class="sw-library-line">18%</span><span class="sw-meter"><progress max="100" value="18" aria-label="reel-november.mp4, arriving">18%</progress></span></div></li>
<li><div class="sw-library-file" data-sw-failed><span class="sw-library-pic">{{icon video 24}}</span><span class="sw-library-name" title="valley-walk.mov">valley-walk.mov</span><span class="sw-error">{{icon alert}}<span>31 MB. The most is 20.</span></span></div></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/santorini.jpg" alt="" width="1600" height="990"></span><span class="sw-check"><input type="checkbox" name="pick" value="santorini.jpg"></span><span class="sw-library-name" title="santorini.jpg">santorini.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/canal-evening.jpg" alt="" width="1600" height="1067"></span><span class="sw-check"><input type="checkbox" name="pick" value="canal-evening.jpg"></span><span class="sw-library-name" title="canal-evening.jpg">canal-evening.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/owner/talk.jpg" alt="" width="1280" height="720" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="desk-talk.mp4"></span><span class="sw-library-name" title="desk-talk.mp4">desk-talk.mp4</span><span class="sw-library-line">{{icon video 14}}<span class="sw-sr">Video, </span>18:42</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/city-sunset.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="city-sunset.jpg"></span><span class="sw-library-name" title="city-sunset.jpg">city-sunset.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/desk-notebook.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="desk-notebook.jpg"></span><span class="sw-library-name" title="desk-notebook.jpg">desk-notebook.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic">{{icon audio 24}}</span><span class="sw-check"><input type="checkbox" name="pick" value="intro-theme.mp3"></span><span class="sw-library-name" title="intro-theme.mp3">intro-theme.mp3</span><span class="sw-library-line">{{icon audio 14}}<span class="sw-sr">Sound, </span>0:42</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1068" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="coast-cliffs.jpg"></span><span class="sw-library-name" title="coast-cliffs.jpg">coast-cliffs.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/city-bench.jpg" alt="" width="1600" height="1200" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="city-bench.jpg"></span><span class="sw-library-name" title="city-bench.jpg">city-bench.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/owner/me.jpg" alt="" width="480" height="480" loading="lazy"></span><span class="sw-check"><input type="checkbox" name="pick" value="portrait.jpg"></span><span class="sw-library-name" title="portrait.jpg">portrait.jpg</span></label></li>
</ul>
<div class="sw-library-bar" role="group" aria-label="With the files picked">
<button class="sw-tip" type="reset" aria-label="Let go of them all" data-sw-tip="Let go of them all" data-sw-library-none>{{icon close}}</button>
<span class="sw-library-says" aria-live="polite"><span class="sw-library-count"></span> picked</span>
<button type="button" data-sw-library-all>{{icon checks}}<span>Pick all</span></button>
<button type="submit" name="do" value="album">{{icon folder}}<span>Add to an album</span></button>
<button type="submit" name="do" value="tag">{{icon tag}}<span>Tag</span></button>
<button type="submit" name="do" value="download">{{icon download}}<span>Download</span></button>
<button type="submit" name="do" value="delete">{{icon trash}}<span>Delete</span></button>
</div>
</form>
</main>
</div>
</div>
:::

1. **The place to drop them** is the [upload](/components/upload/) part, and it says what is allowed before the first try.
2. **One line on what happens to a file.** Here, that a photograph's hidden details are removed. Say it beside the upload, not in the terms.
3. **A tile for each file on its way**, first in the grid, with how far it has come.
4. **One that failed** has a broken edge where its picture would be and the reason under its name: how large it is and how large it may be.

## As a list

The same files as a [table](/components/table/), for when the facts matter more than the pictures: sorting by size, finding what is used nowhere. The tick box is the first cell, and the one in the head picks every file.

::: page "as a list" 760
{{skip}}
{{app Library}}
<main class="sw-app-body" id="main">
<div class="sw-app-head"><div><h1>Library</h1><p>18 files: 13 pictures, 3 videos and 2 sounds.</p></div><p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#main">{{icon upload 16}}Add files</a></p></div>
<form class="sw-library" action="#main" method="post">
<nav class="sw-tabs sw-tabs-run" aria-label="Albums"><a href="#main" aria-current="page">All files<span class="sw-count">18</span></a><a href="#main">Desk<span class="sw-count">5</span></a><a href="#main">Canal week<span class="sw-count">4</span></a><a href="#main">Talks<span class="sw-count">3</span></a><a href="#main">Sound<span class="sw-count">2</span></a><a href="#main">{{icon plus 16}}New album</a></nav>
<div class="sw-library-tools">
<label class="sw-input-with"><span class="sw-sr">Search the library</span>{{icon search 16}}<input class="sw-input sw-input-sm" type="search" name="q" placeholder="Search names and descriptions"></label>
<div class="sw-choice" role="radiogroup" aria-label="Kind of file"><label><input type="radio" name="kind" value="" checked><span>All</span></label><label><input type="radio" name="kind" value="picture"><span>Pictures</span></label><label><input type="radio" name="kind" value="video"><span>Videos</span></label><label><input type="radio" name="kind" value="sound"><span>Sound</span></label></div>
<select class="sw-input sw-input-sm sw-end" name="sort" aria-label="Sorted by"><option>Newest first</option><option>Oldest first</option><option>By name</option><option>Largest first</option></select>
<div class="sw-choice" role="radiogroup" aria-label="Shown as"><label title="A grid"><input type="radio" name="view" value="grid" aria-label="A grid"><span>{{icon grid 16}}</span></label><label title="A list"><input type="radio" name="view" value="list" aria-label="A list" checked><span>{{icon list 16}}</span></label></div>
</div>
<div class="sw-table sw-table-tight sw-library-list"><table>
<thead><tr><th><label class="sw-check"><input type="checkbox" data-sw-library-all aria-label="Pick every file"></label></th><th aria-label="Picture"></th><th>Name</th><th>Kind</th><th class="sw-num">Size</th><th>Added</th><th>Used in</th></tr></thead>
<tbody>
<tr><td><label class="sw-check"><input type="checkbox" name="pick" value="canal-evening.jpg" aria-label="Pick canal-evening.jpg"></label></td><td><span class="sw-library-pic"><img src="/assets/photos/canal-evening.jpg" alt="" width="1600" height="1067" loading="lazy"></span></td><th scope="row">canal-evening.jpg</th><td>Picture</td><td class="sw-num">218 KB</td><td>12 Nov</td><td>2 posts</td></tr>
<tr><td><label class="sw-check"><input type="checkbox" name="pick" value="desk-talk.mp4" aria-label="Pick desk-talk.mp4" checked></label></td><td><span class="sw-library-pic"><img src="/assets/owner/talk.jpg" alt="" width="1280" height="720" loading="lazy"></span></td><th scope="row">desk-talk.mp4</th><td>Video, 18:42</td><td class="sw-num">14.2 MB</td><td>12 Nov</td><td>1 video</td></tr>
<tr><td><label class="sw-check"><input type="checkbox" name="pick" value="city-sunset.jpg" aria-label="Pick city-sunset.jpg" checked></label></td><td><span class="sw-library-pic"><img src="/assets/photos/city-sunset.jpg" alt="" width="1600" height="1067" loading="lazy"></span></td><th scope="row">city-sunset.jpg</th><td>Picture</td><td class="sw-num">245 KB</td><td>10 Nov</td><td>1 post</td></tr>
<tr><td><label class="sw-check"><input type="checkbox" name="pick" value="desk-notebook.jpg" aria-label="Pick desk-notebook.jpg"></label></td><td><span class="sw-library-pic"><img src="/assets/photos/desk-notebook.jpg" alt="" width="1600" height="1067" loading="lazy"></span></td><th scope="row">desk-notebook.jpg</th><td>Picture</td><td class="sw-num">224 KB</td><td>10 Nov</td><td>1 post</td></tr>
<tr><td><label class="sw-check"><input type="checkbox" name="pick" value="intro-theme.mp3" aria-label="Pick intro-theme.mp3"></label></td><td><span class="sw-library-pic">{{icon audio 24}}</span></td><th scope="row">intro-theme.mp3</th><td>Sound, 0:42</td><td class="sw-num">1.1 MB</td><td>9 Nov</td><td>3 videos</td></tr>
<tr><td><label class="sw-check"><input type="checkbox" name="pick" value="coast-cliffs.jpg" aria-label="Pick coast-cliffs.jpg"></label></td><td><span class="sw-library-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1068" loading="lazy"></span></td><th scope="row">coast-cliffs.jpg</th><td>Picture</td><td class="sw-num">304 KB</td><td>6 Nov</td><td>Nothing yet</td></tr>
<tr><td><label class="sw-check"><input type="checkbox" name="pick" value="harbour-boat.jpg" aria-label="Pick harbour-boat.jpg"></label></td><td><span class="sw-library-pic"><img src="/assets/photos/harbour-boat.jpg" alt="" width="1600" height="1067" loading="lazy"></span></td><th scope="row">harbour-boat.jpg</th><td>Picture</td><td class="sw-num">513 KB</td><td>6 Nov</td><td>1 post</td></tr>
<tr><td><label class="sw-check"><input type="checkbox" name="pick" value="reel-november.mp4" aria-label="Pick reel-november.mp4"></label></td><td><span class="sw-library-pic"><img src="/assets/owner/reel.jpg" alt="" width="1280" height="720" loading="lazy"></span></td><th scope="row">reel-november.mp4</th><td>Video, 0:48</td><td class="sw-num">6.4 MB</td><td>4 Nov</td><td>Nothing yet</td></tr>
<tr><td><label class="sw-check"><input type="checkbox" name="pick" value="santorini.jpg" aria-label="Pick santorini.jpg"></label></td><td><span class="sw-library-pic"><img src="/assets/photos/santorini.jpg" alt="" width="1600" height="990" loading="lazy"></span></td><th scope="row">santorini.jpg</th><td>Picture</td><td class="sw-num">154 KB</td><td>2 Nov</td><td>1 post</td></tr>
<tr><td><label class="sw-check"><input type="checkbox" name="pick" value="city-bench.jpg" aria-label="Pick city-bench.jpg"></label></td><td><span class="sw-library-pic"><img src="/assets/photos/city-bench.jpg" alt="" width="1600" height="1200" loading="lazy"></span></td><th scope="row">city-bench.jpg</th><td>Picture</td><td class="sw-num">432 KB</td><td>2 Nov</td><td>Nothing yet</td></tr>
</tbody>
</table></div>
<div class="sw-library-bar" role="group" aria-label="With the files picked">
<button class="sw-tip" type="reset" aria-label="Let go of them all" data-sw-tip="Let go of them all" data-sw-library-none>{{icon close}}</button>
<span class="sw-library-says" aria-live="polite"><span class="sw-library-count"></span> picked</span>
<button type="button" data-sw-library-all>{{icon checks}}<span>Pick all</span></button>
<button type="submit" name="do" value="album">{{icon folder}}<span>Add to an album</span></button>
<button type="submit" name="do" value="tag">{{icon tag}}<span>Tag</span></button>
<button type="submit" name="do" value="download">{{icon download}}<span>Download</span></button>
<button type="submit" name="do" value="delete">{{icon trash}}<span>Delete</span></button>
</div>
</form>
</main>
</div>
</div>
:::

## With nothing in it

::: example column
<div class="sw-app-head"><div><h1>Library</h1><p>No files yet.</p></div></div>
<div class="sw-empty">
<span class="sw-tile">{{icon images}}</span>
<p class="sw-empty-title">Your files will be kept here</p>
<p class="sw-empty-line">Add a photograph, a video or a sound once, and use it in any post or course after that.</p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#with-nothing-in-it">{{icon upload 16}}Add files</a></p>
</div>
:::

## Rules

::: do
<ul class="sw-library-grid" style="width:min(100%,21rem)">
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/city-bench.jpg" alt="" width="1600" height="1200" loading="lazy"></span><span class="sw-check"><input type="checkbox" checked></span><span class="sw-library-name">city-bench.jpg</span></label></li>
<li><label class="sw-library-file"><span class="sw-library-pic"><img src="/assets/owner/me.jpg" alt="" width="480" height="480" loading="lazy"></span><span class="sw-check"><input type="checkbox"></span><span class="sw-library-name">portrait.jpg</span></label></li>
</ul>
---
The tick is under the picture and the tile is ringed. The picture itself is whole, and nothing is on it.
:::

::: dont
<ul class="sw-library-grid" style="width:min(100%,21rem)">
<li><div class="sw-library-file"><span class="sw-library-pic" style="position:relative;padding:0;overflow:hidden"><img src="/assets/photos/city-bench.jpg" alt="" width="1600" height="1200" loading="lazy" style="width:100%;height:100%;max-height:none;object-fit:cover;border-radius:0"><span class="sw-tile sw-tile-sm sw-tile-ink" style="position:absolute;left:.5rem;top:.5rem">{{icon check}}</span></span><span class="sw-library-name">city-bench.jpg</span></div></li>
<li><div class="sw-library-file"><span class="sw-library-pic" style="position:relative;padding:0;overflow:hidden"><img src="/assets/owner/me.jpg" alt="" width="480" height="480" loading="lazy" style="width:100%;height:100%;max-height:none;object-fit:cover;border-radius:0"><span class="sw-tag" style="position:absolute;right:.5rem;bottom:.5rem">JPG</span></span><span class="sw-library-name">portrait.jpg</span></div></li>
</ul>
---
A tick and a label laid over the photograph, and both pictures cut to fill the tile. In a library the picture is the thing being looked for.
:::

- A file's name is one line. When it does not fit it is cut short, and the whole of it is the tile's `title`.
- What can be done with the picked files is in the bar, and only there. Do not put a menu on every tile.
- Deleting asks first, in a [dialog](/components/dialog/) that says how many files and where they are used.

## On a phone

Two tiles to a line. The panel is a drawer, opened by the button in the frame's bar. The bar of things to do keeps its icons and puts their words away. The list scrolls sideways inside its own box.

## Related

[Library](/components/library/) is the part, and [Upload](/components/upload/) is the place to drop a file. [Writing a post](/patterns/writing-a-post/) is where a picture from here is used.
