---
title: Switch
summary: On or off, and it happens the moment you press it.
group: Inputs
order: 26
css: switch
icon: toggle
---

::: example column
<div style="display:grid;justify-items:start;margin-inline:auto">
<label class="sw-switch"><input type="checkbox" role="switch" checked><span>Email me new posts</span></label>
<label class="sw-switch"><input type="checkbox" role="switch"><span>Tell me when a stream starts<small>A notification on this device.</small></span></label>
</div>
:::

## When to use it

- For a setting that is on or off and takes effect at once, with no Save to press.

If the choice waits for a form to be sent, it is a [tick box](/components/checkbox/). A switch in a form that needs a Save button tells people it has already happened when it has not.

## How it is built

A tick box drawn as a track and a knob. `role="switch"` tells a screen reader to say "on" and "off" and not "ticked".

```html
<label class="sw-switch">
	<input type="checkbox" role="switch" checked>
	<span>Email me new posts</span>
</label>
```

## The knob slides

Off is an empty track with a grey knob at the start. On is a track filled with ink and the knob at the far end. The two differ in position and in fill, so they read without any colour. The knob slides across on the system's own curve. Press these.

::: example
<label class="sw-switch"><input type="checkbox" role="switch"><span>Off</span></label>
<label class="sw-switch"><input type="checkbox" role="switch" checked><span>On</span></label>
:::

## In a list of settings

`sw-switch-end` puts the words first and the switch at the far end of the row. Use it when several settings stand one under another, so the switches line up.

::: example column
<div style="max-width:28rem;width:100%;margin-inline:auto">
<label class="sw-switch sw-switch-end"><input type="checkbox" role="switch" checked><span>New videos<small>An email when one is out.</small></span></label>
<label class="sw-switch sw-switch-end"><input type="checkbox" role="switch" checked><span>New writing</span></label>
<label class="sw-switch sw-switch-end"><input type="checkbox" role="switch"><span>Replies to my comments</span></label>
</div>
:::

## States

::: example
<label class="sw-switch"><input type="checkbox" role="switch" disabled><span>Off, and fixed</span></label>
<label class="sw-switch"><input type="checkbox" role="switch" checked disabled><span>On, and fixed</span></label>
:::

## Say that it worked

A switch acts at once, so the page should say so at once: a [toast](/components/toast/) such as "Saved" is enough. If the change did not go through, put the switch back where it was and say why in a [note](/components/note/).

## Words beside a switch

- Name the thing that is on or off: **Email me new posts**. Not "Enable emails" and not "Yes".
- The words do not change when the switch does. The knob says the state.
- A second line, in a `<small>`, says what on means if it is not obvious.

::: do
<label class="sw-switch"><input type="checkbox" role="switch" checked><span>Autoplay the next video</span></label>
---
The words name the setting. The knob says whether it is on.
:::
::: dont
<label class="sw-switch"><input type="checkbox" role="switch" checked><span>Autoplay is on</span></label>
---
Words that describe the state have to change with it, and then nobody is sure what pressing will do.
:::

## Accessibility

- `role="switch"` on the input. It is still a checkbox underneath, so Space turns it on and off.
- The target is the whole label and is as tall as `--sw-control`.
- The track's outline is three to one against the page when off, and the filled track is far above that when on.
