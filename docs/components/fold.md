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

## When to use it

- For questions and answers, where most readers want one or two of them.
- For detail that a few readers need and the rest would rather not scroll past: the small print of a plan, a transcript, the long form of a short answer.

Do not fold what everyone needs. If most readers will open it, it should not be closed. And do not fold a page's main text to make the page look shorter.

## The shape of it

A `<details>` with a `<summary>` and one `<div>` after it. The summary holds the question and a chevron at its end; the `<div>` holds the answer.

```html
<details class="sw-fold">
  <summary>Does it need a build step?<svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#down"/></svg></summary>
  <div>
    <p>No. It is one stylesheet and one small script.</p>
  </div>
</details>
```

A hairline runs above each fold and under the last. Several folds one after another share their lines and read as one list.

- The whole line is the thing to press. The chevron turns over when the fold is open.
- The answer is the second voice at the size of the interface, and keeps to the reading measure.
- `open` on the `<details>` starts it open.

## One open at a time

Give the folds of a group the same `name` and the browser closes the others when one opens. No script is involved.

::: example column
<div>
<details class="sw-fold" name="fold-demo"><summary>What is a token?{{icon down}}</summary><div><p>A name for one decision, such as the colour of ink or the length of a quick answer.</p></div></details>
<details class="sw-fold" name="fold-demo"><summary>What is a part?{{icon down}}</summary><div><p>A piece of a page with a job, such as a button or a row.</p></div></details>
<details class="sw-fold" name="fold-demo"><summary>What is a pattern?{{icon down}}</summary><div><p>Several parts put together for a whole page, such as a post or a sign in.</p></div></details>
</div>
:::

Use this only when the answers are long and comparing two is unlikely. Otherwise let readers keep open what they opened.

## The menu lives in the same file

A [menu](/components/menu/) is also a `<details>`, so its rules are in this stylesheet. It has a page of its own.

## Words

- The summary is the question as a reader would ask it, or the plain name of what is folded.
- It makes sense closed. "More" and "Details" do not.
- The answer starts with the answer. "Yes." or "No." first, then why.

::: do
<details class="sw-fold" style="width:100%"><summary>Can I cancel?{{icon down}}</summary><div><p>Yes, at any time, from your account.</p></div></details>
---
A real question. The answer starts with the answer.
:::
::: dont
<details class="sw-fold" style="width:100%"><summary>More information{{icon down}}</summary><div><p>Click here to learn more about our flexible options.</p></div></details>
---
A label that says nothing closed, over an answer that says nothing open.
:::

## Accessibility

- `<details>` and `<summary>` are announced as a thing that opens, with its state, and open with Enter or Space.
- The chevron is hidden from screen readers. The element already says whether it is open.
- Text inside a closed fold is found by the browser's own search in current browsers, which opens the fold to show it.
- The answer arrives with a short fade. With reduced motion it simply appears.
