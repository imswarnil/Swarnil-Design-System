---
title: Message
summary: One plain line that a page says back after you did something.
group: Feedback
order: 42
css: note
icon: check
---

::: example replay
<p class="sw-msg" role="status">{{icon check}}Done. You are on the list.</p>
:::

## When to use it

- Right where the action was, in place of the form or just under it: after a sign up, a saved setting, a sent note.
- When the answer should stay until the reader moves on.

It is one line and it has no box, no rule and no ground. For an answer that can go by itself, such as "Link copied", use a [toast](/components/toast/). For something with a title and a paragraph, use a [note](/components/note/).

## How it is built

A paragraph with a mark before it. It shares its stylesheet with the note.

```html
<p class="sw-msg" role="status">
	<svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#check"/></svg>
	Done. You are on the list.
</p>
```

It arrives with a short rise, once, because a moment ago it was not there.

## What it can say

The mark changes with what happened. The line itself looks the same.

::: example column left
<div class="sw-stack sw-stack-4" style="margin-inline:auto">
<p class="sw-msg">{{icon check}}Saved.</p>
<p class="sw-msg">{{icon mail}}Look in your inbox. The link works once, for fifteen minutes.</p>
<p class="sw-msg">{{icon clock}}Your note is waiting to be read. It will show once it has been.</p>
<p class="sw-msg">{{icon alert}}That did not send. Your note is still here, so you can try again.</p>
</div>
:::

## In place of a form

When a form has done its one job, take it away and leave the message where it stood. The reader sees that it worked and is not tempted to send it twice.

::: example column
<div style="max-width:26rem;width:100%;margin-inline:auto">
<p class="sw-h3">The letter</p>
<p class="sw-small" style="margin-top:.25rem">One email on Sundays.</p>
<p class="sw-msg" role="status" style="margin-top:1rem">{{icon check}}Done. You are on the list.</p>
</div>
:::

## Words

- Start with what happened, in a word or two: **Done.** **Saved.** **That did not send.**
- Then, if it helps, what happens next.
- Past tense for what is finished. No "successfully": if it says it was saved, it was.
- Never blame: "That address is missing its ending", not "You entered an invalid address".

::: do
"Saved."
:::
::: dont
"Your settings have been successfully updated." Six words for the same news.
:::

## Accessibility

- `role="status"` has the line read out politely when it appears. Use `role="alert"` only when something failed and the reader must know now.
- Put the keyboard on the message, or on the next sensible thing, when the form it replaced has gone.
- The mark is `aria-hidden`. The words say what happened.
