---
title: Empty
summary: What a list or a page shows when there is nothing in it yet.
group: Feedback
order: 56
css: empty
icon: box
---

::: example
<div class="sw-empty">
<span class="sw-tile sw-tile-lg">{{icon talk 24}}</span>
<p class="sw-empty-title">No comments yet</p>
<p class="sw-empty-line">Say what you thought, or ask about the part that was not clear.</p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#when-to-use-it">Write the first one</a></p>
</div>
:::

## When to use it

- Where a list would be, when the list has nothing in it: no comments, no notes, no results.
- On a page that will fill up later: a dashboard on its first day.

It is not for something that went wrong. If the list could not be read, that is a [note](/components/note/) that says so. Empty means there really is nothing, and that is a normal state, not a failure.

## What is in it

Three things, and never more.

1. **An icon in a tile.** The same icon that stands for the thing elsewhere: a speech mark for comments, a pen for writing. Never a drawing, a mascot or a joke.
2. **One line that says what will be here**, and a second if it helps.
3. **One action**, when the reader can do something about it. When they cannot, no button.

```html
<div class="sw-empty">
	<span class="sw-tile sw-tile-lg"><svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#talk"/></svg></span>
	<p class="sw-empty-title">No comments yet</p>
	<p class="sw-empty-line">Say what you thought, or ask about the part that was not clear.</p>
	<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="/comment">Write the first one</a></p>
</div>
```

It starts where the list would start, at the left of its column, so the page keeps its shape whether the list is full or empty.

## Nothing found

A search or a filter that matched nothing. Say what was looked for, and offer the way back.

::: example
<div class="sw-empty">
<span class="sw-tile sw-tile-lg">{{icon search 24}}</span>
<p class="sw-empty-title">Nothing for "tripod"</p>
<p class="sw-empty-line">Try a shorter word, or look through everything.</p>
<p class="sw-btns"><a class="sw-btn" href="#nothing-found">Show everything</a></p>
</div>
:::

## Nothing to do about it

When the reader cannot fill the list themselves, the line says when it will fill, and there is no button.

::: example
<div class="sw-empty">
<span class="sw-tile sw-tile-lg">{{icon date 24}}</span>
<p class="sw-empty-title">Nothing planned this week</p>
<p class="sw-empty-line">The next live stream will show here as soon as it has a date.</p>
</div>
:::

## A whole page

`sw-empty-page` sets it in the middle with room round it, for a page that has nothing else on it.

::: example column
<div class="sw-empty sw-empty-page">
<span class="sw-tile sw-tile-lg">{{icon sticky 24}}</span>
<p class="sw-empty-title">You have not written anything here yet</p>
<p class="sw-empty-line">Comments and guestbook notes you leave will be listed on this page, with a way to remove each.</p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#a-whole-page">Sign the guestbook</a></p>
</div>
:::

## Words

- The title says what is missing, plainly: **No comments yet**. "Yet" is doing honest work there: it says this will change.
- The line says what will be here or how to put it there.
- The button says what it does: **Write the first one**, not "Get started".
- Do not apologise and do not cheer. An empty list is not sad and it is not exciting.

::: do
"No comments yet"
:::
::: dont
"It is awfully quiet in here..." The reader came to find comments, not a caption.
:::

## Accessibility

- It is ordinary text, in the place the list would be, so it is read in order.
- The icon is `aria-hidden`. The title says everything it says.
- If the list empties because of something the reader did, such as a filter, put the empty state in a region with `role="status"` so the change is announced.
