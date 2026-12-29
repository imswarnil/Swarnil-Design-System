---
title: Titles and cards
summary: Words that have the frame to themselves for a moment. Eleven cards, each with an entrance of its own: a title, a chapter, a place, a number, a question, a quote, a list, a pair, a word, what came before, who made it.
group: Whole frames
order: 40
css: title
icon: heading
---

::: example replay flush
<div class="sw-v-frame sw-v-frame-page sw-flip">
<div class="sw-v-card sw-v-card-spread">
<span class="sw-v-card-kicker sw-in-fade">A video about moving</span>
<b class="sw-v-card-title sw-in-slide sw-from-bottom sw-slow sw-after-2" data-sw-split="words">What the move actually cost</b>
<i class="sw-v-card-rule sw-v-card-across sw-in-wipe sw-from-left sw-slow sw-after-6"></i>
<span class="sw-v-card-foot sw-in-fade sw-from-bottom sw-after-10"><span>Eleven viewings, one question, and the receipts</span><span>12 minutes</span></span>
</div>
</div>
:::

A card is a frame with words in it and no footage: a pause between two parts of a video. It holds one thought, it is read in a couple of seconds, and it is gone.

## What a card is made of

::: anatomy flush
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card sw-v-card-spread">
<span class="sw-v-card-kicker">A video about moving</span>
<b class="sw-v-card-title">A flat in two weeks</b>
<i class="sw-v-card-rule sw-v-card-across"></i>
<span class="sw-v-card-foot"><span>What I would ask first next time</span><span>12 minutes</span></span>
</div>
</div>
---
.sw-v-card | The card | Inside title safe, on the edge a lower third uses. Low on the left unless it says `sw-v-card-middle`. With `sw-v-card-spread` its first piece stands at the top | top
.sw-v-card-kicker | The small line | What kind of thing this is: a video about moving, chapter 2 of 5. The smallest words a card may have | right
.sw-v-card-title | The title | Six words at most. The title under the video, or a shorter cut of it, never a different one | right
.sw-v-card-rule | The rule | Short under a sentence. With `sw-v-card-across` it runs the width of the card and the foot hangs from it | left
.sw-v-card-foot | The foot | One thing at each end: a line on the left, a length or a time on the right | bottom
:::

```html
<div class="sw-v-frame sw-v-frame-page">
  <div class="sw-v-card sw-v-card-spread">
    <span class="sw-v-card-kicker sw-in-fade">A video about moving</span>
    <b class="sw-v-card-title sw-in-slide sw-from-bottom sw-slow sw-after-2" data-sw-split="words">What the move actually cost</b>
    <i class="sw-v-card-rule sw-v-card-across sw-in-wipe sw-from-left sw-slow sw-after-6"></i>
    <span class="sw-v-card-foot sw-in-fade sw-from-bottom sw-after-10"><span>Eleven viewings, one question, and the receipts</span><span>12 minutes</span></span>
  </div>
</div>
```

## Eleven cards

Each is a finished frame, and each arrives in its own way, put together from the [entrances](/motion/entrances/) and nothing else. Press **Replay** on any of them. Under each is what moves when.

### The title of a video

The small line, the title a word at a time from behind its own baseline, and the line under it once the title has landed.

::: example replay flush
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card">
<span class="sw-v-card-kicker sw-in-fade">A video about moving</span>
<b class="sw-v-card-title sw-in-slide sw-from-bottom sw-slow sw-after-2" data-sw-split="words">What the move actually cost</b>
<span class="sw-v-card-line sw-in-fade sw-from-bottom sw-after-8">Eleven viewings, one question, and the receipts.</span>
</div>
</div>
:::

::: track 2500
The small line | 0 | 400
The title, word by word | 160 | 1180
The line under it | 640 | 1040
Read | 1180 | 2500
:::

### A chapter

The number rises, the rule is drawn up beside it, and the name follows. Then the line of progress is laid from the left, and the part you are in fills.

::: example replay flush
<div class="sw-v-frame sw-v-frame-page sw-flip">
<div class="sw-v-card sw-v-card-middle">
<div class="sw-v-card-pair">
<b class="sw-v-card-no sw-in-slide sw-from-bottom sw-slow">02</b>
<i class="sw-v-card-rule sw-in-wipe sw-from-bottom sw-slow sw-after-2"></i>
<div><span class="sw-v-card-kicker sw-in-fade sw-after-4">Chapter 2 of 5</span><b class="sw-v-card-head sw-in-slide sw-from-bottom sw-slow sw-after-5">The part nobody records</b></div>
</div>
<span class="sw-v-card-run sw-in-build sw-after-8" aria-hidden="true"><i></i><i aria-current="true"></i><i></i><i></i><i></i></span>
</div>
</div>
:::

::: track 2000
The number | 0 | 700
The rule | 160 | 860
Chapter 2 of 5 | 320 | 720
The name | 400 | 1100
The line of progress | 640 | 1360
The part you are in | 1120 | 1820
:::

### A place and a date

The rule is drawn across. The place comes up out of it, and the date comes down out of it.

::: example replay flush
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/photos/santorini.jpg" alt="" loading="lazy">
<div class="sw-v-card sw-v-card-media sw-v-card-veil sw-v-card-middle">
<span class="sw-v-card-kicker sw-in-fade"><svg class="sw-icon sw-in-draw" aria-hidden="true"><use href="/icons.svg#pin"/></svg>Day three</span>
<b class="sw-v-card-title sw-in-slide sw-from-bottom sw-slow sw-after-3">Santorini</b>
<i class="sw-v-card-rule sw-v-card-across sw-in-wipe sw-from-left sw-slow"></i>
<span class="sw-v-card-foot sw-in-slide sw-from-top sw-after-4"><span>Saturday 14 March</span><span>07:40</span></span>
</div>
</div>
:::

::: track 1500
The rule | 0 | 700
The small line, its icon drawn | 0 | 400
The place, up out of the rule | 240 | 940
The date, down out of it | 320 | 720
:::

### One number

The number rises from its own foot, the unit follows it in from the left, and the rule is drawn under both.

::: example replay flush
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card">
<span class="sw-v-card-level"><b class="sw-v-card-no sw-v-card-huge sw-in-slide sw-from-bottom sw-slow">4</b><span class="sw-v-card-unit sw-in-fade sw-from-left sw-after-5">seconds</span></span>
<i class="sw-v-card-rule sw-v-card-across sw-in-wipe sw-from-left sw-slow sw-after-4"></i>
<span class="sw-v-card-line sw-in-fade sw-from-bottom sw-after-8">How long a lower third stays on screen.</span>
</div>
</div>
:::

::: track 1500
The number | 0 | 700
The rule | 320 | 1020
The unit | 400 | 800
The line under | 640 | 1040
:::

### A question

The square lands a little past its size and settles. The words arrive at the speed they are read, and where it was asked comes last.

::: example replay flush
<div class="sw-v-frame sw-v-frame-page sw-flip">
<div class="sw-v-card sw-v-card-middle">
<div class="sw-v-card-beside">
<span class="sw-v-card-tile sw-in-pop">Q</span>
<div><b class="sw-v-card-head sw-in-fade sw-from-bottom sw-after-3" data-sw-split="words">How long should a lower third stay?</b><span class="sw-v-card-kicker sw-in-fade sw-after-12">Asked under the last video</span></div>
</div>
</div>
</div>
:::

::: track 1500
The square | 0 | 400
The question, word by word | 240 | 1120
Where it was asked | 960 | 1360
:::

### A quote

The rule is drawn down the left, the words follow it in from that side, and who said them arrives when the last word has. No quotation marks are drawn: the rule says it is a quote.

::: example replay flush
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card sw-v-card-middle">
<figure class="sw-v-card-said">
<i class="sw-v-card-rule sw-in-wipe sw-from-top sw-slow"></i>
<blockquote class="sw-v-card-head sw-in-fade sw-from-left sw-after-2" data-sw-split="words">We only knew it was the right flat after the eleventh.</blockquote>
<figcaption class="sw-v-card-by sw-in-fade sw-from-bottom" style="--sw-in-delay: calc(15 * var(--sw-beat))"><b>Marek</b><span>in a letter</span></figcaption>
</figure>
</div>
</div>
:::

::: track 2000
The rule | 0 | 700
The words, one by one | 160 | 1360
Who said them | 1200 | 1600
:::

### A list that builds

One line to a beat. `sw-v-card-beats` on the list sets its rows seven tenths of a second apart, the pace of a voice, so each arrives as it is said.

::: example replay flush
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card">
<span class="sw-v-card-kicker sw-in-fade">In this video</span>
<ol class="sw-v-card-rows sw-v-card-beats sw-stagger sw-after-3">
<li class="sw-in-fade sw-from-left"><span>1</span>Why it broke</li>
<li class="sw-in-fade sw-from-left"><span>2</span>The fix</li>
<li class="sw-in-fade sw-from-left"><span>3</span>What I would do differently</li>
</ol>
</div>
</div>
:::

::: track 2500
The small line | 0 | 400
The first row | 240 | 640
The second, a beat later | 940 | 1340
The third | 1640 | 2040
:::

### Two things side by side

The rule is drawn down the middle, and each side comes out from behind it: the left first, then the right.

::: example replay flush
<div class="sw-v-frame sw-v-frame-page sw-flip">
<div class="sw-v-card sw-v-card-middle">
<div class="sw-v-card-two">
<div class="sw-in-slide sw-from-right sw-slow sw-after-2"><span class="sw-v-card-kicker">Before</span><b class="sw-v-card-head">Eleven viewings</b><span class="sw-v-card-line">Three weekends, and a list that kept growing.</span></div>
<i class="sw-v-card-rule sw-in-wipe sw-from-top sw-slow"></i>
<div class="sw-in-slide sw-from-left sw-slow sw-after-5"><span class="sw-v-card-kicker">After</span><b class="sw-v-card-head">One question</b><span class="sw-v-card-line">Asked on the phone, before going anywhere.</span></div>
</div>
</div>
</div>
:::

::: track 1500
The rule | 0 | 700
The left side | 160 | 860
The right side | 400 | 1100
:::

### A definition

The word is spelled out a letter at a time, the rule is drawn under it, and the meaning comes up from below.

::: example replay flush
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card">
<span class="sw-v-card-level"><b class="sw-v-card-title sw-in-fade sw-from-bottom" data-sw-split="letters">B-roll</b><span class="sw-v-card-kicker sw-in-fade sw-after-8">noun</span></span>
<i class="sw-v-card-rule sw-v-card-across sw-in-wipe sw-from-left sw-slow sw-after-6"></i>
<span class="sw-v-card-says sw-in-fade sw-from-bottom sw-after-10">The pictures you cut to while somebody goes on talking.</span>
</div>
</div>
:::

::: track 1500
The word, letter by letter | 0 | 800
The rule | 480 | 1180
What kind of word | 640 | 1040
What it means | 800 | 1200
:::

### Previously, and coming up

The other video's own thumbnail is uncovered from the left, and its name follows from the same side. It is the only picture a card may carry.

::: example replay flush
<div class="sw-v-frame sw-v-frame-page sw-flip">
<div class="sw-v-card sw-v-card-middle">
<div class="sw-v-card-beside">
<img class="sw-v-card-pic sw-in-wipe sw-from-left sw-slow" src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy">
<div class="sw-stagger sw-after-4"><span class="sw-v-card-kicker sw-in-fade sw-from-left">{{icon history}}Previously</span><b class="sw-v-card-head sw-in-fade sw-from-left">Why it broke</b><span class="sw-v-card-line sw-in-fade sw-from-left">Part 1 of 3</span></div>
</div>
</div>
</div>
:::

::: track 1500
The picture | 0 | 700
Previously | 320 | 720
The name | 400 | 800
The line under | 480 | 880
:::

### A credit

The jobs in one column and the names in another, a row at a time from below.

::: example replay flush
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card">
<span class="sw-v-card-kicker sw-in-fade">What the move actually cost</span>
<dl class="sw-v-card-credits sw-stagger sw-after-2">
<div class="sw-in-fade sw-from-bottom"><dt>Written and cut by</dt><dd>Swarnil Singhai</dd></div>
<div class="sw-in-fade sw-from-bottom"><dt>Second camera</dt><dd>Marek</dd></div>
<div class="sw-in-fade sw-from-bottom"><dt>Thanks to</dt><dd>Everyone who wrote in</dd></div>
</dl>
</div>
</div>
:::

::: track 1000
The small line | 0 | 400
The first row | 160 | 560
The second | 240 | 640
The third | 320 | 720
:::

## The other ground

Every card stands on white and on ink. Here are the same eleven on the ground they did not have above, each with something changed.

::: example replay two nocode
<div><div class="sw-v-frame sw-v-frame-page sw-flip"><div class="sw-v-card sw-v-card-spread">
<span class="sw-v-card-kicker sw-in-fade">Part 2 of 3</span>
<b class="sw-v-card-title sw-in-slide sw-from-bottom sw-slow sw-after-2" data-sw-split="words">A flat in two weeks</b>
<i class="sw-v-card-rule sw-v-card-across sw-in-wipe sw-from-left sw-slow sw-after-6"></i>
<span class="sw-v-card-foot sw-in-fade sw-from-bottom sw-after-10"><span>What I would ask first next time</span><span>9 minutes</span></span>
</div></div><p class="sw-small"><b>A title, spread.</b> <code>sw-v-card-spread</code> stands the small line at the top, and the foot hangs from a rule that runs across</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-card sw-v-card-middle">
<div class="sw-v-card-pair">
<b class="sw-v-card-no sw-in-slide sw-from-bottom sw-slow">04</b>
<i class="sw-v-card-rule sw-in-wipe sw-from-bottom sw-slow sw-after-2"></i>
<div><span class="sw-v-card-kicker sw-in-fade sw-after-4">Chapter 4 of 5</span><b class="sw-v-card-head sw-in-slide sw-from-bottom sw-slow sw-after-5">What I would do differently</b></div>
</div>
<span class="sw-v-card-run sw-in-build sw-after-8" aria-hidden="true"><i></i><i></i><i></i><i aria-current="true"></i><i></i></span>
</div></div><p class="sw-small"><b>A chapter, later on.</b> Three parts done and the fourth filling. The name is the one in the chapter list under the video, word for word</p></div>
<div><div class="sw-v-frame sw-v-frame-page sw-flip"><div class="sw-v-card sw-v-card-middle">
<span class="sw-v-card-kicker sw-in-fade"><svg class="sw-icon sw-in-draw" aria-hidden="true"><use href="/icons.svg#clock"/></svg>Three weeks later</span>
<b class="sw-v-card-title sw-in-slide sw-from-bottom sw-slow sw-after-3">Monday 6 April</b>
<i class="sw-v-card-rule sw-v-card-across sw-in-wipe sw-from-left sw-slow"></i>
<span class="sw-v-card-foot sw-in-slide sw-from-top sw-after-4"><span>The keys, at last</span><span>Day 24</span></span>
</div></div><p class="sw-small"><b>A date alone.</b> The place card with no picture, for a jump in time. The icon in the small line is drawn as it arrives</p></div>
<div><div class="sw-v-frame sw-v-frame-page sw-flip"><div class="sw-v-card">
<span class="sw-v-card-level"><b class="sw-v-card-no sw-v-card-huge sw-in-slide sw-from-bottom sw-slow" data-sw-split="letters">96</b><span class="sw-v-card-unit sw-in-fade sw-from-left sw-after-6">pixels</span></span>
<i class="sw-v-card-rule sw-v-card-across sw-in-wipe sw-from-left sw-slow sw-after-5"></i>
<span class="sw-v-card-line sw-in-fade sw-from-bottom sw-after-9">From the left edge to a lower third, at 1080p.</span>
</div></div><p class="sw-small"><b>Two figures.</b> With <code>data-sw-split="letters"</code> each figure rises a beat after the one before</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-card sw-v-card-middle"><div class="sw-v-card-beside">
<span class="sw-v-card-tile sw-in-pop">A</span>
<div><b class="sw-v-card-head sw-in-fade sw-from-bottom sw-after-3" data-sw-split="words">Four seconds.</b><span class="sw-v-card-says sw-in-fade sw-from-bottom sw-after-7">Long enough to read it twice, which is what a stranger needs.</span></div>
</div></div></div><p class="sw-small"><b>The answer.</b> The same square with the other letter, so the two are known as a pair before either is read</p></div>
<div><div class="sw-v-frame sw-v-frame-page sw-flip"><div class="sw-v-card sw-v-card-middle"><figure class="sw-v-card-said">
<i class="sw-v-card-rule sw-in-wipe sw-from-top sw-slow"></i>
<blockquote class="sw-v-card-head sw-in-fade sw-from-left sw-after-2" data-sw-split="words">A cut is the default. Everything else has to earn its place.</blockquote>
<figcaption class="sw-v-card-by sw-in-fade sw-from-bottom" style="--sw-in-delay: calc(15 * var(--sw-beat))"><b>The first rule</b><span>of these pages</span></figcaption>
</figure></div></div><p class="sw-small"><b>A quote with no person.</b> Fourteen words at most, and where they are from in place of a name</p></div>
<div><div class="sw-v-frame sw-v-frame-page sw-flip"><div class="sw-v-card">
<span class="sw-v-card-kicker sw-in-fade">What you need</span>
<ul class="sw-v-card-rows sw-v-card-beats sw-stagger sw-after-3">
<li class="sw-in-fade sw-from-left"><span>{{icon camera}}</span>The camera you already own</li>
<li class="sw-in-fade sw-from-left"><span>{{icon mic}}</span>A microphone near your mouth</li>
<li class="sw-in-fade sw-from-left"><span>{{icon sun}}</span>One window, to one side</li>
</ul>
</div></div><p class="sw-small"><b>A list of things.</b> An icon in the square when the rows are things and not steps. Three rows at most either way</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-card sw-v-card-middle"><div class="sw-v-card-two">
<div class="sw-in-slide sw-from-right sw-slow sw-after-2"><b class="sw-v-card-no">24</b><span class="sw-v-card-line">frames a second, for anything shot with a camera.</span></div>
<i class="sw-v-card-rule sw-in-wipe sw-from-top sw-slow"></i>
<div class="sw-in-slide sw-from-left sw-slow sw-after-5"><b class="sw-v-card-no">60</b><span class="sw-v-card-line">for a screen, where the pointer has to move like one.</span></div>
</div></div></div><p class="sw-small"><b>Two numbers.</b> The one card where a second number is allowed, because comparing them is the thought</p></div>
<div><div class="sw-v-frame sw-v-frame-page sw-flip"><div class="sw-v-card">
<span class="sw-v-card-level"><b class="sw-v-card-title sw-in-fade sw-from-bottom" data-sw-split="letters">J-cut</b><span class="sw-v-card-kicker sw-in-fade sw-after-7">noun</span></span>
<i class="sw-v-card-rule sw-v-card-across sw-in-wipe sw-from-left sw-slow sw-after-5"></i>
<span class="sw-v-card-says sw-in-fade sw-from-bottom sw-after-9">The sound of the next shot, heard before its picture arrives.</span>
</div></div><p class="sw-small"><b>Another word.</b> <code>sw-v-card-says</code> is the meaning: larger than the line under a title, because here it is the point</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-card sw-v-card-middle"><div class="sw-v-card-beside">
<img class="sw-v-card-pic sw-in-scale sw-slow" src="/assets/photos/desk-hands.jpg" alt="" loading="lazy">
<div class="sw-stagger sw-after-4"><span class="sw-v-card-kicker sw-in-fade sw-from-left">{{icon right}}Coming up</span><b class="sw-v-card-head sw-in-fade sw-from-left">The fix</b><span class="sw-v-card-line sw-in-fade sw-from-left">Part 3 of 3, on Thursday</span></div>
</div></div></div><p class="sw-small"><b>Coming up.</b> Here the picture comes up to its size, and the small line says which way the video it names lies</p></div>
<div><div class="sw-v-frame sw-v-frame-page sw-flip"><div class="sw-v-card sw-v-card-middle"><div class="sw-v-card-beside">
<span class="sw-v-card-tile sw-in-pop">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span>
<div class="sw-stagger sw-after-3"><span class="sw-v-card-kicker sw-in-fade sw-from-left">Made by</span><b class="sw-v-card-head sw-in-fade sw-from-left">Swarnil Singhai</b><span class="sw-v-card-line sw-in-fade sw-from-left">imswarnil.com</span></div>
</div></div></div><p class="sw-small"><b>One name.</b> The square holds the face, as it does everywhere on video, and lands first</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-card sw-v-card-middle">
<span class="sw-v-card-kicker sw-in-fade">The end of part 2</span>
<b class="sw-v-card-title sw-in-blur sw-slow sw-after-2">To be continued</b>
<span class="sw-v-card-run sw-in-build sw-after-8" aria-hidden="true"><i></i><i aria-current="true"></i><i></i></span>
</div></div><p class="sw-small"><b>And a twelfth.</b> Any of the pieces can be put together again: two words that come into focus, over the line of progress of a series</p></div>
:::

## The smallest words

A card is read on a phone as often as on a desk. So the words on a card come in four sizes and no fifth: the title, the head, the name and the caption. A number has a size of its own. The caption size is the floor.

::: example flush nocode
<div class="sw-v-frame sw-v-frame-page">
<ul class="ds-vtype">
<li><b style="font-size:var(--sw-v-size-number);font-weight:800;font-stretch:125%;line-height:.9">4</b><small>The number: 230 px at 1080p</small></li>
<li><b style="font-size:var(--sw-v-size-title);letter-spacing:-.04em">What the move cost</b><small>The title: 115 px</small></li>
<li><b style="font-size:var(--sw-v-size-head);letter-spacing:-.035em">The part nobody records</b><small>The head: 77 px</small></li>
<li><span style="font-size:var(--sw-v-size-name);font-weight:600">What I would do differently</span><small>A row, a meaning: 53 px</small></li>
<li><span style="font-size:var(--sw-v-size-caption);font-weight:600">A video about moving</span><small>The small line: 43 px, and nothing smaller</small></li>
</ul>
</div>
:::

The frame below is drawn the width a phone held upright shows it. Lean back to arm's length and read both.

::: do
<div class="ds-c-arm"><div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card"><span class="sw-v-card-kicker">Chapter 2 of 5</span><b class="sw-v-card-head">The part nobody records</b></div>
</div></div>
---
The small line at the caption size, 43 pixels at 1080p. It is the least a card may carry, and it is heavy so that it holds at this width.
:::
::: dont
<div class="ds-c-arm"><div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card"><span class="sw-v-card-kicker" style="font-size:var(--sw-v-size-small);font-weight:400">Chapter 2 of 5, recorded over three weekends</span><b class="sw-v-card-head" style="font-size:var(--sw-v-size-name);font-weight:500">The part nobody records</b></div>
</div></div>
---
A label's size, and a lighter weight. Fine on the screen it was made on, and a grey smudge on the one it is watched on.
:::

## On a photograph

White words go straight on a picture in one place only: a card over a shot that is quiet where the words are. There are two ways to make it quiet, and both are the scrim, `--sw-scrim`. `sw-v-shade` on the frame darkens the lower half, for words that stand low. `sw-v-card-veil` on the card darkens all of it by the same amount, for words in the middle or at the top.

::: example replay two nocode
<div><div class="sw-v-frame sw-v-shade"><img class="sw-v-ground" src="/assets/photos/canal-evening.jpg" alt="" loading="lazy"><div class="sw-v-card sw-v-card-media">
<span class="sw-v-card-kicker sw-in-fade">A video about moving</span>
<b class="sw-v-card-title sw-in-slide sw-from-bottom sw-slow sw-after-2" data-sw-split="words">A flat in two weeks</b>
<span class="sw-v-card-line sw-in-fade sw-from-bottom sw-after-8">What I would ask first next time.</span>
</div></div><p class="sw-small"><b>A title over the first shot.</b> The shade, and <code>sw-v-card-media</code> on the card to turn its words white</p></div>
<div><div class="sw-v-frame sw-v-shade"><img class="sw-v-ground" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy"><div class="sw-v-card sw-v-card-media">
<div class="sw-v-card-pair">
<b class="sw-v-card-no sw-in-slide sw-from-bottom sw-slow">03</b>
<i class="sw-v-card-rule sw-in-wipe sw-from-bottom sw-slow sw-after-2"></i>
<div><span class="sw-v-card-kicker sw-in-fade sw-after-4">Day three</span><b class="sw-v-card-head sw-in-slide sw-from-bottom sw-slow sw-after-5">The road down to the water</b></div>
</div>
</div></div><p class="sw-small"><b>A chapter over its own first shot.</b> The shade again. The pair stands low, where the picture is darkest</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/mountain-road.jpg" alt="" loading="lazy"><div class="sw-v-card sw-v-card-media sw-v-card-veil sw-v-card-middle">
<span class="sw-v-card-level"><b class="sw-v-card-no sw-v-card-huge sw-in-slide sw-from-bottom sw-slow" data-sw-split="letters">212</b><span class="sw-v-card-unit sw-in-fade sw-from-left sw-after-6">kilometres</span></span>
<span class="sw-v-card-line sw-in-fade sw-from-bottom sw-after-9">The whole road, end to end.</span>
</div></div><p class="sw-small"><b>A number in the middle.</b> The veil. The picture is still the road, and the number is still the loudest thing on it</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/alley.jpg" alt="" loading="lazy"><div class="sw-v-card sw-v-card-media sw-v-card-veil sw-v-card-middle"><figure class="sw-v-card-said">
<i class="sw-v-card-rule sw-in-wipe sw-from-top sw-slow"></i>
<blockquote class="sw-v-card-head sw-in-fade sw-from-left sw-after-2" data-sw-split="words">We only knew it was the right flat after the eleventh.</blockquote>
<figcaption class="sw-v-card-by sw-in-fade sw-from-bottom" style="--sw-in-delay: calc(15 * var(--sw-beat))"><b>Marek</b><span>in a letter</span></figcaption>
</figure></div></div><p class="sw-small"><b>A quote over a quiet shot.</b> The veil. Nothing in the picture is doing anything, so the words can</p></div>
:::

Not over a face, and not over a picture that is busy where the words are. If the words cannot be read with your eyes half shut, use a plain card.

## The ground

A video has no reader and no theme, so say which ground a card stands on: `data-sw-theme="light"` on the frame for white, `data-sw-theme="dark"` for ink. `sw-flip` turns a frame over from whatever the page is, which is how the pairs above show both. Choose one ground for a video's cards and keep it.

::: example four nocode
<div><div class="sw-v-frame sw-v-frame-page" data-sw-theme="light"><div class="sw-v-card"><span class="sw-v-card-kicker">Chapter 1 of 5</span><b class="sw-v-card-head">Why it broke</b></div></div><p class="sw-small">White</p></div>
<div><div class="sw-v-frame sw-v-frame-page" data-sw-theme="dark"><div class="sw-v-card"><span class="sw-v-card-kicker">Chapter 1 of 5</span><b class="sw-v-card-head">Why it broke</b></div></div><p class="sw-small">Ink, which sits better between two dark shots</p></div>
<div><div class="sw-v-frame"><div class="sw-v-card"><span class="sw-v-card-kicker">Chapter 1 of 5</span><b class="sw-v-card-head">Why it broke</b></div></div><p class="sw-small">The soft grey</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-grid"></i><div class="sw-v-card"><span class="sw-v-card-kicker">Chapter 1 of 5</span><b class="sw-v-card-head">Why it broke</b></div></div><p class="sw-small">On a <a href="/video/backgrounds/">paper</a></p></div>
:::

## Piece by piece, or built

A card's pieces each take an entrance of their own, as above. Or one thing on the card takes `sw-in-build` and everything in it arrives from the left, in order, with one class.

::: example replay two nocode
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-card"><div class="sw-v-card-pair">
<b class="sw-v-card-no sw-in-slide sw-from-bottom sw-slow">02</b>
<i class="sw-v-card-rule sw-in-wipe sw-from-bottom sw-slow sw-after-2"></i>
<div><span class="sw-v-card-kicker sw-in-fade sw-after-4">Chapter 2 of 5</span><b class="sw-v-card-head sw-in-slide sw-from-bottom sw-slow sw-after-5">The part nobody records</b></div>
</div></div></div><p class="sw-small"><b>Piece by piece.</b> Four entrances, set by hand</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-card"><div class="sw-v-card-pair sw-in-build">
<b class="sw-v-card-no">02</b>
<i class="sw-v-card-rule"></i>
<div><span class="sw-v-card-kicker">Chapter 2 of 5</span><b class="sw-v-card-head">The part nobody records</b></div>
</div></div></div><p class="sw-small"><b>Built.</b> <code>sw-in-build</code> on the pair: the number, the rule, the words, left to right. The same hand as the lower third</p></div>
:::

| Piece | Class | The entrance it usually takes |
| --- | --- | --- |
| The small line | `sw-v-card-kicker` | `sw-in-fade`. An icon in it: `sw-in-draw` |
| A title, a head | `sw-v-card-title`, `sw-v-card-head` | `sw-in-slide sw-from-bottom sw-slow`, with `data-sw-split="words"` |
| A sentence to be read | `sw-v-card-head` | `sw-in-fade`, with `data-sw-split="words"` |
| A number | `sw-v-card-no`, and `sw-v-card-huge` | `sw-in-slide sw-from-bottom sw-slow` |
| A rule | `sw-v-card-rule`, and `sw-v-card-across` | `sw-in-wipe sw-from-left`, or `sw-from-top` when it stands up |
| The line under, the foot | `sw-v-card-line`, `sw-v-card-foot` | `sw-in-fade sw-from-bottom`, and `sw-after` to make it wait |
| A square | `sw-v-card-tile` | `sw-in-pop`. It is the one small thing that lands |
| The line of progress | `sw-v-card-run` | `sw-in-build` |
| Rows | `sw-v-card-rows`, `sw-v-card-credits` | `sw-stagger`, each row `sw-in-fade` |
| A picture | `sw-v-card-pic` | `sw-in-wipe sw-from-left sw-slow`, or `sw-in-scale` |

A card arrives on a cut: the frame changes at once, and then the words come in. It leaves on a cut too. The words do not animate out: the next shot is the exit.

## How long a card stays

Each kind beside the others, from the cut to the cut.

::: track 5000
The title of a video | 0 | 2500
A chapter | 0 | 2000
A place and a date | 0 | 2500
One number | 0 | 3000
A question, seven words | 0 | 3500
A quote, eleven words | 0 | 4500
A list of three | 0 | 5000
Two things | 0 | 4000
A definition | 0 | 4000
Previously | 0 | 2000
A credit, three rows | 0 | 4000
:::

| Card | Stays | Why |
| --- | --- | --- |
| The title of a video | 2.5 seconds | It has already been read on the thumbnail |
| A chapter | 2 seconds | It only marks a change, and the line of progress has to finish |
| A place and a date | 2.5 seconds | Two short things |
| One number | 3 seconds | The number, then the line under it |
| A question, a quote | 1 second for every 3 words, and at least 3 | It has to be read to the end |
| A list | A beat for each row to arrive, then 3 seconds | Three rows, and the voice is saying them |
| Two things, a definition, a credit | 4 seconds | Two or three things to take in |
| Previously, coming up | 2 seconds | A picture and a name |

Read it out loud at an ordinary speed. If you finish before the card goes, it is about right.

## Upright

In a short the same cards stand in the safe middle, and what stood side by side stands one over the other.

::: example replay nocode
<div class="sw-v-frame sw-v-frame-tall sw-v-frame-page"><div class="sw-v-card">
<span class="sw-v-card-kicker sw-in-fade">A video about moving</span>
<b class="sw-v-card-title sw-in-slide sw-from-bottom sw-slow sw-after-2" data-sw-split="words">What the move actually cost</b>
<i class="sw-v-card-rule sw-v-card-across sw-in-wipe sw-from-left sw-slow sw-after-6"></i>
<span class="sw-v-card-foot sw-in-fade sw-from-bottom sw-after-10"><span>In one minute</span><span>1 of 3</span></span>
</div></div>
<div class="sw-v-frame sw-v-frame-tall sw-v-frame-page sw-flip"><div class="sw-v-card"><div class="sw-v-card-two">
<div class="sw-in-fade sw-from-bottom sw-after-2"><span class="sw-v-card-kicker">Before</span><b class="sw-v-card-head">Eleven viewings</b></div>
<i class="sw-v-card-rule sw-in-wipe sw-from-left sw-slow"></i>
<div class="sw-in-fade sw-from-bottom sw-after-5"><span class="sw-v-card-kicker">After</span><b class="sw-v-card-head">One question</b></div>
</div></div></div>
:::

## Rules

::: do
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card"><span class="sw-v-card-kicker">Chapter 2 of 5</span><b class="sw-v-card-head">The part nobody records</b></div>
</div>
---
Six words at most in a title, and one thought on the card.
:::
::: dont
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card"><span class="sw-v-card-kicker">Chapter 2 of 5</span><b class="sw-v-card-head" style="max-width:none">The part nobody records, and three other things I learned while moving that I wish somebody had told me</b><span class="sw-v-card-line">It took eleven viewings, three weekends and a spreadsheet, and in the end the answer was a single question I could have asked on the phone before going anywhere.</span></div>
</div>
---
Too many words. Nobody reads a card for longer than it takes to say it, so the rest belongs in the voice.
:::
::: do
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card"><b class="sw-v-card-head">A cut is the default.</b><span class="sw-v-card-line">Everything else has to earn its place.</span></div>
</div>
---
Set from the left edge, low, where every other word in the video stands.
:::
::: dont
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card" style="justify-items:center;align-content:center;text-align:center"><span class="sw-v-card-line" style="max-width:44ch">A cut is the default, and everything else has to earn its place, which is why most of the changes in this video are cuts and the few that are not are all the same one.</span></div>
</div>
---
A centred paragraph. Every line starts somewhere new, and the eye has to find each one.
:::
::: do
<div class="sw-v-frame sw-v-shade"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<div class="sw-v-card sw-v-card-media" style="right:50%"><span class="sw-v-card-kicker">Day three</span><b class="sw-v-card-head">The walk to the station</b></div>
</div>
---
Over a shot with somebody in it, the words keep to the side the face is not on.
:::
::: dont
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<div class="sw-v-card sw-v-card-media sw-v-card-veil sw-v-card-middle" style="justify-items:end;text-align:right"><span class="sw-v-card-kicker">Day three</span><b class="sw-v-card-title">The walk to the station</b></div>
</div>
---
Words over a face. The face is why the shot is there. Use a plain card, or wait for a shot with room in it.
:::

- One card at a time, and never two in a row.
- Sentence case. No full stop after a title.
- No corner mark on a card. The mark is hidden for as long as a card is up.
- The only picture on a card is the thumbnail of the video it points at.
- One entrance for each kind of card in a video. If the first chapter card is built from its number outward, they all are.
