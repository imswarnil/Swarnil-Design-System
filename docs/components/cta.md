---
title: A centred ask
summary: A band of a page that asks for one thing, with everything in it centred. On the page's own white, on the soft grey, or as an island in ink.
group: Page furniture
order: 154
css: cta
icon: megaphone
---

::: example column replay
<section class="sw-cta" data-sw-reveal aria-labelledby="cta-first">
<span class="sw-tile sw-tile-lg">{{icon bell 24}}</span>
<h2 class="sw-cta-title" id="cta-first">The next one finds you</h2>
<p class="sw-cta-line">A new video most Tuesdays. Subscribe where you watch, or get one line by mail when it is out.</p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#when-to-use-it">{{brand youtube 16}}Subscribe</a><a class="sw-btn" href="#when-to-use-it">{{icon mail 16}}Tell me by mail</a></p>
</section>
:::

## When to use it

- Once on a page, after the thing the page is for: under the last line of a post, under a video's words, at the foot of a first page.
- For one thing. Subscribe, or like, or see the site. A band that asks for three things is three bands.
- When the ask should be met in the middle of the page. Beside the text it is a [widget](/components/widget/), and between two sections of a first page it can be the [follow bar](/components/follow/).

## What it is made of

::: anatomy column
<section class="sw-cta" aria-labelledby="cta-parts">
<span class="sw-tile sw-tile-lg">{{icon mail 24}}</span>
<h2 class="sw-cta-title" id="cta-parts">One letter a month</h2>
<p class="sw-cta-line">One picture and four paragraphs about what was made.</p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#what-it-is-made-of">Get the letter</a><a class="sw-btn" href="#what-it-is-made-of">Read the last one</a></p>
<p class="sw-cta-note">Nothing else is sent to that address.</p>
</section>
---
.sw-tile | The tile | An icon that says which ask this is, in a large [tile](/components/tile/). Or a [face](/components/face/): who is asking | left
.sw-cta-title | The title | What is asked, in a few words. A real heading | right
.sw-cta-line | One line | What you get, and how often. One sentence, two at most | left
.sw-btns | What is pressed | One ink button, and at most one soft one beside it | right
.sw-cta-note | The small print | What happens after the press. Leave it out when nothing needs saying | left
:::

```html
<section class="sw-cta" data-sw-reveal aria-labelledby="ask">
	<span class="sw-tile sw-tile-lg"><svg class="sw-icon sw-icon-lg" aria-hidden="true"><use href="/icons.svg#mail"/></svg></span>
	<h2 class="sw-cta-title" id="ask">One letter a month</h2>
	<p class="sw-cta-line">One picture and four paragraphs about what was made.</p>
	<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="/letter/">Get the letter</a></p>
</section>
```

Every piece but the title can be left out. `data-sw-reveal` holds the band still until it is scrolled to. Then its pieces rise a beat apart and the tile lands on the spring. With less motion asked for, it is simply there.

## One line and one button

The least it can be. For the foot of a page that has said everything else already.

::: example column replay
<section class="sw-cta sw-cta-ruled" data-sw-reveal aria-labelledby="cta-one">
<h2 class="sw-cta-title" id="cta-one">A new video most Tuesdays</h2>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#one-line-and-one-button">{{icon bell 16}}Subscribe</a></p>
</section>
:::

`sw-cta-ruled` sets it between two hairlines, for a band in the middle of a page.

## Four small things to do

`sw-cta-acts` is a row of `sw-cta-act`: an icon on a disc with its word under it. Each is a button or a link. Press **Like**: the heart fills, the disc turns to ink and gives a little. Press **Share**: the link is copied, the icon becomes a tick, and a [toast](/components/toast/) says so.

::: example column replay
<section class="sw-cta" data-sw-reveal aria-labelledby="cta-acts">
<h2 class="sw-cta-title" id="cta-acts">If this one was useful</h2>
<div class="sw-cta-acts" role="group" aria-label="Like, comment, share or subscribe">
<button class="sw-cta-act" type="button" aria-pressed="false" data-sw-press data-sw-alt="Liked">{{icon heart 24}}<span>Like</span></button>
<a class="sw-cta-act" href="#four-small-things-to-do">{{icon talk 24}}<span>Comment</span></a>
<button class="sw-cta-act" type="button" data-sw-copy="https://example.com/this-page" data-sw-toast="Link copied">{{icon share 24}}{{icon check 24}}<span>Share</span></button>
<a class="sw-cta-act" href="#four-small-things-to-do">{{icon bell 24}}<span>Subscribe</span></a>
</div>
</section>
:::

```html
<div class="sw-cta-acts" role="group" aria-label="Like, comment, share or subscribe">
	<button class="sw-cta-act" type="button" aria-pressed="false" data-sw-press data-sw-alt="Liked">
		<svg class="sw-icon sw-icon-lg" aria-hidden="true"><use href="/icons.svg#heart"/></svg>
		<span>Like</span>
	</button>
	<a class="sw-cta-act" href="#comments">…<span>Comment</span></a>
	<button class="sw-cta-act" type="button" data-sw-copy="https://example.com/this-page" data-sw-toast="Link copied">
		<svg class="sw-icon sw-icon-lg" aria-hidden="true"><use href="/icons.svg#share"/></svg>
		<svg class="sw-icon sw-icon-lg" aria-hidden="true"><use href="/icons.svg#check"/></svg>
		<span>Share</span>
	</button>
</div>
```

- `data-sw-press` turns a button on and off (`aria-pressed`). Its word and `data-sw-alt` change places, so "Like" reads "Liked". The page hears a `sw-press` event and saves it.
- `data-sw-copy` is the same attribute the [share row](/components/share/) uses. A second icon in the button is what the first turns into while the word reads "Copied".
- Two to four of them. A fifth is a sign the band is asking for too much.

::: do
<div class="sw-cta-acts" role="group" aria-label="Like or share"><button class="sw-cta-act" type="button" aria-pressed="true">{{icon heart 24}}<span>Liked</span></button><button class="sw-cta-act" type="button">{{icon share 24}}<span>Share</span></button></div>
---
The word says what the press does, and what it did. No number.
:::
::: dont
<div class="sw-cta-acts" role="group" aria-label="Like or share"><button class="sw-cta-act" type="button">{{icon heart 24}}<span>Like</span><small>12K</small></button><button class="sw-cta-act" type="button">{{icon share 24}}<span>Share</span><small>3.4K</small></button></div>
---
A count under each that nobody typed. A `<small>` under the word is for a number that is true, and most pages are better without one.
:::

## By mail

A [field with its button](/components/field/) on one line. When it has been sent, the form steps aside for `sw-cta-done`: a tick drawn on an ink disc, what happened, and what happens next. It is as tall as the field, so nothing under it moves. Type an address and press the button.

::: example column replay
<section class="sw-cta" data-sw-reveal aria-labelledby="cta-mail">
<span class="sw-tile sw-tile-lg">{{icon mail 24}}</span>
<h2 class="sw-cta-title" id="cta-mail">A letter, every other Sunday</h2>
<p class="sw-cta-line">One picture and four paragraphs about what was made that fortnight.</p>
<form class="sw-ask" method="dialog" data-sw-then="#cta-mail-in"><label class="sw-sr" for="cta-mail-at">Your email address</label><input class="sw-input" id="cta-mail-at" type="email" placeholder="you@example.com" autocomplete="email" required><button class="sw-btn sw-btn-ink" type="submit">{{icon send 16}}Send it to me</button></form>
<p class="sw-cta-done" id="cta-mail-in" role="status" hidden>{{icon check 20}}<b>You are in</b><small>Look for one mail that asks you to confirm.</small></p>
<p class="sw-cta-note">Nothing else is sent to that address. Leaving is one press.</p>
</section>
:::

And the same band a moment later, as the page comes back from the server:

::: example column replay
<section class="sw-cta" aria-labelledby="cta-sent">
<span class="sw-tile sw-tile-lg">{{icon mail 24}}</span>
<h2 class="sw-cta-title" id="cta-sent">A letter, every other Sunday</h2>
<p class="sw-cta-line">One picture and four paragraphs about what was made that fortnight.</p>
<p class="sw-cta-done" role="status">{{icon check 20}}<b>You are in</b><small>Look for one mail that asks you to confirm.</small></p>
<p class="sw-cta-note">Nothing else is sent to that address. Leaving is one press.</p>
</section>
:::

```html
<form class="sw-ask" method="post" action="/letter/" data-sw-then="#in">
	<label class="sw-sr" for="at">Your email address</label>
	<input class="sw-input" id="at" type="email" placeholder="you@example.com" autocomplete="email" required>
	<button class="sw-btn sw-btn-ink" type="submit">Send it to me</button>
</form>
<p class="sw-cta-done" id="in" role="status" hidden>
	<svg class="sw-icon sw-icon-md" aria-hidden="true"><use href="/icons.svg#check"/></svg>
	<b>You are in</b><small>Look for one mail that asks you to confirm.</small>
</p>
```

With no script the form is posted and the next page holds the line. A page that sends it without leaving says when the answer is yes, and the band changes over: `form.dispatchEvent(new CustomEvent('sw-sent', { bubbles: true }))`. The band never says "You are in" before the server has.

## The address, large

For "have a look at the site". `sw-cta-url` sets the address as large as a title: it is the one thing to take away. The second button copies it.

::: example column replay
<section class="sw-cta" data-sw-reveal aria-labelledby="cta-site">
<h2 class="sw-cta-line" id="cta-site">Everything else is on the site</h2>
<a class="sw-cta-url" href="#the-address-large">imswarnil.com</a>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#the-address-large">{{icon external 16}}Open it</a><button class="sw-btn" type="button" data-sw-copy="https://imswarnil.com" data-sw-toast="Address copied">{{icon copy 16}}<span>Copy the address</span></button></p>
</section>
:::

Here the line is the heading and the address is the largest thing, so the heading takes `sw-cta-line` and not `sw-cta-title`.

## After a video

What to watch next: one [card](/components/card/) and one button. The card is no wider here than it is anywhere else.

::: example column replay
<section class="sw-cta" data-sw-reveal aria-labelledby="cta-next">
<h2 class="sw-cta-title" id="cta-next">Next: a flat in two weeks</h2>
<p class="sw-cta-line">Eleven viewings, one question, and the receipts.</p>
<a class="sw-card" href="#after-a-video"><span class="sw-card-pic"><img src="/assets/photos/canal-town.jpg" alt="Houses along a canal with small boats" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-notes"><span>Video</span><span>14:06</span><span>9 Oct 2026</span></span></span></a>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#after-a-video">{{icon start 16}}Watch it now</a><a class="sw-btn" href="#after-a-video">All videos</a></p>
</section>
:::

## Signed

A [face](/components/face/) in place of the tile, and `sw-cta-sign` under the buttons: a short rule, the name, one line. For the end of something personal: a letter, a long post, the page about you.

::: example column replay
<section class="sw-cta" data-sw-reveal aria-labelledby="cta-signed">
<span class="sw-face sw-face-lg"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span>
<h2 class="sw-cta-title" id="cta-signed">Thank you for reading to the end</h2>
<p class="sw-cta-line">If it helped, pass it on to one person who is about to move.</p>
<p class="sw-btns"><button class="sw-btn sw-btn-ink" type="button" data-sw-copy="https://example.com/this-page" data-sw-toast="Link copied">{{icon link 16}}<span>Copy the link</span></button><a class="sw-btn" href="#signed">{{icon mail 16}}Get the letter</a></p>
<p class="sw-cta-sign"><b>Swarnil</b><small>Makes the videos, writes the posts</small></p>
</section>
:::

## In a column, and across the page

In the column of a post the band is as wide as the text. `sw-cta-lg` is the band across a whole page: more room, the title two sizes up.

::: example column replay
<div class="ds-w-col">
<p class="sw-body">More than either of us guessed, and all of it is in the receipts.</p>
<section class="sw-cta sw-cta-ruled" data-sw-reveal aria-labelledby="cta-col">
<h2 class="sw-cta-title" id="cta-col">The next post, by mail</h2>
<p class="sw-cta-line">One line when it is out, and nothing in between.</p>
<form class="sw-ask" method="dialog" data-sw-then="#cta-col-in"><label class="sw-sr" for="cta-col-at">Your email address</label><input class="sw-input" id="cta-col-at" type="email" placeholder="you@example.com" autocomplete="email" required><button class="sw-btn sw-btn-ink" type="submit">Tell me</button></form>
<p class="sw-cta-done" id="cta-col-in" role="status" hidden>{{icon check 20}}<b>You are in</b><small>One mail to confirm, then the next post.</small></p>
</section>
</div>
:::

::: example flush replay
<section class="sw-cta sw-cta-lg ds-w-pad" data-sw-reveal aria-labelledby="cta-wide">
<span class="sw-tile sw-tile-lg">{{icon play 24}}</span>
<h2 class="sw-cta-title" id="cta-wide">Builds, roads and the honest version of the numbers</h2>
<p class="sw-cta-line">A new video most Tuesdays, and a short most Thursdays.</p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#in-a-column-and-across-the-page">{{icon bell 16}}Subscribe</a><a class="sw-btn" href="#in-a-column-and-across-the-page">{{icon play 16}}Watch the newest</a></p>
</section>
:::

## Three grounds

The page's own white is the first choice. `sw-ground` and `sw-on-soft` beside it put the band on the soft grey. `sw-flip` makes it an island the other way round: ink on a light page, white on a dark one. Inside the page's width a band on a ground gets the large corner.

::: example column replay
<section class="sw-cta sw-flip" data-sw-reveal aria-labelledby="cta-ink">
<span class="sw-tile sw-tile-lg">{{icon bell 24}}</span>
<h2 class="sw-cta-title" id="cta-ink">The next one finds you</h2>
<p class="sw-cta-line">A new video most Tuesdays.</p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#three-grounds">{{brand youtube 16}}Subscribe</a><a class="sw-btn" href="#three-grounds">{{icon mail 16}}Tell me by mail</a></p>
</section>
<section class="sw-cta sw-ground sw-on-soft" aria-labelledby="cta-soft">
<h2 class="sw-cta-title" id="cta-soft">If this one was useful</h2>
<div class="sw-cta-acts" role="group" aria-label="Like, share or subscribe">
<button class="sw-cta-act" type="button" aria-pressed="false" data-sw-press data-sw-alt="Liked">{{icon heart 24}}<span>Like</span></button>
<button class="sw-cta-act" type="button" data-sw-copy="https://example.com/this-page" data-sw-toast="Link copied">{{icon share 24}}{{icon check 24}}<span>Share</span></button>
<a class="sw-cta-act" href="#three-grounds">{{icon bell 24}}<span>Subscribe</span></a>
</div>
</section>
:::

To run a ground from one edge of the window to the other, put it on the element that holds the wrap, and the band inside:

```html
<div class="sw-flip">
	<section class="sw-wrap sw-cta sw-cta-lg">…</section>
</div>
```

## Rules

::: do
<section class="sw-cta" style="padding-block: var(--sw-space-4)"><p class="sw-cta-title">A new video most Tuesdays</p><p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#rules">Subscribe</a></p></section>
---
One thing asked, on the page's own ground, with room round it.
:::
::: dont
<div style="width:100%;padding:1.25rem;border:1px solid var(--sw-line);border-radius:var(--sw-radius-3);box-shadow:0 .5rem 1.5rem rgb(0 0 0/.12);text-align:center"><p class="sw-h3">Subscribe. Like. Share. Join.</p><p class="sw-btns" style="justify-content:center;margin-top:.75rem"><a class="sw-btn sw-btn-ink" href="#rules">Subscribe</a><a class="sw-btn sw-btn-ink" href="#rules">Join</a><a class="sw-btn sw-btn-ink" href="#rules">Share</a></p></div>
---
A box with an outline and a shadow, four things asked at once, three ink buttons.
:::
::: do
What you get and how often: "One letter a month. Nothing else is sent to that address."
:::
::: dont
"Join thousands of others. Smash that button!" A count nobody can check, and a line that begs.
:::

- One to a page. If the sidebar already asks for the same thing, take one of the two away.
- After the thing the page is for, never before it and never over it.
- It does not follow the reader down the page, and it does not come back once it has been answered.

## Accessibility

- The band is a `<section>` named by its title (`aria-labelledby`), so it can be found and skipped.
- The small things are in a `role="group"` with a name. A button that is on or off says so with `aria-pressed`, and its word changes with it.
- The field has a label, hidden with `sw-sr` when the title already says what it is for. The line that replaces the form has `role="status"`, so it is read out when it arrives.
- The ring for the keyboard goes round the disc of a small thing, where the press lands.
- Nothing in it moves for a reader who has asked for less motion.
