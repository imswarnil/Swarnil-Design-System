---
title: Share
summary: One row at the foot of a page that passes it on.
group: Actions
order: 16
css: share
icon: share
---

::: example
<div class="sw-share">
<span class="sw-share-label">Share</span>
<button class="sw-btn sw-btn-sm" type="button" data-sw-copy="https://design.imswarnil.com/components/share/" data-sw-toast="Link copied">{{icon link 16}}<span>Copy link</span></button>
<a class="sw-btn sw-btn-sm sw-btn-icon sw-tip" href="#when-to-use-it" aria-label="Share on X" data-sw-tip="X">{{brand x 16}}</a>
<a class="sw-btn sw-btn-sm sw-btn-icon sw-tip" href="#when-to-use-it" aria-label="Share on WhatsApp" data-sw-tip="WhatsApp">{{brand whatsapp 16}}</a>
<a class="sw-btn sw-btn-sm sw-btn-icon sw-tip" href="#when-to-use-it" aria-label="Share on Reddit" data-sw-tip="Reddit">{{brand reddit 16}}</a>
<a class="sw-btn sw-btn-sm sw-btn-icon sw-tip" href="#when-to-use-it" aria-label="Send by email" data-sw-tip="Email">{{icon mail 16}}</a>
</div>
:::

## When to use it

- Once, at the end of anything that can be passed on: a post, a video, a project, a lesson.
- It is the same row on every page, in the same place. A reader who has found it once knows where it is.

Not at the top of a page, not floating at the side, and not twice. A page that cannot be passed on, such as an account page or a search, has none.

## What is in it

The row is built from small [buttons](/components/button/). In order:

1. The word "Share", in the grey of small print.
2. **Copy link**, with its words. It is the one most people want, so it is the only one that is spelled out.
3. A few places, each by its mark, each with an `aria-label` and a [tooltip](/components/tooltip/).
4. Email last, because it is the oldest and works for everyone.

Pick three or four places your readers really use. Seven marks in a row is a wall, and every one of them is another company's logo on your page.

## At the end of a post

`sw-share-end` puts a hairline above the row and gives it room, so it closes the page.

::: example column
<div style="max-width:40rem;width:100%;margin-inline:auto">
<p class="sw-body">And that was the first month. The flat was found in two weeks and the boxes took another two.</p>
<div class="sw-share sw-share-end">
<span class="sw-share-label">Share</span>
<button class="sw-btn sw-btn-sm" type="button" data-sw-copy="https://design.imswarnil.com/components/share/" data-sw-toast="Link copied">{{icon link 16}}<span>Copy link</span></button>
<a class="sw-btn sw-btn-sm sw-btn-icon" href="#at-the-end-of-a-post" aria-label="Share on X">{{brand x 16}}</a>
<a class="sw-btn sw-btn-sm sw-btn-icon" href="#at-the-end-of-a-post" aria-label="Share on Bluesky">{{brand bluesky 16}}</a>
<a class="sw-btn sw-btn-sm sw-btn-icon" href="#at-the-end-of-a-post" aria-label="Send by email">{{icon mail 16}}</a>
</div>
</div>
:::

## With Ask AI

A page can also be handed to an AI: "read this and answer my question". That is a [menu](/components/menu/) at the end of the same row, set off by a hairline with `sw-share-more`.

::: example tall left
<div class="sw-share" style="align-self:flex-start">
<span class="sw-share-label">Share</span>
<button class="sw-btn sw-btn-sm" type="button" data-sw-copy="https://design.imswarnil.com/components/share/" data-sw-toast="Link copied">{{icon link 16}}<span>Copy link</span></button>
<a class="sw-btn sw-btn-sm sw-btn-icon" href="#with-ask-ai" aria-label="Share on X">{{brand x 16}}</a>
<a class="sw-btn sw-btn-sm sw-btn-icon" href="#with-ask-ai" aria-label="Send by email">{{icon mail 16}}</a>
<span class="sw-share-more">
<details class="sw-menu" data-sw-menu open style="align-self:flex-start">
<summary class="sw-btn sw-btn-sm">{{icon ai 16}}Ask AI{{icon down 14}}</summary>
<div class="sw-menu-panel">
<a href="#with-ask-ai">{{brand claude}}<span>Claude<small>Opens with this page</small></span></a>
<a href="#with-ask-ai">{{brand perplexity}}<span>Perplexity<small>Opens with this page</small></span></a>
<a href="#with-ask-ai">{{brand gemini}}<span>Gemini<small>Copies the question first</small></span></a>
</div>
</details>
</span>
</div>
:::

## What it says back

Copying a link shows nothing by itself, so the button answers twice: its own words change to "Copied" for a moment, and a [toast](/components/toast/) says "Link copied". Both come from attributes on the button.

```html
<button class="sw-btn sw-btn-sm" type="button"
	data-sw-copy="https://example.com/the-page/"
	data-sw-toast="Link copied">
	<svg class="sw-icon sw-icon-sm" aria-hidden="true"><use href="/icons.svg#link"/></svg>
	<span>Copy link</span>
</button>
```

## Rules

::: do
One row, at the end, the same on every page.
:::
::: dont
A box round it, a heading over it, or a count of how many times the page was shared.
:::

## Accessibility

- Every button that is only a mark has an `aria-label` that says what it does: "Share on X", not "X".
- The marks are other companies' trademarks. They are drawn in the page's ink and used only to point at their owner.
- The row wraps on a narrow screen. Nothing in it scrolls sideways.
