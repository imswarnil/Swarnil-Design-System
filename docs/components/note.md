---
title: Note
summary: A paragraph set apart from the text round it, for something worth knowing.
group: Feedback
order: 40
css: note
icon: info
---

::: example column
<aside class="sw-note" style="max-width:36rem;margin-inline:auto">{{icon info}}<div><p><strong>Before you start</strong></p><p>The course assumes you have made one video before. If you have not, the first lesson will still make sense.</p></div></aside>
:::

## When to use it

- Inside a page, for the one thing a reader should not miss: a warning before a step, something that changed, a tip that saves time.
- Above a form, when the whole thing failed and no single field is to blame.

A note stays on the page. For a line that answers something the reader just did, use a [message](/components/message/). For one that comes and goes, a [toast](/components/toast/). And if every other paragraph is a note, none of them is.

## How it is built

An `<aside>` with an icon and a `<div>` of ordinary paragraphs. The first paragraph can be a title, in `<strong>`.

```html
<aside class="sw-note">
	<svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#info"/></svg>
	<div>
		<p><strong>Before you start</strong></p>
		<p>The course assumes you have made one video before.</p>
	</div>
</aside>
```

It has no box. One rule down its side sets it apart, and that is enough.

## What kind it is

A note cannot be amber or green, because there is no amber or green. What kind it is is said by its icon and its first words.

::: example column
<div class="sw-stack" style="max-width:36rem;width:100%;margin-inline:auto">
<aside class="sw-note">{{icon info}}<div><p><strong>Worth knowing</strong></p><p>Lessons marked with a lock are for members. Joining is free.</p></div></aside>
<aside class="sw-note">{{icon tip}}<div><p><strong>A quicker way</strong></p><p>Press the slash key anywhere to search.</p></div></aside>
<aside class="sw-note sw-note-warn">{{icon warn}}<div><p><strong>This cannot be undone</strong></p><p>Forgetting your account removes your comments and your notes with it.</p></div></aside>
</div>
:::

`sw-note-warn` breaks the rule into dashes. It is the only one that looks different, because it is the only one that must not be skimmed past.

## On a ground of its own

`sw-note-soft` takes the rule away and puts the note on the soft ground. Use it for a note that stands between two sections of a page, not inside running text.

::: example column
<aside class="sw-note sw-note-soft" style="max-width:36rem;margin-inline:auto">{{icon megaphone}}<div><p><strong>The schedule has moved</strong></p><p>Live streams are on Thursdays from next week. <a href="#on-a-ground-of-its-own">See the schedule</a></p></div></aside>
:::

A rule or a ground, never both.

## Words in a note

- A title of two to four words that says what kind of thing this is: **This cannot be undone**, not "Warning".
- Then one or two sentences. What it is, and what to do about it.
- A link inside a note is underlined, as in any running text.
- No exclamation marks. A dashed rule and a plain sentence are warning enough.

::: do
<aside class="sw-note sw-note-warn">{{icon warn}}<div><p><strong>The link has run out</strong></p><p>They last fifteen minutes. Ask for a new one below.</p></div></aside>
---
What happened, and what to do now.
:::
::: dont
<aside class="sw-note sw-note-warn">{{icon warn}}<div><p><strong>Error</strong></p><p>Something went wrong. Please try again later.</p></div></aside>
---
It names nothing and helps with nothing.
:::

## Accessibility

- An `<aside>` is announced as a note beside the main text. A warning that appears after an action should also have `role="alert"`, so it is read out at once.
- The icon is `aria-hidden`. The title carries the meaning in words.
- Nothing about a note depends on colour: the kinds differ by icon, by title, and by a whole or a broken rule.
