---
title: Steps
summary: A few things done in an order, the number first. The list counts itself.
group: Display
order: 106
css: steps
icon: checks
---

::: example column
<ol class="sw-steps">
<li><p class="sw-step-name">Link the stylesheet</p><p class="sw-step-says">One line in the head of the page.</p></li>
<li><p class="sw-step-name">Write plain HTML</p><p class="sw-step-says">Headings, paragraphs and lists already look right.</p></li>
<li><p class="sw-step-name">Add a class where a part is wanted</p><p class="sw-step-says">Every class starts with <code class="sw-code-word">sw-</code> and is listed on its part's page.</p></li>
</ol>
:::

## When to use it

For instructions: three to seven things a reader does one after another. Setting something up, a recipe, how to get somewhere.

For things that happened at a time, use a [timeline](/components/timeline/). For a list in no order, a plain list in [prose](/components/prose/) will do.

## The shape of it

An `<ol>`. Each `<li>` holds a name for the step and, if it helps, a line or two about it. The number is drawn by the stylesheet from the list's own count, so a step can be added in the middle without renumbering anything.

```html
<ol class="sw-steps">
  <li>
    <p class="sw-step-name">Link the stylesheet</p>
    <p class="sw-step-says">One line in the head of the page.</p>
  </li>
</ol>
```

A step can hold more than words: a code window, a row of buttons, a picture. Each sits under the name.

::: example column
<ol class="sw-steps">
<li><p class="sw-step-name">Link the stylesheet</p><div class="sw-code"><div class="sw-code-bar"><span class="sw-code-name">index.html</span><button type="button" class="sw-code-copy" data-sw-copy>{{icon copy 14}}<span>Copy</span></button></div><pre><code><span class="l">&lt;link rel="stylesheet" href="/system.css"&gt;</span></code></pre></div></li>
<li><p class="sw-step-name">Open the page</p><p class="sw-step-says">That is all of it.</p></li>
</ol>
:::

## Where you are

In a run of steps spread over several pages, say which one the reader is on with `aria-current="step"`: its number turns to ink. `data-done` on the steps before it sets their names back a voice.

::: example column
<ol class="sw-steps">
<li data-done><p class="sw-step-name">Your address</p></li>
<li aria-current="step"><p class="sw-step-name">Check your inbox</p><p class="sw-step-says">A link is on its way. It works once, for fifteen minutes.</p></li>
<li><p class="sw-step-name">Choose what to hear about</p></li>
</ol>
:::

## Side by side

`sw-steps-across` sets three or four short steps in a row, the number above each. Use it when the steps are a summary to be glanced at. Instructions that will be followed read better down the page.

::: example column
<ol class="sw-steps sw-steps-across">
<li><p class="sw-step-name">Watch</p><p class="sw-step-says">Each lesson is one short video.</p></li>
<li><p class="sw-step-name">Try</p><p class="sw-step-says">One thing to shoot before the next.</p></li>
<li><p class="sw-step-name">Compare</p><p class="sw-step-says">Yours beside the one in the lesson.</p></li>
</ol>
:::

## Words

- A step's name starts with what to do: **Link the stylesheet**, **Open the page**.
- One thing to a step. If a step says "and then", it is two steps.
- Do not write the number in the name. The list counts.
- More than seven steps is two lists with a heading each.

## Accessibility

- A real ordered list, so the count and the place are read out. The drawn number is extra; the list's own numbering is what a screen reader uses.
- `aria-current="step"` is read as "current step".
- A finished step is said in words somewhere as well, such as "Step 2 of 3" above the list. Colour and weight alone do not say it.
