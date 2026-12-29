---
title: Chat
summary: A thread with an assistant and the box you write to it in. The answer is plain text on the page, and what you said sits on the soft ground.
group: Display
order: 119.2
css: chat
icon: ai
---

::: anatomy flush
<div class="sw-chat ds-chat ds-chat-whole ds-chat-show">
<div class="sw-chat-main">
<div class="sw-chat-thread" role="log" aria-live="polite" aria-label="The chat" tabindex="0">
<article class="sw-chat-turn sw-chat-you"><h3 class="sw-sr">You</h3><p>Draft a post from these notes. Keep it short.</p><p class="sw-tags"><span class="sw-tag sw-tag-line">{{icon page}}desk-notes.md</span></p></article>
<article class="sw-chat-turn"><h3 class="sw-sr">Assistant</h3>
<details class="sw-chat-steps"><summary>{{icon checks 16}}Worked in three steps{{icon down 14}}</summary><ol><li>{{icon page 16}}Read desk-notes.md</li><li>{{icon search 16}}Looked at two earlier posts for how you write</li><li>{{icon pen 16}}Wrote the draft</li></ol></details>
<div class="sw-prose"><p>Here is a draft of about 400 words. It keeps your order, with two changes:</p><ul><li>It opens with the bag, because that is the part people ask about.</li><li>The two lines about the lamp said the same thing, so one is gone.</li></ul></div>
<div class="sw-chat-acts" role="group" aria-label="This answer"><button class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-tip sw-tip-start" type="button" data-sw-chat-act="copy" aria-label="Copy" data-sw-tip="Copy">{{icon copy 16}}</button><button class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-tip" type="button" data-sw-chat-act="again" aria-label="Write it again" data-sw-tip="Write it again">{{icon repeat 16}}</button><button class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-tip" type="button" data-sw-chat-act="good" aria-pressed="false" aria-label="Good answer" data-sw-tip="Good answer">{{icon thumb 16}}</button><button class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-tip" type="button" data-sw-chat-act="bad" aria-pressed="false" aria-label="Not a good answer" data-sw-tip="Not a good answer">{{icon thumbdown 16}}</button></div>
</article>
</div>
<form class="sw-chat-box">
<textarea class="sw-chat-field" name="message" rows="1" placeholder="Ask, or say what you want made" aria-label="Your message"></textarea>
<p class="sw-chat-held" data-sw-chat-held></p>
<div class="sw-chat-tools"><label class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-chat-add sw-tip sw-tip-start" data-sw-tip="Add a file">{{icon clip 16}}<span class="sw-sr">Add a file</span><input type="file" name="files" multiple></label><label class="sw-chat-mode"><span class="sw-sr">How it should work</span><select name="mode"><option value="quick">Quick answer</option><option value="careful" selected>Careful answer</option></select>{{icon down 14}}</label><span class="sw-chat-hint">Enter sends. Shift and Enter makes a line.</span><button class="sw-btn sw-btn-ink sw-btn-sm sw-btn-icon sw-chat-send sw-tip sw-tip-end" aria-label="Send" data-sw-tip="Send">{{icon arrow-up 16}}</button><button class="sw-btn sw-btn-ink sw-btn-sm sw-btn-icon sw-chat-stop sw-tip sw-tip-end" name="stop" value="1" aria-label="Stop writing" data-sw-tip="Stop writing">{{icon stop 16}}</button></div>
</form>
</div>
</div>
---
.sw-chat-you | What you said | Short, on the soft ground, toward the right | left
.sw-chat-steps | The steps | What it did while working, folded to one line that opens | left
.sw-chat-turn > .sw-prose | The answer | Plain running text on the page. No bubble, because it is the thing being read | left
.sw-chat-acts | Things to do | Copy, write it again, good, not good. Drawn showing here; on a page they wait for the pointer | right
.sw-chat-field | The field | It grows with what is typed, up to a few lines | top
.sw-chat-mode | How it should work | A real select: a quick answer, or a careful one | bottom
.sw-chat-send | Send | The one ink button. While an answer is being written it gives way to stop | right
:::

Type in the box and press Enter: your turn is written into the thread. Nothing answers, because **nothing here talks to a service**. This is the look and the structure of a chat, and a project connects whatever it uses. For the whole screen, with earlier chats beside the thread, see [a chat with an assistant](/patterns/chat/).

## What an answer can hold

The answer is a turn with no ground of its own. Its text is [prose](/components/prose/), so headings, lists, tables and [code](/components/code/) are written as they are anywhere else.

::: example column
<div class="ds-chat-solo">
<article class="sw-chat-turn"><h3 class="sw-sr">Assistant</h3>
<div class="sw-prose"><p>Three posts took most of the reading last week<sup><a href="#top">1</a></sup>. The first is two weeks old and still leads.</p>
<div class="sw-table"><table><thead><tr><th>Post</th><th class="sw-num">Opened</th><th class="sw-num">Read to the end</th></tr></thead><tbody><tr><td>A desk that fits in a bag</td><td class="sw-num">412</td><td class="sw-num">61%</td></tr><tr><td>What the move cost</td><td class="sw-num">288</td><td class="sw-num">54%</td></tr><tr><td>Sit down before you press record</td><td class="sw-num">97</td><td class="sw-num">70%</td></tr></tbody></table></div>
<p>The shortest one is read to the end most often. That has held for a month.</p></div>
<div class="sw-chat-sources"><p class="sw-chat-label">Read to answer this</p><ol class="sw-rows sw-rows-tight"><li><a class="sw-row" href="#top"><span class="sw-row-num">1</span><div class="sw-row-text"><span class="sw-row-name">Pages opened, 9 to 15 November</span></div><span class="sw-row-end">The site's own count</span></a></li><li><a class="sw-row" href="#top"><span class="sw-row-num">2</span><div class="sw-row-text"><span class="sw-row-name">A desk that fits in a bag</span></div><span class="sw-row-end">Post</span></a></li></ol></div>
</article>
</div>
:::

**Text, a table, and its sources.** A number in the text points at a source, and the sources are small numbered [rows](/components/rows/) under a label: `sw-chat-sources` holding a `sw-chat-label` and `sw-rows sw-rows-tight`.

::: example column
<div class="ds-chat-solo">
<article class="sw-chat-turn"><h3 class="sw-sr">Assistant</h3>
<div class="sw-prose"><p>Put the picture at the top of the post with one line, and say what it shows:</p>
<div class="sw-code"><div class="sw-code-bar"><span class="sw-code-name">a-desk-that-fits-in-a-bag.md</span><button type="button" class="sw-code-copy" data-sw-copy>{{icon copy 14}}<span>Copy</span></button></div><pre><code><span class="l">![A notebook of sketches open beside a laptop](/library/desk-notebook.jpg)</span></code></pre></div></div>
<figure class="sw-figure"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook of sketches open beside a laptop" width="1600" height="1067" loading="lazy"><figcaption>desk-notebook.jpg, from the library</figcaption></figure>
<ul class="sw-rows sw-chat-files"><li><a class="sw-row" href="#top"><span class="sw-tile">{{icon page}}</span><div class="sw-row-text"><span class="sw-row-name">a-desk-that-fits-in-a-bag.md</span><span class="sw-row-line">A draft of 412 words. Not out.</span></div><span class="sw-row-end">Open{{icon right 16}}</span></a></li></ul>
</article>
</div>
:::

**Code, a picture, and a file it made.** The code keeps its own copy button. A picture is a [figure](/components/figure/), kept smaller than the text. A file is a row with its name and a way to open it, ruled above and below: `sw-rows sw-chat-files`.

::: example column
<div class="ds-chat-solo">
<article class="sw-chat-turn"><h3 class="sw-sr">Assistant</h3>
<details class="sw-chat-steps" open><summary>{{icon checks 16}}Worked in three steps{{icon down 14}}</summary><ol><li>{{icon page 16}}Read desk-notes.md</li><li>{{icon search 16}}Looked at two earlier posts for how you write</li><li>{{icon pen 16}}Wrote the draft</li></ol></details>
<div class="sw-prose"><p>Here is the draft. It is in the file below, and nothing is out yet.</p></div>
</article>
</div>
:::

**The steps it took.** A `<details class="sw-chat-steps">` above the text. Closed it is one quiet line; open, each step has an icon for what was done and a few words.

## While an answer is being written

One calm sign: a [loader](/components/loader/) with a line that says what it is doing. The text arrives in place above it, and the send button gives way to stop. Put `aria-busy="true"` on the turn and the stylesheet does the rest.

::: example flush
<div class="sw-chat ds-chat ds-chat-short">
<div class="sw-chat-main">
<div class="sw-chat-thread" role="log" aria-live="polite" aria-label="The chat" tabindex="0">
<article class="sw-chat-turn sw-chat-you"><h3 class="sw-sr">You</h3><p>Draft a post from these notes. Keep it short.</p></article>
<article class="sw-chat-turn" aria-busy="true"><h3 class="sw-sr">Assistant</h3>
<div class="sw-prose"><p>Here is a draft of about 400 words. It keeps your order, and opens with the bag because</p></div>
<p class="sw-loading"><span class="sw-loader sw-loader-sm" aria-hidden="true"></span>Writing the draft</p>
</article>
</div>
<form class="sw-chat-box">
<textarea class="sw-chat-field" name="message" rows="1" placeholder="Ask, or say what you want made" aria-label="Your message"></textarea>
<div class="sw-chat-tools"><label class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-chat-add sw-tip sw-tip-start" data-sw-tip="Add a file">{{icon clip 16}}<span class="sw-sr">Add a file</span><input type="file" name="files" multiple></label><label class="sw-chat-mode"><span class="sw-sr">How it should work</span><select name="mode"><option value="quick">Quick answer</option><option value="careful" selected>Careful answer</option></select>{{icon down 14}}</label><span class="sw-chat-hint">Enter sends. Shift and Enter makes a line.</span><button class="sw-btn sw-btn-ink sw-btn-sm sw-btn-icon sw-chat-send sw-tip sw-tip-end" aria-label="Send" data-sw-tip="Send">{{icon arrow-up 16}}</button><button class="sw-btn sw-btn-ink sw-btn-sm sw-btn-icon sw-chat-stop sw-tip sw-tip-end" name="stop" value="1" aria-label="Stop writing" data-sw-tip="Stop writing">{{icon stop 16}}</button></div>
</form>
</div>
</div>
:::

With less motion asked for the ring stands still, and the words still say what is happening. Nothing blinks and nothing pulses.

## Things to do with an answer

Four quiet buttons under an answer, each an icon with a name and a [tooltip](/components/tooltip/). With a pointer they show when it is on the turn, or when the keyboard is in it. On a touch screen they are always there. One that has been pressed keeps the row showing.

::: example column
<div class="ds-chat-solo ds-chat-show">
<article class="sw-chat-turn"><h3 class="sw-sr">Assistant</h3>
<div class="sw-prose"><p>The shortest post is read to the end most often.</p></div>
<div class="sw-chat-acts" role="group" aria-label="This answer"><button class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-tip sw-tip-start" type="button" data-sw-chat-act="copy" aria-label="Copy" data-sw-tip="Copy">{{icon copy 16}}</button><button class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-tip" type="button" data-sw-chat-act="again" aria-label="Write it again" data-sw-tip="Write it again">{{icon repeat 16}}</button><button class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-tip" type="button" data-sw-chat-act="good" aria-pressed="true" aria-label="Good answer" data-sw-tip="Good answer">{{icon thumb 16}}</button><button class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-tip" type="button" data-sw-chat-act="bad" aria-pressed="false" aria-label="Not a good answer" data-sw-tip="Not a good answer">{{icon thumbdown 16}}</button></div>
</article>
</div>
:::

## The box

A real `<form>` with a `<textarea>`, so with no script the button sends it. The field grows with what is typed and stops at a few lines. Under it: a way to add a file, a select for how it should work, and the one ink button. Say how it should work in plain words, such as a quick answer or a careful one, and never with the name of a model or a company.

::: example column
<div class="ds-chat-solo">
<form class="sw-chat-box">
<textarea class="sw-chat-field" name="message" rows="1" aria-label="Your message">Draft a post from these notes.
Keep it short, and keep my order.</textarea>
<p class="sw-chat-held" data-sw-chat-held><span class="sw-tag">desk-notes.md</span></p>
<div class="sw-chat-tools"><label class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-chat-add sw-tip sw-tip-start" data-sw-tip="Add a file">{{icon clip 16}}<span class="sw-sr">Add a file</span><input type="file" name="files" multiple></label><label class="sw-chat-mode"><span class="sw-sr">How it should work</span><select name="mode"><option value="quick">Quick answer</option><option value="careful" selected>Careful answer</option></select>{{icon down 14}}</label><span class="sw-chat-hint">Enter sends. Shift and Enter makes a line.</span><button class="sw-btn sw-btn-ink sw-btn-sm sw-btn-icon sw-chat-send sw-tip sw-tip-end" aria-label="Send" data-sw-tip="Send">{{icon arrow-up 16}}</button></div>
</form>
</div>
:::

The line about the keys shows only where it is true: the script has to be running, on a machine with a keyboard and a pointer. On a touch keyboard Enter makes a line and the button sends.

## An empty chat

One line that says what it is for, and a few things to ask. Each is a [row](/components/rows/) that fills the box when it is pressed. It does not send: you may want to change the words first.

::: example flush
<div class="sw-chat ds-chat">
<div class="sw-chat-main">
<div class="sw-chat-thread" role="log" aria-live="polite" aria-label="The chat" tabindex="0">
<div class="sw-chat-empty">
<div class="sw-stack sw-stack-2"><p class="sw-h2">Ask about the site, or have something drafted.</p><p class="sw-quiet">It can read your posts, videos, courses and comments. It changes nothing until you say so.</p></div>
<ul class="sw-rows"><li><a class="sw-row" href="#top" data-sw-chat-ask="Draft a post from these notes"><div class="sw-row-text"><span class="sw-row-name">Draft a post from these notes</span><span class="sw-row-line">Add the notes as a file, or paste them in.</span></div></a></li><li><a class="sw-row" href="#top" data-sw-chat-ask="What did people read last week"><div class="sw-row-text"><span class="sw-row-name">What did people read last week</span><span class="sw-row-line">The posts and videos opened most, Monday to Sunday.</span></div></a></li><li><a class="sw-row" href="#top" data-sw-chat-ask="Answer the comments that are waiting"><div class="sw-row-text"><span class="sw-row-name">Answer the comments that are waiting</span><span class="sw-row-line">It writes the answers. You send them.</span></div></a></li></ul>
</div>
</div>
<form class="sw-chat-box">
<textarea class="sw-chat-field" name="message" rows="1" placeholder="Ask, or say what you want made" aria-label="Your message"></textarea>
<div class="sw-chat-tools"><label class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-chat-add sw-tip sw-tip-start" data-sw-tip="Add a file">{{icon clip 16}}<span class="sw-sr">Add a file</span><input type="file" name="files" multiple></label><label class="sw-chat-mode"><span class="sw-sr">How it should work</span><select name="mode"><option value="quick">Quick answer</option><option value="careful" selected>Careful answer</option></select>{{icon down 14}}</label><span class="sw-chat-hint">Enter sends. Shift and Enter makes a line.</span><button class="sw-btn sw-btn-ink sw-btn-sm sw-btn-icon sw-chat-send sw-tip sw-tip-end" aria-label="Send" data-sw-tip="Send">{{icon arrow-up 16}}</button></div>
</form>
</div>
</div>
:::

## When it goes wrong

Said in words, where it happened. An answer that could not be written is a [note](/components/note/) in the thread with one button. A message that is too long is said in the box, and the box will not send it.

::: example column
<div class="ds-chat-solo">
<article class="sw-chat-turn"><h3 class="sw-sr">Assistant</h3>
<div class="sw-note sw-note-warn">{{icon warn}}<div><p><strong>That did not get an answer.</strong> The connection dropped part of the way through. What you wrote is still here.</p><p><button class="sw-btn sw-btn-sm" type="button">{{icon repeat 16}}Try again</button></p></div></div>
</article>
<form class="sw-chat-box">
<textarea class="sw-chat-field" name="message" rows="1" aria-label="Your message" aria-invalid="true" aria-describedby="chat-long" data-sw-chat-max="160">Here are all of the notes from the last three months, pasted in one piece, with the lists of things to buy, the plan for the room and every line about the lamp. Please make one post of them.</textarea>
<p class="sw-error" id="chat-long" data-sw-chat-wrong>{{icon warn}}This is too long to send. The box here takes 160 characters, to show what it says.</p>
<div class="sw-chat-tools"><label class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-chat-add sw-tip sw-tip-start" data-sw-tip="Add a file">{{icon clip 16}}<span class="sw-sr">Add a file</span><input type="file" name="files" multiple></label><span class="sw-chat-hint">Enter sends. Shift and Enter makes a line.</span><button class="sw-btn sw-btn-ink sw-btn-sm sw-btn-icon sw-chat-send sw-tip sw-tip-end" aria-label="Send" data-sw-tip="Send">{{icon arrow-up 16}}</button></div>
</form>
</div>
:::

Take words out of that box and the line goes when it fits. `data-sw-chat-max` on the field is the most it may hold.

## Earlier chats

A column beside the thread: the chats before this one, under when they were. The button at the start of the chat's head is a tick box, so the column folds with no script. A chat narrower than 44rem shows the thread and the box only, and the same button brings the column in as a drawer.

::: example grid two nocode
<div><div class="sw-chat ds-chat-phone">
<nav class="sw-chat-past" aria-label="Earlier chats"><div><p class="sw-chat-when">Today</p><ul><li><a href="#top" aria-current="page">A post from the desk notes</a></li><li><a href="#top">What people read last week</a></li></ul></div><div><p class="sw-chat-when">This week</p><ul><li><a href="#top">Answers to four comments</a></li></ul></div></nav>
<div class="sw-chat-main">
<header class="sw-chat-head"><label class="sw-chat-btn sw-tip sw-tip-below sw-tip-start" data-sw-tip="Earlier chats"><input class="sw-chat-fold" type="checkbox" aria-label="Hide or show earlier chats">{{icon history}}</label><p class="sw-chat-title">A post from the desk notes</p><a class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-tip sw-tip-below sw-tip-end" href="#top" aria-label="New chat" data-sw-tip="New chat">{{icon edit 16}}</a></header>
<div class="sw-chat-thread" role="log" aria-live="polite" aria-label="The chat" tabindex="0">
<article class="sw-chat-turn sw-chat-you"><h3 class="sw-sr">You</h3><p>What did people read last week?</p></article>
<article class="sw-chat-turn"><h3 class="sw-sr">Assistant</h3><div class="sw-prose"><p>Three posts took most of the reading. The shortest was read to the end most often.</p></div></article>
</div>
<form class="sw-chat-box"><textarea class="sw-chat-field" name="message" rows="1" placeholder="Ask, or say what you want made" aria-label="Your message"></textarea><div class="sw-chat-tools"><label class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-chat-add sw-tip sw-tip-start" data-sw-tip="Add a file">{{icon clip 16}}<span class="sw-sr">Add a file</span><input type="file" name="files" multiple></label><label class="sw-chat-mode"><span class="sw-sr">How it should work</span><select name="mode"><option value="quick">Quick answer</option><option value="careful" selected>Careful answer</option></select>{{icon down 14}}</label><button class="sw-btn sw-btn-ink sw-btn-sm sw-btn-icon sw-chat-send sw-tip sw-tip-end" aria-label="Send" data-sw-tip="Send">{{icon arrow-up 16}}</button></div></form>
</div>
</div><p class="sw-small"><b>Narrow.</b> The thread and the box. The chat's name says where you are</p></div>
<div><div class="sw-chat ds-chat-phone">
<nav class="sw-chat-past" aria-label="Earlier chats"><div><p class="sw-chat-when">Today</p><ul><li><a href="#top" aria-current="page">A post from the desk notes</a></li><li><a href="#top">What people read last week</a></li></ul></div><div><p class="sw-chat-when">This week</p><ul><li><a href="#top" title="Shorter titles for the lessons of the course">Shorter titles for the lessons of the course</a></li><li><a href="#top">Answers to four comments</a></li></ul></div><div><p class="sw-chat-when">Older</p><ul><li><a href="#top">Words for the membership page</a></li><li><a href="#top">Which posts have no picture</a></li></ul></div></nav>
<div class="sw-chat-main">
<header class="sw-chat-head"><label class="sw-chat-btn sw-tip sw-tip-below sw-tip-start" data-sw-tip="Earlier chats"><input class="sw-chat-fold" type="checkbox" aria-label="Hide or show earlier chats" checked>{{icon history}}</label><p class="sw-chat-title">A post from the desk notes</p><a class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-tip sw-tip-below sw-tip-end" href="#top" aria-label="New chat" data-sw-tip="New chat">{{icon edit 16}}</a></header>
<div class="sw-chat-thread" role="log" aria-live="polite" aria-label="The chat" tabindex="0">
<article class="sw-chat-turn sw-chat-you"><h3 class="sw-sr">You</h3><p>What did people read last week?</p></article>
<article class="sw-chat-turn"><h3 class="sw-sr">Assistant</h3><div class="sw-prose"><p>Three posts took most of the reading. The shortest was read to the end most often.</p></div></article>
</div>
<form class="sw-chat-box"><textarea class="sw-chat-field" name="message" rows="1" placeholder="Ask, or say what you want made" aria-label="Your message"></textarea><div class="sw-chat-tools"><label class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-chat-add sw-tip sw-tip-start" data-sw-tip="Add a file">{{icon clip 16}}<span class="sw-sr">Add a file</span><input type="file" name="files" multiple></label><label class="sw-chat-mode"><span class="sw-sr">How it should work</span><select name="mode"><option value="quick">Quick answer</option><option value="careful" selected>Careful answer</option></select>{{icon down 14}}</label><button class="sw-btn sw-btn-ink sw-btn-sm sw-btn-icon sw-chat-send sw-tip sw-tip-end" aria-label="Send" data-sw-tip="Send">{{icon arrow-up 16}}</button></div></form>
</div>
</div><p class="sw-small"><b>The earlier chats, as a drawer.</b> A name that runs on is cut short. One press outside sends the drawer back</p></div>
:::

## Write it

```html
<div class="sw-chat">
  <nav class="sw-chat-past" aria-label="Earlier chats">
    <div>
      <p class="sw-chat-when">Today</p>
      <ul><li><a href="/chats/12" aria-current="page">A post from the desk notes</a></li></ul>
    </div>
  </nav>
  <div class="sw-chat-main">
    <header class="sw-chat-head">
      <label class="sw-chat-btn"><input class="sw-chat-fold" type="checkbox" aria-label="Hide or show earlier chats">…icon…</label>
      <h1 class="sw-chat-title">A post from the desk notes</h1>
    </header>
    <div class="sw-chat-thread" role="log" aria-live="polite" aria-label="The chat" tabindex="0">
      <article class="sw-chat-turn sw-chat-you">
        <h2 class="sw-sr">You</h2>
        <p>Draft a post from these notes.</p>
      </article>
      <article class="sw-chat-turn">
        <h2 class="sw-sr">Assistant</h2>
        <details class="sw-chat-steps">…</details>
        <div class="sw-prose">…the answer…</div>
        <div class="sw-chat-acts" role="group" aria-label="This answer">…</div>
      </article>
    </div>
    <form class="sw-chat-box" method="post" action="/chats/12">
      <textarea class="sw-chat-field" name="message" rows="1" aria-label="Your message"></textarea>
      <div class="sw-chat-tools">
        …add a file, how it should work…
        <span class="sw-chat-hint">Enter sends. Shift and Enter makes a line.</span>
        <button class="sw-btn sw-btn-ink sw-btn-sm sw-btn-icon sw-chat-send" aria-label="Send">…</button>
        <button class="sw-btn sw-btn-ink sw-btn-sm sw-btn-icon sw-chat-stop" name="stop" value="1" aria-label="Stop writing">…</button>
      </div>
    </form>
  </div>
</div>
```

| Class | What it is |
| --- | --- |
| `sw-chat` | The whole of it. It fills what holds it; give it `--sw-chat-height` to stand it in a page. `--sw-chat-measure` is how wide the thread and the box may be. |
| `sw-chat-past`, `sw-chat-when` | The column of earlier chats, and the label over a group of them. |
| `sw-chat-main`, `sw-chat-head`, `sw-chat-title` | This chat, the line that names it, and the name. |
| `sw-chat-btn` holding `sw-chat-fold` | A round button that is a tick box: it puts the earlier chats away, or brings them in. |
| `sw-chat-thread` | The turns. The one thing that scrolls. |
| `sw-chat-turn`, `sw-chat-you` | A turn. With the second class it is yours. |
| `sw-chat-steps`, `sw-chat-sources`, `sw-chat-label`, `sw-chat-files` | What an answer may hold beside its text. |
| `sw-chat-acts` | The buttons under an answer. |
| `sw-chat-empty` | What the thread holds before anything is said. |
| `sw-chat-box`, `sw-chat-field`, `sw-chat-held`, `sw-chat-tools` | The form, its textarea, the names of files added, and the row under the field. |
| `sw-chat-add`, `sw-chat-mode`, `sw-chat-hint`, `sw-chat-send`, `sw-chat-stop` | In that row: add a file, how it should work, what the keys do, and the two buttons. |

## What the script adds, and what it leaves to you

The form works with no script. With it:

- The field grows as you type, where the browser cannot size it by itself.
- Enter sends. Shift and Enter makes a line.
- The thread stays at its foot while an answer arrives. Scroll up to read and it stops following; send, or scroll back down, and it follows again.
- A link with `data-sw-chat-ask` fills the box. `data-sw-chat-held` is given the names of files added. `data-sw-chat-act="copy"` copies the answer, and `good` and `bad` are pressed and unpressed.
- Escape puts the drawer of earlier chats away.

It talks to nothing. Sending fires `sw-chat-send` on the form, with the words in `detail.text`. A form with an `action` then goes there, as any form does. A form with none has your turn written into the thread and is cleared, and answering is yours: add a turn with `aria-busy="true"`, write into it, and take the attribute off when it is done. The stop button fires `sw-chat-stop`, and a button under an answer fires `sw-chat-act`.

## Rules

::: do
<div class="ds-chat-solo"><article class="sw-chat-turn sw-chat-you"><h3 class="sw-sr">You</h3><p>What did people read last week?</p></article><article class="sw-chat-turn"><h3 class="sw-sr">Assistant</h3><div class="sw-prose"><p>Three posts took most of the reading.</p></div></article></div>
---
Yours on the soft ground, the answer on the page. Who is speaking is said by where the turn stands, and in words for a screen reader.
:::

::: dont
<div class="ds-chat-solo"><article class="sw-chat-turn sw-chat-you"><h3 class="sw-sr">You</h3><p>What did people read last week?</p></article><article class="sw-chat-turn sw-chat-you" style="justify-self:start"><h3 class="sw-sr">Assistant</h3><p>Three posts took most of the reading.</p></article></div>
---
A bubble round the answer. A long answer with a table in it does not fit in one, and two grounds make the thread a row of boxes.
:::

- No face and no name beside each turn. There are two speakers and they never change places.
- One sign that it is working. Not a caret, three bouncing marks and a bar at once.
- Nothing is sent by pressing a suggestion. It fills the box.
- The name of a model or a company is not a way of working. Say what the choice does.
- An answer that failed stays in the thread as a note. It is not a toast, which would be gone before it was read.

## Accessibility

- The thread has `role="log"` and `aria-live="polite"`, so a new turn is read when it arrives and nothing is cut off. It can be reached with Tab and scrolled with the keys.
- Each turn begins with a heading that only a screen reader gets: who is speaking. It can also be used to step from turn to turn.
- A turn being written has `aria-busy="true"`, so it is read once, when it is whole. The line beside the loader says what is happening in words.
- The field has a name. Send and stop have names, and so does every button under an answer; the tooltip repeats the name and adds nothing.
- The buttons under an answer are in the page all the time. Hiding them is done with opacity, so Tab still reaches them, and reaching them shows them.
- Good and not good say whether they are pressed with `aria-pressed`.
