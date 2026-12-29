---
title: Editor
summary: The place a post is written. A bar of tools that stays in view, a page of fields with no boxes, and a quiet line that says it is saved.
group: Inputs
order: 36
css: editor
icon: pen
---

::: anatomy flush
<form class="sw-editor ds-a2-sheet" action="#top" method="post">
<div class="sw-editor-tools">
<div class="sw-editor-run" role="toolbar" aria-label="Tools for the words">
<button class="sw-editor-tool" type="button" aria-label="Heading" aria-pressed="false">{{icon heading}}</button>
<button class="sw-editor-tool" type="button" aria-label="Bold" aria-pressed="true">{{icon bold}}</button>
<button class="sw-editor-tool" type="button" aria-label="Italic" aria-pressed="false">{{icon italic}}</button>
<button class="sw-editor-tool" type="button" aria-label="Link">{{icon link}}</button>
<span class="sw-editor-rule" role="separator" aria-orientation="vertical"></span>
<button class="sw-editor-tool" type="button" aria-label="Quote" aria-pressed="false">{{icon quote}}</button>
<button class="sw-editor-tool" type="button" aria-label="List" aria-pressed="false">{{icon list}}</button>
<button class="sw-editor-tool" type="button" aria-label="Picture">{{icon image}}</button>
</div>
<p class="sw-btns"><button class="sw-btn sw-btn-ink sw-btn-sm" type="submit">Send it out</button></p>
</div>
<div class="sw-editor-page">
<textarea class="sw-editor-title" name="title" rows="1" aria-label="Title" placeholder="Title">Sit down before you press record</textarea>
<textarea class="sw-editor-line" name="summary" rows="1" aria-label="Summary, one line" placeholder="One line that says what this is">Ten minutes with a notebook saves an hour in the edit.</textarea>
<div class="sw-editor-block"><textarea class="sw-editor-text" name="block-1" rows="3" aria-label="Paragraph">A recording goes wrong long before the camera is on. The ones that wander were never written down.</textarea></div>
<div class="sw-editor-block" aria-current="true"><aside class="sw-note">{{icon tip}}<div><textarea class="sw-editor-text" name="block-2" rows="2" aria-label="Note">Write the first sentence out in full and read it aloud once.</textarea></div></aside><button class="sw-editor-grip" type="button" aria-label="Move this block">{{icon grip 16}}</button></div>
</div>
<div class="sw-editor-status"><span role="status">{{icon check 14}}Saved at 10:42</span><span data-sw-editor-words>30 words</span><span data-sw-editor-time>1 min to read</span></div>
</form>
---
.sw-editor-run | The tools | An icon each, on one line that stays in view. A tool that is on for the words the caret is in is ink | bottom
.sw-editor-tools .sw-btn | What happens next | The one ink button, at the far end of the bar. It says what it will do | bottom
.sw-editor-title | The title | A large field with no box. It grows with what is typed | left
.sw-editor-line | The summary | One line under the title, quieter | left
.sw-editor-block | A block | A paragraph, a heading, a note, a picture. Each is a field with a name | right
.sw-editor-grip | The handle | In the margin of the block you are in. It moves the block | left
.sw-editor-status | The status line | Saved and when, then how long the post is | top
:::

## A frame, not an engine

This part is the look and the structure of the place a post is written: where the tools go, what the page is made of, where it says it is saved. It does not make a word bold, and it does not pretend to. A project brings the engine it wants and stands it in this frame.

With no engine at all it is still a form. Every block is a field with a name, the handle's menu and the ink button send it, and what comes back is the page drawn again. That is the least it does, and a project builds up from there.

It is for writing something long. A comment, a note in a guestbook or a description is a [field](/components/field/).

## The tools

Each tool is a round button holding one icon. Its `aria-label` is its name, and the same words are its [tooltip](/components/tooltip/), hung below so that it is never cut by the bar above.

::: example column
<div class="sw-editor">
<div class="sw-editor-tools">
<div class="sw-editor-run" role="toolbar" aria-label="Tools for the words">
<button class="sw-editor-tool sw-tip sw-tip-below sw-tip-start" type="button" aria-label="Undo" data-sw-tip="Undo">{{icon undo}}</button>
<button class="sw-editor-tool sw-tip sw-tip-below" type="button" aria-label="Redo" data-sw-tip="Redo" disabled>{{icon redo}}</button>
<span class="sw-editor-rule" role="separator" aria-orientation="vertical"></span>
<button class="sw-editor-tool sw-tip sw-tip-below" type="button" aria-label="Heading" data-sw-tip="Heading" aria-pressed="false">{{icon heading}}</button>
<button class="sw-editor-tool sw-tip sw-tip-below" type="button" aria-label="Bold" data-sw-tip="Bold" aria-pressed="true">{{icon bold}}</button>
<button class="sw-editor-tool sw-tip sw-tip-below" type="button" aria-label="Italic" data-sw-tip="Italic" aria-pressed="false">{{icon italic}}</button>
<button class="sw-editor-tool sw-tip sw-tip-below" type="button" aria-label="Link" data-sw-tip="Link">{{icon link}}</button>
<span class="sw-editor-rule" role="separator" aria-orientation="vertical"></span>
<button class="sw-editor-tool sw-tip sw-tip-below" type="button" aria-label="Quote" data-sw-tip="Quote" aria-pressed="false">{{icon quote}}</button>
<button class="sw-editor-tool sw-tip sw-tip-below" type="button" aria-label="List" data-sw-tip="List" aria-pressed="false">{{icon list}}</button>
<button class="sw-editor-tool sw-tip sw-tip-below" type="button" aria-label="Numbered list" data-sw-tip="Numbered list" aria-pressed="false">{{icon olist}}</button>
<button class="sw-editor-tool sw-tip sw-tip-below" type="button" aria-label="Code" data-sw-tip="Code" aria-pressed="false">{{icon code}}</button>
<span class="sw-editor-rule" role="separator" aria-orientation="vertical"></span>
<button class="sw-editor-tool sw-tip sw-tip-below" type="button" aria-label="Picture" data-sw-tip="Picture">{{icon image}}</button>
</div>
<details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-editor-tool sw-tip sw-tip-below" aria-label="More blocks" data-sw-tip="More blocks">{{icon more}}</summary><div class="sw-menu-panel"><button type="button">{{icon note}}A note</button><button type="button">{{icon video}}A video</button><button type="button">{{icon images}}A gallery</button><button type="button">{{icon audio}}A sound</button><button type="button">{{icon clip}}A file</button></div></details>
<p class="sw-btns"><a class="sw-editor-tool sw-tip sw-tip-below sw-tip-end" href="#the-tools" aria-label="See it as a reader will" data-sw-tip="See it as a reader will">{{icon eye}}</a><button class="sw-btn sw-btn-ink sw-btn-sm" type="button">Send it out</button></p>
</div>
</div>
:::

Rest the pointer on one, or reach the bar with Tab and move along it with the arrows. The last tool before the ink button opens a [menu](/components/menu/) of the blocks that are not words.

### Their states

::: example grid nocode
<div><div class="ds-spec ds-spec-mid"><button class="sw-editor-tool" type="button" aria-label="Italic" aria-pressed="false">{{icon italic}}</button></div><p class="sw-small"><b>At rest.</b> The icon in the second grey, on no ground</p></div>
<div><div class="ds-spec ds-spec-mid"><button class="sw-editor-tool ds-a2-over" type="button" aria-label="Italic" aria-pressed="false">{{icon italic}}</button></div><p class="sw-small"><b>Under the pointer.</b> The soft ground, and the icon turns to ink</p></div>
<div><div class="ds-spec ds-spec-mid"><button class="sw-editor-tool" type="button" aria-label="Bold" aria-pressed="true">{{icon bold}}</button></div><p class="sw-small"><b>On.</b> <code>aria-pressed="true"</code>. The engine sets it for the words the caret is in</p></div>
<div><div class="ds-spec ds-spec-mid"><button class="sw-editor-tool" type="button" aria-label="Redo" disabled>{{icon redo}}</button></div><p class="sw-small"><b>Not now.</b> <code>disabled</code>. There is nothing to do again</p></div>
<div><div class="ds-spec ds-spec-mid"><details class="sw-menu ds-open" open><summary class="sw-editor-tool" aria-label="More blocks">{{icon more}}</summary><div class="sw-menu-panel"><button type="button">{{icon note}}A note</button><button type="button">{{icon video}}A video</button><button type="button">{{icon images}}A gallery</button></div></details></div><p class="sw-small"><b>A menu.</b> The tool is the <code>&lt;summary&gt;</code> of a menu</p></div>
:::

### On a narrow screen

The tools stay on one line, and the line scrolls sideways inside itself. Its far end fades, which says there is more. The menu of blocks and the ink button do not scroll: they are always there.

::: example nocode
<div class="ds-a2-narrow">
<div class="sw-editor">
<div class="sw-editor-tools">
<div class="sw-editor-run" role="toolbar" aria-label="Tools for the words, on a narrow screen">
<button class="sw-editor-tool" type="button" aria-label="Undo">{{icon undo}}</button>
<button class="sw-editor-tool" type="button" aria-label="Redo" disabled>{{icon redo}}</button>
<span class="sw-editor-rule" role="separator" aria-orientation="vertical"></span>
<button class="sw-editor-tool" type="button" aria-label="Heading" aria-pressed="false">{{icon heading}}</button>
<button class="sw-editor-tool" type="button" aria-label="Bold" aria-pressed="true">{{icon bold}}</button>
<button class="sw-editor-tool" type="button" aria-label="Italic" aria-pressed="false">{{icon italic}}</button>
<button class="sw-editor-tool" type="button" aria-label="Link">{{icon link}}</button>
<span class="sw-editor-rule" role="separator" aria-orientation="vertical"></span>
<button class="sw-editor-tool" type="button" aria-label="Quote" aria-pressed="false">{{icon quote}}</button>
<button class="sw-editor-tool" type="button" aria-label="List" aria-pressed="false">{{icon list}}</button>
<button class="sw-editor-tool" type="button" aria-label="Numbered list" aria-pressed="false">{{icon olist}}</button>
<button class="sw-editor-tool" type="button" aria-label="Code" aria-pressed="false">{{icon code}}</button>
<button class="sw-editor-tool" type="button" aria-label="Picture">{{icon image}}</button>
</div>
<details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-editor-tool" aria-label="More blocks">{{icon more}}</summary><div class="sw-menu-panel"><button type="button">{{icon note}}A note</button><button type="button">{{icon video}}A video</button><button type="button">{{icon images}}A gallery</button></div></details>
<p class="sw-btns"><button class="sw-btn sw-btn-ink sw-btn-sm" type="button">Send it out</button></p>
</div>
<div class="sw-editor-page"><textarea class="sw-editor-title" rows="1" aria-label="Title" placeholder="Title"></textarea><textarea class="sw-editor-line" rows="1" aria-label="Summary, one line" placeholder="One line that says what this is"></textarea></div>
</div>
</div>
:::

That one is empty, so it also shows a new post: the two fields say what they are for in the third grey, and go quiet as soon as there is a word in them.

## The page

A title, one line for the summary, then the body. None of them has a box: a box round the title would turn the page into a form to fill in. The field the caret is in stands on the soft ground, a little wider than its words, and nothing beside it moves.

::: example column
<div class="sw-editor">
<div class="sw-editor-page" style="padding:0">
<textarea class="sw-editor-title" rows="1" aria-label="Title" placeholder="Title">What the move cost</textarea>
<textarea class="sw-editor-line ds-a2-in" rows="1" aria-label="Summary, one line" placeholder="One line that says what this is">Every receipt from four weeks, added up.</textarea>
<div class="sw-editor-block"><textarea class="sw-editor-text" rows="2" aria-label="Paragraph">The van was the cheap part. What nobody tells you about is the second month of rent on the place you have already left.</textarea></div>
</div>
</div>
:::

Each is a `<textarea>` with `rows="1"` or more. Where the browser knows `field-sizing: content` the field is as tall as its words with no script; elsewhere `system.js` does the same.

## Blocks that are not words

A block that is more than words looks the way a reader will see it, with fields where its words go. A note is the [note](/components/note/) with a field inside it. A picture is a [figure](/components/figure/) whose caption is a field. Code is the [window of code](/components/code/).

::: example two
<div><div class="sw-editor-block"><aside class="sw-note">{{icon tip}}<div><textarea class="sw-editor-text" name="note" rows="2" aria-label="Note">Write the first sentence out in full and read it aloud once.</textarea></div></aside></div><p class="sw-small"><b>A note.</b> The icon says which kind</p></div>
<div><div class="sw-editor-block"><div class="sw-code sw-code-plain"><div class="sw-code-bar"><span class="sw-code-name">The four lines</span></div><pre><textarea class="sw-editor-text" name="code" rows="3" aria-label="Code" spellcheck="false">for:    someone about to record
show:   the notebook page
stop:   when the lines are said</textarea></pre></div></div><p class="sw-small"><b>Code.</b> The field stands inside the <code>&lt;pre&gt;</code>, so it is set in the same face and the same colours</p></div>
<div><div class="sw-editor-block"><figure class="sw-figure"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook open beside a laptop on a wooden desk" width="1600" height="1067" loading="lazy"><figcaption><input class="sw-editor-text" type="text" name="says" aria-label="What the picture shows, for its caption" value="The page for this post. Four lines."></figcaption></figure></div><p class="sw-small"><b>A picture and its caption.</b> Nothing is laid over the picture, not even a button to change it. That is in the handle's menu</p></div>
<div><div class="sw-editor-block"><figure class="sw-figure"><img class="sw-ratio-16x9" src="/assets/owner/talk.jpg" alt="A person in sunglasses on a city street" width="1280" height="720" loading="lazy"><figcaption><input class="sw-editor-text" type="url" name="video" aria-label="The address of the video" value="https://example.com/watch/desk-talk"></figcaption></figure></div><p class="sw-small"><b>A video.</b> Its still picture, and its address where a caption would be</p></div>
:::

## The handle

The block the pointer or the keyboard is in shows a handle in its margin. An engine lets it be dragged. With no engine it is still of use, because it is the `<summary>` of a [menu](/components/menu/) whose choices are buttons that send the form: move up, move down, take it out. Press the one beside this paragraph.

::: example column
<div class="sw-editor">
<div class="sw-editor-page" style="padding-block:0 9rem;overflow:visible">
<div class="sw-editor-block" aria-current="true"><textarea class="sw-editor-text" name="block-3" rows="2" aria-label="Paragraph">Four lines are enough: what the video is for, the first sentence, the one thing to show, and where it stops.</textarea><details class="sw-menu sw-editor-grip" data-sw-menu><summary aria-label="Move this block">{{icon grip 16}}</summary><div class="sw-menu-panel"><button type="button">{{icon arrow-up}}Move up</button><button type="button">{{icon arrow-down}}Move down</button><hr><button type="button">{{icon trash}}Take it out</button></div></details></div>
</div>
</div>
:::

The handle comes after the block's field in the HTML, so Tab goes from a paragraph to its handle and then on to the next paragraph.

## Write it

```html
<form class="sw-editor" action="/posts/12" method="post">
  <div class="sw-editor-tools">
    <div class="sw-editor-run" role="toolbar" aria-label="Tools for the words">
      <button class="sw-editor-tool sw-tip sw-tip-below" type="button" aria-label="Bold" data-sw-tip="Bold" aria-pressed="false">…</button>
      <span class="sw-editor-rule" role="separator" aria-orientation="vertical"></span>
      …
    </div>
    <details class="sw-menu sw-menu-end" data-sw-menu>
      <summary class="sw-editor-tool" aria-label="More blocks">…</summary>
      <div class="sw-menu-panel">…</div>
    </details>
    <p class="sw-btns"><button class="sw-btn sw-btn-ink sw-btn-sm" type="submit">Send it out</button></p>
  </div>
  <div class="sw-editor-page">
    <textarea class="sw-editor-title" name="title" rows="1" aria-label="Title" placeholder="Title"></textarea>
    <textarea class="sw-editor-line" name="summary" rows="1" aria-label="Summary" placeholder="One line that says what this is"></textarea>
    <div class="sw-editor-block">
      <textarea class="sw-editor-text" name="block-1" rows="3" aria-label="Paragraph"></textarea>
      <details class="sw-menu sw-editor-grip" data-sw-menu>
        <summary aria-label="Move this block">…</summary>
        <div class="sw-menu-panel">…move up, move down, take it out…</div>
      </details>
    </div>
  </div>
  <div class="sw-editor-status">
    <span role="status">Saved at 10:42</span>
    <span data-sw-editor-words>412 words</span>
    <span data-sw-editor-time>2 min to read</span>
  </div>
</form>
```

| Class | What it is |
| --- | --- |
| `sw-editor` | The whole of it: three rows, and the middle one scrolls. In an [app frame](/components/app/) it stands in a body that has `sw-app-fill`. |
| `sw-editor-tools` | The bar. It holds the tools, then a menu, then a `sw-btns` at its far end. |
| `sw-editor-run`, `sw-editor-tool`, `sw-editor-rule` | The line of tools, one tool, and the hairline between two groups of them. |
| `sw-editor-page` | The page. Everything straight inside it is cut to the reading measure and centred. |
| `sw-editor-title`, `sw-editor-line`, `sw-editor-text` | The three fields with no box: the title, the summary, and the words of a block. |
| `sw-editor-block`, `sw-editor-grip` | A block of the body and its handle. A heading is a block that also carries `sw-h2` or `sw-h3`. |
| `sw-editor-status` | The line at the foot. Its first piece keeps to the left; the rest stand at the right. |

## What the script adds, and what it leaves alone

`system.js` does three small things. It makes the line of tools one stop for the Tab key, with the arrows, Home and End moving along it. It grows a field with its words where the stylesheet cannot. And it writes the count of words into `data-sw-editor-words` and the minutes into `data-sw-editor-time`, at 230 words to the minute.

It does not press a tool, set `aria-pressed`, move a block or save anything. Those are the engine's, and the line that says "Saved" is written by whatever did the saving.

## Rules

::: do
<div class="sw-editor-run" role="toolbar" aria-label="Example" style="padding-bottom:2rem"><button class="sw-editor-tool" type="button" aria-label="Bold">{{icon bold}}</button><button class="sw-editor-tool sw-tip sw-tip-below ds-tip-on" type="button" aria-label="Italic" data-sw-tip="Italic">{{icon italic}}</button><button class="sw-editor-tool" type="button" aria-label="Link">{{icon link}}</button></div>
---
An icon, with its name as the `aria-label` and as the tooltip. The bar stays one quiet line.
:::

::: dont
<p class="sw-btns"><button class="sw-btn sw-btn-sm" type="button">Bold</button><button class="sw-btn sw-btn-sm" type="button">Italic</button><button class="sw-btn sw-btn-sm" type="button">Add a link</button></p>
---
A word on every tool. Three of them already fill a phone, and a row of buttons is louder than the page under it.
:::

::: do
<div class="sw-editor" style="width:100%"><div class="sw-editor-page" style="padding:0"><textarea class="sw-editor-title" rows="1" aria-label="Title" placeholder="Title" style="font-size:var(--sw-size-h2)">What the move cost</textarea></div></div>
---
The title is the words, in the size a reader will see them.
:::

::: dont
<div class="sw-field" style="width:100%"><label class="sw-label" for="e-dont">Post title</label><input class="sw-input" id="e-dont" value="What the move cost"></div>
---
A label and a box. It reads as a form about a post, not as the post.
:::

- One ink button, at the end of the bar, and it says what will happen: "Send it out", or "Schedule" once a day is set. Saving is not a button.
- Nothing that is about the whole post (its state, its tags, its address) goes in the bar of tools. That is the panel beside the page.
- No tool has a colour, and none has a word.

## Accessibility

- The line of tools is a `role="toolbar"` with a name. A tool that is on or off carries `aria-pressed`; one that only does something (a link, a picture) does not.
- A tool has no words on it, so `aria-label` is its name. The tooltip repeats it and is never the only place it is said.
- The fields have no visible label, so each has an `aria-label`. A placeholder is not a name: it goes when the first letter is typed.
- The field in use is marked by the soft ground and the caret. Every button keeps the ring.
- The line that says it is saved is a `role="status"`, so the change is read out without taking the keyboard away.

The whole screen, in its frame and with the panel of what is true about the post, is on [Writing a post](/patterns/writing-a-post/).
