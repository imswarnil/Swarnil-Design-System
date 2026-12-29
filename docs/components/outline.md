---
title: Outline
summary: A list in groups that is worked on, not read. The sections and lessons of a course as the person making it sees them, with rows that move by a handle, from a menu, or with two keys.
group: Display
order: 119.4
css: outline
icon: list
---

::: anatomy
<form class="sw-outline ds-outline" data-sw-outline onsubmit="return false">
<section class="sw-outline-part" aria-label="Unit 2: A site">
<div class="sw-outline-head"><label class="sw-outline-fold"><input type="checkbox" name="folded" value="u2" aria-label="Fold Unit 2: A site">{{icon down 16}}</label><h3 class="sw-outline-title">Unit 2: A site</h3><span class="sw-outline-says">3 lessons, 25 min</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for Unit 2: A site">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="rename" value="u2">{{icon edit}}Change its name</button><button name="up" value="u2" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="u2" data-sw-outline-move="down">{{icon arrow-down}}Move down</button><hr><button name="remove" value="u2">{{icon trash}}Take it out</button></div></details></div>
<ol class="sw-outline-list">
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move The words: a page somebody can read">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Article" data-sw-tip="Article">{{icon page 16}}</span><a class="sw-outline-name" href="#top" title="The words: a page somebody can read">The words: a page somebody can read</a><span class="sw-outline-len">7 min</span><span class="sw-outline-state">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for The words: a page somebody can read">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="4" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="4" data-sw-outline-move="down">{{icon arrow-down}}Move down</button></div></details></li>
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move A second page, and a way between them">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><a class="sw-outline-name" href="#top" title="A second page, and a way between them">A second page, and a way between them</a><span class="sw-outline-len">10 min</span><span class="sw-outline-state">Out</span><span class="sw-outline-lock sw-tip sw-tip-end" role="img" aria-label="Needs an account" data-sw-tip="Needs an account">{{icon lock 16}}</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for A second page, and a way between them">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="5" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="5" data-sw-outline-move="down">{{icon arrow-down}}Move down</button></div></details></li>
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move Pictures that do not slow it down">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><a class="sw-outline-name" href="#top" title="Pictures that do not slow it down">Pictures that do not slow it down</a><span class="sw-outline-len">8 min</span><span class="sw-outline-state">Out</span><span class="sw-outline-lock sw-tip sw-tip-end" role="img" aria-label="Needs an account" data-sw-tip="Needs an account">{{icon lock 16}}</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for Pictures that do not slow it down">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="6" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="6" data-sw-outline-move="down">{{icon arrow-down}}Move down</button></div></details></li>
</ol>
<p class="sw-outline-none">No lessons yet. Add the first one, or move one here.</p>
</section>
<p class="sw-outline-add"><button class="sw-btn sw-btn-sm" name="add" value="section">{{icon plus 16}}Add a section</button></p>
</form>
---
.sw-outline-fold | The fold | A tick box drawn as an arrow. Ticked, the group shows only its head | left
.sw-outline-title | The group's name | One line. What it holds is said beside it, small | top
.sw-outline-grip | The handle | Hold it and move the row. It is drawn only where the script is running | left
.sw-outline-row:last-child .sw-outline-kind | Its kind | An icon and never the word. The word is its tooltip, and its name for a screen reader | bottom
.sw-outline-name | Its name | One line. A name that runs on is cut short, and its title holds the whole of it | top
.sw-outline-len | How long | Minutes, in figures that line up | top
.sw-outline-row:last-child .sw-outline-state | Its state | One small word. Out, or Draft | bottom
.sw-outline-row:last-child .sw-outline-lock | The lock | Only on a row that needs an account. Its place is kept on the rows that do not | bottom
.sw-outline-row > .sw-menu | The menu | Move up, move down, and whatever else can be done to the row | right
.sw-outline-add | Add one | A group at the foot of the outline, and a row at the foot of its group: where the new one will land | left
:::

This is the list a person works on. A learner sees the lessons of the same course as [a course](/patterns/course/) draws them. The two are different parts on purpose, because one is read and the other is rearranged. The part saves nothing: it moves the rows on the page and tells the project, which keeps the order. It is shown in use on [Building a course](/patterns/course-builder/).

## Moving a row

Nothing jumps. A row that moves is seen to travel to its new place, and the rows it passes slide out of its way. Try it: the buttons over the outline do it for you, so the movement can be seen without a handle. The first two move the lesson "What a tag is for", one place at a time and on into the next group.

::: example column
<div class="ds-b-move">
<p class="sw-btns"><button class="sw-btn sw-btn-sm" type="button" data-sw-outline-move="up" aria-controls="mv-row">{{icon arrow-up 16}}Move up</button><button class="sw-btn sw-btn-sm" type="button" data-sw-outline-move="down" aria-controls="mv-row">{{icon arrow-down 16}}Move down</button><button class="sw-btn sw-btn-sm sw-btn-quiet" type="button" data-sw-move="shuffle" aria-controls="mv-list">{{icon repeat 16}}Shuffle Unit 2</button><button class="sw-btn sw-btn-sm sw-btn-quiet" type="button" data-sw-move="toggle" aria-controls="mv-out">{{icon minus 16}}Take one out, or put it back</button></p>
<form class="sw-outline ds-outline" data-sw-outline onsubmit="return false">
<section class="sw-outline-part" aria-label="Unit 1: One page">
<div class="sw-outline-head"><label class="sw-outline-fold"><input type="checkbox" name="folded" value="u1" aria-label="Fold Unit 1: One page">{{icon down 16}}</label><h3 class="sw-outline-title">Unit 1: One page</h3><span class="sw-outline-says">3 lessons, 26 min</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for Unit 1: One page">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="rename" value="u1">{{icon edit}}Change its name</button><button name="up" value="u1" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="u1" data-sw-outline-move="down">{{icon arrow-down}}Move down</button><hr><button name="remove" value="u1">{{icon trash}}Take it out</button></div></details></div>
<ol class="sw-outline-list">
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move An empty folder and one file">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><a class="sw-outline-name" href="#top" title="An empty folder and one file">An empty folder and one file</a><span class="sw-outline-len">6 min</span><span class="sw-outline-state">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for An empty folder and one file">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="1" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="1" data-sw-outline-move="down">{{icon arrow-down}}Move down</button></div></details></li>
<li class="sw-outline-row" id="mv-row"><button class="sw-outline-grip" type="button" aria-label="Move What a tag is for">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><a class="sw-outline-name" href="#top" title="What a tag is for">What a tag is for</a><span class="sw-outline-len">9 min</span><span class="sw-outline-state">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for What a tag is for">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="2" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="2" data-sw-outline-move="down">{{icon arrow-down}}Move down</button></div></details></li>
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move One stylesheet, twenty lines">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><a class="sw-outline-name" href="#top" title="One stylesheet, twenty lines">One stylesheet, twenty lines</a><span class="sw-outline-len">11 min</span><span class="sw-outline-state">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for One stylesheet, twenty lines">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="3" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="3" data-sw-outline-move="down">{{icon arrow-down}}Move down</button></div></details></li>
</ol>
<p class="sw-outline-none">No lessons yet. Add the first one, or move one here.</p>
<div class="sw-outline-add"><details class="sw-menu" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-quiet">{{icon plus 16}}Add a lesson{{icon down 14}}</summary><div class="sw-menu-panel"><button name="add" value="u1-video">{{icon play}}A video</button><button name="add" value="u1-article">{{icon page}}An article</button><button name="add" value="u1-questions">{{icon ask}}Questions</button></div></details></div>
</section>
<section class="sw-outline-part" aria-label="Unit 2: A site">
<div class="sw-outline-head"><label class="sw-outline-fold"><input type="checkbox" name="folded" value="u2" aria-label="Fold Unit 2: A site">{{icon down 16}}</label><h3 class="sw-outline-title">Unit 2: A site</h3><span class="sw-outline-says">3 lessons, 25 min</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for Unit 2: A site">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="rename" value="u2">{{icon edit}}Change its name</button><button name="up" value="u2" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="u2" data-sw-outline-move="down">{{icon arrow-down}}Move down</button><hr><button name="remove" value="u2">{{icon trash}}Take it out</button></div></details></div>
<ol class="sw-outline-list" id="mv-list">
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move The words: a page somebody can read">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Article" data-sw-tip="Article">{{icon page 16}}</span><a class="sw-outline-name" href="#top" title="The words: a page somebody can read">The words: a page somebody can read</a><span class="sw-outline-len">7 min</span><span class="sw-outline-state">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for The words: a page somebody can read">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="4" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="4" data-sw-outline-move="down">{{icon arrow-down}}Move down</button></div></details></li>
<li class="sw-outline-row" id="mv-out"><button class="sw-outline-grip" type="button" aria-label="Move A second page, and a way between them">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><a class="sw-outline-name" href="#top" title="A second page, and a way between them">A second page, and a way between them</a><span class="sw-outline-len">10 min</span><span class="sw-outline-state">Out</span><span class="sw-outline-lock sw-tip sw-tip-end" role="img" aria-label="Needs an account" data-sw-tip="Needs an account">{{icon lock 16}}</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for A second page, and a way between them">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="5" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="5" data-sw-outline-move="down">{{icon arrow-down}}Move down</button></div></details></li>
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move Pictures that do not slow it down">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><a class="sw-outline-name" href="#top" title="Pictures that do not slow it down">Pictures that do not slow it down</a><span class="sw-outline-len">8 min</span><span class="sw-outline-state">Out</span><span class="sw-outline-lock sw-tip sw-tip-end" role="img" aria-label="Needs an account" data-sw-tip="Needs an account">{{icon lock 16}}</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for Pictures that do not slow it down">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="6" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="6" data-sw-outline-move="down">{{icon arrow-down}}Move down</button></div></details></li>
</ol>
<p class="sw-outline-none">No lessons yet. Add the first one, or move one here.</p>
<div class="sw-outline-add"><details class="sw-menu" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-quiet">{{icon plus 16}}Add a lesson{{icon down 14}}</summary><div class="sw-menu-panel"><button name="add" value="u2-video">{{icon play}}A video</button><button name="add" value="u2-article">{{icon page}}An article</button><button name="add" value="u2-questions">{{icon ask}}Questions</button></div></details></div>
</section>
</form>
<p class="sw-small sw-quiet">Or drag a lesson by its handle. Or put the keyboard on a lesson, hold Alt, and press the up or the down arrow. Fold a group by its arrow, and what is under it comes up with it.</p>
</div>
:::

There are three ways to move a row, and each one does the same thing. A group moves the same way, from its head: Alt and an arrow, or its menu.

| With | Do this |
| --- | --- |
| The pointer, or a finger | Hold the handle and move the row. It can be let go in another group, or on a group that is empty. |
| The keyboard | With the keyboard anywhere in the row, hold Alt and press the up or the down arrow. At the edge of a group the row goes into the next one. |
| The row's menu | Move up, or Move down. These are the buttons that work with no script. |

While a row is held it is lifted a little off the page, the place it would land in stays open, and the rows beside it make room as the pointer goes. Let go, and it settles. Escape puts it back where it was taken from. A row that was just moved keeps a soft ground for a moment, so the eye can find it again.

After each move a line that only a screen reader gets says where the row is now: its name, its place, and the group it is in. With less motion asked for, every one of these is simply done: the row is in its new place and nothing travels. All of it is one helper, shown on [Moving things](/motion/moving/).

## Groups that fold, and a group with nothing in it

A group folds to its head, so a long course can be seen whole. A group with no rows says so in a line, and the line is the place to drop one. A new row is added at the foot of its group, and a new group at the foot of the outline.

::: example column
<form class="sw-outline ds-outline" data-sw-outline onsubmit="return false">
<section class="sw-outline-part" aria-label="Unit 1: One page">
<div class="sw-outline-head"><label class="sw-outline-fold"><input type="checkbox" name="folded" value="u1" aria-label="Fold Unit 1: One page" checked>{{icon down 16}}</label><h3 class="sw-outline-title">Unit 1: One page</h3><span class="sw-outline-says">3 lessons, 26 min</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for Unit 1: One page">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="rename" value="u1">{{icon edit}}Change its name</button><button name="up" value="u1" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="u1" data-sw-outline-move="down">{{icon arrow-down}}Move down</button><hr><button name="remove" value="u1">{{icon trash}}Take it out</button></div></details></div>
<ol class="sw-outline-list">
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move An empty folder and one file">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><a class="sw-outline-name" href="#top" title="An empty folder and one file">An empty folder and one file</a><span class="sw-outline-len">6 min</span><span class="sw-outline-state">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for An empty folder and one file">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="1" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="1" data-sw-outline-move="down">{{icon arrow-down}}Move down</button><hr><a href="#top">{{icon eye}}See it as a learner</a><button name="copy" value="1">{{icon copy}}Make a copy</button><button name="remove" value="1">{{icon trash}}Take it out</button></div></details></li>
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move What a tag is for">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><a class="sw-outline-name" href="#top" title="What a tag is for">What a tag is for</a><span class="sw-outline-len">9 min</span><span class="sw-outline-state">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for What a tag is for">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="2" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="2" data-sw-outline-move="down">{{icon arrow-down}}Move down</button><hr><a href="#top">{{icon eye}}See it as a learner</a><button name="copy" value="2">{{icon copy}}Make a copy</button><button name="remove" value="2">{{icon trash}}Take it out</button></div></details></li>
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move One stylesheet, twenty lines">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><a class="sw-outline-name" href="#top" title="One stylesheet, twenty lines">One stylesheet, twenty lines</a><span class="sw-outline-len">11 min</span><span class="sw-outline-state">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for One stylesheet, twenty lines">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="3" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="3" data-sw-outline-move="down">{{icon arrow-down}}Move down</button><hr><a href="#top">{{icon eye}}See it as a learner</a><button name="copy" value="3">{{icon copy}}Make a copy</button><button name="remove" value="3">{{icon trash}}Take it out</button></div></details></li>
</ol>
<p class="sw-outline-none">No lessons yet. Add the first one, or move one here.</p>
<div class="sw-outline-add"><details class="sw-menu" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-quiet">{{icon plus 16}}Add a lesson{{icon down 14}}</summary><div class="sw-menu-panel"><button name="add" value="u1-video">{{icon play}}A video</button><button name="add" value="u1-article">{{icon page}}An article</button><button name="add" value="u1-questions">{{icon ask}}Questions</button></div></details></div>
</section>
<section class="sw-outline-part" aria-label="Unit 2: A site">
<div class="sw-outline-head"><label class="sw-outline-fold"><input type="checkbox" name="folded" value="u2" aria-label="Fold Unit 2: A site">{{icon down 16}}</label><h3 class="sw-outline-title">Unit 2: A site</h3><span class="sw-outline-says">3 lessons, 25 min</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for Unit 2: A site">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="rename" value="u2">{{icon edit}}Change its name</button><button name="up" value="u2" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="u2" data-sw-outline-move="down">{{icon arrow-down}}Move down</button><hr><button name="remove" value="u2">{{icon trash}}Take it out</button></div></details></div>
<ol class="sw-outline-list">
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move The words: a page somebody can read">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Article" data-sw-tip="Article">{{icon page 16}}</span><a class="sw-outline-name" href="#top" title="The words: a page somebody can read">The words: a page somebody can read</a><span class="sw-outline-len">7 min</span><span class="sw-outline-state">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for The words: a page somebody can read">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="4" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="4" data-sw-outline-move="down">{{icon arrow-down}}Move down</button><hr><a href="#top">{{icon eye}}See it as a learner</a><button name="copy" value="4">{{icon copy}}Make a copy</button><button name="remove" value="4">{{icon trash}}Take it out</button></div></details></li>
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move A second page, and a way between them">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><a class="sw-outline-name" href="#top" title="A second page, and a way between them" aria-current="true">A second page, and a way between them</a><span class="sw-outline-len">10 min</span><span class="sw-outline-state">Out</span><span class="sw-outline-lock sw-tip sw-tip-end" role="img" aria-label="Needs an account" data-sw-tip="Needs an account">{{icon lock 16}}</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for A second page, and a way between them">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="5" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="5" data-sw-outline-move="down">{{icon arrow-down}}Move down</button><hr><a href="#top">{{icon eye}}See it as a learner</a><button name="copy" value="5">{{icon copy}}Make a copy</button><button name="remove" value="5">{{icon trash}}Take it out</button></div></details></li>
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move Pictures that do not slow it down">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><a class="sw-outline-name" href="#top" title="Pictures that do not slow it down">Pictures that do not slow it down</a><span class="sw-outline-len">8 min</span><span class="sw-outline-state">Out</span><span class="sw-outline-lock sw-tip sw-tip-end" role="img" aria-label="Needs an account" data-sw-tip="Needs an account">{{icon lock 16}}</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for Pictures that do not slow it down">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="6" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="6" data-sw-outline-move="down">{{icon arrow-down}}Move down</button><hr><a href="#top">{{icon eye}}See it as a learner</a><button name="copy" value="6">{{icon copy}}Make a copy</button><button name="remove" value="6">{{icon trash}}Take it out</button></div></details></li>
</ol>
<p class="sw-outline-none">No lessons yet. Add the first one, or move one here.</p>
<div class="sw-outline-add"><details class="sw-menu" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-quiet">{{icon plus 16}}Add a lesson{{icon down 14}}</summary><div class="sw-menu-panel"><button name="add" value="u2-video">{{icon play}}A video</button><button name="add" value="u2-article">{{icon page}}An article</button><button name="add" value="u2-questions">{{icon ask}}Questions</button></div></details></div>
</section>
<section class="sw-outline-part" aria-label="Unit 3: On the web">
<div class="sw-outline-head"><label class="sw-outline-fold"><input type="checkbox" name="folded" value="u3" aria-label="Fold Unit 3: On the web">{{icon down 16}}</label><h3 class="sw-outline-title">Unit 3: On the web</h3><span class="sw-outline-says">3 lessons, 24 min</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for Unit 3: On the web">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="rename" value="u3">{{icon edit}}Change its name</button><button name="up" value="u3" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="u3" data-sw-outline-move="down">{{icon arrow-down}}Move down</button><hr><button name="remove" value="u3">{{icon trash}}Take it out</button></div></details></div>
<ol class="sw-outline-list">
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move Putting it on the web">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><a class="sw-outline-name" href="#top" title="Putting it on the web">Putting it on the web</a><span class="sw-outline-len">12 min</span><span class="sw-outline-state">Out</span><span class="sw-outline-lock sw-tip sw-tip-end" role="img" aria-label="Needs an account" data-sw-tip="Needs an account">{{icon lock 16}}</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for Putting it on the web">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="7" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="7" data-sw-outline-move="down">{{icon arrow-down}}Move down</button><hr><a href="#top">{{icon eye}}See it as a learner</a><button name="copy" value="7">{{icon copy}}Make a copy</button><button name="remove" value="7">{{icon trash}}Take it out</button></div></details></li>
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move What to read next">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Article" data-sw-tip="Article">{{icon page 16}}</span><a class="sw-outline-name" href="#top" title="What to read next">What to read next</a><span class="sw-outline-len">9 min</span><span class="sw-outline-state">Out</span><span class="sw-outline-lock sw-tip sw-tip-end" role="img" aria-label="Needs an account" data-sw-tip="Needs an account">{{icon lock 16}}</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for What to read next">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="8" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="8" data-sw-outline-move="down">{{icon arrow-down}}Move down</button><hr><a href="#top">{{icon eye}}See it as a learner</a><button name="copy" value="8">{{icon copy}}Make a copy</button><button name="remove" value="8">{{icon trash}}Take it out</button></div></details></li>
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move Check what you know">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Questions" data-sw-tip="Questions">{{icon ask 16}}</span><a class="sw-outline-name" href="#top" title="Check what you know">Check what you know</a><span class="sw-outline-len">3 min</span><b class="sw-outline-state">Draft</b><span class="sw-outline-lock sw-tip sw-tip-end" role="img" aria-label="Needs an account" data-sw-tip="Needs an account">{{icon lock 16}}</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for Check what you know">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="9" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="9" data-sw-outline-move="down">{{icon arrow-down}}Move down</button><hr><a href="#top">{{icon eye}}See it as a learner</a><button name="copy" value="9">{{icon copy}}Make a copy</button><button name="remove" value="9">{{icon trash}}Take it out</button></div></details></li>
</ol>
<p class="sw-outline-none">No lessons yet. Add the first one, or move one here.</p>
<div class="sw-outline-add"><details class="sw-menu" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-quiet">{{icon plus 16}}Add a lesson{{icon down 14}}</summary><div class="sw-menu-panel"><button name="add" value="u3-video">{{icon play}}A video</button><button name="add" value="u3-article">{{icon page}}An article</button><button name="add" value="u3-questions">{{icon ask}}Questions</button></div></details></div>
</section>
<section class="sw-outline-part" aria-label="Unit 4: Going further">
<div class="sw-outline-head"><label class="sw-outline-fold"><input type="checkbox" name="folded" value="u4" aria-label="Fold Unit 4: Going further">{{icon down 16}}</label><h3 class="sw-outline-title">Unit 4: Going further</h3><span class="sw-outline-says">Nothing yet</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for Unit 4: Going further">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="rename" value="u4">{{icon edit}}Change its name</button><button name="up" value="u4" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="u4" data-sw-outline-move="down">{{icon arrow-down}}Move down</button><hr><button name="remove" value="u4">{{icon trash}}Take it out</button></div></details></div>
<ol class="sw-outline-list"></ol>
<p class="sw-outline-none">No lessons yet. Add the first one, or move one here.</p>
<div class="sw-outline-add"><details class="sw-menu" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-quiet">{{icon plus 16}}Add a lesson{{icon down 14}}</summary><div class="sw-menu-panel"><button name="add" value="u4-video">{{icon play}}A video</button><button name="add" value="u4-article">{{icon page}}An article</button><button name="add" value="u4-questions">{{icon ask}}Questions</button></div></details></div>
</section>
<p class="sw-outline-add"><button class="sw-btn sw-btn-sm" name="add" value="section">{{icon plus 16}}Add a section</button></p>
</form>
:::

- The row whose details are open somewhere else has `aria-current="true"` on its name. It keeps the soft ground and a heavier name, and a screen reader says it is the current one.
- **Draft** is the heavier of the two states, because it is the one that still needs something.
- The line for an empty group is always in the page. The stylesheet shows it only while the list has no rows, so nothing has to add or remove it.

## With no script

The handles are not drawn, because nothing would answer them. The menu's two buttons are real buttons in a real form: they send `up` or `down` with the row's number, the server changes the order, and the page comes back.

::: example column
<form class="sw-outline ds-outline" onsubmit="return false">
<section class="sw-outline-part" aria-label="Unit 1: One page">
<div class="sw-outline-head"><label class="sw-outline-fold"><input type="checkbox" name="folded" value="n1" aria-label="Fold Unit 1: One page">{{icon down 16}}</label><h3 class="sw-outline-title">Unit 1: One page</h3><span class="sw-outline-says">3 lessons, 26 min</span></div>
<ol class="sw-outline-list">
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move An empty folder and one file">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><a class="sw-outline-name" href="#top" title="An empty folder and one file">An empty folder and one file</a><span class="sw-outline-len">6 min</span><span class="sw-outline-state">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for An empty folder and one file">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="1">{{icon arrow-up}}Move up</button><button name="down" value="1">{{icon arrow-down}}Move down</button></div></details></li>
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move What a tag is for">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><a class="sw-outline-name" href="#top" title="What a tag is for">What a tag is for</a><span class="sw-outline-len">9 min</span><span class="sw-outline-state">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for What a tag is for">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="2">{{icon arrow-up}}Move up</button><button name="down" value="2">{{icon arrow-down}}Move down</button></div></details></li>
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move One stylesheet, twenty lines">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><a class="sw-outline-name" href="#top" title="One stylesheet, twenty lines">One stylesheet, twenty lines</a><span class="sw-outline-len">11 min</span><span class="sw-outline-state">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for One stylesheet, twenty lines">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="3">{{icon arrow-up}}Move up</button><button name="down" value="3">{{icon arrow-down}}Move down</button></div></details></li>
</ol>
<p class="sw-outline-none">No lessons yet. Add the first one, or move one here.</p>
</section>
</form>
:::

## In a narrow place

The outline answers to its own width, not the window's. Under 30rem the length goes, and the state and the lock move up beside the name. The name is still one line.

::: example
<form class="sw-outline ds-outline ds-outline-narrow" data-sw-outline onsubmit="return false">
<section class="sw-outline-part" aria-label="Unit 3: On the web">
<div class="sw-outline-head"><label class="sw-outline-fold"><input type="checkbox" name="folded" value="u3" aria-label="Fold Unit 3: On the web">{{icon down 16}}</label><h3 class="sw-outline-title">Unit 3: On the web</h3><span class="sw-outline-says">3 lessons, 24 min</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for Unit 3: On the web">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="rename" value="u3">{{icon edit}}Change its name</button><button name="up" value="u3" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="u3" data-sw-outline-move="down">{{icon arrow-down}}Move down</button><hr><button name="remove" value="u3">{{icon trash}}Take it out</button></div></details></div>
<ol class="sw-outline-list">
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move Putting it on the web">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><a class="sw-outline-name" href="#top" title="Putting it on the web">Putting it on the web</a><span class="sw-outline-len">12 min</span><span class="sw-outline-state">Out</span><span class="sw-outline-lock sw-tip sw-tip-end" role="img" aria-label="Needs an account" data-sw-tip="Needs an account">{{icon lock 16}}</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for Putting it on the web">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="7" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="7" data-sw-outline-move="down">{{icon arrow-down}}Move down</button></div></details></li>
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move What to read next">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Article" data-sw-tip="Article">{{icon page 16}}</span><a class="sw-outline-name" href="#top" title="What to read next">What to read next</a><span class="sw-outline-len">9 min</span><span class="sw-outline-state">Out</span><span class="sw-outline-lock sw-tip sw-tip-end" role="img" aria-label="Needs an account" data-sw-tip="Needs an account">{{icon lock 16}}</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for What to read next">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="8" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="8" data-sw-outline-move="down">{{icon arrow-down}}Move down</button></div></details></li>
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move Check what you know">{{icon grip 16}}</button><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Questions" data-sw-tip="Questions">{{icon ask 16}}</span><a class="sw-outline-name" href="#top" title="Check what you know">Check what you know</a><span class="sw-outline-len">3 min</span><b class="sw-outline-state">Draft</b><span class="sw-outline-lock sw-tip sw-tip-end" role="img" aria-label="Needs an account" data-sw-tip="Needs an account">{{icon lock 16}}</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for Check what you know">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="9" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="9" data-sw-outline-move="down">{{icon arrow-down}}Move down</button></div></details></li>
</ol>
<p class="sw-outline-none">No lessons yet. Add the first one, or move one here.</p>
<div class="sw-outline-add"><details class="sw-menu" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-quiet">{{icon plus 16}}Add a lesson{{icon down 14}}</summary><div class="sw-menu-panel"><button name="add" value="u3-video">{{icon play}}A video</button><button name="add" value="u3-article">{{icon page}}An article</button><button name="add" value="u3-questions">{{icon ask}}Questions</button></div></details></div>
</section>
</form>
:::

## Rows that are filled in

The same shape holds a question and its answers. Add `sw-outline-fill` to the list: each row is a mark for the right answer, a field, and a button that takes the row out. These rows move within their own question and never into another.

::: example column
<form class="sw-outline ds-outline" data-sw-outline onsubmit="return false">
<section class="sw-outline-part" aria-label="Question 1">
<div class="sw-outline-head"><label class="sw-outline-fold"><input type="checkbox" name="folded" value="q1" aria-label="Fold question 1">{{icon down 16}}</label><h3 class="sw-outline-title">Question 1</h3><span class="sw-outline-says">3 answers</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for question 1">{{icon more 16}}</summary><div class="sw-menu-panel"><button name="up" value="q1" data-sw-outline-move="up">{{icon arrow-up}}Move up</button><button name="down" value="q1" data-sw-outline-move="down">{{icon arrow-down}}Move down</button><hr><button name="remove" value="q1">{{icon trash}}Take it out</button></div></details></div>
<div class="sw-field"><label class="sw-label" for="ex-q1">The question</label><textarea class="sw-input" id="ex-q1" name="question-1" rows="2">Which file does a browser open first in a folder?</textarea></div>
<ol class="sw-outline-list sw-outline-fill" aria-label="Answers to question 1">
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move answer 1">{{icon grip 16}}</button><label class="sw-radio sw-tip sw-tip-start" data-sw-tip="The right answer"><input type="radio" name="right-1" value="1" checked><span class="sw-sr">Answer 1 is the right one</span></label><input class="sw-input" name="answer-1-1" value="index.html" aria-label="Answer 1"><button class="sw-btn sw-btn-icon sw-btn-quiet sw-tip sw-tip-end" name="remove" value="1-1" aria-label="Take answer 1 out" data-sw-tip="Take it out">{{icon trash 16}}</button></li>
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move answer 2">{{icon grip 16}}</button><label class="sw-radio sw-tip sw-tip-start" data-sw-tip="The right answer"><input type="radio" name="right-1" value="2"><span class="sw-sr">Answer 2 is the right one</span></label><input class="sw-input" name="answer-1-2" value="home.html" aria-label="Answer 2"><button class="sw-btn sw-btn-icon sw-btn-quiet sw-tip sw-tip-end" name="remove" value="1-2" aria-label="Take answer 2 out" data-sw-tip="Take it out">{{icon trash 16}}</button></li>
<li class="sw-outline-row"><button class="sw-outline-grip" type="button" aria-label="Move answer 3">{{icon grip 16}}</button><label class="sw-radio sw-tip sw-tip-start" data-sw-tip="The right answer"><input type="radio" name="right-1" value="3"><span class="sw-sr">Answer 3 is the right one</span></label><input class="sw-input" name="answer-1-3" value="The newest one" aria-label="Answer 3"><button class="sw-btn sw-btn-icon sw-btn-quiet sw-tip sw-tip-end" name="remove" value="1-3" aria-label="Take answer 3 out" data-sw-tip="Take it out">{{icon trash 16}}</button></li>
</ol>
<p class="sw-outline-none">No answers yet. A question needs two at least.</p>
<p class="sw-outline-add"><button class="sw-btn sw-btn-sm sw-btn-quiet" name="add-answer" value="q1">{{icon plus 16}}Add an answer</button></p>
</section>
</form>
:::

The right answer is marked with a radio button, so there is one and it is part of the form. It also reads a little heavier, so it is told apart by more than the mark. Use a tick box in its place where more than one answer may be right.

## Write it

```html
<form class="sw-outline" data-sw-outline method="post" action="/courses/a-website/order">
  <section class="sw-outline-part" aria-label="Unit 1: One page">
    <div class="sw-outline-head">
      <label class="sw-outline-fold"><input type="checkbox" name="folded" value="u1" aria-label="Fold Unit 1: One page">…icon…</label>
      <h3 class="sw-outline-title">Unit 1: One page</h3>
      <span class="sw-outline-says">3 lessons, 26 min</span>
      <details class="sw-menu sw-menu-end" data-sw-menu>…the group's menu…</details>
    </div>
    <ol class="sw-outline-list">
      <li class="sw-outline-row">
        <button class="sw-outline-grip" type="button" aria-label="Move What a tag is for">…icon…</button>
        <span class="sw-outline-kind sw-tip" role="img" aria-label="Video" data-sw-tip="Video">…icon…</span>
        <a class="sw-outline-name" href="/lessons/2" title="What a tag is for">What a tag is for</a>
        <span class="sw-outline-len">9 min</span>
        <span class="sw-outline-state">Out</span>
        <span class="sw-outline-lock sw-tip" role="img" aria-label="Needs an account" data-sw-tip="Needs an account">…icon…</span>
        <details class="sw-menu sw-menu-end" data-sw-menu>
          <summary class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet" aria-label="More for What a tag is for">…icon…</summary>
          <div class="sw-menu-panel">
            <button name="up" value="2" data-sw-outline-move="up">Move up</button>
            <button name="down" value="2" data-sw-outline-move="down">Move down</button>
          </div>
        </details>
      </li>
    </ol>
    <p class="sw-outline-none">No lessons yet. Add the first one, or move one here.</p>
    <div class="sw-outline-add">…add a lesson…</div>
  </section>
  <p class="sw-outline-add"><button class="sw-btn sw-btn-sm" name="add" value="section">Add a section</button></p>
</form>
```

| Class | What it is |
| --- | --- |
| `sw-outline` | The whole of it. A `<form>`, so that every button in it works with no script. |
| `sw-outline-part` | A group: its head, its list, the line for when it is empty, and the way to add one. |
| `sw-outline-head`, `sw-outline-fold`, `sw-outline-title`, `sw-outline-says` | The group's head: the arrow that folds it, its name, and a few small words about what it holds. |
| `sw-outline-list` | The rows of a group. An `<ol>`, because the order is the point. |
| `sw-outline-row` | A row. `aria-current="true"` on the name of the one that is picked. |
| `sw-outline-grip`, `sw-outline-kind`, `sw-outline-name`, `sw-outline-len`, `sw-outline-state`, `sw-outline-lock` | The pieces of a row. Each has a place of its own, so a row without one still lines up. A `<b>` for the state makes it the heavier one. |
| `sw-outline-none` | The line a group shows while it has no rows. |
| `sw-outline-add` | The way to add one more: in a group, or at the foot of the outline. |
| `sw-outline-fill` | On a list whose rows are filled in: a mark, a field and a button. |

## What the script adds, and what it leaves to you

- A row is moved by its handle, within its group or into another. It lifts, the place it would land in stays open, and the others make room.
- Alt with the up or the down arrow moves the row the keyboard is in. From a group's head it moves the group.
- A button with `data-sw-outline-move="up"` or `"down"` moves its row, or its group, without sending the form.
- The same button anywhere else on the page, with `aria-controls` naming a row or a group, moves that one.
- A group that folds or opens takes what is under it along, and does not snap.
- Each move is said in a line for a screen reader, and the keyboard stays where it was.

It saves nothing. Each move fires `sw-outline-move` on what moved, with the list it is now in and its place there in `detail.list` and `detail.index`. Listen for it and keep the order. Adding a row, taking one out and changing a name are ordinary buttons in the form, and are yours. So are the small words beside a group's name: the script does not count the rows again after a move.

A row that is added or taken out should not snap either. Make the change inside one call, and the rows under it slide while the new one fades in where it stands:

```js
// a row added
SwarnilSystem.outline.change(outline, () => list.append(row));
// a row taken out: it fades where it stood, the rest close up, and then it is hidden
SwarnilSystem.outline.change(outline, null, { out: [row] }).then(() => row.remove());
```

## Rules

::: do
<form class="sw-outline" onsubmit="return false" style="width:100%"><ol class="sw-outline-list"><li class="sw-outline-row"><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 16}}</span><span class="sw-outline-name">What a tag is for</span><span class="sw-outline-len">9 min</span><span class="sw-outline-state">Out</span></li><li class="sw-outline-row"><span class="sw-outline-kind sw-tip sw-tip-start" role="img" aria-label="Article" data-sw-tip="Article">{{icon page 16}}</span><span class="sw-outline-name">What to read next</span><span class="sw-outline-len">9 min</span><b class="sw-outline-state">Draft</b></li></ol></form>
---
An icon for the kind, with the word as its tooltip. The names start on one line and the eye can run down them.
:::

::: dont
<form class="sw-outline" onsubmit="return false" style="width:100%"><ol class="sw-outline-list"><li class="sw-outline-row"><span class="sw-outline-name">Video: What a tag is for</span><span class="sw-outline-len">9 min</span><span class="sw-outline-state">Out</span></li><li class="sw-outline-row"><span class="sw-outline-name">Article: What to read next</span><span class="sw-outline-len">9 min</span><b class="sw-outline-state">Draft</b></li></ol></form>
---
The kind written out before every name. The same word forty times, and the names no longer start together.
:::

- A name is one line. Give it a `title` with the whole of it, so that a name cut short can still be read.
- A handle is never the only way to move a row. The menu's two buttons are always there.
- The state is a word, not a colour and not a dot.
- A lock means one thing: this row needs an account. Do not use it for a draft.
- No numbers before the rows. The order is where they stand, and a number would have to change on every move.

## Accessibility

- The rows are an ordered list, and each group is a `<section>` with a name, so a screen reader can say how many rows a group has and step from group to group.
- The handle is a button with a name ("Move What a tag is for"). Alt and the arrows work from it, and from anything else in the row.
- A move by the pointer has two other ways beside it, the keys and the menu, so nothing here needs a drag.
- After a move, a `role="status"` line says the row's name, its new place and its group. The keyboard stays on the row that moved.
- The icon for a kind and the lock have `role="img"` and a name. The tooltip repeats the name and adds nothing.
- The arrow that folds a group is a tick box with a name, so it works with no script and says whether it is ticked.
- In a field, Alt and the arrows are left to the field.
