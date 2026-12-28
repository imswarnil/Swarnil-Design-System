---
title: Quote
summary: Somebody else's words, set large and plain, with a rule down the left and who said them underneath.
group: Display
order: 102
css: quote
icon: quote
---

::: example column
<figure class="sw-quote">
<blockquote><p>Perfection is achieved not when there is nothing more to add, but when there is nothing left to take away.</p></blockquote>
<figcaption class="sw-quote-by"><cite>Antoine de Saint-Exupéry</cite><span>Wind, Sand and Stars, 1939</span></figcaption>
</figure>
:::

## When to use it

For words that are somebody else's and are worth setting apart: a line from a book, something a person said to you, a sentence from a letter.

It is not for making your own sentence look important. If the words are yours and they matter, they are already in the text.

## The shape of it

A `<figure>` holding a `<blockquote>` and a `<figcaption>`. A rule of ink runs down the left. The words are one size up from the text, in ink. Underneath, in small print, who said them and where.

```html
<figure class="sw-quote">
  <blockquote><p>The words.</p></blockquote>
  <figcaption class="sw-quote-by"><cite>Who said them</cite><span>Where, when</span></figcaption>
</figure>
```

There are no quotation marks drawn large, no ground and no box. The rule and the size already say it is a quotation.

## With a face

When the words are a person's, a small [face](/components/face/) goes before the name: their picture, or their first letter.

::: example column
<figure class="sw-quote">
<blockquote><p>We took the fourth flat we saw. We only knew it was the right one after the eleventh.</p></blockquote>
<figcaption class="sw-quote-by"><span class="sw-face sw-face-sm" aria-hidden="true">M</span><b>Marek</b><span>in a letter</span></figcaption>
</figure>
:::

## The one line a page turns on

`sw-quote-lg` sets the words as large as a section's title. One to a page, with room above and below it.

::: example column
<figure class="sw-quote sw-quote-lg">
<blockquote><p>The design should be the part nobody remembers.</p></blockquote>
<figcaption class="sw-quote-by"><span>From <a href="/start/idea/" style="text-decoration:underline">The idea</a></span></figcaption>
</figure>
:::

## In running text

Inside [prose](/components/prose/) a plain `<blockquote>` gets the same rule and size without any class. Use the full part when the quotation stands between two sections and needs its source underneath.

## Rules

::: do
<figure class="sw-quote" style="width:100%"><blockquote><p>Less, but better.</p></blockquote><figcaption class="sw-quote-by"><cite>Dieter Rams</cite></figcaption></figure>
---
The words as they were said, and who said them.
:::
::: dont
<figure style="width:100%;padding:1.25rem;border-radius:1rem;background:var(--sw-soft);text-align:center"><p style="font-size:3rem;line-height:.6;color:var(--sw-ink-3)">&ldquo;</p><blockquote><p style="font-style:italic;text-transform:uppercase">Less is so much better</p></blockquote></figure>
---
A box, a giant quotation mark, italics, capitals, changed words, and no source.
:::

- Quote exactly. If you cut words out, say so in the text around it.
- Always say who. A quotation with no source is a slogan.
- No reviews or praise that nobody actually gave.

## Accessibility

- `<blockquote>` tells a screen reader the words are quoted. Do not build a quote from a `<div>`.
- The source is in the `<figcaption>`, and the name is in a `<cite>` or a `<b>`.
- The words are ink on the page: the strongest contrast there is.
