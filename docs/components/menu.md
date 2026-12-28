---
title: Menu
summary: A few choices that drop from the thing you pressed.
group: Actions
order: 14
css: fold
icon: more
---

::: example tall
<details class="sw-menu" data-sw-menu open style="align-self:flex-start">
<summary class="sw-btn">{{icon more}}More</summary>
<div class="sw-menu-panel">
<a href="#when-to-use-it">{{icon edit}}Edit</a>
<a href="#when-to-use-it">{{icon copy}}Make a copy</a>
<hr>
<button type="button">{{icon trash}}Delete</button>
</div>
</details>
:::

The stylesheet is shared with [Fold](/components/fold/): both are a `<details>`, so both open and close with no script.

## When to use it

- For three to seven things to do with what is in front of you, when there is no room to show them all.
- For a choice among a few, where the chosen one is shown on the button.

Do not hide the main action in a menu. If one thing is what most people came to do, it is a [button](/components/button/) beside the menu. For moving round the site, use the [bar](/components/bar/). For one of a few options in a form, use a [choice](/components/choice/) or a select.

## How it is built

A `<details>` with the class `sw-menu`. Its `<summary>` is the thing you press, and any button will do. The panel holds links and buttons, one to a line.

```html
<details class="sw-menu" data-sw-menu>
	<summary class="sw-btn">More</summary>
	<div class="sw-menu-panel">
		<a href="/edit">Edit</a>
		<button type="button">Delete</button>
	</div>
</details>
```

`data-sw-menu` asks `system.js` to close the menu when you press anywhere else, follow one of its links, or press Escape. Without the script it still opens and closes on its own button.

## Opening from the far end

A menu opens under its button and runs to the right. Near the right edge of a page, `sw-menu-end` hangs it from the button's other end.

::: example tall
<div style="width:100%;display:flex;justify-content:flex-end;align-self:flex-start">
<details class="sw-menu sw-menu-end" data-sw-menu open>
<summary class="sw-btn sw-btn-icon" aria-label="Account">{{icon account}}</summary>
<div class="sw-menu-panel">
<a href="#opening-from-the-far-end">{{icon gauge}}Dashboard</a>
<a href="#opening-from-the-far-end">{{icon person}}Profile</a>
<hr>
<button type="button">{{icon leave}}Sign out</button>
</div>
</details>
</div>
:::

## Two lines to a choice

A `<small>` inside a `<span>` gives a choice a second line: what it does, or where it goes.

::: example tall
<details class="sw-menu" data-sw-menu open style="align-self:flex-start">
<summary class="sw-btn sw-btn-sm">{{icon ai 16}}Ask AI{{icon down 14}}</summary>
<div class="sw-menu-panel">
<a href="#two-lines-to-a-choice">{{brand claude}}<span>Claude<small>Opens with this page</small></span></a>
<a href="#two-lines-to-a-choice">{{brand perplexity}}<span>Perplexity<small>Opens with this page</small></span></a>
<a href="#two-lines-to-a-choice">{{brand gemini}}<span>Gemini<small>Copies the question first</small></span></a>
</div>
</details>
:::

## The chosen one

When the menu picks one of several, mark the chosen item with `aria-checked="true"` (and give the items `role="menuitemradio"`), or `aria-current` if they are pages. It takes the soft ground.

::: example tall
<details class="sw-menu" data-sw-menu open style="align-self:flex-start">
<summary class="sw-btn sw-btn-sm">{{icon list 16}}Newest first{{icon down 14}}</summary>
<div class="sw-menu-panel">
<button type="button" role="menuitemradio" aria-checked="true">Newest first</button>
<button type="button" role="menuitemradio" aria-checked="false">Oldest first</button>
<button type="button" role="menuitemradio" aria-checked="false">Most watched</button>
</div>
</details>
:::

## Words in a menu

- Each choice starts with a verb, or is the name of a place: **Edit**, **Make a copy**, **Dashboard**.
- An icon on every item or on none. A column with gaps in it reads as a mistake.
- Put a hairline (`<hr>`) before anything that cannot be undone, and put it last.
- No more than seven. Past that, the menu is a page.

::: do
One hairline, before the thing that deletes.
:::
::: dont
A menu inside a menu. If a choice needs choices of its own, it opens a page or a [dialog](/components/dialog/).
:::

## Accessibility

- `<details>` and `<summary>` give you the button, its open and closed state, and Enter and Space for free.
- Tab moves through the open choices in order. Escape closes the menu and puts the keyboard back on its button.
- A button with only an icon needs an `aria-label`: "Account", "More".
- The panel floats over the page, so it is one of the few things with a shadow. Do not put a menu where it would be cut off by something that scrolls.
