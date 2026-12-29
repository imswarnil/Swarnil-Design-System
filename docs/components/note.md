---
title: Note
summary: A paragraph set apart from the text round it, for something worth knowing.
group: Feedback
order: 40
css: note
icon: info
---

::: anatomy
<aside class="sw-note" style="width:min(100%,30rem)">{{icon info}}<div><p><strong>Before you start</strong></p><p>The course assumes you have made one video before. If you have not, the first lesson will still make sense.</p></div></aside>
---
.sw-note | The rule | No box. One rule down its side sets the note apart, and that is enough | left
strong | A title | Two to four words that say what kind of thing this is. With the icon, it is the only thing that says so | top
div > p:last-child | The words | One or two sentences: what it is, and what to do about it. A link in them is underlined | bottom
:::

```html
<aside class="sw-note">
	<svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#info"/></svg>
	<div>
		<p><strong>Before you start</strong></p>
		<p>The course assumes you have made one video before.</p>
	</div>
</aside>
```

## Four of them

A note cannot be amber or green, because there is no amber or green. What kind it is is said by its icon and its first words.

::: example two nocode
<div><aside class="sw-note">{{icon info}}<div><p><strong>Worth knowing</strong></p><p>Lessons marked with a lock are for members. Joining is free.</p></div></aside><p class="sw-small"><b>Something to know.</b> <code>sw-note</code></p></div>
<div><aside class="sw-note">{{icon tip}}<div><p><strong>A quicker way</strong></p><p>Press the slash key anywhere to search.</p></div></aside><p class="sw-small"><b>A tip.</b> The same note with another icon</p></div>
<div><aside class="sw-note sw-note-warn">{{icon warn}}<div><p><strong>This cannot be undone</strong></p><p>Forgetting your account removes your comments and your notes with it.</p></div></aside><p class="sw-small"><b>A warning.</b> <code>sw-note-warn</code> breaks the rule into dashes. The only one that looks different, because it must not be skimmed past</p></div>
<div><aside class="sw-note sw-note-soft">{{icon megaphone}}<div><p><strong>The schedule has moved</strong></p><p>Live streams are on Thursdays from next week. <a href="#top">See the schedule</a></p></div></aside><p class="sw-small"><b>On a ground of its own.</b> <code>sw-note-soft</code>, between two sections of a page. A rule or a ground, never both</p></div>
:::

## Where it stands

Inside a page, for the one thing a reader should not miss. Or above a form, when the whole thing failed and no single field is to blame.

::: example two nocode
<div><div class="sw-prose"><p>Set the camera at eye height before anything else.</p><aside class="sw-note">{{icon tip}}<div><p><strong>No tripod?</strong></p><p>A stack of books does the same job.</p></div></aside><p>Then look at what is behind you.</p></div><p class="sw-small"><b>In running text.</b> Once a page, not once a paragraph</p></div>
<div><div class="sw-form"><aside class="sw-note sw-note-warn" role="alert">{{icon warn}}<div><p><strong>That did not send</strong></p><p>Your note is still here. Try again in a moment.</p></div></aside><div class="sw-field"><label class="sw-label" for="n-note">Your note</label><input class="sw-input" id="n-note" type="text" value="Hello from Lisbon"></div><div class="sw-form-end"><button class="sw-btn sw-btn-ink" type="button">Leave the note</button></div></div><p class="sw-small"><b>Above a form.</b> With <code>role="alert"</code>, so it is read out at once</p></div>
:::

A note stays on the page. For a line that answers something the reader just did, use a [message](/components/message/). For one that comes and goes, a [toast](/components/toast/).

## Do and do not

::: do
<aside class="sw-note sw-note-warn">{{icon warn}}<div><p><strong>The link has run out</strong></p><p>They last fifteen minutes. Ask for a new one below.</p></div></aside>
---
What happened, and what to do now. A dashed rule and a plain sentence are warning enough.
:::
::: dont
<aside class="sw-note sw-note-warn">{{icon warn}}<div><p><strong>Error</strong></p><p>Something went wrong. Please try again later.</p></div></aside>
---
It names nothing and helps with nothing.
:::

If every other paragraph is a note, none of them is.

## Accessibility

- An `<aside>` is announced as a note beside the main text. A warning that appears after an action also has `role="alert"`.
- The icon is `aria-hidden`. The title carries the meaning in words.
- Nothing about a note depends on colour: the kinds differ by icon, by title, and by a whole or a broken rule.
