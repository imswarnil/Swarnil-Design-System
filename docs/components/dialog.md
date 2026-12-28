---
title: Dialog
summary: A small window over the page, for one question that has to be answered first.
group: Feedback
order: 44
css: dialog
icon: message
---

::: example
<button class="sw-btn" type="button" data-sw-open="#d-forget">Forget my account</button>
<dialog class="sw-dialog" id="d-forget" data-sw-dialog aria-labelledby="d-forget-title">
<div class="sw-dialog-head"><h2 class="sw-dialog-title" id="d-forget-title">Forget your account?</h2><button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon" type="button" data-sw-close aria-label="Close">{{icon close 16}}</button></div>
<div class="sw-dialog-body"><p>Your comments, your notes in the guestbook and your profile go with it. This cannot be undone.</p></div>
<div class="sw-dialog-end"><button class="sw-btn sw-btn-ink" type="button" data-sw-close>Forget it all</button><button class="sw-btn sw-btn-quiet" type="button" data-sw-close>Keep my account</button></div>
</dialog>
:::

Press the button. Escape, the cross, either answer, or a press on the page behind closes it.

## When to use it

- Before something that cannot be undone, to ask once.
- For one small thing that must be given before going on: a name, a choice between two.

A dialog stops everything else, so it has to be worth stopping for. Do not use one to say something worked (a [message](/components/message/) or a [toast](/components/toast/)), to show something to read (a page), or to open a picture (a [lightbox](/components/lightbox/)). And never open one that the reader did not ask for.

## How it is built

A real `<dialog>`. Opened as a modal it keeps the keyboard inside, makes the page behind unreachable, and closes on Escape, all without a script of its own.

```html
<button class="sw-btn" data-sw-open="#forget">Forget my account</button>

<dialog class="sw-dialog" id="forget" data-sw-dialog aria-labelledby="forget-title">
	<div class="sw-dialog-head">
		<h2 class="sw-dialog-title" id="forget-title">Forget your account?</h2>
		<button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon" data-sw-close aria-label="Close">
			<svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#close"/></svg>
		</button>
	</div>
	<div class="sw-dialog-body"><p>This cannot be undone.</p></div>
	<div class="sw-dialog-end">
		<button class="sw-btn sw-btn-ink" data-sw-close>Forget it all</button>
		<button class="sw-btn sw-btn-quiet" data-sw-close>Keep my account</button>
	</div>
</dialog>
```

Three attributes do the work, and `system.js` reads them: `data-sw-open="#id"` on whatever opens it, `data-sw-close` on anything inside that closes it, and `data-sw-dialog` on the dialog so that a press on the darkened page closes it too.

## What is in it

::: example soft
<dialog class="sw-dialog" open style="position:static" aria-labelledby="d-in-title">
<div class="sw-dialog-head"><h2 class="sw-dialog-title" id="d-in-title">What should we call you?</h2><button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon" type="button" aria-label="Close">{{icon close 16}}</button></div>
<div class="sw-dialog-body"><div class="sw-field"><label class="sw-label" for="d-in-name">Your name</label><input class="sw-input" id="d-in-name" type="text" autocomplete="name"><p class="sw-help">Shown beside your comment.</p></div></div>
<div class="sw-dialog-end"><button class="sw-btn sw-btn-ink" type="button">Post the comment</button><button class="sw-btn sw-btn-quiet" type="button">Not now</button></div>
</dialog>
:::

- **The head**: the question, as a title, and a cross that means "never mind".
- **The body**: a sentence or two, or one [field](/components/field/). It is the part that scrolls if there is more than the window can hold.
- **The end**: the answers. The one that does the thing comes first and is ink. The way out is quiet.

It is 30rem wide. `sw-dialog-wide` is 44rem, for the rare one that holds a short form.

## Opening and closing

It opens with a short lift and the page behind darkens. It closes a little faster than it opened, because nobody needs to watch a thing go. There is no script and no timer in this: the browser keeps the window drawn until the way out has finished. In a browser that cannot do that yet, the dialog is simply gone, which is also fine.

## On a phone

`sw-dialog-sheet` turns the dialog into a sheet on a narrow screen. It comes up from the foot of the window and fills the width, with the answers where a thumb is. On anything wider it is the ordinary dialog.

::: example
<button class="sw-btn" type="button" data-sw-open="#d-sheet">Sort the list</button>
<dialog class="sw-dialog sw-dialog-sheet" id="d-sheet" data-sw-dialog aria-labelledby="d-sheet-title">
<div class="sw-dialog-head"><h2 class="sw-dialog-title" id="d-sheet-title">Sort the list</h2><button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon" type="button" data-sw-close aria-label="Close">{{icon close 16}}</button></div>
<div class="sw-dialog-body"><fieldset class="sw-checks"><legend class="sw-sr">Order</legend><label class="sw-radio"><input type="radio" name="d-sort" checked><span>Newest first</span></label><label class="sw-radio"><input type="radio" name="d-sort"><span>Oldest first</span></label><label class="sw-radio"><input type="radio" name="d-sort"><span>Shortest first</span></label></fieldset></div>
<div class="sw-dialog-end"><button class="sw-btn sw-btn-ink" type="button" data-sw-close>Show the list</button></div>
</dialog>
:::

Open this page on a phone, or make the window narrow, and press the button.

## Words in a dialog

- The title is the question, whole: **Forget your account?** Not "Are you sure?" and not "Confirm".
- The body says what will happen, in a sentence.
- The buttons answer the question in its own words: **Forget it all**, **Keep my account**. Never "Yes" and "No", and never "OK" and "Cancel".

::: do
"Forget your account?" with "Forget it all" and "Keep my account".
:::
::: dont
"Are you sure?" with "OK" and "Cancel". Someone who reads only the buttons has no idea what they are agreeing to.
:::

## Accessibility

- Open it with `showModal()`, which `data-sw-open` does. That is what keeps the keyboard inside and hides the rest of the page from a screen reader.
- Name it with `aria-labelledby` pointing at its title.
- When it opens, the keyboard goes to the first thing in it that can be used. When it closes, the browser puts the keyboard back on the button that opened it.
- For something that cannot be undone, the first thing in the dialog should be the safe answer or the cross, not the button that does it. Put `autofocus` on the one you want.
- The window is one of the few things with a shadow, because it floats.
