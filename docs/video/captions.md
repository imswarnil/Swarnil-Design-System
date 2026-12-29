---
title: Captions
summary: The words being said, low in the middle of the frame, two lines at most. The one thing on video that is centred.
group: Over the picture
order: 50
css: caption
icon: talk
---

::: example flush
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<p class="sw-v-caption">So the first thing I did was write down every cost, even the small ones.</p>
</div>
:::

```html
<p class="sw-v-caption">So the first thing I did was write down every cost.</p>
```

White words on a darkened plate, low in the middle, inside the title-safe area. They are centred because they belong to the voice and not to the picture. Everything else in the frame keeps to the left, which is how a viewer tells a caption from a title at a glance.

| | |
| --- | --- |
| Lines | Two at most |
| Length of a line | About 37 characters |
| Size | `--sw-v-size-caption`: 43 px at 1080p, 86 px at 4K |
| Weight | 500 |
| Ground | `--sw-scrim`, black at half strength |

## Who they are for

Most videos are watched with the sound off, at least to begin with. Some viewers cannot hear them at all, and some are following in a second language. So there are two kinds of caption, and a video needs both.

- **A caption file**, uploaded with the video. The viewer can turn it on and off, make it larger, and have it translated. This is the one that matters, and no design is involved.
- **Captions in the picture**, which this page draws. They are always on, they look like the rest of the video, and they are what a short is watched with.

Captions in the picture never replace the file. They cannot be resized, searched or translated.

## How they change

A caption does not animate. It appears on a cut with the first word it holds, and it is replaced on a cut. Press **Replay** and watch the right one arrive late.

::: example replay two nocode
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><p class="sw-v-caption">And that is the number nobody tells you about.</p></div><p class="sw-small"><b>Do.</b> A cut. The caption is there with its first word</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><p class="sw-v-caption sw-in-fade sw-slow" style="--sw-in-delay: 0.3s">And that is the number nobody tells you about.</p></div><p class="sw-small"><b>Do not.</b> Words that slide or fade in are always a little late, and the viewer is reading along with a voice</p></div>
:::

Ten seconds of somebody talking, and the captions under it.

::: track 10000
The voice | 0 | 2700 | 3000 | 5400 | 6400 | 9000
First caption | 0 | 2900
Second caption | 3000 | 5600
Nobody speaking: no plate | 5600 | 6400
Third caption | 6400 | 9200
:::

- Break a caption where the speaker would breathe, not where the line happens to fill.
- Keep a name, a number and its unit, and an adjective and its noun on the same line.
- A caption stays at least a second, however short it is.
- Leave the plate off when nobody is speaking. An empty plate is a mark on the picture.

## A word at a time

When captions follow the voice word by word, the word being said is heavy and the words still to come are quieter. Nothing changes colour and nothing jumps.

::: example flush
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<p class="sw-v-caption">So the first thing <b>I</b> <span>did was write it down.</span></p>
</div>
:::

This is for a short. In a long video it is tiring: use whole captions.

## With a lower third

A caption and a lower third want the same strip of the frame. One of them moves up.

::: example two nocode
<div><div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
<p class="sw-v-caption sw-v-caption-up">And that is the number nobody tells you about.</p>
</div><p class="sw-small"><b>The caption moves.</b> <code>sw-v-caption-up</code>, while a lower third is up</p></div>
<div><div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-v-lower-up"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
<p class="sw-v-caption">And that is the number nobody tells you about.</p>
</div><p class="sw-small"><b>The lower third moves.</b> <code>sw-v-lower-up</code> on every one, when captions are in the picture for the whole video. It is the simpler of the two</p></div>
:::

## In a short

::: example two nocode
<div><div class="sw-v-frame sw-v-frame-tall" style="max-width:15rem;margin-inline:auto">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<p class="sw-v-caption">So the first thing <b>I</b> <span>did was write it down.</span></p>
</div></div>
<div><p>The plate is narrower and sits a fifth of the way up, clear of the title and buttons the app draws over the bottom of the picture.</p><p>A short is watched with captions on, so this is where a word at a time belongs.</p></div>
:::

## What to write

::: do
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><p class="sw-v-caption">So the first thing I did<br>was write down every cost.</p></div>
---
Broken where the speaker would breathe.
:::
::: dont
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><p class="sw-v-caption">So the first thing I did was write down every<br>cost.</p></div>
---
Broken where the line happened to fill, with one word left over.
:::
- What was said, as it was said. Tidy a stumble; do not rewrite a sentence.
- Sentence case and ordinary punctuation. Capitals for every word are slower to read.
- A sound that matters goes in square brackets: `[door closes]`, `[music]`.
- When someone off screen speaks, start with their name and a colon.
- Numbers as figures.

## Rules

::: do
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<p class="sw-v-caption">So the first thing I did was write down every cost.</p>
</div>
---
Low, two lines at most, under the face.
:::
::: dont
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<p class="sw-v-caption" style="bottom:42%;max-width:60%;-webkit-line-clamp:4">SO THE FIRST THING I DID WAS WRITE DOWN EVERY SINGLE COST, EVEN THE SMALL ONES, IN ONE LONG LIST</p>
</div>
---
Over the face, in capitals, four lines deep.
:::

- Never over a mouth. People read lips more than they know.
- Never a colour for emphasis. Weight is the only emphasis there is.
- Check the plate against the brightest and the darkest shot in the video.
- Upload the caption file as well. Every time.
