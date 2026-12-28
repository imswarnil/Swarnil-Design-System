---
title: Less motion
summary: What a reader gets when they have asked their machine for less motion, and how every rule is written so that they get it.
order: 70
icon: access
---

## Some people cannot have it

For some readers movement on a screen is not a matter of taste. It brings on dizziness, nausea or a headache, and it can cost them the rest of the day. Every phone and computer has a setting for this, and a browser passes it on as `prefers-reduced-motion`.

This system treats that setting as an instruction, not a suggestion.

## What they get

| With motion | With less motion |
| --- | --- |
| An entrance plays | The thing is simply there |
| An exit plays, and the thing is gone | The thing is simply gone |
| A thing arrives, stays and leaves | The thing is there, and stays |
| A hover fades a ground in | The ground changes at once |
| A button gives under a press | Nothing moves; the ground still changes |
| A menu drops from its button | The menu is open |
| The page cross-fades to the next | The next page appears |
| A loader turns, a waiting line moves | Both are still |
| A sheet crosses between two shots | A cut |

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

This way round matters. If the still state is written first and is complete, a reader who wants less motion is not relying on anybody remembering to switch something off. A new part cannot forget them, because there is nothing to forget.

::: do
The still state first, complete. Then the movement, inside `@media (prefers-reduced-motion: no-preference)`.
:::
::: dont
Movement everywhere, and one rule at the end that sets every duration to almost nothing. An endless loop with a tiny duration does not stop. It spins faster.
:::

## Nothing starts hidden

The dangerous kind of entrance is one that hides a thing in the stylesheet and waits for something else to show it. If that something never runs, the thing is never seen.

Here an entrance only writes its first frame inside the animation, and the animation only exists inside the guard. So with less motion there is no first frame, and the thing is drawn as it is. `data-sw-reveal` pauses an animation and nothing more: with no animation there is nothing to pause, and with no script nothing is ever paused.

## A thing that leaves

An exit on its own must still end with the thing gone, or a message that was meant to disappear would sit on the page for good. With less motion a thing that has only an exit is hidden at once.

A thing with both an entrance and an exit, such as a lower third, stays. On a page that is the safe choice: it is better that a reader sees something a little too long than not at all.

## The script checks too

`system.js` asks the same question before it splits a title into words or holds an entrance until it is seen. With less motion it does neither. The title stays one piece of text, which is also what a screen reader gets either way.

## How to test it

Turn the setting on and use the page. It takes a minute.

- **macOS**: System Settings, Accessibility, Display, Reduce motion.
- **Windows**: Settings, Accessibility, Visual effects, Animation effects off.
- **iOS**: Settings, Accessibility, Motion, Reduce Motion.
- **Android**: Settings, Accessibility, Remove animations. On some phones it is under Colour and motion.
- **In a browser's developer tools**: the rendering panel can emulate `prefers-reduced-motion: reduce` without changing the machine.

Then look for three things:

1. Is everything that should be on the page on the page?
2. Does anything still move? A loader, a marquee, a video that plays itself?
3. Does anything that was meant to leave still leave?

## A video that plays itself

A video in the page is motion too. One that starts on its own must be muted, and for a reader who has asked for less motion it must not start at all: its poster is shown in its place. See [Scene](/components/scene/).

## On video

A finished video cannot ask the viewer anything, so the guard does not apply to what is rendered into one. The restraint has to be in the edit: the same short lengths, the same single family of entrances, and nothing that flashes. See [On video](/video/).
