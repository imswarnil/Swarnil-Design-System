# Changelog

Every version of the Swarnil Design System, newest first. This file is written from `docs/start/changes.md` by `npm run release`; the same list, with pictures, is at https://design.imswarnil.com/start/changes/.

## 0.4.2

29 December 2026. On a phone.

### Added

- **The phone's menu is a whole section.** Give the panel of the [bar](https://design.imswarnil.com/components/bar/#on-a-phone-a-whole-section)'s menu the class `sw-bar-sheet` and it opens under the bar, as wide as the window and as tall as what it holds: search first, then every place, then what the bar asks for. A place with pages under it is a `sw-bar-group` that folds open, one level and no deeper. What is left of the page is dimmed and stays where it is, and the button becomes a cross.
- **A stage for adverts.** On [the advert's page](https://design.imswarnil.com/components/advert/#try-a-kind) each of the seven kinds can be seen at its size, empty or filled. Filled, the slot holds a stand-in the page draws, or a real advert where a site names an ad unit.
- **Pages at a phone's width, side by side.** The pages for [a course](https://design.imswarnil.com/patterns/course/#on-a-phone), [a series](https://design.imswarnil.com/patterns/series/#on-a-phone) and [the videos page](https://design.imswarnil.com/patterns/videos/#on-a-phone) now show themselves as a phone draws them, without a button to press.
- **`ads.txt`.** A site built from this repository says who may sell its advert space, from the account `site/site.json` names.

### Changed

- **Tabs beside the trail are one strip on a phone.** Under 40rem the tabs in `sw-topline` become a soft track as wide as the page, with a share of it each, and the one you are on stands on the page's own ground. They used to hang under the trail as loose words. Nothing changes in the markup.
- **A page starts closer to the bar.** A `<main>` that is a `sw-section` now has two rem above it, not four and a half, so the trail sits at the same height on a post, a video or a project as it does on a list. On a phone the ground behind a course or a series takes two rem above its first word, not three.
- **The navigation page no longer says "do not" to a menu that covers the page.** It said a short list was right and a section with a search field was wrong. A site with more places than fit a short list is better served by the section, so the rule is now: a whole section, one level of folds, never a drawer from the side with folds inside folds.
- **Without `sw-bar-sheet` the menu is the short list it was.** Nothing that is already built changes.

## 0.4.1

29 December 2026. Nil, the line figure, real adverts, and Tailwind.

### Added

- **A drawn character.** [Nil, the line figure](https://design.imswarnil.com/components/nil/) is a small person of one empty circle and a few lines, for a page or a section that has little else to show. It has no face. The lean of the body, where the head sits, the arms and at most one small mark say the feeling.
- **Thirty-six feelings, each a class.** `sw-nil-hello`, `sw-nil-happy`, `sw-nil-tired`, `sw-nil-gaveup` and the rest sit beside `sw-nil` on one drawing that never changes. Swap the class and the figure moves from one feeling into the next.
- **Each feeling does one thing.** `sw-nil-live` plays it on a loop: Hello waves, Tired nods off and jolts awake, Determined pushes and slips, Waiting taps a foot. With less motion asked for it stands still.
- **Room round every line.** No line of the figure touches or crosses another except at a joint, and a hand keeps clear of the head, the body and the other hand.
- **An advert slot that can be filled.** Give [an advert](https://design.imswarnil.com/components/advert/#a-real-advert) the number of a Google AdSense ad unit with `data-sw-ad`, and name the account once in the head, and the script fills it: only when the slot is near the window, never on your own machine, never in a frame, and without moving anything.
- **A page for Tailwind.** [With Tailwind](https://design.imswarnil.com/start/tailwind/) has the steps one at a time, the lines for Vite, Next and Nuxt, every name the bridge gives, and what was built and measured.
- **A project that already runs.** [One file to download](https://design.imswarnil.com/download/swarnil-tailwind-starter.zip): Tailwind 4, the system's files in place, and a page made of parts and utilities. `npm install`, then `npm run dev`.

### Changed

- **The label over an advert is "Advertisements".** It was "Advert". Google AdSense allows two labels over its adverts, "Advertisements" and "Sponsored links", and a slot that may hold a real one has to carry one of them.
- **Rule 8 has one exception.** Nothing goes round for ever except a loader, and now the line figure doing the one thing its feeling does. It is the only loop in the system for a thing that is not waiting, working or live.
- **An empty page may hold the figure where its tile was.** `sw-empty` spaces it as it spaces the tile. A list with nothing in it keeps its icon, and a thing that went wrong inside a page is still a note.
- **The short page for a wrong address shows the figure**, shrugging, in [States](https://design.imswarnil.com/patterns/states/). The long one, [Page not found](https://design.imswarnil.com/patterns/not-found/), has enough to show and keeps no drawing.
- **The lines to paste for Tailwind leave its reset out.** They were `@import "tailwindcss";` with the layer `base` in the first line. They are now Tailwind's theme and its utilities, and the system's own reset does the rest. With both resets, 29 places on this site moved by a pixel or two (a bare `<small>`, a bare `<code>`, a tick box with no class). With the new lines nothing moves. The old lines still work, and [the page](https://design.imswarnil.com/start/tailwind/#what-was-measured) keeps them for a project that needs Tailwind's reset.
- **Nothing in the system was changed to make Tailwind work.** No class, no token and no rule.

### Fixed

- **A page read as Markdown lost the words after a one-line block.** The copy of a page that an AI tool reads stopped at a line such as `::: icons` and began again at the next closing line. The Icons page had lost three of its sections.

## 0.4.0

29 December 2026. More to a video, more that moves, and versions that are kept.

### Added

- **Thumbnails in three layers.** A word may stand in a [thumbnail](https://design.imswarnil.com/video/thumbnails/), behind its subject, with the subject cut out in front of it: `sw-v-thumb-pic`, `sw-v-thumb-word`, `sw-v-thumb-cut`. A box, a split and a half, three plain grounds, and numbers that place the word (`--sw-v-thumb-x`, `-y`, `-size`).
- **Asks as whole scenes.** A white or ink frame with one thing asked in the middle of it: an icon that opens into its word (`sw-v-ask-morph`), three of them in a row (`sw-v-ask-row`), a line being written, a press, an address, a picture. See [asks](https://design.imswarnil.com/video/asks/).
- **Ten stings and a fast opener.** [Stings](https://design.imswarnil.com/video/stings/) have a page of their own: `sw-v-sting-build`, `-pop`, `-draw`, `-typed`, `-cut`, `-wipe`, `-shutter`, `-turn`, `-leave`, and `sw-v-sting-open` on the square. [The opener](https://design.imswarnil.com/video/opener/) is two or three seconds of hard cuts that end on the title or the mark (`sw-v-open`, four kinds).
- **Twelve pop-ups.** [Small things that stand beside a person talking](https://design.imswarnil.com/video/pop-ups/): a note, a link, a correction, a word and what it means, a shortcut, a figure, a quote, a name, a chapter, a step, an alert and a choice (`sw-v-pop`).
- **Eleven cards and a deck.** [Titles and cards](https://design.imswarnil.com/video/titles/) grew to eleven, each with an entrance of its own. [Slides](https://design.imswarnil.com/video/slides/) are a talk or a lesson in the frame: fourteen kinds of `sw-v-slide`, and a `sw-v-deck` that is stepped through with the keys.
- **Live, as twenty-one scenes** on one skeleton: a countdown the stylesheet counts, a poll, an agenda, a comments column, a small camera for any corner, and two to four cameras as tiles (`sw-v-live-split`). See [live](https://design.imswarnil.com/video/live/).
- **Effects.** [What is done to a picture after it is shot](https://design.imswarnil.com/video/effects/): grain, a darker edge, the bars of a wider shape, a light on one part, a punch in, a bump, a focus pull, a still, and four for a joke (`sw-v-fx`).
- **Framing.** Six guides to lay over a frame, a crop for the ground in two numbers, and one line round a picture (`sw-v-border`). See [framing](https://design.imswarnil.com/video/framing/).
- **Opening a page.** Put `data-sw-shared="picture"` and `data-sw-shared="title"` inside a link and on the page it opens, and the two travel from the one to the other. See [pages](https://design.imswarnil.com/motion/pages/).
- **With the scroll.** `sw-with-scroll` beside any entrance makes it follow the scroll while the thing comes into the window, where the browser can.
- **Letters.** A line that moves [letter by letter](https://design.imswarnil.com/motion/type/): `sw-type` with `data-sw-type`, ten ways in (`sw-type-rise`, `-drop`, `-turn`, `-focus`, `-scatter`, `-typed`, `-spread`, `-roll`, `-flip`, `-stamp`), each with its own way out, four loops, and in `sw-type-scatter` no two letters move alike.
- **Drawn by hand.** [A heading written by a pen](https://design.imswarnil.com/motion/sketch/): `sw-sketch` with `data-sw-sketch` draws each letter as an outline and brings the ink up under it. Three lines a pen would add (`sw-sketch-under`, `-ring`, `-box`) and a line that boils (`sw-boil`).
- **Icons and pictures that move.** [Icons](https://design.imswarnil.com/motion/icons/) have five ways in of their own (`sw-in-land`, `-turn`, `-drop`, `-grow`, `-stamp`), eleven loops that say a thing is waiting, working or live (`sw-loop-*`), and four changes for an icon that is a button's state (`sw-on-swap`, `-fill`, `-tick`, `-turn`). [Pictures](https://design.imswarnil.com/motion/pictures/) have six ways in (`sw-in-develop`, `-settle`, `-slit`, `-focus`, `-lift`, `-sheet`) and four loops for a still (`sw-loop-drift`, `-breathe`, `-stack`, `-depth`).
- **Moving things.** When something changes place it is seen to go there: [one helper](https://design.imswarnil.com/motion/moving/), `SwarnilSystem.move()`, slides what stays, fades what goes and what arrives, and lifts what is in the hand. A lesson in an [outline](https://design.imswarnil.com/components/outline/), a card on a [board](https://design.imswarnil.com/components/board/) and a list that is [narrowed](https://design.imswarnil.com/components/filter/) all use it, and `data-sw-move` on a button moves a thing with no script of your own.
- **A sixth curve.** `--sw-ease-spring` goes past, comes back, and settles, the way a thing on a spring does. It is for something playful landing (a sticker, a like, a letter) and has a class, `sw-ease-spring`. See [curves and lengths](https://design.imswarnil.com/motion/timing/).
- **A centred ask.** [`sw-cta`](https://design.imswarnil.com/components/cta/): a band of a page that asks for one thing, with everything in it centred, on white, on the soft grey or as an island in ink. A form's answered line and a button that toggles are attributes (`data-sw-then`, `data-sw-press`).
- **An episode.** [The page of one episode](https://design.imswarnil.com/patterns/episode/) of a series: the run beside the player with what has been watched ticked, one bar that says what comes next (`sw-episode`), and a countdown to it that can be stopped.
- **More for a sidebar.** Seventeen more kinds of [widget](https://design.imswarnil.com/components/widget/): the latest video, what is coming this week, a quote, a download, a small chart, and a poll (`sw-poll`).
- **Versions that are kept.** Every version stays at an address of its own, [`/v/0.4.0/`](https://design.imswarnil.com/start/use/#one-version-kept), with its stylesheet, its script, a check sum for each and a zip. `/version.json` says which is the newest, and the changes are in the footer of every page and in `CHANGELOG.md`.

### Changed

- **The name in the mark is set in the face the titles are set in.** `--sw-stretch-mark` is `100%` (it was `125%`), so the name and a heading are one face at one width.
- **In the library a file is picked by its border.** A ring of ink says it is picked and no tick box shows; the box is still there for the keyboard and for a form. Shift picks a run and Ctrl or Cmd with A picks all; there are three sizes of tile (`sw-library-sm`, `sw-library-lg`), a panel for one file looked at closely (`sw-library-detail`), a state for files dropped on the page, and a list with no column of boxes. See [library](https://design.imswarnil.com/components/library/).
- **A filter can search** (`data-sw-filter-find`) and take radios, and tells a script what it left showing (`sw-filter`). **A note on a board can be carried** by a handle (`sw-board-grip`).
- **A page that joins in when it is opened** asks for the script in its head with `defer blocking="render"`, so that it has run before the first frame is drawn. Anywhere else `defer` is still enough.
- **On the video page** the ask to subscribe is a centred band at the end, and the letter beside a post is one line.
- **"Mark and sting" is now [the mark](https://design.imswarnil.com/video/mark/)**, and "A series and an episode" is two pages.
- The word Live has a short line beside it that breathes while the stream is on.

### Renamed

- **The keyframes `sw-v-open`** are now `sw-v-sting-open`. The class `sw-v-open` is the opener.
- **Two demo addresses.** `/demos/patterns-series-an-episode/` is now `/demos/patterns-episode-an-episode/`, and `/demos/patterns-series-an-episode-wide/` is now `/demos/patterns-episode-an-episode-wide/`.

## 0.3.0

29 December 2026. The tools behind a site, more to a video, and the system from inside a framework.

### Added

- **The app frame.** [`sw-app`](https://design.imswarnil.com/components/app/) is the frame of a tool you work in: sections down the left that fold to their icons, a bar that says where you are, the work, and a panel that can be put away. Two tick boxes hold its state, so it needs no script, and in a narrow window the sections and the panel are drawers. Two tokens came with it, `--sw-side` and `--sw-side-slim`.
- **Seven screens built on it.** [An admin console](https://design.imswarnil.com/patterns/admin/) with members and settings, [a dashboard](https://design.imswarnil.com/patterns/dashboard/), [writing a post](https://design.imswarnil.com/patterns/writing-a-post/), [a media library](https://design.imswarnil.com/patterns/media-library/), [a chat with an assistant](https://design.imswarnil.com/patterns/chat/), [building a course](https://design.imswarnil.com/patterns/course-builder/) and [your account](https://design.imswarnil.com/patterns/account/).
- **Parts for those screens.** An [editor](https://design.imswarnil.com/components/editor/) (`sw-editor`: a bar of tools and a page of fields, a frame for an engine and not an engine), a [library](https://design.imswarnil.com/components/library/) of files that are picked by tick box (`sw-library`), a [chat](https://design.imswarnil.com/components/chat/) (`sw-chat`) and an [outline](https://design.imswarnil.com/components/outline/) whose rows are dragged or moved from the keyboard (`sw-outline`).
- **Charts.** Six forms in ink and grey: bars, columns (`sw-cols`), a line with its second line dashed and each line named at its end, a spark, parts of a whole as one cut bar (`sw-whole`) and a grid of squares (`sw-heat`). See [chart](https://design.imswarnil.com/components/chart/). A [stat](https://design.imswarnil.com/components/stat/) can say which way it moved and carry a spark, and a [table](https://design.imswarnil.com/components/table/) can be worked: sorted, searched, ticked and paged (`sw-table-work`).
- **Two more whole pages for a site.** [A tag's page](https://design.imswarnil.com/patterns/tag/) (`sw-topic`) and [page not found](https://design.imswarnil.com/patterns/not-found/) (`sw-lost`).
- **Four smaller parts.** A [filter](https://design.imswarnil.com/components/filter/) that narrows and sorts a list (`sw-filter`), a [shelf](https://design.imswarnil.com/components/shelf/) for a group of things with one picture (`sw-shelf`), a [cloud](https://design.imswarnil.com/components/cloud/) of words at four weights (`sw-cloud`) and a [certificate](https://design.imswarnil.com/components/cert/) (`sw-cert`).
- **More of the parts there were.** A [board](https://design.imswarnil.com/components/board/) that is held and dragged, zoomed and opened to the full screen. Cards level across a row with a line of facts (`sw-card-level`, `sw-card-facts`), rows three to a line (`sw-rows-3`), a carousel with its pictures underneath (`sw-carousel-thumbs`), a wide cut of the watch page (`sw-watch-wide`), an episode that is not out yet (`sw-run-soon`), units that fold beside a lesson (`sw-unit-fold`), a drop area as one strip (`sw-upload-slim`), and five more papers for a [ground](https://design.imswarnil.com/components/ground/).
- **A fifth curve.** `--sw-ease-over` goes a little past where it lands and comes back. It is for one small thing landing (a tick, a square, a count) and has a family of its own, `sw-in-pop`. See [curves and lengths](https://design.imswarnil.com/motion/timing/).
- **Once.** Four movements that play one time when something changed: `sw-once-nudge`, `-pulse`, `-shake`, `-count`. See [once](https://design.imswarnil.com/motion/once/).
- **A line that draws itself.** `sw-in-draw` and `sw-out-draw` on an `<svg>`, a group or one line, and on any icon out of `/icons.svg`. See [drawing a line](https://design.imswarnil.com/motion/drawing/).
- **Asks, on video.** [Like, share, subscribe, comment, the next one, another place](https://design.imswarnil.com/video/asks/): six shapes of `sw-v-ask`, each with its own build, low on the right where a lower third never stands.
- **A look for every picture.** [Four looks](https://design.imswarnil.com/video/grade/) as numbers: a class for a page (`sw-grade-warm`) and a file for an editor (`/luts/swarnil-warm.cube`), made from the same numbers.
- **Backgrounds for a frame.** [Seven papers and three slow loops](https://design.imswarnil.com/video/backgrounds/) that close without a seam (`sw-v-back`).
- **More to the rest of a video.** A lower third for a second speaker, a place or a date, and a guest; frames for a square and a four by five cut; five more [transitions](https://design.imswarnil.com/video/transitions/); an [end screen](https://design.imswarnil.com/video/end-screens/) with the next video large; a crop for a [thumbnail](https://design.imswarnil.com/video/thumbnails/).
- **With a framework.** [One page](https://design.imswarnil.com/start/frameworks/) for React and Next, Vue and Nuxt, Svelte and SvelteKit, and Astro, each built and run. Every example on this site now has a React view beside its HTML, and `SwarnilSystem.scan()` is the one call after markup arrives late.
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

- **The build.** An eighth way to arrive. `sw-in-build` opens a bar from one side and then brings in what it holds, and `sw-out-build` takes it apart the other way round. It was made for the [lower third](https://design.imswarnil.com/video/lower-thirds/) and it works on any bar: see [entrances](https://design.imswarnil.com/motion/entrances/).
- **Eleven more whole pages.** [The videos page](https://design.imswarnil.com/patterns/videos/), [a series and an episode](https://design.imswarnil.com/patterns/series/), [a schedule](https://design.imswarnil.com/patterns/schedule/), [answers](https://design.imswarnil.com/patterns/answers/), [a Now page](https://design.imswarnil.com/patterns/now/), [prompts and snippets](https://design.imswarnil.com/patterns/prompts/), [all the projects](https://design.imswarnil.com/patterns/portfolio/), [a shop and a product](https://design.imswarnil.com/patterns/shop/), [things I use](https://design.imswarnil.com/patterns/uses/), [the author's page](https://design.imswarnil.com/patterns/about/) and [membership](https://design.imswarnil.com/patterns/membership/). The [home page](https://design.imswarnil.com/patterns/home/) now comes in three orders.
- **Seven parts.** [Ground](https://design.imswarnil.com/components/ground/), [follow](https://design.imswarnil.com/components/follow/) with its row of pictures, [question and answer](https://design.imswarnil.com/components/qa/), [now](https://design.imswarnil.com/components/now/), [shop](https://design.imswarnil.com/components/shop/) with a price, [prompt](https://design.imswarnil.com/components/prompt/) and [plan](https://design.imswarnil.com/components/plan/).
- **More of the parts there were.** Numbered episodes (`sw-eps`, `sw-run`), a countdown and "most weeks" on the [agenda](https://design.imswarnil.com/components/agenda/), an author and a ranked list in a [widget](https://design.imswarnil.com/components/widget/), a lead form of the [card](https://design.imswarnil.com/components/card/) (`sw-card-lead`), lessons in units, the letters page, a trip's stops on one line, and a "Work with me" row on the resume.
- **Making a video.** Three pages on the part that comes before any graphic: [a video, start to finish](https://design.imswarnil.com/video/making/), [framing](https://design.imswarnil.com/video/framing/) and [light and the room](https://design.imswarnil.com/video/light/).
- **In the documentation.** Every page opens on the thing itself, and every section page is a grid of the things themselves, running. A page can label the pieces of a part with numbered pins, draw a timeline, let you try an entrance and copy its classes, and hold a drawing where a drawing explains: there are 143 of them, most of them the picture half of a do and a do not. An example that moves plays when you scroll to it.

### Changed

- A section with a hairline keeps its room under the line when it follows another section.
- The bar marks "More" when the page you are on is inside it.
- A bare `<hr>` draws its hairline inside a grid or a flex box, where it used to collapse to nothing.
- A list with a class of its own inside `sw-prose` (rows, steps, a gallery) no longer takes the bullets and the indent of running text.
- The frame of a [board](https://design.imswarnil.com/components/board/) no longer grows as wide as all of its notes when it sits in a grid.
- A topic bar, a comments window and a camera mat on a [live](https://design.imswarnil.com/video/live/) frame open with a round leading edge when they are built.

### Renamed

- Nothing.

## 0.1.0

28 December 2026. The first version: the look of imswarnil.com, written down.

### Added

- **Foundations.** Seven greys in a light and a dark set, the reader's own typeface, nine distances, three corners, five lengths of time and four curves, as [tokens](https://design.imswarnil.com/foundations/tokens/) in CSS, JSON and a Tailwind bridge.
- **Components.** The parts a page is built from, each one stylesheet and one page: what you press, what you fill in, what answers back, how you get around, how things are shown, pictures and video, and the furniture of a page.
- **Patterns.** [Twelve page shapes](https://design.imswarnil.com/patterns/page-shapes/), each built whole from the parts, and the jobs that come up on every site: forms, sidebars, navigation, adverts, the empty and loading states.
- **Motion.** [Entrances and exits](https://design.imswarnil.com/motion/entrances/) written as a family and a side, sequences, states, and what a reader who asked for less motion gets.
- **On video.** The same look in a frame: [lower thirds](https://design.imswarnil.com/video/lower-thirds/), titles, captions, transitions, end screens, thumbnails and the pieces of a live stream.
- **For AI.** [One rule sheet](https://design.imswarnil.com/ai/rules/), every page as Markdown, the tokens as data, a checker and an MCP server.

### Not in it yet

- A map. The dotted map on the site is drawn by the site, not by the system.
- A date picker and a combo box. The browser's own are used until there is a reason not to.
- Packages for a framework. The system is plain CSS and one small script, and that is the whole of it.
