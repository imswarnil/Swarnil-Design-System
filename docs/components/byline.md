---
title: Byline
summary: Who wrote it and when, on one line under a title. And the same person at more length, at the foot.
group: Display
order: 98
css: byline
icon: pen
---

::: example
<p class="sw-byline"><a href="#top"><span class="sw-face sw-face-sm"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><b>Swarnil</b></a><time datetime="2026-11-12">12 Nov 2026</time><span>6 min read</span></p>
:::

## When to use it

Under the title of anything a person made and signed: a post, a video, a lesson, a letter. It sits in the [hero](/components/hero/), after the line under the title.

A page that is not by anyone in particular, such as a list or a privacy page, does not have one.

## What is on the line

In this order, and only what is true and useful.

1. **Who.** A small [face](/components/face/) and the name, together one link to the author's page.
2. **When.** The date it was published, in a `<time>` with a machine date in `datetime`.
3. **How long.** Minutes to read or to watch.

The facts are set apart by space alone. Do not type a dot or a bar between them: when the line wraps on a phone, a typed mark ends up at the start of a line.

::: example
<p class="sw-byline"><a href="#what-is-on-the-line"><span class="sw-face sw-face-sm"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><b>Swarnil</b></a><time datetime="2026-11-12">12 Nov 2026</time><span>{{icon clock 14}}6 min read</span><span>Updated 20 Nov</span></p>
:::

An icon before a fact is allowed when it says what the number is. Four things is the most a byline holds.

## Without a face

On a list of one person's own work the face says nothing new. Leave it out and keep the name.

::: example
<p class="sw-byline"><a href="#without-a-face"><b>Swarnil</b></a><time datetime="2026-11-12">12 Nov 2026</time><span>6 min read</span></p>
:::

## The author card

`sw-author` is the same person said at more length: a large face, the name as a link to their page, a sentence or two, and one or two ways on. It goes once, at the foot of what they wrote, between two hairlines.

::: example column
<aside class="sw-author" aria-label="About the author">
<span class="sw-face sw-face-lg"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span>
<p class="sw-author-name"><a href="#the-author-card">Swarnil</a></p>
<p class="sw-author-says">Makes videos, builds tools and writes about both. Everything on this site was made by one person.</p>
<p class="sw-author-links"><a class="sw-btn sw-btn-sm" href="#the-author-card">Everything by Swarnil</a><a href="#the-author-card">{{icon rss 16}}Follow</a></p>
</aside>
:::

Every byline and every author card on a site leads to the same place: the author's page.

## In a sidebar

`sw-author-stack` sets the face on top and takes the hairlines away, for a [widget](/components/widget/).

::: example
<aside class="sw-author sw-author-stack" aria-label="About the author" style="width:16rem">
<span class="sw-face sw-face-lg"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span>
<p class="sw-author-name"><a href="#in-a-sidebar">Swarnil</a></p>
<p class="sw-author-says">Makes videos, builds tools and writes about both.</p>
<p class="sw-author-links"><a class="sw-btn sw-btn-sm" href="#in-a-sidebar">About</a></p>
</aside>
:::

## Words

- The name is as the person writes it. No "By", no "Written by", no title.
- A date in a byline is short: **12 Nov 2026**.
- **6 min read** or **9 min**. Do not round a two minute post up to "5 min".
- The sentence in an author card says what the person does, in their own plain words. It is not a list of roles.

::: do
<p class="sw-byline"><a href="#words"><b>Swarnil</b></a><time datetime="2026-11-12">12 Nov 2026</time><span>6 min read</span></p>
---
Who, when, how long.
:::
::: dont
<p class="sw-byline"><a href="#words"><b>By Swarnil, author and creator</b></a><span>Posted on November 12th, 2026 at 9:41 am</span><span>1,204 words</span><span>3 topics</span><span>12 notes</span></p>
---
A title after the name, a date to the minute, and three counts nobody asked for.
:::

## Accessibility

- The picture in a byline has `alt=""`, because the name is right beside it.
- The date is a `<time>` with `datetime`, so it can be read out and understood whatever the reader's language.
- The name is the link's words. The whole of face and name is one thing to press.
