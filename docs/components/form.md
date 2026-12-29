---
title: Form
summary: How fields stand together, and where the buttons go.
group: Inputs
order: 34
css: form
icon: note
---

::: anatomy
<form class="sw-form" style="width:min(100%,24rem)" onsubmit="return false">
<div class="sw-field"><label class="sw-label" for="fm-what">What is it?</label><input class="sw-input" id="fm-what" type="text" placeholder="A live stream, a new video"></div>
<div class="sw-form-row">
<div class="sw-field"><label class="sw-label" for="fm-day">Day</label><input class="sw-input" id="fm-day" type="date"></div>
<div class="sw-field"><label class="sw-label" for="fm-time">Time</label><input class="sw-input" id="fm-time" type="time"></div>
</div>
<div class="sw-form-end"><button class="sw-btn sw-btn-ink" type="submit">Add it</button><button class="sw-btn sw-btn-quiet" type="reset">Start again</button></div>
</form>
---
.sw-form | One column | `sw-form` is layout and nothing else: [fields](/components/field/) one under another at one distance, 32rem wide at most. `sw-form-wide` lets it fill its column | right
.sw-form-row | Two that belong together | `sw-form-row`, for two halves of one answer: a day and a time. On a phone they stack | left
.sw-form-end | The line it ends on | `sw-form-end`: the button that matters first, a quiet second, at the start of the line where the eye already is | left
:::

A form that asks for one thing does not need it: that is `sw-ask`, on the [Field](/components/field/) page.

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
<div class="sw-form-end"><button class="sw-btn sw-btn-ink" type="submit">Save</button><p class="sw-form-note">You can change any of this later.</p></div>
</form>
:::

`sw-form-note`, after the buttons, holds anything that has to be said about pressing them.

## What the form says back

::: example grid nocode
<div><div class="sw-form"><div class="sw-field"><label class="sw-label" for="fb-1">Email address</label><input class="sw-input" id="fb-1" type="email" value="you@example.com" readonly></div><div class="sw-form-end"><button class="sw-btn sw-btn-ink" type="button" aria-busy="true"><span class="sw-loader" aria-hidden="true"></span>Sending</button></div></div><p class="sw-small"><b>While it is sent.</b> The button is <a class="sw-link" href="/components/button/">busy</a> and cannot be pressed twice</p></div>
<div><div class="ds-spec"><p class="sw-msg" role="status">{{icon mail}}Look in your inbox. The link works once, for fifteen minutes.</p></div><p class="sw-small"><b>When it worked.</b> The form is replaced by one plain line: a <a class="sw-link" href="/components/message/">message</a></p></div>
<div><div class="sw-form"><div class="sw-field"><label class="sw-label" for="fb-3">Email address</label><input class="sw-input" id="fb-3" type="email" value="you@example" aria-invalid="true"><p class="sw-error">{{icon alert}}That address is missing its ending</p></div><div class="sw-form-end"><button class="sw-btn sw-btn-ink" type="button">Send me a link</button></div></div><p class="sw-small"><b>When something was wrong.</b> Each field says so under itself, and the keyboard is put on the first. If the whole thing failed, a <a class="sw-link" href="/components/note/">note</a> above the form says why</p></div>
:::

## Do and do not

::: do
<div class="sw-form" style="width:100%"><div class="sw-field"><label class="sw-label" for="fd-1">Your name</label><input class="sw-input sw-input-sm" id="fd-1" type="text"></div><div class="sw-field"><label class="sw-label" for="fd-2">Your note</label><input class="sw-input sw-input-sm" id="fd-2" type="text"></div><div class="sw-form-end"><button class="sw-btn sw-btn-sm sw-btn-ink" type="button">Leave the note</button></div></div>
---
Ask for what you need to do the thing, and nothing else. The button says what will happen.
:::
::: dont
<div class="sw-form" style="width:100%"><div class="sw-form-row"><div class="sw-field"><label class="sw-label" for="fx-1">Name *</label><input class="sw-input sw-input-sm" id="fx-1" type="text"></div><div class="sw-field"><label class="sw-label" for="fx-2">Phone *</label><input class="sw-input sw-input-sm" id="fx-2" type="tel"></div></div><div class="sw-field"><label class="sw-label" for="fx-3">Company</label><input class="sw-input sw-input-sm" id="fx-3" type="text"></div><div class="sw-form-end"><button class="sw-btn sw-btn-sm sw-btn-ink" type="button" disabled>Submit</button></div></div>
---
A phone number "in case", two unrelated fields on one line, stars with a key somewhere, and a button that is off until the form is right. Every field is a reason to leave.
:::

- Mark the optional fields with the word **Optional** in the label.
- Do not use a row to save height. Two unrelated fields on one line are read as one question.
- Let the button be pressed, and say what is missing.

## Accessibility

- A real `<form>` with a real submit button, so Enter sends it.
- Groups are `<fieldset>` and `<legend>`, which are read out with every field in them.
- Order in the HTML is the order on the screen. Tab never jumps.
