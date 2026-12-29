---
title: Now
summary: The parts of a Now page, and a small card for one thing being listened to, watched or read. Typed in by hand, and nothing on it moves.
group: Display
order: 118.2
icon: clock
css: now
---

::: example column
<div class="sw-np ds-fit-md" aria-current="true"><span class="sw-np-cover">{{icon audio 24}}</span><div class="sw-np-says"><span class="sw-np-from">{{brand spotify 14}}Spotify<span class="sw-tag">On repeat</span></span><b class="sw-np-name">Low Tide, Side A</b><span class="sw-np-by">Harbour Lights</span><span class="sw-np-bar" style="--sw-at: 40%" role="img" aria-label="Track 4 of 10"></span><span class="sw-np-note">Track 4 of 10</span></div></div>
:::

## When to use it

On a [Now page](/patterns/now/), and in a sidebar where one line about this month is welcome. Not as a player: it plays nothing and it reads nothing from another service.

## The card

| Piece | Class | What it is |
| --- | --- | --- |
| The card | `sw-np` | A cover and the words beside it. `aria-current="true"` on the one that is on at the moment puts its cover in ink |
| The cover | `sw-np-cover` | A square: a picture if there is one, and if not the icon for the kind of thing |
| Where it is from | `sw-np-from` | A mark and a word, and a [tag](/components/tag/) for how it stands: on repeat, finished, next |
| Its name | `sw-np-name` | The track, the show, the book |
| Who made it | `sw-np-by` | The artist, the season, the author |
| How far in | `sw-np-bar` | A thin bar that stands still. Set `--sw-at` to a percentage |
| A line of your own | `sw-np-note` | Why, or the place in it, in words |

::: example column
<ul class="sw-np-list ds-fit-md">
<li><div class="sw-np"><span class="sw-np-cover"><img src="/assets/photos/film-camera.jpg" alt="" width="1600" height="1060" loading="lazy"></span><div class="sw-np-says"><span class="sw-np-from">{{brand youtube 14}}YouTube<span class="sw-tag">Finished</span></span><b class="sw-np-name">One roll, one town</b><span class="sw-np-by">A walk with thirty-six frames</span></div></div></li>
<li><div class="sw-np"><span class="sw-np-cover">{{icon book 24}}</span><div class="sw-np-says"><span class="sw-np-from">Book</span><b class="sw-np-name">The Shape of a Room</b><span class="sw-np-by">L. Okafor</span><span class="sw-np-bar" style="--sw-at: 62%" role="img" aria-label="Page 180 of 290"></span><span class="sw-np-note">Page 180 of 290</span></div></div></li>
</ul>
:::

`sw-np-list` sets several one under another with a hairline between.

## In a sidebar

One card in a [widget](/components/widget/) is enough. It links to the Now page for the rest.

::: example
<section class="sw-widget sw-widget-soft ds-fit-sm"><h3 class="sw-widget-title">{{icon audio}}Listening to</h3><div class="sw-np" aria-current="true"><span class="sw-np-cover">{{icon audio 24}}</span><div class="sw-np-says"><b class="sw-np-name">Low Tide, Side A</b><span class="sw-np-by">Harbour Lights</span></div></div><a class="sw-btn sw-btn-sm" href="#in-a-sidebar">The rest of this month{{icon right 16}}</a></section>
:::

## The parts of the page

`sw-now` is the page, one column in the middle. Each `sw-now-part` has its name (`sw-now-name`: an icon, the words, and a small line for since when) and then one block of anything. From a tablet up the name stands to the left and stays in view while a long part goes by.

::: example column
<section class="sw-now-part ds-fit" aria-labelledby="ex-not"><h3 class="sw-now-name" id="ex-not">{{icon minus}}<span>Not doing<small>On purpose</small></span></h3><div class="sw-prose"><ul><li><strong>Talks.</strong> Two a year was one too many.</li><li><strong>A weekly letter.</strong> It goes out when there is something to send.</li></ul></div></section>
:::

## Rules

::: do
The place in it said twice: once by the bar, once in words under it.
:::
::: dont
A bar that moves, bars that bounce, or a cover that turns. Nothing here is live.
:::
::: do
A service's mark beside its name, to say where the thing can be found.
:::
::: dont
A count of plays, a rating out of five, or a "listen along" button.
:::

## Accessibility

- The bar is a picture of a number: give it `role="img"` and an `aria-label` that says the number, or leave it out and keep the words.
- The one that is on now is marked with `aria-current`, and a tag says so in words.
- A part's name is a heading, and the part is a `section` labelled by it.

## Related

[A Now page](/patterns/now/), [Widget](/components/widget/), [Tag](/components/tag/), [Rows](/components/rows/).
