---
title: Face
summary: A person's picture, small, beside their name. Round, or a letter when there is no picture.
group: Display
order: 96
css: face
icon: person
---

::: example
<span class="sw-face sw-face-sm"><img src="/assets/owner/me.jpg" alt="Swarnil" width="480" height="480"></span>
<span class="sw-face"><img src="/assets/owner/me.jpg" alt="Swarnil" width="480" height="480"></span>
<span class="sw-face sw-face-lg"><img src="/assets/owner/me.jpg" alt="Swarnil" width="480" height="480"></span>
<span class="sw-face" aria-hidden="true">A</span>
:::

It is the one round picture in the system, and that is how you know it is a person: a post, a place and a project are rectangles. A project or a product gets a [tile](/components/tile/).

## Three sizes, and a letter

::: example four
<div><span><span class="sw-face sw-face-sm"><img src="/assets/owner/me.jpg" alt="Swarnil" width="480" height="480"></span></span><p class="sw-small"><b>sw-face-sm.</b> 28 px. In a byline, in a reply</p></div>
<div><span><span class="sw-face"><img src="/assets/owner/me.jpg" alt="Swarnil" width="480" height="480"></span></span><p class="sw-small"><b>sw-face.</b> 40 px. Beside a comment, in a row</p></div>
<div><span><span class="sw-face sw-face-lg"><img src="/assets/owner/me.jpg" alt="Swarnil" width="480" height="480"></span></span><p class="sw-small"><b>sw-face-lg.</b> 64 px. An author card, a page about a person</p></div>
<div><span><span class="sw-face" aria-hidden="true">A</span></span><p class="sw-small"><b>No picture.</b> The first letter of the name, heavy, on the soft ground</p></div>
:::

The picture is cropped from the middle, so use one that is already square with the face in the centre.

## Where it goes

Beside a name, every time: under a title, on a comment, at the start of a row about a person.

::: example column
<div class="sw-stack sw-stack-6 ds-fit-lg ds-fit-mid">
<p class="sw-byline"><a href="#top"><span class="sw-face sw-face-sm"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><b>Swarnil</b></a><time datetime="2026-11-12">12 Nov 2026</time><span>6 min read</span></p>
<ul class="sw-rows">
<li><span class="sw-row"><span class="sw-face" aria-hidden="true">A</span><span class="sw-row-text"><span class="sw-row-name">Anna</span><span class="sw-row-line">Asked the question the next lesson answers.</span></span><span class="sw-row-end">14 Nov</span></span></li>
<li><span class="sw-row"><span class="sw-face" aria-hidden="true">M</span><span class="sw-row-text"><span class="sw-row-name">Marek</span><span class="sw-row-line">Sent a picture of the finished page.</span></span><span class="sw-row-end">13 Nov</span></span></li>
</ul>
<span class="sw-cluster sw-cluster-4"><span class="sw-faces"><span class="sw-face"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><span class="sw-face" aria-hidden="true">A</span><span class="sw-face" aria-hidden="true">M</span><span class="sw-face" aria-hidden="true">+4</span></span><span class="sw-quiet sw-ui">Swarnil, Anna, Marek and four others</span></span>
</div>
:::

`sw-faces` sets several in a row, each a little over the one before, with a ring of the page's colour between them. The last can be a count of the rest. Say in words who they are beside it: the row of faces is not information by itself.

## Rules

::: do
<span class="sw-cluster sw-cluster-4"><span class="sw-face"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><span class="sw-strong">Swarnil</span></span>
---
A person, round, their name beside it.
:::
::: dont
<span class="sw-cluster sw-cluster-4"><span class="sw-face" style="outline:2px solid var(--sw-ink);outline-offset:2px"><img src="/assets/photos/coffee-brew.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-strong">Coffee</span></span>
---
A ring round it, and a picture of something that is not a person.
:::
::: do
<span class="sw-cluster sw-cluster-4"><span class="sw-face" aria-hidden="true">A</span><span class="sw-strong">Anna</span></span>
---
A letter is honest about there being no picture.
:::
::: dont
<span class="sw-cluster sw-cluster-4"><span class="sw-face" aria-hidden="true">{{icon person}}</span><span class="sw-strong">Anna</span></span>
---
A drawn head, or a stock photograph, filling the gap.
:::

## Accessibility

- When the name is written beside the face, give the picture `alt=""`. Hearing the name twice helps nobody.
- When the face stands alone, the `alt` text is the person's name.
- A face that is a link needs the name in the link as well, written or as an `aria-label`.

## Related

[Byline](/components/byline/), [Comment](/components/comment/), [Quote](/components/quote/), [Tile](/components/tile/).
