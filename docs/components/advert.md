---
title: Advert
summary: The slot an advert goes in. It says what it is, it holds its place before anything loads, and it is filled only when you give it the number of an ad unit.
group: Page furniture
order: 150
css: ad
icon: megaphone
---

::: example
<aside class="sw-ad" style="--w:300;--h:170" aria-label="Advertisements">
<span class="sw-ad-says">Advertisements</span>
<div class="sw-ad-slot"><span>The slot</span><small>As wide and as tall as what will arrive</small></div>
</aside>
:::

Wherever an advert from an advert network will be shown, and only there. A link to something of your own is a [row](/components/rows/) or a [note](/components/note/), and it does not say "Advertisements".

## Try a kind

Seven kinds of slot. Press one to see it at its size, and turn **Filled** off to see the place it holds before anything arrives.

::: ad try

Filled, the slot here holds a stand-in that this page draws, so the size and the label can be judged with something in them. On the live site, once an ad unit is named in `site/site.json`, a real advert takes the stand-in's place. On this machine it never does: an advert network does not serve a page on `localhost`.

## Three promises

::: anatomy
<aside class="sw-ad sw-ad-rectangle" aria-label="Advertisements">
<span class="sw-ad-says" style="width:fit-content">Advertisements</span>
<div class="sw-ad-slot"><span>Rectangle</span><small>300 by 250</small></div>
</aside>
---
.sw-ad-says | It says what it is | The word "Advertisements" above every slot, in plain small print. Never left off, never shortened, never swapped for "Partner" or "You might like" | right
.sw-ad-slot | It holds its place | As wide and as tall as the advert that will arrive, from the first moment the page is drawn. When one loads, nothing moves. When none loads, the soft box stays | left
.sw-ad-slot > small | It loads nothing unasked | The part is a box and a word. Until the slot is given the number of an ad unit, no request is made to anyone. The words in these boxes only name the sizes | bottom
:::

```html
<aside class="sw-ad sw-ad-rectangle" aria-label="Advertisements">
	<span class="sw-ad-says">Advertisements</span>
	<div class="sw-ad-slot"></div>
</aside>
```

That is a slot with nothing in it. To fill it from Google AdSense, see [A real advert](#a-real-advert). For any other network, put what it gives you in as the only child of `sw-ad-slot`: an `<ins>`, an `<iframe>` or a picture. It is stretched to the slot's size.

## Sizes

The sizes are the ones advert networks sell. A class on the part sets the slot's width and height.

::: example column
<aside class="sw-ad sw-ad-leaderboard" aria-label="Advertisements">
<span class="sw-ad-says">Advertisements</span>
<div class="sw-ad-slot"><span>Leaderboard</span><small>728 by 90, or 320 by 100 on a phone</small></div>
</aside>
:::

::: example
<aside class="sw-ad sw-ad-halfpage" aria-label="Advertisements">
<span class="sw-ad-says">Advertisements</span>
<div class="sw-ad-slot"><span>Half page</span><small>300 by 600</small></div>
</aside>
<aside class="sw-ad sw-ad-skyscraper" aria-label="Advertisements">
<span class="sw-ad-says">Advertisements</span>
<div class="sw-ad-slot"><span>Skyscraper</span><small>160 by 600</small></div>
</aside>
:::

| Class | Size in pixels | Where it goes |
| --- | --- | --- |
| `sw-ad-leaderboard` | 728 by 90 | Across the top or foot of a page. On a phone it becomes 320 by 100. |
| `sw-ad-rectangle` | 300 by 250 | In a sidebar, or between two sections. |
| `sw-ad-halfpage` | 300 by 600 | In a sidebar with room, on a long page. |
| `sw-ad-skyscraper` | 160 by 600 | In a narrow sidebar. |
| `sw-ad-mobile` | 320 by 100 | On a phone only. |
| `sw-ad-feed` | As wide as the list | Between two rows of a list. |
| `sw-ad-article` | As wide as the text | Between two paragraphs of a long post. |

For a size that is not in the list, set `--w` and `--h` on the part, in pixels. A slot never forces the page wider: with less room than the advert's width, it shrinks and keeps its shape.

## A real advert

Two lines make a slot a real one: whose adverts they are, once in the head of the page, and the number of the ad unit on the slot. The system's script does the rest.

```html
<meta name="sw-ad-client" content="ca-pub-0000000000000000">
```

```html
<aside class="sw-ad sw-ad-rectangle" aria-label="Advertisements" data-sw-ad="1234567890">
	<span class="sw-ad-says">Advertisements</span>
	<div class="sw-ad-slot"></div>
</aside>
```

| Attribute | On | What it is |
| --- | --- | --- |
| `name="sw-ad-client"` | A `<meta>` in the head | Your publisher id, the one that starts `ca-pub-`. Once for the whole page |
| `data-sw-ad` | The part | The number of the ad unit. AdSense calls it the slot, and shows it as `data-ad-slot` in the code it gives you |
| `data-sw-ad-client` | The part | The publisher id for this slot alone, in place of the meta line |
| `data-sw-ad-key` | An `sw-ad-feed` | The layout key AdSense gives an in-feed unit |

In AdSense, make one ad unit for each place and copy its number. The kind of unit follows the size of the slot.

| The slot | The ad unit to make in AdSense |
| --- | --- |
| `sw-ad-leaderboard`, `sw-ad-rectangle`, `sw-ad-halfpage`, `sw-ad-skyscraper`, `sw-ad-mobile`, or a size of your own | Display ads. Fixed or responsive both work: the slot asks for the size it is drawn at |
| `sw-ad-article` | In-article ads |
| `sw-ad-feed` | In-feed ads. Copy its layout key into `data-sw-ad-key` |

- **Nothing is asked of Google until a slot is near the window.** A page whose slots are all far down the page loads nothing until the reader gets there.
- **Nothing is asked on your own machine.** On `localhost` or from a file the slot stays a labelled box, which is enough to see where it will sit. Adverts load on the site's real address only.
- **A slot that is not drawn is not filled.** A sidebar that a phone does not show asks for nothing.
- **Not in a frame.** A page shown inside another page asks for nothing.
- **A slot with no number is still only a box.** Every slot on this page is one of those.
- **When no advert comes**, the soft box stays, and nothing moves.

For markup that arrives later, call `SwarnilSystem.ad()`. Each time an advert is asked for, the slot fires `sw-ad`, with the unit's number.

::: note Before the first real advert
The site has to be one AdSense has approved, with your publisher id in the `ads.txt` of its main address. For readers in Europe, turn on the consent message in AdSense under Privacy and messaging: Google shows it through the same script. Both are settings of your account, and nothing in this part can do them for you.
:::

## Where it goes

::: example two
<div><ul class="sw-rows">
<li><a class="sw-row" href="#top"><span class="sw-row-text"><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">Eleven viewings and one question.</span></span><span class="sw-row-end">12 Nov</span></a></li>
<li><aside class="sw-ad sw-ad-feed" aria-label="Advertisements"><span class="sw-ad-says">Advertisements</span><div class="sw-ad-slot"><span>In a list</span><small>As wide as the list</small></div></aside></li>
<li><a class="sw-row" href="#top"><span class="sw-row-text"><span class="sw-row-name">The first month, in receipts</span><span class="sw-row-line">What it cost, added up.</span></span><span class="sw-row-end">3 Nov</span></a></li>
</ul><p class="sw-small"><b>sw-ad-feed.</b> One of the list's items, with the same line above and below as its neighbours</p></div>
<div><div class="sw-prose">
<p>The agent is paid on day one, and a kitchen with no pans is three trips to a shop.</p>
<aside class="sw-ad sw-ad-article" aria-label="Advertisements"><span class="sw-ad-says">Advertisements</span><div class="sw-ad-slot" style="min-height:8rem"><span>In the text</span><small>As wide as the text</small></div></aside>
<p>By the end of the month the sheet had forty rows.</p>
</div><p class="sw-small"><b>sw-ad-article.</b> Between two paragraphs, as wide as the text, 250 pixels tall. This one is drawn shorter to fit</p></div>
:::

Beside a post, a rectangle sits in the rail under the page's own widgets, never above the first of them.

::: example column
<div class="ds-beside">
<div class="ds-beside-page"><p>A flat in two weeks</p><img src="/assets/photos/desk-notebook.jpg" alt="A notebook open on a desk" width="1600" height="1067" loading="lazy"><p>Eleven viewings, one question asked at every one of them, and what the answers had in common.</p></div>
<aside class="ds-rail sw-stack sw-stack-6">
<section class="sw-widget"><h2 class="sw-widget-title">Most read</h2><ol class="sw-rows sw-rows-tight"><li><a class="sw-row" href="#top"><span class="sw-row-num">1</span><span class="sw-row-text"><b class="sw-row-name">What the move cost</b></span></a></li><li><a class="sw-row" href="#top"><span class="sw-row-num">2</span><span class="sw-row-text"><b class="sw-row-name">Coffee before code</b></span></a></li></ol></section>
{{ad rectangle}}
</aside>
</div>
:::

## Rules

::: do
<aside class="sw-ad" style="--w:200;--h:120" aria-label="Advertisements"><span class="sw-ad-says">Advertisements</span><div class="sw-ad-slot"></div></aside>
---
Labelled, on the soft ground, clearly not part of the page's own content.
:::
::: dont
<div style="display:grid;gap:.25rem;width:100%"><span class="sw-row-name">You might also like</span><span class="sw-row-line">Ten things that are not what they seem</span></div>
---
An advert dressed as one of the page's own rows, with no label. The reader finds out by pressing it, and trusts the next real row a little less.
:::

- No more than one for every few screens of reading, and never above the first paragraph. Someone who came to read should meet the writing first.
- A page with no adverts has no slots. Do not leave empty boxes on a page that will never fill them.
- The label is "Advertisements". One word, sentence case. Google AdSense allows two labels over its adverts, "Advertisements" and "Sponsored links", and this is the plainer one. Nothing else is written by the part: no "Remove ads", no "Why this ad".

## Accessibility

- The part is an `<aside>` with `aria-label="Advertisements"`, so a screen reader can name it and skip it.
- The label is real text, in the third voice, and passes for contrast on the page.
- The slot keeps its size, so nothing jumps under a finger or a pointer when an advert arrives.
- An advert that moves or makes sound is the network's doing, not this part's. Choose settings there that do neither.

## Related

[Adverts across a site](/patterns/adverts/), [Sidebars](/patterns/sidebars/), [Widget](/components/widget/), [Rows](/components/rows/).
