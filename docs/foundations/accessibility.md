---
title: Accessibility
summary: A page anyone can use: with any eyes, by keyboard or by voice, with motion on or off.
group: The rules
order: 90
icon: access
---

A ring where the keyboard is, a button big enough for a thumb, an error that does not need red. All three are in the stylesheet before you write a line.

::: example nocode
<button class="sw-btn ds-ringed" type="button">Where the keyboard is</button>
<button class="sw-btn sw-btn-icon" type="button" aria-label="Search">{{icon search}}</button>
<p class="sw-error">{{icon warn 16}}That link has expired. Ask for a new one.</p>
:::

## Mostly already done

This page says what the system does for you, and then what is still yours.

::: art tab-order hit-42 zoom-200

## Contrast

Every pairing of words and ground that the system allows, worked out from the tokens as this page was built. Text needs 4.5 to 1. The outline of something you type in or tick needs 3 to 1.

::: contrast

- **All three voices pass on both grounds**, in light and in dark. You do not have to check a pairing before using it.
- **Small print is as light as a grey can be** and still pass on the soft ground. Do not go lighter for "subtle" text.
- **The hairline is faint because it is decoration.** It never marks the edge of a field. A field's outline is `--sw-ink-3`.
- **Something that cannot be used is fainter on purpose.** It is the one exception, so "disabled" should be rare and never the only explanation.

## No colour to rely on

There is no colour to rely on, so every state is said in a way that survives being printed in grey.

::: example grid nocode
<div><div class="sw-prose"><p>It is in <a href="#no-colour-to-rely-on">the first month</a>.</p></div><p class="sw-small"><b>A link.</b> An underline</p></div>
<div><nav class="sw-tabs" aria-label="Example"><a href="#no-colour-to-rely-on" aria-current="page">Writing</a><a href="#no-colour-to-rely-on">Videos</a></nav><p class="sw-small"><b>The page you are on.</b> The soft ground and a heavier word</p></div>
<div><p class="sw-btns"><button class="sw-btn" type="button" aria-pressed="true">{{icon bell}}Following</button><button class="sw-btn" type="button" aria-pressed="false">{{icon bell}}Follow</button></p><p class="sw-small"><b>A button that is on.</b> The ink ground</p></div>
<div><div class="sw-field"><label class="sw-label" for="acc-state">Your name</label><input class="sw-input" id="acc-state" type="text" aria-invalid="true" aria-describedby="acc-state-error" autocomplete="off"><p class="sw-error" id="acc-state-error">{{icon warn 16}}Write a name first.</p></div><p class="sw-small"><b>An error.</b> A mark and a sentence</p></div>
<div><aside class="sw-note sw-note-warn">{{icon warn}}<div><p><strong>This cannot be undone</strong></p></div></aside><p class="sw-small"><b>A warning.</b> A broken rule, its own icon, a title that says so</p></div>
<div><p class="sw-btns"><button class="sw-btn" type="button" disabled>Send</button></p><p class="sw-small"><b>Something you cannot use.</b> Faint</p></div>
:::

| What | How it is said | The attribute |
| --- | --- | --- |
| A link in running text | An underline | |
| The page you are on | The soft ground and a heavier word | `aria-current` |
| A button that is on | The ink ground | `aria-pressed="true"` |
| An error | A mark and a sentence | `aria-invalid="true"` on the field |
| A warning | A broken rule down its side, its own icon, and a title that says so | |
| Something you cannot use | Faint | `disabled` |

The attribute is how the stylesheet finds the state, so a page cannot show one to the eye without telling a screen reader.

## The ring

Whatever the keyboard is on gets a ring: two pixels of ink, three of air. The base stylesheet draws it for every element, for the keyboard and not for a click.

::: example
<button class="sw-btn ds-ringed" type="button">Where the keyboard is</button>
<button class="sw-btn sw-btn-ink ds-ringed" type="button">On ink, the air shows it</button>
:::

Press Tab on this page to see the real one move. A field shows the keyboard its own way: its outline turns to ink and doubles.

**Never take the ring away.** `outline: none` with nothing in its place leaves someone on a keyboard with no idea where they are. See [Shape](/foundations/shape/).

## The keyboard

Everything that can be pressed with a pointer can be reached with Tab and worked with Enter or Space. If you build from real elements, you get this free.

| Key | What it does |
| --- | --- |
| Tab, and Shift with Tab | To the next thing you can press, and back |
| Enter | Follows a link, presses a button |
| Space | Presses a button, ticks a box, opens a fold |
| Escape | Closes a menu or a window, and puts you back on what opened it |
| Left and right | Move between tabs |

- **The order of the keyboard is the order of the HTML.** Write the page in the order it should be read, and never use a `tabindex` above zero to rearrange it.
- **The first thing Tab reaches is a way past the bar.** `sw-skip` is a link that stays out of sight until the keyboard lands on it.

```html
<body>
	<a class="sw-skip" href="#main">Skip to the page</a>
	<header class="sw-bar">…</header>
	<main id="main">…</main>
</body>
```

## Big enough to press

A button and a field are `--sw-control` tall, 40 pixels. The small ones are 32. The least the guidelines allow is 24, drawn here beside them.

::: example
<span class="ds-target" style="width: var(--sw-control); height: var(--sw-control)">40</span>
<span class="ds-target" style="width: var(--sw-control-sm); height: var(--sw-control-sm)">32</span>
<span class="ds-target" style="width: 1.5rem; height: 1.5rem">24</span>
<button class="sw-btn" type="button">A button</button>
<button class="sw-btn sw-btn-sm" type="button">A small one</button>
<button class="sw-btn sw-btn-icon" type="button" aria-label="Search">{{icon search}}</button>
:::

An icon button is a full 42 pixel circle however small its drawing is, and buttons side by side keep a gap between them, so a thumb does not land on two.

## Less motion

Everything that moves is inside one guard, `prefers-reduced-motion: no-preference`. A reader who asks for less motion gets the complete page, with nothing moving and nothing left hidden.

::: example column replay nocode
<p class="sw-h3 sw-in-rise">This line rises in, unless you asked for less motion</p>
:::

Ask your machine for less motion and press **Replay**: the line is simply there.

Beyond that guard, three things are never done: nothing flashes, nothing goes round for ever unless it is showing that something is loading or live, and a video that starts by itself is silent. See [Less motion](/motion/less/).

## Real elements first

HTML already has the parts with the behaviour built in. Use them, and put the system's class on them for the look.

::: do
<button class="sw-btn" type="button">Save</button>
---
A `<button>`. Tab reaches it, Enter and Space press it, a screen reader calls it a button.
:::
::: dont
<div class="sw-btn">Save</div>
---
A `<div>` in the same dress. It looks identical and the keyboard goes straight past it.
:::

| For | Use | Not |
| --- | --- | --- |
| Something that happens | `<button>` | A `<div>` or a link with a script on it |
| Somewhere to go | `<a href>` | A button that changes the address |
| Something that opens under its title | `<details>` and `<summary>` | A script that toggles a class |
| A window over the page | `<dialog>` | A `<div>` with a high `z-index` |
| A list of things | `<ul>` or `<ol>` | Lines with a break between them |
| The title of the page | One `<h1>` | A large bold `<p>` |

Headings go in order, without skipping: one `<h1>`, an `<h2>` for each section, an `<h3>` inside one. The class sets the look, so a heading can be the right level and still be small. See [Typography](/foundations/typography/).

A page has the same few landmarks every time, so someone can jump between them.

```html
<header class="sw-bar"><nav aria-label="Main">…</nav></header>
<main id="main">…</main>
<aside aria-label="On this page">…</aside>
<footer class="sw-foot">…</footer>
```

Give each `<nav>` and `<aside>` an `aria-label`, because a page usually has more than one. And say what language the page is in: `<html lang="en">`.

## Names

A thing that can be pressed or filled in needs a name that can be read out. Four do not get one from their own words.

- **An icon button** has no words, so it gets `aria-label`. An icon that sits beside words gets `aria-hidden="true"`, because the words are the name.
- **A field** has a `<label>` tied to it with `for` and `id`. A placeholder is not a label.
- **A picture** has `alt`. See [Pictures](/foundations/pictures/).
- **Help and errors** are tied to their field with `aria-describedby`, so they are read when the field is reached and not only seen beside it.

::: example column
<div class="sw-field" style="max-width: 24rem; width: 100%; margin-inline: auto">
<label class="sw-label" for="acc-name">Your name</label>
<input class="sw-input" id="acc-name" type="text" aria-invalid="true" aria-describedby="acc-name-error" autocomplete="off">
<p class="sw-error" id="acc-name-error">{{icon warn 16}}Write a name, so the letter knows what to call you.</p>
</div>
:::

`sw-sr` keeps words on the page and out of sight, for a screen reader and nobody else. The heading of a column of buttons is the usual case.

```html
<th><span class="sw-sr">Remove</span></th>
```

## Larger type, and zoom

Every size is in rem, so the page follows the size of type a reader has set. Zoomed to twice the size it becomes its own phone layout: one column, nothing cut off. Text is always text, never a picture of text, so it can be enlarged, selected, searched and read out.

## How to test a page

Ten minutes, no tools.

1. **Put the mouse away.** Tab from the top to the bottom. Can you reach everything, see where you are at every step, and work each thing?
2. **Ask for less motion.** On a Mac it is in System Settings, under Accessibility, then Display. On Windows it is in Settings, under Accessibility, then Visual effects. Reload. Is anything missing?
3. **Zoom to 200 per cent.** Nothing cut off, nothing sideways.
4. **Change to dark.** It should be the same page.
5. **Make the window as narrow as a phone.**
6. **Listen to it.** Turn on the screen reader and have it list the headings, then the links. Does each list make sense with nothing else round it?
7. **If you changed a grey**, read the contrast table again. It is rebuilt from the tokens, so it will tell you.

## What is still yours

The system cannot write these for you.

- The `alt` of every picture.
- The label of every field and the name of every icon button.
- Headings in order.
- Links whose words say where they go. See [Words](/foundations/words/).
- A page that reads in the right order with the stylesheet switched off.
