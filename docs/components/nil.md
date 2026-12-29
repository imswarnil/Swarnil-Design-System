---
title: Nil, the line figure
summary: A small person of one empty circle and a few lines, for a page or a section that has little else to show. Thirty-six feelings, and each one moves.
group: Feedback
order: 58
css: nil
icon: person
---

::: example
<div class="sw-empty sw-empty-page">
{{nil confused live hidden}}
<p class="sw-empty-title">This page is not here</p>
<p class="sw-empty-line">The address may be mistyped, or the page was moved. Nothing you did.</p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#top">Go to the first page</a></p>
</div>
:::

Nil is the one drawn character in the system. It stands for the author: someone who keeps trying, fails in a funny way and gets up again. It is hopeful and a bit clumsy. It is never cool and never cruel, and the joke is always on itself, never on the reader.

The name is the end of the author's own, and the word for nothing, which is where it turns up: a page with nothing on it, an address that leads nowhere, a thing that is not ready.

## Try a feeling

Press one. The drawing does not change: the class on it does, and the figure moves from one feeling into the next.

::: nil try

## How it is drawn

::: anatomy
{{nil hello xl panel}}
---
circle | The head | One empty circle. No face. It never changes size, and where it sits over the body says half of every feeling | right
.sw-nil-top > path | The body | One line from the neck to the hips. It leans | left
.sw-nil-arm:not(.sw-nil-other) | An arm | Two lines that meet at the elbow. One bend, never two | left
.sw-nil-leg:not(.sw-nil-other) | A leg | Two lines that meet at the knee | left
.sw-nil-ground | The ground | One line in the third grey. The figure stands on it, sits on it, and now and then leaves it | right
:::

- **The head is an empty circle.** There is no face, no hair, no hands, no feet and no clothes.
- **Everything else is one line.** The body is one line. An arm or a leg is two lines with one joint between them.
- **Room round everything.** Lines that do not share a joint never touch and never cross. A hand keeps clear of the head, the body and the other hand, and two arms or two legs never lie one on the other. A hand at the chin stops just short of it.
- **One weight, no colour.** The line is 1.5 wide with round ends, with nothing filled in. It is the colour of the words, `--sw-ink`. The ground is `--sw-ink-3`. The panel behind it, when it has one, is `--sw-soft`. No shading, no gradient, no wobble in the line, and the same drawing in light and in dark.
- **About five heads tall**, and the head never changes size.

## One drawing, and a class for the feeling

The figure is an `<svg>` written into the page, the same eleven lines every time. Copy it once.

```html
<svg class="sw-nil sw-nil-happy" viewBox="0 0 120 120" role="img" aria-label="A small figure throws both arms up, happy.">
	<path class="sw-nil-ground" d="M14 104h92"/>
	<g class="sw-nil-all">
		<g class="sw-nil-leg sw-nil-other"><path d="M60 76V90.7"/><path class="sw-nil-shin" d="M60 90.7V105.4"/></g>
		<g class="sw-nil-leg"><path d="M60 76V90.7"/><path class="sw-nil-shin" d="M60 90.7V105.4"/></g>
		<g class="sw-nil-top">
			<g class="sw-nil-arm sw-nil-other"><path d="M60 53V64"/><path class="sw-nil-fore" d="M60 64V75"/></g>
			<path d="M60 76V45"/>
			<g class="sw-nil-arm"><path d="M60 53V64"/><path class="sw-nil-fore" d="M60 64V75"/></g>
			<circle class="sw-nil-head" cx="60" cy="38" r="7"/>
		</g>
	</g>
	<path class="sw-nil-mark sw-nil-flash" d="M60 24.9v-5M52.5 27.9l-3.5 -3.5M67.5 27.9l3.5 -3.5"/>
</svg>
```

| Class | What it does |
| --- | --- |
| `sw-nil` | The line, the head and the joints. Alone, the figure stands calm |
| `sw-nil-happy`, `sw-nil-tired`, and so on | The feeling: how far each joint is turned, and where the figure stands |
| `sw-nil-live` | Lets it do the one thing that feeling does, on a loop |
| `sw-nil-sm`, `sw-nil-lg`, `sw-nil-xl` | 5rem, 11.25rem and 15rem. The plain figure is 7.5rem, and `--sw-nil-size` sets any other |
| `sw-nil-panel` | The soft ground behind it, for a place where the page is not ground enough |

A feeling is fourteen numbers, held as custom properties: `--sw-nil-arm`, `--sw-nil-elbow`, `--sw-nil-lean`, `--sw-nil-nod` and the rest. They are registered as angles and lengths, so changing the class is a movement and not a cut. To go from thinking to happy when a form is sent, swap one class.

The mark is the last line of the drawing and belongs to the feeling: rays for happy, a `z` for tired. A feeling with no mark has no last line. Each drawing below is copied with its own.

## How it shows a feeling

Never with a face. A feeling is said with four things, tried in this order, and most need only the first two or three.

::: example grid four nocode
<div style="display:grid;gap:.75rem;align-content:start">{{nil determined panel hidden}}<p class="sw-small"><b>1. The lean of the body.</b> Upright, leaning in, sitting, flat on the ground.</p></div>
<div style="display:grid;gap:.75rem;align-content:start">{{nil sad panel hidden}}<p class="sw-small"><b>2. Where the head sits.</b> Over the body, hanging in front of it, tipped to one side.</p></div>
<div style="display:grid;gap:.75rem;align-content:start">{{nil hello panel hidden}}<p class="sw-small"><b>3. The arms.</b> Up, down, on the hips, to the chin.</p></div>
<div style="display:grid;gap:.75rem;align-content:start">{{nil confused panel hidden}}<p class="sw-small"><b>4. One small mark.</b> Near the head, and only if the first three were not enough.</p></div>
:::

A mark is a few rays, a `z`, a question mark, a heart, a drop. One, never two, and never a mouth or a pair of eyes.

## Every feeling

Thirty-six, each with the moment it is for. Press a class to copy it, or copy the whole drawing.

::: nil

## Every feeling, live

With `sw-nil-live` each one does its own small thing: Hello waves, Tired nods off and jolts awake, Determined pushes and slips, Mind blown puts its head back on, Waiting taps a foot.

::: nil moving

- **The still drawing says the whole feeling.** With less motion asked for nothing moves, and nothing is lost.
- **One figure moves, and it rests between.** Most loops are a second of movement and a few seconds of standing.
- **It uses the motion tokens.** A beat is `--sw-time-5`, and the curves are the system's own.

::: note The one loop that is not a loader
Everywhere else in the system nothing goes round for ever unless it is waiting, working or live. Nil is the exception, on purpose, and the only one. It still sits inside `prefers-reduced-motion: no-preference`.
:::

## In a section

One figure, where the section has a moment of its own and little else to show.

::: example column
<section class="sw-cta" aria-labelledby="nil-ask">
{{nil please live hidden}}
<h2 class="sw-cta-title" id="nil-ask">The next one finds you</h2>
<p class="sw-cta-line">A new video most Tuesdays. One line by mail when it is out, and nothing else.</p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#in-a-section">{{icon mail 16}}Tell me by mail</a><a class="sw-btn" href="#in-a-section">{{brand youtube 16}}Subscribe</a></p>
</section>
:::

::: example column
<div class="sw-empty sw-empty-page" style="padding-block:var(--sw-space-5)">
{{nil looking live hidden}}
<p class="sw-empty-title">Nothing for "canal walks"</p>
<p class="sw-empty-line">Try one word, or a place.</p>
<form role="search" method="dialog" style="display:flex;gap:.5rem;width:min(100%,24rem);margin-top:var(--sw-space-3)"><label class="sw-input-with" style="flex:1"><span class="sw-sr">Search the site</span>{{icon search}}<input class="sw-input" type="search" value="canal walks"></label><button class="sw-btn sw-btn-ink" type="submit">Search</button></form>
</div>
:::

::: example grid two nocode
<div><div class="sw-empty sw-empty-page" style="padding-block:var(--sw-space-5)">{{nil hello live hidden}}<p class="sw-empty-title">Nothing here yet</p><p class="sw-empty-line">The first letter goes out on the first Sunday of the month.</p><p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#in-a-section">Tell me when it does</a></p></div><p class="sw-small"><b>An empty page.</b> Hello, Calm or Waiting.</p></div>
<div><div class="sw-empty sw-empty-page" style="padding-block:var(--sw-space-5)">{{nil determined live hidden}}<p class="sw-empty-title">Coming soon</p><p class="sw-empty-line">The course is being written. Six lessons of nine are done.</p><p class="sw-btns"><a class="sw-btn" href="#in-a-section">See the lessons so far</a></p></div><p class="sw-small"><b>Coming soon.</b> Determined, Thinking or In a hurry.</p></div>
<div><div class="sw-empty sw-empty-page" style="padding-block:var(--sw-space-5)">{{nil gaveup live hidden}}<p class="sw-empty-title">This page fell over</p><p class="sw-empty-line">It is the site's fault, and it has been noted.</p><p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#in-a-section">Try again</a></p></div><p class="sw-small"><b>A whole page that failed.</b> Gave up, Facepalm, Surprised or Sorry.</p></div>
<div><div class="sw-empty sw-empty-page" style="padding-block:var(--sw-space-5)">{{nil party live hidden}}<p class="sw-empty-title">You are in</p><p class="sw-empty-line">Check your mail for one line from me. That is all it takes.</p><p class="sw-btns"><a class="sw-btn" href="#in-a-section">Back to the first page</a></p></div><p class="sw-small"><b>A win.</b> Happy, Party, Proud or Love.</p></div>
<div><div class="sw-empty sw-empty-page" style="padding-block:var(--sw-space-5)">{{nil zen live hidden}}<p class="sw-empty-title">Back at nine</p><p class="sw-empty-line">The site is being moved. Nothing is lost.</p></div><p class="sw-small"><b>Planned quiet.</b> Zen, Asleep or Tired.</p></div>
<div><div class="sw-empty sw-empty-page" style="padding-block:var(--sw-space-5)">{{nil no live hidden}}<p class="sw-empty-title">This one is for members</p><p class="sw-empty-line">An account is free, and takes one line of mail.</p><p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#in-a-section">Make an account</a></p></div><p class="sw-small"><b>Not allowed.</b> No, or Please when it is an ask.</p></div>
<div><div class="sw-empty sw-empty-page" style="padding-block:var(--sw-space-5)">{{nil hurry live hidden}}<p class="sw-empty-title">Putting your files together</p><p class="sw-empty-line">About a minute. You can leave this page open.</p></div><p class="sw-small"><b>A long wait.</b> In a hurry, Waiting or Bored. A short one is a <a href="/components/loader/">loader</a>.</p></div>
<div><div class="sw-empty sw-empty-page" style="padding-block:var(--sw-space-5)">{{nil bye live hidden}}<p class="sw-empty-title">You are signed out</p><p class="sw-empty-line">See you next time.</p><p class="sw-btns"><a class="sw-btn" href="#in-a-section">Sign in again</a></p></div><p class="sw-small"><b>Leaving.</b> Bye, or Missing it.</p></div>
:::

## On a whole page

::: page "coming soon" 720
{{skip}}
{{bar Courses}}
<main id="main" class="sw-wrap sw-section">
<div class="sw-empty sw-empty-page">
{{nil determined live lg hidden}}
<h1 class="sw-empty-title">The editing course is being built</h1>
<p class="sw-empty-line">Six lessons of nine are done. The rest are on the way, one push at a time.</p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#main">{{icon mail 16}}Tell me when it opens</a><a class="sw-btn" href="#main">See the lessons so far</a></p>
</div>
</main>
{{foot short}}
:::

::: page "you are in" 720
{{skip}}
{{bar}}
<main id="main" class="sw-wrap sw-section">
<div class="sw-empty sw-empty-page">
{{nil party live lg hidden}}
<h1 class="sw-empty-title">You are in</h1>
<p class="sw-empty-line">One line from me is on its way to your mail. Press the link in it and that is all.</p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#main">{{icon play 16}}Watch the newest video</a><a class="sw-btn" href="#main">The first page</a></p>
</div>
</main>
{{foot short}}
:::

The short page for a wrong address is in [States](/patterns/states/).

## Where it goes

- A page or a section that has little else to show: nothing here yet, coming soon, not there, failed, a win, an ask, a goodbye.
- One figure in a view. Never two.
- A thing that went wrong inside a page is still a [note](/components/note/), and a list with nothing in it is still an [icon in a tile](/components/empty/).
- Never on a photograph, never as an icon in a button or a row, and never to fill a gap that had nothing to say.
- A short wait is a [loader](/components/loader/). The figure is for a wait long enough to read a line.

## The words beside it

The figure carries the feeling, so the words can be plain. They say what happened and what to do next, as on any other page. The joke, if there is one, is the figure's own bad luck. It is never the reader's mistake.

## Sizes

::: example
<div class="ds-spec" style="align-items:end;justify-content:center">
{{nil hello sm hidden}}
{{nil hello hidden}}
{{nil hello lg hidden}}
</div>
:::

The line grows with the drawing, so do not show it smaller than `sw-nil-sm`.

## Accessibility

- When the figure is the only thing saying something, it is a picture: `role="img"` and an `aria-label` that says what is happening, and not the feeling alone. "A small figure sits on the ground with its knees up, tired", not "Tired".
- When the words beside it already say it, the figure is `aria-hidden="true"`, and the label is left out. Every example with a title on this page is written that way.
- The drawing is the colour of the words on the ground of the page, so it has their contrast in both themes.
- With less motion asked for, nothing moves and a change of feeling is a cut.

```html
<svg class="sw-nil sw-nil-tired" viewBox="0 0 120 120" aria-hidden="true">…</svg>
<p class="sw-empty-title">Back in an hour</p>
```

## Do and do not

::: do
<div class="sw-empty sw-empty-page" style="padding-block:var(--sw-space-4)">{{nil tired hidden}}<p class="sw-empty-title">Back in an hour</p><p class="sw-empty-line">The site is being moved. Nothing is lost.</p></div>
---
One figure, a plain title, one line. The figure says how it feels; the words say what is happening.
:::

::: dont
<div class="sw-btns" style="--sw-nil-size:1.25rem"><button class="sw-btn" type="button">{{nil happy hidden}}Saved</button><button class="sw-btn" type="button">{{nil sad hidden}}Delete</button></div>
---
The figure as an icon. In a button or a row it is too small to read and it says nothing the word did not. That is an [icon](/foundations/icons/).
:::

::: dont
<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:1rem">{{nil happy sm live hidden}}{{nil dancing sm live hidden}}{{nil party sm live hidden}}</div>
---
Three in one view, all moving, to fill a space. One, where the page has little else to show, or none.
:::

## Another feeling

Write it as one sentence first. If the sentence needs a face, it is not a feeling for Nil.

```text
The line figure, [feeling]: body [upright / leaning / sitting / lying],
head [up / down / tilted], arms [doing what],
one mark: [none / heart / question mark]. Same circle, same line, no face.
```

Then give it its numbers in `site/nil.mjs`, which is the one list of feelings: how far each joint is turned, the mark, and the steps of its loop. `node site/nil.mjs --write` puts them into the stylesheet, and a test reads every one for the frame, the ground, the loop and the room between its lines.

For a picture made by an image generator, and not for a page, use this instead:

```text
Minimal line drawing of a small stick figure. Its head is one empty
circle with no face. Single thin black lines with round ends for the
body, arms and legs, and no line touches another except at a joint.
About five heads tall, standing on one thin grey ground line.
Plain light grey background, no colour, no shading.
The figure is [feeling and pose].
```

## Related

::: cards
- box [Empty](/components/empty/) What a list or a page shows when there is nothing in it yet
- compass [A page that is not there](/patterns/not-found/) The whole page a wrong address lands on
- layers [States](/patterns/states/) Empty, loading, failed, signed out
- zap [Icons that move](/motion/icons/) The loops for a thing that waits, works or is live
:::
