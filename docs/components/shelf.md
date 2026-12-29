---
title: Shelf
summary: A list in named groups. Each group's name, one line and a photograph stand at the side, and its things are rows beside them.
group: Display
order: 118.7
css: shelf
icon: folder
---

::: example column
<div class="sw-shelf ds-fit">
<section class="sw-shelf-group" aria-labelledby="sh-coffee">
<div class="sw-shelf-side"><h3 class="sw-shelf-name" id="sh-coffee">Coffee</h3><p class="sw-shelf-line">Before any of the above.</p>
<figure class="sw-shelf-pic"><img src="/assets/photos/coffee-brew.jpg" alt="Coffee dripping from a cone into a glass jug on a scale" width="1600" height="1067" loading="lazy"><figcaption>The cone and the jug. Four minutes, most mornings.</figcaption></figure></div>
<ul class="sw-rows">
<li><div class="sw-row"><span class="sw-tile">{{icon coffee}}</span><span class="sw-row-text"><span class="sw-row-name">A pour-over cone and a glass jug</span><span class="sw-row-line">Slow enough that it counts as a break.</span><span class="sw-row-notes"><span>A gift</span><span>Since 2021</span></span></span></div></li>
<li><div class="sw-row"><span class="sw-tile">{{icon timer}}</span><span class="sw-row-text"><span class="sw-row-name">A small scale with a timer</span><span class="sw-row-line">Fifteen grams, and four minutes. It is the timer that matters.</span><span class="sw-row-notes"><span>Bought new</span><span>Since 2022</span></span></span></div></li>
<li><div class="sw-row"><span class="sw-tile">{{icon store}}</span><span class="sw-row-text"><span class="sw-row-name">Beans from the shop on the corner</span><span class="sw-row-line">Whatever they roasted that week.</span><span class="sw-row-notes"><span>Every two weeks</span><span>Since 2020</span></span></span></div></li>
</ul>
</section>
<section class="sw-shelf-group" aria-labelledby="sh-skin">
<div class="sw-shelf-side"><h3 class="sw-shelf-name" id="sh-skin">Skin</h3><p class="sw-shelf-line">Three things on one shelf, and no fourth.</p></div>
<ul class="sw-rows">
<li><div class="sw-row"><span class="sw-tile">{{icon sun}}</span><span class="sw-row-text"><span class="sw-row-name">A sunscreen, factor 50</span><span class="sw-row-line">Every morning, summer or not.</span><span class="sw-row-notes"><span>A chemist</span><span>Since 2020</span></span></span></div></li>
<li><div class="sw-row"><span class="sw-tile">{{icon hand}}</span><span class="sw-row-text"><span class="sw-row-name">A plain moisturiser</span><span class="sw-row-line">No scent, and no promises on the label.</span><span class="sw-row-notes"><span>A chemist</span><span>Since 2022</span></span></span></div></li>
</ul>
</section>
</div>
:::

A long list reads better when the name of each group stays in view. On a wide window the side of a group keeps to the top of the window while its rows pass, and lets go at the end of the group. On a narrow one the side comes first and the rows follow, full width.

## The parts of it

::: anatomy
<div class="sw-shelf ds-fit">
<section class="sw-shelf-group">
<div class="sw-shelf-side"><p class="sw-shelf-name">Desk</p><p class="sw-shelf-line">Where the writing and the cutting happen.</p>
<figure class="sw-shelf-pic"><img src="/assets/photos/desk-minimal.jpg" alt="A closed laptop, a pair of glasses and a mouse on a wooden desk" width="1600" height="1067" loading="lazy"><figcaption>The laptop and the glasses, on a good day.</figcaption></figure></div>
<ul class="sw-rows">
<li><div class="sw-row"><span class="sw-tile">{{icon screen}}</span><span class="sw-row-text"><span class="sw-row-name">A thin laptop</span><span class="sw-row-line">Everything on this page runs on it.</span></span></div></li>
<li><div class="sw-row"><span class="sw-tile">{{icon keyboard}}</span><span class="sw-row-text"><span class="sw-row-name">A mechanical keyboard</span><span class="sw-row-line">The third. The first two met coffee.</span></span></div></li>
</ul>
</section>
</div>
---
.sw-shelf-name | The group's name | A heading of the page. The rows start level with it | top
.sw-shelf-line | One line | What the group is for, not what is in it | left
.sw-shelf-pic | A photograph | One picture stands for the group. Its caption says what it shows | bottom
.sw-rows | The things | [Rows](/components/rows/), as they are anywhere | right
:::

| Piece | Class | What it is |
| --- | --- | --- |
| The whole list | `sw-shelf` | One column of groups |
| A group | `sw-shelf-group` | A `section` with a hairline over it. A third of the width for the side, the rest for the rows |
| The side | `sw-shelf-side` | The name, the line and the picture. It keeps to the top of the window on a wide one |
| The name | `sw-shelf-name` | A real heading (`h2` or `h3`). It may open with an icon |
| The line | `sw-shelf-line` | One sentence, in the lighter ink |
| The picture | `sw-shelf-pic` | A `figure`: an `img` at three to two, and a `figcaption` |

## With and without a picture

A group has a photograph when there is an honest one of it. When there is none the side is two lines of words, and that is a finished group.

::: do
<div class="sw-shelf-side ds-fit-sm"><p class="sw-shelf-name">Services</p><p class="sw-shelf-line">Paid by the month, and looked at again once a year.</p></div>
---
No photograph of a server exists, so there is none. The name and the line are enough.
:::
::: dont
<div class="sw-shelf-side ds-fit-sm"><p class="sw-shelf-name">Services</p><p class="sw-shelf-line">Paid by the month.</p><div class="sw-shelf-pic"><div style="aspect-ratio:3/2;border-radius:var(--sw-radius-2);background:var(--sw-soft)"></div></div></div>
---
A grey block, or a drawing of a cloud, put there so that every group looks the same.
:::

## Rules

- Three to seven groups, each with three things or more. A group of one is a row in another group.
- A group's name is a noun the reader would use: "Desk", not "Productivity".
- One picture a group, of the things where they are used. Never one the maker took.
- The side holds nothing to press. A link belongs on a row.

## Accessibility

- Each group is a `section` named by its heading with `aria-labelledby`, so a screen reader can move from group to group.
- The picture has `alt` words that say what is in it. The caption adds what the picture cannot say.
- The side keeps to the top by `position: sticky` alone. Nothing is moved by script, and nothing covers the rows.

## Related

- [Things I use](/patterns/uses/): the page it was made for.
- [Filter](/components/filter/): narrows a shelf, and hides a group that is left empty.
- [Rows](/components/rows/), [Tile](/components/tile/), [Figure](/components/figure/), [Head](/components/head/).
