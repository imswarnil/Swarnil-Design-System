---
title: Lower thirds
summary: One bar, low on the left: a square, a name and one line. Ten ways to bring it in, five to take it out, and nothing else about it changes.
group: Over the picture
order: 20
css: lower
icon: text
---

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-in-slide sw-from-left sw-slow"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
:::

## One construction

A lower third is a bar low on the left of the frame, with three things in it.

- **The square.** The letter of the mark, or an icon that says what the line is, or a number.
- **The name.** One line, heavy. Who is talking, or what this is.
- **The line under it.** One line, lighter. It can be left out.

```html
<div class="sw-v-lower">
  <span class="sw-v-lower-tile">S</span>
  <span class="sw-v-lower-text">
    <b class="sw-v-lower-name">Swarnil Singhai</b>
    <small class="sw-v-lower-line">imswarnil.com</small>
  </span>
</div>
```

That is every lower third in every video. It is never centred, never on the right and never three lines. A viewer who has seen one knows where to look for the next, and that is worth more than any one of them being clever.

What does change is **how it arrives**, and that is not part of the bar: it is an entrance from [the motion page](/motion/entrances/), written as classes beside `sw-v-lower`.

## How it arrives

Ten entrances. Each takes one video beat, `sw-slow`, on the glide curve: it is in place almost at once and you watch it come to rest. Press **Replay** on a stage to see it again.

Pick one for a video and use it for every lower third in that video.

| Entrance | Classes beside `sw-v-lower` | When |
| --- | --- | --- |
| Slide, left to right | `sw-in-slide sw-from-left sw-slow` | The standard. When in doubt, this one |
| Slide, right to left | `sw-in-slide sw-from-right sw-slow` | When the cut before it moved leftwards |
| Slide up | `sw-in-slide sw-from-bottom sw-slow` | Quieter. For a talk, an interview |
| Slide fade, left to right | `sw-in-fade sw-from-left sw-slow` | Softer than a slide: it travels a short way and clears |
| Slide fade, right to left | `sw-in-fade sw-from-right sw-slow` | The same, from the other side |
| Line | `sw-in-line sw-from-left sw-slow` | One drawn edge crosses and leaves the bar behind it |
| Line and words | on the parts, see below | A hairline draws, then the words come out of it |
| Blur, left to right | `sw-in-blur sw-from-left sw-slow` | Over slow footage: a walk, a landscape |
| Blur, right to left | `sw-in-blur sw-from-right sw-slow` | The same, from the other side |
| Wipe | `sw-in-wipe sw-from-left sw-slow` | Nothing moves but the edge. The plainest |

### Slide, left to right

The bar comes out from behind its own left edge, whole. It appears from a line, not from the side of the screen.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-in-slide sw-from-left sw-slow"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
:::

### Slide, right to left

The same bar in the same place, opening the other way: it comes out from behind its own right edge. It still sits on the left.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-in-slide sw-from-right sw-slow"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
:::

### Slide up

It rises out of its own bottom edge.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/photos/desk-hands.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-in-slide sw-from-bottom sw-slow"><span class="sw-v-lower-tile">{{icon talk}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Naming things before building them</b><small class="sw-v-lower-line">Talking about</small></span></div>
</div>
:::

### Slide fade, left to right

It travels a short way, forty pixels at 1080p, and clears as it goes. There is no hard edge, so it suits a soft picture.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/photos/canal-evening.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-in-fade sw-from-left sw-slow"><span class="sw-v-lower-tile">{{icon pin}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">The old town</b><small class="sw-v-lower-line">Recorded here</small></span></div>
</div>
:::

### Slide fade, right to left

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/photos/city-bench.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-in-fade sw-from-right sw-slow"><span class="sw-v-lower-tile">{{icon globe}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">imswarnil.com</b><small class="sw-v-lower-line">The written version is here</small></span></div>
</div>
:::

### Line

A wipe with its edge drawn. A line the colour of the words is there on the first frame, crosses the bar, and is gone by the last.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/photos/camera-street.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-in-line sw-from-left sw-slow"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
:::

### Line and words

Words only, on a darkened lower edge. A hairline draws from left to right. The name comes up out of it and the second line drops down from it. This one is built from three entrances, one on each part, with `sw-after` to order them.

::: example flush replay
<div class="sw-v-frame sw-v-shade">
<img class="sw-v-ground" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-v-lower-plain"><span class="sw-v-lower-text"><b class="sw-v-lower-name sw-in-slide sw-from-bottom sw-slow sw-after-3">The road down to the water</b><i class="sw-v-lower-rule sw-in-wipe sw-from-left sw-slow"></i><small class="sw-v-lower-line sw-in-slide sw-from-top sw-slow sw-after-5">Day three</small></span></div>
</div>
:::

### Blur, left to right

It comes into focus as it drifts into place.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/photos/mountain-road.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-in-blur sw-from-left sw-slow"><span class="sw-v-lower-tile">{{icon audio}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Name of the track</b><small class="sw-v-lower-line">Who made it, and the licence</small></span></div>
</div>
:::

### Blur, right to left

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/photos/alley.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-in-blur sw-from-right sw-slow"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
:::

### Wipe

The bar does not move. An edge crosses it from the left and it is there.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/photos/desk-minimal.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-in-wipe sw-from-left sw-slow"><span class="sw-v-lower-tile sw-v-lower-tile-no">02</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">The part nobody records</b><small class="sw-v-lower-line">Chapter 2 of 3</small></span></div>
</div>
:::

## The ground, then the words

Any of the ten can be taken one step further: the bar arrives, and the words follow three beats behind it, each rising from its own baseline. The bar is still settling when the name starts, so the two read as one movement. [Sequences](/motion/sequences/) builds this up a class at a time.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-in-slide sw-from-left sw-slow"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text sw-stagger sw-after-3"><b class="sw-v-lower-name sw-in-slide sw-from-bottom">Swarnil Singhai</b><small class="sw-v-lower-line sw-in-slide sw-from-bottom">imswarnil.com</small></span></div>
</div>
:::

## How it leaves

Faster than it came, on the leaving curve, and in the direction it came from or straight out. Each of these waits a second here so that you can see it go.

| Exit | Classes | Goes with |
| --- | --- | --- |
| Slide away | `sw-out-slide sw-to-left` | Any slide |
| Fade away | `sw-out-fade sw-to-left` | Any slide fade. Also the safe one for everything |
| Wipe away | `sw-out-wipe sw-to-left` | Wipe, line |
| Blur away | `sw-out-blur` | Blur |
| Slide down | `sw-out-slide sw-to-bottom` | Slide up |

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-out-slide sw-to-left" style="--sw-out-delay: 1s"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
:::

::: example replay
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-out-fade sw-to-left" style="--sw-out-delay: 1s"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/camera-street.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-out-wipe sw-to-left" style="--sw-out-delay: 1s"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/mountain-road.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-out-blur" style="--sw-out-delay: 1s"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/desk-hands.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-out-slide sw-to-bottom" style="--sw-out-delay: 1s"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
:::

## Arrive, stay, leave

Put an entrance and an exit on the same bar and it does all three: in, held for `--sw-hold`, out. Four seconds is the default and is right for a name and one line. Here it is set to two and a half so the stage does not keep you waiting.

::: example flush replay open
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-in-slide sw-from-left sw-slow sw-out-slide sw-to-left" style="--sw-hold: 2.5s"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
:::

How long to hold: four seconds for up to six words, and a second more for every three words after that. A lower third that needs more than eight seconds has too much in it.

## What goes in it

The same bar says different things. The square tells the viewer which.

::: example 
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/desk-hands.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile">{{icon talk}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Naming things first</b><small class="sw-v-lower-line">Talking about</small></span></div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/desk-minimal.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile sw-v-lower-tile-no">02</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">The part nobody records</b><small class="sw-v-lower-line">Chapter 2 of 3</small></span></div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/canal-evening.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile">{{icon pin}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">The old town</b><small class="sw-v-lower-line">Recorded here</small></span></div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/city-bench.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile">{{icon globe}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">imswarnil.com</b><small class="sw-v-lower-line">The written version is here</small></span></div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/mountain-road.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile">{{icon audio}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Name of the track</b><small class="sw-v-lower-line">Who made it, and the licence</small></span></div>
</div>
:::

| It says | The square | The name | The line |
| --- | --- | --- | --- |
| Who is talking | The mark's letter | Their name | What they do, or where to find them |
| What this part is about | A speech mark | The topic | "Talking about" |
| A chapter | Its number | The chapter's name, as it is written under the video | "Chapter 2 of 3" |
| A place | A pin | The place | "Recorded here", or the day of the trip |
| An address | A globe | The address, short enough to type | What is there |
| Music | A note | The track | Who made it, and the licence, as the licence asks |

For a place on the internet with a mark of its own, see [Social](/video/social/).

### One line

Leave the second line out and the bar closes up round the name.

::: example 
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b></span></div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/desk-coffee.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile">{{icon info}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Recorded in one take</b></span></div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-text"><b class="sw-v-lower-name">No square, one line</b></span></div>
</div>
:::

## Four grounds

The bar is the page's colour unless the picture gives it a reason not to be.

::: example 
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-v-lower-soft"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/desk-minimal.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-v-lower-ink"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
<div class="sw-v-frame sw-v-shade" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-v-lower-plain"><span class="sw-v-lower-text"><b class="sw-v-lower-name">The road down</b><i class="sw-v-lower-rule"></i><small class="sw-v-lower-line">Day three</small></span></div>
</div>
:::

| Ground | Class | Use it when |
| --- | --- | --- |
| The page's colour | none | Nearly always |
| Soft | `sw-v-lower-soft` | The picture behind is already white, and the bar needs an edge |
| Ink | `sw-v-lower-ink` | The picture is pale or busy and a light bar would be lost |
| Words only | `sw-v-lower-plain`, with `sw-v-shade` on the frame | A quiet shot that a bar would spoil. White words, a rule between them |

One ground per video, like the entrance.

## In a short

The same bar in a tall frame. It sits a fifth of the way up, clear of the title the app draws along the bottom.

::: example replay
<div class="sw-v-frame sw-v-frame-tall">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<div class="sw-v-lower sw-in-slide sw-from-left sw-slow"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
:::

## The words

- The name is the person's name as they write it, or the fewest words that say what this is. Twenty-eight characters at most.
- The line is one fact. Forty characters at most. No full stop.
- Sentence case. No capitals for emphasis.
- An address is written the way it is typed: `imswarnil.com`, with nothing before it.
- A chapter's name is the same words as in the chapter list under the video, so the two agree.

## Rules

::: do
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<div class="sw-v-lower"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
---
Low on the left, one at a time, clear of the face.
:::
::: dont
<div class="sw-v-frame" style="max-width:22rem">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<div class="sw-v-lower" style="left:50%;translate:-50% 0"><span class="sw-v-lower-tile">S</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
---
Centred. It is in a different place from every other lower third, and under the chin of the person it names.
:::
::: do
One entrance for the whole video. The fourth lower third arrives exactly as the first did.
:::
::: dont
A new entrance each time, to keep things interesting. The viewer starts watching the bars and stops reading them.
:::

- Never two on screen at once. If two people are talking, name one, let it leave, then name the other.
- Never over a face, a hand that is doing something, or words that are already in the shot.
- Say it out loud as well. A lower third helps a viewer with the sound off; it does not replace telling a listener who is speaking.
- Bring it in once the person has started talking, not on the cut. A beat after the cut is enough.
