---
title: Loader
summary: A small ring that turns while something is on its way, with words that say what.
group: Feedback
order: 52
css: loader
icon: loader
---

::: example
<p class="sw-loading" role="status"><span class="sw-loader" aria-hidden="true"></span>Loading the comments</p>
:::

## When to use it

- For a wait with no shape and no way to say how far: sending, saving, signing in.
- Only when the wait is long enough to notice. Something that takes a quarter of a second needs nothing, and a ring that flashes is worse than none.

When what is coming has a shape, such as a list of rows or a page, hold its place with a [skeleton](/components/skeleton/). When you know how far along it is, show [progress](/components/progress/).

## The ring and its words

`sw-loader` is a faint ring with a quarter of it drawn in the colour of the words round it. `sw-loading` sets it beside a line that says what is being waited for. The words are not optional: with less motion asked for the ring stands still, and then the words are all there is.

```html
<p class="sw-loading" role="status">
	<span class="sw-loader" aria-hidden="true"></span>
	Loading the comments
</p>
```

## Sizes

Three. The small one goes inside a button. The large one stands alone in an empty part of a page.

::: example
<span class="sw-loader sw-loader-sm" role="img" aria-label="Loading"></span>
<span class="sw-loader" role="img" aria-label="Loading"></span>
<span class="sw-loader sw-loader-lg" role="img" aria-label="Loading"></span>
:::

A ring with no words beside it carries its own name: `role="img"` and `aria-label="Loading"`.

## In a button

A button that has been pressed and is waiting shows the ring before its words, takes `aria-busy="true"`, and changes its words to say what it is doing. It cannot be pressed again. The ring takes the colour of the button's words, so it works on ink.

::: example
<button class="sw-btn sw-btn-ink" type="button" aria-busy="true"><span class="sw-loader" aria-hidden="true"></span>Sending</button>
<button class="sw-btn" type="button" aria-busy="true"><span class="sw-loader" aria-hidden="true"></span>Saving</button>
:::

## Standing alone

For a part of a page that is empty until something arrives, the large ring with its words under it.

::: example column
<div style="display:grid;justify-items:center;gap:.75rem;padding-block:1.5rem">
<span class="sw-loader sw-loader-lg" aria-hidden="true"></span>
<p class="sw-ui sw-quiet" role="status">Finding your notes</p>
</div>
:::

## Words

- Say what is on its way, in the present tense: **Loading the comments**, **Sending**, **Finding your notes**.
- No dots after it, and no "Please wait".
- If it is taking long, say so after a few seconds: "Still sending. Big files take a minute."

::: do
"Loading the comments"
:::
::: dont
"Loading..." What is loading, and where will it appear?
:::

## Accessibility

- `role="status"` on the line has it read out once, politely.
- The ring beside words is `aria-hidden`. The ring alone has a name.
- A reader who has asked for less motion gets a ring that does not turn. That is why the words are part of the part.
- When the wait ends, move nothing the reader was looking at. Put what arrived where the loader was.
