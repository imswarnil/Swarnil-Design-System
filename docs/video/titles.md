---
title: Titles and cards
summary: Words that have the frame to themselves for a moment: the title of a video, a chapter, one number, one sentence.
group: Whole frames
order: 40
css: title
icon: heading
---

::: play flush build left
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card" data-ds-play>
<span class="sw-v-card-kicker">A video about moving</span>
<b class="sw-v-card-title">What the move actually cost</b>
<span class="sw-v-card-line">Eleven viewings, one question, and the receipts.</span>
</div>
</div>
:::

## What a card is

A card is a frame with words in it and no footage: a pause between two parts of a video. It holds one thought, it is read in a couple of seconds, and it is gone.

::: anatomy flush
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card">
<span class="sw-v-card-kicker">A video about moving</span>
<b class="sw-v-card-title">A flat in two weeks</b>
<span class="sw-v-card-line">What I would ask first next time.</span>
</div>
</div>
---
.sw-v-card | The card | Low on the left, inside title safe, on the edge a lower third uses. Not centred, and not a slide | top
.sw-v-card-kicker | The small line | What kind of thing this is: a video about moving, chapter 2 of 3 | left
.sw-v-card-title | The title | Six words at most. The title under the video, or a shorter cut of it, never a different one | right
.sw-v-card-line | The line under | One plain sentence. If it needs a second, it is two cards or it belongs in the voice | bottom
:::

```html
<div class="sw-v-frame sw-v-frame-page">
  <div class="sw-v-card">
    <span class="sw-v-card-kicker">A video about moving</span>
    <b class="sw-v-card-title">What the move actually cost</b>
    <span class="sw-v-card-line">Eleven viewings, one question, and the receipts.</span>
  </div>
</div>
```

## Six cards

Press **Replay**. Each holds one thought.

::: example replay two nocode
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-card">
<span class="sw-v-card-kicker sw-in-fade">A video about moving</span>
<b class="sw-v-card-title sw-in-slide sw-from-bottom sw-slow sw-after-2" data-sw-split="words">A flat in two weeks</b>
<span class="sw-v-card-line sw-in-fade sw-from-bottom sw-after-8">What I would ask first next time.</span>
</div></div><p class="sw-small"><b>The title of a video.</b> It comes up a word at a time, each from behind its own baseline. The line under it clears once the title has landed. Stays 2.5 seconds</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-card"><div class="sw-v-card-pair">
<b class="sw-v-card-no sw-in-slide sw-from-bottom sw-slow">02</b>
<i class="sw-v-card-rule sw-in-wipe sw-from-bottom sw-slow sw-after-2"></i>
<div><span class="sw-v-card-kicker sw-in-fade sw-after-4">Chapter 2 of 3</span><b class="sw-v-card-head sw-in-slide sw-from-bottom sw-slow sw-after-5">The part nobody records</b></div>
</div></div></div><p class="sw-small"><b>A chapter.</b> The number, a rule standing up, and the name: the same words as in the chapter list under the video. Stays 1.5 seconds</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-card">
<b class="sw-v-card-no sw-in-slide sw-from-bottom sw-slow">4</b>
<span class="sw-v-card-line sw-in-fade sw-from-bottom sw-after-4">seconds. How long a lower third stays on screen.</span>
</div></div><p class="sw-small"><b>One number.</b> Rounded the way you would say it out loud, and a line that says what it counts. Never two numbers: the second halves the first. Stays 3 seconds</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-card">
<b class="sw-v-card-head sw-in-fade sw-from-bottom" data-sw-split="words">A cut is the default. Everything else has to earn its place.</b>
<i class="sw-v-card-rule sw-in-wipe sw-from-left sw-slow sw-after-12"></i>
</div></div><p class="sw-small"><b>One sentence.</b> Fourteen words at most, arriving at the speed it is read. Somebody else's sentence has their name in the line under it. Stays a second for every three words, and at least 3</p></div>
<div><div class="sw-v-frame"><div class="sw-v-card">
<span class="sw-v-card-kicker sw-in-fade">In this video</span>
<ul class="sw-v-card-rows sw-stagger sw-after-2">
<li class="sw-in-fade sw-from-left"><span>1</span>Why it broke</li>
<li class="sw-in-fade sw-from-left"><span>2</span>The fix</li>
<li class="sw-in-fade sw-from-left"><span>3</span>What I would do differently</li>
</ul>
</div></div><p class="sw-small"><b>What is coming.</b> Three rows at most, at the start of a longer video, each from the left a beat after the one before. Stays 4 seconds</p></div>
<div><div class="sw-v-frame sw-v-shade"><img class="sw-v-ground" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy"><div class="sw-v-card sw-v-card-media">
<span class="sw-v-card-kicker sw-in-fade">Day three</span>
<b class="sw-v-card-head sw-in-slide sw-from-bottom sw-slow sw-after-2" data-sw-split="words">The road down to the water</b>
</div></div><p class="sw-small"><b>Over a picture.</b> <code>sw-v-shade</code> on the frame and <code>sw-v-card-media</code> on the card. The one place words go straight on a picture, and only when the shot is quiet</p></div>
:::

Not over a face, and not over a picture that is busy where the words are. If the words cannot be read with your eyes half shut, use a plain card.

## Piece by piece, or built

A card's words can each have an entrance of their own, as above. Or the card takes `sw-in-build` and everything on it arrives from the left, in order, with one class.

::: example replay two nocode
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-card"><div class="sw-v-card-pair">
<b class="sw-v-card-no sw-in-slide sw-from-bottom sw-slow">02</b>
<i class="sw-v-card-rule sw-in-wipe sw-from-bottom sw-slow sw-after-2"></i>
<div><span class="sw-v-card-kicker sw-in-fade sw-after-4">Chapter 2 of 3</span><b class="sw-v-card-head sw-in-slide sw-from-bottom sw-slow sw-after-5">The part nobody records</b></div>
</div></div></div><p class="sw-small"><b>Piece by piece.</b> The number rises, the rule is drawn from the bottom, the name follows. Four entrances, set by hand</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-card"><div class="sw-v-card-pair sw-in-build">
<b class="sw-v-card-no">02</b>
<i class="sw-v-card-rule"></i>
<div><span class="sw-v-card-kicker">Chapter 2 of 3</span><b class="sw-v-card-head">The part nobody records</b></div>
</div></div></div><p class="sw-small"><b>Built.</b> <code>sw-in-build</code> on the pair: the number, the rule, the words, left to right. The same hand as the lower third</p></div>
:::

| Part | Entrance |
| --- | --- |
| The whole card | `sw-in-build`, and nothing on its children |
| The small line | `sw-in-fade` |
| A title | `sw-in-slide sw-from-bottom sw-slow`, with `data-sw-split="words"` |
| A number | `sw-in-slide sw-from-bottom sw-slow` |
| A rule | `sw-in-wipe sw-from-left`, or `sw-from-bottom` when it stands up |
| The line under | `sw-in-fade sw-from-bottom`, and `sw-after` to make it wait |

A card arrives on a cut: the frame changes at once, and then the words come in. It leaves on a cut too. The words do not animate out: the next shot is the exit.

## How long a card stays

The title of a video, from the cut to the cut.

::: track 2500
The small line | 0 | 400
The title, word by word | 160 | 1180
The line under it | 640 | 1040
Read | 1180 | 2500
:::

And each kind beside the others.

::: track 4000
The title of a video | 0 | 2500
A chapter | 0 | 1500
One number | 0 | 3000
One sentence, twelve words | 0 | 4000
What is coming | 0 | 4000
:::

| Card | Stays | Why |
| --- | --- | --- |
| The title of a video | 2.5 seconds | It has already been read on the thumbnail |
| A chapter | 1.5 seconds | It only marks a change |
| One number | 3 seconds | The number, then the line under it |
| One sentence | 1 second for every 3 words, and at least 3 | It has to be read to the end |
| What is coming | 4 seconds | Three rows |

Read it out loud at an ordinary speed. If you finish before the card goes, it is about right.

## The ground

A card is on the page's colour. Put `data-sw-theme="dark"` on the frame and it is on ink, which sits better between two dark shots. Choose one ground for a video's cards and keep it.

::: example four nocode
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-card"><span class="sw-v-card-kicker">Chapter 1 of 3</span><b class="sw-v-card-head">Why it broke</b></div></div><p class="sw-small">The page's colour</p></div>
<div><div class="sw-v-frame sw-v-frame-page" data-sw-theme="dark"><div class="sw-v-card"><span class="sw-v-card-kicker">Chapter 1 of 3</span><b class="sw-v-card-head">Why it broke</b></div></div><p class="sw-small">Ink</p></div>
<div><div class="sw-v-frame"><div class="sw-v-card"><span class="sw-v-card-kicker">Chapter 1 of 3</span><b class="sw-v-card-head">Why it broke</b></div></div><p class="sw-small">The soft grey</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-card sw-v-card-middle"><span class="sw-v-card-kicker">Chapter 1 of 3</span><b class="sw-v-card-head">Why it broke</b></div></div><p class="sw-small"><code>sw-v-card-middle</code>: the middle of the height, still on the left</p></div>
:::

## Rules

::: do
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card"><b class="sw-v-card-head">The part nobody records</b></div>
</div>
---
One thought, low on the left.
:::
::: dont
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card" style="justify-items:center;align-content:center;text-align:center"><b class="sw-v-card-head">The part nobody records</b><span class="sw-v-card-line">And three other things I learned while moving, in no particular order</span></div>
</div>
---
Centred, with a second thought under it. Now it is a slide.
:::

- One card at a time, and never two in a row.
- Sentence case. No full stop after a title.
- A card has no mark on it. The corner mark is hidden while a card is up.
- No picture beside the words. A card is words, or it is a shot.
