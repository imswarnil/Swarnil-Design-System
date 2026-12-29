---
title: Board
summary: Notes people left, pinned a little off the grid on a board you can hold and move, zoom and fill the screen with, and the same notes as a list.
group: Display
order: 116
icon: sticky
css: board
---

::: example flush
<div class="sw-board" tabindex="0" role="region" aria-label="Notes people left" style="--sw-board-h:17.5rem">
<ul class="sw-board-in" style="padding:var(--sw-space-5)">
<li class="sw-board-note"><p class="sw-board-says">Hello from the south. Found the site through a short about canals.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">I</span><b>I. Santos</b><time datetime="2026-12-20">20 Dec</time></p></li>
<li class="sw-board-note sw-flip"><p class="sw-board-says">Thank you all for these. I read every one, usually twice.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">A</span><b>A. Reader</b><small>{{icon pin 14}}Pinned</small></p></li>
<li class="sw-board-note"><p class="sw-board-says">No web font and it still looks like somebody chose it. Noted.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">J</span><b>J. Lindqvist</b><time datetime="2026-11-30">30 Nov</time></p></li>
<li class="sw-board-note"><p class="sw-board-says">From two streets away. The canal at that hour is the right call.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">B</span><b>B. Kovacs</b><time datetime="2026-11-08">8 Nov</time></p></li>
</ul>
<div class="sw-board-tools" role="group" aria-label="Zoom and full screen">
<button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon sw-tip" type="button" data-sw-board="out" aria-label="Zoom out" data-sw-tip="Zoom out">{{icon zoomout 16}}</button>
<button class="sw-btn sw-btn-sm sw-btn-quiet sw-board-level sw-tip" type="button" data-sw-board="reset" data-sw-tip="Back to 100%"><span data-sw-board-level>100%</span><span class="sw-sr">, back to 100%</span></button>
<button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon sw-tip" type="button" data-sw-board="in" aria-label="Zoom in" data-sw-tip="Zoom in">{{icon zoomin 16}}</button>
<button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon sw-tip sw-tip-end" type="button" data-sw-board="full" aria-pressed="false" aria-label="Fill the screen" data-sw-tip="Fill the screen" data-sw-alt="Leave full screen">{{icon full 16}}{{icon unfull 16}}</button>
</div>
</div>
:::

For a few dozen short things people wrote, where looking around is the point: a guestbook, a wall of thanks. A board cannot be searched by eye, so anything a reader has to find stays a [list](/components/comment/). The names and words here are samples.

## Notes that can be moved

A wall of notes is read, and nobody moves one. A board somebody works on is another thing: ideas for videos, in the order they will be made. Give a note a handle (`sw-board-grip`) and it can be carried to another place. It lifts and squares up, the place it would land in stays open, the notes beside it make room as the pointer goes, and it settles when it is let go. Try it by the handle, or let the buttons do it: the first two move the note that is turned over.

::: example column
<div class="ds-b-move ds-b-move-wide">
<p class="sw-btns"><button class="sw-btn sw-btn-sm" type="button" data-sw-move="up" aria-controls="bd-note">{{icon left 16}}Move it earlier</button><button class="sw-btn sw-btn-sm" type="button" data-sw-move="down" aria-controls="bd-note">Move it later{{icon right 16}}</button><button class="sw-btn sw-btn-sm sw-btn-quiet" type="button" data-sw-move="shuffle" aria-controls="bd-notes">{{icon repeat 16}}Shuffle</button></p>
<div class="sw-board" tabindex="0" role="region" aria-label="Ideas for videos, in order" style="--sw-board-h:30rem">
<ul class="sw-board-in" id="bd-notes" style="grid-template-columns:repeat(3,12.5rem);gap:var(--sw-space-5);padding:var(--sw-space-5) var(--sw-space-5) var(--sw-space-8)">
<li class="sw-board-note"><p class="sw-board-says">A week by the canal, one clip a day and no talking.</p><p class="sw-board-who"><b>Canal week</b><small>Short</small><button class="sw-board-grip" type="button" aria-label="Move Canal week">{{icon grip 16}}</button></p></li>
<li class="sw-board-note sw-flip" id="bd-note"><p class="sw-board-says">What is on the desk, and what left it this year.</p><p class="sw-board-who"><b>The desk</b><small>Next</small><button class="sw-board-grip" type="button" aria-label="Move The desk">{{icon grip 16}}</button></p></li>
<li class="sw-board-note"><p class="sw-board-says">A whole site from one stylesheet, read from top to bottom.</p><p class="sw-board-who"><b>One sheet</b><small>Lesson</small><button class="sw-board-grip" type="button" aria-label="Move One sheet">{{icon grip 16}}</button></p></li>
<li class="sw-board-note"><p class="sw-board-says">Three ways to make it with one kettle.</p><p class="sw-board-who"><b>Coffee</b><small>Short</small><button class="sw-board-grip" type="button" aria-label="Move Coffee">{{icon grip 16}}</button></p></li>
<li class="sw-board-note"><p class="sw-board-says">The walk to the harbour at first light.</p><p class="sw-board-who"><b>Harbour walk</b><small>Video</small><button class="sw-board-grip" type="button" aria-label="Move Harbour walk">{{icon grip 16}}</button></p></li>
<li class="sw-board-note"><p class="sw-board-says">Answers to what people asked in November.</p><p class="sw-board-who"><b>Questions</b><small>Video</small><button class="sw-board-grip" type="button" aria-label="Move Questions">{{icon grip 16}}</button></p></li>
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

| With | Do this |
| --- | --- |
| The pointer, or a finger | Hold the handle and carry the note. Everywhere else on the board, a drag still moves the board. |
| The keyboard | With the keyboard on a note's handle, hold Alt and press an arrow: left or up is one place earlier, right or down one place later. |
| A button of your own | `data-sw-move="up"` or `"down"` with `aria-controls` naming the note, as above. |

The order is the order of the list, so a screen reader reads the notes as they now stand, and each move is said to it in one line. The board saves nothing: a move fires `sw-move` on the note, with the list and its new place in `detail.list` and `detail.index`. A note that lands out of sight is followed: the board comes round to it. With less motion asked for the note is simply in its new place. The helper that does the sliding is shown on [Moving things](/motion/moving/).

## What a note is

::: anatomy
<ul style="width:min(100%,17rem)"><li class="sw-board-note"><img src="/assets/photos/canal-evening.jpg" alt="A canal at dusk with lights on the water" width="1600" height="1067" loading="lazy"><p class="sw-board-says">Read the piece on the first winter twice, then opened a spreadsheet of my own.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">M</span><b>M. Walker</b><time datetime="2026-12-09">9 Dec</time></p></li></ul>
---
.sw-board-note | The note | A small sheet in the page's colour with a hairline. No shadow. On the board it hangs a little off the grid | top
.sw-board-note > img | A picture | If they sent one. Three by two, never cut to a shape | right
.sw-board-says | The words | A few lines. Longer than that is a comment | left
.sw-board-who | Who and when | A small face, the name, the date at the end | bottom
:::

One note may be turned over (`sw-flip`): ink in the light theme, light in the dark. Then it means something: it is pinned.

## The whole board

A line above says how many notes there are and how to move, and carries the switch. The controls sit in the corner of the board itself.

::: example column
<div class="sw-board-frame">
<div class="sw-board-bar"><span><b class="sw-strong">On the wall</b> · 8 notes<span class="sw-board-hint"> · {{icon move 14}}Hold and drag to move it</span></span><label class="sw-switch"><input type="checkbox" role="switch" data-sw-board-list><span>Read as a list</span></label></div>
<div class="sw-board" tabindex="0" role="region" aria-label="Notes people left">
<ul class="sw-board-in">
<li class="sw-board-note"><img src="/assets/photos/desk-cafe.jpg" alt="A laptop on a cafe table" width="1600" height="1067" loading="lazy"><p class="sw-board-says">Hello from the south. Found the site through a short about canals.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">I</span><b>I. Santos</b><time datetime="2026-12-20">20 Dec</time></p></li>
<li class="sw-board-note sw-flip"><p class="sw-board-says">Thank you all for these. I read every one, usually twice.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">A</span><b>A. Reader</b><small>{{icon pin 14}}Pinned</small></p></li>
<li class="sw-board-note"><p class="sw-board-says">The one rule about triggers ended an argument on my team. We kept the handler.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">T</span><b>T. Novak</b><time datetime="2026-12-14">14 Dec</time></p></li>
<li class="sw-board-note"><img src="/assets/photos/canal-evening.jpg" alt="A canal at dusk with lights on the water" width="1600" height="1067" loading="lazy"><p class="sw-board-says">Read the piece on the first winter twice, then opened a spreadsheet of my own.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">M</span><b>M. Walker</b><time datetime="2026-12-09">9 Dec</time></p></li>
<li class="sw-board-note"><p class="sw-board-says">No web font and it still looks like somebody chose it. Noted.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">J</span><b>J. Lindqvist</b><time datetime="2026-11-30">30 Nov</time></p></li>
<li class="sw-board-note"><p class="sw-board-says">From two streets away. The canal at that hour is the right call.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">B</span><b>B. Kovacs</b><time datetime="2026-11-08">8 Nov</time></p></li>
<li class="sw-board-note"><img src="/assets/photos/coffee-brew.jpg" alt="Coffee dripping through a paper filter" width="1600" height="1067" loading="lazy"><p class="sw-board-says">Stopped by after the coast post. Leaving a note for the road.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">K</span><b>K. Mori</b><time datetime="2026-11-02">2 Nov</time></p></li>
<li class="sw-board-note"><p class="sw-board-says">Greetings from far away. The lesson about one stylesheet sent me here.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">N</span><b>N. Okafor</b><time datetime="2026-10-26">26 Oct</time></p></li>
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

| Piece | Class | What it is |
| --- | --- | --- |
| The frame | `sw-board-frame` | Holds the line above the board and the board itself |
| The line above | `sw-board-bar` | How many notes, how to move, and the switch |
| The board | `sw-board` | The window you look through. `--sw-board-h` sets how tall it is |
| The sheet | `sw-board-in` | The list of notes, larger than the window. `--sw-board-cols` sets how many across |
| The controls | `sw-board-tools` | Four buttons in one pill, in the board's corner. Drawn only once the script is there |
| The hint | `sw-board-hint` | How to move it, in the line above. Drawn only once the script is there, and never on a phone |
| A handle | `sw-board-grip` | A button at the end of a note's last line, on a board whose notes can be put in order. Drawn only once the script is there |

## The controls

::: anatomy
<div class="sw-board ds-fit" tabindex="0" role="region" aria-label="A board with its controls" style="--sw-board-h:13.5rem">
<ul class="sw-board-in" style="padding:var(--sw-space-5)">
<li class="sw-board-note"><p class="sw-board-says">From two streets away. The canal at that hour is the right call.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">B</span><b>B. Kovacs</b><time datetime="2026-11-08">8 Nov</time></p></li>
<li class="sw-board-note"><p class="sw-board-says">No web font and it still looks like somebody chose it. Noted.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">J</span><b>J. Lindqvist</b><time datetime="2026-11-30">30 Nov</time></p></li>
</ul>
<div class="sw-board-tools" role="group" aria-label="Zoom and full screen">
<button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon sw-tip" type="button" data-sw-board="out" aria-label="Zoom out" data-sw-tip="Zoom out">{{icon zoomout 16}}</button>
<button class="sw-btn sw-btn-sm sw-btn-quiet sw-board-level sw-tip" type="button" data-sw-board="reset" data-sw-tip="Back to 100%"><span data-sw-board-level>100%</span><span class="sw-sr">, back to 100%</span></button>
<button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon sw-tip" type="button" data-sw-board="in" aria-label="Zoom in" data-sw-tip="Zoom in">{{icon zoomin 16}}</button>
<button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon sw-tip sw-tip-end" type="button" data-sw-board="full" aria-pressed="false" aria-label="Fill the screen" data-sw-tip="Fill the screen" data-sw-alt="Leave full screen">{{icon full 16}}{{icon unfull 16}}</button>
</div>
</div>
---
[data-sw-board="out"] | Zoom out | A quarter at a time, down to 50 per cent. It dims at the limit | top
[data-sw-board="reset"] | The level | Says how far in the board is. Pressing it goes back to 100 per cent | bottom
[data-sw-board="in"] | Zoom in | A quarter at a time, up to 200 per cent | top
[data-sw-board="full"] | Fill the screen | The board takes the whole screen, and the same button leaves it. So does Escape | bottom
:::

Every control is a real button with a name of its own, and a [tooltip](/components/tooltip/) says that name on hover and on focus. The full screen button carries `aria-pressed`, and its name and its icon change with it: `data-sw-alt` holds the other name.

| Attribute | On | What it does |
| --- | --- | --- |
| `data-sw-board="out"` and `"in"` | a button | One step out or in. `aria-disabled` is set at the limit |
| `data-sw-board="reset"` | a button | Back to 100 per cent, keeping what is in the middle of the board in the middle |
| `data-sw-board-level` | a `span` inside it | Kept saying the level, such as "125%" |
| `data-sw-board="full"` | a button with `aria-pressed` | Fills the screen and leaves it. It holds two icons and shows the one that fits |

## Moving it

| With | Do this | And the board |
| --- | --- | --- |
| A mouse, a pen or one finger | Hold and drag | Moves with it. The cursor is an open hand, then a closed one |
| A wheel or a trackpad | Hold Ctrl or Cmd and scroll, or pinch | Zooms about the pointer |
| Two fingers | Pinch | Zooms about the point between them |
| The keyboard, with the board in focus | The arrow keys | Moves a short step |
| | Plus and minus | Zooms in and out a quarter |
| | 0 | Goes back to 100 per cent |
| | Escape | Leaves full screen |

- **A plain wheel still scrolls the page.** The board never takes the wheel from a reader on their way past it. Only when it fills the screen does a plain wheel move the board.
- **The board cannot be lost.** It stops at its own edges, and a sheet smaller than the window sits in the middle of it.
- **A drag that starts on a note moves the board.** Notes are not picked up one by one, unless they have a handle, and then only by the handle.
- **With no script** the board scrolls both ways as any box does, with a wheel, a finger or the arrow keys, and the controls are not drawn.
- **It never needs to be moved to be read.** The switch turns it into plain rows, with no script, for a reader who cannot drag or does not want to.
- **With less motion asked for** a step of zoom is simply there. Otherwise it eases over a quarter of a second.
- **Where a browser will not hand over the screen**, the board fills the window it is in.

## Rules

::: do
<ul style="width:100%"><li class="sw-board-note"><p class="sw-board-says">From two streets away. The canal at that hour is the right call.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">B</span><b>B. Kovacs</b><time datetime="2026-11-08">8 Nov</time></p></li></ul>
---
A few lines, who wrote them and when. A hairline and no shadow.
:::
::: dont
<div style="width:100%;padding:1rem;border-radius:.25rem;background:#fff3a6;color:#3b3200;box-shadow:0 .75rem 1.25rem rgb(0 0 0/.25);rotate:-4deg"><p class="sw-ui">From two streets away.</p><p class="sw-small" style="margin-top:.5rem">{{icon star 14}} 41 likes</p></div>
---
A yellow sticky with a shadow, a hard tilt and a count of likes.
:::

::: do
<div class="sw-cluster"><span class="sw-btns" style="padding:.1875rem;border:var(--sw-line-width) solid var(--sw-line);border-radius:var(--sw-radius-pill);gap:.125rem"><span class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon">{{icon zoomout 16}}</span><span class="sw-btn sw-btn-sm sw-btn-quiet">100%</span><span class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon">{{icon zoomin 16}}</span><span class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon">{{icon full 16}}</span></span></div>
---
Buttons for everything the wheel and the pinch can do, with the level between them as the way back.
:::
::: dont
<p class="sw-small" style="max-width:16rem">Scroll to zoom. Drag to pan. Double click to reset.</p>
---
A line of instructions in place of controls, and a board that takes the wheel so the page cannot be scrolled past it.
:::

- Never a board that only works by dragging. The switch that makes it a list stays.
- Never a board that only zooms by wheel or by pinch. The buttons and the keys do the same.
- One note may be turned over, and no more than one.
- A note is short. More than a few lines is a comment, and belongs in a list.
- No counts of likes on a note and no stars.

## Accessibility

- The board is a `region` with a name, and it can take focus, so the arrow keys move it, and plus, minus and 0 zoom it.
- The controls are a named group of real buttons. A new level is said politely to a screen reader, and the full screen button says whether it is pressed.
- When a link inside a note takes focus, the board moves to bring it into view.
- The notes are a list, in the order they were written, and a screen reader reads them as one whether the board or the rows are showing.
- A note's handle is a button with a name ("Move The desk"). Alt and an arrow move the note from it, so putting notes in order never needs a drag.
- Nothing on the board moves by itself.

## Related

[People](/patterns/people/) shows the board on its whole page. [Comment](/components/comment/), [Face](/components/face/), [Switch](/components/switch/).
