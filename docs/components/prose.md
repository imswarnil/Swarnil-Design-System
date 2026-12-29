---
title: Prose
summary: Running text. One class on the thing that holds a post, and plain HTML inside it.
group: Display
order: 112
css: prose
icon: text
---

::: example column left
<div class="sw-prose">
<p>A page of text is set in <strong>one column</strong>, around eighty characters wide, at a size that can be read at arm's length. A <a href="#top">link</a> is underlined, because colour cannot say it here.</p>
<p>Everything on this stage is plain HTML inside one element with the class <code>sw-prose</code>.</p>
</div>
:::

Put `sw-prose` on the element that holds the text. Inside it, headings, paragraphs, lists and the rest need no class at all, so text from an editor, or Markdown turned into HTML, looks right without anyone touching it.

## Everything it holds

::: example column left tall
<div class="sw-prose">
<h2>A heading of the second level</h2>
<p>A paragraph. It can hold <strong>strong words</strong>, <em>words with stress</em>, a <a href="#top">link</a>, a word of <code>code</code>, a <mark>marked phrase</mark>, something <del>taken back</del>, and a note<sup>1</sup>.</p>
<h3>A heading of the third level</h3>
<p>A list with no order:</p>
<ul><li>A thing</li><li>Another thing<ul><li>A thing inside it</li><li>And one more</li></ul></li><li>A last thing</li></ul>
<p>A list in an order:</p>
<ol><li>The first step</li><li>The second step<ol><li>A part of it</li><li>Another part</li></ol></li><li>The third step</li></ol>
<blockquote><p>A quotation is set one size up, with a rule of ink down its left.</p><cite>Whoever said it</cite></blockquote>
<h4>A heading of the fourth level</h4>
<p>A table, for things with the same few facts each:</p>
<div class="sw-table"><table><thead><tr><th>Voice</th><th>Token</th><th>Used for</th></tr></thead><tbody><tr><th>First</th><td><code>--sw-ink</code></td><td>Titles and text</td></tr><tr><th>Second</th><td><code>--sw-ink-2</code></td><td>A line under a title</td></tr><tr><th>Third</th><td><code>--sw-ink-3</code></td><td>Small print</td></tr></tbody></table></div>
<figure><img src="/assets/photos/desk-notebook.jpg" alt="A notebook open on a desk" width="1600" height="1067" loading="lazy" style="aspect-ratio:16/9;object-fit:cover"><figcaption>A figure has a caption in small print under it.</figcaption></figure>
<p>A window of code:</p>
<div class="sw-code"><div class="sw-code-bar"><span class="sw-code-name">post.html</span><button type="button" class="sw-code-copy" data-sw-copy>{{icon copy 14}}<span>Copy</span></button></div><pre><code><span class="l">&lt;article class="sw-prose"&gt;</span>
<span class="l">  &lt;p&gt;Plain HTML goes here.&lt;/p&gt;</span>
<span class="l">&lt;/article&gt;</span></code></pre></div>
<hr>
<p>A rule, above this line, marks a change of subject. <small>And this is small print.</small></p>
</div>
:::

::: details What it does to each element
| Element | What happens to it |
| --- | --- |
| `h2`, `h3`, `h4` | Three levels, each with more room above than below, so a heading belongs to what follows it. |
| `p`, `li` | The body size and leading. Lines are balanced so the last one is not a single word. |
| `a` | Underlined, with the underline turning to ink under the pointer. |
| `ul`, `ol` | Markers in the third voice. One level of nesting reads well; two is the limit. |
| `blockquote` | One size up, a rule of ink on the left. A `cite` under it is small print. |
| `code` | A word on the soft ground. A `sw-code` window keeps its own look. |
| `img`, `video`, `figure` | The middle corner. A picture in a figure fills the column. |
| `table` | Wrap it in `sw-table` and it scrolls inside itself on a phone. |
| `hr` | A hairline with room either side. |
| `mark`, `del`, `sup`, `small` | Marked, taken back, raised, small. |
:::

## On a post

The title is not in the prose: the `h1` belongs to the [hero](/components/hero/) above it. A part with a class keeps its own look inside: a [figure](/components/figure/), a [note](/components/note/), a [button](/components/button/), which is not underlined. Prose only adds the room above and below.

::: example column
<article class="sw-stack sw-stack-6 ds-fit-lg ds-fit-mid">
<header class="sw-hero">{{crumbs Home / Writing / The first month, in receipts}}<h3 class="sw-hero-title">The first month, in receipts</h3><p class="sw-hero-line">What a new flat cost before the first rent was due.</p><p class="sw-byline"><a href="#top"><span class="sw-face sw-face-sm"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><b>Swarnil</b></a><time datetime="2026-11-03">3 Nov 2026</time><span>5 min read</span></p></header>
<div class="sw-prose">
<p>Every receipt went into one sheet. The deposit is the number everybody expects; the small things are the ones that add up.</p>
<figure class="sw-figure"><img src="/assets/photos/desk-coffee.jpg" alt="A laptop open beside a cup of coffee and a notebook" width="1600" height="1067" loading="lazy"><figcaption>The sheet, on the second morning.</figcaption></figure>
<h4>What nobody tells you</h4>
<ul><li>The agent is paid on day one.</li><li>A kitchen with no pans is three trips to a shop.</li></ul>
<aside class="sw-note">{{icon info}}<div><p><strong>The sheet is yours</strong></p><p>Copy it and put your own numbers in.</p></div></aside>
<p class="sw-btns"><a class="sw-btn" href="#top">Open the sheet</a></p>
</div>
</article>
:::

## The measure

The column is `--sw-measure` wide, 43rem: around eighty characters to a line, whatever the size of the window. `sw-prose-wide` lets the block run the full width of what holds it, for a page with wide tables or code; paragraphs, lists and headings inside still keep to the measure.

## Rules

::: do
<div class="sw-prose" style="width:100%"><h3>One idea to a heading</h3><p>Short paragraphs. A list when there are three things.</p></div>
---
Headings in order, plain paragraphs, nothing styled by hand.
:::
::: dont
<div class="sw-prose" style="width:100%"><p style="text-align:center;font-size:1.25rem"><strong><em>EVERYTHING EMPHASISED</em></strong></p><p style="text-align:justify">Justified text with rivers of white running down it and a heading made by making a paragraph bold.</p></div>
---
Centred or justified text, capitals for emphasis, bold paragraphs standing in for headings.
:::

- Headings go in order: an `h3` only under an `h2`.
- Emphasis is rare, or it is not emphasis.
- Text is set against the left edge. Not centred, not justified.

## Accessibility

- Real headings, lists and quotations, so the structure is there for a screen reader and for search.
- Body text is ink on the page: 18.9 to 1 in the light and 17.7 to 1 in the dark.
- Links are underlined, so they do not depend on colour.
- The size is in rems. A reader who has set a larger size in their browser gets one.

## Related

[Hero](/components/hero/), [Figure](/components/figure/), [Quote](/components/quote/), [Code](/components/code/), [A post](/patterns/post/).
