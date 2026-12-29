---
title: With Tailwind
summary: The parts as a component library, Tailwind's utilities for what lies between them, and one theme under both.
order: 45
icon: blocks
---

A part's class goes in the HTML as it ships, and a utility goes beside it. The utility wins.

::: example column left nocode
<ul class="sw-rows">
<li><span class="sw-row"><span class="sw-tile">{{icon blocks}}</span><span class="sw-row-text"><span class="sw-row-name">sw-btn sw-btn-ink</span><span class="sw-row-line">The part alone</span></span><span class="sw-row-end"><span class="sw-btn sw-btn-ink sw-btn-sm">Read</span></span></span></li>
<li><span class="sw-row"><span class="sw-tile">{{icon ruler}}</span><span class="sw-row-text"><span class="sw-row-name">sw-btn sw-btn-ink px-8</span><span class="sw-row-line">Wider, by one utility</span></span><span class="sw-row-end"><span class="sw-btn sw-btn-ink sw-btn-sm" style="padding-inline: 2rem">Read</span></span></span></li>
<li><span class="sw-row"><span class="sw-tile">{{icon shapes}}</span><span class="sw-row-text"><span class="sw-row-name">sw-btn sw-btn-ink rounded-2</span><span class="sw-row-line">The system's second corner in place of the pill</span></span><span class="sw-row-end"><span class="sw-btn sw-btn-ink sw-btn-sm" style="border-radius: var(--sw-radius-2)">Read</span></span></span></li>
</ul>
:::

This is for Tailwind 4. Nothing in the system changes for it: the same `system.css`, the same classes, the same look. One more file, `tailwind.css`, gives the system's values Tailwind's names.

## What you get

| | From | Looks like |
| --- | --- | --- |
| The parts | The system, as it ships | `sw-btn`, `sw-card`, `sw-bar`, `sw-rows` and the rest of [Components](/components/) |
| What lies between them | Tailwind's utilities | `grid`, `gap-sw-5`, `mt-sw-6`, `max-w-measure`, `rail:grid-cols-3` |
| The values under both | The system's tokens | `bg-soft`, `text-ink-2`, `rounded-3`, `duration-sw-2`, `ease-spring` |
| Light and dark | The system's theme | Every colour turns over by itself. `dark:` is there for the rest |

## The quick way: a project that already runs

[Download the starter](/download/swarnil-tailwind-starter.zip). It is a small project with the files in place, a page made of parts and utilities, and nothing to set up.

```bash
unzip swarnil-tailwind-starter.zip
cd swarnil-tailwind-starter
npm install
npm run dev
```

Then open `http://localhost:4900`. Change `public/index.html` or `src/app.css` and reload.

## By hand, in a project of your own

Five steps. The project already has Tailwind 4, by its command line or by its plugin for your build.

### 1. Save two files into the project

Tailwind has to read them while it builds, so they are saved, not linked.

```bash
mkdir -p src/swarnil
curl -o src/swarnil/system.css https://design.imswarnil.com/system.css
curl -o src/swarnil/tailwind.css https://design.imswarnil.com/tailwind.css
```

### 2. Paste six lines into the stylesheet Tailwind builds

They take the place of `@import "tailwindcss";`.

```css src/app.css
@layer theme, sw, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/utilities.css" layer(utilities);
@import "./swarnil/system.css";
@import "./swarnil/tailwind.css";
```

The first line is the order: the system's parts after Tailwind's theme and before its utilities. That is why a utility on a part wins.

Tailwind's own reset is left out on purpose. The system has one, and it does the same work: no margins on a heading, a bare button with no ground, a picture no wider than its column. With both in place a few bare elements change. [What was measured](#what-was-measured) has the list.

### 3. Write a page

```html
<main class="mx-auto max-w-wrap px-pad py-sw-9">
	<h1 class="sw-display max-w-measure">A flat in two weeks</h1>
	<p class="sw-lead mt-sw-4 max-w-measure">Eleven viewings, one deposit and a van for a day.</p>

	<div class="mt-sw-8 grid gap-sw-5 grid:grid-cols-2 rail:grid-cols-3">
		<a class="sw-card" href="/videos/coffee/">…</a>
		<a class="sw-card" href="/travel/canal/">…</a>
		<a class="sw-card" href="/courses/camera/">…</a>
	</div>

	<p class="sw-btns mt-sw-6"><a class="sw-btn sw-btn-ink px-8" href="/writing/">Read the rest</a></p>
</main>
```

The heading, the cards and the button are parts. The width of the page, the grid and the margins are utilities, and each reads one of the system's values.

### 4. Add the script and the icons

Neither goes through Tailwind. Save both where the site serves its files.

```bash
curl -o public/system.js https://design.imswarnil.com/system.js
curl -o public/icons.svg https://design.imswarnil.com/icons.svg
```

```html
<script src="/system.js" defer></script>

<button type="button" class="sw-bar-btn" aria-label="Light or dark" data-sw-theme-toggle>
	<svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#contrast"/></svg>
</button>
```

A page with nothing that opens, moves or switches needs no script.

### 5. Something of your own

For a thing that repeats, write a class from the tokens in the layer `components`. It sits above the parts and below the utilities.

```css src/app.css
@layer components {
	.price-row { display: flex; justify-content: space-between; gap: var(--sw-space-4); padding-block: var(--sw-space-3); border-top: var(--sw-line-width) solid var(--sw-line); }
}
```

## With Vite, Next or Nuxt

These builds rewrite a stylesheet for older browsers, and that undoes a part with a theme of its own (see [If the stylesheet goes through your build](/start/frameworks/#if-the-stylesheet-goes-through-your-build)). The simple way round is to keep the system as a file of its own. Tailwind builds the same lines without it.

```css app.css
@layer theme, sw, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/utilities.css" layer(utilities);
@import "./swarnil/tailwind.css";
```

```html
<link rel="stylesheet" href="/swarnil/system.min.css">
```

Put `system.min.css` where the site serves its files. The link can stand before your stylesheet or after it: a utility wins either way.

In React the classes are the same and the attribute is `className`.

```jsx
export function PostCard({ post }) {
	return (
		<a className="sw-card" href={post.url}>
			<span className="sw-card-pic"><img src={post.picture} alt={post.alt} width="1600" height="1067" /></span>
			<span><span className="sw-card-name">{post.title}</span><span className="sw-card-notes"><span>{post.kind}</span><span>{post.date}</span></span></span>
		</a>
	);
}

<div className="grid gap-sw-5 grid:grid-cols-2 rail:grid-cols-3">{posts.map(post => <PostCard key={post.url} post={post} />)}</div>
```

[With a framework](/start/frameworks/) has what the script needs from an app, and each framework's own lines.

## Light and dark

A colour utility is one of the seven greys, and each grey has a light and a dark value. So `bg-soft` and `text-ink` follow the theme with nothing more written.

::: example two nocode
<div><div class="sw-round" style="padding: var(--sw-space-5); background: var(--sw-soft)"><p class="sw-strong">bg-soft text-ink</p><p class="sw-small">The page's own theme</p></div></div>
<div><div class="sw-flip sw-round" style="padding: var(--sw-space-5)"><div class="sw-round" style="padding: var(--sw-space-5); background: var(--sw-soft)"><p class="sw-strong">bg-soft text-ink</p><p class="sw-small">The same two classes, inside <code>sw-flip</code></p></div></div></div>
:::

`dark:` is for what a grey cannot do, such as a line that is only drawn in the dark: `dark:border dark:border-line`. It answers to `data-sw-theme` where a page or a part sets one, and to the reader's machine where none is set. See [Themes](/foundations/themes/).

## Every name the bridge gives

| Tailwind's name | Points at | Classes you get |
| --- | --- | --- |
| `--color-*` | Cleared, then the seven greys | `bg-page`, `text-ink`, `text-ink-2`, `text-ink-3`, `border-line`, `bg-soft`, `bg-soft-2` |
| `--font-sans`, `--font-mono` | `--sw-font`, `--sw-mono` | `font-sans`, `font-mono` |
| `--text-*` | The nine sizes | `text-caption`, `text-small`, `text-ui`, `text-body`, `text-h3`, `text-lead`, `text-h2`, `text-h1`, `text-display` |
| `--font-weight-*` | Two of the weights | `font-strong`, `font-title` |
| `--leading-*`, `--tracking-*` | The three line heights and the title's spacing | `leading-title`, `leading-ui`, `leading-body`, `tracking-title` |
| `--spacing-sw-1` to `--spacing-sw-9` | The nine distances | `p-sw-4`, `gap-sw-5`, `mt-sw-8` and every other spacing class |
| `--spacing-control`, `-control-sm`, `-bar`, `-pad` | Four sizes the parts share | `h-control`, `h-control-sm`, `top-bar`, `scroll-mt-bar`, `px-pad` |
| `--radius-*` | The three corners and the pill | `rounded-1`, `rounded-2`, `rounded-3`, `rounded-pill` |
| `--transition-duration-sw-1` to `-sw-5` | The five lengths of time | `duration-sw-1` to `duration-sw-5` |
| `--ease-*` | The six curves | `ease-arrive`, `ease-leave`, `ease-glide`, `ease-cross`, `ease-over`, `ease-spring` |
| `--container-*` | Four widths | `max-w-measure`, `w-rail`, `max-w-wrap`, `max-w-wrap-wide` |
| `--z-index-*` | The four levels | `z-bar`, `z-menu`, `z-dialog`, `z-top` |
| `--breakpoint-*` | The six widths at which a layout changes | `phone:`, `grid:`, `tablet:`, `rail:`, `page:`, `margins:`, and `max-rail:` for under one |

## Five things to know

- **Tailwind's own colours are gone.** The bridge clears the whole palette first, so there is no `bg-red-500` and no `bg-white` either. The page is `bg-page` and words are `text-ink`.
- **A bare number is still Tailwind's.** `p-5` is 1.25rem and `duration-150` is 150 milliseconds, as they are anywhere. The system's own steps say so: `p-sw-5` is the fifth distance, 1.5rem, and `duration-sw-2` is the second length of time.
- **A part is not a utility.** `@apply sw-btn` stops the build, and `hover:sw-btn-ink` writes nothing. Put the part's class in the HTML and a utility beside it.
- **Tailwind's other names are left alone.** `rounded-md`, `text-lg`, `md:` and the rest still mean what Tailwind means by them. They are not the system's values, so a page that wants to belong uses the names in the table.
- **Tailwind 3 is not covered.** The bridge is written with `@theme`, which arrived in Tailwind 4.

## What was measured

Every example and every whole page on this site, 43,528 elements in all, was drawn twice in one browser: once with the system alone and once with the system inside a Tailwind 4.3 build. Each element's place, size and styles were then compared.

| Built | What came out |
| --- | --- |
| The six lines above, in light, in dark and on a phone | Nothing moved |
| The system linked as a file of its own, before or after Tailwind's | Nothing moved |
| `class="sw-btn px-8"` | 32px of padding each side, where the part alone has 19px. The utility wins |
| `bg-soft`, `text-ink-2`, `border-line` in light and in dark | The system's greys, each in the value of its theme |
| `border border-line`, with no reset from Tailwind | A solid line, one pixel |
| `tablet:flex rail:grid` | Hidden on a phone, a grid from the width `rail` |
| `dark:underline` under `data-sw-theme="dark"` | Underlined, on a machine set to light |
| `@apply sw-btn` | The build stops: it cannot apply an unknown utility |
| `hover:sw-btn-ink`, `md:sw-btn-ink` | Nothing is written. A part's class takes no variant |

::: details With Tailwind's reset as well
If a project needs Tailwind's reset, these lines keep it. The parts still hold: no part's own styles are undone.

```css
@layer theme, base, sw, components, utilities;

@import "tailwindcss";
@import "./swarnil/system.css";
@import "./swarnil/tailwind.css";
```

Measured the same way, 29 places on this site moved by a pixel or two, all of them bare elements that the reset styles in its own way.

| Element | With Tailwind's reset | With the system alone |
| --- | --- | --- |
| `<small>` | 80% of the text around it | The browser's own smaller size |
| A bare `<code>` | Tailwind's list of typefaces | The system's |
| A tick box or a radio with no class | No margin | The browser's margin |
| `<sup>` | Lifted by a fixed amount | Lifted the browser's way |
| A picture or an icon inside a line of words | Sits on the middle of the line | Sits on the line |
:::
