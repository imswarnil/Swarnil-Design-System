---
title: A shop and a product
summary: A few things that can be had, one to a line. A product is its picture, what you get, what it costs and one way to get it.
group: Work
order: 53
icon: shop
---

::: page "the shop" 1500
{{skip}}
{{bar Shop}}
<main id="main" class="sw-wrap">
<header class="sw-hero">
{{crumbs Home / Shop}}
<h1 class="sw-hero-title">Shop</h1>
<p class="sw-hero-line">Three things I made that you can have. Two cost money, one is free.</p>
</header>
<div class="sw-stack sw-stack-8">
<ul class="sw-shop">
<li><article class="sw-shop-item">
<a class="sw-shop-pic" href="/demos/patterns-shop-a-product/" aria-hidden="true" tabindex="-1" data-sw-shared="picture"><img src="/assets/photos/desk-notebook.jpg" alt="" width="1600" height="1067"></a>
<div class="sw-shop-says">
<p class="sw-tags"><span class="sw-tag">{{icon book}}Book</span><span class="sw-tag">PDF and EPUB</span></p>
<h2 class="sw-shop-name"><a href="/demos/patterns-shop-a-product/" data-sw-shared="title">Small websites</a></h2>
<p class="sw-shop-line">A short book on building a site that one person can look after for ten years.</p>
<ul class="sw-shop-get"><li>{{icon check 16}}<span>96 pages, as a PDF and an EPUB</span></li><li>{{icon check 16}}<span>The eight example sites, each a folder</span></li><li>{{icon check 16}}<span>Every later edition</span></li></ul>
<div class="sw-shop-foot"><p class="sw-price"><b>€19</b><small>One payment</small></p><a class="sw-btn" href="/demos/patterns-shop-a-product/">See it{{icon right 16}}</a></div>
</div>
</article></li>
<li><article class="sw-shop-item">
<a class="sw-shop-pic" href="#main" aria-hidden="true" tabindex="-1"><img src="/assets/photos/hands-camera.jpg" alt="" width="1600" height="813" loading="lazy"></a>
<div class="sw-shop-says">
<p class="sw-tags"><span class="sw-tag">{{icon video}}Video kit</span><span class="sw-tag">HTML and CSS</span></p>
<h2 class="sw-shop-name"><a href="#main">The lower third pack</a></h2>
<p class="sw-shop-line">Twelve name bars for a recording, drawn by the browser and sized for a frame.</p>
<ul class="sw-shop-get"><li>{{icon check 16}}<span>Twelve bars, each one file</span></li><li>{{icon check 16}}<span>A sheet of sizes for 16:9 and 9:16</span></li></ul>
<div class="sw-shop-foot"><p class="sw-price"><b>€12</b><s>€16</s><small>Until 30 Nov</small></p><a class="sw-btn" href="#main">See it{{icon right 16}}</a></div>
</div>
</article></li>
<li><article class="sw-shop-item">
<a class="sw-shop-pic" href="#main" aria-hidden="true" tabindex="-1"><img src="/assets/photos/desk-minimal.jpg" alt="" width="1600" height="1067" loading="lazy"></a>
<div class="sw-shop-says">
<p class="sw-tags"><span class="sw-tag">{{icon package}}Starter</span><span class="sw-tag">One folder</span></p>
<h2 class="sw-shop-name"><a href="#main">The starter folder</a></h2>
<p class="sw-shop-line">The empty site every project here begins as. Nothing to install.</p>
<ul class="sw-shop-get"><li>{{icon check 16}}<span>Five pages and one stylesheet</span></li><li>{{icon check 16}}<span>A page of notes on what to change first</span></li></ul>
<div class="sw-shop-foot"><p class="sw-price"><b>Free</b></p><a class="sw-btn" href="#main">See it{{icon right 16}}</a></div>
</div>
</article></li>
</ul>
{{ad leaderboard}}
</div>
</main>
{{foot}}
:::

## What the page holds

1. **A short head**: where you are, the word "Shop", and one line that counts the shelf.
2. **The shelf**, `sw-shop`: one product to a line, picture first, a hairline between two of them.
3. **On each product**: what kind of thing it is, its name, one line, what you get, the price, and one soft button.
4. **One advert**, after the last product. Never between two.

There is no basket, no ink button and no sidebar. Nothing on this page takes money.

## A product

On its own page the product is the same block, one size up, and it comes first. The ink button is here and only here. Under it the page is one reading line, a section at a time: what is in it as a numbered list on the measure, a look inside as pictures the width of the page, the questions as one column of [folds](/components/fold/), then what else is on the shelf.

::: page "a product" 1320
{{skip}}
{{bar Shop}}
<main id="main" class="sw-wrap sw-section">
<div class="sw-stack sw-stack-8">
<article class="sw-stack sw-stack-4">
{{crumbs Home / Shop / Small websites}}
<div class="sw-shop-item">
<div class="sw-carousel" data-sw-carousel>
<ul class="sw-carousel-track" tabindex="0" aria-label="Three pictures of the book">
<li id="book-1"><img data-sw-shared="picture" src="/assets/photos/desk-notebook.jpg" alt="A notebook open beside a laptop on a wooden desk" width="1600" height="1067"></li>
<li id="book-2"><img src="/assets/photos/desk-hands.jpg" alt="A person typing on a laptop at a wooden table" width="1600" height="1067" loading="lazy"></li>
<li id="book-3"><img src="/assets/photos/desk-coffee.jpg" alt="A laptop open beside a cup of coffee" width="1600" height="1067" loading="lazy"></li>
</ul>
<ul class="sw-carousel-thumbs" aria-label="Go to a picture">
<li><a href="#book-1" aria-label="Picture 1, the notebook"><img src="/assets/photos/desk-notebook.jpg" alt="" width="1600" height="1067" loading="lazy"></a></li>
<li><a href="#book-2" aria-label="Picture 2, typing"><img src="/assets/photos/desk-hands.jpg" alt="" width="1600" height="1067" loading="lazy"></a></li>
<li><a href="#book-3" aria-label="Picture 3, the desk with coffee"><img src="/assets/photos/desk-coffee.jpg" alt="" width="1600" height="1067" loading="lazy"></a></li>
</ul>
<p class="sw-carousel-bar"><button type="button" data-sw-before aria-label="The one before">{{icon left}}</button><span class="sw-carousel-count" aria-live="polite">1 / 3</span><button type="button" data-sw-next aria-label="The next one">{{icon right}}</button></p>
</div>
<div class="sw-shop-says">
<p class="sw-tags"><span class="sw-tag">{{icon book}}Book</span><span class="sw-tag">PDF and EPUB</span><span class="sw-tag">Second edition</span></p>
<h1 class="sw-h1" data-sw-shared="title">Small websites</h1>
<p class="sw-shop-line">A short book on building a site that one person can look after for ten years.</p>
<p class="sw-price sw-price-lg"><b>€19</b><small>One payment</small></p>
<ul class="sw-shop-get"><li>{{icon check 16}}<span>96 pages, as a PDF and an EPUB</span></li><li>{{icon check 16}}<span>The eight example sites, each a folder</span></li><li>{{icon check 16}}<span>Every later edition</span></li></ul>
<a class="sw-btn sw-btn-ink" href="#main">Get the book{{icon external 16}}</a>
<p class="sw-shop-note">The button opens the page where it is sold. Nothing is paid on this site.</p>
</div>
</div>
</article>
<section class="sw-col" aria-labelledby="p-in">
<div class="sw-head">{{icon list}}<h2 class="sw-head-title" id="p-in">What is in it</h2><span class="sw-head-says">Eight chapters, 96 pages</span></div>
<ol class="sw-rows sw-rows-tight">
<li><div class="sw-row"><span class="sw-row-num">1</span><span class="sw-row-text"><span class="sw-row-name">An empty folder</span></span><span class="sw-row-end">8 pages</span></div></li>
<li><div class="sw-row"><span class="sw-row-num">2</span><span class="sw-row-text"><span class="sw-row-name">One page, by hand</span></span><span class="sw-row-end">14 pages</span></div></li>
<li><div class="sw-row"><span class="sw-row-num">3</span><span class="sw-row-text"><span class="sw-row-name">The names of things</span></span><span class="sw-row-end">12 pages</span></div></li>
<li><div class="sw-row"><span class="sw-row-num">4</span><span class="sw-row-text"><span class="sw-row-name">A second page, and what they share</span></span><span class="sw-row-end">16 pages</span></div></li>
<li><div class="sw-row"><span class="sw-row-num">5</span><span class="sw-row-text"><span class="sw-row-name">Putting it on the web</span></span><span class="sw-row-end">10 pages</span></div></li>
<li><div class="sw-row"><span class="sw-row-num">6</span><span class="sw-row-text"><span class="sw-row-name">Pictures that do not slow it down</span></span><span class="sw-row-end">12 pages</span></div></li>
<li><div class="sw-row"><span class="sw-row-num">7</span><span class="sw-row-text"><span class="sw-row-name">A year later: what broke</span></span><span class="sw-row-end">14 pages</span></div></li>
<li><div class="sw-row"><span class="sw-row-num">8</span><span class="sw-row-text"><span class="sw-row-name">Handing it to somebody else</span></span><span class="sw-row-end">10 pages</span></div></li>
</ol>
</section>
<section aria-labelledby="p-look">
<div class="sw-head">{{icon images}}<h2 class="sw-head-title" id="p-look">A look inside</h2><span class="sw-head-says">Press one to see it large</span></div>
<figure class="sw-gallery sw-gallery-4">
<ul>
<li><a href="/assets/photos/coffee-brew.jpg" data-sw-zoom data-sw-caption="Chapter 1. An empty folder"><img src="/assets/photos/coffee-brew.jpg" alt="Water poured from a kettle into a glass coffee maker" width="1600" height="1067" loading="lazy"></a></li>
<li><a href="/assets/photos/desk-cafe.jpg" data-sw-zoom data-sw-caption="Chapter 5. Putting it on the web"><img src="/assets/photos/desk-cafe.jpg" alt="A laptop on a wooden table in a cafe with white tiled walls" width="1600" height="1067" loading="lazy"></a></li>
<li><a href="/assets/photos/film-camera.jpg" data-sw-zoom data-sw-caption="Chapter 6. Pictures that do not slow it down"><img src="/assets/photos/film-camera.jpg" alt="An old rangefinder camera resting on piano keys" width="1600" height="1067" loading="lazy"></a></li>
<li><a href="/assets/photos/city-bench.jpg" data-sw-zoom data-sw-caption="Chapter 7. A year later: what broke"><img src="/assets/photos/city-bench.jpg" alt="A person on a bench looking across the water at a city" width="1600" height="1067" loading="lazy"></a></li>
</ul>
<figcaption>Four of the photographs that open a chapter: 1, 5, 6 and 7.</figcaption>
</figure>
</section>
<section class="sw-col" aria-labelledby="p-ask">
<div class="sw-head">{{icon ask}}<h2 class="sw-head-title" id="p-ask">Before you get it</h2></div>
<details class="sw-fold" open><summary>Can I have my money back?{{icon down}}</summary><div><p>Yes, within thirty days, for any reason. Write to the address on the receipt.</p></div></details>
<details class="sw-fold"><summary>Do I need to know how to code?{{icon down}}</summary><div><p>No. Chapter two starts from a blank file and explains every line it adds.</p></div></details>
<details class="sw-fold"><summary>Will it go out of date?{{icon down}}</summary><div><p>Slowly. It uses nothing that has to be installed, and later editions are yours.</p></div></details>
</section>
<section class="sw-col" aria-labelledby="p-also">
<div class="sw-head">{{icon shop}}<h2 class="sw-head-title" id="p-also">Also in the shop</h2><a class="sw-more" href="#main">The whole shelf{{icon right 16}}</a></div>
<ul class="sw-rows">
<li><a class="sw-row" href="#main"><span class="sw-row-pic"><img src="/assets/photos/hands-camera.jpg" alt="" width="1600" height="813" loading="lazy"></span><span class="sw-row-text"><span class="sw-row-name">The lower third pack</span><span class="sw-row-line">Twelve name bars for a recording.</span></span><span class="sw-row-end">€12{{icon right 16}}</span></a></li>
<li><a class="sw-row" href="#main"><span class="sw-row-pic"><img src="/assets/photos/desk-minimal.jpg" alt="" width="1600" height="1067" loading="lazy"></span><span class="sw-row-text"><span class="sw-row-name">The starter folder</span><span class="sw-row-line">The empty site every project begins as.</span></span><span class="sw-row-end">Free{{icon right 16}}</span></a></li>
</ul>
{{share}}
</section>
</div>
</main>
{{foot short}}
:::

::: do
<div class="sw-stack sw-stack-4 ds-fit-lg"><ol class="sw-rows sw-rows-tight ds-fit-sm ds-fit-mid"><li><div class="sw-row"><span class="sw-row-num">1</span><span class="sw-row-text"><span class="sw-row-name">An empty folder</span></span><span class="sw-row-end">8 pages</span></div></li><li><div class="sw-row"><span class="sw-row-num">2</span><span class="sw-row-text"><span class="sw-row-name">One page, by hand</span></span><span class="sw-row-end">14 pages</span></div></li></ol><figure class="sw-gallery sw-gallery-3"><ul><li><img src="/assets/photos/desk-notebook.jpg" alt="A notebook open beside a laptop" width="1600" height="1067" loading="lazy"></li><li><img src="/assets/photos/desk-cafe.jpg" alt="A laptop on a table in a cafe" width="1600" height="1067" loading="lazy"></li><li><img src="/assets/photos/desk-minimal.jpg" alt="A closed laptop on a wooden desk" width="1600" height="1067" loading="lazy"></li></ul></figure></div>
---
One section under another. The lists keep to the measure, in the middle, and only the pictures take the width of the page.
:::
::: dont
<div class="sw-grid-2 ds-fit-lg"><div class="sw-stack sw-stack-2"><p class="sw-h3">What is in it</p><p class="sw-small">Eight chapters that start from an empty folder and end with a site on the web that one person can look after.</p></div><div class="sw-stack sw-stack-2"><p class="sw-h3">Before you get it</p><p class="sw-small">Thirty days to change your mind, no code needed to start, and every later edition is yours.</p></div></div>
---
Two columns of text side by side under the picture. The eye has to choose one, and neither is read.
:::

## The price

`sw-price` is the number, what it was if it was more, and a few words on what it is for. A thing that costs nothing says "Free" in the same place.

::: example
<p class="sw-price"><b>€19</b><small>One payment</small></p>
<p class="sw-price"><b>€12</b><s>€16</s><small>Until 30 Nov</small></p>
<p class="sw-price"><b>Free</b></p>
:::

::: do
<p class="sw-price"><b>€12</b><s>€16</s><small>Until 30 Nov</small></p>
---
An old price only while it is true, with the day it stops.
:::
::: dont
<p class="sw-price"><b>€12</b><s>€49</s><small>Only 3 left. 212 people bought this today</small></p>
---
A made-up old price, a countdown, a count of buyers. Nothing here hurries anybody.
:::

## Rules

::: do
One ink button on the product's page, saying what happens: "Get the book". Under it, one line on where it leads.
:::
::: dont
"Add to basket", a basket in the bar, a form for a card number. The shop sells nothing itself.
:::
::: do
What you get, as three plain lines with a tick before each.
:::
::: dont
Stars, a score out of five, or what a buyer said. No rating is shown anywhere, not here either.
:::

## On a phone

The picture goes above the words, on the shelf and on the product. The price and its button share a line, so keep the words beside the price to two or three. On the product, what is in it comes before the questions. Press **Phone** on a frame above.

## Related

- [Shop](/components/shop/): the part, with every class.
- [Carousel](/components/carousel/), [Rows](/components/rows/), [Gallery](/components/gallery/) and [Fold](/components/fold/): what the product's page is made of, in that order.
- [A project](/patterns/project/): for a thing that is shown and not sold.
