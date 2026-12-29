---
title: Advert
summary: The slot an advert goes in. It says Advert, it holds its place before anything loads, and it loads nothing itself.
group: Page furniture
order: 150
css: ad
icon: megaphone
---

::: example
<aside class="sw-ad" style="--w:300;--h:170" aria-label="Advert">
<span class="sw-ad-says">Advert</span>
<div class="sw-ad-slot"><span>The slot</span><small>As wide and as tall as what will arrive</small></div>
</aside>
:::

Wherever an advert from an advert network will be shown, and only there. A link to something of your own is a [row](/components/rows/) or a [note](/components/note/), and it does not say "Advert".

## Three promises

::: anatomy
<aside class="sw-ad sw-ad-rectangle" aria-label="Advert">
<span class="sw-ad-says" style="width:fit-content">Advert</span>
<div class="sw-ad-slot"><span>Rectangle</span><small>300 by 250</small></div>
</aside>
---
.sw-ad-says | It says what it is | The word "Advert" above every slot, in plain small print. Never left off, never shortened, never swapped for "Sponsored" or "Partner" | right
.sw-ad-slot | It holds its place | As wide and as tall as the advert that will arrive, from the first moment the page is drawn. When one loads, nothing moves. When none loads, the soft box stays | left
.sw-ad-slot > small | It loads nothing | The part is a box and a word. Until the site puts something in the box, no request is made to anyone. The words in these boxes only name the sizes | bottom
:::

```html
<aside class="sw-ad sw-ad-rectangle" aria-label="Advert">
	<span class="sw-ad-says">Advert</span>
	<div class="sw-ad-slot"></div>
</aside>
```

What goes in the slot is whatever the network gives you, as the only child of `sw-ad-slot`: an `<ins>`, an `<iframe>` or a picture. It is stretched to the slot's size.

## Sizes

The sizes are the ones advert networks sell. A class on the part sets the slot's width and height.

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

## Where it goes

::: example two
<div><ul class="sw-rows">
<li><a class="sw-row" href="#top"><span class="sw-row-text"><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">Eleven viewings and one question.</span></span><span class="sw-row-end">12 Nov</span></a></li>
<li><aside class="sw-ad sw-ad-feed" aria-label="Advert"><span class="sw-ad-says">Advert</span><div class="sw-ad-slot"><span>In a list</span><small>As wide as the list</small></div></aside></li>
<li><a class="sw-row" href="#top"><span class="sw-row-text"><span class="sw-row-name">The first month, in receipts</span><span class="sw-row-line">What it cost, added up.</span></span><span class="sw-row-end">3 Nov</span></a></li>
</ul><p class="sw-small"><b>sw-ad-feed.</b> One of the list's items, with the same line above and below as its neighbours</p></div>
<div><div class="sw-prose">
<p>The agent is paid on day one, and a kitchen with no pans is three trips to a shop.</p>
<aside class="sw-ad sw-ad-article" aria-label="Advert"><span class="sw-ad-says">Advert</span><div class="sw-ad-slot" style="min-height:8rem"><span>In the text</span><small>As wide as the text</small></div></aside>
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
<aside class="sw-ad" style="--w:200;--h:120" aria-label="Advert"><span class="sw-ad-says">Advert</span><div class="sw-ad-slot"></div></aside>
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
- The label is "Advert". One word, sentence case. Nothing else is written by the part: no "Remove ads", no "Why this ad".

## Accessibility

- The part is an `<aside>` with `aria-label="Advert"`, so a screen reader can name it and skip it.
- The label is real text, in the third voice, and passes for contrast on the page.
- The slot keeps its size, so nothing jumps under a finger or a pointer when an advert arrives.
- An advert that moves or makes sound is the network's doing, not this part's. Choose settings there that do neither.

## Related

[Adverts across a site](/patterns/adverts/), [Sidebars](/patterns/sidebars/), [Widget](/components/widget/), [Rows](/components/rows/).
