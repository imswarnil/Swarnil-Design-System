---
title: Shop
summary: A thing that can be had, with its picture, what you get, a price and one way to get it. No basket and no checkout.
group: Display
order: 118.6
css: shop
icon: shop
tile: 1
---

::: example column
<article class="sw-shop-item">
<span class="sw-shop-pic"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook open beside a laptop" width="1600" height="1067"></span>
<div class="sw-shop-says">
<p class="sw-tags"><span class="sw-tag">{{icon book}}Book</span><span class="sw-tag">PDF and EPUB</span></p>
<h3 class="sw-shop-name"><a href="#one-product">Small websites</a></h3>
<p class="sw-shop-line">A short book on building a site that one person can look after for ten years.</p>
<ul class="sw-shop-get"><li>{{icon check 16}}<span>96 pages, as a PDF and an EPUB</span></li><li>{{icon check 16}}<span>The eight example sites, each a folder</span></li></ul>
<div class="sw-shop-foot"><p class="sw-price"><b>€19</b><small>One payment</small></p><a class="sw-btn" href="#one-product">See it{{icon right 16}}</a></div>
</div>
</article>
:::

## When to use it

For something a reader can take away: a book, a kit, a set of files, free or paid. For a thing that is shown and not handed over, use a [card](/components/card/) and [a project's page](/patterns/project/).

## One product

`sw-shop-item` has two halves: `sw-shop-pic`, a picture three wide by two high, and `sw-shop-says`. They sit side by side from 48rem and stack below it.

| In `sw-shop-says` | Class | Says |
| --- | --- | --- |
| The kind of thing | [`sw-tags`](/components/tag/) | A book, a kit, a starter. One or two tags. |
| The name | `sw-shop-name` | A link to the product's page. On that page it is the `h1`. |
| One line | `sw-shop-line` | What it is for, in a sentence. |
| What you get | `sw-shop-get` | Two or three lines, a tick before each. |
| The price and the way in | `sw-shop-foot` | A `sw-price`, then one [button](/components/button/). |
| Where the button goes | `sw-shop-note` | Small print, on the product's page only. |

## The shelf

`sw-shop` is a list of products, one to a line, with a hairline and room between two of them.

```html
<ul class="sw-shop">
  <li><article class="sw-shop-item">…</article></li>
  <li><article class="sw-shop-item">…</article></li>
</ul>
```

## A price

`sw-price` holds the number in a `<b>`, an old price in an `<s>`, and a few words in a `<small>`. `sw-price-lg` is for the product's own page.

::: example
<p class="sw-price"><b>€19</b><small>One payment</small></p>
<p class="sw-price"><b>€12</b><s>€16</s><small>Until 30 Nov</small></p>
<p class="sw-price"><b>Free</b></p>
<p class="sw-price sw-price-lg"><b>€19</b><small>One payment</small></p>
:::

## Rules

::: do
<div class="sw-shop-foot"><p class="sw-price"><b>€19</b><small>One payment</small></p><a class="sw-btn" href="#rules">See it{{icon right 16}}</a></div>
---
One price, a few words, one button.
:::
::: dont
<div class="sw-shop-foot"><p class="sw-price"><b>€19</b></p><a class="sw-btn sw-btn-ink" href="#rules">Buy now</a><a class="sw-btn" href="#rules">Add to basket</a><a class="sw-btn" href="#rules">Save for later</a></div>
---
Three ways to act on one product, and an ink button on every line of a shelf.
:::
::: do
A picture of the thing itself, with nothing laid over it.
:::
::: dont
A "New" or "Sale" badge in the corner of the picture. Say it in a tag beside the kind.
:::

## Accessibility

The name is the link. When the picture links to the same page, hide it from a screen reader and take it out of the tab order, so the product is announced once. The tick in `sw-shop-get` is decoration. An old price in an `<s>` is read as struck through by most screen readers; the words in the `<small>` should make sense without it.

## Related

- [A shop and a product](/patterns/shop/): both whole pages.
- [Tag](/components/tag/), [Button](/components/button/), [Card](/components/card/).
