---
title: Choice
summary: Two to five options on one line, one of them chosen.
group: Inputs
order: 28
css: choice
icon: sliders
---

::: example
<div class="sw-choice" role="radiogroup" aria-label="Show">
<label><input type="radio" name="c-show" checked><span>Everything</span></label>
<label><input type="radio" name="c-show"><span>Videos</span></label>
<label><input type="radio" name="c-show"><span>Writing</span></label>
</div>
:::

Radios underneath, so one is always chosen and the arrow keys move between them. Each radio lies unseen over its own option, and the words are in a `<span>` beside it. The chosen option stands on the page's own colour and takes the heavier voice.

## Above a list

Where it is most at home: on the line over a list, changing what the list shows.

::: example column
<div style="max-width:34rem;width:100%;margin-inline:auto;display:grid;gap:.75rem">
<div class="sw-cluster sw-between"><p class="sw-h3">Latest</p>
<div class="sw-choice" role="radiogroup" aria-label="Show">
<label><input type="radio" name="c-list" checked><span>Everything</span></label>
<label><input type="radio" name="c-list"><span>Videos</span></label>
<label><input type="radio" name="c-list"><span>Writing</span></label>
</div></div>
<ul class="sw-rows">
<li><a class="sw-row" href="#top"><span class="sw-tile">{{icon pen}}</span><span class="sw-row-text"><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">Eleven viewings and one question.</span></span><span class="sw-row-end">12 Nov</span></a></li>
<li><a class="sw-row" href="#top"><span class="sw-tile">{{icon play}}</span><span class="sw-row-text"><span class="sw-row-name">What the move cost</span><span class="sw-row-line">Every receipt from the first month.</span></span><span class="sw-row-end">3 Nov</span></a></li>
</ul>
</div>
:::

## Every form it has

::: example two nocode
<div><div class="ds-spec"><div class="sw-choice" role="radiogroup" aria-label="Lay out as"><label><input type="radio" name="c-lay" checked><span>{{icon list 16}}Rows</span></label><label><input type="radio" name="c-lay"><span>{{icon grid 16}}Cards</span></label></div></div><p class="sw-small"><b>With icons.</b> Before the words, when it says what the option is</p></div>
<div><div class="ds-spec"><div class="sw-choice" role="radiogroup" aria-label="Theme"><label><input type="radio" name="c-theme" aria-label="Light"><span>{{icon sun 16}}</span></label><label><input type="radio" name="c-theme" aria-label="Dark"><span>{{icon moon 16}}</span></label><label><input type="radio" name="c-theme" aria-label="The same as my device" checked><span>{{icon monitor 16}}</span></label></div></div><p class="sw-small"><b>Icons alone.</b> Each radio then needs an <code>aria-label</code></p></div>
<div><div class="sw-choice sw-choice-full" role="radiogroup" aria-label="Account"><label><input type="radio" name="c-door" checked><span>Sign in</span></label><label><input type="radio" name="c-door"><span>New here</span></label></div><p class="sw-small"><b>Full width.</b> <code>sw-choice-full</code> fills its column and gives every option the same share. A phone, the top of a narrow form</p></div>
<div><div class="ds-spec"><nav class="sw-choice" aria-label="Period"><a href="#top" aria-current="page">Week</a><a href="#top">Month</a><a href="#top">All time</a></nav></div><p class="sw-small"><b>As links.</b> When each option is its own address. The current one carries <code>aria-current="page"</code></p></div>
<div><div class="ds-spec"><div class="sw-choice" role="radiogroup" aria-label="Quality"><label><input type="radio" name="c-q" checked><span>720p</span></label><label><input type="radio" name="c-q"><span>1080p</span></label><label><input type="radio" name="c-q" disabled><span>4K</span></label></div></div><p class="sw-small"><b>One not available.</b> <code>disabled</code>. Faint. If it can never be chosen, leave it out</p></div>
<div><div class="ds-spec"><div class="sw-choice" role="radiogroup" aria-label="Size"><label><input type="radio" name="c-two" checked><span>On</span></label><label><input type="radio" name="c-two"><span>Off</span></label></div></div><p class="sw-small"><b>Two.</b> The fewest. For a setting that acts at once, a <a class="sw-link" href="/components/switch/">switch</a> says it better</p></div>
:::

```html
<div class="sw-choice" role="radiogroup" aria-label="Show">
	<label><input type="radio" name="show" checked><span>Everything</span></label>
	<label><input type="radio" name="show"><span>Videos</span></label>
</div>
```

## When to use it

- For one of two to five short options, when seeing them side by side is the point: a view, an order, a size.
- More than five, or words that will not fit on a line, is a select.
- Options that each need explaining are [radios](/components/radio/). And if each option is really another page with content of its own, it is [tabs](/components/tabs/).

## Do and do not

::: do
<div class="sw-choice" role="radiogroup" aria-label="Order"><label><input type="radio" name="c-do" checked><span>Newest</span></label><label><input type="radio" name="c-do"><span>Oldest</span></label></div>
---
Short, the same kind of word, and the usual one first and chosen when the page arrives.
:::
::: dont
<div class="sw-choice" role="radiogroup" aria-label="Order"><label><input type="radio" name="c-dont" checked><span>Show the newest ones first</span></label><label><input type="radio" name="c-dont"><span>Oldest</span></label></div>
---
A sentence in one option and a word in the other. It scrolls sideways before it breaks, but it should not have to.
:::

## Accessibility

- `role="radiogroup"` and an `aria-label` on the wrapper say what is being chosen.
- Tab arrives at the chosen option. Left and right move between options and choose as they go.
- The keyboard's ring is drawn inside the option it is on.
- Chosen is a different ground and a heavier word, not a colour.
