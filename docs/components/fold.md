---
title: Fold
summary: A question on one line, and its answer folded under it until it is asked for.
group: Display
order: 108
css: fold
icon: down
---

::: example column
<div>
<details class="sw-fold" open><summary>Does it need a build step?{{icon down}}</summary><div><p>No. It is one stylesheet and one small script. Link them and write HTML.</p></div></details>
<details class="sw-fold"><summary>Can I use only the tokens?{{icon down}}</summary><div><p>Yes. <code class="sw-code-word">tokens.css</code> holds the tokens and nothing else.</p></div></details>
<details class="sw-fold"><summary>Does it work without the script?{{icon down}}</summary><div><p>Everything that opens is a <code class="sw-code-word">details</code> element, so it opens with no script at all. The script adds what HTML cannot do alone, such as closing a menu when you press outside it.</p></div></details>
</div>
:::

For questions where most readers want one or two of the answers, and for detail a few readers need: the small print of a plan, a transcript.

## The shape of it

::: anatomy column
<div class="ds-fit-lg ds-fit-mid">
<details class="sw-fold" open><summary><span>Can I cancel?</span>{{icon down}}</summary><div><p style="width:fit-content">Yes, at any time, from your account.</p></div></details>
</div>
---
.sw-fold > summary > span | The question | The whole line is the thing to press. It makes sense closed | top
.sw-fold > summary > .sw-icon | The chevron | It turns over when the fold is open | left
.sw-fold > div > p | The answer | One `div` after the summary. The second voice, at the reading measure. It starts with the answer | right
:::

```html
<details class="sw-fold">
  <summary>Can I cancel?<svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#down"/></svg></summary>
  <div>
    <p>Yes, at any time, from your account.</p>
  </div>
</details>
```

A hairline runs above each fold and under the last, so several folds share their lines and read as one list. `open` on the `<details>` starts it open.

## One open at a time

Give the folds of a group the same `name` and the browser closes the others when one opens. No script is involved. Use it only when the answers are long and comparing two is unlikely.

::: example column
<div>
<details class="sw-fold" name="fold-demo"><summary>What is a token?{{icon down}}</summary><div><p>A name for one decision, such as the colour of ink or the length of a quick answer.</p></div></details>
<details class="sw-fold" name="fold-demo"><summary>What is a part?{{icon down}}</summary><div><p>A piece of a page with a job, such as a button or a row.</p></div></details>
<details class="sw-fold" name="fold-demo"><summary>What is a pattern?{{icon down}}</summary><div><p>Several parts put together for a whole page, such as a post or a sign in.</p></div></details>
</div>
:::

## On a page

Under the thing the questions are about, with a head of their own.

::: example column
<div class="sw-stack sw-stack-6 ds-fit-lg ds-fit-mid">
<div class="sw-stack sw-stack-3"><h3 class="sw-h1">A free account</h3><p class="sw-quiet">Say something under a post, sign the guestbook, and open the lessons made for members.</p><p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#top">Make an account</a></p></div>
<div>
<div class="sw-head sw-head-sm"><h3 class="sw-head-title">Before you do</h3><span class="sw-head-says">What people ask</span></div>
<details class="sw-fold" open><summary>Does it cost anything?{{icon down}}</summary><div><p>No. There is one plan and it is free.</p></div></details>
<details class="sw-fold"><summary>Is there a password?{{icon down}}</summary><div><p>No. A link is sent to your address. It works once, for fifteen minutes.</p></div></details>
<details class="sw-fold"><summary>Can I leave?{{icon down}}</summary><div><p>Yes, from your page, and what you wrote goes with you.</p></div></details>
</div>
</div>
:::

## Rules

::: do
<details class="sw-fold" style="width:100%" open><summary>Can I cancel?{{icon down}}</summary><div><p>Yes, at any time, from your account.</p></div></details>
---
A real question. The answer starts with the answer.
:::
::: dont
<details class="sw-fold" style="width:100%" open><summary>More information{{icon down}}</summary><div><p>Click here to learn more about our flexible options.</p></div></details>
---
A label that says nothing closed, over an answer that says nothing open.
:::

- Do not fold what everyone needs. If most readers will open it, it should not be closed.
- Do not fold a page's main text to make the page look shorter.
- "Yes." or "No." first, then why.

A [menu](/components/menu/) is also a `<details>`, so its rules live in this stylesheet. It has a page of its own.

## Accessibility

- `<details>` and `<summary>` are announced as a thing that opens, with its state, and open with Enter or Space.
- The chevron is hidden from screen readers. The element already says whether it is open.
- Text inside a closed fold is found by the browser's own search in current browsers, which opens the fold to show it.
- The answer arrives with a short fade. With reduced motion it simply appears.

## Related

[Question and answer](/components/qa/), [Menu](/components/menu/), [Timeline](/components/timeline/), [Membership](/patterns/membership/).
