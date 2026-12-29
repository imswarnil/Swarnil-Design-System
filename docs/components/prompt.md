---
title: Prompt
summary: Words to hand to a model, or code to paste, shown in a list with the thing itself in view and one button that copies it.
group: Display
order: 118.8
css: prompt
icon: prompt
tile: 2
---

::: example column
<article class="sw-prompt">
<div class="sw-prompt-says"><span class="sw-tile">{{icon search}}</span><h3 class="sw-prompt-name"><a href="#in-a-list">Find what is missing</a></h3><p class="sw-prompt-for">The review that catches the thing nobody wrote down.</p><p class="sw-tags"><span class="sw-tag">Writing</span><span class="sw-tag">A reasoning model</span></p></div>
<div class="sw-prompt-words"><p>Read the <var class="sw-prompt-slot">document</var> below and list only what is missing: decisions implied but never stated, terms used but never defined, and steps that assume something the reader was not told. Do not summarise. Do not praise. A numbered list, shortest first.</p><button class="sw-btn sw-btn-sm" type="button" data-sw-copy="Read the document below and list only what is missing: decisions implied but never stated, terms used but never defined, and steps that assume something the reader was not told. Do not summarise. Do not praise. A numbered list, shortest first." data-sw-toast="Prompt copied">{{icon copy 16}}<span>Copy the prompt</span></button></div>
</article>
:::

## When to use it

For anything a reader takes away whole and pastes somewhere else: a prompt, a snippet of code, a command. If they would read it and not copy it, it is a [quote](/components/quote/) or [prose](/components/prose/).

## In a list

`sw-prompt` has two halves. `sw-prompt-says` is a [tile](/components/tile/) that says the topic, the name, what it is for and a tag or two. `sw-prompt-words` is the words on the soft ground: the first four lines of them, and the button. They sit side by side from 48rem.

The button carries the whole prompt in `data-sw-copy`, because the paragraph above it may be cut short.

```html
<article class="sw-prompt">
  <div class="sw-prompt-says">
    <span class="sw-tile">…</span>
    <h2 class="sw-prompt-name"><a href="…">Find what is missing</a></h2>
    <p class="sw-prompt-for">The review that catches the thing nobody wrote down.</p>
    <p class="sw-tags">…</p>
  </div>
  <div class="sw-prompt-words">
    <p>Read the <var class="sw-prompt-slot">document</var> below and list only…</p>
    <button class="sw-btn sw-btn-sm" type="button" data-sw-copy="Read the document below and list only…">…</button>
  </div>
</article>
```

`sw-prompts` is the list: one to a line, a hairline between two.

## A snippet

`sw-snip` is the same line with a [code](/components/code/) window as its second half. The window shows six lines and its own button copies all of them.

::: example column
<article class="sw-snip">
<div class="sw-prompt-says"><span class="sw-tile">{{brand css}}</span><h3 class="sw-prompt-name"><a href="#a-snippet">Type that grows with the window</a></h3><p class="sw-prompt-for">One line in place of four media queries.</p><p class="sw-tags"><span class="sw-tag">CSS</span><span class="sw-tag">4 lines</span></p></div>
<div class="sw-code"><div class="sw-code-bar"><span class="sw-code-name">type.css</span><span class="sw-code-lang">css</span><button type="button" class="sw-code-copy" data-sw-copy>{{icon copy 14}}<span>Copy</span></button></div><pre><code><span class="l"><span class="t-l">:root</span> {</span>
<span class="l">  <span class="t-v">--step</span>: <span class="t-f">clamp</span>(<span class="t-n">1rem</span>, <span class="t-n">0.9rem</span> + <span class="t-n">0.5vw</span>, <span class="t-n">1.25rem</span>);</span>
<span class="l">}</span>
<span class="l"><span class="t-l">body</span> { <span class="t-v">font-size</span>: <span class="t-f">var</span>(<span class="t-v">--step</span>); }</span></code></pre></div>
</article>
:::

## A blank to fill

A word the reader swaps for their own goes in a `<var class="sw-prompt-slot">`: a dashed box in the colour of the words round it. It works on the soft ground and in the dark window.

::: example column
<div class="sw-code sw-code-plain"><div class="sw-code-bar"><span class="sw-code-name">The prompt</span><button type="button" class="sw-code-copy" data-sw-copy>{{icon copy 14}}<span>Copy</span></button></div><pre><code><span class="l">Here are the <var class="sw-prompt-slot">notes</var> for a video. Give ten titles under <var class="sw-prompt-slot">50</var> characters.</span></code></pre></div>
:::

## What went in, what came back

`sw-prompt-pair` sets two blocks side by side from 40rem: `sw-prompt-given`, outlined, and `sw-prompt-back`, on the soft ground. Each opens with a `<small>` that says which it is.

::: example column
<div class="sw-prompt-pair">
<div class="sw-prompt-given"><small>{{icon enter 14}}Given this</small><p>We will move the reports in two phases. Phase one covers sales.</p></div>
<div class="sw-prompt-back"><small>{{icon ai 14}}It gave back</small><ol><li>What phase two covers.</li><li>When phase one ends.</li></ol></div>
</div>
:::

## Rules

::: do
One blank, or two. Name it with the plain word for the thing: document, notes, function.
:::
::: dont
`[INPUT_TEXT_HERE]` in capitals and brackets, or six blanks in one sentence.
:::
::: do
An answer shown as an example and said to be one.
:::
::: dont
A score for the prompt, or a count of how often it was copied.
:::

## Accessibility

The copy button says what it copies. After a press it says "Copied" for a moment, and `data-sw-toast` says so at the foot of the window as well. A `<var>` is read as plain text; the sentence should still make sense when the box cannot be seen.

## Related

- [Prompts and snippets](/patterns/prompts/): the list and a prompt's own page.
- [Code](/components/code/): the window and its copy button.
