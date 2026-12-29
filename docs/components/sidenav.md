---
title: Side navigation
summary: The pages of one part, listed down the side of a wide page.
group: Navigation
order: 62
css: sidenav
icon: rail
---

::: anatomy
<nav class="sw-sidenav" aria-label="Example" style="width:14rem">
<div><p class="sw-sidenav-label">Actions</p><ul><li><a href="#top">Button</a></li><li><a href="#top" aria-current="page">Link</a></li><li><a href="#top">Menu</a></li><li><a href="#top">Share<span class="sw-tag">New</span></a></li></ul></div>
</nav>
---
.sw-sidenav-label | A group's label | Small, in the third voice. A group is a `<div>` holding the label and a list | left
li:first-child a | A page | Every entry is a link, and the whole line can be pressed | right
a[aria-current] | Where you are | The soft ground and a heavier word, said with `aria-current="page"` | left
.sw-tag | A tag or a count | At the end of the line by itself | right
:::

The list on the left of this page is the same part.

## Three forms

::: example grid nocode
<div><nav class="sw-sidenav" aria-label="Example"><div><p class="sw-sidenav-label">Actions</p><ul><li><a href="#top">Button</a></li><li><a href="#top">Link</a></li><li><a href="#top">Menu</a></li></ul></div><div><p class="sw-sidenav-label">Inputs</p><ul><li><a href="#top" aria-current="page">Field</a></li><li><a href="#top">Switch</a></li></ul></div></nav><p class="sw-small"><b>In groups.</b> Five or six links to a group reads well. A group of one is a sign the grouping is wrong</p></div>
<div><nav class="sw-sidenav" aria-label="Example"><div><ul><li><a href="#top" aria-current="page">{{icon play 16}}Lesson one<span class="sw-count">12</span></a></li><li><a href="#top">{{icon page 16}}Notes<span class="sw-count">4</span></a></li><li><a href="#top">{{icon lock 16}}Lesson two<span class="sw-tag">Members</span></a></li></ul></div></nav><p class="sw-small"><b>With an icon, a tag or a count.</b> The icon goes before the word and says what kind of page it is</p></div>
<div><nav class="sw-sidenav" aria-label="Example"><div><ul><li><a href="#top">Foundations</a><ul><li><a href="#top">Colour</a></li><li><a href="#top" aria-current="page">Typography</a></li><li><a href="#top">Space</a></li></ul></li><li><a href="#top">Components</a></li></ul></div></nav><p class="sw-small"><b>One level down.</b> A list inside a list item, one step in, with a hairline down its side. Go no deeper than this</p></div>
:::

```html
<nav class="sw-sidenav" aria-label="Components">
	<div>
		<p class="sw-sidenav-label">Actions</p>
		<ul>
			<li><a href="/components/button/">Button</a></li>
			<li><a href="/components/link/" aria-current="page">Link</a></li>
		</ul>
	</div>
</nav>
```

## Placing it

The part is only the list. Where it sits is the page's business: beside the text in a [split](/foundations/layout/), and sticky under the bar so it stays in view while the page goes by.

::: example two nocode
<div><div class="ds-window ds-window-split"><nav class="sw-sidenav" aria-label="Example"><div><p class="sw-sidenav-label">Lessons</p><ul><li><a href="#top">The light</a></li><li><a href="#top" aria-current="page">The sound</a></li><li><a href="#top">The cut</a></li></ul></div></nav><div style="display:grid;gap:.75rem;align-content:start"><p class="sw-h3">The sound</p><span class="ds-lines"></span></div></div><p class="sw-small"><b>On a wide page.</b> Down the side, beside the text</p></div>
<div><div class="ds-window ds-window-phone" style="min-height:16rem"><details class="sw-fold"><summary>Lessons</summary><div><nav class="sw-sidenav" aria-label="Example"><div><ul><li><a href="#top">The light</a></li><li><a href="#top" aria-current="page">The sound</a></li><li><a href="#top">The cut</a></li></ul></div></nav></div></details><p class="sw-h3">The sound</p><span class="ds-lines ds-lines-short"></span></div><p class="sw-small"><b>On a phone.</b> Folded away above the text, behind one line that names the part. Press it. This site does the same</p></div>
:::

## When to use it

- When a part of a site has more pages than a row of [tabs](/components/tabs/) can hold: documentation, the lessons of a course, the sections of an account.
- When a reader will move between those pages more than once.
- For the headings inside one page, use [Contents](/components/contents/). For the few places of the whole site, use the [bar](/components/bar/).

## Do and do not

::: do
<nav class="sw-sidenav" aria-label="Example" style="width:100%"><div><p class="sw-sidenav-label">Account</p><ul><li><a href="#top" aria-current="page">Profile</a></li><li><a href="#top">Notifications</a></li><li><a href="#top">What you wrote</a></li></ul></div></nav>
---
Every entry goes to a page, and one of them is where you are.
:::
::: dont
<nav class="sw-sidenav" aria-label="Example" style="width:100%"><div><ul><li><a href="#top">Account</a><ul><li><a href="#top">Settings</a><ul><li><a href="#top">Profile</a></li></ul></li></ul></li><li><a href="#top">Sign out</a></li></ul></div></nav>
---
Three levels deep, and a button that does something else dressed as a page.
:::

## Accessibility

- It is a `<nav>` with an `aria-label` that names the part, so it can be told from the bar.
- The page you are on carries `aria-current="page"`.
- Every entry is a link. Do not put a button that does something else in this list.
