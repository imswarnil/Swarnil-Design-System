---
title: A post
summary: Words read from the top to the end, on one measure. A sidebar that stays with the reader, or the text alone and centred.
group: Reading
order: 30
icon: pen
---

::: page "with a sidebar" 2100
{{skip}}
{{bar Writing}}
<main id="main" class="sw-split sw-section">
<article class="sw-stack sw-stack-6">
<header class="sw-stack sw-stack-3">
{{crumbs Home / Writing / A flat in two weeks}}
<h1 class="sw-h1" data-sw-shared="title">A flat in two weeks</h1>
<p class="sw-lead">Eleven viewings, one question, and what the first month cost.</p>
<p class="sw-byline"><a href="#main"><span class="sw-face sw-face-sm"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><b>Swarnil</b></a><time datetime="2026-11-12">12 Nov 2026</time><span>{{icon clock 14}}6 min read</span><a class="sw-tag" href="#main">Moving</a></p>
</header>
<figure class="sw-figure"><img class="sw-ratio-16x9" data-sw-shared="picture" src="/assets/photos/street-laundry.jpg" alt="Washing hung on lines across a street between red houses" width="1600" height="1067"><figcaption>The street the fourth flat was on. The flat itself faced a wall.</figcaption></figure>
<div class="sw-prose">
<p>The first viewing was on a Tuesday, in the rain, and it set the pattern for the other ten: a stairwell, a stranger with keys, and four minutes to decide whether a room could be lived in.</p>
<h2 id="the-question">The one question</h2>
<p>By the fourth flat there was only one question worth asking, and it was not about the rent. It was what the last person had complained about.</p>
<blockquote><p>Ask who lived here last, and why they left.</p></blockquote>
<p>The answers were more honest than any listing. A boiler that took the morning. A neighbour who practised. A window that faced a wall.</p>
<h2 id="the-list">The list that came out of it</h2>
<ul><li>Stand in the room for one whole minute and say nothing.</li><li>Run the hot tap before anybody explains the boiler.</li><li>Open the one window you were not shown.</li></ul>
<aside class="sw-note">{{icon tip}}<div><p><strong>Worth knowing.</strong> Go back at eight in the evening. A street is a different street when everybody is home.</p></div></aside>
<h2 id="the-cost">What it cost</h2>
<div class="sw-table"><table><thead><tr><th>What</th><th class="sw-num">Months of rent</th></tr></thead><tbody><tr><td>The deposit</td><td class="sw-num">2.0</td></tr><tr><td>The agent</td><td class="sw-num">1.0</td></tr><tr><td>The first shop for the kitchen</td><td class="sw-num">0.4</td></tr></tbody></table></div>
<p>More than either of us guessed, and all of it is in <a href="#main">the receipts</a>.</p>
</div>
{{share}}
<aside class="sw-author" aria-label="About the author">
<span class="sw-face sw-face-lg"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span>
<p class="sw-author-name"><a href="#main">Swarnil</a></p>
<p class="sw-author-says">Makes videos, builds tools and writes about both.</p>
<p class="sw-author-links"><a class="sw-btn sw-btn-sm" href="#main">Everything by Swarnil</a><a href="#main">{{icon rss 16}}Follow</a></p>
</aside>
<nav class="sw-pager" aria-label="The post before and the post after"><a href="#main" rel="prev"><small>Before</small><b>The first month, in receipts</b></a><a href="#main" rel="next"><small>Next</small><b>What the boiler taught me</b></a></nav>
</article>
<aside class="sw-rail" aria-label="Beside the post"><div class="sw-rail sw-rail-stick">
<nav class="sw-toc" aria-label="On this page"><p class="sw-toc-title">On this page</p><ol><li><a href="#the-question" aria-current="true">The one question</a></li><li><a href="#the-list">The list that came out of it</a></li><li><a href="#the-cost">What it cost</a></li></ol></nav>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon series}}The move, in three parts</h2><ul class="sw-widget-links"><li><a href="#main">The first month, in receipts<small>1</small></a></li><li><a href="#main" aria-current="true">A flat in two weeks<small>2</small></a></li><li><a href="#main">What the boiler taught me<small>3</small></a></li></ul></section>
<section class="sw-widget sw-widget-soft"><h2 class="sw-widget-title">{{icon mail}}The next one by mail</h2><p>One letter when there is something worth sending.</p><form class="sw-ask" method="dialog" data-sw-then="#post-mail-in"><label class="sw-sr" for="post-mail">Your email address</label><input class="sw-input" id="post-mail" type="email" placeholder="you@example.com" autocomplete="email" required><button class="sw-btn sw-btn-icon sw-tip" type="submit" aria-label="Send it to me" data-sw-tip="Send it to me">{{icon send}}</button></form><p class="sw-widget-done" id="post-mail-in" role="status" hidden>{{icon check 16}}<b>You are in</b><small>One letter, when there is one.</small></p></section>
{{ad rectangle}}
</div></aside>
</main>
{{foot}}
:::

## What the page holds

::: shape post

1. **Above the title**: the trail, on the title's own left edge.
2. **The title, one line, the byline.** The two lines a reader decides on, then who, when, how long, and the topic.
3. **One picture**, left alone, with what it shows written under it.
4. **The text** on the reading measure: [prose](/components/prose/), with a [note](/components/note/), a quote or a [table](/components/table/) where the words need one.
5. **At the foot of the text**, in the order a reader needs them: [share](/components/share/), who wrote it, the post before and after.
6. **Beside the text**, one group that follows the reader down: the [contents](/components/contents/) first, then things that can wait.

The page is exactly its text, a gap and the sidebar, and that whole is centred. `sw-split` cuts it.

## Without a sidebar

A short post has nothing to list beside it. Then the text stands alone on its measure, in the middle. It does not keep the gap where a sidebar would have been.

With no sidebar to carry the letter, the page ends in one [centred ask](/components/cta/) in the text's own column: a face, a line, a field, a name. Beside a sidebar the same thing is a [widget](/components/widget/), and the page has no ask at its foot.

::: page "without a sidebar" 1500
{{skip}}
{{bar Writing}}
<main id="main" class="sw-section">
<article class="sw-col sw-stack sw-stack-6">
<header class="sw-stack sw-stack-3">
{{crumbs Home / Writing / What the boiler taught me}}
<h1 class="sw-h1" data-sw-shared="title">What the boiler taught me</h1>
<p class="sw-lead">It takes the whole morning to heat. That turned out to be useful.</p>
<p class="sw-byline"><a href="#main"><span class="sw-face sw-face-sm"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><b>Swarnil</b></a><time datetime="2026-10-28">28 Oct 2026</time><span>{{icon clock 14}}3 min read</span></p>
</header>
<div class="sw-prose">
<p>The boiler in the new flat is older than the lease allows anyone to admit. It heats one tank, slowly, and when the tank is empty it starts again from cold.</p>
<p>For a week that was a problem. Then it became a clock. The water is hot at ten, so the morning is for whatever needs no shower: the first coffee, the first hour of writing, the walk to the canal.</p>
<figure class="sw-figure"><img class="sw-ratio-16x9" src="/assets/photos/canal-evening.jpg" alt="A canal at dusk between two rows of houses" width="1600" height="1067"><figcaption>The canal, an hour before the water is hot.</figcaption></figure>
<p>A machine that cannot hurry has made the day more even than any plan did. Nothing about that was in the listing.</p>
</div>
{{share}}
<nav class="sw-pager" aria-label="The post before and the post after"><a href="#main" rel="prev"><small>Before</small><b>A flat in two weeks</b></a><a href="#main" rel="next"><small>Next</small><b>A week by the canal</b></a></nav>
<section class="sw-cta" data-sw-reveal aria-labelledby="post-ask">
<span class="sw-face sw-face-lg"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span>
<h2 class="sw-cta-title" id="post-ask">Thank you for reading</h2>
<p class="sw-cta-line">The next one can come to you. One letter, when there is something worth sending.</p>
<form class="sw-ask" method="dialog" data-sw-then="#post-ask-in"><label class="sw-sr" for="post-ask-at">Your email address</label><input class="sw-input" id="post-ask-at" type="email" placeholder="you@example.com" autocomplete="email" required><button class="sw-btn sw-btn-ink" type="submit">Send it to me</button></form>
<p class="sw-cta-done" id="post-ask-in" role="status" hidden>{{icon check 20}}<b>You are in</b><small>One letter, when there is one.</small></p>
<p class="sw-cta-sign"><b>Swarnil</b><small>Wrote it by the canal</small></p>
</section>
</article>
</main>
{{foot short}}
:::

::: shape post-plain

## Rules

::: do
<div class="sw-stack sw-stack-2"><nav class="sw-crumbs" aria-label="Where you are"><ol><li><a href="#rules">Home</a></li><li><a href="#rules">Writing</a></li><li><span aria-current="page">A flat in two weeks</span></li></ol></nav><p class="sw-h2">A flat in two weeks</p></div>
---
The trail directly above the title, starting on the same edge.
:::
::: dont
{{art crumbs-far}}
---
The trail in a strip of its own under the bar, out at the edge of the window, far from the words it belongs to.
:::
::: do
{{art rail-stays}}
---
The contents, and what stays with them, in one group that follows the reader down and starts level with the text.
:::
::: dont
{{art rail-stack}}
---
Five widgets in a column that scrolls away with the page. A sidebar that is not looked up is decoration.
:::
::: do
{{art keep-share}}
---
One share row, at the foot of the text, where a reader who has finished is.
:::
::: dont
{{art share-thrice}}
---
Share buttons at the top, again down the side, and again at the foot. A page is passed on once.
:::
::: do
An advert in the sidebar under the contents, labelled "Advertisements".
:::
::: dont
An advert between two paragraphs of one thought, or one dressed as the next post.
:::

## On a phone

Under sixty rem the page is one column: the bar, then the trail, title, line and byline, then the picture and the text, then share, the author and the pager, and last everything that was beside the text. The contents come after the text, because a list of headings above the first paragraph pushes the reading off the first screen. Press **Phone** on a frame above.

## Related

- [Page shapes](/patterns/page-shapes/), for the others.
- [A list of things](/patterns/list/), which is where a reader comes from.
- [A letter](/patterns/letter/) and [Answers](/patterns/answers/): writing that is not a post, and does not look like one.
- [Sidebars](/patterns/sidebars/) and [Layout](/foundations/layout/), for `sw-split`, `sw-col` and the measure.
