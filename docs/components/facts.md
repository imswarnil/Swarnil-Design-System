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

Three to seven things worth knowing about a project, a trip, a course or a product. Many things with the same facts each is a [table](/components/table/); numbers worth showing large are [stats](/components/stat/).

## The shape of it

::: anatomy
<dl class="sw-facts" style="width:min(100%,22rem)">
<div><dt>{{icon date 16}}Started</dt><dd>December 2026</dd></div>
<div><dt>{{icon scale 16}}Licence</dt><dd>All rights reserved</dd></div>
</dl>
---
.sw-facts dt | The label | One or two words, a noun, no colon. It does not wrap | left
.sw-facts dd | The answer | Heavier, on the right. A long one wraps | right
.sw-facts dt .sw-icon | An icon | Allowed when it says what the fact is about. Every fact has one, or none does | top
:::

```html
<dl class="sw-facts">
  <div><dt>Started</dt><dd>December 2026</dd></div>
  <div><dt>Licence</dt><dd>All rights reserved</dd></div>
</dl>
```

A `<dl>`, each fact a `<div>` holding a `<dt>` and a `<dd>`, a hairline between facts.

## Two ways to set them

::: example two
<div><dl class="sw-facts"><div><dt>Lessons</dt><dd>6</dd></div><div><dt>Length</dt><dd>1 h 12 min</dd></div><div><dt>Level</dt><dd>First camera</dd></div></dl><p class="sw-small"><b>sw-facts.</b> One under another, in a sidebar or beside a picture</p></div>
<div><dl class="sw-facts sw-facts-over"><div><dt>Lessons</dt><dd>6</dd></div><div><dt>Length</dt><dd>1 h 12 min</dd></div><div><dt>Level</dt><dd>First camera</dd></div></dl><p class="sw-small"><b>sw-facts-over.</b> In a row under a title, each label over its answer</p></div>
:::

## On a page

Under a course's title, in a row. Beside a project, at the head of the sidebar.

::: example column
<div class="ds-beside">
<div class="sw-stack sw-stack-4">
<div class="sw-stack sw-stack-2"><h3 class="sw-h1">The camera you already have</h3><p class="sw-quiet">Six short lessons that use the camera in your pocket and nothing else.</p></div>
<dl class="sw-facts sw-facts-over"><div><dt>Lessons</dt><dd>6</dd></div><div><dt>Length</dt><dd>1 h 12 min</dd></div><div><dt>Level</dt><dd>First camera</dd></div></dl>
<span class="sw-card-pic"><img src="/assets/photos/hands-camera.jpg" alt="A camera held in two hands" width="1600" height="1067" loading="lazy"></span>
</div>
<aside class="sw-widget"><h3 class="sw-widget-title">About this course</h3>
<dl class="sw-facts"><div><dt>{{icon cap 16}}Kind</dt><dd>Course</dd></div><div><dt>{{icon date 16}}Started</dt><dd>August 2026</dd></div><div><dt>{{icon lock 16}}Open to</dt><dd>Members</dd></div><div><dt>{{icon camera 16}}Needs</dt><dd>Any camera</dd></div></dl>
</aside>
</div>
:::

## Rules

::: do
<dl class="sw-facts" style="width:100%"><div><dt>Licence</dt><dd>MIT</dd></div><div><dt>Written in</dt><dd>JavaScript</dd></div></dl>
---
Things to know.
:::
::: dont
<dl class="sw-facts" style="width:100%"><div><dt>Repository</dt><dd><a href="#top" style="text-decoration:underline">Open</a></dd></div><div><dt>Live at</dt><dd><a href="#top" style="text-decoration:underline">Open</a></dd></div></dl>
---
Places to go, dressed as facts, when the page already has a button for each.
:::

- The answer is short. A sentence belongs in the text.
- A date is written out: **December 2026**. A length says its unit: **1 h 12 min**.
- No fact is better than a made-up one. Leave out what is not known.

## Accessibility

- `<dl>`, `<dt>` and `<dd>` tie each label to its answer for a screen reader.
- A long answer breaks inside a word before it pushes the page wider.

## Related

[Table](/components/table/), [Stat](/components/stat/), [Widget](/components/widget/), [A project](/patterns/project/).
