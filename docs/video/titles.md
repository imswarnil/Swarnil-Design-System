---
title: Titles and cards
summary: Words that have the frame to themselves for a moment: the title of a video, a chapter, one number, one sentence.
group: Whole frames
order: 40
css: title
icon: heading
---

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card">
<span class="sw-v-card-kicker sw-in-fade">A video about moving</span>
<b class="sw-v-card-title sw-in-slide sw-from-bottom sw-slow sw-after-2" data-sw-split="words">What the move actually cost</b>
<span class="sw-v-card-line sw-in-fade sw-from-bottom sw-after-8">Eleven viewings, one question, and the receipts.</span>
</div>
</div>
:::

## What a card is

A card is a frame with words in it and no footage: a pause between two parts of a video. It holds one thought, it is read in a couple of seconds, and it is gone.

Its words sit low on the left, inside the title-safe area, on the same edge a lower third uses. A card is not centred and it is not a slide. If it needs a second sentence, it is two cards or it belongs in the voice.

```html
<div class="sw-v-frame sw-v-frame-page">
  <div class="sw-v-card">
    <span class="sw-v-card-kicker">A video about moving</span>
    <b class="sw-v-card-title">What the move actually cost</b>
    <span class="sw-v-card-line">Eleven viewings, one question, and the receipts.</span>
  </div>
</div>
```

## The title of a video

The small line says what kind of thing this is. The title comes up a word at a time, each word from behind its own baseline, a beat apart. The line under it clears once the title has landed.

::: example flush replay open
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card">
<span class="sw-v-card-kicker sw-in-fade">A video about moving</span>
<b class="sw-v-card-title sw-in-slide sw-from-bottom sw-slow sw-after-2" data-sw-split="words">A flat in two weeks</b>
<span class="sw-v-card-line sw-in-fade sw-from-bottom sw-after-8">What I would ask first next time.</span>
</div>
</div>
:::

Six words at most in a title. It is the same title as the one under the video, or a shorter cut of it, never a different one.

## A chapter

The number, a rule standing up, and the chapter's name. The number rises, the rule is drawn from the bottom, and the name follows.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card"><div class="sw-v-card-pair">
<b class="sw-v-card-no sw-in-slide sw-from-bottom sw-slow">02</b>
<i class="sw-v-card-rule sw-in-wipe sw-from-bottom sw-slow sw-after-2"></i>
<div><span class="sw-v-card-kicker sw-in-fade sw-after-4">Chapter 2 of 3</span><b class="sw-v-card-head sw-in-slide sw-from-bottom sw-slow sw-after-5">The part nobody records</b></div>
</div></div>
</div>
:::

The name is the same words as in the chapter list under the video. A chapter card stays a second and a half: the viewer only needs to know that something new has started.

## One number

When a number is the point, it gets the frame. One number, and a line that says what it counts.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card">
<b class="sw-v-card-no sw-in-slide sw-from-bottom sw-slow">4</b>
<span class="sw-v-card-line sw-in-fade sw-from-bottom sw-after-4">seconds. How long a lower third stays on screen.</span>
</div>
</div>
:::

Round it the way you would say it out loud. Never two numbers on one card: the second one halves the first.

## One sentence

Something worth reading rather than hearing. It arrives a word at a time, so the viewer reads at the speed it appears.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<div class="sw-v-card">
<b class="sw-v-card-head sw-in-fade sw-from-bottom" data-sw-split="words">A cut is the default. Everything else has to earn its place.</b>
<i class="sw-v-card-rule sw-in-wipe sw-from-left sw-slow sw-after-12"></i>
</div>
</div>
:::

Fourteen words at most. If it is somebody else's sentence, their name goes in the line under it.

## What is coming

Three rows at most, at the start of a longer video. Each row comes in from the left, a beat after the one before.

::: example flush replay
<div class="sw-v-frame">
<div class="sw-v-card">
<span class="sw-v-card-kicker sw-in-fade">In this video</span>
<ul class="sw-v-card-rows sw-stagger sw-after-2">
<li class="sw-in-fade sw-from-left"><span>1</span>Why it broke</li>
<li class="sw-in-fade sw-from-left"><span>2</span>The fix</li>
<li class="sw-in-fade sw-from-left"><span>3</span>What I would do differently</li>
</ul>
</div>
</div>
:::

## Over a picture

A card can sit on a shot when the shot is quiet. The frame gets `sw-v-shade`, which darkens its lower edge, and the card gets `sw-v-card-media`, which turns the words white. This is the one place words go straight on a picture.

::: example flush replay
<div class="sw-v-frame sw-v-shade">
<img class="sw-v-ground" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy">
<div class="sw-v-card sw-v-card-media">
<span class="sw-v-card-kicker sw-in-fade">Day three</span>
<b class="sw-v-card-head sw-in-slide sw-from-bottom sw-slow sw-after-2" data-sw-split="words">The road down to the water</b>
</div>
</div>
:::

Not over a face, and not over a picture that is busy where the words are. If the words cannot be read with your eyes half shut, use a plain card.

## The ground

A card is on the page's colour. Put `data-sw-theme="dark"` on the frame and it is on ink, which sits better between two dark shots.

::: example 
<div class="sw-v-frame sw-v-frame-page" style="max-width:22rem">
<div class="sw-v-card"><span class="sw-v-card-kicker">Chapter 1 of 3</span><b class="sw-v-card-head">Why it broke</b></div>
</div>
<div class="sw-v-frame sw-v-frame-page" style="max-width:22rem" data-sw-theme="dark">
<div class="sw-v-card"><span class="sw-v-card-kicker">Chapter 1 of 3</span><b class="sw-v-card-head">Why it broke</b></div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<div class="sw-v-card"><span class="sw-v-card-kicker">Chapter 1 of 3</span><b class="sw-v-card-head">Why it broke</b></div>
</div>
<div class="sw-v-frame sw-v-frame-page" style="max-width:22rem">
<div class="sw-v-card sw-v-card-middle"><span class="sw-v-card-kicker">Chapter 1 of 3</span><b class="sw-v-card-head">Why it broke</b></div>
</div>
:::

The page's colour, ink, the soft grey, and the words in the middle of the height with `sw-v-card-middle`. They are still on the left.

Choose one ground for a video's cards and keep it.

## How long a card stays

| Card | Stays | Why |
| --- | --- | --- |
| The title of a video | 2.5 seconds | It has already been read on the thumbnail |
| A chapter | 1.5 seconds | It only marks a change |
| One number | 3 seconds | The number, then the line under it |
| One sentence | 1 second for every 3 words, and at least 3 | It has to be read to the end |
| What is coming | 4 seconds | Three rows |

Read it out loud at an ordinary speed. If you finish before the card goes, it is about right.

## How a card arrives and leaves

A card arrives on a cut. The frame changes at once, and then the words come in. The words use the entrances every page uses.

| Part | Entrance |
| --- | --- |
| The small line | `sw-in-fade` |
| A title | `sw-in-slide sw-from-bottom sw-slow`, with `data-sw-split="words"` |
| A number | `sw-in-slide sw-from-bottom sw-slow` |
| A rule | `sw-in-wipe sw-from-left`, or `sw-from-bottom` when it stands up |
| The line under | `sw-in-fade sw-from-bottom`, and `sw-after` to make it wait |

It leaves on a cut too. The words do not animate out: the next shot is the exit.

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
