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
<li><p class="sw-step-name">Write plain HTML</p><p class="sw-step-says">Headings and lists already look right.</p></li>
<li><p class="sw-step-name">Add a class where a part is wanted</p><p class="sw-step-says">Each is listed on its part's page.</p></li>
</ol>
:::

For instructions: three to seven things a reader does one after another. Things that happened at a time are a [timeline](/components/timeline/).

## The shape of it

```html
<ol class="sw-steps">
  <li>
    <p class="sw-step-name">Link the stylesheet</p>
    <p class="sw-step-says">One line in the head of the page.</p>
  </li>
</ol>
```

An `<ol>`. The number is drawn by the stylesheet from the list's own count, so a step can be added in the middle without renumbering anything.

## Three forms

::: example two
<div><ol class="sw-steps">
<li data-done><p class="sw-step-name">Your address</p></li>
<li aria-current="step"><p class="sw-step-name">Check your inbox</p><p class="sw-step-says">A link is on its way. It works once, for fifteen minutes.</p></li>
<li><p class="sw-step-name">Choose what to hear about</p></li>
</ol><p class="sw-small"><b>Where you are.</b> <code>aria-current="step"</code> turns the number to ink, and <code>data-done</code> sets the steps before it back a voice</p></div>
<div><ol class="sw-steps">
<li><p class="sw-step-name">Add a class to a link</p><div class="sw-code"><div class="sw-code-bar"><span class="sw-code-name">index.html</span><button type="button" class="sw-code-copy" data-sw-copy>{{icon copy 14}}<span>Copy</span></button></div><pre><code><span class="l">&lt;a class="sw-btn"&gt;Go&lt;/a&gt;</span></code></pre></div></li>
<li><p class="sw-step-name">Open the page</p><p class="sw-step-says">The link is now a button.</p></li>
</ol><p class="sw-small"><b>More than words.</b> A code window, a row of buttons or a picture sits under the name</p></div>
:::

`sw-steps-across` sets three or four short steps in a row, the number above each: a summary to be glanced at. Instructions that will be followed read better down the page.

::: example column
<ol class="sw-steps sw-steps-across">
<li><p class="sw-step-name">Watch</p><p class="sw-step-says">Each lesson is one short video.</p></li>
<li><p class="sw-step-name">Try</p><p class="sw-step-says">One thing to shoot before the next.</p></li>
<li><p class="sw-step-name">Compare</p><p class="sw-step-says">Yours beside the one in the lesson.</p></li>
</ol>
:::

## On a page

On a course's first page, the row says how every lesson goes. In a lesson, the steps are the thing to follow.

::: example column
<div class="sw-stack sw-stack-6 ds-fit-lg ds-fit-mid">
<div class="sw-stack sw-stack-2"><h3 class="sw-h1">Light before lenses</h3><p class="sw-quiet">Lesson 1 of 6. Nine minutes, and one window.</p></div>
<span class="sw-card-pic"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook open beside a laptop near a window" width="1600" height="1067" loading="lazy"></span>
<div class="sw-head sw-head-sm"><h3 class="sw-head-title">Before the next lesson</h3><span class="sw-head-says">Ten minutes, with what you have</span></div>
<ol class="sw-steps">
<li><p class="sw-step-name">Sit with the window to one side</p><p class="sw-step-says">A little in front of you, not behind.</p></li>
<li><p class="sw-step-name">Record thirty seconds</p><p class="sw-step-says">Say what you had for breakfast. The words do not matter.</p></li>
<li><p class="sw-step-name">Turn the chair and record again</p><p class="sw-step-says">Then put the two side by side.</p></li>
</ol>
</div>
:::

## Rules

::: do
<ol class="sw-steps" style="width:100%"><li><p class="sw-step-name">Link the stylesheet</p></li><li><p class="sw-step-name">Open the page</p></li></ol>
---
Each name starts with what to do. One thing to a step.
:::
::: dont
<ol class="sw-steps" style="width:100%"><li><p class="sw-step-name">Step 1: Setup</p></li><li><p class="sw-step-name">Next, link the stylesheet and then open the page</p></li></ol>
---
The number typed again in the name, and a step that says "and then": it is two steps.
:::

- More than seven steps is two lists with a heading each.

## Accessibility

- A real ordered list, so the count and the place are read out. The drawn number is extra; the list's own numbering is what a screen reader uses.
- `aria-current="step"` is read as "current step".
- A finished step is said in words somewhere as well, such as "Step 2 of 3" above the list. Colour and weight alone do not say it.

## Related

[Timeline](/components/timeline/), [Progress and meter](/components/progress/), [A course and a lesson](/patterns/course/).
