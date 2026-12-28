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

## When to use it

- For one of two to five short options, when seeing them side by side is the point: a view, an order, a size.
- Above a list, to change what the list shows.

More than five, or words that will not fit on a line, is a select. Options that each need explaining are [radios](/components/radio/). And if each option is really another page, it is [tabs](/components/tabs/).

## How it is built

Radios underneath, so one is always chosen and the arrow keys move between them. Each radio lies unseen over its own option, and the words are in a `<span>` beside it.

```html
<div class="sw-choice" role="radiogroup" aria-label="Show">
	<label><input type="radio" name="show" checked><span>Everything</span></label>
	<label><input type="radio" name="show"><span>Videos</span></label>
</div>
```

The chosen option stands on the page's own colour and takes the heavier voice. The others are the second voice on the soft ground.

## With icons

An icon before the words, when it says what the option is. With an icon alone, give the radio an `aria-label`.

::: example
<div class="sw-choice" role="radiogroup" aria-label="Lay out as">
<label><input type="radio" name="c-lay" checked><span>{{icon list 16}}Rows</span></label>
<label><input type="radio" name="c-lay"><span>{{icon grid 16}}Cards</span></label>
</div>
<div class="sw-choice" role="radiogroup" aria-label="Theme">
<label><input type="radio" name="c-theme" aria-label="Light"><span>{{icon sun 16}}</span></label>
<label><input type="radio" name="c-theme" aria-label="Dark"><span>{{icon moon 16}}</span></label>
<label><input type="radio" name="c-theme" aria-label="The same as my device" checked><span>{{icon monitor 16}}</span></label>
</div>
:::

## Full width

`sw-choice-full` fills its column and gives every option the same share. On a phone, and at the top of a narrow form.

::: example column
<div style="max-width:24rem;width:100%;margin-inline:auto">
<div class="sw-choice sw-choice-full" role="radiogroup" aria-label="Account">
<label><input type="radio" name="c-door" checked><span>Sign in</span></label>
<label><input type="radio" name="c-door"><span>New here</span></label>
</div>
</div>
:::

## As links

When each option is its own address, the same part works with links. The current one carries `aria-current="page"`.

::: example
<nav class="sw-choice" aria-label="Period">
<a href="#as-links" aria-current="page">Week</a>
<a href="#as-links">Month</a>
<a href="#as-links">All time</a>
</nav>
:::

## States

::: example
<div class="sw-choice" role="radiogroup" aria-label="Quality">
<label><input type="radio" name="c-q" checked><span>720p</span></label>
<label><input type="radio" name="c-q"><span>1080p</span></label>
<label><input type="radio" name="c-q" disabled><span>4K</span></label>
</div>
:::

An option that cannot be chosen right now is faint. If it can never be chosen, leave it out.

## Words in a choice

- One or two words each, all the same kind of word.
- The first option is the usual one, and it is chosen when the page arrives.
- If the options are too long to sit on one line on a phone, they are too long for this part. It scrolls sideways before it breaks, but it should not have to.

::: do
<div class="sw-choice" role="radiogroup" aria-label="Order"><label><input type="radio" name="c-do" checked><span>Newest</span></label><label><input type="radio" name="c-do"><span>Oldest</span></label></div>
---
Short, the same kind of word, one chosen.
:::
::: dont
<div class="sw-choice" role="radiogroup" aria-label="Order"><label><input type="radio" name="c-dont" checked><span>Show the newest ones first</span></label><label><input type="radio" name="c-dont"><span>Oldest</span></label></div>
---
A sentence in one option and a word in the other.
:::

## Accessibility

- `role="radiogroup"` and an `aria-label` on the wrapper say what is being chosen.
- Tab arrives at the chosen option. Left and right move between options and choose as they go.
- The keyboard's ring is drawn inside the option it is on.
- Chosen is a different ground and a heavier word, not a colour.
