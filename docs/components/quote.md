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

For words that are somebody else's and worth setting apart. It is not for making your own sentence look important: if the words are yours and they matter, they are already in the text.

## The shape of it

::: anatomy column
<figure class="sw-quote ds-fit-lg ds-fit-mid">
<blockquote><p>We took the fourth flat we saw. We only knew it was the right one after the eleventh.</p></blockquote>
<figcaption class="sw-quote-by"><span class="sw-face sw-face-sm" aria-hidden="true">M</span><b>Marek</b><span>in a letter</span></figcaption>
</figure>
---
.sw-quote | The rule | A line of ink down the left. No quotation marks drawn large, no ground, no box | left
blockquote | The words | One size up from the text, in ink, exactly as they were said | top
.sw-quote-by b | Who | The name, in a `cite` or a `b`, with a small face before it when it is a person | bottom
.sw-quote-by > span:last-child | Where | The book, the year, the letter | bottom
:::

```html
<figure class="sw-quote">
  <blockquote><p>The words.</p></blockquote>
  <figcaption class="sw-quote-by"><cite>Who said them</cite><span>Where, when</span></figcaption>
</figure>
```

## The one line a page turns on

`sw-quote-lg` sets the words as large as a section's title. One to a page, with room above and below it.

::: example column
<figure class="sw-quote sw-quote-lg">
<blockquote><p>The design should be the part nobody remembers.</p></blockquote>
<figcaption class="sw-quote-by"><span>From <a href="/start/idea/" style="text-decoration:underline">The idea</a></span></figcaption>
</figure>
:::

## In a post

Inside [prose](/components/prose/) a plain `<blockquote>` gets the same rule and size with no class. The full part is for a quotation that stands between two sections and needs its source underneath.

::: example column
<div class="sw-stack sw-stack-6 ds-fit-lg ds-fit-mid">
<div class="sw-prose"><p>By the fourth viewing I had stopped looking at kitchens and started asking one thing of whoever opened the door.</p><blockquote><p>What would you change, if it were yours?</p></blockquote><p>Nobody had the same answer twice, and every answer was about the flat next door.</p></div>
<figure class="sw-quote"><blockquote><p>We took the fourth flat we saw. We only knew it was the right one after the eleventh.</p></blockquote><figcaption class="sw-quote-by"><span class="sw-face sw-face-sm" aria-hidden="true">M</span><b>Marek</b><span>in a letter</span></figcaption></figure>
<div class="sw-prose"><p>The eleventh was the one that made the fourth look good.</p></div>
</div>
:::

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
- No praise that nobody actually gave.

## Accessibility

- `<blockquote>` tells a screen reader the words are quoted. Do not build a quote from a `<div>`.
- The source is in the `<figcaption>`, and the name is in a `<cite>` or a `<b>`.
- The words are ink on the page: the strongest contrast there is.

## Related

[Prose](/components/prose/), [Face](/components/face/), [A letter](/patterns/letter/).
