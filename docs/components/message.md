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

A paragraph with a mark before it: no box, no rule, no ground. It arrives with a short rise, once, because a moment ago it was not there. Press **Replay**.

```html
<p class="sw-msg" role="status">
	<svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#check"/></svg>
	Done. You are on the list.
</p>
```

## In place of a form

When a form has done its one job, take it away and leave the message where it stood. The reader sees that it worked and is not tempted to send it twice.

::: example two nocode
<div><div><p class="sw-h3">The letter</p><p class="sw-small" style="margin-top:.25rem">One email on Sundays.</p><form class="sw-field" style="margin-top:1rem" onsubmit="return false"><label class="sw-label" for="m-mail">Email address</label><div class="sw-ask"><input class="sw-input" id="m-mail" type="email" autocomplete="email"><button class="sw-btn sw-btn-ink" type="submit">Send it to me</button></div></form></div><p class="sw-small"><b>Before.</b> The form</p></div>
<div><div><p class="sw-h3">The letter</p><p class="sw-small" style="margin-top:.25rem">One email on Sundays.</p><p class="sw-msg" role="status" style="margin-top:1rem">{{icon check}}Done. You are on the list.</p></div><p class="sw-small"><b>After.</b> The message, where the form stood</p></div>
:::

## What it can say

The mark changes with what happened. The line itself looks the same.

::: example two nocode
<div><div class="ds-spec"><p class="sw-msg">{{icon check}}Saved.</p></div><p class="sw-small"><b>It worked.</b> What happened, in a word or two</p></div>
<div><div class="ds-spec"><p class="sw-msg">{{icon mail}}Look in your inbox. The link works once, for fifteen minutes.</p></div><p class="sw-small"><b>And what happens next.</b> If it helps</p></div>
<div><div class="ds-spec"><p class="sw-msg">{{icon clock}}Your note is waiting to be read. It will show once it has been.</p></div><p class="sw-small"><b>It is waiting.</b></p></div>
<div><div class="ds-spec"><p class="sw-msg" role="alert">{{icon alert}}That did not send. Your note is still here, so you can try again.</p></div><p class="sw-small"><b>It failed.</b> <code>role="alert"</code>, and never blame</p></div>
:::

For an answer that can go by itself, such as "Link copied", use a [toast](/components/toast/). For something with a title and a paragraph, use a [note](/components/note/).

## Do and do not

::: do
<p class="sw-msg">{{icon check}}Saved.</p>
---
Past tense for what is finished. If it says it was saved, it was.
:::
::: dont
<p class="sw-msg">{{icon check}}Your settings have been successfully updated.</p>
---
Six words for the same news.
:::

## Accessibility

- `role="status"` has the line read out politely when it appears. Use `role="alert"` only when something failed and the reader must know now.
- Put the keyboard on the message, or on the next sensible thing, when the form it replaced has gone.
- The mark is `aria-hidden`. The words say what happened.
