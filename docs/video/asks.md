---
title: Asks
summary: Like, share, subscribe, comment, the next one, another place. Small and low on the right while the picture goes on, or a whole scene of its own, where an icon opens into its word.
group: Over the picture
order: 25
css: ask
icon: megaphone
---

::: example flush replay
<div class="sw-v-frame sw-v-frame-page" data-sw-theme="light">
<div class="sw-v-ask-scene">
<div class="sw-v-ask-row">
<span class="sw-v-ask-morph sw-in-build"><span class="sw-v-ask-tile">{{icon thumb}}</span><span class="sw-v-ask-word"><b>Like</b></span></span>
<span class="sw-v-ask-morph sw-in-build"><span class="sw-v-ask-tile">{{icon talk}}</span><span class="sw-v-ask-word"><b>Comment</b></span></span>
<span class="sw-v-ask-morph sw-in-build"><span class="sw-v-ask-tile">{{icon share}}</span><span class="sw-v-ask-word"><b>Share</b></span></span>
</div>
</div>
</div>
:::

An ask is the few seconds in which a video asks the viewer for something. It comes in two sizes: a whole scene on a plain ground, when the video stops for it, and a small piece low on the right, while the picture goes on.

## A scene, or the small one

A scene takes the picture away. So it goes where the video stops anyway: at the end, before the end screen, or in the pause between two parts. Everywhere else the small one stands over the picture while the person goes on talking.

::: do
<div class="sw-v-frame sw-v-frame-page" data-sw-theme="light"><div class="sw-v-ask-scene"><span class="sw-v-ask-morph"><span class="sw-v-ask-tile">{{icon bell}}</span><span class="sw-v-ask-word"><b>Subscribe</b></span></span></div></div>
---
A scene at the end, when the talking is done. Nothing is behind it, so it can be large and in the middle.
:::
::: dont
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><div class="sw-v-ask-scene" style="background: none"><span class="sw-v-ask-morph"><span class="sw-v-ask-tile">{{icon bell}}</span><span class="sw-v-ask-word"><b>Subscribe</b></span></span></div></div>
---
A scene laid over the picture. That large and in the middle, it covers the person who is talking.
:::
::: do
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-like"><span class="sw-v-ask-tile">{{icon thumb}}</span><span class="sw-v-ask-text"><b>Like this video</b></span></div></div>
---
The small one while the video goes on. Low on the right, one line, and the person is still there.
:::
::: dont
A scene in the middle of a sentence. It cuts away from somebody who has not finished.
:::

| | A scene | The small one |
| --- | --- | --- |
| When | The end of a video, or the pause between two parts | Any time after the video has given something |
| Behind it | A plain ground: white, or ink | The picture, which goes on |
| Where | The middle of the frame, large | Low on the right, one line |
| How long | Two to four seconds, and then a cut | Three to six seconds, and it leaves the way it came |
| In one video | One, or two | Four at the most |

A video has no reader and no theme, so say which ground a scene stands on: `data-sw-theme="light"` on the frame for white, `data-sw-theme="dark"` for ink.

## The morph

An icon alone, which then opens into its word. The round button lands and waits. Then it opens from its own middle, so the icon slides to the start while the word is uncovered behind it.

::: example two replay nocode
<div><div class="sw-v-frame sw-v-frame-page" data-sw-theme="light"><div class="sw-v-ask-scene"><span class="sw-v-ask-morph sw-in-build"><span class="sw-v-ask-tile">{{icon thumb}}</span><span class="sw-v-ask-word"><b>Like</b></span></span></div></div><p class="sw-small"><b>Like.</b> The thumb, then the word</p></div>
<div><div class="sw-v-frame sw-v-frame-page" data-sw-theme="light"><div class="sw-v-ask-scene"><span class="sw-v-ask-morph sw-in-build" style="--sw-in-delay: 0.4s"><span class="sw-v-ask-tile">{{icon talk}}</span><span class="sw-v-ask-word"><b>Comment</b></span></span></div></div><p class="sw-small"><b>Comment.</b> The bubble, then the word</p></div>
<div><div class="sw-v-frame sw-v-frame-page" data-sw-theme="light"><div class="sw-v-ask-scene"><span class="sw-v-ask-morph sw-in-build" style="--sw-in-delay: 0.8s"><span class="sw-v-ask-tile">{{icon share}}</span><span class="sw-v-ask-word"><b>Share</b></span></span></div></div><p class="sw-small"><b>Share.</b> The arrow, then the word</p></div>
<div><div class="sw-v-frame sw-v-frame-page" data-sw-theme="light"><div class="sw-v-ask-scene"><span class="sw-v-ask-morph sw-in-build" style="--sw-in-delay: 1.2s"><span class="sw-v-ask-tile">{{icon bell}}</span><span class="sw-v-ask-word"><b>Subscribe</b></span></span></div></div><p class="sw-small"><b>Subscribe.</b> The bell, then the word</p></div>
:::

::: track 6200
The button lands | 0 | 400
Alone | 400 | 800
It opens into the word | 800 | 1500
Still | 1500 | 5500
It closes | 5500 | 5900
The button goes | 5900 | 6140
:::

::: raw
<ol class="ds-k-beats"><li><b>0</b>The button lands</li><li><b>12</b>Alone</li><li><b>24</b>It starts to open</li><li><b>45</b>Open</li><li><b>165</b>It closes</li><li><b>184</b>Gone</li></ol>
:::

```html
<div class="sw-v-frame sw-v-frame-page" data-sw-theme="light">
  <div class="sw-v-ask-scene">
    <span class="sw-v-ask-morph sw-in-build sw-out-build">
      <span class="sw-v-ask-tile">{{icon thumb}}</span>
      <span class="sw-v-ask-word"><b>Like</b></span>
    </span>
  </div>
</div>
```

`sw-in-build` plays it. With `sw-out-build` beside it the pill stays for `--sw-hold`, closes back into the button, and goes. Without, it stays open until the cut.

## White, or ink

White is the plain one, and the one to start with. Ink is for the end of a video that was dark, where a white frame would be a flash.

::: example two replay nocode
<div><div class="sw-v-frame sw-v-frame-page" data-sw-theme="dark"><div class="sw-v-ask-scene"><span class="sw-v-ask-morph sw-in-build"><span class="sw-v-ask-tile">{{icon talk}}</span><span class="sw-v-ask-word"><b>Comment</b></span></span></div></div><p class="sw-small"><b>Comment,</b> on ink</p></div>
<div><div class="sw-v-frame sw-v-frame-page" data-sw-theme="dark"><div class="sw-v-ask-scene"><span class="sw-v-ask-morph sw-in-build" style="--sw-in-delay: 0.4s"><span class="sw-v-ask-tile">{{icon bell}}</span><span class="sw-v-ask-word"><b>Subscribe</b></span></span></div></div><p class="sw-small"><b>Subscribe,</b> on ink</p></div>
:::

## Three in a row

In `sw-v-ask-row` the buttons land a beat apart and then open one after another, twelve frames apart. Three is the most a row holds.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page" data-sw-theme="dark">
<div class="sw-v-ask-scene">
<div class="sw-v-ask-row" style="--sw-hold: 2.5s">
<span class="sw-v-ask-morph sw-in-build sw-out-build"><span class="sw-v-ask-tile">{{icon thumb}}</span><span class="sw-v-ask-word"><b>Like</b></span></span>
<span class="sw-v-ask-morph sw-in-build sw-out-build"><span class="sw-v-ask-tile">{{icon talk}}</span><span class="sw-v-ask-word"><b>Comment</b></span></span>
<span class="sw-v-ask-morph sw-in-build sw-out-build"><span class="sw-v-ask-tile">{{icon share}}</span><span class="sw-v-ask-word"><b>Share</b></span></span>
</div>
</div>
</div>
:::

::: track 5600
Three buttons land | 0 | 560
Like opens | 800 | 1500
Comment opens | 1200 | 1900
Share opens | 1600 | 2300
Still | 2300 | 4000
They close, in the same order | 4000 | 5440
:::

::: raw
<ol class="ds-k-beats"><li><b>0</b>The first button</li><li><b>2</b>The second</li><li><b>5</b>The third</li><li><b>24</b>Like opens</li><li><b>36</b>Comment opens</li><li><b>48</b>Share opens</li><li><b>69</b>All three open</li></ol>
:::

## Written

The second style, with no button in it. The icon is drawn a line at a time and stands alone. Then its lines run back the way they came while the word is uncovered from the left, in the same place.

::: example two replay nocode
<div><div class="sw-v-frame sw-v-frame-page" data-sw-theme="light"><div class="sw-v-ask-scene"><span class="sw-v-ask-write sw-in-build"><svg viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/></svg><b>Comment</b></span></div></div><p class="sw-small"><b>Comment.</b> The bubble is drawn, and is then the word</p></div>
<div><div class="sw-v-frame sw-v-frame-page" data-sw-theme="dark"><div class="sw-v-ask-scene"><span class="sw-v-ask-write sw-in-build" style="--sw-in-delay: 0.6s"><svg viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M10.268 21a2 2 0 0 0 3.464 0"/><path pathLength="1" d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/></svg><b>Subscribe</b></span></div></div><p class="sw-small"><b>Subscribe.</b> The bell, on ink</p></div>
:::

::: track 2200
The icon is drawn | 0 | 560
Alone | 560 | 1100
Its lines run back | 1100 | 1340
The word is uncovered | 1260 | 1960
:::

::: raw
<ol class="ds-k-beats"><li><b>0</b>The first line</li><li><b>17</b>Drawn</li><li><b>33</b>The lines run back</li><li><b>38</b>The word starts</li><li><b>59</b>The word alone</li></ol>
:::

The icon is written out as an `<svg>`, so that each of its lines can be drawn. Give every line `pathLength="1"`.

```html
<span class="sw-v-ask-write sw-in-build">
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path pathLength="1" d="..."/>
  </svg>
  <b>Comment</b>
</span>
```

Use the morph for a thing to press, and this for a thing to do.

## Subscribe, pressed

The button as the platform draws it, pressed for the viewer. It sinks a little and goes quiet. The word changes to Subscribed, with a tick that draws itself, and the bell beside it takes the ink and rings once.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page" data-sw-theme="light">
<div class="sw-v-ask-scene">
<span class="sw-v-ask-who sw-in-fade sw-from-bottom"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span>Swarnil Singhai</span>
<span class="sw-v-ask-tap sw-in-build" style="--sw-in-delay: 0.24s"><span class="sw-v-ask-btn"><span>Subscribe</span><span>Subscribed<svg viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M4 12l5 5L20 6"/></svg></span></span><span class="sw-v-ask-bell">{{icon bell}}</span></span>
</div>
</div>
:::

::: track 3600
The name | 0 | 400
The button, the bell | 240 | 800
It is pressed | 1640 | 2040
The word changes | 1740 | 2300
The tick is drawn | 2040 | 2440
The bell rings | 2340 | 3390
:::

::: raw
<ol class="ds-k-beats"><li><b>0</b>The name</li><li><b>7</b>The button</li><li><b>12</b>The bell</li><li><b>49</b>Pressed</li><li><b>57</b>Subscribed comes up</li><li><b>61</b>The tick</li><li><b>70</b>The bell rings</li><li><b>102</b>Still</li></ol>
:::

```html
<div class="sw-v-ask-scene">
  <span class="sw-v-ask-who sw-in-fade">
    <span class="sw-v-ask-tile">S<img class="sw-v-face" src="me.jpg" alt=""></span>
    Swarnil Singhai
  </span>
  <span class="sw-v-ask-tap sw-in-build">
    <span class="sw-v-ask-btn">
      <span>Subscribe</span>
      <span>Subscribed<svg viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M4 12l5 5L20 6"/></svg></span>
    </span>
    <span class="sw-v-ask-bell">{{icon bell}}</span>
  </span>
</div>
```

The button holds both words, one over the other. Leave the bell out and the scene ends on the tick.

## Check out my website

An address bar. The address is typed into it, a letter every three frames. Then a pointer arrives and presses the button at its end.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page" data-sw-theme="light">
<div class="sw-v-ask-scene">
<span class="sw-v-ask-says sw-in-fade sw-from-bottom">Check out my website</span>
<span class="sw-v-ask-url sw-in-build" style="--sw-in-delay: 0.24s">{{icon globe}}<span class="sw-v-ask-type" role="img" aria-label="imswarnil.com"><i>i</i><i>m</i><i>s</i><i>w</i><i>a</i><i>r</i><i>n</i><i>i</i><i>l</i><i>.</i><i>c</i><i>o</i><i>m</i></span><span class="sw-v-ask-tile">{{icon go}}</span><svg class="sw-v-ask-pointer" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z"/><path pathLength="1" d="M7.2 2.2 8 5.1"/><path pathLength="1" d="m5.1 8-2.9-.8"/><path pathLength="1" d="M14 4.1 12 6"/><path pathLength="1" d="m6 12-1.9 2"/></svg></span>
</div>
</div>
:::

::: track 3600
The line above | 0 | 400
The bar opens | 240 | 940
The address is typed | 940 | 2240
The pointer comes | 1940 | 2640
It presses | 2640 | 2880
A ring leaves the button | 2740 | 3440
:::

::: raw
<ol class="ds-k-beats"><li><b>0</b>The line above</li><li><b>7</b>The bar opens</li><li><b>28</b>The first letter</li><li><b>58</b>The pointer sets off</li><li><b>67</b>The last letter</li><li><b>79</b>It presses</li><li><b>103</b>Still</li></ol>
:::

```html
<span class="sw-v-ask-url sw-in-build">
  {{icon globe}}
  <span class="sw-v-ask-type" role="img" aria-label="imswarnil.com">
    <i>i</i><i>m</i><i>s</i><i>w</i><i>a</i><i>r</i><i>n</i><i>i</i><i>l</i><i>.</i><i>c</i><i>o</i><i>m</i>
  </span>
  <span class="sw-v-ask-tile">{{icon go}}</span>
  <svg class="sw-v-ask-pointer" viewBox="0 0 24 24" aria-hidden="true">...</svg>
</span>
```

Each letter is an element of its own, and the label on the group says the address whole. The pointer waits for thirteen letters. For an address of another length, say how many: `--sw-v-ask-n: 18`, up to twenty.

## Watch this next

The next video lands as a small tile, waits, and grows into the frame it is. Its name comes up under it, and a line runs out for as long as the scene is held.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page" data-sw-theme="light">
<div class="sw-v-ask-scene">
<img class="sw-v-ask-pic sw-in-build" src="/assets/photos/desk-notebook.jpg" alt="">
<span class="sw-v-ask-text sw-in-fade sw-from-bottom" style="--sw-in-delay: 1.3s"><small>Watch this next</small><b>The part I left out</b></span>
<i class="sw-v-ask-time sw-in-fade" style="--sw-in-delay: 1.5s; --sw-hold: 5s"></i>
</div>
</div>
:::

::: track 7000
A small tile lands | 0 | 400
It grows into the frame | 700 | 1400
Its name | 1300 | 1700
The line runs out | 1900 | 6900
:::

::: raw
<ol class="ds-k-beats"><li><b>0</b>A small tile</li><li><b>21</b>It grows</li><li><b>39</b>Its name</li><li><b>42</b>Full size</li><li><b>57</b>The line starts</li><li><b>207</b>The cut</li></ol>
:::

```html
<div class="sw-v-ask-scene">
  <img class="sw-v-ask-pic sw-in-build" src="next.jpg" alt="">
  <span class="sw-v-ask-text sw-in-fade" style="--sw-in-delay: 1.3s"><small>Watch this next</small><b>The part I left out</b></span>
  <i class="sw-v-ask-time sw-in-fade" style="--sw-in-delay: 1.5s; --sw-hold: 5s"></i>
</div>
```

`--sw-hold` on the line is how long it takes to run out. Cut when it has.

## Scenes, upright and square

In a short and in a cut for a feed every piece is a size smaller, and three in a row are three in a column.

::: example grid replay nocode
<div><div class="sw-v-frame sw-v-frame-tall sw-v-frame-page" data-sw-theme="light" style="max-width:15rem;margin-inline:auto"><div class="sw-v-ask-scene"><div class="sw-v-ask-row"><span class="sw-v-ask-morph sw-in-build"><span class="sw-v-ask-tile">{{icon thumb}}</span><span class="sw-v-ask-word"><b>Like</b></span></span><span class="sw-v-ask-morph sw-in-build"><span class="sw-v-ask-tile">{{icon talk}}</span><span class="sw-v-ask-word"><b>Comment</b></span></span><span class="sw-v-ask-morph sw-in-build"><span class="sw-v-ask-tile">{{icon share}}</span><span class="sw-v-ask-word"><b>Share</b></span></span></div></div></div><p class="sw-small"><b>Upright.</b> Three in a column</p></div>
<div><div class="sw-v-frame sw-v-frame-tall sw-v-frame-page" data-sw-theme="dark" style="max-width:15rem;margin-inline:auto"><div class="sw-v-ask-scene"><span class="sw-v-ask-says sw-in-fade sw-from-bottom">Check out my website</span><span class="sw-v-ask-url sw-in-build" style="--sw-in-delay: 0.24s">{{icon globe}}<span class="sw-v-ask-type" role="img" aria-label="imswarnil.com"><i>i</i><i>m</i><i>s</i><i>w</i><i>a</i><i>r</i><i>n</i><i>i</i><i>l</i><i>.</i><i>c</i><i>o</i><i>m</i></span><span class="sw-v-ask-tile">{{icon go}}</span><svg class="sw-v-ask-pointer" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z"/><path pathLength="1" d="M7.2 2.2 8 5.1"/><path pathLength="1" d="m5.1 8-2.9-.8"/><path pathLength="1" d="M14 4.1 12 6"/><path pathLength="1" d="m6 12-1.9 2"/></svg></span></div></div><p class="sw-small"><b>Upright.</b> The address, on ink</p></div>
<div><div class="sw-v-frame sw-v-frame-square sw-v-frame-page" data-sw-theme="light" style="max-width:20rem;margin-inline:auto"><div class="sw-v-ask-scene"><span class="sw-v-ask-who sw-in-fade sw-from-bottom"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span>Swarnil Singhai</span><span class="sw-v-ask-tap sw-in-build" style="--sw-in-delay: 0.24s"><span class="sw-v-ask-btn"><span>Subscribe</span><span>Subscribed<svg viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M4 12l5 5L20 6"/></svg></span></span><span class="sw-v-ask-bell">{{icon bell}}</span></span></div></div><p class="sw-small"><b>Square.</b> Subscribe, pressed</p></div>
:::

## The small one

Over the picture, low on the right. **Build** is the entrance made for each of the small asks, and it means something different to each: press Replay.

::: play flush build right
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<div class="sw-v-ask sw-v-ask-sub" data-ds-play><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-ask-btn">Subscribe</span><span class="sw-v-ask-bell">{{icon bell}}</span></div>
</div>
:::

## Left tells, right asks

A lower third tells you something and stands on the left. An ask wants something from you and stands on the right, low, on the same line, in the corner of the line words keep to. Which side a thing arrives on says which kind it is before a word of it is read.

::: anatomy flush
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/photos/desk-hands.jpg" alt="" loading="lazy">
<i class="sw-v-guides"></i>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
<p class="sw-v-caption sw-v-caption-up">So write it down before you open the editor.</p>
<div class="sw-v-ask sw-v-ask-like"><span class="sw-v-ask-tile">{{icon thumb}}</span><span class="sw-v-ask-text"><b>Like this video</b></span></div>
</div>
---
.sw-v-lower | A lower third | Low on the left. It tells: who, what, where | top
.sw-v-ask | An ask | Low on the right, on the same line. It asks | top
.sw-v-caption | Captions | Low in the middle, raised while either of the other two is up | top
.sw-v-mark | The mark | Top right, as always. An ask never goes up there | left
:::

The two are drawn together here to show the places. In a video they are never up at the same moment: one thing at a time.

```html
<div class="sw-v-ask sw-v-ask-like sw-in-build sw-out-build">
  <span class="sw-v-ask-tile">{{icon thumb}}</span>
  <span class="sw-v-ask-text"><b>Like this video</b></span>
</div>
```

## Six asks, six shapes

Each has a shape that is its own, so it is known before it is read, and one short entrance that belongs to it.

::: example two replay nocode
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-like sw-in-build sw-out-build" style="--sw-hold: 2.5s"><span class="sw-v-ask-tile">{{icon thumb}}</span><span class="sw-v-ask-text"><b>Like this video</b></span></div></div><p class="sw-small"><b>Like.</b> One button of ink. It lands a little past its size and settles, and the thumb nods once: <code>sw-v-ask-like</code></p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/desk-cafe.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-share sw-in-build sw-out-build" style="--sw-hold: 2.5s; --sw-in-delay: 0.5s"><span class="sw-v-ask-text"><b>Share this video</b><small>With one person who would use it</small></span><span class="sw-v-ask-tile">{{icon send}}</span></div></div><p class="sw-small"><b>Share.</b> A pill that ends in a round button, the way a message does. The button is there first and the pill opens out of it: <code>sw-v-ask-share</code></p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-sub sw-in-build sw-out-build" style="--sw-hold: 3.4s; --sw-in-delay: 1s"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-ask-btn">Subscribe</span><span class="sw-v-ask-bell">{{icon bell}}</span></div></div><p class="sw-small"><b>Subscribe.</b> A bar that starts at the face. Two beats later the button is pressed and the bell takes the ink and rings: <code>sw-v-ask-sub</code></p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/desk-minimal.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-comment sw-in-build sw-out-build" style="--sw-hold: 3s; --sw-in-delay: 1.5s"><span class="sw-v-ask-text"><b>What would you have left out?</b><small>{{icon talk}}Tell me in the comments</small></span></div></div><p class="sw-small"><b>Comment.</b> A speech bubble, with one corner left sharp. It grows out of that corner. It holds a question, not an instruction: <code>sw-v-ask-comment</code></p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/coast-cliffs.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-next sw-in-build sw-out-build" style="--sw-hold: 4s; --sw-in-delay: 2s"><img class="sw-v-ask-pic" src="/assets/photos/desk-notebook.jpg" alt=""><span class="sw-v-ask-text"><small>Next</small><b>The part I left out</b></span><i class="sw-v-ask-time"></i></div></div><p class="sw-small"><b>The next one.</b> Its picture on a mat. It slides in from the edge, and a line runs out for as long as it is up: <code>sw-v-ask-next</code></p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/canal-evening.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-follow sw-in-build sw-out-build" style="--sw-hold: 2.5s; --sw-in-delay: 2.5s">{{brand instagram}}<span class="sw-v-ask-text"><b>@imswarnil</b><small>Instagram</small></span></div></div><p class="sw-small"><b>Another place.</b> A pill led by the place's own mark. It comes up from below and the mark lands in it: <code>sw-v-ask-follow</code></p></div>
:::

| Ask | Beside `sw-v-ask` | Its shape | Stays | Leaves |
| --- | --- | --- | --- | --- |
| Like this video | `sw-v-ask-like` | A button of ink, a thumb in a round window | 3 seconds | Shrinks a little and clears |
| Share this video | `sw-v-ask-share` | A pill of the page's colour that ends in a round button | 4 seconds | Closes back into the button |
| Subscribe | `sw-v-ask-sub` | A bar: the face, the name, a button, the bell | 5 seconds, for both beats | Closes back into the face |
| Leave a comment | `sw-v-ask-comment` | A speech bubble with one sharp corner | 5 seconds. It is a question and has to be read | Folds back into the corner |
| Watch the next one | `sw-v-ask-next` | A picture on a mat, its name, a line that runs out | 6 seconds | Slides back out to the right |
| Follow somewhere else | `sw-v-ask-follow` | A pill led by a mark, then the handle | 4 seconds | Goes back down |

`--sw-hold` on the ask is how long it stays. With `sw-out-build` beside `sw-in-build` it arrives, stays that long, and leaves the way it came.

## Subscribe, in two beats

First the ask, then what to do after it. The button holds the ink for the first beat. Then it is pressed and goes quiet, and the bell beside it takes the ink and rings once.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<div class="sw-v-ask sw-v-ask-sub sw-in-build sw-out-build" style="--sw-hold: 3.6s"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-ask-btn">Subscribe</span><span class="sw-v-ask-bell">{{icon bell}}</span></div>
</div>
:::

::: track 5600
The face | 0 | 400
The bar opens | 150 | 700
The name, the button | 350 | 830
The button is pressed | 1400 | 1800
The bell rings | 1640 | 2690
Still | 2690 | 4300
It leaves | 4300 | 5000
:::

```html
<div class="sw-v-ask sw-v-ask-sub sw-in-build sw-out-build">
  <span class="sw-v-ask-tile">S<img class="sw-v-face" src="me.jpg" alt=""></span>
  <span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span>
  <span class="sw-v-ask-btn">Subscribe</span>
  <span class="sw-v-ask-bell">{{icon bell}}</span>
</div>
```

The square holds [the face](/video/mark/#the-square-holds-a-face), as it does in a lower third. Leave the bell out and it is one beat.

## When, in a whole video

Each ask once, after the video has given the viewer a reason, and said out loud at the same moment.

::: track 600 minutes
Who is talking, on the left | 20 | 26
Like, after the first thing worth it | 95 | 98
A question for the comments | 300 | 305
Subscribe, once it has earned it | 470 | 475
The next one | 560 | 566
The end screen | 580 | 600
:::

Four asks in ten minutes is the most. A video that asks every minute is an advert for itself.

## Upright

The right-hand side of a short is the app's own like, comment and share buttons. So an ask stops short of them and stands on the raised line, where a lower third stands in a short. The subscribe bar is too long for the width and is set in two rows.

::: example grid replay nocode
<div><div class="sw-v-frame sw-v-frame-tall" style="max-width:15rem;margin-inline:auto"><img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy" style="object-position:62% 50%"><i class="sw-v-guides sw-v-guides-cover"></i><div class="sw-v-ask sw-v-ask-like sw-in-build sw-out-build" style="--sw-hold: 2.5s"><span class="sw-v-ask-tile">{{icon thumb}}</span><span class="sw-v-ask-text"><b>Like this video</b></span></div></div></div>
<div><div class="sw-v-frame sw-v-frame-tall" style="max-width:15rem;margin-inline:auto"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><i class="sw-v-guides sw-v-guides-cover"></i><div class="sw-v-ask sw-v-ask-sub sw-in-build sw-out-build" style="--sw-hold: 3.4s; --sw-in-delay: 0.6s"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-ask-btn">Subscribe</span><span class="sw-v-ask-bell">{{icon bell}}</span></div></div></div>
<div><div class="sw-v-frame sw-v-frame-tall" style="max-width:15rem;margin-inline:auto"><img class="sw-v-ground" src="/assets/photos/alley.jpg" alt="" loading="lazy"><i class="sw-v-guides sw-v-guides-cover"></i><div class="sw-v-ask sw-v-ask-comment sw-in-build sw-out-build" style="--sw-hold: 3s; --sw-in-delay: 1.2s"><span class="sw-v-ask-text"><b>Which street was this?</b><small>{{icon talk}}Tell me in the comments</small></span></div></div></div>
:::

In a short the app already has those three buttons, and they are right beside your ask. Say what to press and let the app's own button be the thing that is pressed.

## In a cut for a feed

Square and four by five: low on the right, on the same line as the bar on the left.

::: example two replay nocode
<div><div class="sw-v-frame sw-v-frame-square" style="max-width:20rem;margin-inline:auto"><img class="sw-v-ground" src="/assets/photos/desk-coffee.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-share sw-in-build sw-out-build" style="--sw-hold: 2.5s"><span class="sw-v-ask-text"><b>Share this video</b><small>With one person who would use it</small></span><span class="sw-v-ask-tile">{{icon send}}</span></div></div></div>
<div><div class="sw-v-frame sw-v-frame-feed" style="max-width:20rem;margin-inline:auto"><img class="sw-v-ground" src="/assets/photos/street-laundry.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-follow sw-in-build sw-out-build" style="--sw-hold: 2.5s; --sw-in-delay: 0.5s">{{brand instagram}}<span class="sw-v-ask-text"><b>@imswarnil</b><small>Instagram</small></span></div></div></div>
:::

## Another place

The pill takes any mark in [the set](/foundations/icons/), drawn in the colour of the words. A place with no mark in the set gets a plain icon and its name.

::: example two nocode
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/desk-coffee.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-follow">{{brand youtube}}<span class="sw-v-ask-text"><b>@imswarnil</b><small>YouTube</small></span></div></div></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-follow">{{brand github}}<span class="sw-v-ask-text"><b>imswarnil</b><small>GitHub</small></span></div></div></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/canal-town.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-follow">{{brand instagram}}<span class="sw-v-ask-text"><b>@imswarnil</b><small>Instagram</small></span></div></div></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/street-laundry.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-follow">{{brand x}}<span class="sw-v-ask-text"><b>@imswarnil</b><small>X</small></span></div></div></div>
:::

To say where you are with a name and a line, in the place people are named, use the lower third: that is [Social](/video/social/). The pill here is for the moment you ask somebody to go there.

## With captions

Captions run for the whole video, so an ask has to live with them. Raise the captions while an ask is up, exactly as for a lower third. The next one is narrow enough to stand beside them.

::: example two nocode
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/desk-hands.jpg" alt="" loading="lazy"><p class="sw-v-caption sw-v-caption-up">And that is the number nobody tells you about.</p><div class="sw-v-ask sw-v-ask-sub"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-ask-btn">Subscribe</span><span class="sw-v-ask-bell">{{icon bell}}</span></div></div><p class="sw-small"><b>The captions move.</b> <code>sw-v-caption-up</code> while the ask is up</p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/desk-hands.jpg" alt="" loading="lazy"><p class="sw-v-caption">And that is the number nobody tells you about.</p><div class="sw-v-ask sw-v-ask-like sw-v-ask-up"><span class="sw-v-ask-tile">{{icon thumb}}</span><span class="sw-v-ask-text"><b>Like this video</b></span></div></div><p class="sw-small"><b>The ask moves.</b> <code>sw-v-ask-up</code> on every one, when captions are in the picture for the whole video</p></div>
:::

## The words

| Ask | Write | Not |
| --- | --- | --- |
| Like | "Like this video" | A reason, a plea, or a word shouted |
| Share | "Share this video", and who with | "Share with everyone" |
| Subscribe | Your name and your handle. The button says "Subscribe" | A promise of what is coming, or how often |
| Comment | One question with a short answer | "Comment below" |
| The next one | Its title, as it is written under it | "You will not believe" |
| Another place | The handle as it is typed there, then the place | An address with everything before the name |

## Rules

::: do
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-sub"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-ask-btn">Subscribe</span><span class="sw-v-ask-bell">{{icon bell}}</span></div></div>
---
A name, a handle and one button. That is everything the viewer needs.
:::
::: dont
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-sub"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>A count of subscribers here</small></span><span class="sw-v-ask-btn">Subscribe</span><span class="sw-v-ask-bell">{{icon bell}}</span></div></div>
---
A count: subscribers, likes, how many more to a round number. It is out of date the day after, and it turns an ask into a plea.
:::
::: do
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/desk-cafe.jpg" alt="" loading="lazy"><div class="sw-v-ask sw-v-ask-comment"><span class="sw-v-ask-text"><b>What would you have left out?</b><small>{{icon talk}}Tell me in the comments</small></span></div></div>
---
One ask, alone, low on the right.
:::
::: dont
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/desk-cafe.jpg" alt="" loading="lazy"><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div><div class="sw-v-ask sw-v-ask-like sw-v-ask-up"><span class="sw-v-ask-tile">{{icon thumb}}</span><span class="sw-v-ask-text"><b>Like this video</b></span></div><div class="sw-v-ask sw-v-ask-sub"><span class="sw-v-ask-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt=""></span><span class="sw-v-ask-text"><b>Swarnil Singhai</b><small>@imswarnil</small></span><span class="sw-v-ask-btn">Subscribe</span><span class="sw-v-ask-bell">{{icon bell}}</span></div></div>
---
Everything at once. Three things to read in four seconds, and the picture is gone behind them.
:::
::: do
After the first thing in the video that was worth the viewer's time.
:::
::: dont
In the first half minute, before the video has given anything. Nobody likes a video they have not seen yet.
:::

- One ask at a time, and never while a lower third is up.
- A scene only where the video stops: the end, or the pause between two parts. Never over the picture, and never in the middle of a sentence.
- A scene ends on a cut. Only the morph has a way out of its own.
- Each ask once in a video. Subscribe is not said twice.
- Never a count of anything, and never a number to reach.
- An ask never covers a face. If the person is on the right of the frame, raise it or wait for another shot.
- Nothing here is a real button. It shows what to press; the platform's own button is the one that is pressed.
- Say it out loud as it arrives. An ask with no voice behind it is a sticker.
