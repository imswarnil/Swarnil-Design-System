---
title: Comment
summary: What one person said under a post. A face, a name, when, their words, and a way to answer.
group: Display
order: 114
css: comment
icon: message
---

::: example column
<ul class="sw-comments">
<li class="sw-comment"><span class="sw-face" aria-hidden="true">M</span><div><p class="sw-comment-who"><b>Marek</b><time datetime="2026-11-13">13 Nov</time></p><div class="sw-comment-says"><p>Which question was it?</p></div>
<ul class="sw-comments">
<li class="sw-comment"><span class="sw-face sw-face-sm" aria-hidden="true">L</span><div><p class="sw-comment-who"><b>Lena</b><small>Author</small><time datetime="2026-11-13">13 Nov</time></p><div class="sw-comment-says"><p>What would you change about this flat if it were yours?</p></div></div></li>
</ul>
</div></li>
</ul>
:::

Under a post, a video or a lesson, for what readers wrote back. A guestbook is the same list without the post above it. The names and words on this page are samples.

## What a comment holds

::: anatomy column
<ul class="sw-comments ds-fit-lg ds-fit-mid">
<li class="sw-comment"><span class="sw-face" aria-hidden="true">A</span><div><p class="sw-comment-who" style="width:fit-content"><b>Anna</b><time datetime="2026-11-14">14 Nov</time></p><div class="sw-comment-says"><p>The part about asking the same question at every viewing is the one I will use. We are looking next month.</p></div><p class="sw-comment-acts" style="width:fit-content"><button class="sw-btn sw-btn-quiet sw-btn-sm" type="button">{{icon talk 16}}Reply</button></p></div></li>
</ul>
---
.sw-comment > .sw-face | The face | The writer's picture, or the first letter of their name | left
.sw-comment-who | Who and when | The name in a `b`, the date in a `time` | right
.sw-comment-says | The words | Paragraphs, a link, at most a picture. No box and no ground | right
.sw-comment-acts | What can be done | Quiet buttons: reply, and for the writer, delete | right
:::

```html
<ul class="sw-comments">
  <li class="sw-comment">
    <span class="sw-face" aria-hidden="true">A</span>
    <div>
      <p class="sw-comment-who"><b>Anna</b><time datetime="2026-11-14">14 Nov</time></p>
      <div class="sw-comment-says"><p>What they wrote.</p></div>
      <p class="sw-comment-acts"><button class="sw-btn sw-btn-quiet sw-btn-sm" type="button">Reply</button></p>
    </div>
  </li>
</ul>
```

## An answer, and one that waits

::: example two
<div><ul class="sw-comments">
<li class="sw-comment"><span class="sw-face" aria-hidden="true">M</span><div><p class="sw-comment-who"><b>Marek</b><time datetime="2026-11-13">13 Nov</time></p><div class="sw-comment-says"><p>Which question was it?</p></div>
<ul class="sw-comments">
<li class="sw-comment"><span class="sw-face sw-face-sm" aria-hidden="true">L</span><div><p class="sw-comment-who"><b>Lena</b><small>Author</small><time datetime="2026-11-13">13 Nov</time></p><div class="sw-comment-says"><p>It is in the post, under the third heading.</p></div>
<ul class="sw-comments">
<li class="sw-comment"><span class="sw-face sw-face-sm" aria-hidden="true">M</span><div><p class="sw-comment-who"><b>Marek</b><time datetime="2026-11-13">13 Nov</time></p><div class="sw-comment-says"><p>Found it. Thank you.</p></div></div></li>
</ul>
</div></li>
</ul>
</div></li>
</ul><p class="sw-small"><b>An answer.</b> A list inside the comment it answers, one step in, with a small face. An answer to an answer goes no further in. The writer of the post is marked with one small word, <b>Author</b></p></div>
<div><ul class="sw-comments">
<li class="sw-comment" data-held><span class="sw-face" aria-hidden="true">A</span><div><p class="sw-comment-who"><b>Anna</b><small>Waiting to be read. Only you can see this.</small></p><div class="sw-comment-says"><p>One more thing: did the landlord mind the question?</p></div></div></li>
</ul><p class="sw-small"><b>data-held.</b> When comments are read by a person before they show, the writer still sees their own, set back, with a line that says why. Nobody else sees it</p></div>
:::

## Under a post

The box to write in is a [field](/components/field/) with one ink [button](/components/button/). It goes above the list, so the newest words sit just under it.

::: example column
<section class="sw-stack sw-stack-6 ds-fit-lg ds-fit-mid">
<div class="sw-prose"><p>The eleventh flat was the one that made the fourth look good. We signed on a Friday.</p></div>
<div>
<div class="sw-head sw-head-sm">{{icon talk}}<h3 class="sw-head-title">Comments</h3><span class="sw-head-says">Read by a person before they show</span></div>
<form class="sw-comment" onsubmit="return false"><span class="sw-face" aria-hidden="true">A</span><div><div class="sw-field"><label class="sw-label" for="c-say">Add a comment</label><textarea class="sw-input" id="c-say" rows="2"></textarea></div><p class="sw-btns" style="margin-top:.75rem"><button class="sw-btn sw-btn-ink sw-btn-sm" type="submit">Send</button></p></div></form>
</div>
<ul class="sw-comments">
<li class="sw-comment"><span class="sw-face" aria-hidden="true">A</span><div><p class="sw-comment-who"><b>Anna</b><time datetime="2026-11-14">14 Nov</time></p><div class="sw-comment-says"><p>The part about asking the same question at every viewing is the one I will use. We are looking next month.</p></div><p class="sw-comment-acts"><button class="sw-btn sw-btn-quiet sw-btn-sm" type="button">{{icon talk 16}}Reply</button></p></div></li>
<li class="sw-comment"><span class="sw-face" aria-hidden="true">M</span><div><p class="sw-comment-who"><b>Marek</b><time datetime="2026-11-13">13 Nov</time></p><div class="sw-comment-says"><p>Which question was it?</p></div><p class="sw-comment-acts"><button class="sw-btn sw-btn-quiet sw-btn-sm" type="button">{{icon talk 16}}Reply</button></p></div></li>
</ul>
</section>
:::

To someone who is not signed in, show one line and a link in place of the box: do not show a box that cannot be used. With no comments yet, say so in one plain line and keep the box. See [Empty](/components/empty/).

## Rules

::: do
<ul class="sw-comments" style="width:100%"><li class="sw-comment"><span class="sw-face" aria-hidden="true">A</span><div><p class="sw-comment-who"><b>Anna</b><time datetime="2026-11-14">14 Nov</time></p><div class="sw-comment-says"><p>We are looking next month.</p></div></div></li></ul>
---
Something a person said, and the day they said it.
:::
::: dont
<div style="width:100%;padding:.875rem;border:1px solid var(--sw-line);border-radius:1rem;box-shadow:0 .375rem 1rem rgb(0 0 0/.1)"><p class="sw-comment-who"><b>Anna</b><span class="sw-tag">Top fan</span><span>3 hours ago</span></p><p class="sw-ui" style="margin-top:.375rem">We are looking next month.</p><p class="sw-small sw-cluster" style="margin-top:.5rem">{{icon star 14}}<span>128 likes</span><span>Ranked first</span></p></div>
---
A box, a badge, a count of likes and a rank. And "3 hours ago" for ever.
:::

- Newest first, unless the comments are a conversation that reads from the top.
- A date, not "3 hours ago": after a day, the day.
- Never show a sample comment as a real one. On a real page a made-up comment is marked **Sample** or left out.

## Accessibility

- The list is a `<ul>`, and answers are a list inside the item they answer, so the structure is read out.
- The face has no text of its own when the name is beside it.
- Each button says what it does. When there are many, add the name for screen readers: "Reply to Anna".
- A comment's words can hold a long link. They break inside it before they push the page wider.

## Related

[Face](/components/face/), [Field](/components/field/), [Board](/components/board/), [Empty](/components/empty/), [People](/patterns/people/).
