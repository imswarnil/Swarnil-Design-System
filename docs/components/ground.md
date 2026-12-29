---
title: Ground
summary: A band on the soft grey for the one part of a page that is set apart. It can be given a paper, squared, lined, ruled, hatched or marked, each drawn with the hairline.
group: Display
order: 116.5
css: ground
icon: grid
---

::: example flush
<div class="sw-ground sw-ground-grid sw-on-soft" style="width: 100%"><div class="sw-hero ds-fit-pad">
<p class="sw-tags"><span class="sw-tag sw-tag-line">{{icon cap}}Course</span><span class="sw-tag sw-tag-line">From nothing</span></p>
<h3 class="sw-hero-title">A website from an empty folder</h3>
<p class="sw-hero-line">Eight short lessons that end with a small site of your own.</p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#nine-papers">{{icon start 16}}Start with lesson 1</a><a class="sw-btn" href="#nine-papers">The lessons</a></p>
</div></div>
:::

## When to use it

A page is white. A ground is for the one band that should read as a place of its own: the top of a course or a series, a board people leave notes on, the block that asks for something. One to a page. Two grounds on a page are two things asking to be first.

## Nine papers

The ground itself is `sw-ground`, the soft grey and nothing more. A second class lays a paper on it. Every paper is drawn with the hairline and with nothing else, so it turns with the theme and stays as quiet as a rule between two rows.

::: example grid nocode
<div><div class="sw-ground sw-ground-in ds-paper"></div><p class="sw-small"><b>Plain.</b> <code>sw-ground</code>, for the block that asks for something</p></div>
<div><div class="sw-ground sw-ground-grid sw-ground-whole sw-ground-in ds-paper"></div><p class="sw-small"><b>Squared.</b> <code>sw-ground-grid</code>, for something that is built: a course, a project</p></div>
<div><div class="sw-ground sw-ground-fine sw-ground-whole sw-ground-in ds-paper"></div><p class="sw-small"><b>Graph.</b> <code>sw-ground-fine</code>, for something measured: numbers, a chart, a table of sizes</p></div>
<div><div class="sw-ground sw-ground-lines sw-ground-whole sw-ground-in ds-paper"></div><p class="sw-small"><b>Lined.</b> <code>sw-ground-lines</code>, for something in frames: a series, a video</p></div>
<div><div class="sw-ground sw-ground-rules sw-ground-whole sw-ground-in ds-paper"></div><p class="sw-small"><b>Ruled.</b> <code>sw-ground-rules</code>, for something written: a letter, a guestbook</p></div>
<div><div class="sw-ground sw-ground-hatch sw-ground-whole sw-ground-in ds-paper"></div><p class="sw-small"><b>Hatched.</b> <code>sw-ground-hatch</code>, for something that is not there yet: an empty slot, a draft</p></div>
<div><div class="sw-ground sw-ground-plus sw-ground-whole sw-ground-in ds-paper"></div><p class="sw-small"><b>Marked.</b> <code>sw-ground-plus</code>, for something being made: a work log, a list of changes</p></div>
<div><div class="sw-ground sw-ground-ticks sw-ground-whole sw-ground-in ds-paper"></div><p class="sw-small"><b>Ruler.</b> <code>sw-ground-ticks</code>, for something with a length: a schedule, the years of a resume</p></div>
<div><div class="sw-ground sw-ground-corners sw-ground-in ds-paper"></div><p class="sw-small"><b>Corners.</b> <code>sw-ground-corners</code>, for something to keep: a certificate, a ticket</p></div>
:::

```html
<header class="sw-ground sw-ground-lines sw-on-soft">
  <div class="sw-wrap sw-hero sw-hero-split">…</div>
</header>
```

`sw-on-soft` goes beside it. It tells what stands on the ground (a button, a tile, a face) to take the page's colour or go one step deeper, so that it can still be seen.

## Under words, the paper fades

A paper fades toward the left, where the words are, so nothing is read through a line. The ruler and the corners keep to the edges and do not need to.

::: example column
<div class="sw-ground sw-ground-plus sw-ground-in sw-on-soft ds-fit-pad"><div class="sw-stack sw-stack-2"><p class="sw-h3">What changed this week</p><p class="sw-quiet">Three small things, and one that took four days.</p><p class="sw-btns"><a class="sw-btn" href="#under-words-the-paper-fades">{{icon history 16}}Read the log</a></p></div></div>
<div class="sw-ground sw-ground-ticks sw-ground-in sw-on-soft ds-fit-pad"><div class="sw-stack sw-stack-2"><p class="sw-h3">The next four weeks</p><p class="sw-quiet">Two videos, one letter, one stream.</p><p class="sw-btns"><a class="sw-btn" href="#under-words-the-paper-fades">{{icon date 16}}See the schedule</a></p></div></div>
:::

`sw-ground-whole` takes the fade away, for a ground with nothing written on it: a board, an empty slot.

::: example column
<div class="sw-ground sw-ground-hatch sw-ground-whole sw-ground-in sw-on-soft ds-fit-pad"><div class="sw-empty">
<span class="sw-tile sw-tile-lg">{{icon video 24}}</span>
<p class="sw-empty-title">Episode 4 is not out yet</p>
<p class="sw-empty-line">It is being edited. It lands here when it is done.</p>
</div></div>
:::

## Across the window, or inside the page

Put on the element that holds the `sw-wrap`, the ground runs from one edge of the window to the other. Inside the wrap it is a block, and `sw-ground-in` gives it the corner a picture has.

::: example column
<div class="sw-ground sw-ground-corners sw-ground-in sw-on-soft ds-fit-pad"><div class="sw-stack sw-stack-2" style="padding: var(--sw-space-4)"><p class="sw-small">Finished on 12 November</p><p class="sw-h3">A website from an empty folder</p><p class="sw-quiet">Eight lessons, and a small site at the end of them.</p><p class="sw-btns"><a class="sw-btn" href="#across-the-window-or-inside-the-page">{{icon print 16}}Print it</a></p></div></div>
:::

## Can the words still be read

A paper adds nothing darker than the hairline. The first two voices pass against the hairline itself, in light and in dark, so a title or a line can cross one. The third voice, the grey of a label, does not: keep labels on the faded side, or leave the ground plain.

| Words | On the soft ground | Where a hairline crosses |
| --- | --- | --- |
| `--sw-ink` | 17.2 to 1 light, 16.3 dark | 15.4 light, 13.7 dark |
| `--sw-ink-2` | 7.0 light, 7.7 dark | 6.3 light, 6.5 dark |
| `--sw-ink-3` | 4.6 light, 4.9 dark | 4.1 light, 4.2 dark: under the 4.5 that small words need |

## Rules

::: do
<div style="display:grid;gap:.5rem;width:100%"><div class="sw-ground sw-ground-grid sw-ground-in sw-on-soft" style="padding:.75rem 1rem"><p class="sw-h3">A website from an empty folder</p></div><ul class="sw-rows"><li><span class="sw-row"><span class="sw-row-text"><span class="sw-row-name">1. An empty folder</span></span></span></li><li><span class="sw-row"><span class="sw-row-text"><span class="sw-row-name">2. One page</span></span></span></li></ul></div>
---
One ground on a page: the band at the top. Everything under it stands on the page's white.
:::
::: dont
<div style="display:grid;gap:.5rem;width:100%"><div class="sw-ground sw-ground-grid sw-ground-in sw-on-soft" style="padding:.75rem 1rem"><p class="sw-h3">A website from an empty folder</p></div><div class="sw-ground sw-ground-lines sw-ground-in sw-on-soft" style="padding:.75rem 1rem"><p class="sw-small">1. An empty folder</p></div><div class="sw-ground sw-ground-hatch sw-ground-in sw-on-soft" style="padding:.75rem 1rem"><p class="sw-small">2. One page</p></div></div>
---
Every section on a ground of its own, one squared, one lined, one hatched. Nothing is set apart when everything is.
:::
::: do
<div class="sw-ground sw-ground-rules sw-ground-in sw-on-soft" style="width:100%;padding:1rem 1.25rem"><div class="sw-stack sw-stack-2"><p class="sw-h3">One letter a month</p><p class="sw-quiet">When there is something worth sending.</p></div></div>
---
Short words on a ground: a title, a line, a few facts.
:::
::: dont
<div class="sw-ground sw-ground-fine sw-ground-whole sw-ground-in sw-on-soft" style="width:100%;padding:1rem 1.25rem"><p class="sw-small">The flat was the eleventh one I saw. By then I had a list of nine questions, and the agent answered seven of them before I asked. The other two were about the boiler and the neighbours, and I should have started with those, because they were the only two that mattered once I had moved in.</p></div>
---
Running text set on a paper. Anything longer than a few lines stands on the page's own white.
:::

- One ground to a page, and one paper to a ground.
- Not a dot. A paper is made of lines.
- Nothing is drawn on a paper but with the hairline: no second grey, no gradient from one colour to another.

## Accessibility

A paper is decoration to a screen reader: the ground is a background and has no name. It does not move. Contrast on the soft ground is checked for all three voices on the [colour page](/foundations/colour/).

## Related

- [Backgrounds](/video/backgrounds/): the same papers in a video frame, where one of them may move.
