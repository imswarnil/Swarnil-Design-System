# The rule sheet

One file to hand to a tool. It holds everything needed to build a page that belongs, and nothing else.

You are building for the Swarnil Design System, the look of imswarnil.com. It is black, white and grey, set in the reader's own typeface, and as plain as a page can be. Follow this sheet exactly. Where it says nothing, take the plainer option, and add nothing it does not name.

## Set up

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<link rel="stylesheet" href="https://design.imswarnil.com/system.css">
<script src="https://design.imswarnil.com/system.js" defer></script>
</head>
<body>
<a class="sw-skip" href="#main">Skip to the page</a>
<header class="sw-bar">…</header>
<main id="main">…</main>
<footer class="sw-foot">…</footer>
</body>
</html>
```

The stylesheet is the whole system. The script is optional: it closes menus, opens dialogs, copies, and holds an entrance until it is seen. Write your own CSS outside any `@layer` and it wins over the system's. In it, use only the tokens below. In a Tailwind 4 project the parts keep their classes and a utility goes beside one (`class="sw-btn px-8"`). Never `@apply` a part or put a variant on one, and use the system's names (`bg-soft`, `text-ink-2`, `p-sw-4`, `rail:`), not Tailwind's palette. The lines to paste are at https://design.imswarnil.com/start/tailwind.md

## The ten rules

1. **Seven greys, no eighth colour.** Every colour is one of the seven tokens. No link, error, success, tag, chart or hover gets a colour of its own. The only colour on a page is in its photographs and in a window of code.
2. **The reader's own typeface.** `var(--sw-font)` for everything, `var(--sw-mono)` for code. Never name a font, load a font file or link a font service. Sizes come from `--sw-size-*` only.
3. **Rows before boxes.** A list is rows with a hairline between them. A card is a picture with words under it. Nothing in the page gets an outline, a ground and a shadow to make it a card. A ground, `--sw-soft`, is for what must stand apart: a note, a field, a menu.
4. **One ink button in a view.** `sw-btn sw-btn-ink` once, for the thing most wanted. The rest are `sw-btn` or `sw-btn-quiet`. Going somewhere is a link, not a button.
5. **An icon says what a thing is.** A play mark on a video, a lock on a lesson for members. Never decoration, never to fill a gap, never in place of a word without an `aria-label` (and `role="img"` when it is not a button or a link). Where an icon says the kind of a thing, it has a tooltip and no word beside it.
6. **Pictures are left alone.** No overlay, tint, gradient, mask, circle crop or shape on a photograph. Words go on a picture only when that is the point of the block, and then they are `var(--sw-on-media)` over `var(--sw-scrim)` at its lower edge.
7. **Every value is a token.** Colour, type size, distance, corner, length of time, curve and z-index all read a `--sw-*` token. No hex, no font size in pixels, no `0.3s`, no `cubic-bezier()`, no `z-index: 999`.
8. **Motion is small and can be turned off.** A thing under the pointer takes the soft ground in `--sw-time-2`. An entrance, `sw-in-*`, is for what is new or was asked for. Every animation sits inside `@media (prefers-reduced-motion: no-preference)`. Nothing goes round for ever except a loader, and one thing let through on purpose: the line figure doing the one thing its feeling does, `sw-nil-live`.
9. **Plain words.** Sentence case everywhere, buttons included. A button is a verb. No em or en dashes, no emoji, no exclamation marks. Never write: seamless, elevate, robust, leverage, delve, effortless, powerful, stunning, unlock, crafted. Say "video", never "film". Write "Resume" with no accents.
10. **Real HTML.** `button` for an action, `a` for a place, one `h1`, headings in order, a `label` on every field, `alt` on every picture. Never remove the focus ring. The page must work at 390 pixels wide with no sideways scroll, and in light and dark without a rule of yours.

## The tokens

**Colour.** Pick by job, never by look. Each has a light and a dark value and the browser chooses, so never write a rule for dark. To force one, put `data-sw-theme="dark"` or `"light"` on any element.

| Token | Value | What it is for |
| --- | --- | --- |
| `--sw-bg` | #ffffff (light), #0d0d0e (dark) | The page. |
| `--sw-ink` | #111112 (light), #f4f4f5 (dark) | Words, and anything you can press. |
| `--sw-ink-2` | #52535a (light), #a9aab1 (dark) | A second voice: a summary, the line under a title. |
| `--sw-ink-3` | #6e6f76 (light), #85868d (dark) | Small print: dates, counts, labels. Also the outline of anything you type in or tick. |
| `--sw-line` | #e8e8eb (light), #26262a (dark) | A hairline between two things. |
| `--sw-soft` | #f4f4f5 (light), #17171a (dark) | A ground: under what answers the pointer, and under what is set apart. |
| `--sw-soft-2` | #eaeaec (light), #202024 (dark) | One step deeper: the answer of something that already sits on the soft ground. |

On a photograph only: `--sw-on-media` (white words), `--sw-on-media-2` (the second voice), `--sw-scrim` (what darkens the edge).

**Type.** A role is a class: `sw-display`, `sw-h1`, `sw-h2`, `sw-h3`, `sw-lead`, `sw-body`, `sw-ui`, `sw-small`, `sw-caption`. Titles are weight 700, emphasis 600, text 400.

| Token | Value | What it is for |
| --- | --- | --- |
| `--sw-font` | `ui-sans-serif, -apple-system, system-ui, 'Segoe UI', Roboto, 'Helvetica Neue', 'Noto Sans', Arial, sans-serif` | Everything. |
| `--sw-mono` | `ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace` | Code, and a value that has to be read exactly. |
| `--sw-size-caption` | `0.75rem` | A label on a tile, a tag. |
| `--sw-size-small` | `0.8125rem` | Small print: a date, a count. |
| `--sw-size-ui` | `0.9375rem` | What you press and what you fill in: buttons, links in a bar, fields. |
| `--sw-size-body` | `1.0625rem` | Running text. |
| `--sw-size-h3` | `1.1875rem` | A heading inside a section. |
| `--sw-size-lead` | `1.3125rem` | The line under a page's title. |
| `--sw-size-h2` | `1.5rem` | The title of a section. |
| `--sw-size-h1` | `clamp(2rem, 1.45rem + 2.2vw, 2.75rem)` | The title of a page. |
| `--sw-size-display` | `clamp(2.5rem, 1.4rem + 4.6vw, 4.5rem)` | The one large line on a first screen. |
| `--sw-weight-body` | `400` | Running text. |
| `--sw-weight-strong` | `600` | What matters in a line: a name, a button, the page you are on. |
| `--sw-weight-title` | `700` | Titles. |
| `--sw-weight-mark` | `800` | The letter in the mark. |
| `--sw-leading-title` | `1.1` | Titles. |
| `--sw-leading-ui` | `1.35` | Short lines: rows, labels, small print. |
| `--sw-leading-body` | `1.55` | Running text. |
| `--sw-tracking-title` | `-0.035em` | Titles are set close. |
| `--sw-stretch-mark` | `100%` | The width of the mark. It is the title face at its ordinary width, so the name and a heading are one face. |

**Space.** Nine distances. Nothing is spaced by eye.

| Token | Value | What it is for |
| --- | --- | --- |
| `--sw-space-1` | `0.25rem` | 4. Between an icon and its word. |
| `--sw-space-2` | `0.5rem` | 8. Between two things that are one thing. |
| `--sw-space-3` | `0.75rem` | 12. Inside a small control. |
| `--sw-space-4` | `1rem` | 16. Between two lines of a row; inside a tile. |
| `--sw-space-5` | `1.5rem` | 24. Between two things of the same kind. The gutter. |
| `--sw-space-6` | `2rem` | 32. Between a title and what it titles. |
| `--sw-space-7` | `3rem` | 48. Between two parts of a section. |
| `--sw-space-8` | `4.5rem` | 72. Between two sections. |
| `--sw-space-9` | `7rem` | 112. Around the one thing on a first screen. |

**Measure.** The widths a page is cut to, and the heights of what you press.

| Token | Value | What it is for |
| --- | --- | --- |
| `--sw-measure` | `43rem` | A column of running text. |
| `--sw-rail` | `18.75rem` | The column beside the text. |
| `--sw-side` | `15rem` | The column of an app: its sections, down the left. |
| `--sw-side-slim` | `4rem` | The same column folded to its icons. |
| `--sw-wrap` | `76rem` | The page. |
| `--sw-wrap-wide` | `104rem` | A page that uses the whole window: a course, a series, a player. |
| `--sw-gap` | `1.5rem` | The gutter between columns. |
| `--sw-pad` | `clamp(1.25rem, 4vw, 2rem)` | The space between the page and the edge of the window. |
| `--sw-bar` | `4.25rem` | The height of the bar across the top. |
| `--sw-control` | `2.5rem` | The height of a button and of a field. |
| `--sw-control-sm` | `2rem` | The small ones. |
| `--sw-icon` | `1.125rem` | An icon beside words. |
| `--sw-icon-lg` | `1.5rem` | An icon on its own. |

**Shape.** Three corners, one hairline, one ring, one shadow. The shadow is only for what floats over the page: a menu, a dialog.

| Token | Value | What it is for |
| --- | --- | --- |
| `--sw-radius-1` | `0.375rem` | A word of code, a small mark, a tick box. |
| `--sw-radius-2` | `0.875rem` | A tile, a field with several lines, a picture in a row, a box of code. |
| `--sw-radius-3` | `1.25rem` | A panel: a menu, a window that opens, a large picture. |
| `--sw-radius-pill` | `999px` | What you press: buttons, tags, tabs, one-line fields. |
| `--sw-line-width` | `1px` | Every rule and every outline. |
| `--sw-ring` | `2px` | The outline that follows the keyboard. |
| `--sw-ring-gap` | `3px` | The air between that outline and the thing. |
| `--sw-float` | `0 1.5rem 3rem -1rem rgb(0 0 0 / 0.2)` | The one shadow: under a menu or a window that sits over the page. |

**Motion.** Five lengths, six curves. `--sw-ease` to arrive on a page, `--sw-ease-leave` to go, `--sw-ease-glide` for a reveal on video, `--sw-ease-cross` for one thing changing into another, `--sw-ease-over` for one small thing landing (a tick, a square, a count): never anything large, never words, never an exit. `--sw-ease-spring` for something playful landing (a sticker, a like, a letter): never an ordinary part of a page. `sw-with-scroll` beside an `sw-in-*` class makes the entrance follow the scroll while the thing comes into the window: not in the first window. `data-sw-shared="picture"` and `"title"` inside a link, and the same two on the page it opens (outside any link), travel from the one to the other when the page opens: never the whole card.

| Token | Value | What it is for |
| --- | --- | --- |
| `--sw-time-1` | `0.1s` | A press. |
| `--sw-time-2` | `0.16s` | An answer: a ground under the pointer, a colour changing. |
| `--sw-time-3` | `0.24s` | Something small arriving: a menu, a tick, a hint. |
| `--sw-time-4` | `0.4s` | Something large arriving: a window, a panel, a section coming into view. |
| `--sw-time-5` | `0.7s` | One beat on video. Every length on video is a whole number of these. |
| `--sw-beat` | `0.08s` | The gap between one thing arriving and the next, when several arrive in a row. |
| `--sw-hold` | `4s` | How long something on video stays before it leaves, unless the line is long. |
| `--sw-ease` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | Arrive: off quickly, down softly. The default for everything. |
| `--sw-ease-leave` | `cubic-bezier(0.5, 0, 0.9, 0.4)` | Leave: off slowly, gone quickly. |
| `--sw-ease-glide` | `cubic-bezier(0.16, 1, 0.3, 1)` | On video: a long, soft landing, for a bar or a line of words arriving. |
| `--sw-ease-cross` | `cubic-bezier(0.65, 0, 0.35, 1)` | From one place to another: eased at both ends, for a scene replacing a scene. |
| `--sw-ease-over` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Over: a little past where it lands, then back. For one small thing that wants one look: a tick, a square, a count. |
| `--sw-ease-spring` | `linear(0, 0.061 3%, 0.21 6%, 0.403 9%, 0.604 12%, 0.816 15.5%, 1 19.5%, 1.121 24%, 1.163 29.3%, 1.131 35%, 1.067 41%, 1.012 47%, 0.981 53%, 0.973 58.5%, 0.98 65%, 0.994 73%, 1.002 81%, 1.004 87.8%, 1.003 94%, 1)` | Spring: past where it lands, back under it, and still. For something playful landing: a sticker, a like, a face. A page's ordinary parts do not bounce. |
| `--sw-shift-1` | `0.5rem` | How far something rises as it arrives on a page. |
| `--sw-shift-2` | `2.5rem` | How far a bar or a line travels as it arrives on video. |
| `--sw-blur` | `0.75rem` | How soft a thing is when it arrives out of a blur. |

**Layers.** Only for what sits over the page: `--sw-z-bar` (10), `--sw-z-menu` (20), `--sw-z-dialog` (30), `--sw-z-top` (40). Inside one part, -2 to 2 is enough.

## How a page is put together

| Job | Classes |
| --- | --- |
| The page's width | `sw-wrap`, `sw-wrap-wide` |
| One column of text, centred | `sw-col` |
| Text with a sidebar | `sw-split` (or `sw-split-left`), holding the text and a `sw-rail`; `sw-rail-stick` keeps part of it in view |
| One thing under another | `sw-stack`, and `sw-stack-1` to `sw-stack-8` for the distance |
| Things in a row that wrap | `sw-cluster`, `sw-between`, `sw-end` |
| Equal columns | `sw-grid` (set `--sw-min`), `sw-grid-2`, `sw-grid-3`, `sw-grid-4` |
| A part of a page | `sw-section`, `sw-section-ruled` |
| Running text | `sw-prose` round the paragraphs, lists and headings of an article |
| Quieter words | `sw-quiet` (second voice), `sw-small`, `sw-caption`; `sw-strong`, `sw-mono`, `sw-num` |

```html
<main id="main">
<div class="sw-split">
<article class="sw-stack">
<h1 class="sw-h1">A flat in two weeks</h1>
<p class="sw-lead">Eleven viewings and one question.</p>
<div class="sw-prose"><p>Running text.</p></div>
</article>
<aside class="sw-rail"><div class="sw-rail-stick">What stays in view.</div></aside>
</div>
</main>
```

- A page with a sidebar is exactly its text, a gap and the sidebar, centred: that is `sw-split`. A page without one is centred on its measure: `sw-col`. Never leave empty space between the text and what is beside it.
- Each kind of page has its own shape. Do not lay out a video, a list or a resume the way a post is laid out.
- A page opens with a title, one line under it and at most two buttons. It is never as tall as the window.
- Say state with attributes and the stylesheet follows: `aria-current="page"`, `aria-pressed="true"`, `aria-selected="true"`, `aria-invalid="true"`, `disabled`, `open`.
- The script is driven by attributes: `data-sw-menu` on a `details`, `data-sw-open="#id"` and `data-sw-close` for a `dialog`, `data-sw-copy`, `data-sw-tabs`, `data-sw-theme-toggle`, `data-sw-reveal` to hold an entrance until it is seen, `data-sw-split="words"` to bring a title in word by word.
- An icon comes from the sprite, kept on the page's own site: `<svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#play"/></svg>`.

## The parts

Use a part that exists before writing one. Each is plain HTML with a class; variants add a second class.

| Job | Classes to start from |
| --- | --- |
| Press something | `sw-btn` (`-ink`, `-quiet`, `-sm`, `-icon`, `-full`), in a `sw-btns` row; `sw-link` for a link standing alone |
| Fill something in | `sw-form` of `sw-field`, each a `sw-label`, a `sw-input` and a `sw-help` or `sw-error`; `sw-check`, `sw-radio`, `sw-switch`, `sw-range`, `sw-choice`, `sw-upload`; `sw-filter` over a list, to narrow it and put it in order; `sw-editor` for the place a post is written (a bar of tools, a page of fields with no box, a line that says it is saved) |
| Say something back | `sw-note` (`-warn`, `-soft`), `sw-msg`, `sw-toast`, `sw-dialog`, `sw-tip`, `sw-meter`, `sw-loader`, `sw-skeleton`, `sw-empty` |
| Find the way | `sw-bar` with `sw-nav` (on a phone its menu is a whole section: `sw-bar-sheet` holding search, `sw-bar-places` of `sw-bar-group` folds one level deep, then `sw-bar-asks`), `sw-sidenav`, `sw-crumbs`, `sw-tabs`, `sw-toc`, `sw-pager`, `sw-menu`, `sw-foot`; `sw-app` for the frame of a tool (sections that fold, a bar, the work, a panel) |
| Open a page | `sw-hero`, `sw-head` over a section, `sw-byline` under a title; `sw-ground` (`-grid`, `-fine`, `-lines`, `-rules`, `-hatch`, `-plus`, `-ticks`, `-corners`) with `sw-on-soft` for the one band that stands on a ground |
| List things | `sw-rows` of `sw-row`, `sw-card`, `sw-facts`, `sw-table` (inside `sw-table-work` when its rows are sorted, ticked and paged), `sw-timeline`, `sw-steps`, `sw-fold`; `sw-strip` for a row of pictures moved sideways; `sw-qa-cols` for questions; `sw-shop` for things to be had; `sw-prompts` of `sw-prompt` or `sw-snip`; `sw-shelf` for a list in named groups, each with a side; `sw-outline` for a list in groups that is worked on (rows moved by a handle, a menu or two keys) |
| Say when | `sw-agenda` for the days ahead; `sw-agenda-next` for the next thing, with `sw-agenda-count` counting down to it; `sw-agenda-usual` for most weeks |
| Send them elsewhere | `sw-follow`: a mark, a name, one line and one button. Never a count of followers |
| Ask for one thing, centred | `sw-cta` (`-lg`, `-ruled`; `sw-flip` or `sw-ground` beside it for a ground): a tile or a face, `sw-cta-title`, `sw-cta-line`, then `sw-btns`, a `sw-ask` field (answered by `sw-cta-done`), `sw-cta-url` or `sw-cta-acts` of `sw-cta-act`. One to a page, never a count |
| Lead to the next episode | `sw-episode` under an episode's title: `sw-episode-to` (`-pic`, `-says`, `-kind`, `-name`) then `sw-episode-go` with the one ink button. Or a `sw-meter` and "Resume at 7:20". `data-sw-episode="8"` counts down on `sw-episode-ring` with a Cancel. Beside the player, `sw-run` with `data-done` on what was watched |
| Ask one question in a sidebar | `form.sw-poll`: a `fieldset` with a `legend`, a `label.sw-poll-pick` (`style="--v: 46"`, its share) holding a radio, a `span` and a `small` for the figure, then one `sw-btn` and `sw-poll-says`. `data-sw-sent` on the form is the answered state: each answer becomes a bar. Inside a `sw-widget` |
| Draw the one character | `svg.sw-nil` (`sw-nil-sm`, `sw-nil-lg`, `sw-nil-xl`, `sw-nil-panel`): Nil, the line figure. One inline drawing, copied whole from its page: an empty circle for a head, single lines for the body and limbs, no face, and no line touching another except at a joint. A feeling is a second class, one of 36 (`sw-nil-hello`, `sw-nil-happy`, `sw-nil-sad`, `sw-nil-tired`, `sw-nil-confused`, `sw-nil-determined`, `sw-nil-gaveup`, `sw-nil-party`, `sw-nil-please`, `sw-nil-bye` and the rest on its page), and changing it moves the figure. `sw-nil-live` lets it do the one thing that feeling does. On a page or a section with little else to show: empty, coming soon, not there, failed, a win, an ask. One in a view. Never as an icon, never on a photograph. `role="img"` and an `aria-label` that says what is happening, or `aria-hidden="true"` beside words that say it |
| Label things | `sw-tag`, `sw-count`, `sw-tile`, `sw-icon`, `sw-mark`, `sw-face`, `sw-stat`, `sw-quote` |
| Say what somebody knows | `sw-cloud` (words at four weights, `sw-cloud-2` to `-4`, over a `sw-cloud-key` line); `sw-certs` of `sw-cert` (what it is, who gave it, when, a way to check it) |
| Show a picture, a video, a sound | `sw-figure`, `sw-gallery`, `sw-lightbox`, `sw-carousel`, `sw-player`, `sw-short`, `sw-audio`, `sw-scene`, `sw-chart` (drawn as `sw-bars`, `sw-cols`, `sw-plot`, `sw-spark`, `sw-whole` or `sw-heat`), `sw-marquee`; `sw-library` for files that are kept and picked (a file is picked by pressing its tile and a ring of ink says so: the tick box is there for the keyboard and a form and is never shown; a bar comes up for what is picked) |
| Show code | `sw-code`, `sw-kbd` |
| End a post | `sw-author`, `sw-share`, `sw-comments`; in a sidebar, `sw-widget` (`-who`, `-rank`, `-links`, `-clip` for one video, `-when` and `-days` for what is coming, `-done` for a form's answered state) and `sw-ad` (labelled "Advertisements"; a real one carries `data-sw-ad`, the number of its AdSense unit, with `<meta name="sw-ad-client">` in the head) |
| A whole kind of page | `sw-watch` (a video; `sw-watch-wide` with the episodes beside it), `sw-eps` and `sw-run` (a series and its episodes), `sw-lesson` in `sw-units` (a course), `sw-qa` (an answer), `sw-letter`, `sw-now` with `sw-np` (a Now page), `sw-trip` and `sw-trips`, `sw-cv` (a resume), `sw-shop-item` with `sw-price` (a product), `sw-plan` and `sw-dash` (membership and the member's own page), `sw-door` (sign in), `sw-board`, `sw-podium`, `sw-topic` (a tag's page), `sw-lost` (a page not found); `sw-chat` (a thread with an assistant, and `sw-chat-box` to write in) |
| Bring something in | `sw-in-fade`, `-rise`, `-slide`, `-wipe`, `-line`, `-blur`, `-scale`, `-build` with `sw-from-left`, `-right`, `-top`, `-bottom`; `sw-out-*` with `sw-to-*`; `sw-stagger` on a parent. `sw-in-build` opens a bar from one side and then brings in what it holds |
| Move a line letter by letter | `sw-type` with `data-sw-type` (or `="words"`, `="lines"`) on ordinary text, and one way in: `sw-type-rise`, `-drop`, `-turn`, `-focus`, `-scatter` (no two letters alike), `-typed`, `-spread`, `-roll`, `-flip`, `-stamp`. `sw-type-leave` takes it out after `--sw-hold`, `sw-type-away` at once. A loop is added on purpose: `sw-type-wave`, `-breath`, `-jitter`, `-hop`. A heading or a title, one to a view, never running text |
| Write a heading by hand | `sw-sketch` with `data-sw-sketch` on a heading: a pen draws its letters as outlines and they fill in, once (`sw-sketch-together` for all at once; `sw-sketch-leave` or `sw-sketch-away` takes it back). `sw-sketch-under`, `sw-sketch-ring` and `sw-sketch-box` draw a line under, round or about one thing. `sw-boil` makes one thing's line shiver, on purpose. One heading to a view |
| Move an icon or a picture | An icon: `sw-in-land`, `-turn`, `-drop`, `-grow`, `-stamp`. A picture: `sw-in-develop`, `-settle`, `-slit`, `-focus`, `sw-in-lift` on its figure, `sw-in-sheet` on a set. A loop (`sw-loop-*`) only while the thing is waiting, working or live, one to a view. A button's icon: `sw-on-swap`, `-fill`, `-tick`, `-turn` |
| Move a thing to a new place | `SwarnilSystem.move(container, change)`: what stays slides, what goes and what arrives fade, and what is in the hand lifts. `data-sw-move="up"`, `"down"`, `"shuffle"` or `"toggle"` with `aria-controls` on a button does it with no script of your own. Never reorder a list by hand |
| In a video frame | `sw-v-frame`, holding `sw-v-lower` (a lower third, brought in with `sw-in-build sw-out-build`; low on the left unless the situation moves it: `-right` for a second speaker, `-top` for a place or a date, `-long` for a guest; its square holds the face, `sw-v-face`), `sw-v-card` (a title), `sw-v-caption`, `sw-v-end`, `sw-v-mark`, `sw-v-sting` (one class says how it arrives: `sw-v-sting-build`, `-pop`, `-draw`, `-typed`, `-cut`, `-wipe`, `-shutter`, `-turn`, and `-leave` for the end), `sw-v-thumb` (a word behind its subject: `sw-v-thumb-pic`, `sw-v-thumb-word`, `sw-v-thumb-cut`), `sw-v-places`; `sw-v-sheet` for a change of shot; for a stream, `sw-v-chat` and `sw-v-topic` |
| Give a talk or a lesson in the frame | `sw-v-slide` in a `sw-v-frame`: `sw-v-slide-title`, `-head`, `-say` (and `-stress` for one heavy word), `-no`, `-list`, `-split` with `-pic`, `-two`, `-quote`, `-flow`, and a `sw-v-slide-foot` (the mark, the talk's short name, `sw-v-slide-at`). A set of them in `sw-v-deck` with a `sw-v-deck-bar` is stepped through. One idea a slide, never a paragraph, five rows at most |
| Ask the viewer for something in a video | `sw-v-ask` with `sw-v-ask-like`, `-share`, `-sub`, `-comment`, `-next` or `-follow`, low on the right of the frame, brought in with `sw-in-build sw-out-build`. For a whole scene on a plain ground, at the end or between two parts: `sw-v-ask-scene` in a `sw-v-frame-page` frame, holding a `sw-v-ask-morph` (an icon that opens into its word), three of them in `sw-v-ask-row`, `sw-v-ask-write`, `sw-v-ask-tap`, `sw-v-ask-url` or a `sw-v-ask-pic`. One at a time, and never a count |
| Add one fact beside a person talking in a video | `sw-v-pop` with `sw-v-pop-note`, `-link`, `-fix`, `-word`, `-keys`, `-figure`, `-quote`, `-name`, `-chapter`, `-step`, `-alert` or `-choice`, upper left of the frame (`sw-v-pop-right` for the other side), brought in with `sw-in-build sw-out-build`. Never over a face, one at a time |
| Give every picture one look | `sw-grade-base`, `-warm`, `-cool` or `-mono`, once, on what holds the pictures (or on one picture); `sw-grade-none` takes it off one. In a frame, `sw-v-grade-warm` on the frame. One look to a site |
| Put a border on a picture in a video | `sw-v-border` in a `sw-v-frame`: one white line set in from every edge (`--sw-v-border-in`); `sw-v-border-corners` for the corners alone, `sw-v-border-ink` on a pale picture; as an `svg` with `sw-v-border-draw` and one `rect pathLength="1"`, `sw-in-draw` draws it. One line, never a colour or a shadow, never on a thumbnail |
| Add an effect to a picture in a video | `sw-v-fx` layers, written straight after the ground: `sw-v-fx-grain`, `-vignette`, `-bars` (with `sw-in-slide` they close in), `-spot` (a light on one part), `-flash`, `-word`, `-wait`. On the ground itself, once: `sw-v-fx-punch`, `-bump`, `-pull`, `-still`, and for a joke `-scratch`, `-crash`, `-think`, `-drop`. One effect to a beat |
| Stand behind a frame with no picture | `sw-v-back` with `sw-v-back-grid`, `-lines`, `-rules`, `-hatch`, `-plus`, `-ticks` or `-corners`; for a screen that waits, one slow loop: `sw-v-back-drift`, `-travel` or `-breathe` |
| Open a video | `sw-v-open` with `sw-v-open-words`, `-shots`, `-split` or `-count`: up to eight `sw-v-open-cut` children (a word, a figure or an `img`), each cut to in turn, and last a `sw-v-open-end` that holds the title or the mark and stays. With less motion only the end is there |
| Run a live stream | scenes in a `sw-v-frame` that share one skeleton: `sw-v-chip sw-v-chip-corner` top left (Live; `sw-v-live-off` for Soon and Ended), a name low on the left, and one aside low on the right (`sw-v-chat`, `sw-v-live-panel` holding `sw-v-live-poll` or `sw-v-live-agenda`, `sw-v-cam sw-v-cam-pip` over a screen, `sw-v-live-next`); `sw-v-live-count` counts down before the start and `sw-v-topic` stays along the foot. Two to four cameras are `sw-v-live-view` tiles in a `sw-v-live-split` (`sw-v-live-lead` for one large and a column), each named with `sw-v-live-who`. Never a count of viewers or an amount of money |

The whole list, each part with its classes and its HTML, is [components.json](https://design.imswarnil.com/components.json). Read a part's page before you use it.

## Never

- A gradient, a glow, or a drop shadow on anything that sits in the page.
- A colour on a link, a tag, a badge, a button or an icon. A "brand colour".
- A card with a border and a shadow. A grid of boxed features.
- A label in capitals, or letters spaced apart.
- Emoji, in text or standing in for an icon.
- Running text that is centred. A lower third that is centred.
- A hero as tall as the window. A headline set over a photograph.
- A circle crop, a mask or a shape on a picture. An illustration made to fill a gap, or any drawn character but the line figure.
- A dot, a badge or a pulse as decoration.
- A web font, or any font named in CSS.
- An entrance on every element. Anything that follows the pointer. A transition that takes over the page.
- A second look. Light and dark are the same page; there is no other theme.
- A rating, a review, a count of followers or a quote that nobody gave you. An invented fact about the owner.
- "Click here", "Submit", "Learn more", "Welcome to".

## Before you finish

- Search what you wrote for `#`, `rgb(`, a font name, a time such as `0.3s` and a bare `z-index`. Each should be a token.
- One `h1`. One ink button in view. `alt` on every picture. A `label` on every field.
- At 390 pixels wide, nothing scrolls sideways.
- In dark, nothing was left behind in light.
- With the keyboard alone, the ring shows on everything that can be pressed.
- With less motion asked for, nothing moves and nothing is missing.
- Read the words aloud, and cut what a person would not say.
- If the checker is to hand, `node tools/check.mjs yourfile.css` prints nothing to fix.

## Read more

Every page of the documentation is plain Markdown, listed in [llms.txt](https://design.imswarnil.com/llms.txt). The tokens as data are [tokens.json](https://design.imswarnil.com/tokens.json). The stylesheet is [system.css](https://design.imswarnil.com/system.css), and the icons are [icons.svg](https://design.imswarnil.com/icons.svg).
