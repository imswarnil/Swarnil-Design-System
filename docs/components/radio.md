---
title: Radio
summary: One of a few, with all of them in view.
group: Inputs
order: 24
css: check
icon: record
---

::: anatomy
<fieldset class="sw-checks">
<legend class="sw-label">How often?</legend>
<label class="sw-radio"><input type="radio" name="r-often" checked><span>Every post<small>As soon as it is out.</small></span></label>
<label class="sw-radio"><input type="radio" name="r-often"><span>Once a week<small>On Sunday, everything from that week.</small></span></label>
<label class="sw-radio"><input type="radio" name="r-often"><span>Once a month</span></label>
</fieldset>
---
legend | The question | The `<legend>` of the set. It shares `sw-checks`, and its stylesheet, with the [tick box](/components/checkbox/) | right
.sw-radio > input | The radio | A real `<input type="radio">` inside its `<label>`. Radios that share a `name` are one question: choosing one lets go of the others | left
small | A line of explanation | When each option needs one, radios are the right part | right
:::

```html
<fieldset class="sw-checks">
	<legend class="sw-label">How often?</legend>
	<label class="sw-radio"><input type="radio" name="often" checked><span>Every post</span></label>
	<label class="sw-radio"><input type="radio" name="often"><span>Once a week</span></label>
</fieldset>
```

For one answer out of two to six, when it helps to see every option before choosing. For short options on one line, a [choice](/components/choice/) takes less room. For more than six, a select. For any number of answers, [tick boxes](/components/checkbox/).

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

::: example four nocode
<div><div class="ds-spec"><label class="sw-radio"><input type="radio" name="r-st1"><span>Off</span></label></div><p class="sw-small"><b>Not chosen.</b> An empty ring</p></div>
<div><div class="ds-spec"><label class="sw-radio"><input type="radio" name="r-st2" checked><span>On</span></label></div><p class="sw-small"><b>Chosen.</b> A filled centre, not a colour</p></div>
<div><div class="ds-spec"><label class="sw-radio"><input type="radio" name="r-st3" disabled><span>Not now</span></label></div><p class="sw-small"><b>Not available.</b> Faint</p></div>
<div><div class="ds-spec"><label class="sw-radio"><input type="radio" name="r-st4" checked disabled><span>Fixed</span></label></div><p class="sw-small"><b>Chosen, and fixed.</b></p></div>
:::

## Start with one chosen

A radio cannot be unchosen by pressing it again, so a set with nothing chosen is a state nobody can get back to.

::: do
<fieldset class="sw-checks"><legend class="sw-label">Send me</legend><label class="sw-radio"><input type="radio" name="r-do" checked><span>Everything</span></label><label class="sw-radio"><input type="radio" name="r-do"><span>Nothing for now</span></label></fieldset>
---
"Nothing" is an option, and the most likely answer is chosen from the start.
:::
::: dont
<fieldset class="sw-checks"><legend class="sw-label">Send me</legend><label class="sw-radio"><input type="radio" name="r-dont"><span>Videos</span></label><label class="sw-radio"><input type="radio" name="r-dont"><span>Writing</span></label></fieldset>
---
Nothing chosen, and no way to choose both. This question wanted tick boxes.
:::

- Each option is a short noun or phrase, written the same way as the others.
- Put them in an order a reader would expect: smallest first, most likely first, or by time.

## Accessibility

- The set is a `<fieldset>` with a `<legend>`.
- Tab arrives at the chosen radio. The arrow keys move between the options and choose as they go.
- The target is the whole label.
