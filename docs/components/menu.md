---
title: Menu
summary: A few choices that drop from the thing you pressed.
group: Actions
order: 14
css: fold
icon: more
---

::: anatomy
<details class="sw-menu ds-open" open>
<summary class="sw-btn">{{icon more}}More</summary>
<div class="sw-menu-panel">
<a href="#top">{{icon edit}}Edit</a>
<a href="#top">{{icon copy}}Make a copy</a>
<hr>
<button type="button">{{icon trash}}Delete</button>
</div>
</details>
---
summary | The button | Any button. It is the `<summary>` of a `<details>`, so it opens and closes with no script | right
.sw-menu-panel | The panel | `sw-menu-panel`. It floats over the page, so it is one of the few things with a shadow | right
.sw-menu-panel > a | A choice | A link or a button, one to a line. Three to seven of them | left
.sw-menu-panel > hr | A hairline | Before anything that cannot be undone, which goes last | left
:::

```html
<details class="sw-menu" data-sw-menu>
	<summary class="sw-btn">More</summary>
	<div class="sw-menu-panel">
		<a href="/edit">Edit</a>
		<button type="button">Delete</button>
	</div>
</details>
```

`data-sw-menu` asks `system.js` to close the menu when you press anywhere else, follow one of its links, or press Escape. Without the script it still opens and closes on its own button. The stylesheet is shared with [Fold](/components/fold/).

## Press one

::: example
<div class="ds-drop">
<details class="sw-menu" data-sw-menu>
<summary class="sw-btn">{{icon more}}More</summary>
<div class="sw-menu-panel">
<a href="#press-one">{{icon edit}}Edit</a>
<a href="#press-one">{{icon copy}}Make a copy</a>
<hr>
<button type="button">{{icon trash}}Delete</button>
</div>
</details>
<details class="sw-menu sw-menu-end" data-sw-menu>
<summary class="sw-btn sw-btn-icon" aria-label="Account">{{icon account}}</summary>
<div class="sw-menu-panel">
<a href="#press-one">{{icon gauge}}Dashboard</a>
<a href="#press-one">{{icon person}}Profile</a>
<hr>
<button type="button">{{icon leave}}Sign out</button>
</div>
</details>
</div>
:::

A menu opens under its button and runs to the right. Near the right edge of a page, `sw-menu-end` hangs it from the button's other end.

## Three more forms

::: example grid nocode
<div><div><details class="sw-menu ds-open" open><summary class="sw-btn sw-btn-sm sw-btn-icon" aria-label="More">{{icon more 16}}</summary><div class="sw-menu-panel"><a href="#top">Rename</a><a href="#top">Move to a series</a><a href="#top">Download</a></div></details></div><p class="sw-small"><b>Words alone.</b> An icon on every choice or on none. The button can be an icon, with an <code>aria-label</code></p></div>
<div><div><details class="sw-menu ds-open" open><summary class="sw-btn sw-btn-sm">{{icon ai 16}}Ask AI{{icon down 14}}</summary><div class="sw-menu-panel"><a href="#top">{{brand claude}}<span>Claude<small>Opens with this page</small></span></a><a href="#top">{{brand perplexity}}<span>Perplexity<small>Opens with this page</small></span></a><a href="#top">{{brand gemini}}<span>Gemini<small>Copies the question first</small></span></a></div></details></div><p class="sw-small"><b>Two lines to a choice.</b> A <code>&lt;small&gt;</code> inside a <code>&lt;span&gt;</code> says what it does or where it goes</p></div>
<div><div><details class="sw-menu ds-open" open><summary class="sw-btn sw-btn-sm">{{icon list 16}}Newest first{{icon down 14}}</summary><div class="sw-menu-panel"><button type="button" role="menuitemradio" aria-checked="true">Newest first</button><button type="button" role="menuitemradio" aria-checked="false">Oldest first</button><button type="button" role="menuitemradio" aria-checked="false">Most watched</button></div></details></div><p class="sw-small"><b>The chosen one.</b> <code>aria-checked="true"</code> on a <code>role="menuitemradio"</code>, or <code>aria-current</code> on a page. It takes the soft ground</p></div>
:::

## When to use it

- For three to seven things to do with what is in front of you, when there is no room to show them all.
- For a choice among a few, where the chosen one is shown on the button.
- Not for the main action: that is a [button](/components/button/) beside the menu. Not for moving round the site: that is the [bar](/components/bar/). Not for an option in a form: that is a [choice](/components/choice/) or a select.

## Do and do not

::: do
<details class="sw-menu ds-open" open><summary class="sw-btn sw-btn-sm">{{icon more 16}}More</summary><div class="sw-menu-panel"><a href="#top">{{icon edit}}Edit</a><a href="#top">{{icon share}}Share</a><hr><button type="button">{{icon trash}}Delete</button></div></details>
---
An icon on every choice, each starting with a verb, and one hairline before the thing that deletes.
:::
::: dont
<details class="sw-menu ds-open" open><summary class="sw-btn sw-btn-sm">{{icon more 16}}More</summary><div class="sw-menu-panel"><button type="button">{{icon trash}}Delete</button><a href="#top">Options</a><a href="#top">{{icon edit}}Edit</a></div></details>
---
Delete first, an icon on some and not on others, and "Options", which is a menu inside a menu. A choice that needs choices opens a page or a [dialog](/components/dialog/).
:::

## Accessibility

- `<details>` and `<summary>` give you the button, its open and closed state, and Enter and Space for free.
- Tab moves through the open choices in order. Escape closes the menu and puts the keyboard back on its button.
- A button with only an icon needs an `aria-label`: "Account", "More".
- Do not put a menu where something that scrolls would cut it off.
