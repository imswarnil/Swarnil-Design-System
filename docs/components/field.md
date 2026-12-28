---
title: Field
summary: Somewhere to type, with its question above it in words.
group: Inputs
order: 20
css: field
icon: cursor
---

::: example column
<div class="sw-field" style="max-width:24rem;width:100%;margin-inline:auto">
<label class="sw-label" for="f-name">Your name</label>
<input class="sw-input" id="f-name" type="text" autocomplete="name" aria-describedby="f-name-help">
<p class="sw-help" id="f-name-help">As you would like it shown beside a comment.</p>
</div>
:::

## When to use it

- For anything a person has to type: a name, an address, a search, a note.
- One field for one answer. If the answer is one of a few known things, it is a [choice](/components/choice/), a [radio](/components/radio/) or a select, and nobody has to type.

## What a field is made of

`sw-field` holds three things, one under another: a `sw-label`, the `sw-input`, and a line of `sw-help` if the question needs explaining. The label is always there and always in words. A placeholder is not a label: it disappears the moment someone starts typing.

The outline is the grey of small print, which is three to one against the page, so a field can be found by someone who does not see well. A hairline would not be enough.

## It answers

Step into a field and its outline turns to ink and doubles, and a quiet ring spreads round it and settles. The second line is drawn inside the field, so nothing beside it moves. Press Tab through this form to see it.

::: example column
<form class="sw-form" style="width:100%;margin-inline:auto" onsubmit="return false">
<div class="sw-field"><label class="sw-label" for="a-name">Name</label><input class="sw-input" id="a-name" type="text" autocomplete="name"></div>
<div class="sw-field"><label class="sw-label" for="a-place">Where are you writing from? <small>Optional</small></label><input class="sw-input" id="a-place" type="text" placeholder="A city, a country"></div>
</form>
:::

Someone who has asked their machine for less motion gets the same ring without the spread.

## Kinds

The same class dresses a line of text, several lines, and a select. Several lines get squarer corners, because a pill cannot hold a paragraph.

::: example column
<div class="sw-form" style="width:100%;margin-inline:auto">
<div class="sw-field"><label class="sw-label" for="k-note">A note</label><textarea class="sw-input" id="k-note" rows="3" placeholder="Say hello, or say what you were looking for"></textarea></div>
<div class="sw-field"><label class="sw-label" for="k-about">What is it about?</label><select class="sw-input" id="k-about"><option>A video</option><option>A post</option><option>Working together</option><option>Something else</option></select></div>
<div class="sw-form-row">
<div class="sw-field"><label class="sw-label" for="k-day">Day</label><input class="sw-input" id="k-day" type="date"></div>
<div class="sw-field"><label class="sw-label" for="k-count">How many</label><input class="sw-input" id="k-count" type="number" min="1" max="12" value="2" inputmode="numeric"></div>
</div>
</div>
:::

## Sizes

Two, the same two as a [button](/components/button/), so a field and its button share a line. `sw-input-sm` is for a toolbar or a filter above a list.

::: example
<input class="sw-input" type="text" aria-label="Default size" placeholder="Default" style="max-width:14rem">
<input class="sw-input sw-input-sm" type="text" aria-label="Small size" placeholder="Small" style="max-width:11rem">
:::

## With an icon, and with a button inside

`sw-input-with` wraps the field. An icon goes at its start: a search, an address. A small quiet button with `sw-input-end` goes at its end: clear what was typed, show what is hidden.

::: example column
<div class="sw-form" style="width:100%;margin-inline:auto">
<label class="sw-input-with"><span class="sw-sr">Search the site</span>{{icon search}}<input class="sw-input" type="search" placeholder="A video, a post, a tool"></label>
<div class="sw-field"><label class="sw-label" for="w-link">Your site</label><span class="sw-input-with">{{icon link}}<input class="sw-input" id="w-link" type="url" value="https://example.com" inputmode="url"><button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon sw-input-end" type="button" aria-label="Clear">{{icon close 16}}</button></span></div>
</div>
:::

## A field and its button on one line

`sw-ask` is the row for a form that asks for one thing. The field takes the room and the button sits beside it, and on a phone the button drops under. The label still goes above.

::: example column
<form class="sw-field" style="max-width:28rem;width:100%;margin-inline:auto" onsubmit="return false">
<label class="sw-label" for="ask-mail">Email address</label>
<div class="sw-ask">
<input class="sw-input" id="ask-mail" type="email" autocomplete="email">
<button class="sw-btn sw-btn-ink" type="submit">Send me the letter</button>
</div>
</form>
:::

## When something is wrong

There is no red. A field that was filled in wrongly keeps the heavy ink outline, and the reason is written under it with a mark before the words. The line arrives with a short rise, so it is noticed.

::: example column replay
<div class="sw-field" style="max-width:24rem;width:100%;margin-inline:auto">
<label class="sw-label" for="e-site">Your site</label>
<input class="sw-input" id="e-site" type="url" inputmode="url" value="https://example" aria-invalid="true" aria-describedby="e-site-error">
<p class="sw-error" id="e-site-error">{{icon alert}}That address is missing its ending, such as .com</p>
</div>
:::

- Say what is wrong and how to put it right, in one sentence. "That address is missing its ending", not "Invalid input".
- Say it when the person leaves the field or sends the form. Not on every key.
- Keep what they typed. Never empty a field because it was wrong.

## States

::: example column
<div class="sw-form" style="width:100%;margin-inline:auto">
<div class="sw-field"><label class="sw-label" for="s-off">Disabled</label><input class="sw-input" id="s-off" type="text" value="Not yours to change" disabled></div>
<div class="sw-field"><label class="sw-label" for="s-read">Read only</label><input class="sw-input" id="s-read" type="text" value="https://design.imswarnil.com/rules.md" readonly></div>
</div>
:::

Disabled is faint and cannot be reached. Read only can be selected and copied, and sits on the soft ground to say it will not change.

## Words in a field

- The label is a noun or a short question: **Your name**, **What is it about?** No colon.
- Mark the fields that are optional, not the ones that are required. Most should be required, or not there.
- Help text says what the answer is for or what shape it takes. If every field needs help text, the labels are wrong.
- A placeholder is an example of an answer, never the question.

::: do
<div class="sw-field" style="width:100%"><label class="sw-label" for="d-1">Your site</label><input class="sw-input" id="d-1" type="url" placeholder="https://example.com"></div>
---
The question is above the field and stays there.
:::
::: dont
<div class="sw-field" style="width:100%"><input class="sw-input" type="url" placeholder="Your site" aria-label="Your site"></div>
---
The question is inside the field and is gone after the first letter.
:::

## Accessibility

- Every field has a `<label>` joined to it with `for` and `id`. A search field with only an icon gets its label in `sw-sr`.
- Join help and error text to the field with `aria-describedby`, so they are read out with it.
- Mark a wrong answer with `aria-invalid="true"`. The outline and the words do the rest.
- Set `type`, `inputmode` and `autocomplete`. A phone then shows the right keyboard and offers the right saved answer.
- A field is as tall as `--sw-control`, which is big enough for a thumb.
