---
title: Advert
summary: The slot an advert goes in. It says Advert, it holds its place before anything loads, and it loads nothing itself.
group: Page furniture
order: 150
css: ad
icon: megaphone
---

::: example
<aside class="sw-ad sw-ad-rectangle" aria-label="Advert">
<span class="sw-ad-says">Advert</span>
<div class="sw-ad-slot"><span>Rectangle</span><small>300 by 250</small></div>
</aside>
:::

## When to use it

- Wherever an advert from an advert network will be shown.
- Only there. A link to something of your own is a [row](/components/rows/) or a [note](/components/note/), and it does not say "Advert".

## Three promises

**It says what it is.** The word "Advert" stands above every slot, in plain small print. It is never left off, never shortened, and never swapped for "Sponsored" or "Partner".

**It holds its place.** The slot is as wide and as tall as the advert that will arrive, from the first moment the page is drawn. When the advert loads, nothing on the page moves. When none loads, the soft box stays, and that is all the reader sees.

**It loads nothing.** The part is a box and a word. What goes in the box is the site's decision, made in one place, and until the site puts something there no request is made to anyone.

::: do
<aside class="sw-ad" style="--w:200;--h:120" aria-label="Advert"><span class="sw-ad-says">Advert</span><div class="sw-ad-slot"></div></aside>
---
Labelled, on the soft ground, clearly not part of the page's own content.
:::
::: dont
<div style="display:grid;gap:.25rem;width:100%"><span class="sw-row-name">You might also like</span><span class="sw-row-line">Ten things that are not what they seem</span></div>
---
An advert dressed as one of the page's own rows, with no label. The reader finds out by pressing it, and trusts the next real row a little less.
:::

## Sizes

The sizes are the ones advert networks sell. A class on the part sets the slot's width and height.

| Class | Size in pixels | Where it goes |
| --- | --- | --- |
| `sw-ad-leaderboard` | 728 by 90 | Across the top or foot of a page. On a phone it becomes 320 by 100. |
| `sw-ad-rectangle` | 300 by 250 | In a sidebar, or between two sections. |
| `sw-ad-halfpage` | 300 by 600 | In a sidebar with room, on a long page. |
| `sw-ad-skyscraper` | 160 by 600 | In a narrow sidebar. |
| `sw-ad-mobile` | 320 by 100 | On a phone only. |
| `sw-ad-feed` | As wide as the list | Between two rows of a list. |
| `sw-ad-article` | As wide as the text | Between two paragraphs of a long post. |

For a size that is not in the list, set `--w` and `--h` on the part, in pixels.

::: example column
<aside class="sw-ad sw-ad-leaderboard" aria-label="Advert">
<span class="sw-ad-says">Advert</span>
<div class="sw-ad-slot"><span>Leaderboard</span><small>728 by 90, or 320 by 100 on a phone</small></div>
</aside>
:::

::: example
<aside class="sw-ad sw-ad-halfpage" aria-label="Advert">
<span class="sw-ad-says">Advert</span>
<div class="sw-ad-slot"><span>Half page</span><small>300 by 600</small></div>
</aside>
<aside class="sw-ad sw-ad-skyscraper" aria-label="Advert">
<span class="sw-ad-says">Advert</span>
<div class="sw-ad-slot"><span>Skyscraper</span><small>160 by 600</small></div>
</aside>
:::

A slot never forces the page wider. If there is less room than the advert's width, the slot shrinks and keeps its shape.

## In a list

`sw-ad-feed` sits in a list as one of its items. It has the same line above and below as its neighbours, it is as wide as they are, and it still says "Advert".

::: example column
<ul class="sw-rows" style="width:100%">
<li><a class="sw-row" href="#in-a-list"><span class="sw-row-text"><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">Eleven viewings and one question.</span></span><span class="sw-row-end">12 Nov</span></a></li>
<li><aside class="sw-ad sw-ad-feed" aria-label="Advert"><span class="sw-ad-says">Advert</span><div class="sw-ad-slot"><span>In a list</span><small>As wide as the list</small></div></aside></li>
<li><a class="sw-row" href="#in-a-list"><span class="sw-row-text"><span class="sw-row-name">The first month, in receipts</span><span class="sw-row-line">What it cost, added up.</span></span><span class="sw-row-end">3 Nov</span></a></li>
</ul>
:::

## In a post

`sw-ad-article` goes between two paragraphs. It is as wide as the text and keeps a height of 250 pixels.

No more than one for every few screens of reading, and never above the first paragraph. Someone who came to read should meet the writing first.

```html
<aside class="sw-ad sw-ad-article" aria-label="Advert">
	<span class="sw-ad-says">Advert</span>
	<div class="sw-ad-slot"></div>
</aside>
```

## What goes in the slot

Whatever the network gives you, as the only child of `sw-ad-slot`: an `<ins>`, an `<iframe>` or a picture. It is stretched to the slot's size.

This page puts nothing there. The words inside the boxes above are only here to name the sizes; a real slot is empty until its advert arrives.

A page with no adverts has no slots. Do not leave empty boxes on a page that will never fill them.

## Words

- The label is "Advert". One word, sentence case.
- Nothing else is written by the part. No "Remove ads", no "Why this ad".

## Accessibility

- The part is an `<aside>` with `aria-label="Advert"`, so a screen reader can name it and skip it.
- The label is real text, in the third voice, and passes for contrast on the page.
- The slot keeps its size, so nothing jumps under a finger or a pointer when an advert arrives.
- An advert that moves or makes sound is the network's doing, not this part's. Choose settings there that do neither.
