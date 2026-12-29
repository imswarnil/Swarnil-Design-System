---
title: Empty, loading and wrong
summary: What a page shows when there is nothing yet, when something is on its way, when something failed, when the page is not there, and when you are signed out.
order: 16
icon: loader
group: The site
---

::: example two nocode
<div>
<p><b>Empty.</b> Nothing is here yet, and that is normal.</p><div class="sw-empty"><span class="sw-tile sw-tile-lg">{{icon talk 24}}</span><p class="sw-empty-title">No comments yet</p><p class="sw-empty-line">Say what you thought.</p><p class="sw-btns"><a class="sw-btn sw-btn-ink sw-btn-sm" href="#empty">Write the first one</a></p></div>
</div>
<div>
<p><b>Loading.</b> Something is on its way, and this is its shape.</p><div class="sw-skeleton" aria-hidden="true">
<div class="sw-skeleton-row"><span class="sw-skeleton-pic"></span><span class="sw-skeleton-lines"><span class="sw-skeleton-title"></span><span class="sw-skeleton-line"></span><span class="sw-skeleton-line"></span></span></div>
<div class="sw-skeleton-row"><span class="sw-skeleton-pic"></span><span class="sw-skeleton-lines"><span class="sw-skeleton-title"></span><span class="sw-skeleton-line"></span><span class="sw-skeleton-line"></span></span></div>
</div>
</div>
<div>
<p><b>Wrong.</b> Something was tried and did not work.</p><aside class="sw-note sw-note-warn" role="alert">{{icon warn}}<div><p><strong>The comments could not be read.</strong> The post is all here.</p><p class="sw-btns"><button class="sw-btn sw-btn-sm" type="button">{{icon repeat 16}}Try again</button></p></div></aside>
</div>
<div>
<p><b>Signed out.</b> The thing is for members, and this is the way in.</p><div class="sw-empty"><span class="sw-tile sw-tile-lg">{{icon lock 24}}</span><p class="sw-empty-title">This lesson is for members</p><p class="sw-empty-line">An account is free.</p><p class="sw-btns"><a class="sw-btn sw-btn-ink sw-btn-sm" href="#signed-out">{{icon enter 16}}Sign in</a></p></div>
</div>
:::

Most of a page's life is spent in its ordinary state. These are the other five: the four above, and a page that is not there. Each has one part, one sentence to write, and at most one thing to press.

| State | What is true | Part | What it says |
| --- | --- | --- | --- |
| Empty | There is nothing here, and that is normal | [Empty](/components/empty/) | What will be here, and the one way to start |
| Loading | Something is on its way | [Skeleton](/components/skeleton/) or [Loader](/components/loader/) | The shape of what is coming, or what is being waited for |
| Wrong | Something was tried and did not work | [Note](/components/note/) | What failed, in plain words, and the way to try again |
| Not there | The address leads nowhere | Empty, as a whole page | That the page is not here, and one way out |
| Signed out | The thing is for members | Empty, or one line and a button | What signing in would open |

They are never mixed. An empty list is not an error, a failure is not "nothing yet", and a wait is neither.

## Empty

::: example
<div class="sw-empty">
<span class="sw-tile sw-tile-lg">{{icon talk 24}}</span>
<p class="sw-empty-title">No comments yet</p>
<p class="sw-empty-line">Say what you thought, or ask about the part that was not clear.</p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#empty">Write the first one</a></p>
</div>
:::

A list with nothing in it says what would be in it and offers one way to put something there: an icon in a tile, one line, a second if it helps, one button.

- The icon is the one that stands for the thing everywhere else. Only a whole page with nothing on it may take [the line figure](/components/nil/) in its place. Never any other drawing.
- The line says what will be here, in the reader's words. "No comments yet", not "Nothing to display".
- One button, when the reader can do something about it. When they cannot, no button: an empty search offers a way back, an empty archive offers nothing.

::: do
<div class="sw-empty"><span class="sw-tile sw-tile-lg">{{icon pen 24}}</span><p class="sw-empty-title">No notes yet</p><p class="sw-empty-line">Leave the first one.</p><p class="sw-btns"><a class="sw-btn sw-btn-ink sw-btn-sm" href="#empty">Write a note</a></p></div>
---
What will be here, in the reader's words, and one button.
:::
::: dont
<div class="sw-empty"><span class="sw-tile sw-tile-lg">{{icon box 24}}</span><p class="sw-empty-title">Oops, it is lonely in here</p><p class="sw-empty-line">Nothing to display.</p><p class="sw-btns"><a class="sw-btn sw-btn-sm" href="#empty">Create</a><a class="sw-btn sw-btn-sm" href="#empty">Import</a><a class="sw-btn sw-btn-sm" href="#empty">Browse</a></p></div>
---
A joke, a sentence that says nothing about what belongs here, and three buttons to choose between.
:::

When a search finds nothing, say what was searched for and how to widen it.

::: example
<div class="sw-empty">
<span class="sw-tile sw-tile-lg">{{icon search 24}}</span>
<p class="sw-empty-title">Nothing for "boiler manual"</p>
<p class="sw-empty-line">Try one word instead of two, or look through everything written this year.</p>
<p class="sw-btns"><a class="sw-btn" href="#empty">All writing</a></p>
</div>
:::

## Loading

A wait has a shape or it does not.

**It has a shape** when you know what is coming: a list of videos, a thread of comments. Show a [skeleton](/components/skeleton/): soft blocks the size of what will arrive, so nothing jumps when it does.

::: example column
<div class="ds-fit-md ds-fit-mid" role="status" aria-label="Loading the latest videos">
<div class="sw-skeleton" aria-hidden="true">
<div class="sw-skeleton-row"><span class="sw-skeleton-pic"></span><span class="sw-skeleton-lines"><span class="sw-skeleton-title"></span><span class="sw-skeleton-line"></span><span class="sw-skeleton-line"></span></span></div>
<div class="sw-skeleton-row"><span class="sw-skeleton-pic"></span><span class="sw-skeleton-lines"><span class="sw-skeleton-title"></span><span class="sw-skeleton-line"></span><span class="sw-skeleton-line"></span></span></div>
<div class="sw-skeleton-row"><span class="sw-skeleton-pic"></span><span class="sw-skeleton-lines"><span class="sw-skeleton-title"></span><span class="sw-skeleton-line"></span><span class="sw-skeleton-line"></span></span></div>
</div>
</div>
:::

**It has no shape** when something is being sent or saved. Show a [loader](/components/loader/) with words beside it, or put it in the button that was pressed.

::: example
<p class="sw-loading" role="status"><span class="sw-loader" aria-hidden="true"></span>Sending your note</p>
<button class="sw-btn sw-btn-ink" type="button" disabled><span class="sw-loader sw-loader-sm" aria-hidden="true"></span>Saving</button>
:::

Three rules for any wait.

- **Do not show one for a wait nobody would notice.** Under a third of a second, show nothing. A skeleton that flashes is worse than a blank.
- **The skeleton is the same shape as the thing.** Three rows coming, three rows of blocks. Not a spinner in the middle of where a list will be.
- **Say it in words too.** The blocks are hidden from a screen reader, which is told "Loading the latest videos" by the element round them.

If the thing can be on the page from the start, put it there. A skeleton is for a wait that cannot be avoided.

## Something went wrong

A failure is a [note](/components/note/) with a broken rule, where the thing would have been. It says what failed in the reader's terms and gives the way to try again. It does not apologise at length and it does not show a code.

::: example column
<aside class="sw-note sw-note-warn ds-fit-md" role="alert">{{icon warn}}<div><p><strong>The comments could not be read.</strong> The post is all here. The comments are kept somewhere else, and that place did not answer.</p><p class="sw-btns"><button class="sw-btn sw-btn-sm" type="button">{{icon repeat 16}}Try again</button></p></div></aside>
:::

- **Say what still works.** If the post is fine and only the comments failed, say so first.
- **Keep what the reader did.** A form that failed to send still has every word in it.
- **One way forward**: try again, or go somewhere that works.
- **No blame and no jargon.** "That place did not answer", not "Error 503: upstream timeout".

::: do
<aside class="sw-note sw-note-warn" role="alert">{{icon warn}}<div><p><strong>The comments could not be read.</strong> The post is all here.</p><p class="sw-btns"><button class="sw-btn sw-btn-sm" type="button">{{icon repeat 16}}Try again</button></p></div></aside>
---
What failed, what still works, and a button that tries again.
:::
::: dont
<aside class="sw-note sw-note-warn" role="alert">{{icon warn}}<div><p><strong>Oops, something went wrong.</strong> Error 503: upstream timeout.</p></div></aside>
---
A code that means nothing to the reader, no word about what still works, and nothing to press. The same goes for a banner across the top of a page that is otherwise fine.
:::

## A page that is not there

The whole page is the empty state, in the middle, with room round it. The bar and the footer stay, because they are the ways out. It says the address leads nowhere, offers the first page, and offers search.

This is the short form, for a site of a few pages. [Page not found](/patterns/not-found/) is the whole page: the address that was asked for, a search field, the places most people wanted, the newest things, and a way to say a link is broken.

::: page "not there" 700
<a class="sw-skip" href="#main">Skip to the page</a>
<header class="sw-bar"><div class="sw-wrap sw-bar-in"><a class="sw-mark" href="#" aria-label="swarnil, first page"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></a><nav class="sw-nav" aria-label="Main"><a href="#">{{icon play 16}}Videos</a><a href="#">{{icon pen 16}}Writing</a><a href="#">{{icon cap 16}}Courses</a><a href="#">{{icon box 16}}Projects</a></nav><div class="sw-bar-end"><details class="sw-menu sw-menu-end sw-bar-menu" data-sw-menu><summary class="sw-bar-btn" aria-label="Menu">{{icon menu}}</summary><div class="sw-menu-panel"><a href="#">{{icon play}}Videos</a><a href="#">{{icon pen}}Writing</a><a href="#">{{icon cap}}Courses</a><a href="#">{{icon box}}Projects</a></div></details></div></div></header>
<main id="main" class="sw-wrap sw-section">
<div class="sw-empty sw-empty-page">
{{nil confused move hidden}}
<h1 class="sw-empty-title">This page is not here</h1>
<p class="sw-empty-line">The address may be mistyped, or the page was moved. Nothing is broken on your side.</p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#">{{icon home 16}}The first page</a><a class="sw-btn" href="#">{{icon search 16}}Search</a></p>
</div>
</main>
<footer class="sw-foot"><div class="sw-wrap"><div class="sw-foot-end"><span class="sw-mark sw-mark-sm"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span><span class="sw-cluster sw-cluster-4"><a href="#">Sitemap</a><a href="#">Privacy</a><a href="#">Terms</a></span></div></div></footer>
:::

It does not show "404" as a giant numeral, or a game. The one drawing it may hold is [the line figure](/components/nil/), shrugging, with the words beside it saying what happened. The number means nothing to the person who mistyped an address. On [the whole page](/patterns/not-found/) it appears once, in small print, beside the address.

## Signed out

Something for members, seen by somebody who is not signed in, is not an error and not empty. It says what signing in would open, and it offers the way in. The rest of the page stays as it is.

In a list, the locked thing is still listed, with a lock that says "Needs an account" when it is pointed at. On its own page, the place where the thing would be holds this.

::: example
<div class="sw-empty">
<span class="sw-tile sw-tile-lg">{{icon lock 24}}</span>
<p class="sw-empty-title">This lesson is for members</p>
<p class="sw-empty-line">An account is free. It opens the last five lessons and lets you comment under any of them.</p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="/patterns/forms/">{{icon enter 16}}Sign in</a><a class="sw-btn" href="/patterns/forms/">Make an account</a></p>
</div>
:::

Where a signed-in reader would find a form, a signed-out one finds one line and a button, not a dead form.

::: example column
<p class="sw-cluster sw-cluster-4 ds-fit-md"><span class="sw-quiet">Sign in to leave a comment.</span><a class="sw-btn sw-btn-sm" href="/patterns/forms/">{{icon enter 16}}Sign in</a></p>
:::

::: do
<div class="sw-stack sw-stack-3"><p class="sw-small sw-quiet">Lesson 4 of 9</p><p class="sw-h3">Light from one window</p><p class="sw-cluster sw-cluster-4"><span class="sw-quiet">{{icon lock 16}} This lesson is for members.</span><a class="sw-btn sw-btn-sm" href="/patterns/forms/">{{icon enter 16}}Sign in</a></p></div>
---
The lesson's title and its place in the course, then one line that says it is for members and the way in.
:::
::: dont
{{art locked-veil}}
---
A blurred copy of the lesson behind a panel, or a redirect to the sign in page with no word about why.
:::

## On a phone

Every one of these is a single column with a width of its own, so nothing changes. The whole-page empty state stays in the middle, and its two buttons sit side by side until they do not fit, then one under the other. Press **Phone** on the frame above.

## Related

- [Empty](/components/empty/), [Skeleton](/components/skeleton/), [Loader](/components/loader/) and [Note](/components/note/): the parts.
- [Page not found](/patterns/not-found/): the whole page a wrong address lands on.
- [Forms](/patterns/forms/): saying what happened after a button, and signing in.
- [A course](/patterns/course/): a locked lesson in a list.
- [Words](/foundations/words/): how the sentences in these states are written.
