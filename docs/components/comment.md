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
<li class="sw-comment"><span class="sw-face" aria-hidden="true">A</span><div><p class="sw-comment-who"><b>Anna</b><time datetime="2026-11-14">14 Nov</time></p><div class="sw-comment-says"><p>The part about asking the same question at every viewing is the one I will use. We are looking next month.</p></div><p class="sw-comment-acts"><button class="sw-btn sw-btn-quiet sw-btn-sm" type="button">{{icon talk 16}}Reply</button></p></div></li>
<li class="sw-comment"><span class="sw-face" aria-hidden="true">M</span><div><p class="sw-comment-who"><b>Marek</b><time datetime="2026-11-13">13 Nov</time></p><div class="sw-comment-says"><p>Which question was it?</p></div><p class="sw-comment-acts"><button class="sw-btn sw-btn-quiet sw-btn-sm" type="button">{{icon talk 16}}Reply</button></p></div></li>
</ul>
:::

The names and words on this page are samples.

## When to use it

Under a post, a video or a lesson, for what readers wrote back. Also for a guestbook, which is the same list without the post above it.

## What a comment holds

| Piece | Class | What it is |
| --- | --- | --- |
| The face | `sw-face` | The writer's picture, or the first letter of their name. |
| Who and when | `sw-comment-who` | The name in a `<b>`, the date in a `<time>`. |
| The words | `sw-comment-says` | Paragraphs, a link, at most a picture. |
| What can be done | `sw-comment-acts` | Quiet buttons: reply, and for the writer, delete. |

There is no box and no ground. Comments are a list, set apart by space.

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

## An answer

An answer is another list of comments inside the comment it answers. It sits one step in, under the words, with a small face.

An answer to an answer goes no further in. On a phone a third step would leave the words a column a few letters wide.

::: example column
<ul class="sw-comments">
<li class="sw-comment"><span class="sw-face" aria-hidden="true">M</span><div><p class="sw-comment-who"><b>Marek</b><time datetime="2026-11-13">13 Nov</time></p><div class="sw-comment-says"><p>Which question was it?</p></div>
<ul class="sw-comments">
<li class="sw-comment"><span class="sw-face sw-face-sm" aria-hidden="true">L</span><div><p class="sw-comment-who"><b>Lena</b><small>Author</small><time datetime="2026-11-13">13 Nov</time></p><div class="sw-comment-says"><p>What would you change about this flat if it were yours? It is in the post, under the third heading.</p></div>
<ul class="sw-comments">
<li class="sw-comment"><span class="sw-face sw-face-sm" aria-hidden="true">M</span><div><p class="sw-comment-who"><b>Marek</b><time datetime="2026-11-13">13 Nov</time></p><div class="sw-comment-says"><p>Found it. Thank you.</p></div></div></li>
</ul>
</div></li>
</ul>
</div></li>
</ul>
:::

The person who wrote the post is marked with one small word after their name, **Author**. Not a colour, not a badge.

## Waiting to be let through

When comments are read by a person before they show, the writer still sees their own, set back, with a line that says why. `data-held` on the comment does it. Nobody else sees it at all.

::: example column
<ul class="sw-comments">
<li class="sw-comment" data-held><span class="sw-face" aria-hidden="true">A</span><div><p class="sw-comment-who"><b>Anna</b><small>Waiting to be read. Only you can see this.</small></p><div class="sw-comment-says"><p>One more thing: did the landlord mind the question?</p></div></div></li>
</ul>
:::

## Writing one

The box to write in is a [field](/components/field/) with one ink [button](/components/button/). It goes above the list, so the newest words sit just under it.

::: example column
<form class="sw-comment" onsubmit="return false"><span class="sw-face" aria-hidden="true">A</span><div><div class="sw-field"><label class="sw-label" for="c-say">Add a comment</label><textarea class="sw-input" id="c-say" rows="3"></textarea></div><p class="sw-btns" style="margin-top:.75rem"><button class="sw-btn sw-btn-ink sw-btn-sm" type="submit">Send</button></p></div></form>
:::

To someone who is not signed in, show one line and a link in place of the box. Do not show a box that cannot be used.

## With none yet

Say so in one plain line, and keep the box. See [Empty](/components/empty/).

## Rules

- Newest first, unless the comments are a conversation that reads from the top.
- No counts of likes and no ranking. A comment is something a person said.
- A date, not "3 hours ago" forever: after a day, the day.
- Never write a sample comment and show it as a real one. On a real page, a made-up comment is marked **Sample** or left out.

## Accessibility

- The list is a `<ul>`, and answers are a list inside the item they answer, so the structure is read out.
- The face has no text of its own when the name is beside it.
- Each button says what it does. When there are many, add the name for screen readers: "Reply to Anna".
- A comment's words can hold a long link. They break inside it before they push the page wider.
