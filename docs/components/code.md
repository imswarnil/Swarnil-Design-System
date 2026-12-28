---
title: Code
summary: A word of code in a line, a key to press, or a window of code that is dark in both themes.
group: Display
order: 110
css: code
icon: code
---

```css tokens.css
:root {
  color-scheme: light dark;
  --sw-bg: light-dark(#ffffff, #0d0d0e);   /* the page */
  --sw-ink: light-dark(#111112, #f4f4f5);  /* words */
}
```

## When to use it

- A **word** of code in a sentence: a class, a file, a value.
- A **key**: something the reader presses.
- A **window**: anything longer than a line that someone will read closely or copy.

## A word in a line

Inside [prose](/components/prose/) a plain `<code>` is enough. Anywhere else, give it `sw-code-word`. It sits on the soft ground in the reader's own fixed-width face, a little smaller than the words round it.

::: example
<p class="sw-body">Put <code class="sw-code-word">sw-btn</code> on a button, and add <code class="sw-code-word">sw-btn-ink</code> to one of them.</p>
:::

## A key

`sw-kbd` draws a key: the page's ground, a hairline, and a heavier edge underneath. Use a `<kbd>`.

::: example
<p class="sw-body">Press <kbd class="sw-kbd">/</kbd> to search, <kbd class="sw-kbd">Esc</kbd> to close, and <kbd class="sw-kbd">Cmd</kbd> <kbd class="sw-kbd">K</kbd> for everything else.</p>
:::

Name the key as it is printed on the keyboard. One key to a `<kbd>`.

## The window

A dark panel with a bar across its top. The bar names the file on the left, or the language when there is no file, and has a button to copy on the right. Under it, the code, with every line numbered.

```html
<div class="sw-code">
  <div class="sw-code-bar">
    <span class="sw-code-name">index.html</span>
    <button type="button" class="sw-code-copy" data-sw-copy>
      <svg class="sw-icon sw-icon-xs" aria-hidden="true"><use href="/icons.svg#copy"/></svg>
      <span>Copy</span>
    </button>
  </div>
  <pre><code><span class="l">The first line</span>
<span class="l">The second line</span></code></pre>
</div>
```

- Each line is wrapped in `<span class="l">`. The number is drawn by the stylesheet and cannot be selected, so a copy takes the code and nothing else.
- `sw-code-lang` in the bar says the language, in small capitals, when the name beside it is a file.
- `data-sw-copy` with no value copies the code in the same window. The button says **Copied** for a moment.

## It is dark in both themes

The window keeps its dark ground whichever way the page is set. Code is the one place the system uses colour, because here colour is information: it tells a name from a value from a comment.

::: example both
<div class="sw-code" style="width:100%"><div class="sw-code-bar"><span class="sw-code-name">theme.js</span><button type="button" class="sw-code-copy" data-sw-copy>{{icon copy 14}}<span>Copy</span></button></div><pre><code><span class="l"><span class="t-x">const</span> <span class="t-v">dark</span> = <span class="t-f">matchMedia</span>(<span class="t-s">'(prefers-color-scheme: dark)'</span>);</span>
<span class="l"><span class="t-c">// the window does not ask</span></span></code></pre></div>
:::

The colours are tokens, `--sw-code-*`, and are the same in light and dark.

| Class | What it tints | Token |
| --- | --- | --- |
| `t-c` | A comment | `--sw-code-c` |
| `t-s` | A string | `--sw-code-s` |
| `t-n` | A number | `--sw-code-n` |
| `t-k`, `t-x` | The two kinds of keyword | `--sw-code-k`, `--sw-code-x` |
| `t-f` | A function | `--sw-code-f` |
| `t-t` | A type | `--sw-code-t` |
| `t-o` | A constant | `--sw-code-o` |
| `t-v` | A name | `--sw-code-v` |
| `t-l` | A label, a property | `--sw-code-l` |
| `t-p` | Punctuation | `--sw-code-p` |

Tinting is optional. A window with no tints is ink on dark and reads well.

## A long line

Code does not wrap. A line longer than the window scrolls sideways inside the window, and the page stays still.

```js rank.js
export const rank = (items, weights) => items.map(item => ({ item, score: weights.fresh * freshness(item) + weights.kind * kindOf(item) + weights.seen * (seen(item) ? 0 : 1) })).sort((a, b) => b.score - a.score);
```

Break long lines yourself where you can. A reader on a phone should not have to scroll sideways to see what a function returns.

## Words, not code

`sw-code-plain` is for words in a window: a prompt, a message, something to paste as it is. No numbers, and the lines wrap.

```prompt A prompt
Write the alt text for this picture in one sentence. Say what is in it, not what it means. Do not start with "A picture of".
```

## Rules

- A window is for code that will be read or copied. One word of code is a word in a line.
- Name the file when there is one. It tells the reader where the code goes.
- No window inside a window, and no screenshot of code where the code could be.
- Do not put a shadow, a traffic light or a title bar from an operating system on the window.

## Accessibility

- The window is a `<pre>` holding a `<code>`, so a screen reader knows it is code and keeps its spaces.
- Line numbers are drawn, not written, so they are neither read out nor copied.
- Every tint for a word passes 4.5 to 1 on the window's ground. Punctuation is the quietest, set back on purpose, and it never carries meaning alone.
- The copy button is a real `<button>` with the word **Copy** in it.
- A window that scrolls sideways can be scrolled with the keyboard once it has focus. Give the `<pre>` a `tabindex="0"` when its lines are long.
