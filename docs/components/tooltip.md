---
title: Tooltip
summary: The name of a thing that has no words on it, shown when you rest on it.
group: Feedback
order: 48
css: tip
icon: message
---

::: example
<button class="sw-btn sw-btn-icon sw-tip" type="button" aria-label="Copy link" data-sw-tip="Copy link">{{icon link}}</button>
<button class="sw-btn sw-btn-icon sw-tip" type="button" aria-label="Search" data-sw-tip="Search">{{icon search}}</button>
<button class="sw-btn sw-btn-icon sw-tip sw-tip-below" type="button" aria-label="Print" data-sw-tip="Print">{{icon print}}</button>
:::

Rest the pointer on one, or reach it with Tab.

## When to use it

- On a button that is only an icon, to say its name to someone who can see it but is not sure what it does.

That is the whole list. A tooltip is never shown on a touch screen, and a screen reader does not read it, so **nothing may live in a tooltip alone**. It repeats the `aria-label`. If the words matter to everyone, they go on the page: beside the button, or in a line of [help](/components/field/).

## How it is built

A class and an attribute on the thing itself. There is no extra element and no script.

```html
<button class="sw-btn sw-btn-icon sw-tip" aria-label="Copy link" data-sw-tip="Copy link">
	<svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#link"/></svg>
</button>
```

`aria-label` is the button's real name. `data-sw-tip` is the same words, drawn.

## Where it appears

Above the thing, in the middle, unless told otherwise. `sw-tip-below` puts it underneath, for something at the top of the window. Against an edge of the page, `sw-tip-start` and `sw-tip-end` hang it from that end of the thing so that it does not run off the side.

::: example
<button class="sw-btn sw-btn-sm sw-tip sw-tip-start" type="button" data-sw-tip="Hangs from the start">Start</button>
<button class="sw-btn sw-btn-sm sw-tip" type="button" data-sw-tip="In the middle">Middle</button>
<button class="sw-btn sw-btn-sm sw-tip sw-tip-end" type="button" data-sw-tip="Hangs from the end">End</button>
<button class="sw-btn sw-btn-sm sw-tip sw-tip-below" type="button" data-sw-tip="Underneath">Below</button>
:::

## When it shows

With the pointer, it waits a moment before it appears, so that a pointer crossing a toolbar does not set off a row of them. With the keyboard it is there at once, because arriving by Tab is already a deliberate act. It goes the instant you leave.

## Words in a tooltip

- The name of the thing: one to three words, the same as its `aria-label`.
- No sentence, no full stop, no instructions.
- If you want to write more than three words, the thing needs a visible label, not a tooltip.

::: do
<button class="sw-btn sw-btn-icon sw-tip" type="button" aria-label="Share" data-sw-tip="Share">{{icon share}}</button>
---
The tooltip says the button's name. So does its `aria-label`.
:::
::: dont
<button class="sw-btn sw-btn-icon sw-tip" type="button" aria-label="Share" data-sw-tip="Share this with a friend who is thinking of moving">{{icon share}}</button>
---
A sentence that half the readers will never see.
:::

## Accessibility

- The tooltip is decoration for someone using a pointer or a keyboard. The name a screen reader says comes from `aria-label`, so that must be there.
- It needs the thing to be its own box, so the class sets `position: relative`. Do not put it on something that hides what overflows it.
- It is ink on the page turned inside out, far above the contrast it needs.
