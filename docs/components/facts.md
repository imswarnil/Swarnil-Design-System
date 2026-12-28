---
title: Facts
summary: A few things known about one thing, each a label and its answer.
group: Display
order: 86
css: row
icon: receipt
---

::: example column
<dl class="sw-facts" style="max-width:22rem;margin-inline:auto">
<div><dt>{{icon shapes 16}}Kind</dt><dd>Design system</dd></div>
<div><dt>{{icon date 16}}Started</dt><dd>December 2026</dd></div>
<div><dt>{{icon scale 16}}Licence</dt><dd>All rights reserved</dd></div>
<div><dt>{{icon cloud 16}}Hosting</dt><dd>GitHub Pages</dd></div>
</dl>
:::

## When to use it

For the handful of things worth knowing about a project, a trip, a course or a product: what kind it is, when, how long, how much. Three to seven facts.

If there are many things with the same facts each, that is a [table](/components/table/). If the facts are numbers worth showing large, that is [stats](/components/stat/).

## The shape of it

A `<dl>`. Each fact is a `<div>` holding a `<dt>` for the label and a `<dd>` for the answer. The label is the third voice on the left; the answer is heavier on the right. A hairline runs between facts.

```html
<dl class="sw-facts">
  <div><dt>Kind</dt><dd>Design system</dd></div>
  <div><dt>Started</dt><dd>December 2026</dd></div>
</dl>
```

An icon before the label is allowed when it says what the fact is about. Give every fact one or none.

## Side by side

`sw-facts-over` sets the facts in a row, each a small label over its answer. Use it for the line of facts under a title: a trip's dates and distance, a course's length.

::: example column
<dl class="sw-facts sw-facts-over">
<div><dt>Lessons</dt><dd>6</dd></div>
<div><dt>Length</dt><dd>1 h 12 min</dd></div>
<div><dt>Level</dt><dd>First camera</dd></div>
<div><dt>Updated</dt><dd>November 2026</dd></div>
</dl>
:::

## Do not repeat the buttons

A fact tells a reader something. A link takes them somewhere. If a page already has a button to the repository, a fact that says "Repository" with the same link is the same thing twice.

::: do
<dl class="sw-facts" style="width:100%"><div><dt>Licence</dt><dd>MIT</dd></div><div><dt>Written in</dt><dd>JavaScript</dd></div></dl>
---
Things to know.
:::
::: dont
<dl class="sw-facts" style="width:100%"><div><dt>Repository</dt><dd><a href="#do-not-repeat-the-buttons" style="text-decoration:underline">Open</a></dd></div><div><dt>Live at</dt><dd><a href="#do-not-repeat-the-buttons" style="text-decoration:underline">Open</a></dd></div></dl>
---
Places to go, dressed as facts, when the page has buttons for both.
:::

## Words

- The label is one or two words, a noun, with no colon.
- The answer is short. A sentence belongs in the text.
- A date is written out: **December 2026**. A length says its unit: **1 h 12 min**.
- No fact is better than a made-up one. Leave out what is not known.

## Accessibility

- `<dl>`, `<dt>` and `<dd>` tie each label to its answer for a screen reader.
- The label does not wrap; the answer does, and a long one breaks inside a word before it pushes the page wider.
