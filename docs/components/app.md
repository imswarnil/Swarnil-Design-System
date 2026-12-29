---
title: App frame
summary: The frame of a tool you work in. Sections down the left that fold to icons, a bar with search and your account, the work, and a panel that can be put away.
group: Navigation
order: 64
css: app
icon: panel
---

::: anatomy flush
<div class="ds-app">
{{app Posts panel}}
<div class="sw-app-body">
<div class="sw-app-head"><div><h1>Posts</h1><p>Twelve out, two not finished.</p></div><p class="sw-btns"><button class="sw-btn sw-btn-ink" type="button">{{icon plus 16}}New post</button></p></div>
<div class="sw-table"><table>
<thead><tr><th>Title</th><th>State</th><th>Changed</th></tr></thead>
<tbody>
<tr><td><a class="sw-link" href="#top">A desk that fits in a bag</a></td><td>Out</td><td>10 Nov</td></tr>
<tr><td><a class="sw-link" href="#top">What the move cost</a></td><td>Out</td><td>3 Nov</td></tr>
<tr><td><a class="sw-link" href="#top">One stylesheet, twenty lines</a></td><td>Draft</td><td>Yesterday</td></tr>
<tr><td><a class="sw-link" href="#top">Sit down before you press record</a></td><td>Draft</td><td>Today</td></tr>
</tbody>
</table></div>
</div>
</div>
<aside class="sw-app-panel" aria-label="Details">
<h2 class="sw-h3">A desk that fits in a bag</h2>
<dl class="sw-facts">
<div><dt>{{icon check 16}}State</dt><dd>Out</dd></div>
<div><dt>{{icon date 16}}Sent</dt><dd>10 Nov 2026</dd></div>
<div><dt>{{icon clock 16}}Reads in</dt><dd>8 min</dd></div>
</dl>
<p class="sw-btns"><a class="sw-btn" href="#top">{{icon edit 16}}Edit</a><a class="sw-btn sw-btn-quiet" href="#top">{{icon external 16}}See it</a></p>
</aside>
</div>
</div>
---
.sw-app-side | The sections | Everything the tool holds, in a few groups. Where you are has the soft ground | left
.sw-app-top | The bar | What screen this is, then search, and your account at the end | top
.sw-app-btn | A fold button | A tick box drawn as a round button. This one folds the sections | top
.sw-app-body | The work | The one region that changes from screen to screen. It scrolls by itself | bottom
.sw-app-panel | The panel | Details of the thing picked. It can be put away | right
:::

A page is read from the top and has a bar, a column and a foot. A tool is worked in: you stay in one window and move between its sections. This is the frame for that, and only for that. A blog, a course a reader takes and a shop are pages.

## Folded, and with the panel away

Two tick boxes hold the frame's state, so it works with no script. Press the button at the start of the bar and the sections fold to their icons; each icon still has its name, shown beside it when the pointer or the keyboard is on it. Press the one at the end and the panel goes.

::: example flush
<div class="ds-app">
{{app Videos away folded}}
<div class="sw-app-body">
<div class="sw-app-head"><div><h1>Videos</h1><p>Read from the channel. The order is set here.</p></div><p class="sw-btns"><button class="sw-btn" type="button">{{icon repeat 16}}Read them again</button></p></div>
<ul class="sw-rows">
<li class="sw-row"><span class="sw-row-pic"><img src="/assets/photos/city-sunset.jpg" alt="" loading="lazy"></span><div class="sw-row-text"><span class="sw-row-name">What the move cost</span><span class="sw-row-line">12 min. Out on 3 Nov.</span></div><span class="sw-row-end">Shown first</span></li>
<li class="sw-row"><span class="sw-row-pic"><img src="/assets/photos/canal-evening.jpg" alt="" loading="lazy"></span><div class="sw-row-text"><span class="sw-row-name">A week by the canal</span><span class="sw-row-line">9 min. Out on 20 Oct.</span></div><span class="sw-row-end">Second</span></li>
<li class="sw-row"><span class="sw-row-pic"><img src="/assets/photos/desk-coffee.jpg" alt="" loading="lazy"></span><div class="sw-row-text"><span class="sw-row-name">Coffee before code</span><span class="sw-row-line">6 min. Out on 2 Oct.</span></div><span class="sw-row-end">Third</span></li>
</ul>
</div>
</div>
<aside class="sw-app-panel" aria-label="Details"><h2 class="sw-h3">What the move cost</h2><p class="sw-quiet">The panel is still in the page. Its button brings it back.</p></aside>
</div>
</div>
:::

## In a narrow window

The frame answers to its own width, not the window's. Under 56rem the sections and the panel leave the row and become drawers. The same two buttons bring them in, and pressing anywhere outside a drawer sends it back.

::: example grid two nocode
<div><div class="ds-app-phone">
{{app Posts}}
<div class="sw-app-body">
<div class="sw-app-head"><div><h1>Posts</h1><p>Twelve out, two not finished.</p></div></div>
<ul class="sw-rows">
<li class="sw-row"><div class="sw-row-text"><span class="sw-row-name">A desk that fits in a bag</span><span class="sw-row-line">Out. 10 Nov.</span></div></li>
<li class="sw-row"><div class="sw-row-text"><span class="sw-row-name">What the move cost</span><span class="sw-row-line">Out. 3 Nov.</span></div></li>
<li class="sw-row"><div class="sw-row-text"><span class="sw-row-name">One stylesheet, twenty lines</span><span class="sw-row-line">Draft. Yesterday.</span></div></li>
</ul>
</div>
</div>
</div>
</div><p class="sw-small"><b>The work has the whole width.</b> Search leaves the bar; the account stays.</p></div>
<div><div class="ds-app-phone">
{{app Posts open}}
<div class="sw-app-body">
<div class="sw-app-head"><div><h1>Posts</h1><p>Twelve out, two not finished.</p></div></div>
<ul class="sw-rows">
<li class="sw-row"><div class="sw-row-text"><span class="sw-row-name">A desk that fits in a bag</span><span class="sw-row-line">Out. 10 Nov.</span></div></li>
<li class="sw-row"><div class="sw-row-text"><span class="sw-row-name">What the move cost</span><span class="sw-row-line">Out. 3 Nov.</span></div></li>
</ul>
</div>
</div>
</div>
</div><p class="sw-small"><b>The sections, as a drawer.</b> The rest is darkened and one press on it closes the drawer.</p></div>
:::

## Write it

The frame is four children in this order. Each tick box sits inside the button that draws it.

```html
<div class="sw-app" data-sw-app="studio">
  <aside class="sw-app-side" aria-label="Sections">
    <div class="sw-app-brand">…the mark…</div>
    <nav class="sw-app-nav" aria-label="Studio">
      <div>
        <p class="sw-app-label">Content</p>
        <ul>
          <li><a href="/posts" aria-current="page"><svg class="sw-icon">…</svg><span class="sw-app-word">Posts</span><span class="sw-count">2</span></a></li>
        </ul>
      </div>
    </nav>
    <div class="sw-app-foot">…</div>
  </aside>
  <div class="sw-app-main">
    <header class="sw-app-top">
      <label class="sw-app-btn"><input class="sw-app-fold" type="checkbox" aria-label="Fold or show the sections">…icon…</label>
      <div class="sw-app-where"><strong>Posts</strong></div>
      <div class="sw-app-tools">
        …search, buttons…
        <label class="sw-app-btn"><input class="sw-app-hide" type="checkbox" aria-label="Hide or show the details">…icon…</label>
        <details class="sw-menu sw-menu-end" data-sw-menu>…your account…</details>
      </div>
    </header>
    <main class="sw-app-body" id="main">
      <div class="sw-app-head">…a title, a line, one or two buttons…</div>
      …
    </main>
  </div>
  <aside class="sw-app-panel" aria-label="Details">…</aside>
</div>
```

| Class | What it is |
| --- | --- |
| `sw-app` | The frame. As tall as the window; give it `--sw-app-height` to stand it inside a page. |
| `sw-app-side`, `sw-app-brand`, `sw-app-nav`, `sw-app-label`, `sw-app-word`, `sw-app-foot` | The sections: the mark, groups of links, a label over a group, the word of a link, and what stays at the foot. |
| `sw-app-main`, `sw-app-top`, `sw-app-where`, `sw-app-tools` | The middle column, its bar, the name of the screen, and the things at the bar's end. |
| `sw-app-btn` with `sw-app-fold` or `sw-app-hide` | A round button holding a tick box: fold the sections, or put the panel away. |
| `sw-app-folded`, `sw-app-away` | On the frame: it starts with the sections folded, or with the panel away, and the same buttons open them. Never tick a box in the markup for this: in a narrow window a ticked box is an open drawer. |
| `sw-app-body`, `sw-app-head` | The work, and the title row that opens it. |
| `sw-app-fill` | On the body: it fills the frame and its own pieces scroll. For a thread over a box to write in, or an editor. |
| `sw-app-panel` | The details, on the right. |

With the script loaded, Escape puts an open drawer away, following a link in the drawer closes it, and a frame with `data-sw-app="a name"` remembers whether its sections were folded.

## Rules

::: do
<nav class="sw-app-nav" aria-label="Example" style="width:14rem"><div><ul><li><a href="#top" aria-current="page">{{icon gauge}}<span class="sw-app-word">Overview</span></a></li></ul></div><div><p class="sw-app-label">Content</p><ul><li><a href="#top">{{icon pen}}<span class="sw-app-word">Posts</span><span class="sw-count">2</span></a></li><li><a href="#top">{{icon play}}<span class="sw-app-word">Videos</span></a></li><li><a href="#top">{{icon images}}<span class="sw-app-word">Library</span></a></li></ul></div></nav>
---
Every section has an icon and a word, in a few named groups. Folded, the icon has to carry it alone, so choose one that says what the section is.
:::

::: dont
<nav class="sw-app-nav" aria-label="Example" style="width:14rem"><div><ul><li><a href="#top" aria-current="page"><span class="sw-app-word">Overview</span></a></li><li><a href="#top"><span class="sw-app-word">Posts</span></a></li><li><a href="#top"><span class="sw-app-word">Videos</span></a></li><li><a href="#top"><span class="sw-app-word">Library</span></a></li><li><a href="#top"><span class="sw-app-word">Members</span></a></li><li><a href="#top"><span class="sw-app-word">Comments</span></a></li></ul></div></nav>
---
No icons and one long list. Folded, there would be nothing left to press, and nothing says which of these belong together.
:::

- One frame for a tool. Do not put a second row of sections under the bar; a screen that needs parts of its own uses [tabs](/components/tabs/) inside the work.
- The bar says where you are in words. The account is always its last thing.
- One ink button on a screen, in the title row.
- The panel is for the thing picked, never for navigation.

## Built on it

[An admin console](/patterns/admin/), [a dashboard](/patterns/dashboard/), [writing a post](/patterns/writing-a-post/), [a media library](/patterns/media-library/), [a chat with an assistant](/patterns/chat/), [building a course](/patterns/course-builder/) and [your account](/patterns/account/) are each this frame with other parts in the work.

## Accessibility

- The sections are a `<nav>` with a name, inside an `<aside>` with a name. The screen you are on has `aria-current="page"`.
- The two buttons are real tick boxes with an `aria-label`, so the keyboard reaches them and Space presses them.
- Folded, a link keeps its word as its name; only its place on the screen changes.
- The work is the page's `<main>`, and it is the region that scrolls.
