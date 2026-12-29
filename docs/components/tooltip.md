---
title: Tooltip
summary: The name of a thing that has no words on it, shown when you rest on it.
group: Feedback
order: 48
css: tip
icon: message
---

::: example
<button class="sw-btn sw-btn-icon sw-tip ds-tip-on" type="button" aria-label="Copy link" data-sw-tip="Copy link">{{icon link}}</button>
<button class="sw-btn sw-btn-icon sw-tip" type="button" aria-label="Search" data-sw-tip="Search">{{icon search}}</button>
<button class="sw-btn sw-btn-icon sw-tip sw-tip-below" type="button" aria-label="Print" data-sw-tip="Print">{{icon print}}</button>
:::

The first is drawn showing. Rest the pointer on the others, or reach them with Tab.

```html
<button class="sw-btn sw-btn-icon sw-tip" aria-label="Copy link" data-sw-tip="Copy link">
	<svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#link"/></svg>
</button>
```

A class and an attribute on the thing itself. There is no extra element and no script. `aria-label` is the button's real name. `data-sw-tip` is the same words, drawn.

## Where it appears

::: example four nocode
<div><div class="ds-spec ds-tip-room"><button class="sw-btn sw-btn-sm sw-tip ds-tip-on" type="button" data-sw-tip="In the middle">Middle</button></div><p class="sw-small"><b>Above.</b> In the middle, unless told otherwise</p></div>
<div><div class="ds-spec ds-tip-room"><button class="sw-btn sw-btn-sm sw-tip sw-tip-below ds-tip-on" type="button" data-sw-tip="Underneath">Below</button></div><p class="sw-small"><b>Below.</b> <code>sw-tip-below</code>, for something at the top of the window</p></div>
<div><div class="ds-spec ds-tip-room" style="justify-content:flex-start"><button class="sw-btn sw-btn-sm sw-tip sw-tip-start ds-tip-on" type="button" data-sw-tip="Hangs from the start">Start</button></div><p class="sw-small"><b>From the start.</b> <code>sw-tip-start</code>, against the left edge of a page</p></div>
<div><div class="ds-spec ds-tip-room" style="justify-content:flex-end"><button class="sw-btn sw-btn-sm sw-tip sw-tip-end ds-tip-on" type="button" data-sw-tip="Hangs from the end">End</button></div><p class="sw-small"><b>From the end.</b> <code>sw-tip-end</code>, against the right</p></div>
:::

## When it shows

- **With the pointer** it waits a moment, so that a pointer crossing a toolbar does not set off a row of them.
- **With the keyboard** it is there at once, because arriving by Tab is already a deliberate act.
- It goes the instant you leave.
- **On a touch screen** it never shows, and a screen reader does not read it.

So nothing may live in a tooltip alone. It repeats the `aria-label`. If the words matter to everyone, they go on the page: beside the button, or in a line of [help](/components/field/).

## On a row of marks

Where it belongs first: buttons that are only an icon.

::: example
<div class="sw-share">
<span class="sw-share-label">Share</span>
<button class="sw-btn sw-btn-sm" type="button">{{icon link 16}}<span>Copy link</span></button>
<a class="sw-btn sw-btn-sm sw-btn-icon sw-tip" href="#top" aria-label="Share on X" data-sw-tip="X">{{brand x 16}}</a>
<a class="sw-btn sw-btn-sm sw-btn-icon sw-tip ds-tip-on" href="#top" aria-label="Share on WhatsApp" data-sw-tip="WhatsApp">{{brand whatsapp 16}}</a>
<a class="sw-btn sw-btn-sm sw-btn-icon sw-tip" href="#top" aria-label="Send by email" data-sw-tip="Email">{{icon mail 16}}</a>
</div>
:::

"Copy link" has its words on it, so it has no tooltip.

## On an icon that stands for a word

A mark that says what kind of thing a line is, or that it is locked, is not a button, so it has no `aria-label` of its own to repeat. Make it an image with a name: a `span` with `role="img"` and `aria-label` round the icon, and `sw-tip` with the same word. A screen reader reads the name, the pointer gets the tooltip, and the word is not printed on every line of a list.

::: example
<p class="sw-byline ds-tip-room"><span><span class="sw-tip ds-tip-on" role="img" aria-label="Video" data-sw-tip="Video">{{icon play 14}}</span>11 min</span><span class="sw-tip" role="img" aria-label="Open to anyone" data-sw-tip="Open to anyone">{{icon open 14}}</span><span>{{icon layers 14}}Unit 1</span></p>
:::

```html
<span class="sw-tip" role="img" aria-label="Video" data-sw-tip="Video">
  <svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#play"/></svg>
</span>11 min
```

The icon cannot be reached by the keyboard, so the thing it sits in shows the word when the keyboard arrives there: the [list of lessons](/patterns/course/#an-icon-not-a-word) does. And because a touch screen shows no tooltip, a mark that stops somebody doing something is also explained once, in words, near the list.

## On a name that was cut

The other place: a name kept to one line in a narrow list, with the whole of it in the tooltip of its own link. The link's words are still the whole name. The list of lessons beside a lesson does this, and it cuts a name only where the tooltip is there to finish it. See [a name keeps to one line](/patterns/course/#a-name-keeps-to-one-line).

## Do and do not

::: do
<div class="ds-spec ds-tip-room"><button class="sw-btn sw-btn-icon sw-tip ds-tip-on" type="button" aria-label="Share" data-sw-tip="Share">{{icon share}}</button></div>
---
The name of the thing: one to three words, the same as its `aria-label`.
:::
::: dont
<div class="ds-spec ds-tip-room" style="padding-top:4.5rem"><button class="sw-btn sw-btn-icon sw-tip ds-tip-on" type="button" aria-label="Share" data-sw-tip="Share this with a friend who is thinking of moving">{{icon share}}</button></div>
---
A sentence that half the readers will never see. More than three words needs a visible label.
:::

## Accessibility

- The tooltip is decoration for someone using a pointer or a keyboard. The name a screen reader says comes from `aria-label`, so that must be there. On an icon that is not a button, `aria-label` needs `role="img"` beside it, or it is not read.
- It needs the thing to be its own box, so the class sets `position: relative`. Do not put it on something that hides what overflows it.
- It is ink on the page turned inside out, far above the contrast it needs.
