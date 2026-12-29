---
title: Switch
summary: On or off, and it happens the moment you press it.
group: Inputs
order: 26
css: switch
icon: toggle
---

::: example
<div style="display:grid;justify-items:start">
<label class="sw-switch"><input type="checkbox" role="switch" checked><span>Email me new posts</span></label>
<label class="sw-switch"><input type="checkbox" role="switch"><span>Tell me when a stream starts<small>A notification on this device.</small></span></label>
</div>
:::

For a setting that is on or off and takes effect at once, with no Save to press. If the choice waits for a form to be sent, it is a [tick box](/components/checkbox/): a switch beside a Save button says it has already happened when it has not.

```html
<label class="sw-switch">
	<input type="checkbox" role="switch" checked>
	<span>Email me new posts</span>
</label>
```

A tick box drawn as a track and a knob. `role="switch"` tells a screen reader to say "on" and "off" and not "ticked".

## States

The knob slides across on the system's own curve. Press the first two.

::: example four nocode
<div><div class="ds-spec"><label class="sw-switch"><input type="checkbox" role="switch"><span>Off</span></label></div><p class="sw-small"><b>Off.</b> An empty track, a grey knob at the start</p></div>
<div><div class="ds-spec"><label class="sw-switch"><input type="checkbox" role="switch" checked><span>On</span></label></div><p class="sw-small"><b>On.</b> The track filled with ink, the knob at the far end</p></div>
<div><div class="ds-spec"><label class="sw-switch"><input type="checkbox" role="switch" disabled><span>Fixed</span></label></div><p class="sw-small"><b>Off, and fixed.</b> <code>disabled</code></p></div>
<div><div class="ds-spec"><label class="sw-switch"><input type="checkbox" role="switch" checked disabled><span>Fixed</span></label></div><p class="sw-small"><b>On, and fixed.</b></p></div>
:::

On and off differ in position and in fill, so they read without any colour.

## In a list of settings

`sw-switch-end` puts the words first and the switch at the far end of the row, so that several of them line up. A switch acts at once, so the page says so at once: flip one and a [toast](/components/toast/) says "Saved".

::: example column
<div style="max-width:28rem;width:100%;margin-inline:auto">
<p class="sw-h3" style="margin-bottom:.5rem">Notifications</p>
<label class="sw-switch sw-switch-end"><input type="checkbox" role="switch" checked data-sw-toast="Saved"><span>New videos<small>An email when one is out.</small></span></label>
<label class="sw-switch sw-switch-end"><input type="checkbox" role="switch" checked data-sw-toast="Saved"><span>New writing</span></label>
<label class="sw-switch sw-switch-end"><input type="checkbox" role="switch" data-sw-toast="Saved"><span>Replies to my comments</span></label>
</div>
:::

If the change did not go through, put the switch back where it was and say why in a [note](/components/note/).

## Do and do not

::: do
<label class="sw-switch"><input type="checkbox" role="switch" checked><span>Autoplay the next video</span></label>
---
The words name the setting and never change. The knob says whether it is on.
:::
::: dont
<label class="sw-switch"><input type="checkbox" role="switch" checked><span>Autoplay is on</span></label>
---
Words that describe the state have to change with it, and then nobody is sure what pressing will do.
:::

- Not "Enable emails" and not "Yes". Name the thing that is on or off.
- A second line, in a `<small>`, says what on means if it is not obvious.

## Accessibility

- `role="switch"` on the input. It is still a checkbox underneath, so Space turns it on and off.
- The target is the whole label and is as tall as `--sw-control`.
- The track's outline is three to one against the page when off, and the filled track is far above that when on.
