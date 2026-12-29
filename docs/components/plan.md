---
title: Plan
summary: What an account is, said once. A card with the reader's name on it, what it opens, and one button. Then the page a member lands on.
group: Display
order: 118.4
css: plan
icon: badge
tile: 1
---

::: example column
<section class="sw-plan" aria-label="The one plan">
<div class="sw-plan-card sw-flip" role="img" aria-label="A member's card with your name on it"><span class="sw-mark"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span><p><small>Member</small><b>Your name</b><span>Free</span></p></div>
<div class="sw-plan-says">
<p class="sw-plan-name">Member<b>Free</b></p>
<ul class="sw-plan-list">
<li>{{icon check 16}}<span><b>Say something</b>Under a video, a post, a lesson or an answer.</span></li>
<li>{{icon check 16}}<span><b>Sign the guestbook</b>With a picture if you like.</span></li>
<li>{{icon check 16}}<span><b>Open the members' lessons</b>The moment you are signed in.</span></li>
</ul>
<p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#when-to-use-it">{{icon mail 16}}Become a member</a><a class="sw-btn sw-btn-quiet" href="#when-to-use-it">Sign in</a></p>
</div>
</section>
:::

## When to use it

Once, on the page that says what an account is. There is one plan and it is free, so `sw-plan` is a single block: never two side by side, never a table of tiers, never a price struck through.

## The card

`sw-plan-card` draws the account as the thing it is: the site's [mark](/components/mark/), the word "Member", a name and what it costs. `sw-flip` beside it makes it read the other way round, dark on a light page and light on a dark one. It has no shadow and it does not tilt.

::: example
<div class="sw-plan-card sw-flip ds-fit-sm" role="img" aria-label="A member's card"><span class="sw-mark"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></span><p><small>Member since March</small><b>A. Reader</b><span>Free</span></p></div>
:::

Before somebody has signed in, the name is "Your name". After, it is theirs. A long name is cut with three dots, never shrunk.

## What it opens

`sw-plan-list` is a list of ticks. Each line is what a member can do, in bold, and one short sentence. Three or four lines. Each is something the account really opens today.

::: do
<ul class="sw-plan-list ds-fit-sm"><li>{{icon check 16}}<span><b>Sign the guestbook</b>With a picture if you like.</span></li><li>{{icon check 16}}<span><b>Open the members' lessons</b>The moment you are signed in.</span></li></ul>
---
What you can do, said as a thing you do.
:::
::: dont
<ul class="sw-plan-list ds-fit-sm"><li>{{icon check 16}}<span><b>Premium experience</b>And much more.</span></li><li>{{icon check 16}}<span><b>Exclusive perks</b>Coming soon.</span></li></ul>
---
Ticks beside promises. A tick means it is there now.
:::

## The dash

The page a member lands on. `sw-dash-who` is the top: the [face](/components/face/), a greeting and one line on the left, what to press on the right. `sw-dash` holds the parts two to a line, each a `sw-dash-part` under a hairline with a small [head](/components/head/). `sw-dash-wide` takes the whole line.

::: example column
<div class="sw-stack sw-stack-6">
<div class="sw-dash-who"><div><span class="sw-face sw-face-lg" aria-hidden="true">A</span><div><p class="sw-h2">Hello, A.</p><p class="sw-quiet">A free account, made in March.</p></div></div><p class="sw-btns"><a class="sw-btn sw-btn-sm" href="#the-dash">{{icon edit 16}}Edit your profile</a><button class="sw-btn sw-btn-sm sw-btn-quiet" type="button">{{icon leave 16}}Sign out</button></p></div>
<div class="sw-dash">
<section class="sw-dash-part"><div class="sw-head sw-head-sm">{{icon talk}}<h3 class="sw-head-title">What you wrote</h3></div><ul class="sw-rows sw-rows-tight"><li><a class="sw-row" href="#the-dash"><span class="sw-row-text"><span class="sw-row-name">"Which question was it?"</span><span class="sw-row-line">Under A flat in two weeks</span></span><span class="sw-row-end">13 Nov</span></a></li><li><a class="sw-row" href="#the-dash"><span class="sw-row-text"><span class="sw-row-name">"Found the site through a short about canals."</span><span class="sw-row-line">In the guestbook</span></span><span class="sw-row-end">2 Nov</span></a></li></ul></section>
<section class="sw-dash-part"><div class="sw-head sw-head-sm">{{icon bell}}<h3 class="sw-head-title">What you are told about</h3></div><div class="sw-stack sw-stack-1"><label class="sw-switch sw-switch-end"><input type="checkbox" role="switch" checked><span>The letter<small>One email a month</small></span></label><label class="sw-switch sw-switch-end"><input type="checkbox" role="switch"><span>New lessons<small>When a course you started gets another</small></span></label></div></section>
</div>
</div>
:::

- Five parts at most. A dash is a short page about one person, not a wall of panels.
- A part is set apart by its hairline. No box, no ground, no shadow.
- No charts and no score. Numbers on it are about this person and true.

The whole page is on [Membership](/patterns/membership/).

## Accessibility

- The card is a drawing: `role="img"` and a name, since everything on it is said again beside it.
- The ticks are decoration. The words carry the meaning, so a line still reads with no icon.
- Each part of the dash is a `<section>` with a real heading.
