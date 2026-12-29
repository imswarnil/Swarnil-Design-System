---
title: Question and answer
summary: A question somebody sent and the straight answer to it, marked with the letters Q and A. In columns for a page of them, large for one.
group: Display
order: 115
icon: ask
tile: 2
css: qa
---

::: example column
<ul class="sw-qa-cols">
<li><a class="sw-qa-item" href="#in-columns"><span class="sw-qa-mark" aria-hidden="true">Q</span><span class="sw-qa-q">Do I need a web font?</span><span class="sw-qa-short">No. The reader already has a good typeface, and it is on the screen before yours would have arrived.</span><span class="sw-qa-notes"><span>The site</span><time datetime="2026-11-02">2 Nov 2026</time></span></a></li>
<li><a class="sw-qa-item" href="#in-columns"><span class="sw-qa-mark" aria-hidden="true">Q</span><span class="sw-qa-q">How do you decide what a video is about?</span><span class="sw-qa-short">One sentence, written before the camera is on. If the sentence needs an "and", it is two videos.</span><span class="sw-qa-notes"><span>Video</span><time datetime="2026-10-21">21 Oct 2026</time></span></a></li>
</ul>
:::

## When to use it

For a question a real person asked, answered once, kept where the next person with the same question will find it. Not for help about the site itself: that is a [fold](/components/fold/).

## The letters

`sw-qa-mark` is the letter. Q is ink. `sw-qa-mark-a` is the page's colour with a hairline, and it stands on the soft ground. Two sizes beside the ordinary one.

::: example
<span class="sw-qa-mark sw-qa-mark-sm" aria-hidden="true">Q</span>
<span class="sw-qa-mark" aria-hidden="true">Q</span>
<span class="sw-qa-mark sw-qa-mark-lg" aria-hidden="true">Q</span>
<span class="sw-qa-mark sw-qa-mark-lg sw-qa-mark-a" aria-hidden="true">A</span>
:::

The letter is `aria-hidden`: the words beside it already say which is the question.

## In columns

`sw-qa-cols` is a list, two columns from a tablet up. Each `sw-qa-item` is the letter, the question (`sw-qa-q`), the short answer cut at three lines (`sw-qa-short`) and small print (`sw-qa-notes`). A hairline stands over each one. The answer to a pointer is a line under the question.

## In a row

In a list of [rows](/components/rows/), the small letter takes the place of a tile and stays level with the question.

::: example column
<ul class="sw-rows ds-fit-lg">
<li><a class="sw-row" href="#in-a-row"><span class="sw-qa-mark sw-qa-mark-sm" aria-hidden="true">Q</span><span class="sw-row-text"><span class="sw-row-name">Should a personal site have a dark side?</span><span class="sw-row-notes"><span>The site</span><span>3 Sep 2026</span></span></span><span class="sw-row-end">{{icon right 16}}</span></a></li>
<li><a class="sw-row" href="#in-a-row"><span class="sw-qa-mark sw-qa-mark-sm" aria-hidden="true">Q</span><span class="sw-row-text"><span class="sw-row-name">How long should a post be?</span><span class="sw-row-notes"><span>Writing</span><span>18 Sep 2026</span></span></span><span class="sw-row-end">{{icon right 16}}</span></a></li>
</ul>
:::

## One answer

`sw-qa` is the page: one column, a little wider than a post's text. `sw-qa-head` sets the large Q beside the question (`sw-qa-title`), and `sw-qa-answer` sets the large A beside the short answer, on the soft ground, signed with a [byline](/components/byline/).

::: example column
<div class="ds-fit-lg sw-stack">
<header class="sw-qa-head"><span class="sw-qa-mark sw-qa-mark-lg" aria-hidden="true">Q</span><h3 class="sw-qa-title">Which camera should a beginner buy?</h3><p class="sw-byline"><span>{{icon tag 14}}Video</span><time datetime="2026-10-06">6 Oct 2026</time></p></header>
<section class="sw-qa-answer" aria-label="The short answer"><span class="sw-qa-mark sw-qa-mark-lg sw-qa-mark-a" aria-hidden="true">A</span><div><p>The one already in the drawer. Buy a second one when you can name the picture the first one could not take.</p><p class="sw-byline"><a href="#one-answer"><span class="sw-face sw-face-sm"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><b>Swarnil</b></a><span>The short answer</span></p></div></section>
</div>
:::

## The box that asks

`sw-qa-ask` goes on a [ground](/components/ground/): the words on one side, a [form](/components/form/) on the other, and one under the other on a phone.

```html
<section class="sw-ground sw-ground-rules sw-ground-in sw-on-soft sw-qa-ask">
  <div class="sw-stack sw-stack-2"><h2 class="sw-h2">Ask one</h2><p class="sw-quiet">…</p></div>
  <form class="sw-form">…</form>
</section>
```

## Rules

::: do
The question in the words it was asked in, with its question mark.
:::
::: dont
A question tidied into a heading: "Camera recommendations".
:::
::: do
A short answer that is whole without the rest: yes, no, a number, a name.
:::
::: dont
"It depends" as the short answer. Say what it depends on, and answer for the usual case.
:::

## Accessibility

- The page of questions is a list, and each question is one link.
- On one answer the question is the page's `h1`, and the short answer is a `section` with a name.
- The letters are hidden from a screen reader. Nothing is said by them that the words do not say.

## Related

[Answers](/patterns/answers/), [Rows](/components/rows/), [Fold](/components/fold/), [Ground](/components/ground/).
