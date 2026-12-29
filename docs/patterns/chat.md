---
title: A chat with an assistant
summary: The screen where you write and something answers. Earlier chats beside the thread, the box at the foot, and nothing scrolls but the thread.
group: Apps
order: 74
icon: ai
---

::: page "a chat" 900
{{skip}}
{{app Assistant}}
<main class="sw-app-body sw-app-fill" id="main">
<div class="sw-chat">
<nav class="sw-chat-past" aria-label="Earlier chats">
<div><p class="sw-chat-when">Today</p><ul><li><a href="#main" aria-current="page">A post from the desk notes</a></li><li><a href="#main">A description for the canal video</a></li></ul></div>
<div><p class="sw-chat-when">This week</p><ul><li><a href="#main" title="Shorter titles for the lessons of the course">Shorter titles for the lessons of the course</a></li><li><a href="#main">Answers to four comments</a></li><li><a href="#main">Which posts have no picture</a></li></ul></div>
<div><p class="sw-chat-when">Older</p><ul><li><a href="#main">Words for the membership page</a></li><li><a href="#main">A plan for December</a></li><li><a href="#main" title="What to call the series about the move">What to call the series about the move</a></li></ul></div>
</nav>
<div class="sw-chat-main">
<header class="sw-chat-head"><label class="sw-chat-btn sw-tip sw-tip-below sw-tip-start" data-sw-tip="Earlier chats"><input class="sw-chat-fold" type="checkbox" aria-label="Hide or show earlier chats">{{icon history}}</label><h1 class="sw-chat-title">A post from the desk notes</h1><a class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-tip sw-tip-below sw-tip-end" href="#main" aria-label="New chat" data-sw-tip="New chat">{{icon edit 16}}</a></header>
<div class="sw-chat-thread" role="log" aria-live="polite" aria-label="The chat" tabindex="0">
<article class="sw-chat-turn sw-chat-you"><h2 class="sw-sr">You</h2><p>Draft a post from these notes. Keep it short, and keep my order.</p><p class="sw-tags"><span class="sw-tag sw-tag-line">{{icon page}}desk-notes.md</span></p></article>
<article class="sw-chat-turn"><h2 class="sw-sr">Assistant</h2>
<details class="sw-chat-steps"><summary>{{icon checks 16}}Worked in three steps{{icon down 14}}</summary><ol><li>{{icon page 16}}Read desk-notes.md</li><li>{{icon search 16}}Looked at two earlier posts for how you write</li><li>{{icon pen 16}}Wrote the draft</li></ol></details>
<div class="sw-prose"><p>Here is a draft of about 400 words. It keeps your order, with two changes:</p><ul><li>It opens with the bag, because that is the part people ask about.</li><li>The two lines about the lamp said the same thing, so one is gone.</li></ul><p>It is saved as a draft. Nothing is out.</p></div>
<ul class="sw-rows sw-chat-files"><li><a class="sw-row" href="#main"><span class="sw-tile">{{icon page}}</span><div class="sw-row-text"><span class="sw-row-name">a-desk-that-fits-in-a-bag.md</span><span class="sw-row-line">A draft of 412 words. Not out.</span></div><span class="sw-row-end">Open{{icon right 16}}</span></a></li></ul>
<div class="sw-chat-acts" role="group" aria-label="This answer"><button class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-tip sw-tip-start" type="button" data-sw-chat-act="copy" aria-label="Copy" data-sw-tip="Copy">{{icon copy 16}}</button><button class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-tip" type="button" data-sw-chat-act="again" aria-label="Write it again" data-sw-tip="Write it again">{{icon repeat 16}}</button><button class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-tip" type="button" data-sw-chat-act="good" aria-pressed="true" aria-label="Good answer" data-sw-tip="Good answer">{{icon thumb 16}}</button><button class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-tip" type="button" data-sw-chat-act="bad" aria-pressed="false" aria-label="Not a good answer" data-sw-tip="Not a good answer">{{icon thumbdown 16}}</button></div>
</article>
<article class="sw-chat-turn sw-chat-you"><h2 class="sw-sr">You</h2><p>Find a picture for the top of it.</p></article>
<article class="sw-chat-turn"><h2 class="sw-sr">Assistant</h2>
<div class="sw-prose"><p>This one from the library fits: the notebook beside the laptop. It is the only picture there that shows the desk.</p></div>
<figure class="sw-figure"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook of sketches open beside a laptop" width="1600" height="1067"><figcaption>desk-notebook.jpg, from the library</figcaption></figure>
<div class="sw-chat-acts" role="group" aria-label="This answer"><button class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-tip sw-tip-start" type="button" data-sw-chat-act="copy" aria-label="Copy" data-sw-tip="Copy">{{icon copy 16}}</button><button class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-tip" type="button" data-sw-chat-act="again" aria-label="Write it again" data-sw-tip="Write it again">{{icon repeat 16}}</button><button class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-tip" type="button" data-sw-chat-act="good" aria-pressed="false" aria-label="Good answer" data-sw-tip="Good answer">{{icon thumb 16}}</button><button class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-tip" type="button" data-sw-chat-act="bad" aria-pressed="false" aria-label="Not a good answer" data-sw-tip="Not a good answer">{{icon thumbdown 16}}</button></div>
</article>
<article class="sw-chat-turn sw-chat-you"><h2 class="sw-sr">You</h2><p>What did people read last week?</p></article>
<article class="sw-chat-turn"><h2 class="sw-sr">Assistant</h2>
<div class="sw-prose"><p>Three posts took most of the reading<sup><a href="#main">1</a></sup>. The first is two weeks old and still leads.</p>
<div class="sw-table"><table><thead><tr><th>Post</th><th class="sw-num">Opened</th><th class="sw-num">Read to the end</th></tr></thead><tbody><tr><td>A desk that fits in a bag</td><td class="sw-num">412</td><td class="sw-num">61%</td></tr><tr><td>What the move cost</td><td class="sw-num">288</td><td class="sw-num">54%</td></tr><tr><td>Sit down before you press record</td><td class="sw-num">97</td><td class="sw-num">70%</td></tr></tbody></table></div>
<p>The shortest one is read to the end most often. That is a reason to keep the new post short.</p></div>
<div class="sw-chat-sources"><p class="sw-chat-label">Read to answer this</p><ol class="sw-rows sw-rows-tight"><li><a class="sw-row" href="#main"><span class="sw-row-num">1</span><div class="sw-row-text"><span class="sw-row-name">Pages opened, 9 to 15 November</span></div><span class="sw-row-end">The site's own count</span></a></li><li><a class="sw-row" href="#main"><span class="sw-row-num">2</span><div class="sw-row-text"><span class="sw-row-name">A desk that fits in a bag</span></div><span class="sw-row-end">Post</span></a></li></ol></div>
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
</main>
</div>
</div>
:::

Type in the box and press Enter: your turn joins the thread, and the thread stays at its foot. Nothing answers. The system draws this screen and does not talk to any service; a project connects whatever it uses. The part, and everything an answer can hold, is on the [chat](/components/chat/) page.

## What the screen holds

1. **The frame of the tool**, with Assistant as the section you are in. It is the [app frame](/components/app/), and the work fills it: `sw-app-fill` on the body.
2. **Earlier chats**, in a column beside the thread, under when they were: today, this week, older. The button at the start of the chat's head puts the column away.
3. **The thread**, at a reading measure in the middle. What you said is short and sits on the soft ground toward the right. The answer has no ground at all.
4. **The box at the foot.** It stays where it is, so the one thing that scrolls is the thread.
5. **One ink button**: send.

## A new chat

The thread says what the assistant is for, in one line, and offers a few things to ask. Pressing one fills the box and sends nothing. The box is where it will always be.

::: page "a new chat" 900
{{skip}}
{{app Assistant}}
<main class="sw-app-body sw-app-fill" id="main">
<div class="sw-chat">
<nav class="sw-chat-past" aria-label="Earlier chats">
<div><p class="sw-chat-when">Today</p><ul><li><a href="#main">A post from the desk notes</a></li><li><a href="#main">A description for the canal video</a></li></ul></div>
<div><p class="sw-chat-when">This week</p><ul><li><a href="#main" title="Shorter titles for the lessons of the course">Shorter titles for the lessons of the course</a></li><li><a href="#main">Answers to four comments</a></li><li><a href="#main">Which posts have no picture</a></li></ul></div>
<div><p class="sw-chat-when">Older</p><ul><li><a href="#main">Words for the membership page</a></li><li><a href="#main">A plan for December</a></li></ul></div>
</nav>
<div class="sw-chat-main">
<header class="sw-chat-head"><label class="sw-chat-btn sw-tip sw-tip-below sw-tip-start" data-sw-tip="Earlier chats"><input class="sw-chat-fold" type="checkbox" aria-label="Hide or show earlier chats">{{icon history}}</label><h1 class="sw-chat-title">New chat</h1></header>
<div class="sw-chat-thread" role="log" aria-live="polite" aria-label="The chat" tabindex="0">
<div class="sw-chat-empty">
<div class="sw-stack sw-stack-2"><p class="sw-h2">Ask about the site, or have something drafted.</p><p class="sw-quiet">It can read your posts, videos, courses and comments. It changes nothing until you say so.</p></div>
<ul class="sw-rows"><li><a class="sw-row" href="#main" data-sw-chat-ask="Draft a post from these notes"><div class="sw-row-text"><span class="sw-row-name">Draft a post from these notes</span><span class="sw-row-line">Add the notes as a file, or paste them in.</span></div></a></li><li><a class="sw-row" href="#main" data-sw-chat-ask="What did people read last week"><div class="sw-row-text"><span class="sw-row-name">What did people read last week</span><span class="sw-row-line">The posts and videos opened most, Monday to Sunday.</span></div></a></li><li><a class="sw-row" href="#main" data-sw-chat-ask="Answer the comments that are waiting"><div class="sw-row-text"><span class="sw-row-name">Answer the comments that are waiting</span><span class="sw-row-line">Four are waiting. It writes the answers, and you send them.</span></div></a></li><li><a class="sw-row" href="#main" data-sw-chat-ask="Shorten the titles of the lessons in A website from an empty folder"><div class="sw-row-text"><span class="sw-row-name">Shorten the titles of the course lessons</span><span class="sw-row-line">Eight lessons in A website from an empty folder.</span></div></a></li></ul>
</div>
</div>
<form class="sw-chat-box">
<textarea class="sw-chat-field" name="message" rows="1" placeholder="Ask, or say what you want made" aria-label="Your message"></textarea>
<p class="sw-chat-held" data-sw-chat-held></p>
<div class="sw-chat-tools"><label class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-chat-add sw-tip sw-tip-start" data-sw-tip="Add a file">{{icon clip 16}}<span class="sw-sr">Add a file</span><input type="file" name="files" multiple></label><label class="sw-chat-mode"><span class="sw-sr">How it should work</span><select name="mode"><option value="quick">Quick answer</option><option value="careful" selected>Careful answer</option></select>{{icon down 14}}</label><span class="sw-chat-hint">Enter sends. Shift and Enter makes a line.</span><button class="sw-btn sw-btn-ink sw-btn-sm sw-btn-icon sw-chat-send sw-tip sw-tip-end" aria-label="Send" data-sw-tip="Send">{{icon arrow-up 16}}</button><button class="sw-btn sw-btn-ink sw-btn-sm sw-btn-icon sw-chat-stop sw-tip sw-tip-end" name="stop" value="1" aria-label="Stop writing" data-sw-tip="Stop writing">{{icon stop 16}}</button></div>
</form>
</div>
</div>
</main>
</div>
</div>
:::

## An answer being written

One calm sign, and it is in words: a small ring beside a line that says what is being done. The text arrives in place above it. The send button has become stop. Nothing else on the screen moves.

::: page "an answer being written" 900
{{skip}}
{{app Assistant}}
<main class="sw-app-body sw-app-fill" id="main">
<div class="sw-chat">
<nav class="sw-chat-past" aria-label="Earlier chats">
<div><p class="sw-chat-when">Today</p><ul><li><a href="#main" aria-current="page" title="Shorter titles for the lessons of the course">Shorter titles for the lessons of the course</a></li><li><a href="#main">A post from the desk notes</a></li><li><a href="#main">A description for the canal video</a></li></ul></div>
<div><p class="sw-chat-when">This week</p><ul><li><a href="#main">Answers to four comments</a></li><li><a href="#main">Which posts have no picture</a></li></ul></div>
<div><p class="sw-chat-when">Older</p><ul><li><a href="#main">Words for the membership page</a></li><li><a href="#main">A plan for December</a></li></ul></div>
</nav>
<div class="sw-chat-main">
<header class="sw-chat-head"><label class="sw-chat-btn sw-tip sw-tip-below sw-tip-start" data-sw-tip="Earlier chats"><input class="sw-chat-fold" type="checkbox" aria-label="Hide or show earlier chats">{{icon history}}</label><h1 class="sw-chat-title">Shorter titles for the lessons of the course</h1><a class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-tip sw-tip-below sw-tip-end" href="#main" aria-label="New chat" data-sw-tip="New chat">{{icon edit 16}}</a></header>
<div class="sw-chat-thread" role="log" aria-live="polite" aria-label="The chat" tabindex="0">
<article class="sw-chat-turn sw-chat-you"><h2 class="sw-sr">You</h2><p>Shorten the titles of the lessons in A website from an empty folder. Four words each, at most.</p></article>
<article class="sw-chat-turn" aria-busy="true"><h2 class="sw-sr">Assistant</h2>
<details class="sw-chat-steps" open><summary>{{icon checks 16}}Two steps so far{{icon down 14}}</summary><ol><li>{{icon cap 16}}Read the eight lessons of the course</li><li>{{icon search 16}}Looked at what each title has to tell a learner</li></ol></details>
<div class="sw-prose"><p>Here are the eight, in order. Each keeps the one word a learner would look for.</p><ol><li>An empty folder</li><li>What a tag does</li><li>Twenty lines of style</li><li>Words somebody</li></ol></div>
<p class="sw-loading"><span class="sw-loader sw-loader-sm" aria-hidden="true"></span>Writing the titles</p>
</article>
</div>
<form class="sw-chat-box">
<textarea class="sw-chat-field" name="message" rows="1" placeholder="Ask, or say what you want made" aria-label="Your message"></textarea>
<p class="sw-chat-held" data-sw-chat-held></p>
<div class="sw-chat-tools"><label class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-chat-add sw-tip sw-tip-start" data-sw-tip="Add a file">{{icon clip 16}}<span class="sw-sr">Add a file</span><input type="file" name="files" multiple></label><label class="sw-chat-mode"><span class="sw-sr">How it should work</span><select name="mode"><option value="quick">Quick answer</option><option value="careful" selected>Careful answer</option></select>{{icon down 14}}</label><span class="sw-chat-hint">Enter sends. Shift and Enter makes a line.</span><button class="sw-btn sw-btn-ink sw-btn-sm sw-btn-icon sw-chat-send sw-tip sw-tip-end" aria-label="Send" data-sw-tip="Send">{{icon arrow-up 16}}</button><button class="sw-btn sw-btn-ink sw-btn-sm sw-btn-icon sw-chat-stop sw-tip sw-tip-end" name="stop" value="1" aria-label="Stop writing" data-sw-tip="Stop writing">{{icon stop 16}}</button></div>
</form>
</div>
</div>
</main>
</div>
</div>
:::

- The turn being written has `aria-busy="true"`. That one attribute swaps send for stop, and tells a screen reader to wait and read the answer once, whole.
- With less motion asked for the ring stands still. The line beside it still says what is happening.
- The thread follows the answer down. Scroll up to read something and it stops following.

## On a phone

The frame's sections are a drawer, and so are the earlier chats. What is left is the thread and the box, with the chat's name over them so you know which one you are in. The button beside the name brings the earlier chats in. Press **Phone** on a frame above, or look here.

::: example grid two nocode
<div><div class="ds-a3-phone">
{{app Assistant}}
<div class="sw-app-body sw-app-fill">
<div class="sw-chat">
<nav class="sw-chat-past" aria-label="Earlier chats"><div><p class="sw-chat-when">Today</p><ul><li><a href="#top" aria-current="page">A post from the desk notes</a></li><li><a href="#top">A description for the canal video</a></li></ul></div></nav>
<div class="sw-chat-main">
<header class="sw-chat-head"><label class="sw-chat-btn sw-tip sw-tip-below sw-tip-start" data-sw-tip="Earlier chats"><input class="sw-chat-fold" type="checkbox" aria-label="Hide or show earlier chats">{{icon history}}</label><p class="sw-chat-title">A post from the desk notes</p><a class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-tip sw-tip-below sw-tip-end" href="#top" aria-label="New chat" data-sw-tip="New chat">{{icon edit 16}}</a></header>
<div class="sw-chat-thread" role="log" aria-live="polite" aria-label="The chat" tabindex="0">
<article class="sw-chat-turn sw-chat-you"><h3 class="sw-sr">You</h3><p>What did people read last week?</p></article>
<article class="sw-chat-turn"><h3 class="sw-sr">Assistant</h3><div class="sw-prose"><p>Three posts took most of the reading. The shortest one was read to the end most often, which is a reason to keep the new post short.</p></div></article>
</div>
<form class="sw-chat-box"><textarea class="sw-chat-field" name="message" rows="1" placeholder="Ask, or say what you want made" aria-label="Your message"></textarea><div class="sw-chat-tools"><label class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-chat-add sw-tip sw-tip-start" data-sw-tip="Add a file">{{icon clip 16}}<span class="sw-sr">Add a file</span><input type="file" name="files" multiple></label><label class="sw-chat-mode"><span class="sw-sr">How it should work</span><select name="mode"><option value="quick">Quick answer</option><option value="careful" selected>Careful answer</option></select>{{icon down 14}}</label><button class="sw-btn sw-btn-ink sw-btn-sm sw-btn-icon sw-chat-send sw-tip sw-tip-end" aria-label="Send" data-sw-tip="Send">{{icon arrow-up 16}}</button></div></form>
</div>
</div>
</div>
</div>
</div>
</div><p class="sw-small"><b>The thread and the box.</b> Nothing else is on the screen</p></div>
<div><div class="ds-a3-phone">
{{app Assistant}}
<div class="sw-app-body sw-app-fill">
<div class="sw-chat">
<nav class="sw-chat-past" aria-label="Earlier chats"><div><p class="sw-chat-when">Today</p><ul><li><a href="#top" aria-current="page">A post from the desk notes</a></li><li><a href="#top">A description for the canal video</a></li></ul></div><div><p class="sw-chat-when">This week</p><ul><li><a href="#top" title="Shorter titles for the lessons of the course">Shorter titles for the lessons of the course</a></li><li><a href="#top">Answers to four comments</a></li></ul></div><div><p class="sw-chat-when">Older</p><ul><li><a href="#top">Words for the membership page</a></li><li><a href="#top">A plan for December</a></li></ul></div></nav>
<div class="sw-chat-main">
<header class="sw-chat-head"><label class="sw-chat-btn sw-tip sw-tip-below sw-tip-start" data-sw-tip="Earlier chats"><input class="sw-chat-fold" type="checkbox" aria-label="Hide or show earlier chats" checked>{{icon history}}</label><p class="sw-chat-title">A post from the desk notes</p><a class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-tip sw-tip-below sw-tip-end" href="#top" aria-label="New chat" data-sw-tip="New chat">{{icon edit 16}}</a></header>
<div class="sw-chat-thread" role="log" aria-live="polite" aria-label="The chat" tabindex="0">
<article class="sw-chat-turn sw-chat-you"><h3 class="sw-sr">You</h3><p>What did people read last week?</p></article>
<article class="sw-chat-turn"><h3 class="sw-sr">Assistant</h3><div class="sw-prose"><p>Three posts took most of the reading. The shortest one was read to the end most often, which is a reason to keep the new post short.</p></div></article>
</div>
<form class="sw-chat-box"><textarea class="sw-chat-field" name="message" rows="1" placeholder="Ask, or say what you want made" aria-label="Your message"></textarea><div class="sw-chat-tools"><label class="sw-btn sw-btn-sm sw-btn-icon sw-btn-quiet sw-chat-add sw-tip sw-tip-start" data-sw-tip="Add a file">{{icon clip 16}}<span class="sw-sr">Add a file</span><input type="file" name="files" multiple></label><label class="sw-chat-mode"><span class="sw-sr">How it should work</span><select name="mode"><option value="quick">Quick answer</option><option value="careful" selected>Careful answer</option></select>{{icon down 14}}</label><button class="sw-btn sw-btn-ink sw-btn-sm sw-btn-icon sw-chat-send sw-tip sw-tip-end" aria-label="Send" data-sw-tip="Send">{{icon arrow-up 16}}</button></div></form>
</div>
</div>
</div>
</div>
</div>
</div><p class="sw-small"><b>Earlier chats, brought in.</b> A press anywhere outside the drawer sends it back</p></div>
:::

On a touch keyboard Enter makes a line and the button sends, so the line about the keys is not shown. The buttons under an answer are always there, because nothing can hover.

## What goes wrong

It is said in words, where it happened. An answer that could not be written stays in the thread as a note with one button, try again. A message that is too long is said in the box, which will not send it. Both are shown on the [chat](/components/chat/) page.

## Related

- [Chat](/components/chat/): the part, piece by piece, and what its script adds.
- [App frame](/components/app/): the frame this screen stands in.
- [Prose](/components/prose/), [Code](/components/code/), [Table](/components/table/) and [Rows](/components/rows/): what an answer is made of.
- [Loader](/components/loader/) and [Note](/components/note/): working, and wrong.
