---
title: Marquee
summary: A row that drifts sideways and comes round again. It stops under the pointer, and it is a plain row when less motion is asked for.
group: Media
order: 136
css: marquee
icon: repeat
---

::: example flush
<div class="sw-marquee" data-sw-marquee style="width:100%;padding-block:2rem">
<ul class="sw-marquee-track" tabindex="0" aria-label="The nine groups of tokens">
<li>Colour</li>
<li>On a picture</li>
<li>Code</li>
<li>Type</li>
<li>Space</li>
<li>Measure</li>
<li>Shape</li>
<li>Motion</li>
<li>Layers</li>
</ul>
</div>
:::

## When to use it

- For a row of small things of one kind that nobody has to read in order: what a thing is made with, where it has been shown, a strip of small pictures.
- When the row says "there are a lot of these" better than it says any one of them.

It is the one part in the system that moves without being asked. So it gets the least important content on the page, and a page gets one.

Anything the reader must read, compare or press goes in a list. Things to move through one at a time go in a [carousel](/components/carousel/), which waits for the reader.

## How it works

The row is a list. With `data-sw-marquee`, the script writes a copy of the items after the first, hidden from screen readers and from the keyboard, and that copy is what lets the row come round without a gap. A row too short to fill its box gets as many copies as it takes. The row then slides by exactly one copy and starts again.

Without the script there is no copy and nothing moves: the row wraps onto as many lines as it needs. The same happens when the reader has asked for less motion. Both are complete.

```html
<div class="sw-marquee" data-sw-marquee>
	<ul class="sw-marquee-track" tabindex="0" aria-label="The nine groups of tokens">
		<li>Colour</li>
		<li>On a picture</li>
		<li>Code</li>
	</ul>
</div>
```

The copy can also be written by hand, each item with `aria-hidden="true"`, and then no script is needed at all. One copy is enough when the row is wider than the box it runs in.

## How fast

Slowly. Each item takes `--sw-hold`, four seconds, to pass, so a row of nine comes round in thirty-six. A longer row takes longer and moves at the same pace. Set `--sw-marquee-time` on the track only when a row has to match something else on the page.

It stops while the pointer is over it and while it, or anything inside it, has the keyboard. That is why the track has `tabindex="0"`: without it a row of plain words could not be stopped from the keyboard. The two ends fade out, so items arrive and leave and are never cut by an edge.

## Pictures

Small pictures, all one height and one shape. `sw-marquee-back` sends a row the other way; two rows that pass each other are the most this part should ever do.

::: example flush
<div class="sw-marquee sw-marquee-back" data-sw-marquee style="width:100%;padding-block:2rem;--sw-marquee-gap:var(--sw-space-3)">
<ul class="sw-marquee-track" tabindex="0" aria-label="Pictures from the road">
<li><img src="/assets/photos/alley.jpg" alt="A narrow cobbled alley" width="1600" height="1067"></li>
<li><img src="/assets/photos/canal-town.jpg" alt="A canal with small boats under gabled houses" width="1600" height="1067"></li>
<li><img src="/assets/photos/coast-cliffs.jpg" alt="Green cliffs falling to the sea" width="1600" height="1067"></li>
<li><img src="/assets/photos/santorini.jpg" alt="White houses on a hillside above the sea" width="1600" height="1067"></li>
<li><img src="/assets/photos/harbour-boat.jpg" alt="A wooden sailing boat in a harbour" width="1600" height="1067"></li>
<li><img src="/assets/photos/valley.jpg" alt="A river valley with pines and cliffs" width="1600" height="1067"></li>
<li><img src="/assets/photos/street-laundry.jpg" alt="Washing hung across a street" width="1600" height="1067"></li>
<li><img src="/assets/photos/mountain-road.jpg" alt="A road curving round a cliff" width="1600" height="1067"></li>
</ul>
</div>
:::

::: do
Names of tools, places, kinds of thing. Lose any one and the row says the same.
:::
::: dont
A sentence, an offer, a date, or a link someone needs. Words that move are read by chasing them, and a link that moves is pressed by luck.
:::

## Words

- Each item is a name: one to three words, no full stop.
- The list has an `aria-label` that says what the names are: "The nine groups of tokens".
- No headline in a marquee. If it matters, it stands still.

## Accessibility

- Anything that moves for more than five seconds needs a way to stop it. Here that is the pointer resting on it, or the keyboard reaching it, so keep `tabindex="0"` on the track.
- With less motion asked for it does not move, and every item is on screen at once.
- The copies are hidden from screen readers and cannot take focus. The list is read once.
- Nothing in it is the only route to anything.
