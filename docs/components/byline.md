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

Under the title of anything a person made and signed. A page that is not by anyone in particular, such as a list or a privacy page, does not have one.

## What is on the line

::: anatomy
<p class="sw-byline"><a href="#top"><span class="sw-face sw-face-sm"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><b>Swarnil</b></a><time datetime="2026-11-12">12 Nov 2026</time><span>{{icon clock 14}}6 min read</span><span>Updated 20 Nov</span></p>
---
.sw-byline > a | Who | A small face and the name, together one link to the author's page | top
.sw-byline > time | When | The date it was published, short, in a `time` with a machine date | bottom
.sw-byline > span | How long | Minutes to read or to watch. An icon is allowed when it says what the number is | top
.sw-byline > span:last-child | One more | Four things is the most a byline holds | bottom
:::

```html
<p class="sw-byline">
  <a href="/swarnil/"><span class="sw-face sw-face-sm"><img src="…" alt=""></span><b>Swarnil</b></a>
  <time datetime="2026-11-12">12 Nov 2026</time>
  <span>6 min read</span>
</p>
```

The facts are set apart by space alone. Do not type a dot or a bar between them: when the line wraps on a phone, a typed mark ends up at the start of a line.

## Three forms

::: example two
<div><p class="sw-byline"><a href="#top"><b>Swarnil</b></a><time datetime="2026-11-12">12 Nov 2026</time><span>6 min read</span></p><p class="sw-small"><b>Without a face.</b> On a list of one person's own work the face says nothing new</p></div>
<div><aside class="sw-author sw-author-stack" aria-label="About the author"><span class="sw-face sw-face-lg"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><p class="sw-author-name"><a href="#top">Swarnil</a></p><p class="sw-author-says">Makes videos, builds tools and writes about both.</p><p class="sw-author-links"><a class="sw-btn sw-btn-sm" href="#top">About</a></p></aside><p class="sw-small"><b>sw-author-stack.</b> The face on top and no hairlines, for a widget in a sidebar</p></div>
:::

## The author card

`sw-author` is the same person said at more length: a large face, the name, a sentence or two, and one or two ways on. It goes once, at the foot of what they wrote, between two hairlines.

::: example column
<aside class="sw-author" aria-label="About the author">
<span class="sw-face sw-face-lg"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span>
<p class="sw-author-name"><a href="#top">Swarnil</a></p>
<p class="sw-author-says">Makes videos, builds tools and writes about both. Everything on this site was made by one person.</p>
<p class="sw-author-links"><a class="sw-btn sw-btn-sm" href="#top">Everything by Swarnil</a><a href="#top">{{icon rss 16}}Follow</a></p>
</aside>
:::

## On a post

The line under the title, and the card at the foot. Both lead to the same place: the author's page.

::: example column
<article class="sw-stack sw-stack-4 ds-fit-lg ds-fit-mid">
<header class="sw-hero">{{crumbs Home / Writing / A flat in two weeks}}<h3 class="sw-hero-title">A flat in two weeks</h3><p class="sw-hero-line">Eleven viewings, one question asked at every one of them, and what the answers had in common.</p><p class="sw-byline"><a href="#top"><span class="sw-face sw-face-sm"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><b>Swarnil</b></a><time datetime="2026-11-12">12 Nov 2026</time><span>6 min read</span></p></header>
<div class="sw-prose"><p>The first viewing was on a Monday, and by Friday I had a list of things nobody tells you to look at. The question came from the fourth one.</p></div>
<aside class="sw-author" aria-label="About the author"><span class="sw-face sw-face-lg"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><p class="sw-author-name"><a href="#top">Swarnil</a></p><p class="sw-author-says">Makes videos, builds tools and writes about both.</p><p class="sw-author-links"><a class="sw-btn sw-btn-sm" href="#top">Everything by Swarnil</a></p></aside>
</article>
:::

## Rules

::: do
<p class="sw-byline"><a href="#top"><b>Swarnil</b></a><time datetime="2026-11-12">12 Nov 2026</time><span>6 min read</span></p>
---
Who, when, how long.
:::
::: dont
<p class="sw-byline"><a href="#top"><b>By Swarnil, author and creator</b></a><span>Posted on November 12th, 2026 at 9:41 am</span><span>1,204 words</span><span>3 topics</span><span>12 notes</span></p>
---
A title after the name, a date to the minute, and three counts nobody asked for.
:::

- The name is as the person writes it. No "By", no "Written by", no title.
- A date is short: **12 Nov 2026**. A length is **6 min read** or **9 min**, never rounded up.
- The sentence in an author card says what the person does, in their own plain words. It is not a list of roles.

## Accessibility

- The picture in a byline has `alt=""`, because the name is right beside it.
- The date is a `<time>` with `datetime`, so it can be read out and understood whatever the reader's language.
- The name is the link's words. The whole of face and name is one thing to press.

## Related

[Face](/components/face/), [Hero](/components/hero/), [Widget](/components/widget/), [A post](/patterns/post/), [The author's page](/patterns/about/).
