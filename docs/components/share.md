---
title: Share
summary: One row at the foot of a page that passes it on.
group: Actions
order: 16
css: share
icon: share
---

::: anatomy
<div class="sw-share">
<span class="sw-share-label">Share</span>
<button class="sw-btn sw-btn-sm" type="button" data-sw-copy="https://design.imswarnil.com/components/share/" data-sw-toast="Link copied">{{icon link 16}}<span>Copy link</span></button>
<a class="sw-btn sw-btn-sm sw-btn-icon sw-tip" href="#top" aria-label="Share on X" data-sw-tip="X">{{brand x 16}}</a>
<a class="sw-btn sw-btn-sm sw-btn-icon sw-tip" href="#top" aria-label="Share on WhatsApp" data-sw-tip="WhatsApp">{{brand whatsapp 16}}</a>
<a class="sw-btn sw-btn-sm sw-btn-icon sw-tip" href="#top" aria-label="Share on Reddit" data-sw-tip="Reddit">{{brand reddit 16}}</a>
<a class="sw-btn sw-btn-sm sw-btn-icon sw-tip" href="#top" aria-label="Send by email" data-sw-tip="Email">{{icon mail 16}}</a>
</div>
---
.sw-share-label | The word | "Share", in the grey of small print | top
[data-sw-copy] | Copy link | The one most people want, so the only one that is spelled out | bottom
[aria-label="Share on WhatsApp"] | A few places | Three or four your readers really use, each by its mark, with an `aria-label` and a [tooltip](/components/tooltip/) | top
[aria-label="Send by email"] | Email, last | The oldest, and it works for everyone | bottom
:::

The row is built from small [buttons](/components/button/). It goes once, at the end of anything that can be passed on: a post, a video, a project, a lesson.

## At the end of a post

`sw-share-end` puts a hairline above the row and gives it room, so it closes the page. Press **Copy link** to hear it answer.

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

Copying shows nothing by itself, so the button answers twice: its words change to "Copied" for a moment, and a [toast](/components/toast/) says "Link copied". Both come from attributes.

```html
<button class="sw-btn sw-btn-sm" type="button"
	data-sw-copy="https://example.com/the-page/"
	data-sw-toast="Link copied">
	<svg class="sw-icon sw-icon-sm" aria-hidden="true"><use href="/icons.svg#link"/></svg>
	<span>Copy link</span>
</button>
```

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

## Do and do not

::: do
<div class="sw-share"><span class="sw-share-label">Share</span><button class="sw-btn sw-btn-sm" type="button">{{icon link 16}}<span>Copy link</span></button><a class="sw-btn sw-btn-sm sw-btn-icon" href="#top" aria-label="Share on X">{{brand x 16}}</a><a class="sw-btn sw-btn-sm sw-btn-icon" href="#top" aria-label="Send by email">{{icon mail 16}}</a></div>
---
One row, at the end, the same on every page. A reader who has found it once knows where it is.
:::
::: dont
<div style="display:grid;gap:.75rem;padding:1rem;border:1px solid var(--sw-line);border-radius:var(--sw-radius-2)"><p class="sw-h3">Share this post</p><div class="sw-share"><a class="sw-btn sw-btn-sm sw-btn-icon" href="#top" aria-label="X">{{brand x 16}}</a><a class="sw-btn sw-btn-sm sw-btn-icon" href="#top" aria-label="WhatsApp">{{brand whatsapp 16}}</a><a class="sw-btn sw-btn-sm sw-btn-icon" href="#top" aria-label="Reddit">{{brand reddit 16}}</a><a class="sw-btn sw-btn-sm sw-btn-icon" href="#top" aria-label="Bluesky">{{brand bluesky 16}}</a><a class="sw-btn sw-btn-sm sw-btn-icon" href="#top" aria-label="YouTube">{{brand youtube 16}}</a><a class="sw-btn sw-btn-sm sw-btn-icon" href="#top" aria-label="Instagram">{{brand instagram 16}}</a></div></div>
---
A box round it, a heading over it, six marks and no way to copy the link. Every mark is another company's logo on your page.
:::

- Not at the top of a page, not floating at the side, and not twice.
- No count of how many times the page was shared.
- A page that cannot be passed on, such as an account page or a search, has none.

## Accessibility

- Every button that is only a mark has an `aria-label` that says what it does: "Share on X", not "X".
- The marks are other companies' trademarks. They are drawn in the page's ink and used only to point at their owner.
- The row wraps on a narrow screen. Nothing in it scrolls sideways.
