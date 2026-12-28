---
title: Link
summary: Words that take you somewhere, underlined because there is no colour to say so.
group: Actions
order: 12
css: link
icon: link
---

::: example
<a class="sw-link" href="#when-to-use-it">How the move went</a>
<a class="sw-link sw-link-quiet" href="#when-to-use-it">Privacy</a>
<a class="sw-link-more" href="#when-to-use-it">All writing{{icon right 16}}</a>
:::

## When to use it

- For going to a place: another page, a part of this page, another site.
- On its own, outside running text: under a form, in a footer, at the end of a section.

Inside running text you do not need this class. [Prose](/components/prose/) already underlines every link in it.

For something that happens when it is pressed, use a [button](/components/button/). A link that opens a menu or sends a form is a button with the wrong name.

## A link on its own

`sw-link` is ink with a thin line under it. The line is the grey of small print until the pointer arrives, and then it is ink.

::: example column left
<p class="sw-ui">Already have an account? <a class="sw-link" href="#a-link-on-its-own">Sign in</a></p>
:::

## The second voice

`sw-link-quiet` is for a link that is there if you want it: the small print under a form, a row of them in a footer. It keeps its line, so it still reads as a link.

::: example
<a class="sw-link sw-link-quiet" href="#the-second-voice">Privacy</a>
<a class="sw-link sw-link-quiet" href="#the-second-voice">Terms</a>
<a class="sw-link sw-link-quiet" href="#the-second-voice">Sitemap</a>
:::

## A link that leads on

`sw-link-more` ends a section and goes to the rest of it. It is heavier, it has no line until the pointer is on it, and an arrow follows the words.

::: example
<a class="sw-link-more" href="#a-link-that-leads-on">All the videos{{icon right 16}}</a>
<a class="sw-link-more" href="#a-link-that-leads-on">The whole course{{icon right 16}}</a>
:::

At the end of a section's heading, the same job is done by `sw-more`, which is part of [Rows](/components/rows/).

## Leaving the site

A link that leaves this site says so with an arrow after the words. Put the icon inside the link and it is sized to the text.

::: example
<a class="sw-link" href="https://github.com/" rel="noopener">The repository{{icon out}}</a>
<a class="sw-link sw-link-quiet" href="https://www.youtube.com/" rel="noopener">Watch on YouTube{{icon out}}</a>
:::

Only mark the ones a reader would not expect. A row of social places is all outside links, and nobody needs seven arrows to know it.

## States

The pointer turns the line to ink. The keyboard draws the ring. A link has no pressed state and is never disabled: if it cannot be followed, it is not a link, it is text.

## Words in a link

- Name the place: **The first month, in receipts**, not "this post".
- Never "click here" or "read more". Out of its sentence, the link should still say where it goes.
- Keep the full stop outside the link.

::: do
<p class="sw-ui" style="max-width:19rem">The numbers are in <a class="sw-link" href="#words-in-a-link">the first month, in receipts</a>.</p>
---
The link is the name of the place.
:::
::: dont
<p class="sw-ui" style="max-width:19rem">To see the numbers, <a class="sw-link" href="#words-in-a-link">click here</a>.</p>
---
"Click here" says nothing to someone moving through the page link by link.
:::

## Accessibility

- A link is an `<a>` with an `href`. Without the `href` the keyboard cannot reach it.
- Do not take the underline off a link in a sentence. With no colour, the line is the only thing that says it is one.
- An icon inside a link is `aria-hidden`. If it carries meaning, such as "leaves the site", the words should carry it too when it matters.
- A link that opens a new window should say so in its words. Most should not open one.
