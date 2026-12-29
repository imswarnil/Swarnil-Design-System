---
title: Icons
summary: A drawing that says what a thing is, set beside the word for it. Never decoration.
group: The look
order: 50
icon: grid
---

An icon is information. It says the same thing as the word beside it, a little faster, to someone who is scanning and not reading.

::: example column left
<ul class="sw-rows" style="width:100%">
<li><a class="sw-row" href="#what-an-icon-is-for"><span class="sw-tile">{{icon play}}</span><span><span class="sw-row-name">Coffee before code</span><span class="sw-row-line">Video · 9 min</span></span></a></li>
<li><a class="sw-row" href="#what-an-icon-is-for"><span class="sw-tile">{{icon pen}}</span><span><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">Writing · 6 min</span></span></a></li>
<li><a class="sw-row" href="#what-an-icon-is-for"><span class="sw-tile">{{icon cap}}</span><span><span class="sw-row-name">A first site, start to finish</span><span class="sw-row-line">Course · 12 lessons</span></span><span class="sw-row-end">{{icon lock 16}}Members</span></a></li>
</ul>
:::

Three rows, three kinds of thing, and you know which is which before you read a title.

## What an icon is for

::: example grid nocode
<div><p class="sw-cluster"><span class="sw-tile">{{icon play}}</span><span class="sw-tile">{{icon pen}}</span><span class="sw-tile">{{icon cap}}</span></p><p class="sw-small"><b>What kind of thing this is.</b> A video, a post, a course. The job that matters most in a list of mixed things</p></div>
<div><p class="sw-cluster"><button class="sw-btn" type="button">{{icon copy}}Copy link</button></p><p class="sw-small"><b>What a button does.</b> The same drawing on the same action every time</p></div>
<div><p class="sw-cluster sw-ui">{{icon lock}}Members<span class="sw-quiet sw-cluster">{{icon check}}Finished</span></p><p class="sw-small"><b>What state a thing is in.</b> A lock on a lesson for members, a tick on one you have finished</p></div>
:::

What an icon is **not** for: filling a gap, making a heading look finished, or sitting beside every line of a list because the list looked bare. If you could take the icon away and nobody would know less, take it away.

## One hand

::: example two nocode
<div>{{art icon-grid}}<p class="sw-small"><b>How each is drawn.</b> A grid of twenty-four, a stroke of two and no fill, round at the ends and the corners</p></div>
<div><p style="display:grid;grid-template-columns:repeat(3,auto);justify-content:space-evenly;align-content:space-evenly;gap:1.5rem;aspect-ratio:16/9;padding:1rem">{{icon play 32}}{{icon pen 32}}{{icon cap 32}}{{icon camera 32}}{{icon map 32}}{{icon mail 32}}</p><p class="sw-small"><b>Six of them.</b> Different drawings, and you can tell one hand made all six</p></div>
:::

The drawings are Lucide's. The system carries 196 of them, each under a name that says what it means here: `cap` is a course, `pen` is writing, `rail` is a sidebar. An icon takes the colour of its words, so it follows the theme and the three voices without being told.

::: example
<span class="sw-cluster">{{icon video}} In ink</span>
<span class="sw-cluster sw-quiet">{{icon video}} In the second voice</span>
<span class="sw-cluster sw-small">{{icon video 16}} In small print</span>
:::

## Sizes

Five sizes sit beside words, each matched to a size of type. A sixth is for an icon that stands alone.

::: example nocode
<div class="ds-spec-row">
<figure>{{icon play 14}}<figcaption>14</figcaption></figure>
<figure>{{icon play 16}}<figcaption>16</figcaption></figure>
<figure>{{icon play}}<figcaption>18</figcaption></figure>
<figure>{{icon play 20}}<figcaption>20</figcaption></figure>
<figure>{{icon play 24}}<figcaption>24</figcaption></figure>
<figure>{{icon play 32}}<figcaption>32</figcaption></figure>
</div>
:::

| Class | Pixels | Beside |
| --- | --- | --- |
| `sw-icon sw-icon-xs` | 14 | A caption, a tag |
| `sw-icon sw-icon-sm` | 16 | Small print, a small button |
| `sw-icon` | 18 | Words at the size of a button or a row. This is `--sw-icon` |
| `sw-icon sw-icon-md` | 20 | Running text, a title in a row |
| `sw-icon sw-icon-lg` | 24 | A heading. This is `--sw-icon-lg` |
| `sw-icon sw-icon-xl` | 32 | Nothing: an icon alone, on an empty page or a large tile. Its stroke is a little thinner so that it does not look heavy |

Pick the size that matches the words. An icon larger than its words shouts over them, and one smaller looks like a speck.

## Putting one on a page

All of them are in one file, `/icons.svg`, and a page points at one by name. In a button the icon goes before the words, and the button already knows the gap.

::: example
<button class="sw-btn sw-btn-ink">{{icon play}}Watch</button>
<button class="sw-btn">{{icon copy}}Copy link</button>
<button class="sw-btn sw-btn-icon" aria-label="Search">{{icon search}}</button>
:::

```html
<svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#play"/></svg>
```

- **Say `aria-hidden="true"`** when the icon is beside its word. The word is the name. A screen reader should not hear both.
- **An icon alone needs a name.** Put `aria-label` on the button or the link that holds it. See [Button](/components/button/).
- **Serve the file from your own site.** A browser will not draw a `<use>` that points at another site, so copy `icons.svg` next to your pages and do not link to this one.

## A tile

When a row or a card has no picture, it shows its icon on a square of the soft ground. That square is `sw-tile`, and it comes in three sizes. `sw-tile-ink` turns it to ink, for the one tile on a page that should be found first. A tile can hold a picture instead, and then it is a small square photograph with the same corners.

::: example
<span class="sw-tile sw-tile-sm">{{icon pen 16}}</span>
<span class="sw-tile">{{icon pen}}</span>
<span class="sw-tile sw-tile-lg">{{icon pen 24}}</span>
<span class="sw-tile sw-tile-ink">{{icon pen}}</span>
:::

## Every icon

Press one to copy its name.

::: icons

## Marks of other places

Some drawings are not the system's own. They are the marks of other places: where a link leads, what a project is built with. The system carries 55, from Simple Icons, under `brand-` and the name.

::: example
<a class="sw-btn" href="#marks-of-other-places">{{brand youtube}}Watch on YouTube</a>
<a class="sw-btn" href="#marks-of-other-places">{{brand github}}Read the code</a>
:::

```html
<svg class="sw-icon sw-brand" aria-hidden="true"><use href="/icons.svg#brand-youtube"/></svg>
```

Each of these is its owner's trademark, and that sets how they may be used.

- **Only to point at the owner.** A link to a channel, a profile, a repository. The language a project is written in. Nothing else.
- **In one colour, the page's ink.** Never in the brand's own colour. A red mark would be the only colour on the page, and it would not be yours.
- **Never as decoration, and never to suggest that a place approves of you.** A wall of marks under "as seen on" is both.

::: brands

## Licences

| What | From | Licence |
| --- | --- | --- |
| The 196 icons | Lucide | ISC. The drawings that came to Lucide from Feather are under the MIT licence |
| The 55 marks | Simple Icons | CC0 for the drawings. Each mark is still its owner's trademark |

Both sets were copied into the system once, so nothing is installed and nothing is fetched. The licence texts travel with them.

## Rules

::: do
<button class="sw-btn">{{icon save}}Save</button>
---
An icon with its word. The drawing is recognised, the word is certain.
:::
::: dont
<span class="sw-cluster"><button class="sw-btn sw-btn-icon" aria-label="Unclear">{{icon shapes}}</button><button class="sw-btn sw-btn-icon" aria-label="Unclear">{{icon stamp}}</button><button class="sw-btn sw-btn-icon" aria-label="Unclear">{{icon wand}}</button></span>
---
A row of icons with no words. Each one is a guess, and people do not press what they have to guess at.
:::

::: do
<ul style="display:grid;gap:.5rem"><li class="sw-ui">One stylesheet, nothing to install</li><li class="sw-ui">Light and dark from the same seven greys</li><li class="sw-ui">Every page also as plain Markdown</li></ul>
---
A list of plain statements is a list. It needs nothing in front of each line.
:::
::: dont
<ul style="display:grid;gap:.5rem"><li class="sw-ui sw-cluster">{{icon zap}}One stylesheet, nothing to install</li><li class="sw-ui sw-cluster">{{icon star}}Light and dark from the same seven greys</li><li class="sw-ui sw-cluster">{{icon wand}}Every page also as plain Markdown</li></ul>
---
A decoration in front of each line. None of the three drawings tells you anything the words did not.
:::

- An icon says what a thing is, what a button does, or what state something is in. If it does none of these, it goes.
- The same drawing means the same thing everywhere. `play` is never "start a download".
- One hand. No filled icons beside stroked ones, no second set, no emoji standing in for an icon.
- An icon is the colour of its words. It is never tinted on its own.
- Few icons outside the bar. A page of text with an icon on every heading is a page that does not trust its headings.

## The classes

::: classes icon
