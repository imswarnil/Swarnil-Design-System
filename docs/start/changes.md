---
title: What changed
summary: Each version, what it added and what it took away.
order: 50
icon: history
---

## How versions work

The number is in `package.json` and nowhere else. The first page, the stylesheet's first line and the rule sheet all read it from there.

- **Before 1.0** a class or a token may still be renamed. When one is, it is listed here under "Renamed", with the old name beside the new one.
- **From 1.0** a name that has shipped is kept. A new part can arrive in any version. A part only goes away in a version whose first number changes, and it is listed here two versions before it does.

The [checker](/ai/check/) knows the current names, so running it after an update finds every place a page still uses an old one.

## 0.1.0

28 December 2026. The first version: the look of imswarnil.com, written down.

### Added

- **Foundations.** Seven greys in a light and a dark set, the reader's own typeface, nine distances, three corners, five lengths of time and four curves, as [tokens](/foundations/tokens/) in CSS, JSON and a Tailwind bridge.
- **Components.** The parts a page is built from, each one stylesheet and one page: what you press, what you fill in, what answers back, how you get around, how things are shown, pictures and video, and the furniture of a page.
- **Patterns.** [Twelve page shapes](/patterns/page-shapes/), each built whole from the parts, and the jobs that come up on every site: forms, sidebars, navigation, adverts, the empty and loading states.
- **Motion.** [Entrances and exits](/motion/entrances/) written as a family and a side, sequences, states, and what a reader who asked for less motion gets.
- **On video.** The same look in a frame: [lower thirds](/video/lower-thirds/), titles, captions, transitions, end screens, thumbnails and the pieces of a live stream.
- **For AI.** [One rule sheet](/ai/rules/), every page as Markdown, the tokens as data, a checker and an MCP server.

### Not in it yet

- A map. The dotted map on the site is drawn by the site, not by the system.
- A date picker and a combo box. The browser's own are used until there is a reason not to.
- Packages for a framework. The system is plain CSS and one small script, and that is the whole of it.
