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

## When to use it

Wherever a person is named and it helps to see them: the author of a post in a [byline](/components/byline/), the writer of a [comment](/components/comment/), who said a [quote](/components/quote/), a list of people.

It is for people only. A project, a product or a place gets a [tile](/components/tile/).

## The shape

Round. It is the one round picture in the system, and that is how you know it is a person: a post, a place and a project are rectangles, and a person is a circle.

The picture is cropped from the middle. Use a picture that is already square, with the face in the centre.

## Three sizes

| Class | Size | Where |
| --- | --- | --- |
| `sw-face-sm` | 28 px | In a byline, in a reply |
| `sw-face` | 40 px | Beside a comment, in a row |
| `sw-face-lg` | 64 px | An author card, the head of a page about a person |

## With no picture

Put the first letter of the name inside. It is set heavy, in capitals, on the soft ground. Hide it from screen readers when the name is written beside it.

::: example
<span class="sw-cluster sw-cluster-4"><span class="sw-face" aria-hidden="true">A</span><span class="sw-strong">Anna</span></span>
<span class="sw-cluster sw-cluster-4"><span class="sw-face" aria-hidden="true">M</span><span class="sw-strong">Marek</span></span>
:::

Never fill the gap with a stock photograph or a drawn head. A letter is honest about there being no picture.

## A few people

`sw-faces` sets several in a row, each a little over the one before, with a ring of the page's colour between them. The last can be a count of the rest.

::: example
<span class="sw-faces"><span class="sw-face"><img src="/assets/owner/me.jpg" alt="Swarnil" width="480" height="480"></span><span class="sw-face" aria-hidden="true">A</span><span class="sw-face" aria-hidden="true">M</span><span class="sw-face" aria-hidden="true">+4</span></span>
:::

Say in words who they are beside it, such as "Swarnil, Anna, Marek and four others". The row of faces is not information by itself.

## Rules

::: do
<span class="sw-cluster sw-cluster-4"><span class="sw-face"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><span class="sw-strong">Swarnil</span></span>
---
A person, round, their name beside it.
:::
::: dont
<span class="sw-cluster sw-cluster-4"><span class="sw-face" style="outline:2px solid var(--sw-ink);outline-offset:2px"><img src="/assets/photos/coffee-brew.jpg" alt="" width="1600" height="1067"></span><span class="sw-strong">Coffee</span></span>
---
A ring round it, and a picture of something that is not a person.
:::

## Accessibility

- When the name is written beside the face, give the picture `alt=""`. The name already says who it is, and hearing it twice helps nobody.
- When the face stands alone, the `alt` text is the person's name.
- A face that is a link needs the name in the link as well, written or as an `aria-label`.
