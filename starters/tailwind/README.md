# Tailwind and the Swarnil Design System, ready to run

A small project in which the two work together. The system's parts are used as they ship
(`sw-btn`, `sw-card`, `sw-bar`); Tailwind's utilities do what lies between them (a grid, a margin, a
change at a width), and they read the system's own values (`gap-sw-5`, `text-ink-2`, `rounded-3`).

```bash
npm install     # Tailwind 4 and its command line, nothing else
npm run dev     # builds the stylesheet on every save and serves http://localhost:4900
npm run build   # writes public/app.css once, made small
```

## What is here

| File | What it is |
| --- | --- |
| `src/app.css` | The stylesheet Tailwind builds. Six lines join the two: leave them in that order |
| `src/swarnil/system.css` | The design system, as it ships |
| `src/swarnil/tailwind.css` | The bridge: the system's tokens under Tailwind's names |
| `public/index.html` | A page made of both. Start here |
| `public/system.js` | The system's script: menus, the theme switch, things that move |
| `public/icons.svg` | Every icon, asked for by name |
| `dev.mjs` | The small server behind `npm run dev` |

## Three things to know

- **A part's class goes in the HTML, a utility goes beside it.** `class="sw-btn sw-btn-ink px-8"`.
  A part is not a utility: `@apply sw-btn` stops the build and `md:sw-btn` writes nothing.
- **Colours follow light and dark by themselves.** `bg-soft` and `text-ink` are the system's greys and
  turn over with the theme. Tailwind's own palette is cleared: there is no `bg-blue-500`.
- **A bare number is Tailwind's, `sw-` is the system's.** `p-4` is 1rem as anywhere; `p-sw-4` is the
  system's fourth distance.

Every name, and the same for Vite, Next and Nuxt: https://design.imswarnil.com/start/tailwind/

To move to a newer version of the system, replace the four files that came from it
(`src/swarnil/system.css`, `src/swarnil/tailwind.css`, `public/system.js`, `public/icons.svg`).
