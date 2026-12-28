---
title: Accessibility
summary: A page anyone can use: with any eyes, by keyboard or by voice, with motion on or off.
group: The rules
order: 90
icon: access
---

## Mostly already done

Most of what makes a page usable by everyone is in the stylesheet before you write a line: greys that can be read, a ring that shows where the keyboard is, controls large enough to press, motion that switches off. This page says what the system does for you, and then what is still yours.

## Contrast

Every pairing of words and ground that the system allows, worked out from the tokens as this page was built. Text needs 4.5 to 1. The outline of something you type in or tick needs 3 to 1.

::: contrast

Three things follow from that table.

- **All three voices can be read on both grounds**, in light and in dark. You do not have to check a pairing before using it.
- **Small print is a real grey, not a faint one.** `--sw-ink-3` is as light as a grey can be and still pass on the soft ground. Do not go lighter for "subtle" text.
- **The hairline is allowed to be faint** because it is decoration: rows are still rows without it. That is why it never marks the edge of a field. A field's outline is `--sw-ink-3`.

Something that cannot be used, a disabled button or field, is fainter than this on purpose. It is the one exception, and it is why "disabled" should be rare and never the only explanation.

## No colour to rely on

The usual warning is "do not use colour alone to say something". This system cannot break it, because there is no colour to use. Every state is said in a way that survives being printed in grey.

| What | How it is said |
| --- | --- |
| A link in running text | An underline |
| The page you are on | The soft ground, a heavier word, and `aria-current` |
| A button that is on | The ink ground, and `aria-pressed="true"` |
| An error | A mark, a sentence, and `aria-invalid="true"` on the field |
| A warning | A broken rule down its side, its own icon, and a title that says so |
| Something you cannot use | Faint, and `disabled` |

The attribute in each row is not an extra. It is how the stylesheet finds the state, so a page cannot show a state to the eye without also telling a screen reader.

## The ring

Whatever the keyboard is on gets a ring: two pixels of ink with three pixels of air round it. The base stylesheet draws it for every element, so a new part has one without asking. It appears for the keyboard and not for a click of the mouse.

::: example
<button class="sw-btn ds-ringed">Where the keyboard is</button>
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

Two rules keep the order sane.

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

A button and a field are `--sw-control` tall, 42 pixels. The small ones are 34. The least the guidelines allow is 24, drawn here beside them.

::: example
<span class="ds-target" style="width: 2.625rem; height: 2.625rem">42</span>
<span class="ds-target" style="width: 2.125rem; height: 2.125rem">34</span>
<span class="ds-target" style="width: 1.5rem; height: 1.5rem">24</span>
:::

An icon button is a full 42 pixel circle however small its drawing is, and buttons side by side keep a gap between them, so a thumb does not land on two.

## Less motion

Everything that moves is written inside one guard, `prefers-reduced-motion: no-preference`. A reader who has asked their machine for less motion gets the page with nothing moving, and it is the complete page: nothing is hidden waiting for an animation that will not run.

Beyond that guard, three things are simply never done: nothing flashes, nothing goes round for ever unless it is showing that something is loading or live, and a video that starts by itself is silent. See [Less motion](/motion/less/).

## Real elements first

HTML already has the parts with the behaviour built in. Use them, and put the system's class on them for the look. A `<div>` made to act like a button has to be taught everything a `<button>` knows, and it is always missing something.

| For | Use | Not |
| --- | --- | --- |
| Something that happens | `<button>` | A `<div>` or a link with a script on it |
| Somewhere to go | `<a href>` | A button that changes the address |
| Something that opens under its title | `<details>` and `<summary>` | A script that toggles a class |
| A window over the page | `<dialog>` | A `<div>` with a high `z-index` |
| A list of things | `<ul>` or `<ol>` | Lines with a break between them |
| The title of the page | One `<h1>` | A large bold `<p>` |

Headings go in order: one `<h1>`, then `<h2>` for each section, then `<h3>` inside a section, without skipping. The element says what level a heading is and the class says how it looks, so a heading can be the right level and still be small. See [Typography](/foundations/typography/).

A page has the same few landmarks every time, so someone can jump between them.

```html
<header class="sw-bar"><nav aria-label="Main">…</nav></header>
<main id="main">…</main>
<aside aria-label="On this page">…</aside>
<footer class="sw-foot">…</footer>
```

Give each `<nav>` and `<aside>` an `aria-label`, because a page usually has more than one. And say what language the page is in: `<html lang="en">`.

## Names

A thing that can be pressed or filled in needs a name that can be read out. Most get it from their own words. Four do not, and those are yours to name.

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

When something has to be said to a screen reader and to nobody else, `sw-sr` keeps the words on the page and out of sight. The heading of a column of buttons is the usual case.

```html
<th><span class="sw-sr">Remove</span></th>
```

## Larger type, and zoom

Every size in the system is in rem, so the page follows the size of type a reader has set in their browser. Zoomed to twice the size, a page becomes its own phone layout: one column, nothing cut off, nothing scrolling sideways. Text is always text, never a picture of text, so it can be enlarged, selected, searched and read out.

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

The system cannot write these for you, and they are most of what is left.

- The `alt` of every picture.
- The label of every field and the name of every icon button.
- Headings in order.
- Links whose words say where they go. See [Words](/foundations/words/).
- A page that reads in the right order with the stylesheet switched off.
