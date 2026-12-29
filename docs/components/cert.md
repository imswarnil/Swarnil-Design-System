---
title: Certificate
summary: Something a person was given for passing. What it is, who gave it, when, and a way to check it, on a small sheet.
group: Display
order: 105
css: cert
icon: verified
---

::: anatomy
<article class="sw-cert" style="width:min(100%,20rem)"><span class="sw-tile sw-tile-sm">{{icon verified 16}}</span><div class="sw-cert-text"><h3 class="sw-cert-name">Web accessibility specialist</h3><p class="sw-cert-by">An accessibility association</p></div><p class="sw-cert-foot"><span><time datetime="2023-05">Given May 2023</time><span class="sw-cert-no">No. WA-20418</span></span><a class="sw-cert-check" href="#top">Check it{{icon external 14}}</a></p></article>
---
.sw-tile | The seal | The one icon that says "certificate". The same on every sheet | left
.sw-cert-name | What it is | The name as the body that gave it writes it | top
.sw-cert-by | Who gave it | The body, in plain words | right
.sw-cert-no | Its number | In the code face, so that it can be copied letter by letter | bottom
.sw-cert-check | The way to check it | A link to the page where the body confirms it | right
:::

```html
<article class="sw-cert">
	<span class="sw-tile sw-tile-sm"><svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#verified"/></svg></span>
	<div class="sw-cert-text">
		<h3 class="sw-cert-name">Web accessibility specialist</h3>
		<p class="sw-cert-by">An accessibility association</p>
	</div>
	<p class="sw-cert-foot">
		<span><time datetime="2023-05">Given May 2023</time><span class="sw-cert-no">No. WA-20418</span></span>
		<a class="sw-cert-check" href="…">Check it …</a>
	</p>
</article>
```

A certificate is a piece of paper, so it is a small sheet with a hairline round it and a torn edge over its last line. It has no ground and no shadow.

## A few of them

`sw-certs` is the list. It sets them side by side where there is room and one to a line in a narrow column, such as the side of [a resume](/patterns/resume/).

::: example column
<ul class="sw-certs">
<li><article class="sw-cert"><span class="sw-tile sw-tile-sm">{{icon verified 16}}</span><div class="sw-cert-text"><h3 class="sw-cert-name">Web accessibility specialist</h3><p class="sw-cert-by">An accessibility association</p></div><p class="sw-cert-foot"><span><time datetime="2023-05">Given May 2023</time><span class="sw-cert-no">No. WA-20418</span></span><a class="sw-cert-check" href="#a-few-of-them">Check it{{icon external 14}}</a></p></article></li>
<li><article class="sw-cert"><span class="sw-tile sw-tile-sm">{{icon verified 16}}</span><div class="sw-cert-text"><h3 class="sw-cert-name">Fast pages, measured</h3><p class="sw-cert-by">A school for web developers</p></div><p class="sw-cert-foot"><span><time datetime="2021-09">Given September 2021</time><span class="sw-cert-no">No. FP-7731</span></span><a class="sw-cert-check" href="#a-few-of-them">Check it{{icon external 14}}</a></p></article></li>
<li><article class="sw-cert"><span class="sw-tile sw-tile-sm">{{icon verified 16}}</span><div class="sw-cert-text"><h3 class="sw-cert-name">First aid at work</h3><p class="sw-cert-by">A first aid charity</p></div><p class="sw-cert-foot"><span><time datetime="2025-02">Given February 2025</time><span>Runs out February 2028</span></span><a class="sw-cert-check" href="#a-few-of-them">Check it{{icon external 14}}</a></p></article></li>
</ul>
:::

A certificate that runs out says when, in the place of the number or under it.

## Do and do not

::: do
<article class="sw-cert ds-fit-sm"><span class="sw-tile sw-tile-sm">{{icon verified 16}}</span><div class="sw-cert-text"><p class="sw-cert-name">Fast pages, measured</p><p class="sw-cert-by">A school for web developers</p></div><p class="sw-cert-foot"><span><span>Given September 2021</span><span class="sw-cert-no">No. FP-7731</span></span><a class="sw-cert-check" href="#do-and-do-not">Check it{{icon external 14}}</a></p></article>
---
The four things in words, and a link that proves it.
:::
::: dont
<article class="sw-cert ds-fit-sm"><span class="sw-tile sw-tile-sm">{{icon star 16}}</span><div class="sw-cert-text"><p class="sw-cert-name">Certified expert</p><p class="sw-cert-by">Top 5% worldwide</p></div></article>
---
A badge with nobody behind it and nothing to check. If it cannot be checked, it is a line in the summary.
:::

- The picture of a badge the body hands out is not shown. Its colours are not this system's, and the words say more.
- Three or four at most. A wall of sheets says less than the two that matter.
- Not for a course on the site itself: that is [a lesson list](/patterns/course/) with a tick.

## Accessibility

- Each sheet is an `<article>` with its name as a heading, so it can be reached by headings.
- The date is a `<time>` with a `datetime`.
- "Check it" opens the body's own page. On paper the link is left off and the number stays.
