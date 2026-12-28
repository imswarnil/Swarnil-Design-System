---
title: Radio
summary: One of a few, with all of them in view.
group: Inputs
order: 24
css: check
icon: record
---

::: example column
<fieldset class="sw-checks" style="margin-inline:auto">
<legend class="sw-label">How often?</legend>
<label class="sw-radio"><input type="radio" name="r-often" checked><span>Every post<small>As soon as it is out.</small></span></label>
<label class="sw-radio"><input type="radio" name="r-often"><span>Once a week<small>On Sunday, everything from that week.</small></span></label>
<label class="sw-radio"><input type="radio" name="r-often"><span>Once a month</span></label>
</fieldset>
:::

## When to use it

- For one answer out of two to six, when it helps to see every option before choosing.
- When each option needs a line of explanation.

For two to five short options on one line, a [choice](/components/choice/) takes less room. For more than six, use a select. For any number of answers, use [tick boxes](/components/checkbox/).

## How it is built

A real `<input type="radio">` inside its `<label>`. Radios that share a `name` are one question: choosing one lets go of the others.

```html
<fieldset class="sw-checks">
	<legend class="sw-label">How often?</legend>
	<label class="sw-radio"><input type="radio" name="often" checked><span>Every post</span></label>
	<label class="sw-radio"><input type="radio" name="often"><span>Once a week</span></label>
</fieldset>
```

It shares its stylesheet, and the `sw-checks` group, with the [tick box](/components/checkbox/).

## The centre grows in

Choose one and its centre grows from nothing to full. The one you left empties at once. Press these.

::: example
<fieldset class="sw-checks sw-checks-row">
<legend class="sw-sr">Size</legend>
<label class="sw-radio"><input type="radio" name="r-size" checked><span>Small</span></label>
<label class="sw-radio"><input type="radio" name="r-size"><span>Medium</span></label>
<label class="sw-radio"><input type="radio" name="r-size"><span>Large</span></label>
</fieldset>
:::

## States

::: example
<label class="sw-radio"><input type="radio" name="r-st1"><span>Off</span></label>
<label class="sw-radio"><input type="radio" name="r-st2" checked><span>On</span></label>
<label class="sw-radio"><input type="radio" name="r-st3" disabled><span>Not available</span></label>
<label class="sw-radio"><input type="radio" name="r-st4" checked disabled><span>On, and fixed</span></label>
:::

## Start with one chosen

A set of radios should arrive with the most likely answer already chosen. A radio cannot be unchosen by pressing it again, so a set with nothing chosen is a state nobody can get back to. If "none" is a real answer, make it an option.

::: do
<fieldset class="sw-checks"><legend class="sw-label">Send me</legend><label class="sw-radio"><input type="radio" name="r-do" checked><span>Everything</span></label><label class="sw-radio"><input type="radio" name="r-do"><span>Nothing for now</span></label></fieldset>
---
"Nothing" is an option, and one is chosen from the start.
:::
::: dont
<fieldset class="sw-checks"><legend class="sw-label">Send me</legend><label class="sw-radio"><input type="radio" name="r-dont"><span>Videos</span></label><label class="sw-radio"><input type="radio" name="r-dont"><span>Writing</span></label></fieldset>
---
Nothing chosen, and no way to choose both. This question wanted tick boxes.
:::

## Words beside a radio

- Each option is a short noun or phrase, written the same way as the others.
- Put them in an order a reader would expect: smallest first, most likely first, or by time.
- The question is the `<legend>`.

## Accessibility

- The set is a `<fieldset>` with a `<legend>`.
- Tab arrives at the chosen radio. The arrow keys move between the options and choose as they go.
- The target is the whole label.
- Chosen and not chosen differ by a filled centre, not by a colour.
