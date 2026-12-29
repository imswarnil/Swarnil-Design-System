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
<div class="sw-app-head"><div><h1>Library</h1><p>19 files: 13 pictures, 3 videos, 2 sounds and a document.</p></div><p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#main">{{icon upload 16}}Add files</a></p></div>
<form class="sw-library" action="#main" method="post">
<nav class="sw-tabs sw-tabs-run" aria-label="Albums"><a href="#main" aria-current="page">All files<span class="sw-count">19</span></a><a href="#main">Desk<span class="sw-count">5</span></a><a href="#main">Canal week<span class="sw-count">4</span></a><a href="#main">Talks<span class="sw-count">3</span></a><a href="#main">Sound<span class="sw-count">2</span></a><a href="#main">{{icon plus 16}}New album</a></nav>
<div class="sw-library-tools" data-sw-filter="#lib-files">
<label class="sw-input-with"><span class="sw-sr">Search the library</span>{{icon search 16}}<input class="sw-input sw-input-sm" type="search" name="q" placeholder="Search by name" data-sw-filter-find></label>
<div class="sw-choice" role="radiogroup" aria-label="Kind of file"><label><input type="radio" name="kind" value="" data-sw-filter-by="" checked><span>All</span></label><label title="Pictures"><input type="radio" name="kind" value="picture" data-sw-filter-by="picture" aria-label="Pictures"><span>{{icon image 16}}</span></label><label title="Videos"><input type="radio" name="kind" value="video" data-sw-filter-by="video" aria-label="Videos"><span>{{icon video 16}}</span></label><label title="Sound"><input type="radio" name="kind" value="sound" data-sw-filter-by="sound" aria-label="Sound"><span>{{icon audio 16}}</span></label><label title="Documents"><input type="radio" name="kind" value="document" data-sw-filter-by="document" aria-label="Documents"><span>{{icon page 16}}</span></label></div>
<p class="sw-filter-says" role="status" data-sw-shown="{n} of {all} files" data-sw-shown-all="{all} files">19 files</p>
<select class="sw-input sw-input-sm sw-end" name="sort" aria-label="Sorted by" data-sw-sort><option value="">Newest first</option><option value="date">Oldest first</option><option value="name">By name</option><option value="-size">Largest first</option></select>
<div class="sw-choice" role="radiogroup" aria-label="Shown as"><label title="Small tiles"><input type="radio" name="view" value="sm" data-sw-library-size="sm" aria-label="Small tiles"><span>{{icon image 12}}</span></label><label title="Tiles"><input type="radio" name="view" value="md" data-sw-library-size="md" aria-label="Tiles" checked><span>{{icon image 16}}</span></label><label title="Large tiles"><input type="radio" name="view" value="lg" data-sw-library-size="lg" aria-label="Large tiles"><span>{{icon image 20}}</span></label><label title="A list"><input type="radio" name="view" value="list" aria-label="A list"><span>{{icon list 16}}</span></label></div>
</div>
<ul class="sw-library-grid" id="lib-files">
<li data-sw-is="picture" data-sw-name="canal-evening.jpg" data-sw-date="2026-11-12" data-sw-size="218"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="canal-evening.jpg" checked><span class="sw-library-pic"><img src="/assets/photos/canal-evening.jpg" alt="" width="1600" height="1067"></span><span class="sw-library-name" title="canal-evening.jpg">canal-evening.jpg</span></label></li>
<li data-sw-is="video" data-sw-name="desk-talk.mp4" data-sw-date="2026-11-12" data-sw-size="14200"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="desk-talk.mp4"><span class="sw-library-pic"><img src="/assets/owner/talk.jpg" alt="" width="1280" height="720"></span><span class="sw-library-name" title="desk-talk.mp4">desk-talk.mp4</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Video">{{icon video 14}}<span class="sw-sr">Video, </span>18:42</span></label></li>
<li data-sw-is="picture" data-sw-name="city-sunset.jpg" data-sw-date="2026-11-10" data-sw-size="245"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="city-sunset.jpg"><span class="sw-library-pic"><img src="/assets/photos/city-sunset.jpg" alt="" width="1600" height="1067"></span><span class="sw-library-name" title="city-sunset.jpg">city-sunset.jpg</span></label></li>
<li data-sw-is="picture" data-sw-name="desk-notebook.jpg" data-sw-date="2026-11-10" data-sw-size="224"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="desk-notebook.jpg"><span class="sw-library-pic"><img src="/assets/photos/desk-notebook.jpg" alt="" width="1600" height="1067"></span><span class="sw-library-name" title="desk-notebook.jpg">desk-notebook.jpg</span></label></li>
<li data-sw-is="sound" data-sw-name="intro-theme.mp3" data-sw-date="2026-11-09" data-sw-size="1100"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="intro-theme.mp3"><span class="sw-library-pic">{{icon audio 24}}</span><span class="sw-library-name" title="intro-theme.mp3">intro-theme.mp3</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Sound">{{icon audio 14}}<span class="sw-sr">Sound, </span>0:42</span></label></li>
<li data-sw-is="document" data-sw-name="shot-list.pdf" data-sw-date="2026-11-08" data-sw-size="86"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="shot-list.pdf"><span class="sw-library-pic"><span class="sw-library-sheet">PDF</span></span><span class="sw-library-name" title="shot-list.pdf">shot-list.pdf</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Document">{{icon page 14}}<span class="sw-sr">Document, </span>3 pages</span></label></li>
<li data-sw-is="picture" data-sw-name="coast-cliffs.jpg" data-sw-date="2026-11-06" data-sw-size="304"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="coast-cliffs.jpg"><span class="sw-library-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1068" loading="lazy"></span><span class="sw-library-name" title="coast-cliffs.jpg">coast-cliffs.jpg</span></label></li>
<li data-sw-is="picture" data-sw-name="harbour-boat.jpg" data-sw-date="2026-11-06" data-sw-size="513"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="harbour-boat.jpg"><span class="sw-library-pic"><img src="/assets/photos/harbour-boat.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="harbour-boat.jpg">harbour-boat.jpg</span></label></li>
<li data-sw-is="video" data-sw-name="reel-november.mp4" data-sw-date="2026-11-04" data-sw-size="6400"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="reel-november.mp4"><span class="sw-library-pic"><img src="/assets/owner/reel.jpg" alt="" width="1280" height="720" loading="lazy"></span><span class="sw-library-name" title="reel-november.mp4">reel-november.mp4</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Video">{{icon video 14}}<span class="sw-sr">Video, </span>0:48</span></label></li>
<li data-sw-is="picture" data-sw-name="santorini.jpg" data-sw-date="2026-11-02" data-sw-size="154"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="santorini.jpg"><span class="sw-library-pic"><img src="/assets/photos/santorini.jpg" alt="" width="1600" height="990" loading="lazy"></span><span class="sw-library-name" title="santorini.jpg">santorini.jpg</span></label></li>
<li data-sw-is="picture" data-sw-name="city-bench.jpg" data-sw-date="2026-11-02" data-sw-size="432"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="city-bench.jpg"><span class="sw-library-pic"><img src="/assets/photos/city-bench.jpg" alt="" width="1600" height="1200" loading="lazy"></span><span class="sw-library-name" title="city-bench.jpg">city-bench.jpg</span></label></li>
<li data-sw-is="picture" data-sw-name="portrait.jpg" data-sw-date="2026-10-30" data-sw-size="45"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="portrait.jpg"><span class="sw-library-pic"><img src="/assets/owner/me.jpg" alt="" width="480" height="480" loading="lazy"></span><span class="sw-library-name" title="portrait.jpg">portrait.jpg</span></label></li>
<li data-sw-is="picture" data-sw-name="mountain-road.jpg" data-sw-date="2026-10-28" data-sw-size="388"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="mountain-road.jpg"><span class="sw-library-pic"><img src="/assets/photos/mountain-road.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="mountain-road.jpg">mountain-road.jpg</span></label></li>
<li data-sw-is="sound" data-sw-name="room-tone.wav" data-sw-date="2026-10-27" data-sw-size="5200"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="room-tone.wav"><span class="sw-library-pic">{{icon audio 24}}</span><span class="sw-library-name" title="room-tone.wav">room-tone.wav</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Sound">{{icon audio 14}}<span class="sw-sr">Sound, </span>0:30</span></label></li>
<li data-sw-is="picture" data-sw-name="street-laundry.jpg" data-sw-date="2026-10-25" data-sw-size="342"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="street-laundry.jpg"><span class="sw-library-pic"><img src="/assets/photos/street-laundry.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="street-laundry.jpg">street-laundry.jpg</span></label></li>
<li data-sw-is="picture" data-sw-name="desk-coffee.jpg" data-sw-date="2026-10-24" data-sw-size="261"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="desk-coffee.jpg"><span class="sw-library-pic"><img src="/assets/photos/desk-coffee.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="desk-coffee.jpg">desk-coffee.jpg</span></label></li>
<li data-sw-is="video" data-sw-name="opening.mp4" data-sw-date="2026-10-22" data-sw-size="2800"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="opening.mp4"><span class="sw-library-pic"><img src="/assets/owner/hero.jpg" alt="" width="1280" height="720" loading="lazy"></span><span class="sw-library-name" title="opening.mp4">opening.mp4</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Video">{{icon video 14}}<span class="sw-sr">Video, </span>0:12</span></label></li>
<li data-sw-is="picture" data-sw-name="hands-camera.jpg" data-sw-date="2026-10-20" data-sw-size="197"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="hands-camera.jpg"><span class="sw-library-pic"><img src="/assets/photos/hands-camera.jpg" alt="" width="1600" height="813" loading="lazy"></span><span class="sw-library-name" title="hands-camera.jpg">hands-camera.jpg</span></label></li>
<li data-sw-is="picture" data-sw-name="valley.jpg" data-sw-date="2026-10-18" data-sw-size="476"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="valley.jpg"><span class="sw-library-pic"><img src="/assets/photos/valley.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="valley.jpg">valley.jpg</span></label></li>
<li class="sw-library-none" data-sw-filter-none hidden><div class="sw-empty"><p class="sw-empty-title">No file answers to that</p><p class="sw-empty-line">Try fewer letters, or another kind.</p></div></li>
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
<p class="sw-library-drop">{{icon upload}}Let go to add them here</p>
</form>
</main>
</div>
<aside class="sw-app-panel" aria-label="Details">
<div class="sw-library-detail">
<span class="sw-library-pic"><img src="/assets/photos/canal-evening.jpg" alt="A canal at dusk between two rows of houses, the street lamps already lit" width="1600" height="1067"></span>
<h2 class="sw-library-name">canal-evening.jpg</h2>
<form class="sw-stack sw-stack-3" action="#main" method="post">
<div class="sw-field"><label class="sw-label" for="f-alt">Description</label><textarea class="sw-input" id="f-alt" name="alt" rows="3" aria-describedby="f-alt-help">A canal at dusk between two rows of houses, the street lamps already lit.</textarea><p class="sw-help" id="f-alt-help">For a reader who cannot see the picture. One sentence on what is in it.</p></div>
<p class="sw-btns"><button class="sw-btn sw-btn-sm" type="submit">Keep the description</button><button class="sw-btn sw-btn-sm sw-btn-quiet" type="button" data-sw-copy="https://example.com/files/canal-evening.jpg">{{icon link 16}}<span>Copy the link</span></button></p>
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
</div>
</aside>
</div>
:::

A tool, so it stands in the [app frame](/components/app/). The middle is the [library](/components/library/): every file is a tile, and a press on a tile picks it. A ring of ink round the tile is the whole of the mark. There is no tick box to aim for.

## What the screen holds

1. **A title row**: how many files there are, by kind, and the one ink button, "Add files".
2. **Albums**, as [tabs](/components/tabs/). An album is a view of the same files, so it is a tab and not a folder to climb into.
3. **A bar above the files**: search, the kind of file as a [choice](/components/choice/) of icons, how many are showing, a way to sort, and one choice of how they are shown: tiles in three sizes, or a list. Here it works as you press it: the files that stay slide together and the rest fade where they stood.
4. **The grid.** Every tile is the same shape, and the picture inside it keeps its own, so a tall one and a wide one stand in the same row without being cut. A video says how long it runs. A sound has no picture, so its tile holds the icon for one. A document is a small sheet.
5. **Picking.** One press picks a file. Hold Shift and press another, and everything between the two is picked. Ctrl or Cmd with A picks all that is showing, and Escape lets go. A bar rises over the foot of the grid, says how many, and holds what can be done with them.
6. **The panel**, for the file that is picked: a larger view, its description, a button that copies its address, the facts, and where it is used.

The description is the field that matters most, so it comes first, straight under the picture. It is what a reader who cannot see the picture is given in its place.

## While files arrive

The same screen, with a place to drop files across its top. Nobody has to aim for it: while a file is carried anywhere over the window, the whole library says it will take it. A file takes its tile at once: the picture at half strength over a line that fills. One that did not arrive keeps its tile and says why, in words.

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
<nav class="sw-tabs sw-tabs-run" aria-label="Albums"><a href="#main" aria-current="page">All files<span class="sw-count">19</span></a><a href="#main">Desk<span class="sw-count">5</span></a><a href="#main">Canal week<span class="sw-count">4</span></a><a href="#main">Talks<span class="sw-count">3</span></a><a href="#main">Sound<span class="sw-count">2</span></a><a href="#main">{{icon plus 16}}New album</a></nav>
<div class="sw-library-tools" data-sw-filter="#lib-adding">
<label class="sw-input-with"><span class="sw-sr">Search the library</span>{{icon search 16}}<input class="sw-input sw-input-sm" type="search" name="q" placeholder="Search by name" data-sw-filter-find></label>
<div class="sw-choice" role="radiogroup" aria-label="Kind of file"><label><input type="radio" name="kind" value="" data-sw-filter-by="" checked><span>All</span></label><label title="Pictures"><input type="radio" name="kind" value="picture" data-sw-filter-by="picture" aria-label="Pictures"><span>{{icon image 16}}</span></label><label title="Videos"><input type="radio" name="kind" value="video" data-sw-filter-by="video" aria-label="Videos"><span>{{icon video 16}}</span></label><label title="Sound"><input type="radio" name="kind" value="sound" data-sw-filter-by="sound" aria-label="Sound"><span>{{icon audio 16}}</span></label><label title="Documents"><input type="radio" name="kind" value="document" data-sw-filter-by="document" aria-label="Documents"><span>{{icon page 16}}</span></label></div>
<p class="sw-filter-says" role="status" data-sw-shown="{n} of {all} files" data-sw-shown-all="{all} files">19 files</p>
<select class="sw-input sw-input-sm sw-end" name="sort" aria-label="Sorted by" data-sw-sort><option value="">Newest first</option><option value="date">Oldest first</option><option value="name">By name</option><option value="-size">Largest first</option></select>
<div class="sw-choice" role="radiogroup" aria-label="Shown as"><label title="Small tiles"><input type="radio" name="view" value="sm" data-sw-library-size="sm" aria-label="Small tiles"><span>{{icon image 12}}</span></label><label title="Tiles"><input type="radio" name="view" value="md" data-sw-library-size="md" aria-label="Tiles" checked><span>{{icon image 16}}</span></label><label title="Large tiles"><input type="radio" name="view" value="lg" data-sw-library-size="lg" aria-label="Large tiles"><span>{{icon image 20}}</span></label><label title="A list"><input type="radio" name="view" value="list" aria-label="A list"><span>{{icon list 16}}</span></label></div>
</div>
<ul class="sw-library-grid" id="lib-adding">
<li><div class="sw-library-file" aria-busy="true"><span class="sw-library-pic"><img src="/assets/photos/canal-town.jpg" alt="" width="1600" height="1067"></span><span class="sw-library-name" title="canal-town.jpg">canal-town.jpg</span><span class="sw-library-line">62%</span><span class="sw-meter"><progress max="100" value="62" aria-label="canal-town.jpg, arriving">62%</progress></span></div></li>
<li><div class="sw-library-file" aria-busy="true"><span class="sw-library-pic">{{icon video 24}}</span><span class="sw-library-name" title="reel-december.mp4">reel-december.mp4</span><span class="sw-library-line">18%</span><span class="sw-meter"><progress max="100" value="18" aria-label="reel-december.mp4, arriving">18%</progress></span></div></li>
<li><div class="sw-library-file" data-sw-failed><span class="sw-library-pic">{{icon video 24}}</span><span class="sw-library-name" title="valley-walk.mov">valley-walk.mov</span><span class="sw-error">{{icon alert}}<span>31 MB. The most is 20.</span></span></div></li>
<li data-sw-is="picture" data-sw-name="canal-evening.jpg" data-sw-date="2026-11-12" data-sw-size="218"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="canal-evening.jpg"><span class="sw-library-pic"><img src="/assets/photos/canal-evening.jpg" alt="" width="1600" height="1067"></span><span class="sw-library-name" title="canal-evening.jpg">canal-evening.jpg</span></label></li>
<li data-sw-is="video" data-sw-name="desk-talk.mp4" data-sw-date="2026-11-12" data-sw-size="14200"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="desk-talk.mp4"><span class="sw-library-pic"><img src="/assets/owner/talk.jpg" alt="" width="1280" height="720"></span><span class="sw-library-name" title="desk-talk.mp4">desk-talk.mp4</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Video">{{icon video 14}}<span class="sw-sr">Video, </span>18:42</span></label></li>
<li data-sw-is="picture" data-sw-name="city-sunset.jpg" data-sw-date="2026-11-10" data-sw-size="245"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="city-sunset.jpg"><span class="sw-library-pic"><img src="/assets/photos/city-sunset.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="city-sunset.jpg">city-sunset.jpg</span></label></li>
<li data-sw-is="picture" data-sw-name="desk-notebook.jpg" data-sw-date="2026-11-10" data-sw-size="224"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="desk-notebook.jpg"><span class="sw-library-pic"><img src="/assets/photos/desk-notebook.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="desk-notebook.jpg">desk-notebook.jpg</span></label></li>
<li data-sw-is="sound" data-sw-name="intro-theme.mp3" data-sw-date="2026-11-09" data-sw-size="1100"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="intro-theme.mp3"><span class="sw-library-pic">{{icon audio 24}}</span><span class="sw-library-name" title="intro-theme.mp3">intro-theme.mp3</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Sound">{{icon audio 14}}<span class="sw-sr">Sound, </span>0:42</span></label></li>
<li data-sw-is="document" data-sw-name="shot-list.pdf" data-sw-date="2026-11-08" data-sw-size="86"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="shot-list.pdf"><span class="sw-library-pic"><span class="sw-library-sheet">PDF</span></span><span class="sw-library-name" title="shot-list.pdf">shot-list.pdf</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Document">{{icon page 14}}<span class="sw-sr">Document, </span>3 pages</span></label></li>
<li data-sw-is="picture" data-sw-name="coast-cliffs.jpg" data-sw-date="2026-11-06" data-sw-size="304"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="coast-cliffs.jpg"><span class="sw-library-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1068" loading="lazy"></span><span class="sw-library-name" title="coast-cliffs.jpg">coast-cliffs.jpg</span></label></li>
<li data-sw-is="picture" data-sw-name="harbour-boat.jpg" data-sw-date="2026-11-06" data-sw-size="513"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="harbour-boat.jpg"><span class="sw-library-pic"><img src="/assets/photos/harbour-boat.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="harbour-boat.jpg">harbour-boat.jpg</span></label></li>
<li data-sw-is="video" data-sw-name="reel-november.mp4" data-sw-date="2026-11-04" data-sw-size="6400"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="reel-november.mp4"><span class="sw-library-pic"><img src="/assets/owner/reel.jpg" alt="" width="1280" height="720" loading="lazy"></span><span class="sw-library-name" title="reel-november.mp4">reel-november.mp4</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Video">{{icon video 14}}<span class="sw-sr">Video, </span>0:48</span></label></li>
<li data-sw-is="picture" data-sw-name="santorini.jpg" data-sw-date="2026-11-02" data-sw-size="154"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="santorini.jpg"><span class="sw-library-pic"><img src="/assets/photos/santorini.jpg" alt="" width="1600" height="990" loading="lazy"></span><span class="sw-library-name" title="santorini.jpg">santorini.jpg</span></label></li>
<li data-sw-is="picture" data-sw-name="city-bench.jpg" data-sw-date="2026-11-02" data-sw-size="432"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="city-bench.jpg"><span class="sw-library-pic"><img src="/assets/photos/city-bench.jpg" alt="" width="1600" height="1200" loading="lazy"></span><span class="sw-library-name" title="city-bench.jpg">city-bench.jpg</span></label></li>
<li data-sw-is="picture" data-sw-name="portrait.jpg" data-sw-date="2026-10-30" data-sw-size="45"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="portrait.jpg"><span class="sw-library-pic"><img src="/assets/owner/me.jpg" alt="" width="480" height="480" loading="lazy"></span><span class="sw-library-name" title="portrait.jpg">portrait.jpg</span></label></li>
<li data-sw-is="picture" data-sw-name="mountain-road.jpg" data-sw-date="2026-10-28" data-sw-size="388"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="mountain-road.jpg"><span class="sw-library-pic"><img src="/assets/photos/mountain-road.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="mountain-road.jpg">mountain-road.jpg</span></label></li>
<li data-sw-is="sound" data-sw-name="room-tone.wav" data-sw-date="2026-10-27" data-sw-size="5200"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="room-tone.wav"><span class="sw-library-pic">{{icon audio 24}}</span><span class="sw-library-name" title="room-tone.wav">room-tone.wav</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Sound">{{icon audio 14}}<span class="sw-sr">Sound, </span>0:30</span></label></li>
<li data-sw-is="picture" data-sw-name="street-laundry.jpg" data-sw-date="2026-10-25" data-sw-size="342"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="street-laundry.jpg"><span class="sw-library-pic"><img src="/assets/photos/street-laundry.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="street-laundry.jpg">street-laundry.jpg</span></label></li>
<li data-sw-is="picture" data-sw-name="desk-coffee.jpg" data-sw-date="2026-10-24" data-sw-size="261"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="desk-coffee.jpg"><span class="sw-library-pic"><img src="/assets/photos/desk-coffee.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="desk-coffee.jpg">desk-coffee.jpg</span></label></li>
<li data-sw-is="video" data-sw-name="opening.mp4" data-sw-date="2026-10-22" data-sw-size="2800"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="opening.mp4"><span class="sw-library-pic"><img src="/assets/owner/hero.jpg" alt="" width="1280" height="720" loading="lazy"></span><span class="sw-library-name" title="opening.mp4">opening.mp4</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Video">{{icon video 14}}<span class="sw-sr">Video, </span>0:12</span></label></li>
<li data-sw-is="picture" data-sw-name="hands-camera.jpg" data-sw-date="2026-10-20" data-sw-size="197"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="hands-camera.jpg"><span class="sw-library-pic"><img src="/assets/photos/hands-camera.jpg" alt="" width="1600" height="813" loading="lazy"></span><span class="sw-library-name" title="hands-camera.jpg">hands-camera.jpg</span></label></li>
<li data-sw-is="picture" data-sw-name="valley.jpg" data-sw-date="2026-10-18" data-sw-size="476"><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="valley.jpg"><span class="sw-library-pic"><img src="/assets/photos/valley.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-library-name" title="valley.jpg">valley.jpg</span></label></li>
<li class="sw-library-none" data-sw-filter-none hidden><div class="sw-empty"><p class="sw-empty-title">No file answers to that</p><p class="sw-empty-line">Try fewer letters, or another kind.</p></div></li>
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
<p class="sw-library-drop">{{icon upload}}Let go to add them here</p>
</form>
</main>
</div>
</div>
:::

1. **The place to drop them** is the [upload](/components/upload/) part, and it says what is allowed before the first try.
2. **The whole library takes a drop.** A broken edge goes round it and one line says so, for as long as a file is over the window. It is the `sw-library-drop` line, written once at the foot of the library.
3. **One line on what happens to a file.** Here, that a photograph's hidden details are removed. Say it beside the upload, not in the terms.
4. **A tile for each file on its way**, first in the grid, with how far it has come.
5. **One that failed** has a broken edge where its picture would be and the reason under its name: how large it is and how large it may be.

## As a list

The same files as a [table](/components/table/), for when the facts matter more than the pictures: sorting by size, finding what is used nowhere. A press anywhere on a row picks it, and a picked row takes the soft ground and an edge of ink at its start. There is no column of tick boxes: the ground already says it.

::: page "as a list" 760
{{skip}}
{{app Library}}
<main class="sw-app-body" id="main">
<div class="sw-app-head"><div><h1>Library</h1><p>19 files: 13 pictures, 3 videos, 2 sounds and a document.</p></div><p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#main">{{icon upload 16}}Add files</a></p></div>
<form class="sw-library" action="#main" method="post">
<nav class="sw-tabs sw-tabs-run" aria-label="Albums"><a href="#main" aria-current="page">All files<span class="sw-count">19</span></a><a href="#main">Desk<span class="sw-count">5</span></a><a href="#main">Canal week<span class="sw-count">4</span></a><a href="#main">Talks<span class="sw-count">3</span></a><a href="#main">Sound<span class="sw-count">2</span></a><a href="#main">{{icon plus 16}}New album</a></nav>
<div class="sw-library-tools" data-sw-filter="#lib-rows">
<label class="sw-input-with"><span class="sw-sr">Search the library</span>{{icon search 16}}<input class="sw-input sw-input-sm" type="search" name="q" placeholder="Search by name" data-sw-filter-find></label>
<div class="sw-choice" role="radiogroup" aria-label="Kind of file"><label><input type="radio" name="kind" value="" data-sw-filter-by="" checked><span>All</span></label><label title="Pictures"><input type="radio" name="kind" value="picture" data-sw-filter-by="picture" aria-label="Pictures"><span>{{icon image 16}}</span></label><label title="Videos"><input type="radio" name="kind" value="video" data-sw-filter-by="video" aria-label="Videos"><span>{{icon video 16}}</span></label><label title="Sound"><input type="radio" name="kind" value="sound" data-sw-filter-by="sound" aria-label="Sound"><span>{{icon audio 16}}</span></label><label title="Documents"><input type="radio" name="kind" value="document" data-sw-filter-by="document" aria-label="Documents"><span>{{icon page 16}}</span></label></div>
<p class="sw-filter-says" role="status" data-sw-shown="{n} of {all} files" data-sw-shown-all="{all} files">19 files</p>
<select class="sw-input sw-input-sm sw-end" name="sort" aria-label="Sorted by" data-sw-sort><option value="">Newest first</option><option value="date">Oldest first</option><option value="name">By name</option><option value="-size">Largest first</option></select>
<div class="sw-choice" role="radiogroup" aria-label="Shown as"><label title="Small tiles"><input type="radio" name="view" value="sm" data-sw-library-size="sm" aria-label="Small tiles"><span>{{icon image 12}}</span></label><label title="Tiles"><input type="radio" name="view" value="md" data-sw-library-size="md" aria-label="Tiles"><span>{{icon image 16}}</span></label><label title="Large tiles"><input type="radio" name="view" value="lg" data-sw-library-size="lg" aria-label="Large tiles"><span>{{icon image 20}}</span></label><label title="A list"><input type="radio" name="view" value="list" aria-label="A list" checked><span>{{icon list 16}}</span></label></div>
</div>
<div class="sw-table sw-table-tight sw-library-list"><table>
<thead><tr><th><span class="sw-sr">Picture</span></th><th>Name</th><th>Kind</th><th class="sw-num">Size</th><th>Added</th><th>Used in</th></tr></thead>
<tbody id="lib-rows">
<tr data-sw-is="picture" data-sw-name="canal-evening.jpg" data-sw-date="2026-11-12" data-sw-size="218"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="canal-evening.jpg" aria-label="Pick canal-evening.jpg"><span class="sw-library-pic"><img src="/assets/photos/canal-evening.jpg" alt="" width="1600" height="1067" loading="lazy"></span></label></td><th scope="row">canal-evening.jpg</th><td>Picture</td><td class="sw-num">218 KB</td><td>12 Nov</td><td>2 posts</td></tr>
<tr data-sw-is="video" data-sw-name="desk-talk.mp4" data-sw-date="2026-11-12" data-sw-size="14200"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="desk-talk.mp4" aria-label="Pick desk-talk.mp4" checked><span class="sw-library-pic"><img src="/assets/owner/talk.jpg" alt="" width="1280" height="720" loading="lazy"></span></label></td><th scope="row">desk-talk.mp4</th><td>Video, 18:42</td><td class="sw-num">14.2 MB</td><td>12 Nov</td><td>1 video</td></tr>
<tr data-sw-is="picture" data-sw-name="city-sunset.jpg" data-sw-date="2026-11-10" data-sw-size="245"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="city-sunset.jpg" aria-label="Pick city-sunset.jpg" checked><span class="sw-library-pic"><img src="/assets/photos/city-sunset.jpg" alt="" width="1600" height="1067" loading="lazy"></span></label></td><th scope="row">city-sunset.jpg</th><td>Picture</td><td class="sw-num">245 KB</td><td>10 Nov</td><td>1 post</td></tr>
<tr data-sw-is="picture" data-sw-name="desk-notebook.jpg" data-sw-date="2026-11-10" data-sw-size="224"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="desk-notebook.jpg" aria-label="Pick desk-notebook.jpg"><span class="sw-library-pic"><img src="/assets/photos/desk-notebook.jpg" alt="" width="1600" height="1067" loading="lazy"></span></label></td><th scope="row">desk-notebook.jpg</th><td>Picture</td><td class="sw-num">224 KB</td><td>10 Nov</td><td>1 post</td></tr>
<tr data-sw-is="sound" data-sw-name="intro-theme.mp3" data-sw-date="2026-11-09" data-sw-size="1100"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="intro-theme.mp3" aria-label="Pick intro-theme.mp3"><span class="sw-library-pic">{{icon audio 16}}</span></label></td><th scope="row">intro-theme.mp3</th><td>Sound, 0:42</td><td class="sw-num">1.1 MB</td><td>9 Nov</td><td>3 videos</td></tr>
<tr data-sw-is="document" data-sw-name="shot-list.pdf" data-sw-date="2026-11-08" data-sw-size="86"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="shot-list.pdf" aria-label="Pick shot-list.pdf"><span class="sw-library-pic"><span class="sw-library-sheet">PDF</span></span></label></td><th scope="row">shot-list.pdf</th><td>Document, 3 pages</td><td class="sw-num">86 KB</td><td>8 Nov</td><td>Nothing yet</td></tr>
<tr data-sw-is="picture" data-sw-name="coast-cliffs.jpg" data-sw-date="2026-11-06" data-sw-size="304"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="coast-cliffs.jpg" aria-label="Pick coast-cliffs.jpg"><span class="sw-library-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1068" loading="lazy"></span></label></td><th scope="row">coast-cliffs.jpg</th><td>Picture</td><td class="sw-num">304 KB</td><td>6 Nov</td><td>Nothing yet</td></tr>
<tr data-sw-is="picture" data-sw-name="harbour-boat.jpg" data-sw-date="2026-11-06" data-sw-size="513"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="harbour-boat.jpg" aria-label="Pick harbour-boat.jpg"><span class="sw-library-pic"><img src="/assets/photos/harbour-boat.jpg" alt="" width="1600" height="1067" loading="lazy"></span></label></td><th scope="row">harbour-boat.jpg</th><td>Picture</td><td class="sw-num">513 KB</td><td>6 Nov</td><td>1 post</td></tr>
<tr data-sw-is="video" data-sw-name="reel-november.mp4" data-sw-date="2026-11-04" data-sw-size="6400"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="reel-november.mp4" aria-label="Pick reel-november.mp4"><span class="sw-library-pic"><img src="/assets/owner/reel.jpg" alt="" width="1280" height="720" loading="lazy"></span></label></td><th scope="row">reel-november.mp4</th><td>Video, 0:48</td><td class="sw-num">6.4 MB</td><td>4 Nov</td><td>Nothing yet</td></tr>
<tr data-sw-is="picture" data-sw-name="santorini.jpg" data-sw-date="2026-11-02" data-sw-size="154"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="santorini.jpg" aria-label="Pick santorini.jpg"><span class="sw-library-pic"><img src="/assets/photos/santorini.jpg" alt="" width="1600" height="990" loading="lazy"></span></label></td><th scope="row">santorini.jpg</th><td>Picture</td><td class="sw-num">154 KB</td><td>2 Nov</td><td>1 post</td></tr>
<tr data-sw-is="picture" data-sw-name="city-bench.jpg" data-sw-date="2026-11-02" data-sw-size="432"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="city-bench.jpg" aria-label="Pick city-bench.jpg"><span class="sw-library-pic"><img src="/assets/photos/city-bench.jpg" alt="" width="1600" height="1200" loading="lazy"></span></label></td><th scope="row">city-bench.jpg</th><td>Picture</td><td class="sw-num">432 KB</td><td>2 Nov</td><td>Nothing yet</td></tr>
<tr data-sw-is="picture" data-sw-name="portrait.jpg" data-sw-date="2026-10-30" data-sw-size="45"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="portrait.jpg" aria-label="Pick portrait.jpg"><span class="sw-library-pic"><img src="/assets/owner/me.jpg" alt="" width="480" height="480" loading="lazy"></span></label></td><th scope="row">portrait.jpg</th><td>Picture</td><td class="sw-num">45 KB</td><td>30 Oct</td><td>The About page</td></tr>
<tr data-sw-is="picture" data-sw-name="mountain-road.jpg" data-sw-date="2026-10-28" data-sw-size="388"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="mountain-road.jpg" aria-label="Pick mountain-road.jpg"><span class="sw-library-pic"><img src="/assets/photos/mountain-road.jpg" alt="" width="1600" height="1067" loading="lazy"></span></label></td><th scope="row">mountain-road.jpg</th><td>Picture</td><td class="sw-num">388 KB</td><td>28 Oct</td><td>1 post</td></tr>
<tr data-sw-is="sound" data-sw-name="room-tone.wav" data-sw-date="2026-10-27" data-sw-size="5200"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="room-tone.wav" aria-label="Pick room-tone.wav"><span class="sw-library-pic">{{icon audio 16}}</span></label></td><th scope="row">room-tone.wav</th><td>Sound, 0:30</td><td class="sw-num">5.2 MB</td><td>27 Oct</td><td>2 videos</td></tr>
<tr data-sw-is="picture" data-sw-name="street-laundry.jpg" data-sw-date="2026-10-25" data-sw-size="342"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="street-laundry.jpg" aria-label="Pick street-laundry.jpg"><span class="sw-library-pic"><img src="/assets/photos/street-laundry.jpg" alt="" width="1600" height="1067" loading="lazy"></span></label></td><th scope="row">street-laundry.jpg</th><td>Picture</td><td class="sw-num">342 KB</td><td>25 Oct</td><td>Nothing yet</td></tr>
<tr data-sw-is="picture" data-sw-name="desk-coffee.jpg" data-sw-date="2026-10-24" data-sw-size="261"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="desk-coffee.jpg" aria-label="Pick desk-coffee.jpg"><span class="sw-library-pic"><img src="/assets/photos/desk-coffee.jpg" alt="" width="1600" height="1067" loading="lazy"></span></label></td><th scope="row">desk-coffee.jpg</th><td>Picture</td><td class="sw-num">261 KB</td><td>24 Oct</td><td>1 post</td></tr>
<tr data-sw-is="video" data-sw-name="opening.mp4" data-sw-date="2026-10-22" data-sw-size="2800"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="opening.mp4" aria-label="Pick opening.mp4"><span class="sw-library-pic"><img src="/assets/owner/hero.jpg" alt="" width="1280" height="720" loading="lazy"></span></label></td><th scope="row">opening.mp4</th><td>Video, 0:12</td><td class="sw-num">2.8 MB</td><td>22 Oct</td><td>6 videos</td></tr>
<tr data-sw-is="picture" data-sw-name="hands-camera.jpg" data-sw-date="2026-10-20" data-sw-size="197"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="hands-camera.jpg" aria-label="Pick hands-camera.jpg"><span class="sw-library-pic"><img src="/assets/photos/hands-camera.jpg" alt="" width="1600" height="813" loading="lazy"></span></label></td><th scope="row">hands-camera.jpg</th><td>Picture</td><td class="sw-num">197 KB</td><td>20 Oct</td><td>1 post</td></tr>
<tr data-sw-is="picture" data-sw-name="valley.jpg" data-sw-date="2026-10-18" data-sw-size="476"><td><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" name="pick" value="valley.jpg" aria-label="Pick valley.jpg"><span class="sw-library-pic"><img src="/assets/photos/valley.jpg" alt="" width="1600" height="1067" loading="lazy"></span></label></td><th scope="row">valley.jpg</th><td>Picture</td><td class="sw-num">476 KB</td><td>18 Oct</td><td>Nothing yet</td></tr>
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
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox" checked><span class="sw-library-pic"><img src="/assets/photos/city-bench.jpg" alt="" width="1600" height="1200" loading="lazy"></span><span class="sw-library-name" title="city-bench.jpg">city-bench.jpg</span></label></li>
<li><label class="sw-library-file"><input class="sw-library-pick" type="checkbox"><span class="sw-library-pic"><img src="/assets/owner/me.jpg" alt="" width="480" height="480" loading="lazy"></span><span class="sw-library-name" title="portrait.jpg">portrait.jpg</span></label></li>
</ul>
---
The tile is ringed and its picture steps back. The picture itself is whole, and nothing is on it.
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
