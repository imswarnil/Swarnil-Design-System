---
title: Empty
summary: What a list or a page shows when there is nothing in it yet.
group: Feedback
order: 56
css: empty
icon: box
---

::: anatomy
<div class="sw-empty">
<span class="sw-tile sw-tile-lg">{{icon talk 24}}</span>
<p class="sw-empty-title">No comments yet</p>
<p class="sw-empty-line">Say what you thought, or ask about the part that was not clear.</p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#top">Write the first one</a></p>
</div>
---
.sw-tile | An icon in a tile | The same icon that stands for the thing elsewhere: a speech mark for comments, a pen for writing. On a whole page with nothing on it, [the line figure](/components/nil/) may stand here in its place. Never any other drawing | left
.sw-empty-title | What is missing | Said plainly. "Yet" is doing honest work: it says this will change | right
.sw-empty-line | What will be here | Or how to put it there. Leave it out if the title said it all | left
.sw-btn | One action | When the reader can do something about it. When they cannot, no button | right
:::

```html
<div class="sw-empty">
	<span class="sw-tile sw-tile-lg"><svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#talk"/></svg></span>
	<p class="sw-empty-title">No comments yet</p>
	<p class="sw-empty-line">Say what you thought, or ask about the part that was not clear.</p>
	<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="/comment">Write the first one</a></p>
</div>
```

## Three kinds of nothing

::: example grid nocode
<div><div class="sw-empty"><span class="sw-tile sw-tile-lg">{{icon sticky 24}}</span><p class="sw-empty-title">No notes yet</p><p class="sw-empty-line">Be the first to sign the guestbook.</p><p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#top">Leave a note</a></p></div><p class="sw-small"><b>Nothing yet.</b> The reader can fill it, so the button says how</p></div>
<div><div class="sw-empty"><span class="sw-tile sw-tile-lg">{{icon search 24}}</span><p class="sw-empty-title">Nothing for "tripod"</p><p class="sw-empty-line">Try a shorter word, or look through everything.</p><p class="sw-btns"><a class="sw-btn" href="#top">Show everything</a></p></div><p class="sw-small"><b>Nothing found.</b> A search or a filter that matched nothing. Say what was looked for, and offer the way back</p></div>
<div><div class="sw-empty"><span class="sw-tile sw-tile-lg">{{icon date 24}}</span><p class="sw-empty-title">Nothing planned this week</p><p class="sw-empty-line">The next live stream will show here as soon as it has a date.</p></div><p class="sw-small"><b>Nothing to do about it.</b> The line says when it will fill, and there is no button</p></div>
:::

It is not for something that went wrong. If the list could not be read, that is a [note](/components/note/) that says so. Empty means there really is nothing, and that is a normal state, not a failure.

## Where it stands

Where the list would start, at the left of its column, so the page keeps its shape whether the list is full or empty.

::: example column
<div style="max-width:34rem;width:100%;margin-inline:auto;display:grid;gap:1rem">
<div class="sw-cluster sw-between" style="padding-bottom:.75rem;border-bottom:var(--sw-line-width) solid var(--sw-line)"><p class="sw-h3">Comments</p><span class="sw-small">None</span></div>
<div class="sw-empty">
<span class="sw-tile sw-tile-lg">{{icon talk 24}}</span>
<p class="sw-empty-title">No comments yet</p>
<p class="sw-empty-line">Say what you thought, or ask about the part that was not clear.</p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#top">Write the first one</a></p>
</div>
</div>
:::

## A whole page

`sw-empty-page` sets it in the middle with room round it, for a page that has nothing else on it.

::: example column
<div class="sw-empty sw-empty-page">
<span class="sw-tile sw-tile-lg">{{icon sticky 24}}</span>
<p class="sw-empty-title">You have not written anything here yet</p>
<p class="sw-empty-line">Comments and guestbook notes you leave will be listed on this page, with a way to remove each.</p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#top">Sign the guestbook</a></p>
</div>
:::

## Do and do not

::: do
<div class="sw-empty"><span class="sw-tile sw-tile-lg">{{icon talk 24}}</span><p class="sw-empty-title">No comments yet</p><p class="sw-btns"><a class="sw-btn sw-btn-sm sw-btn-ink" href="#top">Write the first one</a></p></div>
---
What is missing, and a button that says what it does.
:::
::: dont
<div class="sw-empty"><span class="sw-tile sw-tile-lg">{{icon talk 24}}</span><p class="sw-empty-title">It is awfully quiet in here</p><p class="sw-btns"><a class="sw-btn sw-btn-sm sw-btn-ink" href="#top">Get started</a></p></div>
---
The reader came to find comments, not a caption. And started on what?
:::

Do not apologise and do not cheer. An empty list is not sad and it is not exciting.

## Accessibility

- It is ordinary text, in the place the list would be, so it is read in order.
- The icon is `aria-hidden`. The title says everything it says.
- If the list empties because of something the reader did, such as a filter, put the empty state in a region with `role="status"` so the change is announced.
