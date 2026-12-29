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

`sw-loader` is a faint ring with a quarter of it drawn in the colour of the words round it. `sw-loading` sets it beside a line that says what is being waited for. The words are not optional: with less motion asked for the ring stands still, and then the words are all there is.

```html
<p class="sw-loading" role="status">
	<span class="sw-loader" aria-hidden="true"></span>
	Loading the comments
</p>
```

## Three sizes, three places

::: example grid nocode
<div><div class="ds-spec"><button class="sw-btn sw-btn-ink" type="button" aria-busy="true"><span class="sw-loader" aria-hidden="true"></span>Sending</button><button class="sw-btn" type="button" aria-busy="true"><span class="sw-loader" aria-hidden="true"></span>Saving</button></div><p class="sw-small"><b>In a button.</b> A pressed button shows the ring before its words, takes <code>aria-busy="true"</code>, says what it is doing, and cannot be pressed again. The ring takes the colour of the words, so it works on ink</p></div>
<div><div class="ds-spec"><span class="sw-loader sw-loader-sm" role="img" aria-label="Loading"></span><span class="sw-loader" role="img" aria-label="Loading"></span><span class="sw-loader sw-loader-lg" role="img" aria-label="Loading"></span></div><p class="sw-small"><b>Alone.</b> <code>sw-loader-sm</code>, the default and <code>sw-loader-lg</code>. A ring with no words beside it carries its own name: <code>role="img"</code> and <code>aria-label="Loading"</code></p></div>
<div><div style="display:grid;justify-items:center;gap:.75rem;padding-block:.5rem"><span class="sw-loader sw-loader-lg" aria-hidden="true"></span><p class="sw-ui sw-quiet" role="status">Finding your notes</p></div><p class="sw-small"><b>In an empty part of a page.</b> The large ring with its words under it</p></div>
:::

## Where it stands

Where the thing will arrive, at the start of its column, so nothing the reader was looking at moves when it does.

::: example column
<div style="max-width:32rem;width:100%;margin-inline:auto;display:grid;gap:1rem">
<div class="sw-prose"><p>That is the whole method. Eleven viewings, one question, and a flat by the end of the second week.</p></div>
<p class="sw-h3" style="padding-top:1rem;border-top:var(--sw-line-width) solid var(--sw-line)">Comments</p>
<p class="sw-loading" role="status"><span class="sw-loader" aria-hidden="true"></span>Loading the comments</p>
</div>
:::

## When to use it

- For a wait with no shape and no way to say how far: sending, saving, signing in.
- Only when the wait is long enough to notice. Something that takes a quarter of a second needs nothing, and a ring that flashes is worse than none.
- When what is coming has a shape, such as a list of rows, hold its place with a [skeleton](/components/skeleton/). When you know how far along it is, show [progress](/components/progress/).

## Do and do not

::: do
<p class="sw-loading"><span class="sw-loader" aria-hidden="true"></span>Loading the comments</p>
---
What is on its way, in the present tense. No dots after it, and no "Please wait".
:::
::: dont
<p class="sw-loading"><span class="sw-loader" aria-hidden="true"></span>Loading...</p>
---
What is loading, and where will it appear?
:::

If it is taking long, say so after a few seconds: "Still sending. Big files take a minute."

## Accessibility

- `role="status"` on the line has it read out once, politely.
- The ring beside words is `aria-hidden`. The ring alone has a name.
- A reader who has asked for less motion gets a ring that does not turn. That is why the words are part of the part.
- When the wait ends, put what arrived where the loader was.
