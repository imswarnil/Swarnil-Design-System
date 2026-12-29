---
title: With a framework
summary: React, Vue, Svelte, Astro and Tailwind. The same stylesheet and the same classes, with nothing to install.
order: 40
icon: braces
---

A part is HTML with class names, so it goes into any framework as it is. Here is one, with its code open.

::: example column left open
<div class="sw-grid" style="--sw-min: 13rem">
<a class="sw-card" href="#nothing-to-install"><span class="sw-card-pic"><img src="/assets/photos/desk-coffee.jpg" alt="A desk with a cup of coffee and a notebook" width="1600" height="1067"></span><span><span class="sw-card-name">Coffee before code</span><span class="sw-card-notes"><span>Video</span><span>9 min</span></span></span></a>
<a class="sw-card" href="#nothing-to-install"><span class="sw-card-pic"><img src="/assets/photos/canal-evening.jpg" alt="A canal in the evening light" width="1600" height="1067"></span><span><span class="sw-card-name">A week by the canal</span><span class="sw-card-notes"><span>Travel</span><span>14 Oct</span></span></span></a>
</div>
:::

Press **React** above the code. Every example on this site changes with it, and stays that way. Vue, Svelte and Astro take the HTML as it stands.

## Nothing to install

There is no package, and that is on purpose. A package would hold components, and here there are none to hold: a button is the class `sw-btn` on a `<button>`. So there is nothing to import, no version to keep in step with your framework's, and nothing that stops working when the framework changes.

The system is two files, added the way any file is.

1. Save `system.min.css` and `system.js` into the folder your framework serves as it is: `public/swarnil/`, or `static/swarnil/` in SvelteKit.
2. Put three lines in the head of the page.

```html The head of the page
<link rel="stylesheet" href="/swarnil/system.min.css">
<script>try { var t = localStorage.getItem('sw-theme'); if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-sw-theme', t); } catch (e) {}</script>
<script src="/swarnil/system.js" defer></script>
```

- **The stylesheet.** Linked, it never passes through your build, so it arrives exactly as it was written.
- **The reader's theme.** The script's light and dark button keeps the choice under `sw-theme`. This line puts it back on `<html>` before anything is drawn, so a reader who chose dark never sees a light page first. With no such button on the site, leave the line out.
- **The script.** Optional, as it is everywhere. It reads the page in a browser, so load it with a `<script>` tag and never import it into code that also runs on a server.

## In each framework

Where the three lines go, the one call after a change of page, and one small component.

<div class="ds-fw" data-sw-tabs>
<div class="sw-tabs" role="tablist" aria-label="Framework">
<button type="button" role="tab" aria-selected="true" aria-controls="fw-react" id="fw-react-tab">React and Next</button>
<button type="button" role="tab" aria-selected="false" aria-controls="fw-vue" id="fw-vue-tab" tabindex="-1">Vue and Nuxt</button>
<button type="button" role="tab" aria-selected="false" aria-controls="fw-svelte" id="fw-svelte-tab" tabindex="-1">Svelte and SvelteKit</button>
<button type="button" role="tab" aria-selected="false" aria-controls="fw-astro" id="fw-astro-tab" tabindex="-1">Astro</button>
</div>
<div role="tabpanel" id="fw-react" aria-labelledby="fw-react-tab">

**React and Next.** With Vite the three lines go in `index.html` as they are. In Next they go in the root layout. `suppressHydrationWarning` is there because the theme line adds an attribute to `<html>` before React arrives.

```jsx app/layout.jsx
import Script from 'next/script';
import Rescan from './rescan';

const theme = `try { var t = localStorage.getItem('sw-theme'); if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-sw-theme', t); } catch (e) {}`;

export default function RootLayout({ children }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<meta name="color-scheme" content="light dark" />
				<link rel="stylesheet" href="/swarnil/system.min.css" />
				<script dangerouslySetInnerHTML={{ __html: theme }} />
			</head>
			<body>
				{children}
				<Script src="/swarnil/system.js" />
				<Rescan />
			</body>
		</html>
	);
}
```

The call after a change of page. With React Router, read `useLocation().pathname` in place of `usePathname()`.

```jsx app/rescan.jsx
'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function Rescan() {
	const pathname = usePathname();
	useEffect(() => { window.SwarnilSystem?.scan(); }, [pathname]);
	return null;
}
```

A component, where there is something for one to hold: a post goes in and the card's HTML comes out.

```jsx PostCard.jsx
export default function PostCard({ href, picture, alt, name, notes = [] }) {
	return (
		<a className="sw-card" href={href}>
			<span className="sw-card-pic"><img src={picture} alt={alt} width="1600" height="1067" loading="lazy" /></span>
			<span>
				<span className="sw-card-name">{name}</span>
				<span className="sw-card-notes">{notes.map(note => <span key={note}>{note}</span>)}</span>
			</span>
		</a>
	);
}
```

- **Give a bare attribute an empty value.** Write `data-sw-tabs=""`. React turns a bare `data-sw-copy` into `data-sw-copy="true"`, and the button would copy the word true.
- **A custom property in `style` is a quoted key.** `style={{ '--sw-min': '13rem' }}`. TypeScript wants it cast: `as CSSProperties`, from `react`.

</div>
<div role="tabpanel" id="fw-vue" aria-labelledby="fw-vue-tab">

**Vue and Nuxt.** With Vite the three lines go in `index.html` as they are. In Nuxt they go in the config.

```js nuxt.config.ts
const theme = `try { var t = localStorage.getItem('sw-theme'); if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-sw-theme', t); } catch (e) {}`;

export default defineNuxtConfig({
	app: {
		head: {
			htmlAttrs: { lang: 'en' },
			meta: [{ name: 'color-scheme', content: 'light dark' }],
			link: [{ rel: 'stylesheet', href: '/swarnil/system.min.css' }],
			script: [{ innerHTML: theme }, { src: '/swarnil/system.js', defer: true }],
		},
	},
});
```

The call after a change of page, in a plugin that runs only in the browser.

```js app/plugins/swarnil.client.ts
export default defineNuxtPlugin(nuxtApp => {
	nuxtApp.hook('page:finish', () => window.SwarnilSystem?.scan());
});
```

With Vue Router on its own it is one line beside the router.

```js main.js
router.afterEach(() => nextTick(() => window.SwarnilSystem?.scan()));
```

A component. The template is the part's HTML, with the post's own values bound in.

```vue PostCard.vue
<script setup>
defineProps({ href: String, picture: String, alt: String, name: String, notes: { type: Array, default: () => [] } });
</script>

<template>
	<a class="sw-card" :href="href">
		<span class="sw-card-pic"><img :src="picture" :alt="alt" width="1600" height="1067" loading="lazy"></span>
		<span>
			<span class="sw-card-name">{{ name }}</span>
			<span class="sw-card-notes"><span v-for="note in notes" :key="note">{{ note }}</span></span>
		</span>
	</a>
</template>
```

- **Leave the system's classes out of a scoped style.** They are already on the page. A `<style scoped>` block is for what is yours.

</div>
<div role="tabpanel" id="fw-svelte" aria-labelledby="fw-svelte-tab">

**Svelte and SvelteKit.** The three lines go in the one HTML file, `src/app.html`, and the two files in `static/swarnil/`.

```html src/app.html
<!doctype html>
<html lang="en">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<meta name="color-scheme" content="light dark">
	<link rel="stylesheet" href="%sveltekit.assets%/swarnil/system.min.css">
	<script>try { var t = localStorage.getItem('sw-theme'); if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-sw-theme', t); } catch (e) {}</script>
	<script src="%sveltekit.assets%/swarnil/system.js" defer></script>
	%sveltekit.head%
</head>
<body>
	<div style="display: contents">%sveltekit.body%</div>
</body>
</html>
```

The call after a change of page, in the root layout.

```html src/routes/+layout.svelte
<script>
	import { afterNavigate } from '$app/navigation';

	let { children } = $props();

	afterNavigate(() => window.SwarnilSystem?.scan());
</script>

{@render children()}
```

A component.

```html PostCard.svelte
<script>
	let { href, picture, alt, name, notes = [] } = $props();
</script>

<a class="sw-card" {href}>
	<span class="sw-card-pic"><img src={picture} {alt} width="1600" height="1067" loading="lazy"></span>
	<span>
		<span class="sw-card-name">{name}</span>
		<span class="sw-card-notes">{#each notes as note}<span>{note}</span>{/each}</span>
	</span>
</a>
```

- **Leave the system's classes out of a component's `<style>`.** Svelte keeps those rules to the component, and the system's are already on the page.

</div>
<div role="tabpanel" id="fw-astro" aria-labelledby="fw-astro-tab">

**Astro.** The three lines go in a layout, marked `is:inline` so Astro leaves them alone. Every page is a new load, so there is nothing to call.

```html src/layouts/Base.astro
---
const { title } = Astro.props;
---
<!doctype html>
<html lang="en">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<meta name="color-scheme" content="light dark">
	<title>{title}</title>
	<link rel="stylesheet" href="/swarnil/system.min.css">
	<script is:inline>try { var t = localStorage.getItem('sw-theme'); if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-sw-theme', t); } catch (e) {}</script>
	<script is:inline src="/swarnil/system.js" defer></script>
</head>
<body>
	<slot />
</body>
</html>
```

With Astro's client router the page changes without a load, and the new page's `<html>` arrives without the reader's theme. Write the theme line this way, and the call beside it.

```html With the client router
<script is:inline>
	function swTheme() { try { var t = localStorage.getItem('sw-theme'); if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-sw-theme', t); } catch (e) {} }
	swTheme();
	document.addEventListener('astro:after-swap', swTheme);
	document.addEventListener('astro:page-load', function () { if (window.SwarnilSystem) window.SwarnilSystem.scan(); });
</script>
```

A component.

```html src/components/PostCard.astro
---
const { href, picture, alt, name, notes = [] } = Astro.props;
---
<a class="sw-card" href={href}>
	<span class="sw-card-pic"><img src={picture} alt={alt} width="1600" height="1067" loading="lazy"></span>
	<span>
		<span class="sw-card-name">{name}</span>
		<span class="sw-card-notes">{notes.map(note => <span>{note}</span>)}</span>
	</span>
</a>
```

</div>
</div>

## What the script needs from an app

Most of it needs nothing. It listens on the whole page, so what an app draws later works the moment it is there.

| Drawn after the page loaded | With nothing called | After `SwarnilSystem.scan()` |
| --- | --- | --- |
| Tabs, a menu, a copy button, a toast, a window and its opener, the light and dark button, the lightbox | Works | The same |
| A range being moved, a carousel's buttons being pressed | Works | The same |
| `data-sw-reveal`, an entrance held until it is on screen | Plays at once | Held, then played when it is reached |
| `data-sw-split`, a title in words | Arrives whole | Arrives a word at a time |
| A range's filled line | Not drawn until it is moved | Drawn |
| A tick box marked as mixed | Not marked | Marked |
| A carousel's count, and its first button dimmed | Not set until it is moved | Set |

So one call, after each change of page, is all an app owes it. Calling it again changes nothing, and so does loading the file twice.

::: note Let one side own a thing
The script writes to the page: which tab is chosen, which panel is hidden, a title cut into words. A framework leaves those alone for as long as its own value for them does not change, so a page drawn again keeps the tab the reader chose. If your code needs to know which tab is open, own it yourself: leave `data-sw-tabs` off and write `aria-selected` and `hidden` from your own state. And keep `data-sw-split` for a title whose words will not change.
:::

## If the stylesheet goes through your build

You can import the stylesheet into your own CSS in place of linking it. One thing has to be set first. The system's colours are written with `light-dark()`, and a build aimed at older browsers rewrites that function. The page as a whole still follows the theme, but a part that carries a theme of its own no longer does.

::: example two nocode
<div><div class="sw-flip sw-round" style="padding: 1rem 1.25rem"><b class="sw-strong">sw-flip</b></div><p class="sw-small"><b>As it is written.</b> The band is the other theme from the page</p></div>
<div><div class="sw-round" style="padding: 1rem 1.25rem; background: var(--sw-bg); color: var(--sw-ink); border: 1px solid var(--sw-line)"><b class="sw-strong">sw-flip</b></div><p class="sw-small"><b>After Vite 8 or Next 16 with nothing set.</b> The same band, in the page's own colours</p></div>
:::

A scene and anything under its own `data-sw-theme` go the same way. Tell the build that its browsers know the function, and the colours are left as written.

```js vite.config.js
import { defineConfig } from 'vite';

export default defineConfig({
	build: { cssTarget: ['chrome123', 'edge123', 'firefox120', 'safari17.5'] },
});
```

Nuxt and Astro take the same `build` line under `vite:` in their own config, and SvelteKit takes it in `vite.config.js`. Next reads a list in `package.json`.

```json package.json
"browserslist": ["chrome 123", "edge 123", "firefox 120", "safari 17.5"]
```

Those are the first versions that know `light-dark()`. A linked file needs none of this, because the build never sees it.

## With Tailwind

The two sit together in one stylesheet, with one line to say which goes first. [With Tailwind](/start/tailwind/) is the whole of it: the steps, a project to download that already runs, and every name.

```css app.css
@layer theme, sw, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/utilities.css" layer(utilities);
@import "./swarnil/system.css";
@import "./swarnil/tailwind.css";
```

::: example two nocode
<div><p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#with-tailwind">Read the rest</a></p><p class="sw-small"><b>sw-btn sw-btn-ink</b> The part</p></div>
<div><p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#with-tailwind" style="padding-inline: 2rem; border-radius: var(--sw-radius-2)">Read the rest</a></p><p class="sw-small"><b>sw-btn sw-btn-ink px-8 rounded-2</b> The part, with two utilities on it</p></div>
:::

Tailwind's own reset is not among those lines. The system has one of its own, and with both a few bare elements change. That stylesheet was built with Tailwind 4.3 and read back in a browser. This is what came out.

| Built | What came out |
| --- | --- |
| Every example and whole page on this site, against the system alone | Nothing moved, in light, in dark and on a phone |
| `class="sw-btn px-8"` | 32px of padding each side, where the part alone has 19px. The utility wins |
| The same, without the first line | 19px. The part wins, and no utility can change it |
| With Tailwind's reset as well | 29 places move by a pixel or two: a bare `<small>`, a bare `<code>`, a tick box with no class |
| `dark:underline` under `data-sw-theme="dark"` | Underlined, on a machine set to light |
| `@apply sw-btn` | The build stops: it cannot apply an unknown utility |
| `hover:sw-btn-ink`, `md:sw-btn-ink` | Nothing is written. A part's class takes no variant |

So keep each to its job. A part's class goes in the HTML, and a utility goes beside it for what lies between parts: a margin, a width, a change at a breakpoint. For something of your own that repeats, write a class from the tokens, as you would with no Tailwind at all.

```css
.price-row { display: flex; gap: var(--sw-space-4); padding-block: var(--sw-space-3); border-top: var(--sw-line-width) solid var(--sw-line); }
```

With Vite, Next or Nuxt the stylesheet passes through the build. Keep the system as a linked file and leave its import out of those lines, or set the browsers as above. [With Tailwind](/start/tailwind/#with-vite-next-or-nuxt) has both.

## What not to do

Do not wrap every class in a component. It adds a file, a set of options to learn and a name to keep in step, and what it writes is one class.

```jsx Not this
export function Button({ variant = 'plain', size = 'md', children, ...rest }) {
	return <button className={['sw-btn', variant === 'ink' && 'sw-btn-ink', size === 'sm' && 'sw-btn-sm'].filter(Boolean).join(' ')} {...rest}>{children}</button>;
}
```

```jsx This
<button className="sw-btn sw-btn-ink" type="button">Subscribe</button>
```

- **A part is its classes.** Write them where the element is. The page for each part is the list of what it takes.
- **Write a component when it has something to hold.** A card that is given a post, a row that is given a video, a form that sends. The component is yours and the classes inside it are the system's.
- **Do not copy the system's rules into your own styles.** Change a token or write one plain rule after it. See [Changing something](/start/use/#changing-something).

## The files

All of it is plain files at plain addresses. Save the ones you use into your own project.

| File | What it is |
| --- | --- |
| [/system.css](/system.css) | The whole system, readable |
| [/system.min.css](/system.min.css) | The same, small. The one to link |
| [/system.js](/system.js) | The optional script |
| [/tokens.css](/tokens.css) | Only the tokens, as custom properties |
| [/tailwind.css](/tailwind.css) | The tokens under Tailwind 4's names |
| [/components.json](/components.json) | Every part as data: its classes, the tokens it reads and its HTML |

[Use it](/start/use/) has the rest: one part at a time, the icons, and changing something.
