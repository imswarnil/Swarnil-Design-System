---
title: Field
summary: Somewhere to type, with its question above it in words.
group: Inputs
order: 20
css: field
icon: cursor
---

::: anatomy
<div class="sw-field" style="width:min(100%,22rem)">
<label class="sw-label" for="f-name">Your name</label>
<input class="sw-input" id="f-name" type="text" autocomplete="name" aria-describedby="f-name-help">
<p class="sw-help" id="f-name-help">As you would like it shown beside a comment.</p>
</div>
---
.sw-label | The label | Always there and always in words. A placeholder is not a label: it is gone after the first letter | left
.sw-input | The field | Outlined in the grey of small print, which is three to one against the page. A hairline would not be enough | right
.sw-help | The help | Only if the question needs explaining: what the answer is for, or what shape it takes | left
:::

```html
<div class="sw-field">
	<label class="sw-label" for="name">Your name</label>
	<input class="sw-input" id="name" type="text" autocomplete="name" aria-describedby="name-help">
	<p class="sw-help" id="name-help">As you would like it shown beside a comment.</p>
</div>
```

One field for one answer. If the answer is one of a few known things, it is a [choice](/components/choice/), a [radio](/components/radio/) or a select, and nobody has to type.

## It answers

Step into a field and its outline turns to ink and doubles, and a quiet ring spreads round it and settles. The second line is drawn inside the field, so nothing beside it moves. Press Tab through this form.

::: example column
<form class="sw-form" style="width:100%;margin-inline:auto" onsubmit="return false">
<div class="sw-field"><label class="sw-label" for="a-name">Name</label><input class="sw-input" id="a-name" type="text" autocomplete="name"></div>
<div class="sw-field"><label class="sw-label" for="a-place">Where are you writing from? <small>Optional</small></label><input class="sw-input" id="a-place" type="text" placeholder="A city, a country"></div>
<div class="sw-form-end"><button class="sw-btn sw-btn-ink" type="submit">Leave the note</button></div>
</form>
:::

With less motion asked for, the ring is there without the spread.

## Kinds

One class dresses a line of text, several lines, a select, a date and a number.

::: example two nocode
<div><div class="sw-field"><label class="sw-label" for="k-note">A note</label><textarea class="sw-input" id="k-note" rows="3" placeholder="Say hello, or say what you were looking for"></textarea></div><p class="sw-small"><b>Several lines.</b> A <code>&lt;textarea&gt;</code>. Squarer corners, because a pill cannot hold a paragraph</p></div>
<div><div class="sw-field"><label class="sw-label" for="k-about">What is it about?</label><select class="sw-input" id="k-about"><option>A video</option><option>A post</option><option>Working together</option><option>Something else</option></select></div><p class="sw-small"><b>A select.</b> For more than five known answers</p></div>
<div><div class="sw-field"><label class="sw-label" for="k-day">Day</label><input class="sw-input" id="k-day" type="date"></div><p class="sw-small"><b>A date.</b> The browser's own chooser</p></div>
<div><div class="sw-field"><label class="sw-label" for="k-count">How many</label><input class="sw-input" id="k-count" type="number" min="1" max="12" value="2" inputmode="numeric"></div><p class="sw-small"><b>A number.</b> With <code>inputmode</code>, so a phone shows the right keys</p></div>
:::

## With something beside it

::: example two nocode
<div><div class="ds-spec"><input class="sw-input" type="text" aria-label="Default size" placeholder="Default" style="max-width:11rem"><input class="sw-input sw-input-sm" type="text" aria-label="Small size" placeholder="Small" style="max-width:8rem"></div><p class="sw-small"><b>Two sizes.</b> The same two as a button. <code>sw-input-sm</code> is for a toolbar or a filter above a list</p></div>
<div><label class="sw-input-with"><span class="sw-sr">Search the site</span>{{icon search}}<input class="sw-input" type="search" placeholder="A video, a post, a tool"></label><p class="sw-small"><b>An icon at its start.</b> <code>sw-input-with</code> wraps the field: a search, an address</p></div>
<div><div class="sw-field"><label class="sw-label" for="w-link">Your site</label><span class="sw-input-with">{{icon link}}<input class="sw-input" id="w-link" type="url" value="https://example.com" inputmode="url"><button class="sw-btn sw-btn-sm sw-btn-quiet sw-btn-icon sw-input-end" type="button" aria-label="Clear">{{icon close 16}}</button></span></div><p class="sw-small"><b>A button at its end.</b> <code>sw-input-end</code> on a small quiet button: clear what was typed, show what is hidden</p></div>
<div><form class="sw-field" onsubmit="return false"><label class="sw-label" for="ask-mail">Email address</label><div class="sw-ask"><input class="sw-input" id="ask-mail" type="email" autocomplete="email"><button class="sw-btn sw-btn-ink" type="submit">Send</button></div></form><p class="sw-small"><b>Its button on the same line.</b> <code>sw-ask</code>, for a form that asks for one thing. On a phone the button drops under</p></div>
:::

## States

::: example grid nocode
<div><div class="sw-field"><label class="sw-label" for="s-opt">A line about you <small>Optional</small></label><input class="sw-input" id="s-opt" type="text"></div><p class="sw-small"><b>Optional.</b> A <code>&lt;small&gt;</code> in the label. Mark these, not the required ones</p></div>
<div><div class="sw-field"><label class="sw-label" for="s-off">Your address</label><input class="sw-input" id="s-off" type="text" value="Not yours to change" disabled></div><p class="sw-small"><b>Disabled.</b> Faint, and it cannot be reached</p></div>
<div><div class="sw-field"><label class="sw-label" for="s-read">The rule sheet</label><input class="sw-input" id="s-read" type="text" value="/rules.md" readonly></div><p class="sw-small"><b>Read only.</b> It can be selected and copied, and sits on the soft ground to say it will not change</p></div>
:::

## When something is wrong

There is no red. A field that was filled in wrongly keeps the heavy ink outline, and the reason is written under it with a mark before the words. The line arrives with a short rise, so it is noticed.

::: example replay
<div class="sw-field" style="width:min(100%,24rem)">
<label class="sw-label" for="e-site">Your site</label>
<input class="sw-input" id="e-site" type="url" inputmode="url" value="https://example" aria-invalid="true" aria-describedby="e-site-error">
<p class="sw-error" id="e-site-error">{{icon alert}}That address is missing its ending, such as .com</p>
</div>
:::

- Say it when the person leaves the field or sends the form. Not on every key.
- Keep what they typed. Never empty a field because it was wrong.

## Do and do not

::: do
<div class="sw-field" style="width:100%"><label class="sw-label" for="d-1">Your site</label><input class="sw-input" id="d-1" type="url" placeholder="https://example.com"></div>
---
The question is above the field and stays there. The placeholder is an example of an answer.
:::
::: dont
<div class="sw-field" style="width:100%"><input class="sw-input" type="url" placeholder="Your site" aria-label="Your site"></div>
---
The question is inside the field and is gone after the first letter.
:::
::: do
<div class="sw-field" style="width:100%"><label class="sw-label" for="d-2">Your site</label><input class="sw-input" id="d-2" type="url" value="https://example" aria-invalid="true"><p class="sw-error">{{icon alert}}That address is missing its ending, such as .com</p></div>
---
What is wrong and how to put it right, in one sentence.
:::
::: dont
<div class="sw-field" style="width:100%"><label class="sw-label" for="d-3">Your site:</label><input class="sw-input" id="d-3" type="url" value="https://example" aria-invalid="true"><p class="sw-error">{{icon alert}}Invalid input</p></div>
---
A colon after the label, and a reason that names nothing.
:::

- The label is a noun or a short question: **Your name**, **What is it about?**
- If every field needs help text, the labels are wrong.

## Accessibility

- Every field has a `<label>` joined to it with `for` and `id`. A search field with only an icon gets its label in `sw-sr`.
- Join help and error text to the field with `aria-describedby`, so they are read out with it.
- Mark a wrong answer with `aria-invalid="true"`. The outline and the words do the rest.
- Set `type`, `inputmode` and `autocomplete`. A phone then shows the right keyboard and offers the right saved answer.
- A field is as tall as `--sw-control`, which is big enough for a thumb.
