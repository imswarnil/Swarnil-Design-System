---
title: Forms and signing in
summary: A form asks for as little as it can, answers in one plain line, and the page you sign in on has nothing else on it.
order: 14
icon: enter
css: door
group: The site
---

::: example column
<form class="sw-form ds-fit" method="dialog">
<div class="sw-field"><label class="sw-label" for="f-name">Your name</label><input class="sw-input" id="f-name" type="text" autocomplete="name" placeholder="As it should appear beside what you write"></div>
<div class="sw-field"><label class="sw-label" for="f-mail">Email address</label><input class="sw-input" id="f-mail" type="email" autocomplete="email" placeholder="you@example.com"><p class="sw-help">Used to sign you in. It is never shown.</p></div>
<label class="sw-check"><input type="checkbox"><span>Send me the letter<small>One email when something new is out. Nothing else.</small></span></label>
<div class="sw-form-end"><button class="sw-btn sw-btn-ink" type="submit">Make my account</button><p class="sw-form-note">You can forget the account again at any time.</p></div>
</form>
:::

## A form asks for as little as it can

Every field is a small cost to the person filling it in. So a form here asks for what it needs to do its job and nothing it would merely like to have. A sign up is a name and an address. A sign in is an address.

The parts are the [field](/components/field/), the [tick box](/components/checkbox/) and the [form](/components/form/) that stands them together. Four things hold for every form built from them.

- **A label in words above every field.** A placeholder is an example of an answer, never the question.
- **One column.** Two short fields that belong together may share a line. Nothing else does.
- **One button that matters**, in ink, first on the last line. A way out beside it is quiet.
- **Say why, once, in small print**, when a field might make somebody hesitate.

::: note The forms on this page go nowhere
Each demo form is written `method="dialog"` so that pressing its button does nothing. A real one posts to your own address and its fields have names.
:::

## Saying what happened

When somebody presses the button, the page says back what happened in one plain line, in the place where they were looking. That line is a [message](/components/message/): a mark and a sentence.

::: example replay
<p class="sw-msg" role="status">{{icon check}}Done. You are on the list.</p>
:::

::: do
<p class="sw-msg" role="status">{{icon check}}Saved. Your name now reads A. Reader.</p>
---
One line, a mark before it, where the form was. It says what changed, in the words the reader would use.
:::
::: dont
<p class="ds-wrong-box">Success. Your request has been processed.</p>
---
A box with a rounded border round the answer. It turns one sentence into an event, and the sentence says nothing about what was done.
:::

Which part says it depends on how long the answer has to stay.

| The answer | Part | Why |
| --- | --- | --- |
| Stays until the reader moves on: a sign up, a saved profile | [Message](/components/message/) | It replaces the form or sits under it, and it is still there when they look back. |
| Can go by itself: "Link copied" | [Toast](/components/toast/) | Nobody needs to read it twice. |
| Has a title and a paragraph, or is a warning | [Note](/components/note/) | It is something to read, not an echo. |
| Must be decided before anything else | [Dialog](/components/dialog/) | Only for what cannot be undone. |

## When something is wrong

Say it under the field it belongs to, in words, when the reader leaves the field or presses the button. There is no red here, so the field turns to ink and the sentence carries a mark.

::: example column
<form class="sw-form ds-fit" method="dialog">
<div class="sw-field"><label class="sw-label" for="f-bad">Email address</label><input class="sw-input" id="f-bad" type="email" value="a.reader@" aria-invalid="true" aria-describedby="f-bad-says"><p class="sw-error" id="f-bad-says">{{icon alert}}That address stops after the @. Add the rest.</p></div>
<div class="sw-form-end"><button class="sw-btn sw-btn-ink" type="submit">Email me a link</button></div>
</form>
:::

- Say what is wrong and what to do about it. "That address stops after the @" and not "Invalid input".
- Keep what was typed. Nobody should type a form twice.
- Do not disable the button to say that something is missing. A dead button cannot explain itself.

## Small controls answer

A tick box draws its tick, a radio fills from the middle, a switch slides. Each takes a quarter of a second or less, and each is complete without the motion for a reader who has asked for less of it. Press them.

::: example
<fieldset class="sw-checks"><legend class="sw-label">Tell me about</legend>
<label class="sw-check"><input type="checkbox" checked><span>New videos</span></label>
<label class="sw-check"><input type="checkbox"><span>New writing</span></label>
</fieldset>
<fieldset class="sw-checks"><legend class="sw-label">How often</legend>
<label class="sw-radio"><input type="radio" name="f-often" checked><span>As it happens</span></label>
<label class="sw-radio"><input type="radio" name="f-often"><span>Once a week</span></label>
</fieldset>
<label class="sw-switch"><input type="checkbox" role="switch" checked><span>Show my picture<small>Beside what you write</small></span></label>
:::

A [tick box](/components/checkbox/) and a [radio](/components/radio/) wait for the button. A [switch](/components/switch/) takes effect the moment it is pressed, so it never sits in a form that has a Save.

## Signing in

::: shape door

The page you sign in on is the one page with no bar and no footer. It is two halves and exactly one window tall, so nothing on it scrolls and nothing competes with the field. The first half asks. The second, on the soft ground, says what an account is for. It is light in both halves: a sign in is not a stage.

::: page "sign in" 760
<main class="sw-door">
<section class="sw-door-ask">
<div class="sw-door-top"><a class="sw-mark" href="#" aria-label="swarnil, first page"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></a><a class="sw-btn sw-btn-sm sw-btn-quiet" href="#">{{icon left 16}}Back to the site</a></div>
<div class="sw-door-in">
<nav class="sw-tabs" aria-label="Sign in or make an account"><a href="#" aria-current="page">{{icon enter 16}}Sign in</a><a href="#">{{icon account 16}}Make an account</a></nav>
<div><h1 class="sw-door-title">Sign in</h1><p class="sw-door-line">There is no password. Type the address you signed up with and a link by email signs you in.</p></div>
<form class="sw-form" method="dialog">
<div class="sw-field"><label class="sw-label" for="door-mail">Email address</label><input class="sw-input" id="door-mail" type="email" autocomplete="email" placeholder="you@example.com" required></div>
<button class="sw-btn sw-btn-ink sw-btn-full" type="submit">{{icon mail 16}}Email me a link</button>
<p class="sw-form-note">The link works once, and for fifteen minutes.</p>
</form>
<ol class="sw-steps" aria-label="How it goes"><li aria-current="step"><p class="sw-step-name">Type your address</p></li><li><p class="sw-step-name">Open the email</p></li><li><p class="sw-step-name">Press the link</p></li></ol>
</div>
<p class="sw-door-foot"><a href="#">Privacy</a><a href="#">Terms</a><a href="#">What an account is</a></p>
</section>
<aside class="sw-door-side" aria-label="What an account is for"><div>
<div class="sw-door-pic"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook lying open on a desk" width="1600" height="1067"></div>
<p class="sw-h3">An account is for writing here</p>
<ul class="sw-rows">
<li><div class="sw-row"><span class="sw-tile">{{icon talk}}</span><span><span class="sw-row-name">Comments</span><span class="sw-row-line">Under a post, a video or a lesson.</span></span></div></li>
<li><div class="sw-row"><span class="sw-tile">{{icon book}}</span><span><span class="sw-row-name">The guestbook</span><span class="sw-row-line">One line, with a picture if you like.</span></span></div></li>
<li><div class="sw-row"><span class="sw-tile">{{icon cap}}</span><span><span class="sw-row-name">Lessons for members</span><span class="sw-row-line">The ones in a course that are not open to everyone.</span></span></div></li>
</ul>
<p class="sw-small sw-quiet">It is free, and there is nothing to remember.</p>
</div></aside>
</main>
:::

What is on it, and nothing more:

1. **The mark and a way back**, at the top. Somebody who arrived by mistake leaves in one press.
2. **Two tabs**: sign in, or make an account. They are the same page with one more field.
3. **One field and one button.** No password, so no "forgot it", no rules about symbols, and nothing to leak.
4. **The three steps**, so the reader knows an email is coming before they press. The step they are on is in ink.
5. **Small print at the foot**: privacy, terms, what an account is.

### After the button

The page does not move on. The form gives way to one line that says what happened, and the steps move to the second. The address is not repeated back, and the page says the same thing whether or not that address has an account, so it cannot be used to find out who has one.

::: page "link sent" 760
<main class="sw-door">
<section class="sw-door-ask">
<div class="sw-door-top"><a class="sw-mark" href="#" aria-label="swarnil, first page"><span class="sw-mark-tile">S</span><span class="sw-mark-word">swarnil</span></a><a class="sw-btn sw-btn-sm sw-btn-quiet" href="#">{{icon left 16}}Back to the site</a></div>
<div class="sw-door-in">
<div><h1 class="sw-door-title">Look at your email</h1><p class="sw-door-line">If that address has an account, a link is on its way to it. It works once, and for fifteen minutes.</p></div>
<p class="sw-msg" role="status">{{icon check}}Sent. You can close this page.</p>
<p class="sw-btns"><a class="sw-btn" href="#">{{icon repeat 16}}Use another address</a></p>
<ol class="sw-steps" aria-label="How it goes"><li data-done><p class="sw-step-name">Type your address</p></li><li aria-current="step"><p class="sw-step-name">Open the email</p></li><li><p class="sw-step-name">Press the link</p></li></ol>
</div>
<p class="sw-door-foot"><a href="#">Privacy</a><a href="#">Terms</a><a href="#">What an account is</a></p>
</section>
<aside class="sw-door-side" aria-label="What an account is for"><div>
<div class="sw-door-pic"><img src="/assets/photos/desk-notebook.jpg" alt="A notebook lying open on a desk" width="1600" height="1067"></div>
<p class="sw-h3">Nothing arrived?</p>
<ul class="sw-rows">
<li><div class="sw-row"><span class="sw-tile">{{icon clock}}</span><span><span class="sw-row-name">Give it a minute</span><span class="sw-row-line">Most arrive at once. A few take that long.</span></span></div></li>
<li><div class="sw-row"><span class="sw-tile">{{icon mail}}</span><span><span class="sw-row-name">Look in the other folders</span><span class="sw-row-line">A first email from a new sender often lands in spam.</span></span></div></li>
<li><div class="sw-row"><span class="sw-tile">{{icon edit}}</span><span><span class="sw-row-name">Check the spelling</span><span class="sw-row-line">Go back and type the address again.</span></span></div></li>
</ul>
</div></aside>
</main>
:::

::: do
{{art door-two}}
---
Two light halves, one field, the page exactly as tall as the window.
:::
::: dont
{{art door-busy}}
---
A dark panel with a picture behind the words, the site's bar and footer still round the form, and a page that scrolls to reach the button.
:::

## On a phone

A form is one column already, so it changes very little. Fields are the full width, the button is the full width when it is the only one, and two fields that shared a line take a line each.

The sign in page loses its second half. What is left is the mark, the way back, the form and the three steps, still one window tall. Press **Phone** on either frame above.

## Related

- [Field](/components/field/), [Tick box](/components/checkbox/), [Radio](/components/radio/), [Switch](/components/switch/) and [Form](/components/form/): the parts.
- [Message](/components/message/), [Toast](/components/toast/) and [Note](/components/note/): the ways a page answers.
- [States](/patterns/states/): what a page shows when you are signed out.
- [People](/patterns/people/): what there is once you are in.
