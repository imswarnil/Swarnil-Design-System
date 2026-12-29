---
title: Principles
summary: Nine rules. Every other page in this system is one of these applied to something.
order: 20
icon: scale
---

Each rule is shown beside the thing it rules out. When two pull against each other, the earlier one wins.

## 1. Black, white and grey

There is no accent colour. What matters is said with weight, size and space, so a photograph is always the most colourful thing on the page.

::: do
<div class="sw-stack sw-stack-3" style="width:100%"><nav class="sw-tabs" aria-label="Example"><a href="#1-black-white-and-grey" aria-current="page">Writing</a><a href="#1-black-white-and-grey">Videos</a><a href="#1-black-white-and-grey">Courses</a></nav><div class="sw-prose"><p>The numbers are in <a href="#1-black-white-and-grey">the first month, in receipts</a>.</p></div><p class="sw-error">{{icon warn 16}}That link has expired. Ask for a new one.</p></div>
---
Where you are is a soft ground and a heavier word. A link is underlined. An error is a mark and a sentence. See [Colour](/foundations/colour/).
:::
::: dont
<div style="display:grid;gap:.75rem;width:100%;font-size:.9375rem"><p style="display:flex;gap:1rem"><span style="padding:.25rem .75rem;border-radius:99px;background:#ffe066;font-weight:600">Writing</span><span style="padding:.25rem 0">Videos</span><span style="padding:.25rem 0">Courses</span></p><p>The numbers are in <span style="color:#1c7ed6">the first month, in receipts</span>.</p><p style="color:#e03131;font-size:.8125rem;font-weight:600">That link has expired. Ask for a new one.</p></div>
---
A highlight, a blue and a red. Three colours that are not the photograph, and a page with one soon has five.
:::

## 2. One typeface, and it is the reader's

Words are set in the face the reader's machine already has. Nothing is downloaded, so a page is readable the moment it arrives.

::: do
<div style="width:100%"><p class="sw-h2">What the move actually cost</p><p class="sw-small">Set in the face your machine already has</p></div>
---
At home on whatever it is read on, and there on the first paint. See [Typography](/foundations/typography/).
:::
::: dont
<div style="width:100%"><p style="font:italic 700 1.5rem/1.2 Georgia,'Times New Roman',serif">What the move actually cost</p><p class="sw-small">A face chosen to be noticed</p></div>
---
A face picked to stand out. It is fetched before the first word can be read, and the line jumps when it lands.
:::

## 3. Rows before boxes

A list is rows with a hairline between them. A ground is drawn only where a thing must stand apart from the page: a note, a field, a menu that floats.

::: do
<ul class="sw-rows" style="width:100%"><li><a class="sw-row" href="#3-rows-before-boxes"><span><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">Eleven viewings and one question.</span></span></a></li><li><a class="sw-row" href="#3-rows-before-boxes"><span><span class="sw-row-name">The first month, in receipts</span><span class="sw-row-line">What it cost, added up.</span></span></a></li></ul>
---
Rows, a hairline, and the soft ground when one answers.
:::
::: dont
<div style="display:grid;gap:.5rem;width:100%"><div style="border:1px solid var(--sw-line);border-radius:.875rem;padding:.75rem 1rem;box-shadow:0 .25rem .75rem rgb(0 0 0/.08)"><b>A flat in two weeks</b></div><div style="border:1px solid var(--sw-line);border-radius:.875rem;padding:.75rem 1rem;box-shadow:0 .25rem .75rem rgb(0 0 0/.08)"><b>The first month, in receipts</b></div></div>
---
A box and a shadow round each item. The boxes become the loudest thing in the list.
:::

## 4. Every kind of page has its own shape

A post, a video, a short, a letter, a trip and a resume are not the same thing, so they are not laid out the same way.

::: do
{{art shapes-own}}
---
They share a look, never a template. See [Page shapes](/patterns/page-shapes/).
:::
::: dont
{{art shapes-same}}
---
Every kind of page poured into the layout of a post, because that layout was already there.
:::

## 5. A page is its text, a gap and a sidebar

Nothing empty sits between the words and what is beside them. A page without a sidebar is centred on its measure.

::: do
{{art split-tight}}
---
The pair is cut to exactly its text, a gap and the sidebar, and centred. See [Layout](/foundations/layout/).
:::
::: dont
{{art split-hole}}
---
The text at one edge of a wide page and the sidebar at the other. It looks unfinished because it is.
:::

## 6. An icon says what a thing is

A play mark on a video, a pen on a post, a lock on a lesson for members. An icon is information set beside the word for it.

::: do
<ul class="sw-rows" style="width:100%"><li><a class="sw-row" href="#6-an-icon-says-what-a-thing-is"><span class="sw-tile">{{icon play}}</span><span><span class="sw-row-name">Coffee before code</span><span class="sw-row-line">Video · 9 min</span></span></a></li><li><a class="sw-row" href="#6-an-icon-says-what-a-thing-is"><span class="sw-tile">{{icon pen}}</span><span><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">Writing · 6 min</span></span></a></li></ul>
---
Two kinds of thing, and you know which is which before you read a title. See [Icons](/foundations/icons/).
:::
::: dont
<ul style="display:grid;gap:.625rem;width:100%"><li class="sw-ui sw-cluster">{{icon zap}}One stylesheet, nothing to install</li><li class="sw-ui sw-cluster">{{icon star}}Light and dark from the same greys</li><li class="sw-ui sw-cluster">{{icon wand}}Every page also as Markdown</li></ul>
---
A drawing in front of each line to make the list look finished. None of the three says anything the words did not.
:::

## 7. Pictures are left alone

Nothing is laid over a photograph unless that is the point of the block, and then the words are white on a darkened frame.

::: do
<figure style="display:grid;gap:.5rem;width:100%"><img src="/assets/photos/santorini.jpg" alt="White houses and a windmill on a hillside above the sea" width="1600" height="990" class="sw-round" style="aspect-ratio:16/9;object-fit:cover;width:100%" loading="lazy"><figcaption class="sw-small">Day three. The windmill is a house now.</figcaption></figure>
---
The photograph whole, and what you want to say about it underneath. See [Pictures](/foundations/pictures/).
:::
::: dont
<div style="position:relative;width:10rem;margin-inline:auto"><img src="/assets/photos/santorini.jpg" alt="The same hillside, cut to a circle with a label over it" width="1600" height="990" style="aspect-ratio:1;object-fit:cover;width:100%;border-radius:50%" loading="lazy"><span style="position:absolute;left:0;top:1.5rem;padding:.375rem .75rem;border-radius:.5rem;background:var(--sw-bg);font-size:.8125rem;font-weight:600">Day three</span></div>
---
A circle mask and a plate. Most of the picture is thrown away, and part of what is left is covered.
:::

## 8. Motion is small, and it can be turned off

Things answer in a sixth of a second and arrive in a quarter. Nothing loops unless it is showing you something that loops.

::: example column replay nocode
<ul class="sw-rows sw-stagger" style="width:min(100%,26rem);margin-inline:auto"><li class="sw-in-rise"><a class="sw-row" href="#8-motion-is-small-and-it-can-be-turned-off"><span><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">Writing · 6 min</span></span></a></li><li class="sw-in-rise"><a class="sw-row" href="#8-motion-is-small-and-it-can-be-turned-off"><span><span class="sw-row-name">Coffee before code</span><span class="sw-row-line">Video · 9 min</span></span></a></li><li class="sw-in-rise"><a class="sw-row" href="#8-motion-is-small-and-it-can-be-turned-off"><span><span class="sw-row-name">The first month, in receipts</span><span class="sw-row-line">Writing · 4 min</span></span></a></li></ul>
:::

::: track 400
A press answers | 0 | 160
A row arrives | 0 | 240
:::

That is all of it: press **Replay**, and put the pointer on a row. A reader who asks their machine for less motion gets none, and the page is still whole. See [Motion](/motion/).

## 9. The same on video

A lower third, an end screen and a thumbnail use these greys, this face and this mark.

::: example two nocode
<div><div class="ds-onpage"><span class="sw-mark"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span><p class="sw-byline"><a href="#9-the-same-on-video"><span class="sw-face sw-face-sm"><img src="/assets/owner/me.jpg" alt="" width="480" height="480" loading="lazy"></span><b>Swarnil</b></a><span>imswarnil.com</span></p></div><p class="sw-small"><b>On a page.</b> The mark, and the line that says who wrote it</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div></div><p class="sw-small"><b>In a video.</b> The same square and the same face, saying who is talking</p></div>
:::

A frame from a video and a page from the site should look like one person made both. See [On video](/video/).

## And one about adding things

Before anything new goes in, a part or a token or a variant, try the page without it. Most of the time the page is better. When it is not, the new thing has earned its place, and it gets a page here.
