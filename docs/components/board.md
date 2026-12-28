---
title: Board
summary: Notes people left, pinned a little off the grid on a board you can move, and the same notes as a list.
group: Display
order: 116
icon: sticky
css: board
---

::: example flush
<div class="sw-board-frame">
<div class="sw-board-bar"><span><b class="sw-strong">On the wall</b> · 8 notes<span class="sw-board-hint"> · Scroll it either way, or use the arrow keys</span></span><label class="sw-switch"><input type="checkbox" role="switch" data-sw-board-list><span>Read as a list</span></label></div>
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
</div>
</div>
:::

## When to use it

For a few dozen short things people wrote, where looking around is the point: a guestbook, a wall of thanks, notes from a workshop.

Not for anything a reader has to find. A board cannot be searched by eye, so a list of comments under a post stays a [list](/components/comment/).

## What it is made of

| Piece | Class | What it is |
| --- | --- | --- |
| The frame | `sw-board-frame` | Holds the line above the board and the board itself |
| The line above | `sw-board-bar` | How many notes, how to move, and the switch |
| The board | `sw-board` | The window you look through. It scrolls both ways and takes the keyboard |
| The sheet | `sw-board-in` | The list of notes, larger than the window |
| A note | `sw-board-note` | A picture if there is one, the words, and who wrote them |

## Moving it

The board scrolls both ways with a wheel, a trackpad or a finger, and with the arrow keys once it has focus. With the system's script on the page it can also be dragged with a mouse.

It never needs to be moved to be read. The switch above it turns the board into plain rows, with no script, and that is what a reader who cannot drag, or does not want to, uses.

## Rules

::: do
A short line above, the board in view at once, and a switch that makes it a list.
:::
::: dont
A board that only works by dragging, with no other way to read what is on it.
:::

- One note may be dark, and then it means something: it is pinned.
- A note is short. If people need more than a few lines, it is a comment, and it belongs in a list.
- No counts of likes on a note and no stars.

## Accessibility

- The board is a `region` with a name, and it can take focus, so the arrow keys move it.
- The notes are a list, in the order they were written, and a screen reader reads them as one whether the board or the rows are showing.
- Nothing on the board moves by itself.

## Related

[People](/patterns/people/) shows the board on its whole page. [Comment](/components/comment/), [Face](/components/face/), [Switch](/components/switch/).
