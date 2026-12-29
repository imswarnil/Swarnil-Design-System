---
title: Less motion
summary: What a reader gets when they have asked their machine for less motion, and how every rule is written so that they get it.
order: 70
icon: access
---

For some readers movement on a screen brings on dizziness, nausea or a headache, and it can cost them the rest of the day. Every phone and computer has a setting for it, and this system treats that setting as an instruction. On the left is what most readers see. On the right is what a reader who asked for less sees.

::: example replay two nocode
<div><p class="sw-small"><b>With motion</b></p><aside class="sw-note sw-in-build" style="width:100%">{{icon info}}<div><p><strong>Saved.</strong> The next letter goes out on the first.</p></div></aside><p class="sw-small">An entrance plays</p></div>
<div><p class="sw-small"><b>With less motion</b></p><aside class="sw-note" style="width:100%">{{icon info}}<div><p><strong>Saved.</strong> The next letter goes out on the first.</p></div></aside><p class="sw-small">The thing is simply there</p></div>
<div><p class="sw-msg sw-out-fade sw-to-bottom" style="--sw-out-delay:1.2s">{{icon check}}Copied. The link is on your clipboard.</p><p class="sw-small">An exit plays, and the thing is gone</p></div>
<div><p class="ds-ghost">Nothing here</p><p class="sw-small">The thing is simply gone</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><div class="sw-v-lower sw-in-build sw-out-build" style="--sw-hold: 2s"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small">A thing arrives, stays and leaves</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small">The thing is there, and stays</p></div>
<div><p class="sw-loading" role="status"><span class="sw-loader" aria-hidden="true"></span>Loading the comments</p><p class="sw-small">A loader turns</p></div>
<div><p class="sw-loading"><span class="sw-loader" aria-hidden="true" style="animation:none"></span>Loading the comments</p><p class="sw-small">It is still, and the words still say what is happening</p></div>
:::

Press **Replay** to see the left column again. The right column has nothing to replay.

## What they get

| With motion | With less motion |
| --- | --- |
| A hover fades a ground in | The ground changes at once |
| A button gives under a press | Nothing moves; the ground still changes |
| A menu drops from its button | The menu is open |
| The page cross-fades to the next | The next page appears |
| A waiting line moves on a stream's waiting scene | It is still |
| A sheet crosses between two shots | A cut |
| The lines of a drawing are drawn, one after another | The drawing is there, whole |
| A new count comes up from under its line | The new count is there |
| A field shakes at a wrong answer | The field has its heavier edge and the reason in words, as it always does |

Nothing is lost that carries meaning. Grounds, the ring, the current page and every word are exactly as they were. Only the travelling stops.

## How it is written

Motion is added inside a guard. It is never added everywhere and then taken away.

```css
.sw-menu-panel { /* the menu, complete, with no motion at all */ }

@media (prefers-reduced-motion: no-preference) {
  .sw-menu[open] > .sw-menu-panel {
    animation: sw-menu-in var(--sw-time-3) var(--sw-ease) both;
  }
}
```

::: do
The still state first, complete. Then the movement, inside `@media (prefers-reduced-motion: no-preference)`. A new part cannot forget these readers, because there is nothing to forget.
:::
::: dont
Movement everywhere, and one rule at the end that sets every duration to almost nothing. An endless loop with a tiny duration does not stop. It spins faster.
:::

## Three things that could go wrong, and do not

- **Nothing starts hidden.** An entrance only writes its first frame inside the animation, and the animation only exists inside the guard. With less motion there is no first frame, and the thing is drawn as it is. `data-sw-reveal` pauses an animation and nothing more: with no animation there is nothing to pause, and with no script nothing is ever paused.
- **A thing that leaves still ends up gone.** With less motion a thing that has only an exit is hidden at once, or a message meant to disappear would sit on the page for good. A thing with an entrance and an exit, such as a lower third, stays: better seen a little too long than not at all.
- **The script checks too.** `system.js` asks the same question before it splits a title into words or holds an entrance until it is seen. With less motion it does neither.

## How to test it

Turn the setting on and use the page. It takes a minute.

| Where | The setting |
| --- | --- |
| macOS | System Settings, Accessibility, Display, Reduce motion |
| Windows | Settings, Accessibility, Visual effects, Animation effects off |
| iOS | Settings, Accessibility, Motion, Reduce Motion |
| Android | Settings, Accessibility, Remove animations. On some phones it is under Colour and motion |
| A browser's developer tools | The rendering panel can emulate `prefers-reduced-motion: reduce` without changing the machine |

Then look for three things:

1. Is everything that should be on the page on the page?
2. Does anything still move? A loader, a marquee, a video that plays itself?
3. Does anything that was meant to leave still leave?

## A video that plays itself

A video in the page is motion too. One that starts on its own must be muted, and for a reader who has asked for less motion it must not start at all: its poster is shown in its place. See [Scene](/components/scene/).

## On video

A finished video cannot ask the viewer anything, so the guard does not apply to what is rendered into one. The restraint has to be in the edit: the same short lengths, the same single family of entrances, and nothing that flashes. See [On video](/video/).
