---
title: A course and a lesson
summary: A course is lessons in one order. Its page lists them at full width, and a lesson keeps that list down the left while you watch.
order: 90
icon: cap
css: lesson
---

A course is two kinds of page. The first says what the course is and lists its lessons. The second is one lesson, and it is where nearly all the time is spent. They share one part: the list of lessons, which looks the same on both.

A course has lessons and nothing between the course and the lesson. No sections, no modules, no chapters inside chapters. If a course needs sections, it is two courses.

## The course

The top is stacked, not cut into columns: the title, one line, then a row of facts, then the one button. Under it the lessons run the full width of the page, because the list is the page.

::: page "a course" 1120
<a class="sw-skip" href="#main">Skip to the page</a>
<header class="sw-bar"><div class="sw-wrap sw-bar-in"><a class="sw-mark" href="#" aria-label="swarnil, first page"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></a><nav class="sw-nav" aria-label="Main"><a href="#">{{icon play 16}}Videos</a><a href="#">{{icon pen 16}}Writing</a><a href="#" aria-current="true">{{icon cap 16}}Courses</a><a href="#">{{icon box 16}}Projects</a></nav><div class="sw-bar-end"><details class="sw-menu sw-menu-end sw-bar-menu" data-sw-menu><summary class="sw-bar-btn" aria-label="Menu">{{icon menu}}</summary><div class="sw-menu-panel"><a href="#">{{icon play}}Videos</a><a href="#">{{icon pen}}Writing</a><a href="#" aria-current="true">{{icon cap}}Courses</a><a href="#">{{icon box}}Projects</a></div></details></div></div></header>
<main id="main" class="sw-wrap">
<header class="sw-hero">
<nav class="sw-crumbs" aria-label="Where you are"><ol><li><a href="#">{{icon home 14}}Home</a></li><li><a href="#">Courses</a></li><li><span aria-current="page">A website from an empty folder</span></li></ol></nav>
<h1 class="sw-hero-title">A website from an empty folder</h1>
<p class="sw-hero-line">Eight short lessons that end with a small site of your own, on the web, that you understand every line of.</p>
<dl class="sw-facts sw-facts-over"><div><dt>{{icon list 14}}Lessons</dt><dd>8</dd></div><div><dt>{{icon clock 14}}Length</dt><dd>1 h 12 min</dd></div><div><dt>{{icon gauge 14}}Level</dt><dd>From nothing</dd></div><div><dt>{{icon open 14}}Open to all</dt><dd>The first three</dd></div></dl>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#">{{icon start 16}}Start with lesson 1</a><a class="sw-btn" href="#">{{icon enter 16}}Sign in for the rest</a></p>
</header>
<section class="sw-section sw-section-ruled">
<div class="sw-head"><h2 class="sw-head-title">Lessons</h2><span class="sw-head-says">In this order. Each one starts where the last one stopped.</span></div>
<ol class="sw-lessons">
<li><a href="#" data-done><span><b>An empty folder and one file</b><small>{{icon play 14}}Video · 6 min</small></span>{{icon check 16}}<span class="sw-sr">Done</span></a></li>
<li><a href="#" data-done><span><b>What a tag is for</b><small>{{icon play 14}}Video · 9 min</small></span>{{icon check 16}}<span class="sw-sr">Done</span></a></li>
<li><a href="#" aria-current="true"><span><b>One stylesheet, twenty lines</b><small>{{icon play 14}}Video · 11 min · You are here</small></span>{{icon right 16}}</a></li>
<li><a href="#"><span><b>The words: a page somebody can read</b><small>{{icon text 14}}Article · 7 min</small></span>{{icon right 16}}</a></li>
<li><span data-locked><span><b>A second page, and a way between them</b><small>{{icon play 14}}Video · 10 min · For members</small></span>{{icon lock 16}}</span></li>
<li><span data-locked><span><b>Pictures that do not slow it down</b><small>{{icon play 14}}Video · 8 min · For members</small></span>{{icon lock 16}}</span></li>
<li><span data-locked><span><b>Putting it on the web</b><small>{{icon play 14}}Video · 12 min · For members</small></span>{{icon lock 16}}</span></li>
<li><span data-locked><span><b>What to read next</b><small>{{icon text 14}}Article · 9 min · For members</small></span>{{icon lock 16}}</span></li>
</ol>
</section>
<section class="sw-section sw-section-ruled">
<div class="sw-grid-2">
<div class="sw-stack sw-stack-3"><h2 class="sw-h3">What you need first</h2><div class="sw-prose"><ul><li>A computer you can save a file on.</li><li>Any text editor. The one that came with it will do.</li><li>No earlier lesson, and nothing to install.</li></ul></div></div>
<div class="sw-stack sw-stack-3"><h2 class="sw-h3">What you will have at the end</h2><div class="sw-prose"><ul><li>Two pages and a stylesheet, written by hand.</li><li>An address on the web that opens them.</li><li>The habit of reading what a page is made of.</li></ul></div></div>
</div>
</section>
</main>
:::

What the course page holds, from the top:

1. **Breadcrumbs, the title, one line.** The line says what somebody will have at the end, not what the course "covers".
2. **A row of facts**: how many lessons, how long in all, who it is for, how much is open. Four at most.
3. **One button in ink**: start, or carry on from where you stopped. A second, plain one if part of the course is for members.
4. **The lessons**, numbered by the list itself, at the full width of the page.
5. **Two short lists**: what you need first, and what you will have at the end.

It has no sidebar. Everything a sidebar would hold is in the row of facts.

## A lesson in the list

Each line says four things, always in the same places.

| What | How it is said |
| --- | --- |
| Its place in the order | The number at the start. The list counts itself, so adding a lesson renumbers nothing. |
| Its kind | A small icon and a word: a play mark and "Video", a page of text and "Article". |
| Its length | Minutes, after the kind. |
| Its state | At the end of the line: a tick for done, a lock for one you cannot open yet. The one you are on has the soft ground and its number in ink. |

::: example column
<ol class="sw-lessons ds-fit-sm">
<li><a href="#a-lesson-in-the-list" data-done><span><b>An empty folder and one file</b><small>{{icon play 14}}Video · 6 min</small></span>{{icon check 16}}<span class="sw-sr">Done</span></a></li>
<li><a href="#a-lesson-in-the-list" aria-current="true"><span><b>One stylesheet, twenty lines</b><small>{{icon play 14}}Video · 11 min</small></span></a></li>
<li><a href="#a-lesson-in-the-list"><span><b>The words: a page somebody can read</b><small>{{icon text 14}}Article · 7 min</small></span></a></li>
<li><span data-locked><span><b>Putting it on the web</b><small>{{icon play 14}}Video · 12 min · For members</small></span>{{icon lock 16}}</span></li>
</ol>
:::

A locked lesson is not a link. It says "For members" in words, because a lock by itself does not say how to open it.

## The lesson

::: shape lesson

The list stays down the left, one window tall, and scrolls by itself when it is long. The lesson is on the right: where you are, the title, the video, the notes, and the next lesson at the foot. The page is wider than a post because the video wants the room.

::: page "a lesson" 900
<a class="sw-skip" href="#main">Skip to the lesson</a>
<header class="sw-bar"><div class="sw-wrap sw-wrap-wide sw-bar-in"><a class="sw-mark" href="#" aria-label="swarnil, first page"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></a><nav class="sw-nav" aria-label="Main"><a href="#">{{icon play 16}}Videos</a><a href="#">{{icon pen 16}}Writing</a><a href="#" aria-current="true">{{icon cap 16}}Courses</a><a href="#">{{icon box 16}}Projects</a></nav><div class="sw-bar-end"><details class="sw-menu sw-menu-end sw-bar-menu" data-sw-menu><summary class="sw-bar-btn" aria-label="Menu">{{icon menu}}</summary><div class="sw-menu-panel"><a href="#">{{icon play}}Videos</a><a href="#">{{icon pen}}Writing</a><a href="#" aria-current="true">{{icon cap}}Courses</a><a href="#">{{icon box}}Projects</a></div></details></div></div></header>
<div class="sw-lesson">
<main id="main" class="sw-lesson-main">
<div class="sw-topline"><nav class="sw-crumbs" aria-label="Where you are"><ol><li><a href="#">{{icon home 14}}Home</a></li><li><a href="#">Courses</a></li><li><a href="#">A website from an empty folder</a></li><li><span aria-current="page">Lesson 3</span></li></ol></nav><p class="sw-lesson-jump"><a class="sw-link-more" href="#lessons">{{icon list 14}}All lessons</a></p></div>
<div class="sw-stack sw-stack-2"><h1 class="sw-h1">One stylesheet, twenty lines</h1><p class="sw-lead">The page works. Now it should be pleasant to read, and twenty lines are enough.</p></div>
<div class="sw-player"><video src="/assets/owner/hero.mp4" poster="/assets/photos/desk-minimal.jpg" preload="none" playsinline muted controls></video><span class="sw-player-length">11:04</span></div>
<div class="sw-prose">
<h2>What to do</h2>
<p>Make a second file beside the first and call it <code>site.css</code>. Tell the page about it with one line in its head. Then write the rules in the video, one at a time, and look at the page after each.</p>
<p>Stop when the text is a comfortable width and has room round it. That is most of what a stylesheet is for.</p>
</div>
<nav class="sw-pager" aria-label="Lessons before and after"><a href="#" rel="prev"><small>Lesson 2</small><b>What a tag is for</b></a><a href="#" rel="next"><small>Lesson 4</small><b>The words: a page somebody can read</b></a></nav>
</main>
<nav class="sw-lesson-list" id="lessons" aria-label="Lessons in this course">
<div class="sw-lesson-of"><small>Course</small><b>A website from an empty folder</b>
<div class="sw-meter"><div class="sw-meter-top"><label class="sw-meter-name sw-sr" for="l-done">Lessons done</label><span class="sw-meter-says">2 of 8 done</span></div><progress id="l-done" value="2" max="8">2 of 8</progress></div>
</div>
<ol class="sw-lessons">
<li><a href="#" data-done><span><b>An empty folder and one file</b><small>{{icon play 14}}Video · 6 min</small></span>{{icon check 16}}<span class="sw-sr">Done</span></a></li>
<li><a href="#" data-done><span><b>What a tag is for</b><small>{{icon play 14}}Video · 9 min</small></span>{{icon check 16}}<span class="sw-sr">Done</span></a></li>
<li><a href="#" aria-current="page"><span><b>One stylesheet, twenty lines</b><small>{{icon play 14}}Video · 11 min</small></span></a></li>
<li><a href="#"><span><b>The words: a page somebody can read</b><small>{{icon text 14}}Article · 7 min</small></span></a></li>
<li><span data-locked><span><b>A second page, and a way between them</b><small>{{icon play 14}}Video · 10 min · For members</small></span>{{icon lock 16}}</span></li>
<li><span data-locked><span><b>Pictures that do not slow it down</b><small>{{icon play 14}}Video · 8 min · For members</small></span>{{icon lock 16}}</span></li>
<li><span data-locked><span><b>Putting it on the web</b><small>{{icon play 14}}Video · 12 min · For members</small></span>{{icon lock 16}}</span></li>
<li><span data-locked><span><b>What to read next</b><small>{{icon text 14}}Article · 9 min · For members</small></span>{{icon lock 16}}</span></li>
</ol>
</nav>
</div>
:::

Four things make a lesson page what it is.

- **The list is always there.** Somebody half way through a course wants to know how far they have come and what is next without leaving the lesson. Above the list is the course's name and how much of it is done.
- **The video is first and wide.** Above it only where you are and the title. Notes go under it, on the reading measure.
- **The next lesson is at the foot**, as the [pager](/components/pager/): the one before on the left, the one after on the right.
- **No sidebar on the right.** A lesson has the list on one side and nothing on the other. No adverts in a lesson.

::: do
Lessons numbered one to eight in a single list, each with its kind, its length and its state.
:::
::: dont
"Module 2, Section 3, Lesson 4" in a tree that opens and closes, with a progress ring beside every branch.
:::

## An article in a course

A lesson that is words and not a video has the same shape with the player left out. The title, then the text on its measure, then the pager. The list beside it does not change.

## On a phone

On the course page nothing moves: it is one column already, and the facts wrap two to a line.

In a lesson, the lesson comes first and the list of lessons is under it, after the pager. A link at the top, "All lessons", jumps down to it. The list is never hidden behind a button: on a phone it is simply further down. Press **Phone** on the frame above.

## Related

- [Player](/components/player/), [Pager](/components/pager/) and [Progress](/components/progress/): the parts a lesson uses.
- [Navigation](/patterns/navigation/): breadcrumbs, and the line they share with a link.
- [States](/patterns/states/): what a locked lesson shows somebody who is signed out.
- [A video](/patterns/video/): a video that is not part of a course.
