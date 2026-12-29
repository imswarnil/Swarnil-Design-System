---
title: Code
summary: A word of code in a line, a key to press, or a window of code that is dark in both themes.
group: Display
order: 110
css: code
icon: code
---

::: example column
<div class="sw-code"><div class="sw-code-bar"><span class="sw-code-name">tokens.css</span><button type="button" class="sw-code-copy" data-sw-copy>{{icon copy 14}}<span>Copy</span></button></div><pre><code><span class="l"><span class="t-t">:root</span> <span class="t-p">{</span></span>
<span class="l">  <span class="t-l">color-scheme</span><span class="t-p">:</span> light dark<span class="t-p">;</span></span>
<span class="l">  <span class="t-v">--sw-bg</span><span class="t-p">:</span> <span class="t-f">light-dark</span><span class="t-p">(</span><span class="t-n">#ffffff</span><span class="t-p">,</span> <span class="t-n">#0d0d0e</span><span class="t-p">);</span></span>
<span class="l">  <span class="t-v">--sw-ink</span><span class="t-p">:</span> <span class="t-f">light-dark</span><span class="t-p">(</span><span class="t-n">#111112</span><span class="t-p">,</span> <span class="t-n">#f4f4f5</span><span class="t-p">);</span></span>
<span class="l"><span class="t-p">}</span></span></code></pre></div>
:::

## Three sizes of code

::: example two
<div><p class="sw-body">Put <code class="sw-code-word">sw-btn</code> on a button, and add <code class="sw-code-word">sw-btn-ink</code> to one of them.</p><p class="sw-small"><b>sw-code-word.</b> A class, a file, a value, in a sentence. Inside prose a plain <code>code</code> is enough</p></div>
<div><p class="sw-body">Press <kbd class="sw-kbd">/</kbd> to search, <kbd class="sw-kbd">Esc</kbd> to close, and <kbd class="sw-kbd">Cmd</kbd> <kbd class="sw-kbd">K</kbd> for everything else.</p><p class="sw-small"><b>sw-kbd.</b> A key, named as it is printed on the keyboard. One key to a <code>kbd</code></p></div>
:::

And **the window**, for anything longer than a line that someone will read closely or copy.

## The window

::: anatomy column
<div class="sw-code"><div class="sw-code-bar"><span class="sw-code-name">index.html</span><span class="sw-code-lang">html</span><button type="button" class="sw-code-copy" data-sw-copy>{{icon copy 14}}<span>Copy</span></button></div><pre><code><span class="l">&lt;link rel="stylesheet" href="/system.css"&gt;</span>
<span class="l">&lt;script src="/system.js" defer&gt;&lt;/script&gt;</span></code></pre></div>
---
.sw-code-name | The name | The file the code goes in, or the language when there is no file | top
.sw-code-lang | The language | In small capitals, when the name beside it is a file | bottom
.sw-code-copy | Copy | `data-sw-copy` with no value copies the code in the same window. It says **Copied** for a moment | top
.sw-code pre | The lines | Each line is a `span class="l"`. Its number is drawn, so a copy takes the code and nothing else | bottom
:::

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

## It is dark in both themes

The window keeps its dark ground whichever way the page is set. Code is the one place the system uses colour, because here colour is information: it tells a name from a value from a comment.

::: example both
<div class="sw-code" style="width:100%"><div class="sw-code-bar"><span class="sw-code-name">theme.js</span><button type="button" class="sw-code-copy" data-sw-copy>{{icon copy 14}}<span>Copy</span></button></div><pre><code><span class="l"><span class="t-x">const</span> <span class="t-v">dark</span> = <span class="t-f">matchMedia</span>(<span class="t-v">query</span>);</span>
<span class="l"><span class="t-c">// the window does not ask</span></span></code></pre></div>
:::

::: details The tints, and their tokens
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
:::

## Long lines, and words

Code does not wrap. A line longer than the window scrolls sideways inside the window, and the page stays still. Break long lines yourself where you can.

```js rank.js
export const rank = (items, weights) => items.map(item => ({ item, score: weights.fresh * freshness(item) + weights.kind * kindOf(item) + weights.seen * (seen(item) ? 0 : 1) })).sort((a, b) => b.score - a.score);
```

`sw-code-plain` is for words in a window: a prompt, a message, something to paste as it is. No numbers, and the lines wrap.

```prompt A prompt
Write the alt text for this picture in one sentence. Say what is in it, not what it means. Do not start with "A picture of".
```

## In a post

A word in the sentence, a key where one is pressed, and a window when the reader will copy.

::: example column
<div class="sw-prose ds-fit-lg ds-fit-mid">
<h3>Put the whole system on a page</h3>
<p>There is one stylesheet. Link it in the <code>head</code>, write plain HTML, and add a class such as <code>sw-btn</code> where a part is wanted.</p>
<div class="sw-code"><div class="sw-code-bar"><span class="sw-code-name">index.html</span><button type="button" class="sw-code-copy" data-sw-copy>{{icon copy 14}}<span>Copy</span></button></div><pre><code><span class="l"><span class="t-p">&lt;</span><span class="t-k">link</span> <span class="t-l">rel</span>=<span class="t-s">"stylesheet"</span> <span class="t-l">href</span>=<span class="t-s">"/system.css"</span><span class="t-p">&gt;</span></span>
<span class="l"><span class="t-p">&lt;</span><span class="t-k">button</span> <span class="t-l">class</span>=<span class="t-s">"sw-btn sw-btn-ink"</span><span class="t-p">&gt;</span>Subscribe<span class="t-p">&lt;/</span><span class="t-k">button</span><span class="t-p">&gt;</span></span></code></pre></div>
<p>Press <kbd class="sw-kbd">/</kbd> on any page of this site to find the part you need.</p>
</div>
:::

## Rules

::: do
<div class="sw-code" style="width:100%"><div class="sw-code-bar"><span class="sw-code-name">tokens.css</span></div><pre><code><span class="l"><span class="t-v">--sw-bg</span><span class="t-p">:</span> <span class="t-n">#ffffff</span><span class="t-p">;</span></span></code></pre></div>
---
The file named, the code as text, nothing round it.
:::
::: dont
<div style="width:100%;border-radius:.75rem;background:#1c1c1e;box-shadow:0 1rem 2rem rgb(0 0 0/.35);overflow:hidden"><div style="display:flex;gap:.375rem;padding:.625rem .75rem"><span style="width:.625rem;height:.625rem;border-radius:50%;background:#ff5f57"></span><span style="width:.625rem;height:.625rem;border-radius:50%;background:#febc2e"></span><span style="width:.625rem;height:.625rem;border-radius:50%;background:#28c840"></span></div><p style="padding:0 .75rem .75rem;font:var(--sw-size-small) var(--sw-mono);color:#d4d4d8">--sw-bg: #ffffff;</p></div>
---
A shadow, three traffic lights and a title bar borrowed from an operating system.
:::

- A window is for code that will be read or copied. One word of code is a word in a line.
- Name the file when there is one. It tells the reader where the code goes.
- No window inside a window, and no screenshot of code where the code could be.

## Accessibility

- The window is a `<pre>` holding a `<code>`, so a screen reader knows it is code and keeps its spaces.
- Line numbers are drawn, not written, so they are neither read out nor copied.
- Every tint for a word passes 4.5 to 1 on the window's ground. Punctuation is the quietest, set back on purpose, and it never carries meaning alone.
- The copy button is a real `<button>` with the word **Copy** in it.
- A window that scrolls sideways can be scrolled with the keyboard once it has focus. Give the `<pre>` a `tabindex="0"` when its lines are long.

## Related

[Prose](/components/prose/), [Prompt](/components/prompt/), [Steps](/components/steps/).
