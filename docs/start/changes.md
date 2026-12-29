---
title: What changed
summary: Each version, what it added and what it took away.
order: 50
icon: history
---

::: example column nocode
<ol class="sw-timeline">
<li><div class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">0.3.0 · 29 December 2026</span><span class="sw-timeline-head"><span class="sw-timeline-name">The tools behind a site, and more to a video</span><span class="sw-timeline-at">An app frame and seven screens built on it, charts, asks and a look for video, a fifth curve, and the system from React, Vue, Svelte, Astro and Tailwind.</span></span></div></li>
<li><div class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">0.2.0 · 28 December 2026</span><span class="sw-timeline-head"><span class="sw-timeline-name">More kinds of page, and a documentation that shows</span><span class="sw-timeline-at">Eleven whole pages, seven parts, a build for the lower third, three pages on making a video.</span></span></div></li>
<li><div class="sw-timeline-row"><span class="sw-timeline-mark"></span><span class="sw-timeline-when">0.1.0 · 28 December 2026</span><span class="sw-timeline-head"><span class="sw-timeline-name">The first version</span><span class="sw-timeline-at">The look of imswarnil.com, written down.</span></span></div></li>
</ol>
:::

## How versions work

The number is in `package.json` and nowhere else. The first page, the stylesheet's first line and the rule sheet all read it from there.

- **Before 1.0** a class or a token may still be renamed. When one is, it is listed here under "Renamed", with the old name beside the new one.
- **From 1.0** a name that has shipped is kept. A new part can arrive in any version. A part only goes away in a version whose first number changes, and it is listed here two versions before it does.

The [checker](/ai/check/) knows the current names, so running it after an update finds every place a page still uses an old one.

## 0.3.0

29 December 2026. The tools behind a site, more to a video, and the system from inside a framework.

### Added

- **The app frame.** [`sw-app`](/components/app/) is the frame of a tool you work in: sections down the left that fold to their icons, a bar that says where you are, the work, and a panel that can be put away. Two tick boxes hold its state, so it needs no script, and in a narrow window the sections and the panel are drawers. Two tokens came with it, `--sw-side` and `--sw-side-slim`.
- **Seven screens built on it.** [An admin console](/patterns/admin/) with members and settings, [a dashboard](/patterns/dashboard/), [writing a post](/patterns/writing-a-post/), [a media library](/patterns/media-library/), [a chat with an assistant](/patterns/chat/), [building a course](/patterns/course-builder/) and [your account](/patterns/account/).
- **Parts for those screens.** An [editor](/components/editor/) (`sw-editor`: a bar of tools and a page of fields, a frame for an engine and not an engine), a [library](/components/library/) of files that are picked by tick box (`sw-library`), a [chat](/components/chat/) (`sw-chat`) and an [outline](/components/outline/) whose rows are dragged or moved from the keyboard (`sw-outline`).
- **Charts.** Six forms in ink and grey: bars, columns (`sw-cols`), a line with its second line dashed and each line named at its end, a spark, parts of a whole as one cut bar (`sw-whole`) and a grid of squares (`sw-heat`). See [chart](/components/chart/). A [stat](/components/stat/) can say which way it moved and carry a spark, and a [table](/components/table/) can be worked: sorted, searched, ticked and paged (`sw-table-work`).
- **Two more whole pages for a site.** [A tag's page](/patterns/tag/) (`sw-topic`) and [page not found](/patterns/not-found/) (`sw-lost`).
- **Four smaller parts.** A [filter](/components/filter/) that narrows and sorts a list (`sw-filter`), a [shelf](/components/shelf/) for a group of things with one picture (`sw-shelf`), a [cloud](/components/cloud/) of words at four weights (`sw-cloud`) and a [certificate](/components/cert/) (`sw-cert`).
- **More of the parts there were.** A [board](/components/board/) that is held and dragged, zoomed and opened to the full screen. Cards level across a row with a line of facts (`sw-card-level`, `sw-card-facts`), rows three to a line (`sw-rows-3`), a carousel with its pictures underneath (`sw-carousel-thumbs`), a wide cut of the watch page (`sw-watch-wide`), an episode that is not out yet (`sw-run-soon`), units that fold beside a lesson (`sw-unit-fold`), a drop area as one strip (`sw-upload-slim`), and five more papers for a [ground](/components/ground/).
- **A fifth curve.** `--sw-ease-over` goes a little past where it lands and comes back. It is for one small thing landing (a tick, a square, a count) and has a family of its own, `sw-in-pop`. See [curves and lengths](/motion/timing/).
- **Once.** Four movements that play one time when something changed: `sw-once-nudge`, `-pulse`, `-shake`, `-count`. See [once](/motion/once/).
- **A line that draws itself.** `sw-in-draw` and `sw-out-draw` on an `<svg>`, a group or one line, and on any icon out of `/icons.svg`. See [drawing a line](/motion/drawing/).
- **Asks, on video.** [Like, share, subscribe, comment, the next one, another place](/video/asks/): six shapes of `sw-v-ask`, each with its own build, low on the right where a lower third never stands.
- **A look for every picture.** [Four looks](/video/grade/) as numbers: a class for a page (`sw-grade-warm`) and a file for an editor (`/luts/swarnil-warm.cube`), made from the same numbers.
- **Backgrounds for a frame.** [Seven papers and three slow loops](/video/backgrounds/) that close without a seam (`sw-v-back`).
- **More to the rest of a video.** A lower third for a second speaker, a place or a date, and a guest; frames for a square and a four by five cut; five more [transitions](/video/transitions/); an [end screen](/video/end-screens/) with the next video large; a crop for a [thumbnail](/video/thumbnails/).
- **With a framework.** [One page](/start/frameworks/) for React and Next, Vue and Nuxt, Svelte and SvelteKit, and Astro, each built and run. Every example on this site now has a React view beside its HTML, and `SwarnilSystem.scan()` is the one call after markup arrives late.
- **Eighteen icons**, for an editor, a library and a board. There are 196.

### Changed

- **Buttons and fields are a little shorter.** `--sw-control` is 40 pixels (it was 42) and `--sw-control-sm` is 32 (it was 34).
- **On video the square holds the owner's portrait**, cropped by three numbers on the frame (`sw-v-face`). The letter is what stands there until the picture loads. The mark of a website is unchanged.
- **A lower third stands where the situation puts it.** It is still one bar and one style, and still never centred under the person it names.
- **In a list of lessons the kind and the lock are icons** with a name and a tooltip, and a long name keeps to one line with the whole of it in a tooltip.
- A product page and a course page no longer set two columns of running text side by side.
- The projects page and the wide episode use the width of the window.
- A menu opened inside a row lies over the rows after it.
- Every script is safe to import where there is no window.

### Renamed

- **The Tailwind bridge.** `bg-bg` is now `bg-page`. The system's steps carry `sw-`, so that a bare number keeps Tailwind's own meaning: `p-5` was the system's fifth step and is now `p-sw-5`, and `duration-2` is now `duration-sw-2`. The bridge also gained weights, leading, tracking, the control sizes, the layers, six breakpoints and `dark:`.
- **A line's points.** `.sw-plot-points > li` no longer takes `--x`: the points share the width. Each takes `--y`, and `--y2` for a second line.

## 0.2.0

28 December 2026. More kinds of page, a build for the lower third, and a documentation that shows a thing before it describes it.

### Added

- **The build.** An eighth way to arrive. `sw-in-build` opens a bar from one side and then brings in what it holds, and `sw-out-build` takes it apart the other way round. It was made for the [lower third](/video/lower-thirds/) and it works on any bar: see [entrances](/motion/entrances/).
- **Eleven more whole pages.** [The videos page](/patterns/videos/), [a series and an episode](/patterns/series/), [a schedule](/patterns/schedule/), [answers](/patterns/answers/), [a Now page](/patterns/now/), [prompts and snippets](/patterns/prompts/), [all the projects](/patterns/portfolio/), [a shop and a product](/patterns/shop/), [things I use](/patterns/uses/), [the author's page](/patterns/about/) and [membership](/patterns/membership/). The [home page](/patterns/home/) now comes in three orders.
- **Seven parts.** [Ground](/components/ground/), [follow](/components/follow/) with its row of pictures, [question and answer](/components/qa/), [now](/components/now/), [shop](/components/shop/) with a price, [prompt](/components/prompt/) and [plan](/components/plan/).
- **More of the parts there were.** Numbered episodes (`sw-eps`, `sw-run`), a countdown and "most weeks" on the [agenda](/components/agenda/), an author and a ranked list in a [widget](/components/widget/), a lead form of the [card](/components/card/) (`sw-card-lead`), lessons in units, the letters page, a trip's stops on one line, and a "Work with me" row on the resume.
- **Making a video.** Three pages on the part that comes before any graphic: [a video, start to finish](/video/making/), [framing](/video/framing/) and [light and the room](/video/light/).
- **In the documentation.** Every page opens on the thing itself, and every section page is a grid of the things themselves, running. A page can label the pieces of a part with numbered pins, draw a timeline, let you try an entrance and copy its classes, and hold a drawing where a drawing explains: there are 143 of them, most of them the picture half of a do and a do not. An example that moves plays when you scroll to it.

### Changed

- A section with a hairline keeps its room under the line when it follows another section.
- The bar marks "More" when the page you are on is inside it.
- A bare `<hr>` draws its hairline inside a grid or a flex box, where it used to collapse to nothing.
- A list with a class of its own inside `sw-prose` (rows, steps, a gallery) no longer takes the bullets and the indent of running text.
- The frame of a [board](/components/board/) no longer grows as wide as all of its notes when it sits in a grid.
- A topic bar, a comments window and a camera mat on a [live](/video/live/) frame open with a round leading edge when they are built.

### Renamed

- Nothing.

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
