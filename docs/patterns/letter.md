---
title: A letter
summary: Something sent to the people who asked for it, kept on the site afterwards. A sheet with a from, a to, a date and a name at the end.
order: 100
icon: mail
css: letter
---

::: shape letter

A letter was written to somebody. A post was published for anybody. The two can say the same things, and they should still not look alike: a reader who opens a letter on the site should see at once that it first arrived in an inbox, with a sender and a date.

So a letter is a sheet. It says who it is from, who it is to and when it was sent, then the words, then a name. Nothing sits beside it.

## The whole page

::: page "a letter" 1080
<a class="sw-skip" href="#main">Skip to the letter</a>
<header class="sw-bar"><div class="sw-wrap sw-bar-in"><a class="sw-mark" href="#" aria-label="swarnil, first page"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></a><nav class="sw-nav" aria-label="Main"><a href="#">{{icon play 16}}Videos</a><a href="#" aria-current="true">{{icon pen 16}}Writing</a><a href="#">{{icon cap 16}}Courses</a><a href="#">{{icon box 16}}Projects</a></nav><div class="sw-bar-end"><details class="sw-menu sw-menu-end sw-bar-menu" data-sw-menu><summary class="sw-bar-btn" aria-label="Menu">{{icon menu}}</summary><div class="sw-menu-panel"><a href="#">{{icon play}}Videos</a><a href="#" aria-current="true">{{icon pen}}Writing</a><a href="#">{{icon cap}}Courses</a><a href="#">{{icon box}}Projects</a></div></details></div></div></header>
<main id="main" class="sw-letter-page sw-section">
<nav class="sw-crumbs" aria-label="Where you are"><ol><li><a href="#">{{icon home 14}}Home</a></li><li><a href="#">Writing</a></li><li><a href="#">Letters</a></li><li><span aria-current="page">Number 14</span></li></ol></nav>
<article class="sw-letter">
<dl class="sw-letter-top"><div><dt>From</dt><dd>A. Reader</dd></div><div><dt>To</dt><dd>Everyone on the list</dd></div><div><dt>Sent</dt><dd><time datetime="2026-11-08">Sunday 8 November 2026</time></dd></div></dl>
<h1 class="sw-letter-title">The month I deleted more than I wrote</h1>
<div class="sw-prose">
<p>Hello again.</p>
<p>This was meant to be the month the new course came out. It did not, and I am glad. I watched the first three lessons back and they were twice as long as they needed to be, so I cut them, and then cut what was left.</p>
<p>What I learned is small and I keep having to learn it. A lesson is finished when somebody can do the thing, and every minute after that is me enjoying the sound of the explanation.</p>
<p>Three things from the month, if you only have time for a list:</p>
<ul><li>The course is eight lessons now, not fourteen.</li><li>The site lost its last web font and nobody wrote in.</li><li>I answered every question from the last letter. They are on the answers page.</li></ul>
<p>Write back if any of it is useful. I read all of it.</p>
</div>
<p class="sw-letter-sign"><span class="sw-face" aria-hidden="true">A</span><b>A. Reader</b><small>Written on a Sunday, sent the same day</small></p>
</article>
<div class="sw-share"><span class="sw-share-label">Share</span><button class="sw-btn sw-btn-sm" type="button">{{icon link 16}}<span>Copy link</span></button><a class="sw-btn sw-btn-sm sw-btn-icon" href="#" aria-label="Send by email">{{icon mail 16}}</a></div>
<nav class="sw-pager" aria-label="Letters before and after"><a href="#" rel="prev"><small>Number 13</small><b>Eleven viewings and one question</b></a><a href="#" rel="next"><small>Number 15</small><b>What the first winter cost</b></a></nav>
<form class="sw-ask" method="dialog" aria-label="Get the next letter"><input class="sw-input" type="email" autocomplete="email" placeholder="you@example.com" aria-label="Email address"><button class="sw-btn sw-btn-ink" type="submit">{{icon send 16}}Get the next one</button></form>
</main>
<footer class="sw-foot"><div class="sw-wrap"><div class="sw-foot-end"><span class="sw-mark sw-mark-sm"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span><span class="sw-cluster sw-cluster-4"><a href="#">Privacy</a><a href="#">Terms</a></span></div></div></footer>
:::

## What is on the sheet

In this order, and nothing else.

1. **From, to, sent.** Three small lines closed with a rule. "To" is whoever it went to: everyone on the list, or members. "Sent" is the day in full.
2. **The title**, which was the email's subject.
3. **The words**, on the reading measure, in the voice of somebody writing to people they know. It may start with "Hello" and end without a summary.
4. **A name at the end**: a face, the name, and one line under it.

Under the sheet, and outside it: the [share](/components/share/) row, the letter before and the letter after, and one field for anybody who would like the next one sent to them.

## What a letter never has

- **No sidebar.** Nothing beside a letter: no contents, no related posts, no author card. The sheet is alone in the middle of the page.
- **No advert**, above it, inside it or under it. A letter was not paid for by an advert when it was an email, and it is not now.
- **No picture at the top.** A letter starts with who it is from. A picture inside the text, where it was in the email, is fine.
- **No comments under it.** A reader answers a letter by writing back.

::: do
A sheet with a hairline round it, alone on the page, that begins "From" and ends with a name.
:::
::: dont
A letter set as a post: a wide picture on top, a contents list beside it, an advert half way down and "You might also like" underneath.
:::

## The sheet is a hairline

The sheet has one thin line round it and the system's largest corner. It has no shadow and it does not tilt. It is the one place where a whole piece of text stands inside a frame, and that is the point: the frame is what says "this was sent".

## On a phone

The sheet keeps its line and loses most of its padding, so the text is nearly as wide as the screen. From, to and sent stay one to a line. The two links to the letters either side sit next to each other and wrap their titles. Press **Phone** on the frame above.

## Related

- [Prose](/components/prose/): the text inside the sheet.
- [Face](/components/face/) and [Pager](/components/pager/): the name at the end, and the letters either side.
- [Forms](/patterns/forms/): the one field under the letter.
- [A post](/patterns/post/): the shape a letter is not.
