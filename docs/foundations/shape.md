---
title: Shape
summary: Three corners and a pill, one hairline, one ring for the keyboard, and one shadow for the few things that float.
group: The look
order: 40
icon: shapes
---

There are four corners, and a thing gets its corner from what it **is**, not from how it looks best on the day.

::: example nocode
<div class="ds-spec-row"><figure><span class="ds-corner" style="border-radius:var(--sw-radius-1)"></span><figcaption>6</figcaption></figure><figure><span class="ds-corner" style="border-radius:var(--sw-radius-2)"></span><figcaption>14</figcaption></figure><figure><span class="ds-corner" style="border-radius:var(--sw-radius-3)"></span><figcaption>20</figcaption></figure><figure><span class="ds-corner" style="border-radius:var(--sw-radius-pill)"></span><figcaption>pill</figcaption></figure></div>
:::

## Corners

Two questions settle almost every case. Can you press it? Then it is a pill. Otherwise, how big is it? The bigger the thing, the bigger the corner.

::: example four nocode
<div><p class="sw-cluster"><button class="sw-btn">A button</button><span class="sw-tag">A tag</span></p><input class="sw-input" value="A field" aria-label="A field with one line"><p class="sw-small"><b>The pill.</b> What you press, or type one line into</p></div>
<div><p class="sw-cluster"><code class="sw-mono" style="padding:.125rem .375rem;border-radius:var(--sw-radius-1);background:var(--sw-soft)">a word of code</code><label class="sw-check"><input type="checkbox" checked><span>A tick box</span></label></p><p class="sw-small"><b>6 pixels.</b> Something small inside a line</p></div>
<div><img src="/assets/photos/desk-coffee.jpg" alt="A laptop, a notebook and a cup of coffee on a wooden desk" width="1600" height="1067" class="sw-round" style="width:100%;aspect-ratio:16/9;object-fit:cover" loading="lazy"><p class="sw-small"><b>14 pixels.</b> Something that holds content: a picture, a box of code, a field with several lines</p></div>
<div><div class="sw-menu-panel" style="position:static;min-width:0;width:100%"><a href="#corners">{{icon copy}}Copy link</a><a href="#corners">{{icon print}}Print</a></div><p class="sw-small"><b>20 pixels.</b> A panel over the page: a menu, a window, a large picture</p></div>
:::

| Corner | Value | What gets it |
| --- | --- | --- |
| `--sw-radius-pill` | A full round end | What you press or type one line into: a button, a tag, a tab, a field |
| `--sw-radius-1` | 6 pixels | Something small inside a line: a word of code, a tick box, the ring round a link |
| `--sw-radius-2` | 14 pixels | Something that holds content: a picture in a card, a box of code, a field with several lines |
| `--sw-radius-3` | 20 pixels | A panel over the page: a menu, a window that opens, a large picture |

A thing that sits inside another has the smaller corner of the two. The square in the mark is the one shape with a corner of its own. See [Mark](/components/mark/).

## The hairline

One rule, one pixel, in `--sw-line`. It goes **between** things: two rows of a list, a page and its foot, a section and the next when the break has to be seen.

::: example column left
<ul class="sw-rows" style="width:100%">
<li><a class="sw-row" href="#the-hairline"><span><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">Eleven viewings and one question.</span></span></a></li>
<li><a class="sw-row" href="#the-hairline"><span><span class="sw-row-name">The first month, in receipts</span><span class="sw-row-line">What it cost, added up.</span></span></a></li>
<li><a class="sw-row" href="#the-hairline"><span><span class="sw-row-name">Coffee before code</span><span class="sw-row-line">A morning, start to first commit.</span></span></a></li>
</ul>
:::

A hairline separates. It does not surround: the moment a rule goes all the way round a thing it has become a box, and the system has [rows before boxes](/start/principles/).

The outline of a field is not a hairline. It is the same pixel in a darker grey, `--sw-ink-3`, because a place to type has to be found and a hairline is allowed to be faint. See [Colour](/foundations/colour/).

## The one shadow

There is one shadow, `--sw-float`, and it means one thing: **this is over the page, and the page is still underneath.** Only three kinds of thing float: a menu, a window that opens, and a message that has to be seen. Each has the page's own colour, a hairline, the largest corner and the shadow.

::: example soft
<div class="sw-menu-panel" style="position:static">
<a href="#the-one-shadow">{{icon copy}}Copy link</a>
<a href="#the-one-shadow">{{icon print}}Print</a>
<a href="#the-one-shadow">{{icon share}}Share</a>
</div>
:::

Nothing else has a shadow. A card is not over anything. It is on the page.

::: do
<div class="sw-card" style="width:12rem"><span class="sw-card-pic"><img src="/assets/photos/canal-evening.jpg" alt="A canal between two rows of old houses at dusk" width="1600" height="1067" loading="lazy"></span><div><p class="sw-card-name">The canal at six</p><p class="sw-card-notes">Video · 9 min</p></div></div>
---
A card is a picture with words under it. Nothing is drawn round it.
:::
::: dont
<div style="width:12rem;padding:.625rem;border-radius:1.25rem;background:var(--sw-bg);box-shadow:0 .5rem 1.5rem rgb(0 0 0/.16)"><img src="/assets/photos/canal-evening.jpg" alt="A canal between two rows of old houses at dusk" width="1600" height="1067" style="aspect-ratio:16/9;object-fit:cover;border-radius:.875rem" loading="lazy"><p class="sw-card-name" style="margin-top:.5rem">The canal at six</p><p class="sw-card-notes">Video · 9 min</p></div>
---
A shadow under a card. Six of them on a page and the page is a row of floating boxes.
:::

## The ring

When someone moves through a page with the keyboard, the thing they are on gets a ring: two pixels of ink, with three pixels of air between it and the thing. The base stylesheet draws it for every element, so a new part has it without asking.

::: example
<button class="sw-btn ds-ringed">This is what Tab lands on</button>
<button class="sw-btn sw-btn-ink ds-ringed">On ink, the air is what shows it</button>
<a class="sw-tag ds-ringed" href="#the-ring">A tag</a>
:::

Those are drawn with the ring on so that you can see it. Press Tab anywhere on this page for the real one.

| Token | Value | What it is |
| --- | --- | --- |
| `--sw-ring` | 2px | The thickness of the ring |
| `--sw-ring-gap` | 3px | The air between the ring and the thing |

A ring drawn tight against an ink button would vanish into it. With a gap it can be seen on every ground the system has. A field shows the keyboard another way: its outline turns to ink and doubles, on the inside, so that nothing beside it moves.

Never remove the ring. If it looks wrong on something, the corner or the gap is what to fix.

## Rules

::: do
<aside class="sw-note sw-note-soft" style="max-width:16rem"><div><p><strong>Members only</strong></p><p>The last two lessons need an account.</p></div></aside>
---
A ground sets a thing apart. That is enough.
:::
::: dont
<aside style="max-width:16rem;padding:1rem 1.5rem;border:1px solid var(--sw-ink-3);border-radius:.875rem;background:var(--sw-soft);font-size:.9375rem;line-height:1.5;color:var(--sw-ink-2)"><p><strong class="sw-strong">Members only</strong></p><p>The last two lessons need an account.</p></aside>
---
A ground and an outline on the same thing. One of them is doing nothing.
:::

- A corner is one of the four. Never 8 pixels because it looked nice.
- What you press is a pill. A square button is from another system.
- A hairline goes between things, never round one.
- One shadow, and only under what floats over the page.
- Nothing grows, lifts or gains a shadow under the pointer. It answers with the soft ground.
- The ring is never taken away.

## Every shape token

::: tokens shape
