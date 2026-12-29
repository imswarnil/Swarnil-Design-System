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
| The page itself, or layout | `src/base.css`, `src/layout.css`. Rarely. |
| Behaviour | `src/js/`. Every part must work without it. A file starts `if (typeof window === 'undefined' \|\| window.__swName) return;`, listens on the document, and hangs its set-up on `SwarnilSystem` as a function that takes nothing: `SwarnilSystem.scan()` calls every one of those. |
| A look for pictures and video | `site/grade.mjs`. The classes in `src/video/grade.css` and the files in `dist/luts/` are written from its numbers; a test fails if the stylesheet drifts from them. |
| The React view of an example | `site/jsx.mjs` writes it from the HTML; `test/jsx.test.mjs` holds it. Nothing is authored twice. |
| A page of the docs | `docs/<section>/<page>.md`. A part's page has `css: <name>` at its head. |
| What a tool is told | `docs/ai/rules.md`. Keep it under 260 lines when built; a test holds that. |
| The docs' own look | `site/site.css`, `site/css/`. Never put `ds-` rules in `src/`. |
| The first page | `site/home.mjs`, `site/css/home.css`. Its parts are taken from the docs pages by position, so it cannot drift from them. |
| How the site is built | `site/build.mjs` and the modules beside it. |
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
| `::: page "name" 900` | A whole page, written to `/demos/<section>-<page>-<name>/` and shown in a frame with a Phone button. |
| `::: pages` | On a section's own page: where its tiles go. Without it they follow the text. |
| `{{skip}}`, `{{bar Videos}}`, `{{crumbs Home / Videos / A title}}`, `{{share}}`, `{{ad leaderboard}}`, `{{foot}}`, `{{foot short}}` | The furniture of the sample site, from `site/sample.mjs`. A whole page starts and ends with these. `{{bar Videos wide}}` is as wide as the window; `{{bar About in}}` is signed in, with a face and its menu. |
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
- Nothing laid over a photograph. No circle masks, no plates, no shapes on a picture, no cut-out pictures.
- No box with a shadow. No card made of an outline and a ground.
- No tall hero. A page opens with a title, a line and at most two buttons.
- No dead space between the text and a sidebar.
- Every kind of page has its own shape. A video, a short, a letter and a resume are not laid out like a post.
- On video: a lower third is one bar in one style. Where it stands depends on the frame and the moment (the owner changed this on 2026-12-29; it used to be low on the left only). Never centred under a person talking. No "blinds" and nothing that reads as an old wipe.
- On video, the square holds the owner's portrait, close on the face. The letter is what shows when there is no picture.
- A thumbnail is a photograph, not words.
- One look. Light and dark are the same page. No second theme, no style switch.
- Fewer things on a page before more.
- An icon with a tooltip, not a word, for what kind a thing is (a video, a page, for members). A name too long for its line is cut, and shown whole in a tooltip.
- Never two columns of running text side by side.
- A page with no sidebar uses its width. Cards in a row line up piece by piece: picture, name, line, facts, tags.
- A sidebar has ways in, as rows and buttons. Never a boxed call to action.

## Where this came from

Everything here is written for this system. Nothing is copied from any other theme or design system: no code, no markup, no class names, no file structure. Do not open another product's files to see how it does something; decide what the part should do and write it from the platform's own documentation.

Anything from outside must be openly licensed, be copied in (never fetched at build time), and get a line in `PROVENANCE.md`. The build must never read a path outside this repository.

## Git

- Do not commit, push or tag unless the owner asks for that in so many words.
- A commit message says what changed, in the voice of the docs.
- `CLAUDE.md` and `.claude/` are ignored by git and stay untracked. This file is the one agents read.
- A push to `main` publishes the site. Treat it as publishing.
