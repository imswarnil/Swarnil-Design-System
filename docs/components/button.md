---
title: Button
summary: A pill you press. One is ink, the rest are quiet.
group: Actions
order: 10
css: btn
icon: press
---

::: example
<p class="sw-btns">
<button class="sw-btn sw-btn-ink">Subscribe</button>
<button class="sw-btn">Read the post</button>
<button class="sw-btn sw-btn-quiet">Not now</button>
</p>
:::

For something that **happens**: send, save, open, play, copy. For going somewhere else, use a [link](/components/link/).

## Every form it has

::: example grid nocode
<div><div class="ds-spec"><button class="sw-btn sw-btn-ink">Send</button></div><p class="sw-small"><b>Ink.</b> <code>sw-btn-ink</code>. One to a view: the thing you most want pressed</p></div>
<div><div class="ds-spec"><button class="sw-btn">Read the post</button></div><p class="sw-small"><b>Default.</b> <code>sw-btn</code>. The soft ground</p></div>
<div><div class="ds-spec"><button class="sw-btn sw-btn-quiet">Not now</button></div><p class="sw-small"><b>Quiet.</b> <code>sw-btn-quiet</code>. No ground until the pointer is on it</p></div>
<div><div class="ds-spec"><button class="sw-btn sw-btn-sm">Copy</button><button class="sw-btn sw-btn-sm sw-btn-ink">Save</button></div><p class="sw-small"><b>Small.</b> <code>sw-btn-sm</code>. A toolbar, a card, the corner of a window of code</p></div>
<div><div class="ds-spec"><button class="sw-btn sw-btn-ink">{{icon start}}Watch</button><button class="sw-btn sw-btn-icon" aria-label="Search">{{icon search}}</button></div><p class="sw-small"><b>With an icon.</b> Before the words. Alone, the button is a circle (<code>sw-btn-icon</code>) and is named with <code>aria-label</code></p></div>
<div><div class="ds-spec"><a class="sw-btn sw-btn-ink sw-btn-full" href="#top">Read the first chapter</a></div><p class="sw-small"><b>Full width, and a link.</b> <code>sw-btn-full</code> fills its column. The class works on an <code>&lt;a&gt;</code>, when going there is the point of the page</p></div>
:::

The default is as tall as a [field](/components/field/), so the two sit on one line in a form.

## States

::: example four nocode
<div><div class="ds-spec"><button class="sw-btn ds-ring" tabindex="-1">Save</button></div><p class="sw-small"><b>In focus.</b> The ring, drawn here. Press Tab for the real one</p></div>
<div><div class="ds-spec"><button class="sw-btn" aria-pressed="true">{{icon vol}}Sound</button></div><p class="sw-small"><b>On.</b> <code>aria-pressed="true"</code>, for a filter or a mute. It takes the ink ground</p></div>
<div><div class="ds-spec"><button class="sw-btn sw-btn-ink" aria-busy="true"><span class="sw-loader" aria-hidden="true"></span>Sending</button></div><p class="sw-small"><b>Busy.</b> <code>aria-busy="true"</code>, a <a class="sw-link" href="/components/loader/">loader</a>, words in the present tense</p></div>
<div><div class="ds-spec"><button class="sw-btn" disabled>Save</button></div><p class="sw-small"><b>Off.</b> <code>disabled</code>. Faint, and out of the keyboard's reach</p></div>
:::

Under the pointer a button goes one ground deeper, and a press gives a little. A busy button cannot be pressed a second time. An off one should have its reason in a line beside it, if the reason is not obvious.

## Where it stands

At the foot of what it acts on, at the start of the line, the one that matters first.

::: example column
<form class="sw-form" style="width:100%;margin-inline:auto" onsubmit="return false">
<div class="sw-field"><label class="sw-label" for="b-note">Your note</label><textarea class="sw-input" id="b-note" rows="2"></textarea></div>
<div class="sw-form-end"><button class="sw-btn sw-btn-ink" type="submit">Leave the note</button><button class="sw-btn sw-btn-quiet" type="reset">Start again</button></div>
</form>
:::

## Do and do not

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
::: do
<p class="sw-btns"><button class="sw-btn sw-btn-ink">Copy link</button><button class="sw-btn">Watch on YouTube</button></p>
---
A verb, and what it acts on. Two or three words, sentence case, no full stop.
:::
::: dont
<p class="sw-btns"><button class="sw-btn sw-btn-ink">Submit</button><button class="sw-btn">Click here</button><button class="sw-btn">OK</button></p>
---
Words that do not say what will happen.
:::

- If it needs five words, the sentence belongs above the button.
- A row of five buttons is a list of links wearing costumes.

## Accessibility

- A real `<button>` for an action and a real `<a>` for a place. Both take the keyboard for free.
- An icon button has an `aria-label`. An icon beside words is `aria-hidden`.
- Do not take the ring away. It is the only way someone using a keyboard knows where they are.
- `disabled` removes a button from the keyboard, so say why beside it.
