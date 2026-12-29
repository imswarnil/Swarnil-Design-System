---
title: Link
summary: Words that take you somewhere, underlined because there is no colour to say so.
group: Actions
order: 12
css: link
icon: link
---

::: example
<a class="sw-link" href="#top">How the move went</a>
<a class="sw-link sw-link-quiet" href="#top">Privacy</a>
<a class="sw-link-more" href="#top">All writing{{icon right 16}}</a>
:::

For going to a place: another page, a part of this one, another site. For something that happens when it is pressed, use a [button](/components/button/).

## Four kinds, each where it lives

::: example two nocode
<div><div class="ds-spec"><p class="sw-ui">Already have an account? <a class="sw-link" href="#top">Sign in</a></p></div><p class="sw-small"><b>On its own.</b> <code>sw-link</code>. Ink, with a thin line that turns from grey to ink under the pointer</p></div>
<div><div class="ds-spec"><a class="sw-link sw-link-quiet" href="#top">Privacy</a><a class="sw-link sw-link-quiet" href="#top">Terms</a><a class="sw-link sw-link-quiet" href="#top">Sitemap</a></div><p class="sw-small"><b>The second voice.</b> <code>sw-link-quiet</code>. Small print under a form, a row in a footer. It keeps its line</p></div>
<div><div class="ds-spec"><a class="sw-link-more" href="#top">All the videos{{icon right 16}}</a></div><p class="sw-small"><b>Leads on.</b> <code>sw-link-more</code>. Ends a section and goes to the rest of it. Heavier, an arrow after, no line until the pointer arrives</p></div>
<div><div class="ds-spec"><a class="sw-link" href="https://github.com/" rel="noopener">The repository{{icon out}}</a></div><p class="sw-small"><b>Leaves the site.</b> An arrow inside the link, sized to the text. Only on the ones a reader would not expect</p></div>
:::

At the end of a section's heading the same job is done by `sw-more`, which is part of [Rows](/components/rows/).

## In running text

No class is needed. [Prose](/components/prose/) underlines every link in it.

::: example column
<div class="sw-prose" style="max-width:34rem;margin-inline:auto"><p>The flat was found in two weeks. What it cost is in <a href="#top">the first month, in receipts</a>, and the part about the agent is in <a href="#top">eleven viewings</a>.</p></div>
:::

## States

- **Under the pointer** the line turns to ink.
- **In focus** the keyboard draws the ring.
- There is no pressed state and no disabled one. A link that cannot be followed is not a link, it is text.

## Do and do not

::: do
<p class="sw-ui" style="max-width:19rem">The numbers are in <a class="sw-link" href="#top">the first month, in receipts</a>.</p>
---
The link is the name of the place, and the full stop is outside it.
:::
::: dont
<p class="sw-ui" style="max-width:19rem">To see the numbers, <a class="sw-link" href="#top">click here</a>.</p>
---
"Click here" says nothing to someone moving through the page link by link.
:::
::: do
<p class="sw-ui" style="max-width:19rem">It is all in <a class="sw-link" href="#top">the letter from March</a>.</p>
---
Underlined. With no colour, the line is the only thing that says it is a link.
:::
::: dont
<p class="sw-ui" style="max-width:19rem">It is all in <a href="#top" style="font-weight:650">the letter from March</a>.</p>
---
Heavier words and no line. That reads as stress, not as somewhere to go.
:::

## Accessibility

- A link is an `<a>` with an `href`. Without the `href` the keyboard cannot reach it.
- An icon inside a link is `aria-hidden`. If it means "leaves the site" and that matters, the words say so too.
- A link that opens a new window says so in its words. Most should not open one.
- A link that opens a menu or sends a form is a button with the wrong name.
