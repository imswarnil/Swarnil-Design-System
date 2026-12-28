---
title: People
summary: What a site shows once somebody has signed in, and what they leave behind. A face and its menu, a page of their own, a profile, comments, a guestbook board and a podium.
order: 170
icon: users
---

A site with accounts has two kinds of page about people. One is private: the reader's own face in the bar, their own page, their profile. The other is public: what they wrote under a post, the note they left in the guestbook, their place on a board.

The same few parts build all of it: the [face](/components/face/), the [menu](/components/menu/), the [form](/components/form/), the [comment](/components/comment/), and two that this page adds, the board and the podium.

Everybody on this page is made up, and so is everything they say.

## Signed in: a face and its menu

When somebody is signed in, "Sign in" at the end of the bar becomes their face. Pressing it opens a short menu: who they are, their page, their profile, and the way out.

::: example column tall
<div>
<details class="sw-menu" data-sw-menu open>
<summary class="sw-bar-btn" aria-label="Your account, A. Reader"><span class="sw-face sw-face-sm" aria-hidden="true">A</span></summary>
<div class="sw-menu-panel">
<a href="#signed-in-a-face-and-its-menu"><span class="sw-face sw-face-sm" aria-hidden="true">A</span><span>A. Reader<small>Signed in</small></span></a>
<hr>
<a href="#signed-in-a-face-and-its-menu">{{icon gauge}}Your page</a>
<a href="#signed-in-a-face-and-its-menu">{{icon edit}}Profile</a>
<hr>
<button type="button">{{icon leave}}Sign out</button>
</div>
</details>
</div>
:::

- The face is the person's picture, or the first letter of their name when there is none. It is a square with the system's corners, never a circle.
- The first line of the menu says who is signed in. On a shared computer that matters.
- "Sign out" is last, under a rule, and it is a button because it does something.
- A picture a member uploads is not shown to anybody else until the site's owner has let it through. Until then others see the letter.

## Their own page

The page a member lands on after signing in. It is not a dashboard of charts. It answers four questions: who am I here, where did I stop, what did I write, and what am I told about.

::: page "your page" 1180
<a class="sw-skip" href="#main">Skip to the page</a>
<header class="sw-bar"><div class="sw-wrap sw-bar-in"><a class="sw-mark" href="#" aria-label="swarnil, first page"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></a><nav class="sw-nav" aria-label="Main"><a href="#">{{icon play 16}}Videos</a><a href="#">{{icon pen 16}}Writing</a><a href="#">{{icon cap 16}}Courses</a><a href="#">{{icon box 16}}Projects</a></nav><div class="sw-bar-end"><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-bar-btn" aria-label="Your account, A. Reader"><span class="sw-face sw-face-sm" aria-hidden="true">A</span></summary><div class="sw-menu-panel"><a href="#" aria-current="page">{{icon gauge}}Your page</a><a href="#">{{icon edit}}Profile</a><hr><button type="button">{{icon leave}}Sign out</button></div></details><details class="sw-menu sw-menu-end sw-bar-menu" data-sw-menu><summary class="sw-bar-btn" aria-label="Menu">{{icon menu}}</summary><div class="sw-menu-panel"><a href="#">{{icon play}}Videos</a><a href="#">{{icon pen}}Writing</a><a href="#">{{icon cap}}Courses</a><a href="#">{{icon box}}Projects</a></div></details></div></div></header>
<main id="main" class="sw-wrap sw-section sw-stack sw-stack-7">
<header class="sw-stack sw-stack-4">
<nav class="sw-crumbs" aria-label="Where you are"><ol><li><a href="#">{{icon home 14}}Home</a></li><li><span aria-current="page">Your page</span></li></ol></nav>
<div class="sw-cluster sw-cluster-5 sw-between">
<div class="sw-cluster sw-cluster-4"><span class="sw-face sw-face-lg" aria-hidden="true">A</span><div><h1 class="sw-h1">Hello, A.</h1><p class="sw-quiet">A free account, made in March.</p></div></div>
<p class="sw-btns"><a class="sw-btn" href="#">{{icon edit 16}}Edit your profile</a><button class="sw-btn sw-btn-quiet" type="button">{{icon leave 16}}Sign out</button></p>
</div>
</header>
<dl class="sw-stats sw-stats-ruled">
<div class="sw-stat"><dt class="sw-stat-label">Lessons done</dt><dd class="sw-stat-num">2 of 8</dd></div>
<div class="sw-stat"><dt class="sw-stat-label">Comments</dt><dd class="sw-stat-num">3</dd></div>
<div class="sw-stat"><dt class="sw-stat-label">Notes in the guestbook</dt><dd class="sw-stat-num">1</dd></div>
<div class="sw-stat"><dt class="sw-stat-label">Plan</dt><dd class="sw-stat-num">Free</dd></div>
</dl>
<div class="sw-grid-2">
<section class="sw-stack sw-stack-4">
<div class="sw-head sw-head-sm"><h2 class="sw-head-title">Where you stopped</h2></div>
<div class="sw-meter"><div class="sw-meter-top"><label class="sw-meter-name" for="you-course">A website from an empty folder</label><span class="sw-meter-says">2 of 8</span></div><progress id="you-course" value="2" max="8">2 of 8</progress></div>
<ul class="sw-rows sw-rows-tight">
<li><a class="sw-row" href="#"><span class="sw-tile sw-tile-sm">{{icon play 16}}</span><span class="sw-row-text"><span class="sw-row-name">One stylesheet, twenty lines</span><span class="sw-row-line">Lesson 3 · 11 min</span></span><span class="sw-row-end">Carry on{{icon right 16}}</span></a></li>
<li><a class="sw-row" href="#"><span class="sw-tile sw-tile-sm">{{icon text 16}}</span><span class="sw-row-text"><span class="sw-row-name">The words: a page somebody can read</span><span class="sw-row-line">Lesson 4 · 7 min</span></span><span class="sw-row-end">Next</span></a></li>
</ul>
</section>
<section class="sw-stack sw-stack-4">
<div class="sw-head sw-head-sm"><h2 class="sw-head-title">What you wrote</h2><a class="sw-more" href="#">All of it{{icon right 16}}</a></div>
<ul class="sw-rows sw-rows-tight">
<li><a class="sw-row" href="#"><span class="sw-tile sw-tile-sm">{{icon talk 16}}</span><span class="sw-row-text"><span class="sw-row-name">"Which question was it?"</span><span class="sw-row-line">Under A flat in two weeks</span></span><span class="sw-row-end">13 Nov</span></a></li>
<li><a class="sw-row" href="#"><span class="sw-tile sw-tile-sm">{{icon book 16}}</span><span class="sw-row-text"><span class="sw-row-name">"Found the site through a short about canals."</span><span class="sw-row-line">In the guestbook</span></span><span class="sw-row-end">2 Nov</span></a></li>
<li><a class="sw-row" href="#"><span class="sw-tile sw-tile-sm">{{icon talk 16}}</span><span class="sw-row-text"><span class="sw-row-name">"The stand is two pieces of card?"</span><span class="sw-row-line">Under A desk that fits in a bag · Waiting to be let through</span></span><span class="sw-row-end">1 Nov</span></a></li>
</ul>
</section>
</div>
<section class="sw-stack sw-stack-4">
<div class="sw-head sw-head-sm"><h2 class="sw-head-title">What you are told about</h2><span class="sw-head-says">Each one takes effect as you press it</span></div>
<div class="sw-stack sw-stack-1">
<label class="sw-switch sw-switch-end"><input type="checkbox" role="switch" checked><span>The letter<small>One email a month, when there is something worth sending</small></span></label>
<label class="sw-switch sw-switch-end"><input type="checkbox" role="switch" checked><span>Answers to what you wrote<small>An email when somebody replies to a comment of yours</small></span></label>
<label class="sw-switch sw-switch-end"><input type="checkbox" role="switch"><span>New lessons<small>An email when a course you started gets another lesson</small></span></label>
</div>
</section>
<section class="sw-stack sw-stack-3">
<div class="sw-head sw-head-sm"><h2 class="sw-head-title">Your account</h2></div>
<p class="sw-quiet">There is one kind of account and it is free. It opens comments, the guestbook and the lessons for members.</p>
<p class="sw-btns"><button class="sw-btn sw-btn-sm" type="button">{{icon download 16}}Everything kept about you</button><button class="sw-btn sw-btn-sm sw-btn-quiet" type="button">{{icon trash 16}}Forget my account</button></p>
</section>
</main>
<footer class="sw-foot"><div class="sw-wrap"><div class="sw-foot-end"><span class="sw-mark sw-mark-sm"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span><span class="sw-cluster sw-cluster-4"><a href="#">Privacy</a><a href="#">Terms</a></span></div></div></footer>
:::

- **A greeting, not a title.** The face, "Hello" and the name, and one line that says what kind of account this is.
- **Four numbers at most**, and only ones that are about this person and true: lessons done, comments, notes. Never a score.
- **Where you stopped**, with one press to carry on.
- **What you wrote**, each line saying where it is. Something still waiting to be let through says so.
- **What you are told about**, as [switches](/components/switch/), because each takes effect at once.
- **The way out of everything**: a copy of what is kept, and forgetting the account. Forgetting asks once, in a [dialog](/components/dialog/).

It has no sidebar, no adverts and no share row. It is somebody's own page.

## A profile

What a member can say about themselves is small: a picture, a name, one line, and where else to find them. It is a [form](/patterns/forms/) like any other, and it answers in one plain line.

::: example column
<form class="sw-form ds-fit" method="dialog">
<div class="sw-cluster sw-cluster-4"><span class="sw-face sw-face-lg" aria-hidden="true">A</span><div class="sw-field"><label class="sw-label" for="p-pic">Your picture <small>Optional</small></label><input class="sw-file" id="p-pic" type="file" accept="image/*" aria-describedby="p-pic-help"><p class="sw-help" id="p-pic-help">Square works best. Others see it once it has been looked at.</p></div></div>
<div class="sw-field"><label class="sw-label" for="p-name">Your name</label><input class="sw-input" id="p-name" type="text" autocomplete="name" value="A. Reader"></div>
<div class="sw-field"><label class="sw-label" for="p-line">One line about you <small>Optional</small></label><input class="sw-input" id="p-line" type="text" placeholder="Shown beside what you write" maxlength="120"></div>
<div class="sw-form-row">
<div class="sw-field"><label class="sw-label" for="p-ig">Instagram <small>Optional</small></label><span class="sw-input-with">{{brand instagram}}<input class="sw-input" id="p-ig" type="text" placeholder="yourname"></span></div>
<div class="sw-field"><label class="sw-label" for="p-web">Your site <small>Optional</small></label><span class="sw-input-with">{{icon globe}}<input class="sw-input" id="p-web" type="url" placeholder="example.com"></span></div>
</div>
<div class="sw-form-end"><button class="sw-btn sw-btn-ink" type="submit">Save</button><p class="sw-form-note">Your email address is never shown.</p></div>
</form>
:::

Only the name is needed. Everything else is marked "Optional" in words, and an empty optional field shows nothing on the public side: no grey placeholder face, no "No bio yet".

## Comments

What readers wrote back, under a post, a video or a lesson. A list, newest first, with no boxes: a face, a name, when, the words, and a way to answer. An answer sits one step in, and an answer to an answer goes no further.

::: example column
<div class="sw-stack ds-fit-md">
<div class="sw-head sw-head-sm">{{icon talk}}<h2 class="sw-head-title">Comments</h2><span class="sw-count">3</span></div>
<ul class="sw-comments">
<li class="sw-comment"><span class="sw-face" aria-hidden="true">N</span><div><p class="sw-comment-who"><b>N. Okafor</b><time datetime="2026-11-14">14 Nov</time></p><div class="sw-comment-says"><p>The part about asking the same question at every viewing is the one I will use. We are looking next month.</p></div><p class="sw-comment-acts"><button class="sw-btn sw-btn-quiet sw-btn-sm" type="button">{{icon talk 16}}Reply</button></p>
<ul class="sw-comments"><li class="sw-comment"><span class="sw-face sw-face-sm" aria-hidden="true">A</span><div><p class="sw-comment-who"><b>A. Reader</b><small>Wrote the post</small><time datetime="2026-11-14">14 Nov</time></p><div class="sw-comment-says"><p>Ask it last, when they have stopped selling.</p></div></div></li></ul>
</div></li>
<li class="sw-comment" data-held><span class="sw-face" aria-hidden="true">M</span><div><p class="sw-comment-who"><b>M. Walker</b><small>Only you can see this until it is let through</small></p><div class="sw-comment-says"><p>Which question was it?</p></div></div></li>
</ul>
<p class="sw-cluster sw-cluster-4"><span class="sw-quiet">Sign in to leave a comment.</span><a class="sw-btn sw-btn-sm" href="/patterns/forms/">{{icon enter 16}}Sign in</a></p>
</div>
:::

- **Signed out**, the place of the form is one line and a button. Not a dead form.
- **Signed in**, it is one text field and one button, with the member's face beside it.
- **A comment that is waiting** is shown, faintly, to the person who wrote it and to nobody else, and it says so.
- **The author's answers** say "Wrote the post" in small print. No badge and no colour.
- **No votes, no stars, no counts of likes.** A comment is something somebody said.

## A guestbook board

A guestbook is where a visitor leaves one line, with a picture if they like. Here it is a board: notes pinned up on a ground that is wider and taller than its frame, so you move about on it. It scrolls both ways by touch and by wheel, and by the arrow keys once the keyboard is on it.

The notes are not in tidy rows, on purpose. A wall of notes that lines up is a table.

::: example flush
<div class="sw-board-frame ds-fit ds-fit-pad">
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

- **The page's top is one line.** The title, a sentence beside it, and the button "Sign it" at the end. The board has to be in view when the page opens, so nothing tall goes above it.
- **A note is a small sheet in the page's colour** with a hairline round it: a picture if there is one, the words, then a face, a name and the day. No shadow.
- **One note may be dark**, and it means something: it is pinned, and it says "Pinned".
- **The same notes read as a list.** The switch above the board turns it into rows with no script at all, for anybody who would sooner read down a page than move about on a wall. A screen reader gets the notes in order either way.
- **A picture, a GIF or a short video** sent with a note is shown to nobody but its sender until it has been looked at.

::: do
A short top, the board in view at once, notes hanging a little off the grid, and a switch that makes it a list.
:::
::: dont
A tall hero that pushes the board below the fold, notes in perfect columns, and a board that only works by dragging with a mouse.
:::

### Its whole page

::: page "a guestbook" 900
<a class="sw-skip" href="#main">Skip to the page</a>
<header class="sw-bar"><div class="sw-wrap sw-bar-in"><a class="sw-mark" href="#" aria-label="swarnil, first page"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></a><nav class="sw-nav" aria-label="Main"><a href="#">{{icon play 16}}Videos</a><a href="#">{{icon pen 16}}Writing</a><a href="#">{{icon cap 16}}Courses</a><a href="#" aria-current="true">{{icon book 16}}Guestbook</a></nav><div class="sw-bar-end"><details class="sw-menu sw-menu-end sw-bar-menu" data-sw-menu><summary class="sw-bar-btn" aria-label="Menu">{{icon menu}}</summary><div class="sw-menu-panel"><a href="#">{{icon play}}Videos</a><a href="#">{{icon pen}}Writing</a><a href="#">{{icon cap}}Courses</a><a href="#" aria-current="true">{{icon book}}Guestbook</a></div></details></div></div></header>
<main id="main" class="sw-wrap sw-section sw-stack sw-stack-7">
<div class="sw-board-frame sw-stack sw-stack-4">
<nav class="sw-crumbs" aria-label="Where you are"><ol><li><a href="#">{{icon home 14}}Home</a></li><li><span aria-current="page">Guestbook</span></li></ol></nav>
<div class="sw-cluster sw-cluster-5 sw-between"><div class="sw-cluster sw-cluster-4"><h1 class="sw-h1">Guestbook</h1><p class="sw-quiet">Leave a line. A picture is welcome.</p></div><a class="sw-btn sw-btn-ink" href="#">{{icon pen 16}}Sign it</a></div>
<div class="sw-board-bar"><span><b class="sw-strong">On the wall</b> · 6 notes<span class="sw-board-hint"> · Scroll it either way, or use the arrow keys</span></span><label class="sw-switch"><input type="checkbox" role="switch" data-sw-board-list><span>Read as a list</span></label></div>
<div class="sw-board" tabindex="0" role="region" aria-label="Notes people left">
<ul class="sw-board-in">
<li class="sw-board-note"><img src="/assets/photos/desk-cafe.jpg" alt="A laptop on a cafe table" width="1600" height="1067" loading="lazy"><p class="sw-board-says">Hello from the south. Found the site through a short about canals.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">I</span><b>I. Santos</b><time datetime="2026-12-20">20 Dec</time></p></li>
<li class="sw-board-note sw-flip"><p class="sw-board-says">Thank you all for these. I read every one, usually twice.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">A</span><b>A. Reader</b><small>{{icon pin 14}}Pinned</small></p></li>
<li class="sw-board-note"><p class="sw-board-says">The one rule about triggers ended an argument on my team. We kept the handler.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">T</span><b>T. Novak</b><time datetime="2026-12-14">14 Dec</time></p></li>
<li class="sw-board-note"><img src="/assets/photos/canal-evening.jpg" alt="A canal at dusk with lights on the water" width="1600" height="1067" loading="lazy"><p class="sw-board-says">Read the piece on the first winter twice, then opened a spreadsheet of my own.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">M</span><b>M. Walker</b><time datetime="2026-12-09">9 Dec</time></p></li>
<li class="sw-board-note"><p class="sw-board-says">No web font and it still looks like somebody chose it. Noted.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">J</span><b>J. Lindqvist</b><time datetime="2026-11-30">30 Nov</time></p></li>
<li class="sw-board-note"><p class="sw-board-says">From two streets away. The canal at that hour is the right call.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">B</span><b>B. Kovacs</b><time datetime="2026-11-08">8 Nov</time></p></li>
</ul>
</div>
</div>
<section class="sw-stack">
<div class="sw-head"><h2 class="sw-head-title">Regulars</h2><span class="sw-head-says">By notes left this year</span></div>
<ol class="sw-podium">
<li><p class="sw-podium-who"><span class="sw-face" aria-hidden="true">M</span>M. Walker</p><p class="sw-podium-says">"Read the piece on the first winter twice, then opened a spreadsheet of my own."</p><p class="sw-podium-step"><b>1</b><span>9 notes<small>Since February</small></span></p></li>
<li><p class="sw-podium-who"><span class="sw-face" aria-hidden="true">I</span>I. Santos</p><p class="sw-podium-says">"Hello from the south."</p><p class="sw-podium-step"><b>2</b><span>6 notes<small>Since May</small></span></p></li>
<li><p class="sw-podium-who"><span class="sw-face" aria-hidden="true">T</span>T. Novak</p><p class="sw-podium-says">"We kept the handler."</p><p class="sw-podium-step"><b>3</b><span>4 notes<small>Since August</small></span></p></li>
</ol>
</section>
</main>
<footer class="sw-foot"><div class="sw-wrap"><div class="sw-foot-end"><span class="sw-mark sw-mark-sm"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span><span class="sw-cluster sw-cluster-4"><a href="#">Privacy</a><a href="#">Terms</a></span></div></div></footer>
:::

## A podium

The first three of anything that is counted. First stands in the middle and highest, on ink. Second and third stand either side on the soft ground. Each place shows the person, what they are there for, and the number that put them there.

::: example column
<ol class="sw-podium ds-fit-lg">
<li><p class="sw-podium-who"><span class="sw-face" aria-hidden="true">M</span>M. Walker</p><p class="sw-podium-says">Finished every lesson the week it came out.</p><p class="sw-podium-step"><b>1</b><span>8 lessons<small>In 6 days</small></span></p></li>
<li><p class="sw-podium-who"><span class="sw-face" aria-hidden="true">I</span>I. Santos</p><p class="sw-podium-says">Asked the question the next lesson answers.</p><p class="sw-podium-step"><b>2</b><span>8 lessons<small>In 11 days</small></span></p></li>
<li><p class="sw-podium-who"><span class="sw-face" aria-hidden="true">T</span>T. Novak</p><p class="sw-podium-says">Sent a picture of the finished page.</p><p class="sw-podium-step"><b>3</b><span>7 lessons<small>So far</small></span></p></li>
</ol>
:::

- It is written first, second, third, and reads that way aloud. Only the picture puts second on the left.
- Say what is counted and since when, above it. A podium with no rule is a favourites list.
- Count something a person did: notes left, lessons finished. If the count is money somebody gave, the site's owner writes each amount by hand and the page says so plainly, because nothing on these pages takes a payment.
- Whoever stands on it chose to be seen. A member whose profile is private is not shown.
- After the third, the rest are plain [rows](/components/rows/) with their number first.

::: do
Three places with the first highest, the rule for counting said above them, and the rest as numbered rows.
:::
::: dont
Medals, crowns, confetti, or a ranking of people who never asked to be ranked.
:::

## On a phone

The face stays at the end of the bar, beside the menu that holds the places. A member's own page is one column: the greeting, the numbers two to a line, then each section in turn. Comments lose nothing. The board is as wide as the screen and moves under a thumb. The podium stands its three places one under another in the order first, second, third, with the steps the same height. Press **Phone** on either frame above.

## Related

- [Face](/components/face/), [Menu](/components/menu/), [Comment](/components/comment/) and [Stat](/components/stat/): the parts.
- [Forms](/patterns/forms/): signing in, and how a profile answers when it is saved.
- [States](/patterns/states/): what a signed-out reader sees where a form would be.
- [Switch](/components/switch/): for what takes effect at once.
