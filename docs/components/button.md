---
title: Button
summary: A pill you press. One is ink, the rest are quiet.
group: Actions
order: 10
css: btn
icon: press
---

::: example
<button class="sw-btn sw-btn-ink">Subscribe</button>
<button class="sw-btn">Read the post</button>
<button class="sw-btn sw-btn-quiet">Not now</button>
:::

## When to use it

- For something that **happens**: send, save, open, play, copy.
- For the one link on a page that is the reason the page exists, such as "Watch on YouTube".

For going somewhere else, use a link. A row of five buttons is a list of links wearing costumes.

## Three weights

A button is the soft ground by default. One per view may be ink: the thing you most want pressed. `sw-btn-quiet` has no ground until the pointer is on it, for the action beside the main one.

::: example
<button class="sw-btn sw-btn-ink">Ink: the one that matters</button>
<button class="sw-btn">Default</button>
<button class="sw-btn sw-btn-quiet">Quiet</button>
:::

::: do
<p class="sw-btns"><button class="sw-btn sw-btn-ink">Send</button><button class="sw-btn sw-btn-quiet">Cancel</button></p>
---
One ink button. The eye goes there first, and the other choice is still easy to find.
:::
::: dont
<p class="sw-btns"><button class="sw-btn sw-btn-ink">Send</button><button class="sw-btn sw-btn-ink">Save draft</button><button class="sw-btn sw-btn-ink">Preview</button></p>
---
Three ink buttons. When everything is the main action, nothing is.
:::

## Sizes

Two. The default is as tall as a field, so the two sit on one line in a form. `sw-btn-sm` is for a toolbar, a card, or the corner of a window of code.

::: example
<button class="sw-btn">Default</button>
<button class="sw-btn sw-btn-sm">Small</button>
:::

## With an icon

An icon goes before the words and says the same thing the words do. With no words, the button is a circle and must be given a name with `aria-label`.

::: example
<button class="sw-btn sw-btn-ink">{{icon start}}Watch</button>
<button class="sw-btn">{{icon copy}}Copy link</button>
<button class="sw-btn sw-btn-icon" aria-label="Search">{{icon search}}</button>
:::

## States

A button answers the pointer by going one ground deeper, and a press by giving a little. Focus from the keyboard draws the ring. A button that cannot be used is faint and says nothing to the pointer.

::: example
<button class="sw-btn">Rest</button>
<button class="sw-btn" aria-pressed="true">Pressed (on)</button>
<button class="sw-btn" disabled>Disabled</button>
<button class="sw-btn sw-btn-ink" disabled>Disabled</button>
:::

`aria-pressed="true"` is a button that stays on: a filter, a mute switch. It takes the ink ground, so its state can be seen without colour.

## Busy

A button that has been pressed and is waiting for an answer says so: `aria-busy="true"`, a [loader](/components/loader/) before the words, and the words in the present tense. It cannot be pressed a second time.

::: example
<button class="sw-btn sw-btn-ink" aria-busy="true"><span class="sw-loader" aria-hidden="true"></span>Sending</button>
<button class="sw-btn" aria-busy="true"><span class="sw-loader" aria-hidden="true"></span>Saving</button>
:::

## A link that looks like a button

The class works on a link. Use it when the thing goes somewhere but is the main action of the page.

::: example
<a class="sw-btn sw-btn-ink" href="#a-link-that-looks-like-a-button">Read the first chapter</a>
:::

## Full width

`sw-btn-full` fills its column, for a narrow form or a phone.

::: example column
<div style="max-width:20rem;width:100%;margin-inline:auto"><button class="sw-btn sw-btn-ink sw-btn-full">Send me the letter</button></div>
:::

## Words on a button

- A verb, and what it acts on if that is not obvious: **Send**, **Copy link**, **Watch on YouTube**.
- Sentence case. No full stop.
- Two or three words. If it needs five, the sentence belongs above the button.
- Never "Click here", "Submit" or "OK". Say what will happen.

## Accessibility

- Use a real `<button>` for an action and a real `<a>` for a place. Both take the keyboard for free.
- An icon button has an `aria-label`. An icon beside words is `aria-hidden`.
- Do not take the ring away. It is the only way someone using a keyboard knows where they are.
- `disabled` removes a button from the keyboard. If the reason is not obvious, say it in a line beside the button.
