# Working in this repository

This is the Swarnil Design System: one stylesheet, its documentation, and the tools that hold both to the rules. This file is for an agent changing the repository itself. To build a page WITH the system, read `docs/ai/rules.md` instead; it is the file the site serves as `/rules.md`.

Read `README.md` for the folder map and `docs/ai/adding.md` for how a part is added. Then keep to what follows.

## The rules in brief

1. Seven greys, no eighth colour. No accent, no brand colour, no colour for a state.
2. The reader's own typeface. No font file, no font named in CSS, no font service.
3. Rows before boxes. No card with an outline and a shadow.
4. One ink button in a view.
5. An icon says what a thing is. Never decoration.
6. Nothing over a photograph, except white words on a darkened edge when that is the point of the block.
7. Every colour, size, distance, corner, time, curve and z-index is a token.
8. Motion is small, and every animation is inside `@media (prefers-reduced-motion: no-preference)`.
9. Plain words, sentence case. The banned words are in "Words" below.
10. Real HTML elements, a visible focus ring, and no sideways scroll at 390 pixels.

## Names

- A class is `sw-<part>`, then `sw-<part>-<piece or variant>`. Never a third word.
- A custom property is `--sw-<name>`. A token lives in `tokens/tokens.json` and nowhere else.
- Anything that belongs only to the documentation site is `ds-` and lives in `site/`.
- State is an attribute: `disabled`, `open`, `aria-current`, `aria-pressed`, `aria-selected`, `aria-invalid`. Not a class.
- Before adding a class, check the name is free: `grep -rn '\.sw-<name>\b' src`.

## Where things go

| To change | Edit |
| --- | --- |
| A value | `tokens/tokens.json`. The build writes `tokens.css`, `tokens.json`, `tailwind.css` and every table in the docs from it. |
| A part | `src/components/<name>.css`, inside `@layer sw.parts`. One file for each part. |
| A part for a video frame | `src/video/<name>.css`, inside `@layer sw.video`. |
| A feeling of the line figure (Nil) | `site/nil.mjs`, the one list: for each feeling the turn of every joint, at most one mark, and the steps of its loop. `node site/nil.mjs --write` puts them into `src/components/nil.css` between two marked lines; never edit those by hand. The drawing itself never changes. `docs/components/nil.md` is its page and its rules. `test/nil.test.mjs` reads every feeling. |
| The page itself, or layout | `src/base.css`, `src/layout.css`. Rarely. |
| Motion | `src/motion.css` holds the entrances, the exits and what opens a page. More motion is a file to a family in `src/motion/` (letters, text drawn by hand, icons, pictures, the spring as a class), each inside `@layer sw.motion` and joined straight after `motion.css`. |
| Behaviour | `src/js/`. Every part must work without it. A file starts `if (typeof window === 'undefined' \|\| window.__swName) return;`, listens on the document, and hangs its set-up on `SwarnilSystem` as a function that takes nothing: `SwarnilSystem.scan()` calls every one of those. |
| A look for pictures and video | `site/grade.mjs`. The classes in `src/video/grade.css` and the files in `dist/luts/` are written from its numbers; a test fails if the stylesheet drifts from them. |
| The React view of an example | `site/jsx.mjs` writes it from the HTML; `test/jsx.test.mjs` holds it. Nothing is authored twice. |
| A page of the docs | `docs/<section>/<page>.md`. A part's page has `css: <name>` at its head. |
| What a tool is told | `docs/ai/rules.md`. Keep it under 260 lines when built; a test holds that. |
| The docs' own look | `site/site.css`, `site/css/`. Never put `ds-` rules in `src/`. |
| The first page | `site/home.mjs`, `site/css/home.css`. Its parts are taken from the docs pages by position, so it cannot drift from them. |
| How the site is built | `site/build.mjs` and the modules beside it. |
| How it sits with Tailwind | The lines a project pastes are `TAILWIND` in `site/tokens.mjs`, and `tailwind.css` is written beside them: Tailwind's theme and utilities, never its reset (the system's `base.css` is the reset, and with both a few bare elements move). The page is `docs/start/tailwind.md`. `starters/tailwind/` is a small project the build zips with its own `system.css`, `tailwind.css`, `system.js` and `icons.svg` as `/download/swarnil-tailwind-starter.zip`; it is the only place a `package.json` names a dependency, and nothing of it is installed here. Nothing in `src/` changes for Tailwind. |
| A rule a machine can check | `tools/check.mjs`, with a failing and a passing line in `test/check.test.mjs` and on `docs/ai/check.md`. |

A new part is not done until it has a stylesheet, a page, and its root class in "The parts" table of `docs/ai/rules.md`.

## A page of the docs

A page shows a thing before it describes it: its first block comes after a sentence or two at most. That first block is also the page's tile on its section's own page, so make it a good small picture. When the first block is too wide to read that small, `tile: 2` in the front matter picks the third block that shows something instead (counting examples, anatomies, playgrounds, pairs, drawings and whole pages from 0).

| Block | What it draws |
| --- | --- |
| `::: example [flags]` | Live HTML on a stage, its code folded under. Flags: `column left flush wide tall soft dark both nocode replay open frame short grid two four`. One flagged `replay` plays again when it is scrolled to. |
| `::: do`, `::: dont` | HTML, a line of `---`, then the words. Written as a pair. |
| `::: anatomy [flags]` | HTML, `---`, then a line for each piece: `selector \| name \| what it is \| top`. The last word is the side its numbered pin stands on. |
| `::: track [total] [minutes]` | A timeline. Each line is `name \| from \| to`, and may go on with more pairs. Thousandths of a second, or seconds of a whole video with `minutes`. |
| `::: play [flags] [family] [side]` | An entrance to try. The element marked `data-ds-play` takes the family, side and pace that are picked. |
| `::: art name name` | A row of drawings, each with its name and one line. `{{art name}}` puts one inside the HTML of an example. |
| `{{nil hello}}`, and after the feeling any of `live`, `hidden`, `sm`, `lg`, `xl`, `panel`, `"words for its label"` | The line figure in one feeling, written out as the `<svg>` a page really uses. `::: nil` is the sheet of every feeling, `::: nil moving` the same sheet live, `::: nil try` a stage with a tag for each. |
| `::: page "name" 900` | A whole page, written to `/demos/<section>-<page>-<name>/` and shown in a frame with a Phone button. With the word `phone` after the height, the frame starts at a phone's width. |
| `::: phones` | Pages written elsewhere, side by side as a phone draws them. A line each: `a lesson | A lesson | a line about it`. A page of another docs page is `course/a lesson`, of another section `patterns/course/a lesson`. The build warns when no such page is written. |
| `::: ad try` | The advert's stage: a tag for each kind of slot and a switch that fills it. |
| `::: pages` | On a section's own page: where its tiles go. Without it they follow the text. |
| `{{skip}}`, `{{bar Videos}}`, `{{crumbs Home / Videos / A title}}`, `{{share}}`, `{{ad leaderboard}}`, `{{foot}}`, `{{foot short}}` | The furniture of the sample site, from `site/sample.mjs`. A whole page starts and ends with these. `{{bar Videos wide}}` is as wide as the window; `{{bar About in}}` is signed in, with a face and its menu; `{{bar Videos menu}}` is written with the phone's menu open, and `{{menu Writing}}` is that menu alone, for a bar written out by hand. |
| `{{app Posts}}`, and after the name any of `panel`, `away`, `folded`, `open`, `empty` | The frame of the sample site's tool, written as far as its top bar. A whole page for a tool has no bar and no foot: after this comes `<main class="sw-app-body" id="main">`, `</div>`, an `<aside class="sw-app-panel">` if there is one, and `</div>`. `away` and `folded` are how the frame starts when it is wide (`sw-app-away`, `sw-app-folded` on the frame); `open` ticks the box, which in a narrow frame is an open drawer; `empty` leaves out the counts. |

A list of lessons whose units fold says where each list starts (`style="--sw-lesson-from: 4"`): a closed `<details>` stops counting.

A drawing lives in `site/art-more/<section>.mjs` and is drawn with the `a-` classes of `site/css/art.css`, which read the tokens. It explains one thing. If a live part can show it, use the live part.

## Verify

```bash
npm run dev                 # http://localhost:4700; rebuilds on save
npm run check               # a strict build, the checker over src/, every test
```

`npm run check` must pass before anything is called done. While working, `http://localhost:4700/_build.txt` lists what the build flags: a link that leads nowhere, a class no stylesheet defines, an example that could not be drawn.

For anything that can be seen, look at it three ways: 1440 pixels wide, 390 wide with no sideways scroll, and dark. Tab through it. Ask for less motion and load it again. A headless browser will not go narrower than about 500 pixels, so measure phone width through a 390 pixel frame.

The tests build into a temporary folder and never write to `dist/`. A test's failure message names the file and the fix; read it before changing the test.

## Words

Plain, specific, lower-key. One person talking to another. Short sentences.

- No em or en dashes. No emoji. No exclamation marks.
- Never: seamless, elevate, robust, leverage, delve, effortless, powerful, stunning, unlock, crafted.
- "video", never "film". "Resume", never with accents. Sentence case everywhere, buttons included.
- A sample in an example is ordinary and impersonal: a post title, a date, a place.
- No fact about the owner that he did not write. No invented count of subscribers, followers or members. No rating or review shown as real. No address for mail anywhere.

`test/words.test.mjs` holds most of this.

## The owner's taste

These were each said more than once. Do not bring any of them back.

- Black, white and grey. No accent colour.
- No dot: not as a mark, not as a state, not as decoration.
- No web font. The system stack only.
- No icon used as decoration. Few icons outside the navigation.
- Nothing laid over a photograph. No circle masks, no plates, no shapes on a picture, no cut-out pictures in a card. One thing was loosened on 2026-12-29, in a thumbnail and on video only: a word may stand BEHIND the subject, with the subject cut out in front of it ("text behind the object with cut out"). A word is still never laid over a face. And one line may be put round a picture on video, `sw-v-border`, because the owner asked for a frame and a border: one white or ink line, never on a thumbnail.
- No box with a shadow. No card made of an outline and a ground.
- No tall hero. A page opens with a title, a line and at most two buttons.
- No dead space between the text and a sidebar.
- Every kind of page has its own shape. A video, a short, a letter and a resume are not laid out like a post.
- On video: a lower third is one bar in one style. Where it stands depends on the frame and the moment (the owner changed this on 2026-12-29; it used to be low on the left only). Never centred under a person talking. No "blinds" and nothing that reads as an old wipe.
- On video, the square holds the owner's portrait, close on the face. The letter is what shows when there is no picture.
- A thumbnail is a photograph, not words. Since 2026-12-29 a word may stand in it, behind its subject (see above): one to three words, the heavy face, white or ink.
- An ask on video may be a whole scene on a plain ground (white or ink), centred, and its icon may open into its word ("comment icon then this becomes icon comment"). It may also stay small, low on the right, over the picture.
- The name in the mark is set in the face the titles are set in, at the same width (owner, 2026-12-29: "why brand logo font is still different then title or primary heading"). `--sw-stretch-mark` is `100%`. This reverses the wide cut he kept for the mark on 2026-12-28.
- A picked thing is shown by its border. No visible tick box on a tile that can be picked ("border itself is enoght for selected"); the real input stays, unseen, for the keyboard and for a form.
- A thing that is moved travels to its new place, and what it passes makes room. Nothing that is reordered jumps.
- One look. Light and dark are the same page. No second theme, no style switch.
- Fewer things on a page before more.
- An icon with a tooltip, not a word, for what kind a thing is (a video, a page, for members). A name too long for its line is cut, and shown whole in a tooltip.
- Never two columns of running text side by side.
- A page with no sidebar uses its width. Cards in a row line up piece by piece: picture, name, line, facts, tags.
- A sidebar has ways in, as rows and buttons. Never a boxed call to action.
- One drawn character, Nil, the line figure (owner's brief, 2026-12-29; he liked the name "Nil", and offered "Raya" as another). His words for it: "more live", "unique", "all emotions thats possible like emoji", "funny animate", then "keep face circle and proper spacing between hands". So: its head is one empty circle (a square head was tried and he turned it down), one line for each of the body and limbs, no face, no colour, and no line touches or crosses another except at a joint (`spacing()` in `site/nil.mjs`, held by a test: a hand "at" the chin stops short of it). A feeling is a class; there are 36, and each has one loop of its own (`sw-nil-live`): his one exception to "nothing goes round for ever". On a page or a section with little else to show, one in a view, never on a photograph, never as an icon, never to fill a gap. This reverses "no drawing on an empty or a not-found page" for this figure alone.
- On a phone (owner, 2026-12-29): the menu "should come as full section with dropdown as its lesson and cta etc and search". So the bar's menu is `sw-bar-sheet`, a whole section under the bar: search, places that fold open one level deep (as a unit of a course does), then the ask. This REVERSES the navigation page's old "do not" on a menu that covers the page. Tabs beside the trail are one strip ("create it like a tab"), and a page starts two rem under the bar ("less margin top in single posts or videos"). He wants to see a course and a series as a phone draws them, in the docs, without pressing anything: `::: phones`.
- Real adverts are his (owner, 2026-12-29: "use my real ads", "create resuable ad comps and use across the site"). The part is `sw-ad`, the script `src/js/ad.js`: a slot with `data-sw-ad` (the number of an AdSense ad unit) is filled when it nears the window; never on localhost, never in a frame, never while it is not drawn. The label is "Advertisements", because AdSense allows that or "Sponsored links" and nothing else. The documentation's own three places (`page`, `rail`, `home`) are in `site/site.json` under `advert`; a place with no number is not written. Never put `data-sw-ad` on a slot inside an example or a sample page. The one exception is the stage on the advert's page (`::: ad try`): its script puts a stand-in in the slot and, where `site/site.json` names a unit (`show`, else `page`; `article` and `feed` with `feedKey` for those two kinds), hands the slot to `src/js/ad.js`. The build writes `ads.txt` from the account in the same file.

## Things that bite

- **Six curves.** `--sw-ease-spring` is written with `linear()`, so it has no four numbers: the build draws it through its points, and `tokens.json` gives it as a string. Use it through `var(--sw-ease-spring)` or the class `sw-ease-spring`.
- **`system.js` goes in the head**, `<script src="/system.js" defer blocking="render">`, on the docs pages and on every demo. A page that is opened joins in the opening (`data-sw-shared`) only if the script has run before the first frame is drawn. Names that start `sw-` are taken for what travels (`sw-picture`, `sw-title`).
- **`sw-with-scroll`** beside an entrance makes it follow the scroll where the browser can, and `data-sw-reveal` beside it is what every other browser falls back to. Keep it out of the first window.
- **`--sw-v` is not registered**, so nothing inside a video frame may be a container: a nested `container-type` changes every size in it.
- **A scene on video says its ground on the frame** (`data-sw-theme="light"` or `"dark"`), so a white scene stays white on a dark page. `sw-flip` is in the helpers layer and beats the video layer: put it on the frame, never on a sting.
- **A variant of a sting never animates the sting itself**, only its pieces, so an exit can go on any of them.
- **A form's success line and a toggle are attributes, not a script of your own.** `data-sw-then="#id"` on a form shows the named line when the form is sent (it listens for `sw-sent`; a sample form with `method="dialog"` answers itself), and `data-sw-press` toggles `aria-pressed` and swaps the word for `data-sw-alt`. Both are in `src/js/cta.js`. `sw-poll` lives in `widget.css`.
- **`{{icon name}}` writes a reference to the sprite**, so a loop that moves an icon's own lines (`sw-loop-bars`, `sw-loop-signal`) needs the icon written out inline. `src/motion/pictures.css` uses the loop rule at the head of `src/motion/icons.css`: the files of `src/motion/` are joined in the order of their names, and that order is relied on.
- **Letters and the pen are set up by script** (`data-sw-type`, `data-sw-sketch`), so markup that arrives late needs `SwarnilSystem.scan()`. `sw-boil` and `sw-type-hop` animate the element itself, so neither can share an element with an `sw-in-*` entrance: wrap one in the other.
- **A deck** (`sw-v-deck`) is stepped only if it has a `sw-v-deck-bar`; `data-sw-step` makes a piece wait for a press; hidden slides are not counted by CSS, so the script writes each number.

## Where this came from

Everything here is written for this system. Nothing is copied from any other theme or design system: no code, no markup, no class names, no file structure. Do not open another product's files to see how it does something; decide what the part should do and write it from the platform's own documentation.

Anything from outside must be openly licensed, be copied in (never fetched at build time), and get a line in `PROVENANCE.md`. The build must never read a path outside this repository.

## Git

- Do not commit, push or tag unless the owner asks for that in so many words.
- A commit message says what changed, in the voice of the docs.
- `CLAUDE.md` and `.claude/` are ignored by git and stay untracked. This file is the one agents read.
- A push to `main` publishes the site. Treat it as publishing.

## A release

A version that is out does not change. `npm run release` keeps the current version's own files (the stylesheet, the script, the tokens, the icons, the rule sheet) in `releases/<version>/` with what a browser checks each against, and writes `CHANGELOG.md` from `docs/start/changes.md`. The build serves every kept version at `/v/<version>/`, packs the current build as `/download/swarnil-design-system-<version>.zip`, and says which version it is in `/version.json`, the bar and the foot of every page. `site/release.mjs` holds all of it; a test fails when a kept file has changed or `CHANGELOG.md` is behind the page.

In order, and only when the owner asks for a release: write the version's section in `docs/start/changes.md` (a date on the first line under `## x.y.z`, and its row in the timeline at the top), raise the number in `package.json`, `npm run check`, `npm run release`, commit, push, then tag `vx.y.z` and make the GitHub release with `node tools/release.mjs --notes` as its words and the zip from a fresh build attached. Never edit a file under `releases/`: to change something, raise the number.
