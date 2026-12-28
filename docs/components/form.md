---
title: Form
summary: How fields stand together, and where the buttons go.
group: Inputs
order: 34
css: form
icon: note
---

::: example column
<form class="sw-form" style="width:100%;margin-inline:auto" onsubmit="return false">
<div class="sw-field"><label class="sw-label" for="fm-name">Your name</label><input class="sw-input" id="fm-name" type="text" autocomplete="name"></div>
<div class="sw-field"><label class="sw-label" for="fm-note">Your note</label><textarea class="sw-input" id="fm-note" rows="3"></textarea><p class="sw-help">Shown on the guestbook once it has been read.</p></div>
<label class="sw-check"><input type="checkbox"><span>Email me if there is a reply</span></label>
<div class="sw-form-end"><button class="sw-btn sw-btn-ink" type="submit">Leave the note</button><button class="sw-btn sw-btn-quiet" type="reset">Start again</button></div>
</form>
:::

## When to use it

`sw-form` is layout and nothing else. It stands [fields](/components/field/), [tick boxes](/components/checkbox/) and the rest one under another at one distance, and keeps the whole form to a width a line of typing is comfortable in.

A form that asks for one thing does not need it: that is `sw-ask`, on the [Field](/components/field/) page.

## One column

Fields go one under another. A reader's eye goes straight down, the keyboard goes straight down, and a phone needs nothing changed. A form is 32rem wide at most. `sw-form-wide` lets it fill its column when it stands beside something else.

## Two that belong together

`sw-form-row` sets two short fields side by side when they are two halves of one answer: a day and a time, a first name and a last. On a phone they stack.

::: example column
<form class="sw-form" style="width:100%;margin-inline:auto" onsubmit="return false">
<div class="sw-form-row">
<div class="sw-field"><label class="sw-label" for="fr-day">Day</label><input class="sw-input" id="fr-day" type="date"></div>
<div class="sw-field"><label class="sw-label" for="fr-time">Time</label><input class="sw-input" id="fr-time" type="time"></div>
</div>
<div class="sw-field"><label class="sw-label" for="fr-what">What is it?</label><input class="sw-input" id="fr-what" type="text" placeholder="A live stream, a new video"></div>
</form>
:::

Do not use it to save height. Two unrelated fields on one line are read as one question.

## Groups

A long form is cut into parts, each a `<fieldset class="sw-form-group">` with its name in the `<legend>`. The legend carries a hairline above it, and a `<small>` inside it adds a line of explanation.

::: example column
<form class="sw-form" style="width:100%;margin-inline:auto" onsubmit="return false">
<fieldset class="sw-form-group">
<legend>Profile<small>Shown beside anything you write here.</small></legend>
<div class="sw-field"><label class="sw-label" for="fg-name">Name</label><input class="sw-input" id="fg-name" type="text" autocomplete="name"></div>
<div class="sw-field"><label class="sw-label" for="fg-line">A line about you <small>Optional</small></label><input class="sw-input" id="fg-line" type="text"></div>
</fieldset>
<fieldset class="sw-form-group">
<legend>Notifications</legend>
<label class="sw-check"><input type="checkbox" checked><span>New videos</span></label>
<label class="sw-check"><input type="checkbox"><span>New writing</span></label>
</fieldset>
<div class="sw-form-end"><button class="sw-btn sw-btn-ink" type="submit">Save</button></div>
</form>
:::

## The line it ends on

`sw-form-end` holds the buttons, the one that matters first, and after them anything that has to be said about pressing them, in `sw-form-note`.

::: example column
<form class="sw-form" style="width:100%;margin-inline:auto" onsubmit="return false">
<div class="sw-field"><label class="sw-label" for="fe-mail">Email address</label><input class="sw-input" id="fe-mail" type="email" autocomplete="email"></div>
<div class="sw-form-end"><button class="sw-btn sw-btn-ink" type="submit">Send me a link</button><p class="sw-form-note">No password. The link works once, for fifteen minutes.</p></div>
</form>
:::

- One ink button. A second action is quiet.
- The button says what will happen: **Leave the note**, **Send me a link**. Never "Submit".
- The buttons are at the start of the line, under the fields, where the eye already is.

## What the form says back

- While it is being sent, the button is [busy](/components/button/) and cannot be pressed twice.
- When it worked, the form is replaced by one plain line: a [message](/components/message/).
- When something was wrong, each field says so under itself, and the keyboard is put on the first of them. If the whole thing failed, a [note](/components/note/) above the form says why and what to do.

## Rules

::: do
Ask for what you need to do the thing, and nothing else. A name and a note.
:::
::: dont
A phone number "in case". Every field is a reason to leave.
:::
::: do
Mark the optional fields with the word **Optional** in the label.
:::
::: dont
A star beside the required ones and a key to the star at the bottom.
:::

## Accessibility

- A real `<form>` with a real submit button, so Enter sends it.
- Groups are `<fieldset>` and `<legend>`, which are read out with every field in them.
- Order in the HTML is the order on the screen. Tab never jumps.
- Do not disable the submit button until the form is right. Let it be pressed, and say what is missing.
