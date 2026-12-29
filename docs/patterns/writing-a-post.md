---
title: Writing a post
summary: The screens a person writes in. A list of posts that is worked, and a page to write on with the tools above it and what is true about the post beside it.
group: Apps
order: 72
icon: pen
---

::: page "a post being written" 900
{{skip}}
{{app Posts panel}}
<main class="sw-app-body sw-app-fill" id="main">
<form class="sw-editor" id="post" action="#main" method="post">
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
<details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-editor-tool sw-tip sw-tip-below" aria-label="More blocks" data-sw-tip="More blocks">{{icon more}}</summary><div class="sw-menu-panel"><button type="submit" name="add" value="note">{{icon note}}A note</button><button type="submit" name="add" value="video">{{icon video}}A video</button><button type="submit" name="add" value="gallery">{{icon images}}A gallery</button><button type="submit" name="add" value="sound">{{icon audio}}A sound</button><button type="submit" name="add" value="file">{{icon clip}}A file</button></div></details>
<p class="sw-btns"><a class="sw-editor-tool sw-tip sw-tip-below" href="#main" aria-label="See it as a reader will" data-sw-tip="See it as a reader will">{{icon eye}}</a><button class="sw-btn sw-btn-ink sw-btn-sm" type="submit" name="do" value="send">Send it out</button></p>
</div>
<div class="sw-editor-page">
<textarea class="sw-editor-title" name="title" rows="1" aria-label="Title" placeholder="Title">Sit down before you press record</textarea>
<textarea class="sw-editor-line" name="summary" rows="1" aria-label="Summary, one line" placeholder="One line that says what this is">Ten minutes with a notebook saves an hour in the edit.</textarea>
<div class="sw-editor-block"><textarea class="sw-editor-text" name="block-1" rows="3" aria-label="Paragraph">A recording goes wrong long before the camera is on. The ones that wander were never written down, and the edit cannot put back what was not said.</textarea><details class="sw-menu sw-editor-grip" data-sw-menu><summary aria-label="Move this block">{{icon grip 16}}</summary><div class="sw-menu-panel"><button type="submit" name="up" value="1">{{icon arrow-up}}Move up</button><button type="submit" name="down" value="1">{{icon arrow-down}}Move down</button><hr><button type="submit" name="cut" value="1">{{icon trash}}Take it out</button></div></details></div>
<div class="sw-editor-block sw-h2"><textarea class="sw-editor-text" name="block-2" rows="1" aria-label="Heading">What goes on the page</textarea><details class="sw-menu sw-editor-grip" data-sw-menu><summary aria-label="Move this block">{{icon grip 16}}</summary><div class="sw-menu-panel"><button type="submit" name="up" value="2">{{icon arrow-up}}Move up</button><button type="submit" name="down" value="2">{{icon arrow-down}}Move down</button><hr><button type="submit" name="cut" value="2">{{icon trash}}Take it out</button></div></details></div>
<div class="sw-editor-block"><textarea class="sw-editor-text" name="block-3" rows="3" aria-label="Paragraph">Four lines are enough: what the video is for, the first sentence, the one thing to show, and where it stops. If a line will not come, the idea is not ready.</textarea><details class="sw-menu sw-editor-grip" data-sw-menu><summary aria-label="Move this block">{{icon grip 16}}</summary><div class="sw-menu-panel"><button type="submit" name="up" value="3">{{icon arrow-up}}Move up</button><button type="submit" name="down" value="3">{{icon arrow-down}}Move down</button><hr><button type="submit" name="cut" value="3">{{icon trash}}Take it out</button></div></details></div>
<div class="sw-editor-block" aria-current="true"><aside class="sw-note">{{icon tip}}<div><textarea class="sw-editor-text" name="block-4" rows="2" aria-label="Note">Write the first sentence out in full and read it aloud once. The rest can stay as notes.</textarea></div></aside><details class="sw-menu sw-editor-grip" data-sw-menu><summary aria-label="Move this block">{{icon grip 16}}</summary><div class="sw-menu-panel"><button type="submit" name="up" value="4">{{icon arrow-up}}Move up</button><button type="submit" name="down" value="4">{{icon arrow-down}}Move down</button><hr><button type="submit" name="cut" value="4">{{icon trash}}Take it out</button></div></details></div>
<div class="sw-editor-block"><figure class="sw-figure"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook open beside a laptop on a wooden desk" width="1600" height="1067"><figcaption><input class="sw-editor-text" type="text" name="block-5-says" aria-label="What the picture shows, for its caption" value="The page for this post. Four lines, and one of them crossed out."></figcaption></figure><details class="sw-menu sw-editor-grip" data-sw-menu><summary aria-label="Move this block">{{icon grip 16}}</summary><div class="sw-menu-panel"><button type="submit" name="up" value="5">{{icon arrow-up}}Move up</button><button type="submit" name="down" value="5">{{icon arrow-down}}Move down</button><hr><button type="submit" name="cut" value="5">{{icon trash}}Take it out</button></div></details></div>
<div class="sw-editor-block"><textarea class="sw-editor-text" name="block-6" rows="3" aria-label="Paragraph">Then close the notebook. Reading from the page sounds like reading, and the point of the ten minutes was to stop needing it.</textarea><details class="sw-menu sw-editor-grip" data-sw-menu><summary aria-label="Move this block">{{icon grip 16}}</summary><div class="sw-menu-panel"><button type="submit" name="up" value="6">{{icon arrow-up}}Move up</button><button type="submit" name="down" value="6">{{icon arrow-down}}Move down</button><hr><button type="submit" name="cut" value="6">{{icon trash}}Take it out</button></div></details></div>
<div class="sw-editor-block"><div class="sw-code sw-code-plain"><div class="sw-code-bar"><span class="sw-code-name">The four lines</span></div><pre><textarea class="sw-editor-text" name="block-7" rows="4" aria-label="Code" spellcheck="false">for:    someone about to record a first video
first:  A recording goes wrong long before the camera is on.
show:   the notebook page
stop:   when the four lines are said</textarea></pre></div><details class="sw-menu sw-editor-grip" data-sw-menu><summary aria-label="Move this block">{{icon grip 16}}</summary><div class="sw-menu-panel"><button type="submit" name="up" value="7">{{icon arrow-up}}Move up</button><button type="submit" name="down" value="7">{{icon arrow-down}}Move down</button><hr><button type="submit" name="cut" value="7">{{icon trash}}Take it out</button></div></details></div>
<div class="sw-editor-block"><details class="sw-menu" data-sw-menu><summary class="sw-btn sw-btn-quiet sw-btn-sm">{{icon plus 16}}Add a block</summary><div class="sw-menu-panel"><button type="submit" name="add" value="text">{{icon text}}Words</button><button type="submit" name="add" value="heading">{{icon heading}}A heading</button><button type="submit" name="add" value="note">{{icon note}}A note</button><button type="submit" name="add" value="picture">{{icon image}}A picture</button><button type="submit" name="add" value="video">{{icon video}}A video</button><button type="submit" name="add" value="code">{{icon code}}Code</button></div></details></div>
</div>
<div class="sw-editor-status"><span role="status">{{icon check 14}}Saved at 10:42</span><span data-sw-editor-words>149 words</span><span data-sw-editor-time>1 min to read</span></div>
</form>
</main>
</div>
<aside class="sw-app-panel" aria-label="Details">
<h2 class="sw-h3">This post</h2>
<div class="sw-field"><span class="sw-label" id="p-state">State</span><div class="sw-choice sw-choice-full" role="radiogroup" aria-labelledby="p-state"><label><input type="radio" name="state" value="draft" form="post" checked><span>Draft</span></label><label><input type="radio" name="state" value="later" form="post"><span>Scheduled</span></label><label><input type="radio" name="state" value="out" form="post"><span>Out</span></label></div><p class="sw-help">Nobody but you can read a draft.</p></div>
<div class="sw-field"><span class="sw-label" id="p-who">Who can read it</span><div class="sw-choice sw-choice-full" role="radiogroup" aria-labelledby="p-who"><label><input type="radio" name="who" value="all" form="post" checked><span>{{icon globe 16}}Everyone</span></label><label><input type="radio" name="who" value="members" form="post"><span>{{icon lock 16}}Members</span></label></div></div>
<div class="sw-field"><span class="sw-label">Cover picture</span><span class="sw-card-pic"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook open beside a laptop on a wooden desk" width="1600" height="1067"></span><p class="sw-btns"><a class="sw-btn sw-btn-sm" href="#main">{{icon images 16}}Choose another</a><button class="sw-btn sw-btn-quiet sw-btn-sm" type="submit" name="cover" value="" form="post">Take it off</button></p></div>
<div class="sw-field"><label class="sw-label" for="p-tags">Tags</label><input class="sw-input sw-input-sm" id="p-tags" name="tags" form="post" value="Recording, Notes" aria-describedby="p-tags-help"><p class="sw-help" id="p-tags-help">A comma between two tags.</p></div>
<div class="sw-field"><label class="sw-label" for="p-share">Summary when shared</label><textarea class="sw-input" id="p-share" name="share" form="post" rows="3" maxlength="160" aria-describedby="p-share-help">Ten minutes with a notebook saves an hour in the edit.</textarea><p class="sw-help" id="p-share-help">Shown where the post is passed on. 54 of 160.</p></div>
<div class="sw-field"><label class="sw-label" for="p-slug">Address</label><label class="sw-input-with">{{icon link 16}}<input class="sw-input sw-input-sm" id="p-slug" name="slug" form="post" value="sit-down-before-you-press-record" aria-describedby="p-slug-help"></label><p class="sw-help" id="p-slug-help">The end of example.com/writing/</p></div>
</aside>
</div>
:::

This is a tool, so it stands in the [app frame](/components/app/) and has no bar, no foot and no share row. The middle is the [editor](/components/editor/): the page being written, and nothing else competes with it.

## What the screen holds

1. **The tools**, in one bar that stays while the page moves under it. Each is an icon with a name, shown as a [tooltip](/components/tooltip/). The ones that are on for the words the caret is in are ink.
2. **The page**: the title as a large field with no box, one line for the summary, then the body. A block that is more than words (a note, a picture with its caption, a window of code) looks the way it will look to a reader.
3. **A handle** beside the block you are in. It opens a small menu that moves the block or takes it out.
4. **A quiet line** at the foot: that it is saved and when, how many words, how long it takes to read.
5. **The panel**: what is true about the post. Its state, who can read it, the cover, the tags, the summary used when it is passed on, and its address.
6. **One ink button**, at the end of the tools. It says what happens next, so it changes with the state: "Send it out" for a draft, "Schedule" once a day is set.

## With nothing else on the screen

Fold the sections and put the panel away, and what is left is the page and its tools. Both buttons are in the frame's own bar, so everything comes back with one press.

::: example flush nocode
<div class="ds-a2-app" id="writing-alone">
<div class="sw-app">
<aside class="sw-app-side" aria-label="Sections">
<div class="sw-app-brand"><a class="sw-mark sw-mark-sm" href="#writing-alone" aria-label="Studio, overview"><span class="sw-mark-tile">S</span><span class="sw-mark-word">studio</span></a></div>
<nav class="sw-app-nav" aria-label="Studio"><div><ul><li><a href="#writing-alone">{{icon gauge}}<span class="sw-app-word">Overview</span></a></li><li><a href="#writing-alone">{{icon ai}}<span class="sw-app-word">Assistant</span></a></li></ul></div><div><p class="sw-app-label">Content</p><ul><li><a href="#writing-alone" aria-current="page">{{icon pen}}<span class="sw-app-word">Posts</span><span class="sw-count">2</span></a></li><li><a href="#writing-alone">{{icon play}}<span class="sw-app-word">Videos</span></a></li><li><a href="#writing-alone">{{icon cap}}<span class="sw-app-word">Courses</span></a></li><li><a href="#writing-alone">{{icon images}}<span class="sw-app-word">Library</span></a></li></ul></div><div><p class="sw-app-label">People</p><ul><li><a href="#writing-alone">{{icon users}}<span class="sw-app-word">Members</span></a></li><li><a href="#writing-alone">{{icon talk}}<span class="sw-app-word">Comments</span><span class="sw-count">4</span></a></li></ul></div><div><p class="sw-app-label">Site</p><ul><li><a href="#writing-alone">{{icon palette}}<span class="sw-app-word">Design</span></a></li><li><a href="#writing-alone">{{icon sliders}}<span class="sw-app-word">Settings</span></a></li></ul></div></nav>
<div class="sw-app-foot"><a class="sw-link" href="#writing-alone">{{icon external 16}} See the site</a></div>
</aside>
<div class="sw-app-main">
<header class="sw-app-top"><label class="sw-app-btn"><input class="sw-app-fold" type="checkbox" aria-label="Fold or show the sections" checked>{{icon panel}}</label><div class="sw-app-where"><strong>Posts</strong></div><div class="sw-app-tools"><label class="sw-app-btn"><input class="sw-app-hide" type="checkbox" aria-label="Hide or show the details" checked>{{icon rail}}</label><details class="sw-menu sw-menu-end" data-sw-menu><summary aria-label="Your account"><span class="sw-face sw-face-sm" aria-hidden="true">A</span></summary><div class="sw-menu-panel"><a href="#writing-alone">{{icon account}}Your page</a><a href="#writing-alone">{{icon sliders}}Settings</a><a href="#writing-alone">{{icon leave}}Sign out</a></div></details></div></header>
<div class="sw-app-body sw-app-fill">
<form class="sw-editor" id="alone" action="#main" method="post">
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
<details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-editor-tool sw-tip sw-tip-below" aria-label="More blocks" data-sw-tip="More blocks">{{icon more}}</summary><div class="sw-menu-panel"><button type="submit" name="add" value="note">{{icon note}}A note</button><button type="submit" name="add" value="video">{{icon video}}A video</button><button type="submit" name="add" value="gallery">{{icon images}}A gallery</button><button type="submit" name="add" value="sound">{{icon audio}}A sound</button><button type="submit" name="add" value="file">{{icon clip}}A file</button></div></details>
<p class="sw-btns"><a class="sw-editor-tool sw-tip sw-tip-below" href="#main" aria-label="See it as a reader will" data-sw-tip="See it as a reader will">{{icon eye}}</a><button class="sw-btn sw-btn-ink sw-btn-sm" type="submit" name="do" value="later">Schedule</button></p>
</div>
<div class="sw-editor-page">
<textarea class="sw-editor-title" name="title" rows="1" aria-label="Title" placeholder="Title">Sit down before you press record</textarea>
<textarea class="sw-editor-line" name="summary" rows="1" aria-label="Summary, one line" placeholder="One line that says what this is">Ten minutes with a notebook saves an hour in the edit.</textarea>
<div class="sw-editor-block"><textarea class="sw-editor-text" name="block-1" rows="3" aria-label="Paragraph">A recording goes wrong long before the camera is on. The ones that wander were never written down, and the edit cannot put back what was not said.</textarea><details class="sw-menu sw-editor-grip" data-sw-menu><summary aria-label="Move this block">{{icon grip 16}}</summary><div class="sw-menu-panel"><button type="submit" name="up" value="1">{{icon arrow-up}}Move up</button><button type="submit" name="down" value="1">{{icon arrow-down}}Move down</button><hr><button type="submit" name="cut" value="1">{{icon trash}}Take it out</button></div></details></div>
<div class="sw-editor-block sw-h2"><textarea class="sw-editor-text" name="block-2" rows="1" aria-label="Heading">What goes on the page</textarea><details class="sw-menu sw-editor-grip" data-sw-menu><summary aria-label="Move this block">{{icon grip 16}}</summary><div class="sw-menu-panel"><button type="submit" name="up" value="2">{{icon arrow-up}}Move up</button><button type="submit" name="down" value="2">{{icon arrow-down}}Move down</button><hr><button type="submit" name="cut" value="2">{{icon trash}}Take it out</button></div></details></div>
<div class="sw-editor-block"><textarea class="sw-editor-text" name="block-3" rows="3" aria-label="Paragraph">Four lines are enough: what the video is for, the first sentence, the one thing to show, and where it stops. If a line will not come, the idea is not ready.</textarea><details class="sw-menu sw-editor-grip" data-sw-menu><summary aria-label="Move this block">{{icon grip 16}}</summary><div class="sw-menu-panel"><button type="submit" name="up" value="3">{{icon arrow-up}}Move up</button><button type="submit" name="down" value="3">{{icon arrow-down}}Move down</button><hr><button type="submit" name="cut" value="3">{{icon trash}}Take it out</button></div></details></div>
<div class="sw-editor-block" aria-current="true"><aside class="sw-note">{{icon tip}}<div><textarea class="sw-editor-text" name="block-4" rows="2" aria-label="Note">Write the first sentence out in full and read it aloud once. The rest can stay as notes.</textarea></div></aside><details class="sw-menu sw-editor-grip" data-sw-menu><summary aria-label="Move this block">{{icon grip 16}}</summary><div class="sw-menu-panel"><button type="submit" name="up" value="4">{{icon arrow-up}}Move up</button><button type="submit" name="down" value="4">{{icon arrow-down}}Move down</button><hr><button type="submit" name="cut" value="4">{{icon trash}}Take it out</button></div></details></div>
<div class="sw-editor-block"><textarea class="sw-editor-text" name="block-5" rows="3" aria-label="Paragraph">Then close the notebook. Reading from the page sounds like reading, and the point of the ten minutes was to stop needing it.</textarea><details class="sw-menu sw-editor-grip" data-sw-menu><summary aria-label="Move this block">{{icon grip 16}}</summary><div class="sw-menu-panel"><button type="submit" name="up" value="5">{{icon arrow-up}}Move up</button><button type="submit" name="down" value="5">{{icon arrow-down}}Move down</button><hr><button type="submit" name="cut" value="5">{{icon trash}}Take it out</button></div></details></div>
<div class="sw-editor-block"><details class="sw-menu" data-sw-menu><summary class="sw-btn sw-btn-quiet sw-btn-sm">{{icon plus 16}}Add a block</summary><div class="sw-menu-panel"><button type="submit" name="add" value="text">{{icon text}}Words</button><button type="submit" name="add" value="heading">{{icon heading}}A heading</button><button type="submit" name="add" value="note">{{icon note}}A note</button><button type="submit" name="add" value="picture">{{icon image}}A picture</button><button type="submit" name="add" value="video">{{icon video}}A video</button><button type="submit" name="add" value="code">{{icon code}}Code</button></div></details></div>
</div>
<div class="sw-editor-status"><span role="status">{{icon check 14}}Saved at 10:42</span><span data-sw-editor-words>106 words</span><span data-sw-editor-time>1 min to read</span></div>
</form>
</div>
</div>
<aside class="sw-app-panel" aria-label="Details">
<h2 class="sw-h3">This post</h2>
<div class="sw-field"><span class="sw-label" id="a-state">State</span><div class="sw-choice sw-choice-full" role="radiogroup" aria-labelledby="a-state"><label><input type="radio" name="state" value="draft" form="alone"><span>Draft</span></label><label><input type="radio" name="state" value="later" form="alone" checked><span>Scheduled</span></label><label><input type="radio" name="state" value="out" form="alone"><span>Out</span></label></div><input class="sw-input sw-input-sm" type="datetime-local" name="when" form="alone" value="2026-11-14T09:00" aria-label="The day and the hour it goes out"><p class="sw-help">It goes out by itself at that hour.</p></div>
<div class="sw-field"><span class="sw-label" id="a-who">Who can read it</span><div class="sw-choice sw-choice-full" role="radiogroup" aria-labelledby="a-who"><label><input type="radio" name="who" value="all" form="alone" checked><span>{{icon globe 16}}Everyone</span></label><label><input type="radio" name="who" value="members" form="alone"><span>{{icon lock 16}}Members</span></label></div></div>
<div class="sw-field"><span class="sw-label">Cover picture</span><span class="sw-card-pic"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook open beside a laptop on a wooden desk" width="1600" height="1067"></span><p class="sw-btns"><a class="sw-btn sw-btn-sm" href="#main">{{icon images 16}}Choose another</a><button class="sw-btn sw-btn-quiet sw-btn-sm" type="submit" name="cover" value="" form="alone">Take it off</button></p></div>
<div class="sw-field"><label class="sw-label" for="a-tags">Tags</label><input class="sw-input sw-input-sm" id="a-tags" name="tags" form="alone" value="Recording, Notes" aria-describedby="a-tags-help"><p class="sw-help" id="a-tags-help">A comma between two tags.</p></div>
<div class="sw-field"><label class="sw-label" for="a-share">Summary when shared</label><textarea class="sw-input" id="a-share" name="share" form="alone" rows="3" maxlength="160" aria-describedby="a-share-help">Ten minutes with a notebook saves an hour in the edit.</textarea><p class="sw-help" id="a-share-help">Shown where the post is passed on. 54 of 160.</p></div>
<div class="sw-field"><label class="sw-label" for="a-slug">Address</label><label class="sw-input-with">{{icon link 16}}<input class="sw-input sw-input-sm" id="a-slug" name="slug" form="alone" value="sit-down-before-you-press-record" aria-describedby="a-slug-help"></label><p class="sw-help" id="a-slug-help">The end of example.com/writing/</p></div>
</aside>
</div>
</div>
:::

Here a day is set, so the button says "Schedule".

## All posts

The list that is worked. The newest draft leads: it is first in the list and already in the panel, because it is the likeliest thing to open. Every post is one row: its title, when it changed and how long it reads, its state at the end, and a menu.

::: page "all posts" 900
{{skip}}
{{app Posts panel}}
<main class="sw-app-body" id="main">
<div class="sw-app-head"><div><h1>Posts</h1><p>Five out, one waiting for its day, two not finished.</p></div><p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#main">{{icon plus 16}}New post</a></p></div>
<div class="sw-stack sw-stack-3">
<nav class="sw-tabs sw-tabs-run" aria-label="Posts by state"><a href="#main" aria-current="page">All<span class="sw-count">8</span></a><a href="#main">Drafts<span class="sw-count">2</span></a><a href="#main">Scheduled<span class="sw-count">1</span></a><a href="#main">Out<span class="sw-count">5</span></a></nav>
<ul class="sw-rows">
<li class="sw-row" aria-current="true"><div class="sw-row-text"><a class="sw-row-name" href="#main">Sit down before you press record</a><span class="sw-row-line">Changed today at 10:42. Reads in 1 min.</span></div><span class="sw-tag">Draft</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-quiet sw-btn-icon sw-btn-sm" aria-label="More for Sit down before you press record">{{icon more}}</summary><div class="sw-menu-panel"><a href="#main">{{icon edit}}Edit</a><a href="#main">{{icon eye}}See it as a reader will</a><a href="#main">{{icon copy}}Make a copy</a><hr><button type="button">{{icon trash}}Delete</button></div></details></li>
<li class="sw-row"><div class="sw-row-text"><a class="sw-row-name" href="#main">One stylesheet, twenty lines</a><span class="sw-row-line">Changed yesterday. Reads in 4 min.</span></div><span class="sw-tag">Draft</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-quiet sw-btn-icon sw-btn-sm" aria-label="More for One stylesheet, twenty lines">{{icon more}}</summary><div class="sw-menu-panel"><a href="#main">{{icon edit}}Edit</a><a href="#main">{{icon eye}}See it as a reader will</a><a href="#main">{{icon copy}}Make a copy</a><hr><button type="button">{{icon trash}}Delete</button></div></details></li>
<li class="sw-row"><div class="sw-row-text"><a class="sw-row-name" href="#main">The cheapest light that works</a><span class="sw-row-line">Changed 9 Nov. Reads in 6 min.</span></div><span class="sw-tag">{{icon clock}}14 Nov, 09:00</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-quiet sw-btn-icon sw-btn-sm" aria-label="More for The cheapest light that works">{{icon more}}</summary><div class="sw-menu-panel"><a href="#main">{{icon edit}}Edit</a><a href="#main">{{icon eye}}See it as a reader will</a><a href="#main">{{icon copy}}Make a copy</a><hr><button type="button">{{icon trash}}Delete</button></div></details></li>
<li class="sw-row"><div class="sw-row-text"><a class="sw-row-name" href="#main">A desk that fits in a bag</a><span class="sw-row-line">Changed 10 Nov. Reads in 8 min.</span></div><span class="sw-tag sw-tag-line">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-quiet sw-btn-icon sw-btn-sm" aria-label="More for A desk that fits in a bag">{{icon more}}</summary><div class="sw-menu-panel"><a href="#main">{{icon edit}}Edit</a><a href="#main">{{icon external}}See it</a><a href="#main">{{icon copy}}Make a copy</a><hr><button type="button">{{icon trash}}Delete</button></div></details></li>
<li class="sw-row"><div class="sw-row-text"><a class="sw-row-name" href="#main">What the move cost</a><span class="sw-row-line">Changed 3 Nov. Reads in 5 min.</span></div><span class="sw-tag sw-tag-line">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-quiet sw-btn-icon sw-btn-sm" aria-label="More for What the move cost">{{icon more}}</summary><div class="sw-menu-panel"><a href="#main">{{icon edit}}Edit</a><a href="#main">{{icon external}}See it</a><a href="#main">{{icon copy}}Make a copy</a><hr><button type="button">{{icon trash}}Delete</button></div></details></li>
<li class="sw-row"><div class="sw-row-text"><a class="sw-row-name" href="#main">A week by the canal</a><span class="sw-row-line">Changed 20 Oct. Reads in 7 min.</span></div><span class="sw-tag sw-tag-line">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-quiet sw-btn-icon sw-btn-sm" aria-label="More for A week by the canal">{{icon more}}</summary><div class="sw-menu-panel"><a href="#main">{{icon edit}}Edit</a><a href="#main">{{icon external}}See it</a><a href="#main">{{icon copy}}Make a copy</a><hr><button type="button">{{icon trash}}Delete</button></div></details></li>
<li class="sw-row"><div class="sw-row-text"><a class="sw-row-name" href="#main">Coffee before code</a><span class="sw-row-line">Changed 2 Oct. Reads in 3 min.</span></div><span class="sw-tag sw-tag-line">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-quiet sw-btn-icon sw-btn-sm" aria-label="More for Coffee before code">{{icon more}}</summary><div class="sw-menu-panel"><a href="#main">{{icon edit}}Edit</a><a href="#main">{{icon external}}See it</a><a href="#main">{{icon copy}}Make a copy</a><hr><button type="button">{{icon trash}}Delete</button></div></details></li>
<li class="sw-row"><div class="sw-row-text"><a class="sw-row-name" href="#main">Eleven viewings and one question</a><span class="sw-row-line">Changed 18 Sep. Reads in 6 min.</span></div><span class="sw-tag sw-tag-line">Out</span><details class="sw-menu sw-menu-end" data-sw-menu><summary class="sw-btn sw-btn-quiet sw-btn-icon sw-btn-sm" aria-label="More for Eleven viewings and one question">{{icon more}}</summary><div class="sw-menu-panel"><a href="#main">{{icon edit}}Edit</a><a href="#main">{{icon external}}See it</a><a href="#main">{{icon copy}}Make a copy</a><hr><button type="button">{{icon trash}}Delete</button></div></details></li>
</ul>
</div>
</main>
</div>
<aside class="sw-app-panel" aria-label="Details">
<p class="sw-small">Where you stopped</p>
<span class="sw-card-pic"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook open beside a laptop on a wooden desk" width="1600" height="1067"></span>
<div class="sw-stack sw-stack-1"><h2 class="sw-h3">Sit down before you press record</h2><p class="sw-quiet">Ten minutes with a notebook saves an hour in the edit.</p></div>
<dl class="sw-facts">
<div><dt>State</dt><dd>Draft</dd></div>
<div><dt>Changed</dt><dd>Today, 10:42</dd></div>
<div><dt>Words</dt><dd>149</dd></div>
<div><dt>Reads in</dt><dd>1 min</dd></div>
<div><dt>Who can read it</dt><dd>Everyone</dd></div>
</dl>
<p class="sw-btns"><a class="sw-btn" href="#main">{{icon pen 16}}Carry on</a><a class="sw-btn sw-btn-quiet" href="#main">{{icon eye 16}}See it</a></p>
</aside>
</div>
:::

1. **A title row**: the word "Posts", one line that counts them, and the one ink button, "New post".
2. **[Tabs](/components/tabs/)** for all, drafts, scheduled and out, each with its count.
3. **[Rows](/components/rows/)**, drafts first. A state is a [tag](/components/tag/) and a word, never a colour: a draft is the plain tag, a scheduled post carries its day and hour, and a post that is out has the outlined one.
4. **A [menu](/components/menu/) on each row**, with the one thing that cannot be undone after a hairline.
5. **The panel** holds the post that is picked. On arriving that is the newest draft, with a soft button that goes straight back into it.

## With no posts yet

One line that says what will be here, and the ink button moves into it.

::: example column
<div class="sw-app-head"><div><h1>Posts</h1><p>Nothing written yet.</p></div></div>
<div class="sw-empty">
<span class="sw-tile">{{icon pen}}</span>
<p class="sw-empty-title">Your posts will be listed here</p>
<p class="sw-empty-line">A post is a title, a few paragraphs and a picture if you have one. It stays a draft until you send it out.</p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#with-no-posts-yet">{{icon plus 16}}Write the first one</a></p>
</div>
:::

## Rules

::: do
<p class="sw-btns"><button class="sw-btn sw-btn-ink sw-btn-sm" type="button">Send it out</button></p>
---
One ink button, and it says what will happen: "Send it out", or "Schedule" once a day is set.
:::

::: dont
<p class="sw-btns"><button class="sw-btn sw-btn-ink sw-btn-sm" type="button">Save</button><button class="sw-btn sw-btn-ink sw-btn-sm" type="button">Update</button><button class="sw-btn sw-btn-ink sw-btn-sm" type="button">Submit</button></p>
---
Three ink buttons, and none of them says where the post goes. Saving is not a button at all: the line at the foot says it is done.
:::

- The panel is about the post. The tools are about the words. Nothing that formats a word goes in the panel, and nothing about the post goes in the bar of tools.
- A state is said in words. There is no green for out and no orange for a draft.
- The list and the page are two screens. Do not open the editor in a window over the list.

## On a phone

The sections and the panel become drawers, opened by the same two buttons. The tools stay on one line that scrolls sideways inside itself, with the menu of blocks and the ink button fixed at its end. The page keeps its whole width, and a block's handle stands in the margin.

## Related

[Editor](/components/editor/) is the part. [App frame](/components/app/) is what it stands in. [A media library](/patterns/media-library/) is where the cover picture is chosen.
