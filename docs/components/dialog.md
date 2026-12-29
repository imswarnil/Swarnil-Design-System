---
title: Dialog
summary: A small window over the page, for one question that has to be answered first.
group: Feedback
order: 44
css: dialog
icon: message
---

::: anatomy soft
<dialog class="sw-dialog ds-still" open aria-labelledby="d-an-title">
<div class="sw-dialog-head"><h2 class="sw-dialog-title" id="d-an-title">Forget your account?</h2><button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon" type="button" aria-label="Close">{{icon close 16}}</button></div>
<div class="sw-dialog-body"><p>Your comments, your notes in the guestbook and your profile go with it. This cannot be undone.</p></div>
<div class="sw-dialog-end"><button class="sw-btn sw-btn-ink" type="button">Forget it all</button><button class="sw-btn sw-btn-quiet" type="button">Keep my account</button></div>
</dialog>
---
.sw-dialog-head | The head | The question, whole, as a title, and a cross that means "never mind" | right
.sw-dialog-body | The body | A sentence or two, or one [field](/components/field/). It is the part that scrolls if there is more than the window can hold | left
.sw-dialog-end | The end | The answers, in the question's own words. The one that does the thing is first and ink. The way out is quiet | right
:::

## Press one

Escape, the cross, either answer, or a press on the page behind closes it. The second is a sheet on a phone.

::: example
<button class="sw-btn" type="button" data-sw-open="#d-forget">Forget my account</button>
<button class="sw-btn" type="button" data-sw-open="#d-sheet">Sort the list</button>
<dialog class="sw-dialog" id="d-forget" data-sw-dialog aria-labelledby="d-forget-title">
<div class="sw-dialog-head"><h2 class="sw-dialog-title" id="d-forget-title">Forget your account?</h2><button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon" type="button" data-sw-close aria-label="Close">{{icon close 16}}</button></div>
<div class="sw-dialog-body"><p>Your comments, your notes in the guestbook and your profile go with it. This cannot be undone.</p></div>
<div class="sw-dialog-end"><button class="sw-btn sw-btn-ink" type="button" data-sw-close>Forget it all</button><button class="sw-btn sw-btn-quiet" type="button" data-sw-close>Keep my account</button></div>
</dialog>
<dialog class="sw-dialog sw-dialog-sheet" id="d-sheet" data-sw-dialog aria-labelledby="d-sheet-title">
<div class="sw-dialog-head"><h2 class="sw-dialog-title" id="d-sheet-title">Sort the list</h2><button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon" type="button" data-sw-close aria-label="Close">{{icon close 16}}</button></div>
<div class="sw-dialog-body"><fieldset class="sw-checks"><legend class="sw-sr">Order</legend><label class="sw-radio"><input type="radio" name="d-sort" checked><span>Newest first</span></label><label class="sw-radio"><input type="radio" name="d-sort"><span>Oldest first</span></label><label class="sw-radio"><input type="radio" name="d-sort"><span>Shortest first</span></label></fieldset></div>
<div class="sw-dialog-end"><button class="sw-btn sw-btn-ink" type="button" data-sw-close>Show the list</button></div>
</dialog>
:::

A real `<dialog>`. Opened as a modal it keeps the keyboard inside, makes the page behind unreachable, and closes on Escape, all without a script of its own. Three attributes do the rest, and `system.js` reads them.

| Attribute | Where | What it does |
| --- | --- | --- |
| `data-sw-open="#id"` | On whatever opens it | Opens that dialog with `showModal()` |
| `data-sw-close` | On anything inside | Closes it |
| `data-sw-dialog` | On the dialog | A press on the darkened page closes it too |

## Over the page

It opens with a short lift and the page behind darkens. It closes a little faster than it opened, because nobody needs to watch a thing go.

::: example nocode
<div class="ds-uneven">
<div><div class="ds-window"><p class="sw-h3 ds-dim">Your account</p><span class="ds-lines"></span><div class="ds-window-over"><dialog class="sw-dialog ds-still" open aria-label="An example"><div class="sw-dialog-head"><h2 class="sw-dialog-title">What should we call you?</h2><button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon" type="button" aria-label="Close">{{icon close 16}}</button></div><div class="sw-dialog-body"><div class="sw-field"><label class="sw-label" for="d-in-name">Your name</label><input class="sw-input" id="d-in-name" type="text" autocomplete="name"></div></div><div class="sw-dialog-end"><button class="sw-btn sw-btn-ink" type="button">Post the comment</button></div></dialog></div></div><p class="sw-small"><b>On a wide window.</b> In the middle, 30rem wide. <code>sw-dialog-wide</code> is 44rem, for the rare one that holds a short form</p></div>
<div><div class="ds-window ds-window-phone"><p class="sw-h3 ds-dim">Writing</p><span class="ds-lines"></span><div class="ds-window-over ds-window-low"><dialog class="sw-dialog ds-still" open aria-label="An example"><div class="sw-dialog-head"><h2 class="sw-dialog-title">Sort the list</h2><button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon" type="button" aria-label="Close">{{icon close 16}}</button></div><div class="sw-dialog-body"><fieldset class="sw-checks"><legend class="sw-sr">Order</legend><label class="sw-radio"><input type="radio" name="d-sort-b" checked><span>Newest first</span></label><label class="sw-radio"><input type="radio" name="d-sort-b"><span>Oldest first</span></label></fieldset></div><div class="sw-dialog-end"><button class="sw-btn sw-btn-ink" type="button">Show the list</button></div></dialog></div></div><p class="sw-small"><b>On a phone.</b> <code>sw-dialog-sheet</code> comes up from the foot of the window and fills the width, with the answers where a thumb is</p></div>
</div>
:::

There is no script and no timer in the way out: the browser keeps the window drawn until it has finished. In a browser that cannot do that yet, the dialog is simply gone, which is also fine.

## When to use it

- Before something that cannot be undone, to ask once.
- For one small thing that must be given before going on: a name, a choice between two.
- Not to say something worked (a [message](/components/message/) or a [toast](/components/toast/)), not to show something to read (a page), not to open a picture (a [lightbox](/components/lightbox/)).
- Never one that the reader did not ask for.

## Do and do not

::: do
<dialog class="sw-dialog ds-still" open aria-label="An example"><div class="sw-dialog-head"><h2 class="sw-dialog-title">Forget your account?</h2></div><div class="sw-dialog-end"><button class="sw-btn sw-btn-sm sw-btn-ink" type="button">Forget it all</button><button class="sw-btn sw-btn-sm sw-btn-quiet" type="button">Keep my account</button></div></dialog>
---
The title is the question, and the buttons answer it in its own words.
:::
::: dont
<dialog class="sw-dialog ds-still" open aria-label="An example"><div class="sw-dialog-head"><h2 class="sw-dialog-title">Are you sure?</h2></div><div class="sw-dialog-end"><button class="sw-btn sw-btn-sm sw-btn-ink" type="button">OK</button><button class="sw-btn sw-btn-sm sw-btn-quiet" type="button">Cancel</button></div></dialog>
---
Someone who reads only the buttons has no idea what they are agreeing to.
:::

## Accessibility

- Open it with `showModal()`, which `data-sw-open` does. That is what keeps the keyboard inside and hides the rest of the page from a screen reader.
- Name it with `aria-labelledby` pointing at its title.
- When it opens, the keyboard goes to the first thing in it that can be used. When it closes, the browser puts the keyboard back on the button that opened it.
- For something that cannot be undone, put `autofocus` on the safe answer or the cross, not on the button that does it.
- The window is one of the few things with a shadow, because it floats.
