---
title: Prompts
summary: Eight prompts to copy whole, for the jobs that come up most: a new page, a restyle, a review, the words, a picture, a lower third.
order: 40
icon: prompt
---

::: art prompt-slots

Each of these stands on its own. Copy it, fill in what is in square brackets, and send it. They all point the tool at the [rule sheet](/ai/rules/) first, because a tool that has read it needs very little else.

If the tool cannot fetch a page, paste the sheet from [/rules.md](/rules.md) above the prompt and delete the line that tells it to read the address.

## Build a new page

```text
Read https://design.imswarnil.com/rules.md and follow it exactly.

Build one page: [what the page is for, and who reads it].
On it, in this order: [the things on the page, top to bottom].

Use the stylesheet the rule sheet names and only the classes and tokens it lists.
Before using a part, read its page: the list is https://design.imswarnil.com/components.json.
Decide the page's shape first and tell me in one line which it is:
one centred column, text with a sidebar, or a grid of things.
Give me one HTML file. If you need CSS of your own, put it in one <style> block,
outside any @layer, and use only tokens in it.

When you are done, go through "Before you finish" in the rule sheet
and list what you checked and what you could not check.
```

## Restyle a page that already exists

```text
Read https://design.imswarnil.com/rules.md and follow it exactly.

Below is a page that was built without it. Rebuild it to the system.
Keep every word, every link and the order of the content. Change nothing the reader came for.

Work in this order:
1. Take out every colour, font, shadow, gradient, border radius and animation it has.
2. Link the system's stylesheet and replace each thing with the part that does its job:
   a list becomes sw-rows, a boxed card becomes a row or a sw-card, a button becomes sw-btn.
3. Cut the page to one of the shapes in the rule sheet.
4. Where the old page had something the system has no part for, leave it out and tell me.

Then list what you removed and why, in one line each.

[paste the page]
```

## Write a part that is missing

```text
Read https://design.imswarnil.com/rules.md, then
https://design.imswarnil.com/ai/adding.md, and follow both.

I need a part the system does not have: [what it is, and what it is for].

First check https://design.imswarnil.com/components.json. If something there
already does this job, stop and tell me which.

If nothing does, write it the way the system would:
- one stylesheet, everything inside @layer sw.parts
- classes named sw-[part] and sw-[part]-[piece]
- state said with attributes (disabled, aria-current, aria-pressed, open), not classes
- tokens only: no colour, length of time, curve or z-index typed in by hand
- under the pointer it takes the soft ground; nothing grows and nothing gets a shadow
- anything that moves sits inside @media (prefers-reduced-motion: no-preference)
- it must not make a 390 pixel window scroll sideways

Give me the stylesheet, the HTML for each form it takes, and three sentences:
when to use it, when not to, and what it is not.
```

## Review a page against the rules

```text
Read https://design.imswarnil.com/rules.md.

Review the page below against it. Do not rewrite the page.

Give me a list. For each thing that breaks a rule:
- the line or the element
- which of the ten rules it breaks, or which line under "Never"
- the smallest change that fixes it

Put the ones a reader would notice first. Leave out matters of taste
the rule sheet does not cover. If the page keeps to all of it, say so in one line.

[paste the page, or its address]
```

## Write the words for a page

```text
Write the words for this page: [what the page is, and what a reader wants from it].

The voice: one person talking to another. Plain, specific, lower-key.
Short sentences. Say what a thing is before saying anything about it.

Rules:
- sentence case everywhere, headings and buttons included
- a button is a verb and what it acts on: "Send", "Copy link", "Watch the video"
- no em or en dashes, no emoji, no exclamation marks
- never: seamless, elevate, robust, leverage, delve, effortless, powerful, stunning, unlock, crafted
- never "Click here", "Submit", "Learn more", "Welcome to"
- say "video", never "film". Write "Resume" with no accents
- no claim you cannot back: no counts, no ratings, no praise from anyone

Give me: a title of six words or fewer, one line to go under it,
a heading and two or three sentences for each section, and the label for each button.
Then read it back and cut every sentence that would not be missed.
```

## A photograph for a thumbnail

```text
I need one photograph for the thumbnail of a video: [what the video is about].

Describe the photograph to take. It will be shown small, at sixteen by nine,
with nothing laid over it: no words, no shapes, no frame, no face cut out.
The picture has to say the subject on its own.

Tell me:
- the one thing in the frame, and where it sits
- where the camera is, and how close
- the light: which window or what time of day
- what is behind it, kept plain
- what to leave out of the frame

Give me three different photographs to choose from, each in four lines.
Real places and real things only. Nothing that has to be built or drawn afterwards.
```

## A picture from an image tool

```text
Write a brief for an image tool. The picture goes on a page that is black, white and grey,
so the picture is the only colour there and must not fight it.

The subject: [what the picture shows].

The brief must ask for:
- a photograph, not an illustration or a render
- natural light from one side, soft, no studio look
- a real place with ordinary things in it; nothing staged to look perfect
- muted colour, as a camera would record it; no teal and orange, no glow
- one subject, plain surroundings, room around it so the picture can be cropped
- sixteen by nine, level, at eye height

And must rule out, in words:
- any text, lettering, logo or watermark in the image
- borders, frames, graphic overlays, shapes, gradients
- people's faces, unless I ask for one

Give me the brief as one paragraph I can paste, under eighty words.
```

## A lower third for a video

```text
Read https://design.imswarnil.com/rules.md and
https://design.imswarnil.com/video/lower-thirds.md, and follow both.

Build a lower third in HTML and CSS for a 1920 by 1080 frame.
The name: [name]. The line under it: [what they do, or what this part is about].

It sits low on the left, inside the safe area. It is never centred.
It is one bar: the name in the heavier weight, the line under it in the second voice.
It arrives with one of the system's entrances from the left, on the glide curve,
stays for --sw-hold, and leaves more quickly than it came.
Greys only. The reader's own typeface. No shadow, no gradient, no shape behind it.

Give me one HTML file with a transparent page, and tell me
the length of time and the curve of each move, so it can be rebuilt in an editor.
```
