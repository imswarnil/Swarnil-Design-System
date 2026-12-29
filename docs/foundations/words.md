---
title: Words
summary: Plain, specific and lower-key. One person telling another what they know.
group: The rules
order: 80
icon: text
---

A page in this system is one person telling another what they know. Not a company addressing a market. Every part speaks in that voice.

::: example column left nocode
<div class="sw-stack sw-stack-4" style="width:min(100%,22rem)">
<p class="sw-h3">What the move actually cost</p>
<p class="sw-btns"><button class="sw-btn sw-btn-ink" type="button">Copy link</button><button class="sw-btn" type="button">Watch on YouTube</button></p>
<p class="sw-msg" role="status">{{icon check}}Done. You are on the list.</p>
<p class="sw-error">{{icon warn 16}}That link has expired. Ask for a new one.</p>
</div>
:::

A title, two buttons, what the page says back, and an error. Nothing in capitals, nothing announced, nothing a person would not say.

## The voice

It comes down to three things.

**Specific.** A number, a name, a day. The detail is what makes a sentence worth reading, and it is the first thing a careless writer leaves out.

::: do
<div style="max-width:19rem"><p class="sw-h3">A flat in two weeks</p><p class="sw-ui sw-quiet">Eleven viewings, one question that should have been asked at the first, and a lease signed on day thirteen.</p></div>
---
Three facts. You know what the post holds.
:::
::: dont
<div style="max-width:19rem"><p class="sw-h3">A flat in two weeks</p><p class="sw-ui sw-quiet">Finding an apartment in a new city can be a challenging but rewarding experience.</p></div>
---
True of every flat anyone ever found. It could sit under any title.
:::

**Lower-key.** Say what a thing is and stop. Nothing here is being sold, so nothing needs to sound exciting.

::: do
<div style="max-width:19rem"><p class="sw-h2">As simple as it can be</p><p class="sw-lead">One stylesheet. Nothing to install.</p></div>
---
What it is, and then a full stop.
:::
::: dont
<div style="max-width:19rem"><p class="sw-h2">As simple as it can be</p><p class="sw-lead">A powerful, robust toolkit that lets you effortlessly unlock stunning results.</p></div>
---
Praise from the person selling. There is not one fact in it.
:::

**A person talking.** "I" and "you", short sentences, the word you would use out loud. If you would not say it to someone across a table, rewrite it until you would.

::: do
<div class="sw-prose" style="max-width:19rem"><p>Here is what the move cost, line by line.</p></div>
---
Said the way you would say it.
:::
::: dont
<div class="sw-prose" style="max-width:19rem"><p>In this article, we will delve into the various expenses associated with relocation.</p></div>
---
Nobody has ever said this aloud to another person.
:::

## Sentence case

Everything is in sentence case: a capital on the first word and on names, and nowhere else. That goes for titles, headings, buttons, labels and the links in the bar.

::: do
<button class="sw-btn sw-btn-ink" type="button">Read the first chapter</button>
---
One capital, at the start.
:::
::: dont
<p class="sw-btns"><button class="sw-btn sw-btn-ink" type="button">Read The First Chapter</button><button class="sw-btn" type="button">READ MORE</button><button class="sw-btn" type="button">read more</button></p>
---
A capital on every word, all capitals, or none at all.
:::

Nothing is set in capitals to make it louder. Weight and size do that. See [Typography](/foundations/typography/).

## Words that are never used

These add nothing and are on every page written in a hurry. They are not used anywhere in the system, in a page or in an example.

| Not this | Because |
| --- | --- |
| seamless, effortless | Nothing is, and the reader knows it |
| powerful, robust, stunning | Praise from the person selling is not information |
| elevate, unlock, leverage | Say what actually happens: "makes it faster", "lets you" |
| delve, dive in, explore | Just start |
| crafted, curated | It was made, or it was chosen |
| journey | Unless somebody travelled |

Sentences that only announce the next sentence go too.

::: dont
In today's fast-paced world. It's worth noting that. Let's take a closer look. At the end of the day. Without further ado.
:::

## Two words that are fixed

- It is a **video**. Never a "film".
- It is a **Resume**, with a capital where a title needs one and no accents anywhere.

## The names of things

The system has its own short names, and using them everywhere means a person and a tool mean the same thing by the same word.

::: anatomy
<div class="sw-stack" style="width:min(100%,34rem)">
<div class="sw-cluster sw-between ds-said-bar"><span class="sw-mark"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span><span class="sw-cluster sw-cluster-4 sw-ui"><b class="sw-strong">Writing</b><span class="sw-quiet">Videos</span><span class="sw-quiet">Courses</span></span></div>
<div class="ds-said-split">
<div class="sw-stack sw-stack-4">
<ul class="sw-rows"><li><a class="sw-row" href="#the-names-of-things"><span class="sw-tile">{{icon pen}}</span><span><span class="sw-row-name">A flat in two weeks</span><span class="sw-row-line">Writing · 6 min</span></span></a></li><li><a class="sw-row" href="#the-names-of-things"><span class="sw-tile">{{icon play}}</span><span><span class="sw-row-name">Coffee before code</span><span class="sw-row-line">Video · 9 min</span></span></a></li></ul>
<aside class="sw-note sw-note-soft"><div><p><strong>Members only</strong></p><p>The last two lessons need an account.</p></div></aside>
</div>
<aside class="ds-said-rail"><a class="sw-card" href="#the-names-of-things"><span class="sw-card-pic"><img src="/assets/photos/canal-evening.jpg" alt="A canal between two rows of old houses at dusk" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">The canal at six</span><span class="sw-card-notes">Video · 9 min</span></span></a></aside>
</div>
</div>
---
.ds-said-bar | The bar | The strip across the top with the mark and the links. Not "navbar" or "header" | top
.sw-mark | The mark | The letter on its square, and the name. Not "logo" | left
.sw-row | A row | One line of a list. Not "list item" or "cell" | top
.sw-tile | A tile | The small square that holds an icon. Not "badge" | left
.sw-note | A note | A paragraph set apart from the text. Not "callout", "alert" or "banner" | left
.ds-said-rail | The rail | The column beside the text. To a reader it may be called a sidebar | top
.sw-card | A card | A picture with its words under it. Not "box" or "panel" | right
:::

| Say | Meaning | Not |
| --- | --- | --- |
| The bar | The strip across the top with the mark and the links | Navbar, header |
| The rail | The column beside the text | Aside, sidebar. To a reader it may be called a sidebar |
| A row | One line of a list | List item, cell |
| A card | A picture with its words under it | Box, panel |
| A tile | The small square that holds an icon | Badge, icon box |
| A note | A paragraph set apart from the text | Callout, alert, banner |
| A fold | A question with its answer underneath | Accordion |
| The mark | The letter on its square, and the name | Logo |
| The page | The colour everything sits on | Background |
| Ink | The colour of the words | Foreground, primary |

## How each thing is written

### A title

Says what the page is about, in the words a reader would search for. It can be a plain statement. It does not need to be clever.

::: do
<p class="sw-h2" style="max-width:17rem">What the move actually cost</p>
---
What is on the page, in the words you would search for.
:::
::: dont
<div style="max-width:17rem"><p class="sw-h2">My thoughts on moving</p><p class="sw-h2 sw-quiet">The ultimate guide to relocation</p></div>
---
One says nothing about what is inside. The other promises more than any page holds.
:::

### A button

A verb, and what it acts on if that is not obvious. Two or three words. No full stop.

::: do
<p class="sw-btns"><button class="sw-btn sw-btn-ink" type="button">Send</button><button class="sw-btn" type="button">{{icon copy}}Copy link</button><button class="sw-btn" type="button">{{brand youtube}}Watch on YouTube</button></p>
---
Each says what will happen when it is pressed.
:::
::: dont
<p class="sw-btns"><button class="sw-btn sw-btn-ink" type="button">Submit</button><button class="sw-btn" type="button">Click here</button><button class="sw-btn" type="button">OK</button><button class="sw-btn" type="button">Learn more</button></p>
---
Four buttons, and not one says what it does.
:::

### A link

Says where it goes. The words of the link should make sense read on their own, because that is how a screen reader lists them.

::: do
<div class="sw-prose" style="max-width:18rem"><p>The numbers are in <a href="#a-link">the first month, in receipts</a>.</p></div>
---
The link is the name of the place.
:::
::: dont
<div class="sw-prose" style="max-width:18rem"><p>To see the numbers, click <a href="#a-link">here</a>.</p></div>
---
In a list of this page's links, this one is called "here".
:::

### A label

The name of what goes in a field: a noun, no colon. It sits above the field and stays there. A placeholder is not a label, because it vanishes the moment someone starts typing.

::: do
<div class="sw-field" style="width:min(100%,17rem)"><label class="sw-label" for="w-name">Your name</label><input class="sw-input" id="w-name" type="text" autocomplete="off"></div>
---
A noun above the field.
:::
::: dont
<div class="sw-field" style="width:min(100%,17rem)"><label class="sw-label" for="w-name-2">Please enter your full name below:</label><input class="sw-input" id="w-name-2" type="text" placeholder="Name" autocomplete="off"></div>
---
An instruction, a colon, and the real label in a placeholder that will vanish.
:::

### A line of help

One line under a label, for what the label cannot say: what the answer is for, or what shape it should have. If every field needs help, the labels are wrong.

::: example
<div class="sw-field" style="width:min(100%,20rem)"><label class="sw-label" for="w-mail">Where should the letter go</label><input class="sw-input" id="w-mail" type="email" autocomplete="off"><p class="sw-help">An email address. One letter a month.</p></div>
:::

### An error

Says what went wrong and what to do next, in one or two plain sentences. It does not blame, it does not apologise at length, and it does not use the word the program uses for it.

::: do
<p class="sw-error" style="max-width:18rem">{{icon warn 16}}That link has expired. Ask for a new one and it will arrive in a minute.</p>
---
What happened, then what to do.
:::
::: dont
<p class="sw-error" style="max-width:18rem">{{icon warn 16}}Oops, something went wrong. Error: invalid token (401)</p>
---
A noise, and then the program's own word for it.
:::

There is no red to say "error", so the words have to. An error always begins with a mark and is always a sentence. See [Field](/components/field/).

### What a page says back

After someone does something, the page tells them it happened. One line, starting with what is now true.

::: do
<p class="sw-msg" role="status">{{icon check}}Done. You are on the list.</p>
---
What is now true.
:::
::: dont
<p class="sw-msg">{{icon check}}Success. Your subscription request has been successfully submitted.</p>
---
The same thing at three times the length, in the passive.
:::

### An empty page

Says what would be here, and how it gets here. An empty page is a page too, and the reader should not have to wonder whether it is broken.

::: do
<div class="sw-empty"><p class="sw-empty-title">No comments yet</p><p class="sw-empty-line">Say something and yours is the first.</p></div>
---
What would be here, and how it gets here.
:::
::: dont
<div class="sw-empty"><p class="sw-empty-title">No data</p><p class="sw-empty-line">Nothing to display</p></div>
---
Broken, or just empty? The page does not say.
:::

## Dates and numbers

| What | Written | Not |
| --- | --- | --- |
| A date | 12 Nov 2026 | 12/11/2026, November 12th, 2026, 2026-11-12 |
| A length of time | 4 min | 4 minutes read, 00:04:00 |
| A count beside a word | 12 lessons | Twelve (12) lessons |
| A large number | 1,204 | 1204, 1.2K when the real number is known |
| A range | 2 to 4 | 2-4 |
| Several facts in small print | Writing · 12 Nov 2026 · 6 min | Writing / 12 Nov 2026 / 6 min |

- **A date is day, short month, year**, so that nobody has to work out which of two numbers is the month.
- **In a sentence a small number can be a word**: "eleven viewings", "seven greys". In small print, in a label or in a table it is always a figure.
- **A number is shown only if somebody can stand behind it.** No count rounded up to look better, no figure that was true last year, and no review or rating that a real person did not write.

## Marks

- **No dashes used as punctuation.** Where one would go, a comma, a colon or a full stop does the job better. Two short sentences beat one long one with a dash in the middle.
- **No exclamation marks.** If the sentence is not exciting without one, it is not exciting with one.
- **No emoji.** Not in a title, not in a button, not as a bullet.
- **A full stop ends a sentence.** A title, a button and a label are not sentences and do not have one.
- **A link is underlined, not announced.** No "click here", no arrow added to make it look like a link.

## Words nobody sees

The `alt` of a picture and the name of an icon button are words too, and they are written to the same standard: specific, plain, a sentence a person would say. See [Pictures](/foundations/pictures/) and [Accessibility](/foundations/accessibility/).

## Before it goes out

1. Read it aloud. Cut every sentence you would not say.
2. Find the vaguest sentence and put a number, a name or a day in it.
3. Search for the words in the table above.
4. Check that every button says what will happen when it is pressed.
5. Check that nothing is in capitals, nothing ends in an exclamation mark, and there is no dash holding two sentences together.
