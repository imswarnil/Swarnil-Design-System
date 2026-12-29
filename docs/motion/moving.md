---
title: Moving things
summary: When something changes place it is seen to go there. One small helper slides what stays, fades what goes and what arrives, and lifts what is in the hand.
order: 39
icon: move
---

::: example column
<div class="ds-b-move ds-b-move-wide">
<div class="sw-filter" data-sw-filter hidden>
<div class="sw-filter-by" role="group" aria-label="Show">{{icon filter}}<button class="sw-tag" type="button" data-sw-filter-by="" aria-pressed="true">All</button><button class="sw-tag" type="button" data-sw-filter-by="picture" aria-pressed="false">Pictures</button><button class="sw-tag" type="button" data-sw-filter-by="video" aria-pressed="false">Videos</button><button class="sw-tag" type="button" data-sw-filter-by="sound" aria-pressed="false">Sound</button></div>
<div class="sw-filter-end"><p class="sw-filter-says" role="status" data-sw-shown="{n} of {all} files" data-sw-shown-all="{all} files">10 files</p><button class="sw-btn sw-btn-sm sw-btn-quiet" type="button" data-sw-move="shuffle" aria-controls="mo-grid">{{icon repeat 16}}Shuffle</button></div>
</div>
<ul class="sw-library-grid sw-library-sm" id="mo-grid">
<li data-sw-is="picture" data-sw-name="canal-evening.jpg"><div class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/canal-evening.jpg" alt="" width="1600" height="1067"></span><span class="sw-library-name" title="canal-evening.jpg">canal-evening.jpg</span></div></li>
<li data-sw-is="video" data-sw-name="desk-talk.mp4"><div class="sw-library-file"><span class="sw-library-pic"><img src="/assets/owner/talk.jpg" alt="" width="1280" height="720"></span><span class="sw-library-name" title="desk-talk.mp4">desk-talk.mp4</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Video">{{icon video 14}}<span class="sw-sr">Video, </span>18:42</span></div></li>
<li data-sw-is="sound" data-sw-name="intro-theme.mp3"><div class="sw-library-file"><span class="sw-library-pic">{{icon audio 24}}</span><span class="sw-library-name" title="intro-theme.mp3">intro-theme.mp3</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Sound">{{icon audio 14}}<span class="sw-sr">Sound, </span>0:42</span></div></li>
<li data-sw-is="picture" data-sw-name="city-sunset.jpg"><div class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/city-sunset.jpg" alt="" width="1600" height="1067"></span><span class="sw-library-name" title="city-sunset.jpg">city-sunset.jpg</span></div></li>
<li data-sw-is="video" data-sw-name="reel-november.mp4"><div class="sw-library-file"><span class="sw-library-pic"><img src="/assets/owner/reel.jpg" alt="" width="1280" height="720"></span><span class="sw-library-name" title="reel-november.mp4">reel-november.mp4</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Video">{{icon video 14}}<span class="sw-sr">Video, </span>0:48</span></div></li>
<li data-sw-is="picture" data-sw-name="desk-notebook.jpg"><div class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/desk-notebook.jpg" alt="" width="1600" height="1067"></span><span class="sw-library-name" title="desk-notebook.jpg">desk-notebook.jpg</span></div></li>
<li data-sw-is="sound" data-sw-name="room-tone.wav"><div class="sw-library-file"><span class="sw-library-pic">{{icon audio 24}}</span><span class="sw-library-name" title="room-tone.wav">room-tone.wav</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Sound">{{icon audio 14}}<span class="sw-sr">Sound, </span>0:30</span></div></li>
<li data-sw-is="picture" data-sw-name="coast-cliffs.jpg"><div class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/coast-cliffs.jpg" alt="" width="1600" height="1068"></span><span class="sw-library-name" title="coast-cliffs.jpg">coast-cliffs.jpg</span></div></li>
<li data-sw-is="video" data-sw-name="opening.mp4"><div class="sw-library-file"><span class="sw-library-pic"><img src="/assets/owner/hero.jpg" alt="" width="1280" height="720"></span><span class="sw-library-name" title="opening.mp4">opening.mp4</span><span class="sw-library-line sw-tip sw-tip-end" data-sw-tip="Video">{{icon video 14}}<span class="sw-sr">Video, </span>0:12</span></div></li>
<li data-sw-is="picture" data-sw-name="harbour-boat.jpg"><div class="sw-library-file"><span class="sw-library-pic"><img src="/assets/photos/harbour-boat.jpg" alt="" width="1600" height="1067"></span><span class="sw-library-name" title="harbour-boat.jpg">harbour-boat.jpg</span></div></li>
</ul>
</div>
:::

Press a kind, or "Shuffle". The files that stay slide to where they now stand. The ones that go fade where they stood, a moment before the rest close up over their places. The ones that come back fade in once there is room for them. Nothing jumps, so the eye never has to find the page again.

## When a thing moves

Movement here answers one question: where did it go? It is for a change somebody made, or asked for.

| Use it when | And not when |
| --- | --- |
| Somebody moved a thing: by a handle, a key, or a button. | A page is opening. That is an [entrance](/motion/entrances/). |
| A list was narrowed, or put in another order. | Something changed that nobody asked for. A list that moves under a reader is a list they stop reading. |
| A thing was added, or taken out. | Only its words or its number changed. That is [once](/motion/once/). |
| A group was folded, or opened. | The thing is more than a window out of sight. The helper does not play those. |

It is one helper, `SwarnilSystem.move`, in one file. The [outline](/components/outline/), the [board](/components/board/), the [filter](/components/filter/) and the [library](/components/library/) all call it, so the four move alike.

## A list in groups

The [outline](/components/outline/) of a course. A row goes up or down, and into the next group at the edge of its own. A group folds, and what is under it comes up with it. A row is taken out, and the rest close up.

::: example column
<div class="ds-b-move">
<p class="sw-btns"><button class="sw-btn sw-btn-sm" type="button" data-sw-outline-move="up" aria-controls="mo-row">{{icon arrow-up 16}}Move up</button><button class="sw-btn sw-btn-sm" type="button" data-sw-outline-move="down" aria-controls="mo-row">{{icon arrow-down 16}}Move down</button><button class="sw-btn sw-btn-sm sw-btn-quiet" type="button" data-sw-move="shuffle" aria-controls="mo-list">{{icon repeat 16}}Shuffle Unit 2</button><button class="sw-btn sw-btn-sm sw-btn-quiet" type="button" data-sw-move="toggle" aria-controls="mo-out">{{icon minus 16}}Take one out, or put it back</button></p>
<form class="sw-outline" data-sw-outline onsubmit="return false">
<section class="sw-outline-part" aria-label="Unit 1: One page">
<div class="sw-outline-head"><label class="sw-outline-fold"><input type="checkbox" name="folded" aria-label="Fold Unit 1: One page">{{icon down 16}}</label><h3 class="sw-outline-title">Unit 1: One page</h3><span class="sw-outline-says">3 lessons, 26 min</span></div>
<ol class="sw-outline-list">
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move An empty folder and one file">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><a class="sw-outline-name" href="#a-list-in-groups" title="An empty folder and one file">An empty folder and one file</a><span class="sw-outline-len">6 min</span><span class="sw-outline-state">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for An empty folder and one file">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" data-sw-outline-move="down">{{icon arrow-down}}Move down</button></div></details></li>
<li class="sw-outline-row" id="mo-row"><button class="sw-outline-grip" type="button" aria-label="Move What a tag is for">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><a class="sw-outline-name" href="#a-list-in-groups" title="What a tag is for">What a tag is for</a><span class="sw-outline-len">9 min</span><span class="sw-outline-state">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for What a tag is for">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" data-sw-outline-move="down">{{icon arrow-down}}Move down</button></div></details></li>
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move One stylesheet, twenty lines">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Article" data-sw-tip="Article">{{icon page 16}}</span><a class="sw-outline-name" href="#a-list-in-groups" title="One stylesheet, twenty lines">One stylesheet, twenty lines</a><span class="sw-outline-len">11 min</span><span class="sw-outline-state">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for One stylesheet, twenty lines">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" data-sw-outline-move="down">{{icon arrow-down}}Move down</button></div></details></li>
</ol>
<p class="sw-outline-none">No lessons yet. Move one here.</p>
</section>
<section class="sw-outline-part" aria-label="Unit 2: A site">
<div class="sw-outline-head"><label class="sw-outline-fold"><input type="checkbox" name="folded" aria-label="Fold Unit 2: A site">{{icon down 16}}</label><h3 class="sw-outline-title">Unit 2: A site</h3><span class="sw-outline-says">3 lessons, 25 min</span></div>
<ol class="sw-outline-list" id="mo-list">
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move The words: a page somebody can read">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Article" data-sw-tip="Article">{{icon page 16}}</span><a class="sw-outline-name" href="#a-list-in-groups" title="The words: a page somebody can read">The words: a page somebody can read</a><span class="sw-outline-len">7 min</span><span class="sw-outline-state">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for The words: a page somebody can read">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" data-sw-outline-move="down">{{icon arrow-down}}Move down</button></div></details></li>
<li class="sw-outline-row" id="mo-out"><button class="sw-outline-grip" type="button" aria-label="Move A second page, and a way between them">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><a class="sw-outline-name" href="#a-list-in-groups" title="A second page, and a way between them">A second page, and a way between them</a><span class="sw-outline-len">10 min</span><span class="sw-outline-state">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for A second page, and a way between them">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" data-sw-outline-move="down">{{icon arrow-down}}Move down</button></div></details></li>
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move Pictures that do not slow it down">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><a class="sw-outline-name" href="#a-list-in-groups" title="Pictures that do not slow it down">Pictures that do not slow it down</a><span class="sw-outline-len">8 min</span><b class="sw-outline-state">Draft</b><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for Pictures that do not slow it down">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" data-sw-outline-move="down">{{icon arrow-down}}Move down</button></div></details></li>
</ol>
<p class="sw-outline-none">No lessons yet. Move one here.</p>
</section>
</form>
</div>
:::

The first two buttons move "What a tag is for". Or hold a row by its handle, or put the keyboard on it, hold Alt and press an arrow. A row's own menu moves it too.

## A board

The [board](/components/board/), with notes that have a handle. Here a note is also turned a little, each place its own way, so a note that moves turns as it goes.

::: example column
<div class="ds-b-move ds-b-move-wide">
<p class="sw-btns"><button class="sw-btn sw-btn-sm" type="button" data-sw-move="up" aria-controls="mo-note">{{icon left 16}}Move it earlier</button><button class="sw-btn sw-btn-sm" type="button" data-sw-move="down" aria-controls="mo-note">Move it later{{icon right 16}}</button><button class="sw-btn sw-btn-sm sw-btn-quiet" type="button" data-sw-move="shuffle" aria-controls="mo-notes">{{icon repeat 16}}Shuffle</button></p>
<div class="sw-board" tabindex="0" role="region" aria-label="One video, step by step" style="--sw-board-h:29rem">
<ul class="sw-board-in" id="mo-notes" style="grid-template-columns:repeat(3,12.5rem);gap:var(--sw-space-5);padding:var(--sw-space-5) var(--sw-space-5) var(--sw-space-8)">
<li class="sw-board-note"><p class="sw-board-says">Write what is said, and cut a third of it.</p><p class="sw-board-who"><b>Script</b><small>Monday</small><button class="sw-board-grip" type="button" aria-label="Move Script">{{icon grip 16}}</button></p></li>
<li class="sw-board-note sw-flip" id="mo-note"><p class="sw-board-says">The desk in the morning, the canal at dusk.</p><p class="sw-board-who"><b>Shoot</b><small>Tuesday</small><button class="sw-board-grip" type="button" aria-label="Move Shoot">{{icon grip 16}}</button></p></li>
<li class="sw-board-note"><p class="sw-board-says">One pass for the story, one for the length.</p><p class="sw-board-who"><b>Cut</b><small>Wednesday</small><button class="sw-board-grip" type="button" aria-label="Move Cut">{{icon grip 16}}</button></p></li>
<li class="sw-board-note"><p class="sw-board-says">Room tone under every join.</p><p class="sw-board-who"><b>Sound</b><small>Thursday</small><button class="sw-board-grip" type="button" aria-label="Move Sound">{{icon grip 16}}</button></p></li>
<li class="sw-board-note"><p class="sw-board-says">One frame of the video. Nothing laid over it.</p><p class="sw-board-who"><b>Picture</b><small>Thursday</small><button class="sw-board-grip" type="button" aria-label="Move Picture">{{icon grip 16}}</button></p></li>
<li class="sw-board-note"><p class="sw-board-says">Sunday at six, with the letter.</p><p class="sw-board-who"><b>Out</b><small>Sunday</small><button class="sw-board-grip" type="button" aria-label="Move Out">{{icon grip 16}}</button></p></li>
</ul>
<div class="sw-board-tools" role="group" aria-label="Zoom and full screen">
<button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon sw-tip" type="button" data-sw-board="out" aria-label="Zoom out" data-sw-tip="Zoom out">{{icon zoomout 16}}</button>
<button class="sw-btn sw-btn-sm sw-btn-quiet sw-board-level sw-tip" type="button" data-sw-board="reset" data-sw-tip="Back to 100%"><span data-sw-board-level>100%</span><span class="sw-sr">, back to 100%</span></button>
<button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon sw-tip" type="button" data-sw-board="in" aria-label="Zoom in" data-sw-tip="Zoom in">{{icon zoomin 16}}</button>
<button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon sw-tip sw-tip-end" type="button" data-sw-board="full" aria-pressed="false" aria-label="Fill the screen" data-sw-tip="Fill the screen" data-sw-alt="Leave full screen">{{icon full 16}}{{icon unfull 16}}</button>
</div>
</div>
</div>
:::

## In the hand

A thing that is held is drawn three ways at once, so that it is never in doubt where it is and where it will go.

::: anatomy
<form class="sw-outline" data-sw-outline="on" onsubmit="return false" style="width:min(100%,34rem)">
<ol class="sw-outline-list">
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move An empty folder and one file">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><a class="sw-outline-name" href="#a-list-in-groups" title="An empty folder and one file">An empty folder and one file</a><span class="sw-outline-len">6 min</span><span class="sw-outline-state">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for An empty folder and one file">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" data-sw-outline-move="down">{{icon arrow-down}}Move down</button></div></details></li>
<li class="sw-outline-row" data-sw-moving style="--sw-move-x:1rem;--sw-move-y:-0.5rem"><button class="sw-outline-grip" type="button" aria-label="Move What a tag is for">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><a class="sw-outline-name" href="#a-list-in-groups" title="What a tag is for">What a tag is for</a><span class="sw-outline-len">9 min</span><span class="sw-outline-state">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for What a tag is for">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" data-sw-outline-move="down">{{icon arrow-down}}Move down</button></div></details></li>
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move One stylesheet, twenty lines">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Article" data-sw-tip="Article">{{icon page 16}}</span><a class="sw-outline-name" href="#a-list-in-groups" title="One stylesheet, twenty lines">One stylesheet, twenty lines</a><span class="sw-outline-len">11 min</span><span class="sw-outline-state">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for One stylesheet, twenty lines">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" data-sw-outline-move="down">{{icon arrow-down}}Move down</button></div></details></li>
</ol>
</form>
---
[data-sw-moving] | The thing | Lifted a little off the page: a shade larger, on the page's own ground, with the shadow of something that floats. It follows the pointer | right
[data-sw-moving] .sw-outline-grip | Its place | Still open, on the soft ground, where it would land if it were let go now | bottom
.sw-outline-row:last-child .sw-outline-name | The others | They make room as the pointer goes, each sliding one place | bottom
:::

Let go, and it settles into the open place on the spring: a little past and back, and small. Far from its place, it simply arrives. Escape puts it back where it was taken from. For a moment afterwards the thing carries `data-sw-moved`, which a part may answer with a soft ground so the eye can find it again.

## The call

```js
const list = document.querySelector('#queue');

// the change is yours. What was there slides to where it now is.
SwarnilSystem.move(list, () => list.prepend(list.lastElementChild));

// taken out: it fades where it stood, and the rest close up
SwarnilSystem.move(list, null, { out: [row] }).then(() => row.remove());

// when more than the children move, name everything that does
SwarnilSystem.move(outline, change, { of: '.sw-outline-part, .sw-outline-row' });
```

It reads where everything is, makes the change, reads again, and plays each thing from where it was to where it is. What it gives back is a promise, kept once everything is still.

| Option | What it is |
| --- | --- |
| `of` | A selector, or a list of elements: what moves, when it is not simply the children of the container. |
| `not` | An element to leave alone, or a list of them. |
| `moved` | The one a person moved. It carries `data-sw-moved` for the length of `--sw-time-5`. |
| `out` | Elements that are to go. Each fades where it stood and is then given `hidden`. |
| `time`, `ease` | The name of a token, such as `'--sw-time-4'` and `'--sw-ease-spring'`. Never a number. |

What it promises:

- **With less motion asked for, it only makes the change.** Nothing travels and nothing fades.
- **It can be called again half way.** The second call starts from where things are at that moment.
- **Something more than a window out of sight is not played.** A list of two hundred costs what its visible rows cost.
- **It leaves nothing behind.** No inline style and no class. Every movement is an animation that is gone when it ends.
- **Something the change itself put away is faded too**, such as the rows of a group that was folded, in a browser that can keep them in view for that long.

## Buttons that move a thing

A button moves a thing with no script of your own: name the thing in `aria-controls`.

| On the button | What it does |
| --- | --- |
| `data-sw-move="up"` | Moves that thing one place earlier among the things beside it. At the first place it shakes its head, once. |
| `data-sw-move="down"` | One place later. |
| `data-sw-move="shuffle"` | Puts the children of that thing in a new order. |
| `data-sw-move="toggle"` | Takes that thing away, or brings it back. |

A step up or down fires `sw-move` on the thing, with the list it is in and its place there in `detail.list` and `detail.index`, and says the new place to a screen reader in one line. A shuffle fires it on the list. From a script the same step is `SwarnilSystem.move.step(thing, -1)` or `1`.

## Carrying a thing

A part hands over the press that began on its handle, and the helper does the rest: it carries the thing, keeps its place open, moves the others out of the way, and settles it.

```js
document.addEventListener('pointerdown', event => {
  const handle = event.target.closest('.card-handle');
  if (!handle) return;
  event.preventDefault();
  const card = handle.closest('.card');
  SwarnilSystem.move.drag(event, card, { root: list, item: '.card' });
});
```

```css
.card-handle { touch-action: none; cursor: grab; }
/* in the hand. The helper keeps the two properties; you say what lifted looks like. */
.card[data-sw-moving] {
  position: relative;
  z-index: 2;
  translate: var(--sw-move-x, 0px) var(--sw-move-y, 0px);
  scale: 1.02;
  box-shadow: var(--sw-float);
  pointer-events: none;
}
```

| Option | What it is |
| --- | --- |
| `root` | What holds every place the thing may go. |
| `item` | A selector for the things it moves among. |
| `of` | As above: everything that makes room. |
| `may(list)` | Whether it may go into that list. |
| `empty(under)` | Given what is under the pointer, a list with nothing in it that would take the thing. |
| `done(thing, changed)` | Called when it is let go, in place of the event and the spoken line. |

`pointer-events: none` on the thing in the hand is not decoration: it is how the helper sees what is under the pointer.

## What it reads

Nothing in it is typed by hand. Every length and every curve is a [token](/motion/timing/), read from the page as it is called.

| For | Length | Curve |
| --- | --- | --- |
| A thing sliding to its new place | `--sw-time-3` | `--sw-ease` |
| A thing fading out, where it stood | `--sw-time-2` | `--sw-ease` |
| A thing fading in | `--sw-time-3` | `--sw-ease` |
| A thing let go near its place | `--sw-time-4` | `--sw-ease-spring` |
| The mark on what was moved | `--sw-time-5` | |

What goes, goes first. The rest wait half of that time before they close up, and what arrives waits as long again, so nothing slides over a thing that is still to be seen.

## Rules

- A drag is never the only way. Whatever can be carried can also be moved by a key or a button, and the [outline](/components/outline/) and the [board](/components/board/) both do.
- The order on the page is the order in the HTML. The helper moves the element, and only then plays the journey, so a screen reader and the keyboard are never in a different order from the eye.
- The keyboard stays where it was. A row moved with a key keeps the keyboard, and moves again on the next press.
- Nothing moves by itself. A list is not put in a new order while somebody is reading it.
- Lifted is small: a shade larger and the floating shadow. A thing in the hand does not tilt, glow or grow.
