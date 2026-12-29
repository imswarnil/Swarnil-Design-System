---
title: Prompts and snippets
summary: Words to hand to a model and code to paste. The list shows the thing itself, and one press takes all of it.
group: Learning
order: 41
icon: prompt
---

::: page "the prompts" 1180
{{skip}}
{{bar Prompts}}
<main id="main" class="sw-wrap">
<header class="sw-hero">
<div class="sw-topline">
{{crumbs Home / Prompts}}
<nav class="sw-tabs" aria-label="Prompts or snippets"><a href="#main" aria-current="page">{{icon prompt}}Prompts<span class="sw-count">4</span></a><a href="#main">{{icon braces}}Snippets<span class="sw-count">3</span></a></nav>
</div>
<h1 class="sw-hero-title">Prompts</h1>
<p class="sw-hero-line">The ones I run every week. Each says what it is for and gives the words to copy.</p>
</header>
<ul class="sw-prompts">
<li><article class="sw-prompt">
<div class="sw-prompt-says"><span class="sw-tile">{{icon search}}</span><h2 class="sw-prompt-name"><a href="#main">Find what is missing</a></h2><p class="sw-prompt-for">The review that catches the thing nobody wrote down.</p><p class="sw-tags"><span class="sw-tag">Writing</span><span class="sw-tag">A reasoning model</span></p></div>
<div class="sw-prompt-words"><p>Read the <var class="sw-prompt-slot">document</var> below and list only what is missing: decisions implied but never stated, terms used but never defined, and steps that assume something the reader was not told. Do not summarise. Do not praise. A numbered list, shortest first.</p><button class="sw-btn sw-btn-sm" type="button" data-sw-copy="Read the document below and list only what is missing: decisions implied but never stated, terms used but never defined, and steps that assume something the reader was not told. Do not summarise. Do not praise. A numbered list, shortest first." data-sw-toast="Prompt copied">{{icon copy 16}}<span>Copy the prompt</span></button></div>
</article></li>
<li><article class="sw-prompt">
<div class="sw-prompt-says"><span class="sw-tile">{{icon pen}}</span><h2 class="sw-prompt-name"><a href="#main">Rewrite without the adjectives</a></h2><p class="sw-prompt-for">For a draft that reads like a brochure. Run on everything before it goes out.</p><p class="sw-tags"><span class="sw-tag">Writing</span><span class="sw-tag">Any model</span></p></div>
<div class="sw-prompt-words"><p>Rewrite the <var class="sw-prompt-slot">text</var> below. Keep every fact and every number. Take out each adjective and adverb the sentence still stands without. Add nothing. Return the text only.</p><button class="sw-btn sw-btn-sm" type="button" data-sw-copy="Rewrite the text below. Keep every fact and every number. Take out each adjective and adverb the sentence still stands without. Add nothing. Return the text only." data-sw-toast="Prompt copied">{{icon copy 16}}<span>Copy the prompt</span></button></div>
</article></li>
<li><article class="sw-prompt">
<div class="sw-prompt-says"><span class="sw-tile">{{icon video}}</span><h2 class="sw-prompt-name"><a href="#main">Ten titles for a video</a></h2><p class="sw-prompt-for">From the notes, before the recording. One of the ten is usually right.</p><p class="sw-tags"><span class="sw-tag">Video</span><span class="sw-tag">Any model</span></p></div>
<div class="sw-prompt-words"><p>Here are the <var class="sw-prompt-slot">notes</var> for a video. Give ten titles under 50 characters. Each says the one thing a viewer can do afterwards. No questions, no number at the start, no capitals for weight.</p><button class="sw-btn sw-btn-sm" type="button" data-sw-copy="Here are the notes for a video. Give ten titles under 50 characters. Each says the one thing a viewer can do afterwards. No questions, no number at the start, no capitals for weight." data-sw-toast="Prompt copied">{{icon copy 16}}<span>Copy the prompt</span></button></div>
</article></li>
<li><article class="sw-prompt">
<div class="sw-prompt-says"><span class="sw-tile">{{icon code}}</span><h2 class="sw-prompt-name"><a href="#main">Name this function</a></h2><p class="sw-prompt-for">When the code works and the name still says nothing.</p><p class="sw-tags"><span class="sw-tag">Code</span><span class="sw-tag">Any model</span></p></div>
<div class="sw-prompt-words"><p>Here is a <var class="sw-prompt-slot">function</var> and how it is called. Give five names, shortest first. Each says what comes back, not how. No name may use data, info, handle or process.</p><button class="sw-btn sw-btn-sm" type="button" data-sw-copy="Here is a function and how it is called. Give five names, shortest first. Each says what comes back, not how. No name may use data, info, handle or process." data-sw-toast="Prompt copied">{{icon copy 16}}<span>Copy the prompt</span></button></div>
</article></li>
</ul>
</main>
{{foot short}}
:::

## What the page holds

1. **A short head**: where you are, and two tabs, one for prompts and one for snippets.
2. **The list**, `sw-prompts`: one line of the page for each, a hairline between two.
3. **At the start of a line**: a tile for the topic, the name, what it is for, and which kind of model it wants.
4. **At the end**: the first lines of the words themselves, and a button that copies all of them.

Most readers never open a prompt's own page. The list is built so they do not have to.

## A prompt

Its own page says the three things the list has no room for: how to use it, which words to change, and what came back the last time.

::: page "a prompt" 1380
{{skip}}
{{bar Prompts}}
<main id="main" class="sw-split sw-section">
<article class="sw-stack sw-stack-7">
<header class="sw-stack sw-stack-3">
{{crumbs Home / Prompts / Find what is missing}}
<h1 class="sw-h1">Find what is missing</h1>
<p class="sw-lead">The review that catches the thing nobody wrote down.</p>
<p class="sw-tags"><span class="sw-tag">{{icon tag}}Writing</span><span class="sw-tag">{{icon bot}}A reasoning model</span><span class="sw-tag">{{icon date}}10 Sep 2026</span></p>
</header>
<section class="sw-stack sw-stack-3">
<div class="sw-code sw-code-plain"><div class="sw-code-bar"><span class="sw-code-name">The prompt</span><button type="button" class="sw-code-copy" data-sw-copy>{{icon copy 14}}<span>Copy</span></button></div><pre><code><span class="l">Read the <var class="sw-prompt-slot">document</var> below and list only what is missing: decisions implied but never stated, terms used but never defined, and steps that assume something the reader was not told.</span>
<span class="l"> </span>
<span class="l">Do not summarise. Do not praise. A numbered list, shortest first.</span></code></pre></div>
<div class="sw-note sw-note-soft">{{icon tip}}<div><p><b>How to use it.</b> Paste it, then paste your document under it. The word in the dashed box is the one to change.</p></div></div>
</section>
<section>
<div class="sw-head sw-head-sm">{{icon ai}}<h2 class="sw-head-title">What comes back</h2><span class="sw-head-says">An example, to show the shape of the answer</span></div>
<div class="sw-prompt-pair">
<div class="sw-prompt-given"><small>{{icon enter 14}}Given this</small><p>We will move the reports in two phases. Phase one covers sales. The old ones are switched off once everyone has signed off.</p></div>
<div class="sw-prompt-back"><small>{{icon ai 14}}It gave back</small><ol><li>What phase two covers.</li><li>Who "everyone" is.</li><li>What signing off means: who signs, and on what.</li><li>What happens to a report nobody moved.</li></ol></div>
</div>
{{share}}
</section>
</article>
<aside class="sw-rail" aria-label="More prompts">
<div class="sw-rail sw-rail-stick">
<section class="sw-widget"><h2 class="sw-widget-title">{{icon prompt}}All prompts</h2>
<ul class="sw-widget-links"><li><a href="#main" aria-current="page">Find what is missing</a></li><li><a href="#main">Rewrite without the adjectives</a></li><li><a href="#main">Ten titles for a video</a></li><li><a href="#main">Name this function</a></li></ul>
</section>
{{ad rectangle}}
</div>
</aside>
</main>
{{foot short}}
:::

The window is the [code](/components/code/) part's, with `sw-code-plain` so the lines wrap and carry no numbers. A word the reader replaces goes in a `<var class="sw-prompt-slot">`.

## A snippet

A snippet in the list is the same line with code at its end: the first six lines in a window that names the file and the language. The button takes the whole of it. Its own page is the prompt's page with that window in place of the prompt, and nothing under it but how it works.

::: example column
<ul class="sw-prompts">
<li><article class="sw-snip">
<div class="sw-prompt-says"><span class="sw-tile">{{brand css}}</span><h3 class="sw-prompt-name"><a href="#a-snippet">Type that grows with the window</a></h3><p class="sw-prompt-for">One line in place of four media queries.</p><p class="sw-tags"><span class="sw-tag">CSS</span><span class="sw-tag">4 lines</span></p></div>
<div class="sw-code"><div class="sw-code-bar"><span class="sw-code-name">type.css</span><span class="sw-code-lang">css</span><button type="button" class="sw-code-copy" data-sw-copy>{{icon copy 14}}<span>Copy</span></button></div><pre><code><span class="l"><span class="t-l">:root</span> {</span>
<span class="l">  <span class="t-v">--step</span>: <span class="t-f">clamp</span>(<span class="t-n">1rem</span>, <span class="t-n">0.9rem</span> + <span class="t-n">0.5vw</span>, <span class="t-n">1.25rem</span>);</span>
<span class="l">}</span>
<span class="l"><span class="t-l">body</span> { <span class="t-v">font-size</span>: <span class="t-f">var</span>(<span class="t-v">--step</span>); }</span></code></pre></div>
</article></li>
<li><article class="sw-snip">
<div class="sw-prompt-says"><span class="sw-tile">{{brand javascript}}</span><h3 class="sw-prompt-name"><a href="#a-snippet">Once per moment</a></h3><p class="sw-prompt-for">For a listener that fires more often than anything needs.</p><p class="sw-tags"><span class="sw-tag">JavaScript</span><span class="sw-tag">9 lines</span></p></div>
<div class="sw-code"><div class="sw-code-bar"><span class="sw-code-name">once.js</span><span class="sw-code-lang">js</span><button type="button" class="sw-code-copy" data-sw-copy>{{icon copy 14}}<span>Copy</span></button></div><pre><code><span class="l"><span class="t-x">const</span> <span class="t-f">once</span> = (<span class="t-v">fn</span>, <span class="t-v">wait</span> = <span class="t-n">200</span>) <span class="t-x">=&gt;</span> {</span>
<span class="l">  <span class="t-x">let</span> <span class="t-v">busy</span> = <span class="t-k">false</span>;</span>
<span class="l">  <span class="t-x">return</span> (...<span class="t-v">args</span>) <span class="t-x">=&gt;</span> {</span>
<span class="l">    <span class="t-x">if</span> (<span class="t-v">busy</span>) <span class="t-x">return</span>;</span>
<span class="l">    <span class="t-v">busy</span> = <span class="t-k">true</span>;</span>
<span class="l">    <span class="t-f">fn</span>(...<span class="t-v">args</span>);</span>
<span class="l">    <span class="t-f">setTimeout</span>(() <span class="t-x">=&gt;</span> (<span class="t-v">busy</span> = <span class="t-k">false</span>), <span class="t-v">wait</span>);</span>
<span class="l">  };</span>
<span class="l">};</span></code></pre></div>
</article></li>
</ul>
:::

## Rules

::: do
<div class="sw-prompt-words ds-fit-sm"><p>Rewrite the <var class="sw-prompt-slot">text</var> below. Keep every fact and every number.</p><button class="sw-btn sw-btn-sm" type="button" data-sw-copy="Rewrite the text below. Keep every fact and every number.">{{icon copy 16}}<span>Copy the prompt</span></button></div>
---
The words on the list, with their blanks marked, and one button.
:::
::: dont
<div class="ds-fit-sm"><span class="sw-row"><span class="sw-tile">{{icon lock}}</span><span class="sw-row-text"><span class="sw-row-name">The rewrite prompt</span><span class="sw-row-line">Join the list to see it.</span></span></span></div>
---
A name and a promise, with the words kept behind a sign-in.
:::
::: do
What came back, marked as an example and kept short.
:::
::: dont
"Works every time" or a score for how good the prompt is. An answer depends on the model and on what was pasted in.
:::

## On a phone

A line of the list stacks: what it is, then the words or the code under it. The copy button keeps its place at the foot of the block. On a prompt's page the two halves of "what comes back" stack, given first. Press **Phone** on a frame above.

## Related

- [Prompt](/components/prompt/): the part, with every class.
- [Code](/components/code/): the window, and how a line is marked up.
- [A course and a lesson](/patterns/course/): for something taught in an order.
