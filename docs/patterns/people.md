---
title: People
summary: What readers leave behind and where it shows. A guestbook as a board of notes, comments under a post, and a podium for the people who support the site.
group: People
order: 61
icon: users
---

::: page "a guestbook" 940
{{skip}}
{{bar Guestbook}}
<main id="main" class="sw-wrap sw-section sw-stack sw-stack-6">
<div class="sw-board-frame sw-stack sw-stack-4">
{{crumbs Home / Guestbook}}
<div class="sw-cluster sw-cluster-5 sw-between"><div class="sw-cluster sw-cluster-4"><h1 class="sw-h1">Guestbook</h1><p class="sw-quiet">Leave a line. A picture is welcome.</p></div><a class="sw-btn sw-btn-ink" href="#main">{{icon pen 16}}Sign it</a></div>
<div class="sw-board-bar"><span><b class="sw-strong">On the wall</b> · 10 notes<span class="sw-board-hint"> · {{icon move 14}}Hold and drag to move it</span></span><label class="sw-switch"><input type="checkbox" role="switch" data-sw-board-list><span>Read as a list</span></label></div>
<div class="sw-board" tabindex="0" role="region" aria-label="Notes people left">
<ul class="sw-board-in">
<li class="sw-board-note"><img src="/assets/photos/desk-cafe.jpg" alt="A laptop on a cafe table" width="1600" height="1067" loading="lazy"><p class="sw-board-says">Hello from the south. Found the site through a short about canals.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">I</span><b>I. Santos</b><time datetime="2026-12-20">20 Dec</time></p></li>
<li class="sw-board-note sw-flip"><p class="sw-board-says">Thank you all for these. I read every one, usually twice.</p><p class="sw-board-who"><span class="sw-face sw-face-sm"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><b>Swarnil</b><small>{{icon pin 14}}Pinned</small></p></li>
<li class="sw-board-note"><p class="sw-board-says">The one rule about triggers ended an argument on my team. We kept the handler.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">T</span><b>T. Novak</b><time datetime="2026-12-14">14 Dec</time></p></li>
<li class="sw-board-note"><img src="/assets/photos/canal-evening.jpg" alt="A canal at dusk with lights on the water" width="1600" height="1067" loading="lazy"><p class="sw-board-says">Read the piece on the first winter twice, then opened a spreadsheet of my own.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">M</span><b>M. Walker</b><time datetime="2026-12-09">9 Dec</time></p></li>
<li class="sw-board-note"><p class="sw-board-says">No web font and it still looks like somebody chose it. Noted.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">J</span><b>J. Lindqvist</b><time datetime="2026-11-30">30 Nov</time></p></li>
<li class="sw-board-note"><p class="sw-board-says">From two streets away. The canal at that hour is the right call.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">B</span><b>B. Kovacs</b><time datetime="2026-11-08">8 Nov</time></p></li>
<li class="sw-board-note"><img src="/assets/photos/coffee-brew.jpg" alt="Coffee dripping through a paper filter" width="1600" height="1067" loading="lazy"><p class="sw-board-says">Stopped by after the coast post. Leaving a note for the road.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">K</span><b>K. Mori</b><time datetime="2026-11-02">2 Nov</time></p></li>
<li class="sw-board-note"><p class="sw-board-says">Greetings from far away. The lesson about one stylesheet sent me here.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">N</span><b>N. Okafor</b><time datetime="2026-10-26">26 Oct</time></p></li>
<li class="sw-board-note"><p class="sw-board-says">Built the desk stand from two pieces of card. It holds.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">R</span><b>R. Haddad</b><time datetime="2026-10-19">19 Oct</time></p></li>
<li class="sw-board-note"><img src="/assets/photos/harbour-boat.jpg" alt="A small boat tied up in a harbour" width="1600" height="1067" loading="lazy"><p class="sw-board-says">Took the boat you took. Twenty five minutes, as written.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">E</span><b>E. Brandt</b><time datetime="2026-10-11">11 Oct</time></p></li>
</ul>
<div class="sw-board-tools" role="group" aria-label="Zoom and full screen">
<button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon sw-tip" type="button" data-sw-board="out" aria-label="Zoom out" data-sw-tip="Zoom out">{{icon zoomout 16}}</button>
<button class="sw-btn sw-btn-sm sw-btn-quiet sw-board-level sw-tip" type="button" data-sw-board="reset" data-sw-tip="Back to 100%"><span data-sw-board-level>100%</span><span class="sw-sr">, back to 100%</span></button>
<button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon sw-tip" type="button" data-sw-board="in" aria-label="Zoom in" data-sw-tip="Zoom in">{{icon zoomin 16}}</button>
<button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon sw-tip sw-tip-end" type="button" data-sw-board="full" aria-pressed="false" aria-label="Fill the screen" data-sw-tip="Fill the screen" data-sw-alt="Leave full screen">{{icon full 16}}{{icon unfull 16}}</button>
</div>
</div>
</div>
{{share}}
</main>
{{foot short}}
:::

Everybody on this page is made up, and so is everything they say.

## What the guestbook holds

1. **One line for a top**: the title, a sentence beside it, and "Sign it" at the end. The board has to be in view when the page opens.
2. **The line above the board**: how many notes, how to move, and the switch that turns it into a list.
3. **The [board](/components/board/)**: notes pinned up on a squared ground wider and taller than its frame. Hold it and drag, with a mouse or a finger, and it moves. The arrow keys move it too.
4. **The controls, in the board's corner**: zoom out, the level, zoom in, and a button that fills the screen. The level is a button: it goes back to 100 per cent. Escape leaves full screen.
5. **The share row.** No sidebar and no advert.

A wheel over the board still scrolls the page. Held with Ctrl or Cmd, or as a pinch, it zooms about the pointer, from 50 to 200 per cent. The board stops at its own edges, so it cannot be dragged out of sight.

A note is a small sheet in the page's colour with a hairline round it: a picture if there is one, the words, a face, a name and the day. One note may be dark, and it means something: it is pinned.

## Read as a list

The switch above the board turns the same notes into rows, with no script at all. It is for anybody who would sooner read down a page than move about on a wall, and it is what a screen reader gets either way.

::: example column
<div class="sw-board-frame ds-fit">
<div class="sw-board-bar"><span><b class="sw-strong">On the wall</b> · 3 notes</span><label class="sw-switch"><input type="checkbox" role="switch" data-sw-board-list checked><span>Read as a list</span></label></div>
<div class="sw-board" tabindex="0" role="region" aria-label="Three notes, as a list">
<ul class="sw-board-in">
<li class="sw-board-note sw-flip"><p class="sw-board-says">Thank you all for these. I read every one, usually twice.</p><p class="sw-board-who"><span class="sw-face sw-face-sm"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><b>Swarnil</b><small>{{icon pin 14}}Pinned</small></p></li>
<li class="sw-board-note"><p class="sw-board-says">The one rule about triggers ended an argument on my team. We kept the handler.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">T</span><b>T. Novak</b><time datetime="2026-12-14">14 Dec</time></p></li>
<li class="sw-board-note"><p class="sw-board-says">No web font and it still looks like somebody chose it. Noted.</p><p class="sw-board-who"><span class="sw-face sw-face-sm" aria-hidden="true">J</span><b>J. Lindqvist</b><time datetime="2026-11-30">30 Nov</time></p></li>
</ul>
</div>
</div>
:::

::: do
{{art board-view}}
---
A short top, the board in view at once, notes hanging a little off the grid, and a switch that makes it a list.
:::
::: dont
{{art board-fold}}
---
A tall hero that pushes the board below the fold, notes in perfect columns, and a board that only works by dragging with a mouse or zooms only by wheel.
:::

A picture or a short video sent with a note is shown to nobody but its sender until it has been looked at.

## Comments under a post

What readers wrote back, under a post, a video or a lesson. A list with no boxes: a face, a name, when, the words, a way to answer. An answer sits one step in, and an answer to an answer goes no further.

::: example column
<div class="sw-stack ds-fit-md">
<div class="sw-head sw-head-sm">{{icon talk}}<h2 class="sw-head-title">Comments</h2><span class="sw-count">3</span></div>
<div class="sw-comment"><span class="sw-face" aria-hidden="true">A</span><form class="sw-ask" method="dialog"><label class="sw-sr" for="c-new">Your comment</label><input class="sw-input" id="c-new" type="text" placeholder="Say something, A."><button class="sw-btn sw-btn-ink" type="submit">Post</button></form></div>
<ul class="sw-comments">
<li class="sw-comment"><span class="sw-face" aria-hidden="true">N</span><div><p class="sw-comment-who"><b>N. Okafor</b><time datetime="2026-11-14">14 Nov</time></p><div class="sw-comment-says"><p>The part about asking the same question at every viewing is the one I will use. We are looking next month.</p></div><p class="sw-comment-acts"><button class="sw-btn sw-btn-quiet sw-btn-sm" type="button">{{icon talk 16}}Reply</button></p>
<ul class="sw-comments"><li class="sw-comment"><span class="sw-face sw-face-sm"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><div><p class="sw-comment-who"><b>Swarnil</b><small>Wrote the post</small><time datetime="2026-11-14">14 Nov</time></p><div class="sw-comment-says"><p>Ask it last, when they have stopped selling.</p></div></div></li></ul>
</div></li>
<li class="sw-comment" data-held><span class="sw-face" aria-hidden="true">A</span><div><p class="sw-comment-who"><b>A. Reader</b><small>Only you can see this until it is let through</small></p><div class="sw-comment-says"><p>Which question was it?</p></div></div></li>
</ul>
</div>
:::

- **Signed in**, the form is one field and one button, with the member's face beside it. **Signed out**, its place is one line and a button to [sign in](/patterns/forms/). Never a dead form.
- **A comment that is waiting** is shown, faintly, to the person who wrote it and to nobody else, and it says so.
- **The author's answers** say "Wrote the post" in small print. No badge.
- **No votes, no stars, no counts of likes.** A comment is something somebody said.

## The supporters' podium

The first three of the people who put a gift behind their note. First stands in the middle and highest, on ink. Each place shows the person, what they chose to show, and the amount that put them there.

::: page "supporters" 1080
{{skip}}
{{bar Guestbook}}
<main id="main" class="sw-wrap sw-section sw-stack sw-stack-7">
<header class="sw-hero-text">
{{crumbs Home / Guestbook / Supporters}}
<h1 class="sw-hero-title">Supporters</h1>
<p class="sw-hero-line">The people who put a gift behind their note in the guestbook. The biggest stands highest, and whoever stands there chooses what the page shows.</p>
</header>
<ol class="sw-podium">
<li><p class="sw-podium-who"><span class="sw-face" aria-hidden="true">R</span>R. Haddad<span class="sw-tag">Sample</span></p><img src="/assets/photos/hands-camera.jpg" alt="Hands holding a camera" width="1600" height="813" loading="lazy"><p class="sw-podium-says">"Came for the tools, stayed for the roads."</p><p class="sw-podium-step"><b>1</b><span>€30<small>Lunch · 22 Nov</small></span></p></li>
<li><p class="sw-podium-who"><span class="sw-face" aria-hidden="true">K</span>K. Mori<span class="sw-tag">Sample</span></p><img src="/assets/photos/coffee-brew.jpg" alt="Coffee dripping through a paper filter" width="1600" height="1067" loading="lazy"><p class="sw-podium-says">"Stopped by after the coast post. Leaving a note for the road."</p><p class="sw-podium-step"><b>2</b><span>€18<small>A notebook · 2 Nov</small></span></p></li>
<li><p class="sw-podium-who"><span class="sw-face" aria-hidden="true">T</span>T. Novak<span class="sw-tag">Sample</span></p><p class="sw-podium-says">"The one rule about triggers ended an argument on my team. We kept the handler."</p><p class="sw-podium-step"><b>3</b><span>€5<small>A coffee · 14 Dec</small></span></p></li>
</ol>
<section>
<div class="sw-head sw-head-sm">{{icon list}}<h2 class="sw-head-title">The rest of the board</h2></div>
<ol class="sw-rows" start="4">
<li><div class="sw-row"><span class="sw-row-num">4</span><span class="sw-face" aria-hidden="true">N</span><span class="sw-row-text"><span class="sw-row-name">N. Okafor</span><span class="sw-row-line">"Greetings from far away. The lesson about one stylesheet sent me here."</span></span><span class="sw-row-end">€4 · A coffee</span></div></li>
<li><div class="sw-row"><span class="sw-row-num">5</span><span class="sw-face" aria-hidden="true">E</span><span class="sw-row-text"><span class="sw-row-name">E. Brandt</span><span class="sw-row-line">"Took the boat you took. Twenty five minutes, as written."</span></span><span class="sw-row-end">€3 · A ticket</span></div></li>
</ol>
</section>
<section>
<div class="sw-head sw-head-sm">{{icon ask}}<h2 class="sw-head-title">How a place is taken</h2></div>
<ol class="sw-steps sw-steps-across">
<li><p class="sw-step-name">Sign the guestbook</p><p class="sw-step-says">Words, and a picture if you like.</p></li>
<li><p class="sw-step-name">Send a gift, any size</p><p class="sw-step-says">Through the address on the support page, not through this site.</p></li>
<li><p class="sw-step-name">It is added by hand</p><p class="sw-step-says">When it arrives the note is marked and the amount written down.</p></li>
</ol>
</section>
<p class="sw-small">Nothing is paid on this page and nothing here takes money. Every amount was typed in by hand. The entries marked Sample are made up, to show the page with something on it.</p>
{{share}}
</main>
{{foot short}}
:::

- It is written first, second, third, and reads that way aloud. Only the picture puts second on the left.
- Say what is counted, above it. A [podium](/components/podium/) with no rule is a favourites list.
- When the count is money, each amount is typed in by hand and the page says so plainly, because nothing on these pages takes a payment.
- Whoever stands on it chose to be seen. After the third, the rest are plain [rows](/components/rows/) with their number first.

::: do
Three places with the first highest, the rule for counting said above them, and the rest as numbered rows.
:::
::: dont
Medals, crowns, confetti, or a ranking of people who never asked to be ranked.
:::

## Signed in

When somebody is signed in, the end of the bar shows their [face](/components/face/), and pressing it opens a short [menu](/components/menu/): who they are, [their page](/patterns/membership/), and the way out.

::: example column tall
<div>
<details class="sw-menu" data-sw-menu open>
<summary class="sw-bar-btn" aria-label="Your account, A. Reader"><span class="sw-face sw-face-sm" aria-hidden="true">A</span></summary>
<div class="sw-menu-panel">
<a href="#signed-in"><span class="sw-face sw-face-sm" aria-hidden="true">A</span><span>A. Reader<small>Signed in</small></span></a>
<hr>
<a href="#signed-in">{{icon gauge}}Your page</a>
<a href="#signed-in">{{icon edit}}Profile</a>
<hr>
<button type="button">{{icon leave}}Sign out</button>
</div>
</details>
</div>
:::

The face is the person's picture, or the first letter of their name when there is none. A picture a member uploads is shown to nobody else until it has been looked at.

## On a phone

The board is as wide as the screen and moves under a thumb. Two fingers zoom it, the controls stay in its corner, and the hint about holding and dragging goes. Comments lose nothing. The podium stands its three places one under another in the order first, second, third, with the steps the same height. Press **Phone** on either frame above.

## Related

- [Board](/components/board/), [Comment](/components/comment/), [Podium](/components/podium/) and [Face](/components/face/): the parts.
- [Membership and your page](/patterns/membership/): the account behind every name here.
- [Forms](/patterns/forms/): signing in, and what a signed-out reader sees where a form would be.
