---
title: Widget
summary: One block in a sidebar. A small title and one thing under it.
group: Display
order: 118
css: widget
icon: sticky
---

::: example left
<aside class="sw-rail" style="width:17rem">
<section class="sw-widget"><h2 class="sw-widget-title">{{icon tag}}Topics</h2><ul class="sw-widget-links"><li><a href="#top">Travel<small>12</small></a></li><li><a href="#top" aria-current="true">Money<small>7</small></a></li><li><a href="#top">Cameras<small>9</small></a></li></ul></section>
<section class="sw-widget"><h2 class="sw-widget-title">{{icon mail}}By post</h2><p>One letter a month, when there is something worth sending.</p><a class="sw-btn sw-btn-sm" href="#top">Subscribe</a></section>
</aside>
:::

## When to use it

In the rail beside a page's text: the things a reader of this page might want next, or might want to know. Related links, who wrote it, a way to subscribe, the headings of the page.

A sidebar is optional. A page with nothing useful to put beside its text has no rail, and its text is centred. Do not fill a rail because it is there.

## What a widget is

A `<section class="sw-widget">` with a small title and **one** thing under it. Widgets are set apart by space. There is no box, no hairline and no ground.

The rail that holds them is the layout's `sw-rail`, which stacks whatever is put in it. See [Layout](/foundations/layout/).

```html
<aside class="sw-rail">
  <section class="sw-widget">
    <h2 class="sw-widget-title">Topics</h2>
    <ul class="sw-widget-links">
      <li><a href="/topics/travel/">Travel<small>12</small></a></li>
    </ul>
  </section>
</aside>
```

The title may have an icon before it that says what kind of block it is.

## A list of links

`sw-widget-links` is a list of quiet links, each with a small count or note at its end. The one for the page you are on is ink.

::: example left
<section class="sw-widget" style="width:17rem"><h2 class="sw-widget-title">In this series</h2><ol class="sw-widget-links"><li><a href="#a-list-of-links">Light before lenses<small>9 min</small></a></li><li><a href="#a-list-of-links" aria-current="true">Where to stand<small>12 min</small></a></li><li><a href="#a-list-of-links">Sound is half of it<small>8 min</small></a></li></ol></section>
:::

## Words and one button

A sentence or two and one thing to press.

::: example left
<section class="sw-widget" style="width:17rem"><h2 class="sw-widget-title">Made with</h2><p>Every video here was shot on one camera and one lens.</p><a class="sw-btn sw-btn-sm" href="#words-and-one-button">See what I use{{icon right 16}}</a></section>
:::

## Other parts inside

A widget can hold any small part: tight [rows](/components/rows/), a few [facts](/components/facts/), [tags](/components/tag/), an [author](/components/byline/), the [contents](/components/contents/) of the page.

::: example left
<aside class="sw-rail" style="width:17rem">
<section class="sw-widget"><h2 class="sw-widget-title">Read next</h2><ul class="sw-rows sw-rows-tight"><li><a class="sw-row" href="#other-parts-inside"><span class="sw-tile sw-tile-sm">{{icon pen 16}}</span><span class="sw-row-text"><span class="sw-row-name">The first month, in receipts</span></span></a></li><li><a class="sw-row" href="#other-parts-inside"><span class="sw-tile sw-tile-sm">{{icon play 16}}</span><span class="sw-row-text"><span class="sw-row-name">What the move cost</span></span></a></li></ul></section>
<section class="sw-widget"><h2 class="sw-widget-title">About this trip</h2><dl class="sw-facts"><div><dt>Days</dt><dd>7</dd></div><div><dt>Getting there</dt><dd>By train</dd></div></dl></section>
</aside>
:::

## The one that asks for something

`sw-widget-soft` stands the widget on the soft ground with the large corner. Buttons and tiles on it take the page's colour, so they still read as things to press.

One to a rail at most, for the single thing the page would most like a reader to do.

::: example left
<section class="sw-widget sw-widget-soft" style="width:17rem"><h2 class="sw-widget-title">{{icon mail}}By post</h2><p>One letter a month, when there is something worth sending.</p><a class="sw-btn sw-btn-ink sw-btn-full" href="#the-one-that-asks-for-something">Subscribe</a></section>
:::

## A group that stays in view

Add `sw-rail-stick` to a rail and it stays under the bar while the text beside it scrolls. Put only what is about the page being read in a sticky group: its contents, its series. It must be shorter than the window, or its end can never be reached.

A rail can be two groups: one that scrolls away, then one that stays.

```html
<aside>
  <div class="sw-rail">… scrolls with the page …</div>
  <div class="sw-rail sw-rail-stick">… stays under the bar …</div>
</aside>
```

On a phone there is no rail. Its widgets follow the text, in the same order, and nothing sticks.

## Rules

::: do
<aside class="sw-rail" style="width:100%"><section class="sw-widget"><h2 class="sw-widget-title">In this series</h2><ul class="sw-widget-links"><li><a href="#rules">Light before lenses</a></li><li><a href="#rules">Where to stand</a></li></ul></section></aside>
---
A title and one thing. Space does the separating.
:::
::: dont
<aside style="width:100%;display:grid;gap:.5rem"><section class="sw-widget" style="padding:.75rem;border:1px solid var(--sw-line);border-radius:.875rem;box-shadow:0 .25rem .75rem rgb(0 0 0/.1)"><h2 class="sw-widget-title">Series</h2><p>Two links</p></section><section class="sw-widget" style="padding:.75rem;border:1px solid var(--sw-line);border-radius:.875rem;box-shadow:0 .25rem .75rem rgb(0 0 0/.1)"><h2 class="sw-widget-title">Subscribe</h2><p>A form</p></section></aside>
---
Every widget in a box with a shadow. The rail becomes louder than the text it sits beside.
:::

- Three or four widgets to a rail. More, and none is read.
- The text and the rail have one gap between them and no empty column. The page is exactly as wide as the two.
- Nothing in a rail is needed to understand the page. A reader on a phone meets it last.

## Accessibility

- The rail is an `<aside>`. Each widget is a `<section>` with a real heading, so a screen reader can jump between them.
- A heading in a widget is an `<h2>` or `<h3>` to suit the page. The class sets its size.
- A sticky group never covers the text, and never traps focus.
