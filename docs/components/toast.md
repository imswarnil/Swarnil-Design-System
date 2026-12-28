---
title: Toast
summary: A line at the foot of the window that says a thing happened, and goes.
group: Feedback
order: 46
css: toast
icon: bell
---

::: example
<button class="sw-btn" type="button" data-sw-toast="Link copied">Show a toast</button>
<button class="sw-btn sw-btn-quiet" type="button" data-sw-toast="Saved. Notifications are off for this device." data-sw-toast-stay="6000">A longer one</button>
:::

## When to use it

- To confirm something small that has already happened and needs nothing more: copied, saved, added.
- When the reader is going to carry on doing what they were doing.

A toast leaves in four seconds, so it is never the only place something important is said. If it failed, if it needs a decision, or if the reader has to do something next, use a [message](/components/message/) or a [note](/components/note/), which stay.

## What it looks like

One line on an ink ground, in the middle of the foot of the window. It is the page turned inside out, which is how it stands apart without a colour.

::: example
<div class="sw-toast"><span>Link copied</span></div>
<div class="sw-toast">{{icon check}}<span>Saved</span></div>
:::

## From HTML

Put `data-sw-toast` on a button and `system.js` shows its words when the button is pressed. `data-sw-toast-stay` keeps it for longer, in thousandths of a second, for a line that takes longer to read.

```html
<button class="sw-btn" data-sw-toast="Link copied">Copy link</button>
```

It goes beside `data-sw-copy`: one copies, the other says so. On a copy button the toast waits until the copy has happened, so it never claims one that failed.

## With one action

A toast may carry one action, and the usual one is **Undo**. It is the only reason to take the pointer to a toast.

::: example
<div class="sw-toast"><span>Note removed</span><button type="button">Undo</button></div>
:::

An action needs a script of your own to do it, so it is asked for from a script:

```js
document.dispatchEvent(new CustomEvent('sw-toast', {
	detail: { text: 'Note removed', action: 'Undo', onAction: putItBack, stay: 6000 },
}));
```

## How it comes and goes

It rises a short way as it appears and drops as it leaves. No more than three are shown at once: a fourth pushes the oldest out. With less motion asked for, it is simply there and then not.

## Words in a toast

- Two or three words, past tense: **Link copied**, **Saved**, **Note removed**.
- No full stop on a single phrase. A sentence gets one.
- Never a question, never bad news, never anything the reader has to remember.

::: do
<div class="sw-toast"><span>Link copied</span></div>
---
It happened, and it needs nothing from you.
:::
::: dont
<div class="sw-toast"><span>We could not save your changes. Check your connection and try again in a few minutes.</span></div>
---
Bad news that vanishes in four seconds. This is a note, and it stays.
:::

## Accessibility

- The place toasts appear in is a live region (`role="status"`), so each one is read out politely without taking the keyboard.
- Because it leaves by itself, nothing may be said only in a toast. The page must also show that the thing happened: the button says "Copied", the row is gone, the switch has moved.
- If it has an action, keep it for at least six seconds, and offer the same action somewhere that stays.
