---
title: Marquee
summary: A row that drifts sideways and comes round again. It stops under the pointer, and it is a plain row when less motion is asked for.
group: Media
order: 136
css: marquee
icon: repeat
---

::: example
<div class="sw-stack sw-stack-4" style="width:100%">
<div class="sw-marquee" data-sw-marquee style="--sw-marquee-gap:var(--sw-space-3)">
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
<div class="sw-marquee sw-marquee-back" data-sw-marquee>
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
</div>
:::

For a row of small things of one kind that nobody has to read in order: what a thing is made with, a strip of small pictures. It is the one part that moves without being asked, so it gets the least important content on the page, and a page gets one.

## Moving, and standing still

::: example two
<div><div class="sw-marquee" data-sw-marquee>
<ul class="sw-marquee-track" tabindex="0" aria-label="What this site is made with">
<li>{{icon code 16}}HTML</li>
<li>{{icon text 16}}One stylesheet</li>
<li>{{icon image 16}}Photographs</li>
<li>{{icon video 16}}Video</li>
<li>{{icon pen 16}}Markdown</li>
</ul>
</div><p class="sw-small"><b>With the script.</b> A copy of the items is written after the first, hidden from screen readers and the keyboard. The row slides by exactly one copy and starts again. Rest the pointer on it and it stops</p></div>
<div><div class="sw-marquee">
<ul class="sw-marquee-track" aria-label="What this site is made with">
<li>{{icon code 16}}HTML</li>
<li>{{icon text 16}}One stylesheet</li>
<li>{{icon image 16}}Photographs</li>
<li>{{icon video 16}}Video</li>
<li>{{icon pen 16}}Markdown</li>
</ul>
</div><p class="sw-small"><b>Without it, or with less motion asked for.</b> No copy, and nothing moves: the row wraps onto as many lines as it needs. Both are complete</p></div>
:::

```html
<div class="sw-marquee" data-sw-marquee>
	<ul class="sw-marquee-track" tabindex="0" aria-label="The nine groups of tokens">
		<li>Colour</li>
		<li>On a picture</li>
		<li>Code</li>
	</ul>
</div>
```

- A row too short to fill its box gets as many copies as it takes.
- The copy can also be written by hand, each item with `aria-hidden="true"`, and then no script is needed at all.
- `sw-marquee-back` sends a row the other way. Two rows that pass each other are the most this part should ever do.
- Pictures are small, all one height and one shape.

## How fast

Slowly. Each item takes `--sw-hold`, four seconds, to pass, so a row of nine comes round in thirty-six, and a longer row moves at the same pace. Set `--sw-marquee-time` on the track only when a row has to match something else on the page. The two ends fade out, so items are never cut by an edge.

## On a page

At the foot of a project, under what matters: the things it is made with. The project here is a sample.

::: example column
<section class="sw-stack sw-stack-4 ds-fit-lg ds-fit-mid">
<div class="sw-stack sw-stack-2"><p class="sw-h2">Receipts</p><p class="sw-quiet">A small tool that adds up a month of receipts and says where the money went.</p></div>
<dl class="sw-facts sw-facts-over"><div><dt>Kind</dt><dd>Tool</dd></div><div><dt>Runs</dt><dd>In a browser</dd></div><div><dt>Costs</dt><dd>Nothing</dd></div></dl>
<div class="sw-head sw-head-sm">{{icon box}}<h3 class="sw-head-title">Made with</h3></div>
<div class="sw-marquee" data-sw-marquee>
<ul class="sw-marquee-track" tabindex="0" aria-label="What Receipts is made with">
<li>HTML</li>
<li>One stylesheet</li>
<li>One script</li>
<li>A spreadsheet</li>
<li>No server</li>
<li>No account</li>
<li>No font file</li>
</ul>
</div>
</section>
:::

## Rules

::: do
<ul class="sw-marquee-track" style="width:100%;justify-content:center"><li>Colour</li><li>Type</li><li>Space</li><li>Shape</li></ul>
---
Names of tools, places, kinds of thing. Lose any one and the row says the same.
:::
::: dont
<ul class="sw-marquee-track" style="width:100%;flex-wrap:nowrap;overflow:hidden"><li style="color:var(--sw-ink)">Half price until Friday.</li><li><span class="sw-btn sw-btn-sm sw-btn-ink">Buy now</span></li><li style="color:var(--sw-ink)">Half price until Fri</li></ul>
---
A sentence, an offer, a date, or a link someone needs. Words that move are read by chasing them, and a link that moves is pressed by luck.
:::

- Each item is a name: one to three words, no full stop.
- No headline in a marquee. If it matters, it stands still.
- Anything the reader must read, compare or press goes in a list, or in a [carousel](/components/carousel/), which waits for the reader.

## Accessibility

- Anything that moves for more than five seconds needs a way to stop it. It stops while the pointer is over it, and while it or anything inside it has the keyboard, so keep `tabindex="0"` on the track.
- With less motion asked for it does not move, and every item is on screen at once.
- The copies are hidden from screen readers and cannot take focus. The list is read once.
- The list has an `aria-label` that says what the names are: "The nine groups of tokens".
- Nothing in it is the only route to anything.

## Related

[Carousel](/components/carousel/), [Tag](/components/tag/), [Motion principles](/motion/principles/).
