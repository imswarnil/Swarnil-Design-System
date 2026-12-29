---
title: Toast
summary: A line at the foot of the window that says a thing happened, and goes.
group: Feedback
order: 46
css: toast
icon: bell
---

::: anatomy
<div class="sw-toast">{{icon check}}<span>Note removed</span><button type="button">Undo</button></div>
---
.sw-toast | The line | One line on an ink ground: the page turned inside out, which is how it stands apart without a colour | left
.sw-toast > span | The words | Two or three, past tense: **Link copied**, **Saved**. A mark before them if it helps | top
.sw-toast > button | One action | It may carry one, and the usual one is **Undo**. It is the only reason to take the pointer to a toast | right
:::

## Press one

::: example
<button class="sw-btn" type="button" data-sw-toast="Link copied">Show a toast</button>
<button class="sw-btn sw-btn-quiet" type="button" data-sw-toast="Saved. Notifications are off for this device." data-sw-toast-stay="6000">A longer one, for longer</button>
:::

```html
<button class="sw-btn" data-sw-toast="Link copied">Copy link</button>
```

Put `data-sw-toast` on a button and `system.js` shows its words when the button is pressed. `data-sw-toast-stay` keeps it for longer, in thousandths of a second. Beside `data-sw-copy`, the toast waits until the copy has happened, so it never claims one that failed.

## Where it appears

In the middle of the foot of the window. It rises a short way as it appears and drops as it leaves. Press **Replay**.

::: example replay nocode
<div class="ds-window" style="max-width:34rem"><p class="sw-h3 ds-dim">A flat in two weeks</p><span class="ds-lines"></span><div class="ds-window-foot"><div class="sw-toast">{{icon check}}<span>Link copied</span></div></div></div>
:::

- It leaves in four seconds.
- No more than three are shown at once: a fourth pushes the oldest out.
- With less motion asked for, it is simply there and then not.

## With an action

An action needs a script of your own to do it, so it is asked for from a script.

```js
document.dispatchEvent(new CustomEvent('sw-toast', {
	detail: { text: 'Note removed', action: 'Undo', onAction: putItBack, stay: 6000 },
}));
```

## Do and do not

::: do
<div class="sw-toast"><span>Link copied</span></div>
---
It happened, and it needs nothing from you. No full stop on a single phrase.
:::
::: dont
<div class="sw-toast"><span>We could not save your changes. Check your connection and try again in a few minutes.</span></div>
---
Bad news that vanishes in four seconds. This is a [note](/components/note/), and it stays.
:::

Never a question, never anything the reader has to remember. If it failed, if it needs a decision, or if there is something to do next, use a [message](/components/message/) or a note.

## Accessibility

- The place toasts appear in is a live region (`role="status"`), so each one is read out politely without taking the keyboard.
- Because it leaves by itself, nothing may be said only in a toast. The page must also show that the thing happened: the button says "Copied", the row is gone, the switch has moved.
- If it has an action, keep it for at least six seconds, and offer the same action somewhere that stays.
