---
title: Space
summary: Nine distances on a base of four pixels. How far apart two things are says how much they have to do with each other.
group: The look
order: 30
icon: ruler
---

Two things that are close belong together, and two that are far apart do not. Close inside a part, far between two.

::: art space-in-out space-nest

## Nine steps

Every gap on a page is one of these nine. Each bar is drawn at its real size.

::: space

The steps are close together where things are small and far apart where things are large, because the difference between 4 and 8 pixels can be seen and the difference between 68 and 72 cannot.

## Distance is meaning

A reader works out what belongs with what before reading a word, from the gaps alone. It is what lets the system do without boxes.

::: do
<div style="max-width:17rem;width:100%"><p class="sw-small" style="margin-bottom:.25rem">Writing</p><p class="sw-strong">A flat in two weeks</p><p class="sw-ui sw-quiet" style="margin-bottom:1.5rem">Eleven viewings and one question.</p><p class="sw-small" style="margin-bottom:.25rem">Video</p><p class="sw-strong">Coffee before code</p><p class="sw-ui sw-quiet">A morning, start to first commit.</p></div>
---
Small gaps inside a thing, a larger one between two things. You can see there are two before you read either.
:::
::: dont
<div style="max-width:17rem;width:100%;display:grid;gap:.75rem"><p class="sw-small">Writing</p><p class="sw-strong">A flat in two weeks</p><p class="sw-ui sw-quiet">Eleven viewings and one question.</p><p class="sw-small">Video</p><p class="sw-strong">Coffee before code</p><p class="sw-ui sw-quiet">A morning, start to first commit.</p></div>
---
The same gap everywhere. Six lines, and nothing to say which belong together.
:::

If you are choosing between two steps, ask how much the two things have to do with each other, and take the smaller step when the answer is "a lot".

## Inside a part, and between parts

- **Steps one to four live inside parts.** A button already knows the gap between its icon and its word. You do not space the inside of a part, and you do not need these numbers to build a page.
- **Steps five to eight go between parts**, and the thing that holds the parts sets them. Almost no part pushes its neighbours away with a margin of its own, which is what lets the same card sit in a grid, a list or a sidebar without being adjusted for each.

There are three holders: a stack, a cluster and a section.

## Stack

One thing under another, the same distance apart. `sw-stack` uses `--sw-space-5`; a number on the end picks another step. Stacks nest: a page is a wide stack of sections, and each section is a tighter stack of its own.

::: example
<div class="sw-stack sw-stack-2" style="width:9rem">
<div class="ds-block">sw-stack-2</div>
<div class="ds-block">8</div>
<div class="ds-block">8</div>
</div>
<div class="sw-stack sw-stack-4" style="width:9rem">
<div class="ds-block">sw-stack-4</div>
<div class="ds-block">16</div>
<div class="ds-block">16</div>
</div>
<div class="sw-stack" style="width:9rem">
<div class="ds-block">sw-stack</div>
<div class="ds-block">24</div>
<div class="ds-block">24</div>
</div>
<div class="sw-stack sw-stack-6" style="width:9rem">
<div class="ds-block">sw-stack-6</div>
<div class="ds-block">32</div>
<div class="ds-block">32</div>
</div>
:::

`sw-stack-1` to `sw-stack-4` are for things that belong closely together, `sw-stack-6` to `sw-stack-8` for parts of a page.

## Cluster

Things in a row that wrap when they run out of room: buttons, tags, a few facts. `sw-cluster` uses `--sw-space-2`, and `sw-cluster-4` and `sw-cluster-5` open it up.

::: example column
<p class="sw-cluster"><span class="sw-tag">Budapest</span><span class="sw-tag">Moving</span><span class="sw-tag">Money</span><span class="sw-tag">Notes</span></p>
<p class="sw-cluster sw-cluster-5"><span class="sw-small">12 Nov 2026</span><span class="sw-small">6 min</span><span class="sw-small">Writing</span></p>
<div class="sw-cluster sw-between"><span class="sw-strong">Latest writing</span><a class="sw-more" href="#cluster">All posts {{icon right 16}}</a></div>
<div class="sw-cluster"><button class="sw-btn sw-btn-sm">Copy link</button><button class="sw-btn sw-btn-sm">Print</button><button class="sw-btn sw-btn-sm sw-btn-quiet sw-end">Report a mistake</button></div>
:::

`sw-between` sends the first thing to one end and the last to the other. `sw-end` on one item pushes it, and everything after it, to the far end.

## Section

A part of a page. `sw-section` puts `--sw-space-8` above and below it. Two sections in a row share the gap between them, so the distance is the same whether a page has two sections or ten.

::: example flush nocode
<div class="ds-mini"><section class="sw-section sw-wrap"><div class="ds-block">sw-section</div></section><section class="sw-section sw-wrap"><div class="ds-block">sw-section</div></section><section class="sw-section sw-wrap"><div class="ds-block">sw-section</div></section></div>
:::

`sw-section-ruled` draws a hairline at the top for a break that needs to be seen.

```html
<section class="sw-section sw-wrap">…</section>
<section class="sw-section sw-section-ruled sw-wrap">…</section>
```

## Two more distances

Two gaps are not on the scale, because they are about the page and not about the things on it. Both are on the [Layout](/foundations/layout/) page.

| Token | Value | What it is |
| --- | --- | --- |
| `--sw-gap` | 1.5rem | The gutter between two columns of a grid |
| `--sw-pad` | 1.25rem to 2rem | The air between the page and the edge of the window. It grows with the window |

## Rules

::: do
<div style="max-width:17rem;width:100%"><p class="sw-strong">Shoot on Tuesday</p><p class="sw-ui sw-quiet" style="margin-bottom:1.5rem">One location, two lenses.</p><p class="sw-strong">Cut on Thursday</p><p class="sw-ui sw-quiet">Rough cut by lunch.</p></div>
---
Space before boxes. The gap does the grouping.
:::
::: dont
<div style="max-width:17rem;width:100%;display:grid;gap:.5rem"><div style="border:1px solid var(--sw-line);border-radius:.875rem;padding:.75rem 1rem"><p class="sw-strong">Shoot on Tuesday</p><p class="sw-ui sw-quiet">One location, two lenses.</p></div><div style="border:1px solid var(--sw-line);border-radius:.875rem;padding:.75rem 1rem"><p class="sw-strong">Cut on Thursday</p><p class="sw-ui sw-quiet">Rough cut by lunch.</p></div></div>
---
An outline round each group, to do what a gap was already doing.
:::

- Every distance between two parts is one of the nine. Never 10 pixels, never 20, never 0.9rem.
- When a page feels crowded, the fix is a larger step between sections, not smaller type.
- When a page feels empty, the fix is not to fill it. A page with room on it is a page that is easy to read.
- Do not add a margin to a part to move it. Change the stack or the cluster it sits in.
