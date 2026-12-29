---
title: Cloud
summary: A handful of words set at four weights by how much each one counts. Size and ink, never colour.
group: Display
order: 91
css: cloud
icon: cloud
---

::: example
<div class="ds-fit-sm">
<ul class="sw-cloud">
<li class="sw-cloud-4">HTML and CSS<span class="sw-sr">, every day</span></li>
<li class="sw-cloud-3">JavaScript<span class="sw-sr">, most days</span></li>
<li class="sw-cloud-2">Node<span class="sw-sr">, most weeks</span></li>
<li class="sw-cloud-4">Accessibility<span class="sw-sr">, every day</span></li>
<li>Python<span class="sw-sr">, now and then</span></li>
<li class="sw-cloud-3">Writing<span class="sw-sr">, most days</span></li>
<li class="sw-cloud-2">Build tools<span class="sw-sr">, most weeks</span></li>
<li class="sw-cloud-3">Page weight<span class="sw-sr">, most days</span></li>
<li>SQL<span class="sw-sr">, now and then</span></li>
<li class="sw-cloud-2">Typography<span class="sw-sr">, most weeks</span></li>
</ul>
<p class="sw-cloud-key">The larger the word, the more often it is used.</p>
</div>
:::

For the skills on [a resume](/patterns/resume/), or the topics of a site by how much is filed under each. A [tag](/components/tag/) sorts one thing. A cloud weighs a dozen against each other.

## The four weights

::: example four nocode
<div><ul class="sw-cloud"><li>Teaching</li></ul><p class="sw-small"><b>No class.</b> The lightest: now and then</p></div>
<div><ul class="sw-cloud"><li class="sw-cloud-2">Typography</li></ul><p class="sw-small"><b>sw-cloud-2.</b> Most weeks</p></div>
<div><ul class="sw-cloud"><li class="sw-cloud-3">Writing</li></ul><p class="sw-small"><b>sw-cloud-3.</b> Most days</p></div>
<div><ul class="sw-cloud"><li class="sw-cloud-4">Accessibility</li></ul><p class="sw-small"><b>sw-cloud-4.</b> The heaviest: every day</p></div>
:::

```html
<ul class="sw-cloud">
	<li class="sw-cloud-4">Accessibility<span class="sw-sr">, every day</span></li>
	<li class="sw-cloud-2">Node<span class="sw-sr">, most weeks</span></li>
	<li>SQL<span class="sw-sr">, now and then</span></li>
</ul>
<p class="sw-cloud-key">The larger the word, the more often it is used.</p>
```

The words sit on one baseline and wrap where they must. Write them in the order they should be read, not sorted by size: a cloud sorted by size is a list.

## Words that lead somewhere

A word may be a link, for topics. It answers with a line under it.

::: example
<div class="ds-fit-sm">
<ul class="sw-cloud">
<li class="sw-cloud-4"><a href="#words-that-lead-somewhere">Travel</a><span class="sw-sr">, 31 posts</span></li>
<li class="sw-cloud-2"><a href="#words-that-lead-somewhere">Cameras</a><span class="sw-sr">, 9 posts</span></li>
<li class="sw-cloud-3"><a href="#words-that-lead-somewhere">Moving</a><span class="sw-sr">, 14 posts</span></li>
<li><a href="#words-that-lead-somewhere">Coffee</a><span class="sw-sr">, 3 posts</span></li>
<li class="sw-cloud-2"><a href="#words-that-lead-somewhere">Money</a><span class="sw-sr">, 8 posts</span></li>
</ul>
<p class="sw-cloud-key">The larger the word, the more is filed under it.</p>
</div>
:::

## Do and do not

::: do
<ul class="sw-cloud ds-fit-sm"><li class="sw-cloud-4">Accessibility</li><li class="sw-cloud-3">Writing</li><li class="sw-cloud-2">Node</li><li>SQL</li><li class="sw-cloud-2">Typography</li></ul>
---
One or two large, most in the middle, a few small. The eye lands on the large ones first.
:::
::: dont
<ul class="sw-cloud ds-fit-sm"><li class="sw-cloud-4">Accessibility</li><li class="sw-cloud-4">Writing</li><li class="sw-cloud-4">Node</li><li class="sw-cloud-4">SQL</li></ul>
---
Everything at the heaviest weight. When every word shouts, the sizes say nothing.
:::

- A dozen words at most. Past that it is a list, and [rows](/components/rows/) read better.
- The weight has to come from something that can be counted: how often, how many posts, how many years.
- No colour, no tilt and no scatter. The words stay on their lines.

## Accessibility

- Size says nothing to a screen reader, so each word carries its weight in words inside a `sw-sr` span.
- `sw-cloud-key` says what the sizes mean to everybody else. Do not leave it out.
- It is a list, so a screen reader says how many words there are.
