---
title: A series and an episode
summary: A run of videos made to be watched in order. Its page is the episodes and little else, and an episode keeps the run beside the player.
group: Watching
order: 21
icon: series
css: series
---

::: page "a series" 1500
{{skip}}
{{bar Series}}
<main id="main">
<header class="sw-ground sw-ground-lines sw-on-soft"><div class="sw-wrap sw-hero sw-hero-split">
<div class="sw-hero-text">
{{crumbs Home / Videos / Series / Building in public}}
<p class="sw-tags"><span class="sw-tag sw-tag-line">{{icon series}}Build log</span><span class="sw-tag sw-tag-line">{{icon date}}2026</span><span class="sw-tag sw-tag-line">{{icon record}}Still running</span></p>
<h1 class="sw-hero-title">Building in public</h1>
<p class="sw-hero-line">One small website, made one episode at a time, in the order it happened.</p>
<p class="sw-byline"><span>{{icon list 14}}4 episodes</span><span>{{icon clock 14}}48 min</span><span>{{icon date 14}}Started 6 Aug 2026</span></p>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#main">{{icon start 16}}Play episode 1</a><a class="sw-btn" href="#main">{{icon clap 16}}Watch the trailer</a><a class="sw-btn sw-btn-quiet" href="#main">{{icon bell 16}}Remind me</a></p>
</div>
<div class="sw-player"><img src="/assets/photos/desk-minimal.jpg" alt="A laptop closed on a wooden desk" width="1600" height="1067"><button type="button" class="sw-player-play" aria-label="Play the trailer">{{icon start}}</button><span class="sw-player-length">1:12</span></div>
</div></header>
<div class="sw-wrap">
<section class="sw-section">
<div class="sw-head">{{icon list}}<h2 class="sw-head-title">Episodes</h2><span class="sw-head-says">In the order they were made</span></div>
<ol class="sw-eps">
<li><a class="sw-card" href="#main"><span class="sw-card-pic"><img src="/assets/photos/desk-minimal.jpg" alt="A laptop closed on a wooden desk" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">An empty folder, one decision</span><span class="sw-card-line">Own every line. The clause that started it.</span><span class="sw-card-notes"><span>10:20</span><span>6 Aug 2026</span></span></span></a></li>
<li><a class="sw-card" href="#main"><span class="sw-card-pic"><img src="/assets/photos/desk-coffee.jpg" alt="A laptop open beside a cup of coffee" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">The names of things</span><span class="sw-card-line">Seven greys get a job each, before a single page exists.</span><span class="sw-card-notes"><span>13:02</span><span>13 Aug 2026</span></span></span></a></li>
<li><a class="sw-card" href="#main"><span class="sw-card-pic"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook open beside a laptop" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">Forty parts, one hover</span><span class="sw-card-line">Three competing ideas taken out in an afternoon.</span><span class="sw-card-notes"><span>12:30</span><span>20 Aug 2026</span></span></span></a></li>
<li><a class="sw-card" href="#main"><span class="sw-card-pic"><img src="/assets/photos/desk-cafe.jpg" alt="A laptop on a table in a cafe" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">The first real page</span><span class="sw-card-line">Everything so far, put to work on one post.</span><span class="sw-card-notes"><span>12:08</span><span>27 Aug 2026</span></span></span></a></li>
<li><span class="sw-card sw-eps-soon"><span class="sw-card-pic">{{icon date 24}}</span><span><span class="sw-card-name">Putting it on the web</span><span class="sw-card-line">Not out yet.</span><span class="sw-card-notes"><span>3 Sep 2026</span></span></span></span></li>
</ol>
</section>
<section class="sw-section sw-section-ruled">
<div class="sw-grid-2">
<div>
<div class="sw-head sw-head-sm">{{icon users}}<h2 class="sw-head-title">Who is in it</h2></div>
<ul class="sw-cast">
<li><span class="sw-face sw-face-lg"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><span><b>Swarnil</b><small>Builds it, records it, cuts it</small></span></li>
<li><span class="sw-face sw-face-lg">M</span><span><b>M. Walker</b><small>Asks the questions in episode 3</small></span></li>
</ul>
</div>
<div>
<div class="sw-head sw-head-sm">{{icon camera}}<h2 class="sw-head-title">Made with</h2></div>
<ul class="sw-rows sw-rows-tight">
<li><a class="sw-row" href="#main"><span class="sw-tile sw-tile-sm">{{icon camera}}</span><span class="sw-row-text"><span class="sw-row-name">The camera on the desk</span></span><span class="sw-row-end">Camera{{icon right 16}}</span></a></li>
<li><a class="sw-row" href="#main"><span class="sw-tile sw-tile-sm">{{icon record}}</span><span class="sw-row-text"><span class="sw-row-name">A free recording tool</span></span><span class="sw-row-end">Recording{{icon right 16}}</span></a></li>
</ul>
</div>
</div>
{{share}}
</section>
{{ad leaderboard}}
</div>
</main>
{{foot}}
:::

## What the page holds

1. **A band on the soft ground**: where you are, what kind of series it is, its name, one line, and how much of it there is.
2. **One ink button**: play the first episode, or carry on from the one you stopped at.
3. **The trailer** beside the words, as a [player](/components/player/).
4. **The episodes**, numbered by the list. Nothing else on the page is as large.
5. **Who is in it and what it was made with**, side by side.
6. **The share row** and one advert, after everything else.

It has no sidebar. A series page is about one series: no other series, no newest posts, no topics.

## The episodes

`sw-eps` is an ordered list of [cards](/components/card/). The list counts itself and sets each number large behind the first edge of its picture, so adding an episode renumbers nothing. An episode that is not out yet is a card that is not a link, with the day in place of a picture.

::: example column
<ol class="sw-eps">
<li><a class="sw-card" href="#the-episodes"><span class="sw-card-pic"><img src="/assets/photos/desk-minimal.jpg" alt="A laptop closed on a wooden desk" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">An empty folder, one decision</span><span class="sw-card-notes"><span>10:20</span><span>6 Aug 2026</span></span></span></a></li>
<li><a class="sw-card" href="#the-episodes"><span class="sw-card-pic"><img src="/assets/photos/desk-coffee.jpg" alt="A laptop open beside a cup of coffee" width="1600" height="1067" loading="lazy"></span><span><span class="sw-card-name">The names of things</span><span class="sw-card-notes"><span>13:02</span><span>13 Aug 2026</span></span></span></a></li>
<li><span class="sw-card sw-eps-soon"><span class="sw-card-pic">{{icon date 24}}</span><span><span class="sw-card-name">Putting it on the web</span><span class="sw-card-notes"><span>3 Sep 2026</span></span></span></span></li>
</ol>
:::

::: do
<ol class="sw-eps ds-fit-sm" style="grid-template-columns: minmax(0, 1fr)"><li><span class="sw-card"><span class="sw-card-pic"><img src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy"></span><span><span class="sw-card-name">Forty parts, one hover</span></span></span></li></ol>
---
The number comes from the list. The name of an episode says what happens in it.
:::
::: dont
<div class="ds-fit-sm"><span class="sw-card"><span class="sw-card-pic"><img src="/assets/photos/desk-notebook.jpg" alt="" loading="lazy"></span><span><span class="sw-card-name">S01 E03: Episode three</span></span></span></div>
---
A season and an episode code in the name. There are no seasons: a second season is a second series.
:::

## An episode

An episode is [a video](/patterns/video/) with one difference: what stands beside the player is the run of episodes, `sw-run`, with the one you are on marked. Chapters move under the title.

::: page "an episode" 1180
{{skip}}
{{bar Series}}
<main id="main" class="sw-section">
<div class="sw-watch">
{{crumbs Home / Series / Building in public / Episode 3}}
<div class="sw-player"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook open beside a laptop" width="1600" height="1067"><button type="button" class="sw-player-play" aria-label="Play: Forty parts, one hover">{{icon start}}</button><span class="sw-player-length">12:30</span></div>
<header class="sw-watch-head">
<p class="sw-tags"><a class="sw-tag" href="#main">{{icon series}}Building in public</a><span class="sw-tag">Episode 3 of 5</span></p>
<h1 class="sw-h1">Forty parts, one hover</h1>
<p class="sw-byline"><a href="#main"><span class="sw-face sw-face-sm"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><b>Swarnil</b></a><time datetime="2026-08-20">20 Aug 2026</time><span>{{icon clock 14}}12 min</span></p>
</header>
<aside class="sw-watch-side" aria-label="The series">
<section class="sw-widget">
<h2 class="sw-widget-title">{{icon series}}Building in public</h2>
<ol class="sw-run">
<li><a href="#main"><span class="sw-run-pic"><img src="/assets/photos/desk-minimal.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span><b>An empty folder, one decision</b><small>10:20</small></span></a></li>
<li><a href="#main"><span class="sw-run-pic"><img src="/assets/photos/desk-coffee.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span><b>The names of things</b><small>13:02</small></span></a></li>
<li><a href="#main" aria-current="true"><span class="sw-run-pic"><img src="/assets/photos/desk-notebook.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span><b>Forty parts, one hover</b><small>Playing</small></span></a></li>
<li><a href="#main"><span class="sw-run-pic"><img src="/assets/photos/desk-cafe.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span><b>The first real page</b><small>12:08</small></span></a></li>
</ol>
</section>
<section class="sw-widget">
<h2 class="sw-widget-title">{{icon bell}}The next one</h2>
<p>Episode 5 goes out on 3 Sep. One line by mail when it does.</p>
<a class="sw-btn sw-btn-full" href="#main">Tell me</a>
</section>
</aside>
<div class="sw-watch-about">
<div class="sw-prose">
<p>Forty parts had forty answers to a pointer. This is the afternoon they were cut to one: the ground goes a step deeper, and nothing else moves.</p>
</div>
<section class="sw-stack sw-stack-2">
<div class="sw-head sw-head-sm">{{icon list}}<h2 class="sw-head-title">In this episode</h2></div>
<ol class="sw-chapters" aria-label="Chapters">
<li><a href="#main" aria-current="true"><time>0:00</time>Forty answers</a></li>
<li><a href="#main"><time>2:40</time>What a hover is for</a></li>
<li><a href="#main"><time>6:15</time>Taking three out</a></li>
<li><a href="#main"><time>10:50</time>The one that stayed</a></li>
</ol>
</section>
<nav class="sw-pager" aria-label="The episode before and the one after"><a href="#main" rel="prev"><small>Episode 2</small><b>The names of things</b></a><a href="#main" rel="next"><small>Episode 4</small><b>The first real page</b></a></nav>
{{share}}
</div>
</div>
</main>
{{foot short}}
:::

## An episode, wide

The same episode with the whole window to itself. Use one or the other across a site, not both. `sw-watch-wide` takes the page out to the wide wrap, the bar goes with it (`sw-wrap-wide` round the bar, the page and the foot), and the side is wide enough for the run of episodes and the people in it.

::: page "an episode, wide" 1180
{{skip}}
<div class="sw-wrap-wide">
{{bar Series wide}}
<main id="main" class="sw-section">
<div class="sw-watch sw-watch-wide">
{{crumbs Home / Series / Building in public / Episode 3}}
<div class="sw-player"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook open beside a laptop" width="1600" height="1067"><button type="button" class="sw-player-play" aria-label="Play: Forty parts, one hover">{{icon start}}</button><span class="sw-player-length">12:30</span></div>
<header class="sw-watch-head">
<p class="sw-tags"><a class="sw-tag" href="#main">{{icon series}}Building in public</a><span class="sw-tag">Episode 3 of 5</span></p>
<h1 class="sw-h1">Forty parts, one hover</h1>
<p class="sw-lead">Three competing ideas for what a pointer does, taken out in an afternoon.</p>
<div class="sw-watch-acts">
<p class="sw-byline"><a href="#main"><span class="sw-face sw-face-sm"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><b>Swarnil</b></a><time datetime="2026-08-20">20 Aug 2026</time><span>{{icon clock 14}}12 min</span></p>
<p class="sw-btns"><a class="sw-btn" href="#main">Next episode{{icon right 16}}</a><button class="sw-btn sw-btn-quiet" type="button">{{icon save 16}}Save</button></p>
</div>
</header>
<aside class="sw-watch-side" aria-label="The series">
<section class="sw-widget">
<h2 class="sw-widget-title">{{icon series}}Building in public<small>3 of 5</small></h2>
<ol class="sw-run">
<li><a href="#main"><span class="sw-run-pic"><img src="/assets/photos/desk-minimal.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span><b>An empty folder, one decision</b><small>10:20</small></span></a></li>
<li><a href="#main"><span class="sw-run-pic"><img src="/assets/photos/desk-coffee.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span><b>The names of things</b><small>13:02</small></span></a></li>
<li><a href="#main" aria-current="true"><span class="sw-run-pic"><img src="/assets/photos/desk-notebook.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span><b>Forty parts, one hover</b><small>12:30 · Playing</small></span></a></li>
<li><a href="#main"><span class="sw-run-pic"><img src="/assets/photos/desk-cafe.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span><b>The first real page</b><small>12:08</small></span></a></li>
<li><span class="sw-run-soon"><span class="sw-run-pic">{{icon date 16}}</span><span><b>Putting it on the web</b><small>Out on 3 Sep</small></span></span></li>
</ol>
</section>
<section class="sw-widget">
<h2 class="sw-widget-title">{{icon users}}Who is in it</h2>
<ul class="sw-cast">
<li><span class="sw-face"><img src="/assets/owner/me.jpg" alt="" width="480" height="480"></span><span><b>Swarnil</b><small>Builds it, records it, cuts it</small></span></li>
<li><span class="sw-face" aria-hidden="true">M</span><span><b>M. Walker</b><small>Asks the questions in this one</small></span></li>
</ul>
</section>
<section class="sw-widget">
<h2 class="sw-widget-title">{{icon bell}}The next one</h2>
<p>Episode 5 goes out on 3 Sep. One line by mail when it does.</p>
<a class="sw-btn sw-btn-full" href="#main">Tell me</a>
</section>
</aside>
<div class="sw-watch-about">
<div class="sw-watch-notes">
<div class="sw-prose">
<p>Forty parts had forty answers to a pointer. This is the afternoon they were cut to one: the ground goes a step deeper, and nothing else moves.</p>
<p>M. Walker asks why a row should answer at all, and the answer takes most of the second half.</p>
</div>
<section class="sw-stack sw-stack-2">
<div class="sw-head sw-head-sm">{{icon list}}<h2 class="sw-head-title">In this episode</h2></div>
<ol class="sw-chapters" aria-label="Chapters">
<li><a href="#main" aria-current="true"><time>0:00</time>Forty answers</a></li>
<li><a href="#main"><time>2:40</time>What a hover is for</a></li>
<li><a href="#main"><time>6:15</time>Taking three out</a></li>
<li><a href="#main"><time>10:50</time>The one that stayed</a></li>
</ol>
</section>
</div>
</div>
<div class="sw-watch-after"><nav class="sw-pager" aria-label="The episode before and the one after"><a href="#main" rel="prev"><small>Episode 2</small><b>The names of things</b></a><a href="#main" rel="next"><small>Episode 4</small><b>The first real page</b></a></nav></div>
<div class="sw-watch-after">{{share}}</div>
</div>
</main>
{{foot short}}
</div>
:::

1. **The player is as large as the window allows**, and the run of the series is beside it from the first line, each episode with its number, its name and its length. The one playing is on the soft ground.
2. **The people are under the run**, then one plain group for the episode that is not out yet.
3. **Under the player**: the title, one line, who and when, and at the far end of that line the two things to do. `sw-watch-acts` is that line.
4. **The notes keep their measure and the chapters stand beside them**, in `sw-watch-notes`, so the room under a wide player is used and no line of text runs the width of it.
5. **The pager and the share row run the whole width**, in `sw-watch-after`.

```html
<div class="sw-wrap-wide">
  <header class="sw-bar">…</header>
  <main class="sw-section">
    <div class="sw-watch sw-watch-wide">
      <div class="sw-player">…</div>
      <header class="sw-watch-head">… <div class="sw-watch-acts"><p class="sw-byline">…</p><p class="sw-btns">…</p></div></header>
      <aside class="sw-watch-side">the run, the cast</aside>
      <div class="sw-watch-about"><div class="sw-watch-notes"><div class="sw-prose">…</div><section>chapters</section></div></div>
      <div class="sw-watch-after">the pager</div>
    </div>
  </main>
</div>
```

::: do
The side as tall as the player or a little taller: the run, the people, one more group.
:::
::: dont
A wide player with one line of notes under it running the whole width. Past the measure a line is hard to follow back, so the notes stop there and something else takes the rest.
:::

## Rules

::: do
One series on its page, and on an episode the run of that series beside the player. An episode that is not out yet is in the run too, as a line that cannot be pressed.
:::
::: dont
"You might also like" under a series, a grid of other series beside it, or a rating out of five.
:::
::: do
The pager at the foot of an episode names the episode before and the one after.
:::
::: dont
A second page of the series that plays every episode in turn by itself. One episode, one page, one press.
:::

## On a phone

The band becomes one column: words, then the trailer. Episodes go one to a line and keep their numbers. On an episode, the run moves under the title, and the wide cut is the same page as the narrow one. Press **Phone** on a frame above.

## Related

- [A video](/patterns/video/): the page an episode is built from.
- [Card](/components/card/), [Player](/components/player/) and [Pager](/components/pager/): the parts.
- [Ground](/components/ground/): the band the page opens on.
