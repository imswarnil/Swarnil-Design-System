---
title: Your account
summary: The screen behind the face in the bar. Who you are here, how you sign in, what you are told about, and the way out.
group: Apps
order: 76
icon: account
---

::: page "your account" 1060
{{skip}}
{{app Your account}}
<main class="sw-app-body" id="main">
<div class="sw-app-head"><div><h1>Your account</h1><p>Signed in as a.writer@example.com</p></div><p class="sw-btns"><button class="sw-btn sw-btn-quiet" type="button">{{icon leave 16}}Sign out</button></p></div>
<div class="sw-dash">
<section class="sw-dash-part sw-dash-wide" aria-labelledby="me-who">
<div class="sw-head sw-head-sm"><h2 class="sw-head-title" id="me-who">Who you are here</h2><span class="sw-head-says">Shown beside what you write</span></div>
<form class="sw-form sw-form-wide" action="#main">
<div class="sw-cluster sw-cluster-4"><span class="sw-face sw-face-lg" aria-hidden="true">A</span><div class="sw-field"><label class="sw-label" for="me-pic">Your picture <small>Optional</small></label><input class="sw-file" id="me-pic" type="file" accept="image/*" aria-describedby="me-pic-help"><p class="sw-help" id="me-pic-help">A square one reads best. Up to 2 MB. With none, your first letter stands in.</p></div></div>
<div class="sw-form-row">
<div class="sw-field"><label class="sw-label" for="me-name">Name</label><input class="sw-input" id="me-name" type="text" value="A. Writer" autocomplete="name"></div>
<div class="sw-field"><label class="sw-label" for="me-line">A line about you <small>Optional</small></label><input class="sw-input" id="me-line" type="text" value="Writes the letter, and most of the posts." maxlength="80"></div>
</div>
<div class="sw-form-end"><button class="sw-btn sw-btn-ink" type="submit">Save</button><span class="sw-form-note">Saved on 2 December</span></div>
</form>
</section>
<section class="sw-dash-part" aria-labelledby="me-in">
<div class="sw-head sw-head-sm"><h2 class="sw-head-title" id="me-in">How you sign in</h2></div>
<p class="sw-ui sw-quiet">There is no password to keep. You type your address and a link is mailed to you. It works once, and for fifteen minutes.</p>
<form class="sw-form sw-form-wide" action="#main">
<div class="sw-field"><label class="sw-label" for="me-mail">The address the link goes to</label><input class="sw-input" id="me-mail" type="email" value="a.writer@example.com" autocomplete="email"><p class="sw-help">Change it and a link goes to the new address. Nothing changes until that link is followed.</p></div>
<div class="sw-form-end"><button class="sw-btn" type="submit">Change the address</button></div>
</form>
<div class="sw-stack sw-stack-2">
<h3 class="sw-caption sw-strong">Signed in on</h3>
<ul class="sw-rows sw-rows-tight">
<li><div class="sw-row"><span class="sw-tile sw-tile-sm">{{icon screen 16}}</span><span class="sw-row-text"><span class="sw-row-name">A laptop, this one</span><span class="sw-row-line">Amsterdam. Signed in today.</span></span><span class="sw-tag">Here</span></div></li>
<li><div class="sw-row"><span class="sw-tile sw-tile-sm">{{icon phone 16}}</span><span class="sw-row-text"><span class="sw-row-name">A phone</span><span class="sw-row-line">Amsterdam. Last used yesterday.</span></span><button class="sw-btn sw-btn-sm sw-btn-quiet" type="button">Sign out</button></div></li>
<li><div class="sw-row"><span class="sw-tile sw-tile-sm">{{icon monitor 16}}</span><span class="sw-row-text"><span class="sw-row-name">A desktop</span><span class="sw-row-line">Utrecht. Last used on 28 November.</span></span><button class="sw-btn sw-btn-sm sw-btn-quiet" type="button">Sign out</button></div></li>
</ul>
<p class="sw-btns"><button class="sw-btn sw-btn-sm" type="button" data-sw-open="#me-out">{{icon leave 16}}Sign out everywhere</button></p>
</div>
</section>
<section class="sw-dash-part" aria-labelledby="me-told">
<div class="sw-head sw-head-sm"><h2 class="sw-head-title" id="me-told">What you are told about</h2><span class="sw-head-says">By mail</span></div>
<div class="sw-stack sw-stack-1">
<label class="sw-switch sw-switch-end"><input type="checkbox" role="switch" checked><span>A comment is waiting<small>One mail a day at most, with all of them in it</small></span></label>
<label class="sw-switch sw-switch-end"><input type="checkbox" role="switch" checked><span>Somebody answers you<small>When a reply is written under something of yours</small></span></label>
<label class="sw-switch sw-switch-end"><input type="checkbox" role="switch"><span>A new member<small>Each time somebody makes an account</small></span></label>
<label class="sw-switch sw-switch-end"><input type="checkbox" role="switch" checked><span>The week in numbers<small>On a Monday morning. Visits, members and what was read most</small></span></label>
<label class="sw-switch sw-switch-end"><input type="checkbox" role="switch" checked disabled><span>A sign-in from somewhere new<small>Always sent</small></span></label>
</div>
<p class="sw-small sw-quiet">A switch takes effect when it is pressed, so there is nothing to save here. The last one cannot be turned off: it is how you would find out that somebody else had your link.</p>
</section>
<section class="sw-dash-part sw-dash-wide" aria-labelledby="me-go">
<div class="sw-head sw-head-sm"><h2 class="sw-head-title" id="me-go">Leaving</h2></div>
<ul class="sw-rows">
<li><div class="sw-row"><span class="sw-row-text"><span class="sw-row-name">Take what is kept about you</span><span class="sw-row-line">Your name, your address, what you wrote and when you signed in, as one file.</span></span><button class="sw-btn sw-btn-sm" type="button">{{icon download 16}}Make the file</button></div></li>
<li><div class="sw-row"><span class="sw-row-text"><span class="sw-row-name">Close your account</span><span class="sw-row-line">Your name comes off what you wrote and you are signed out everywhere. This cannot be undone.</span></span><button class="sw-btn sw-btn-sm" type="button" data-sw-open="#me-close">Close the account</button></div></li>
</ul>
</section>
</div>
<dialog class="sw-dialog" id="me-out" data-sw-dialog aria-labelledby="me-out-title">
<div class="sw-dialog-head"><h2 class="sw-dialog-title" id="me-out-title">Sign out everywhere?</h2><button class="sw-btn sw-btn-quiet sw-btn-icon sw-btn-sm" type="button" data-sw-close aria-label="Close">{{icon close}}</button></div>
<div class="sw-dialog-body"><p>The phone, the desktop and this laptop are all signed out. To come back you ask for a new link.</p></div>
<div class="sw-dialog-end"><button class="sw-btn" type="button" data-sw-close>Stay signed in</button><button class="sw-btn sw-btn-ink" type="button" data-sw-close>Sign out everywhere</button></div>
</dialog>
<dialog class="sw-dialog" id="me-close" data-sw-dialog aria-labelledby="me-close-title">
<form method="dialog">
<div class="sw-dialog-head"><h2 class="sw-dialog-title" id="me-close-title">Close your account for good?</h2><button class="sw-btn sw-btn-quiet sw-btn-icon sw-btn-sm" type="button" data-sw-close aria-label="Close">{{icon close}}</button></div>
<div class="sw-dialog-body"><p>Your name comes off the 14 posts and 38 comments you wrote. They stay. You are signed out everywhere, and nobody can open this account again.</p><div class="sw-field"><label class="sw-label" for="me-close-mail">To go on, type your address</label><input class="sw-input" id="me-close-mail" type="email" required autocomplete="off"><p class="sw-help">It is: a.writer@example.com</p></div></div>
<div class="sw-dialog-end"><button class="sw-btn sw-btn-ink" type="button" data-sw-close>Keep the account</button><button class="sw-btn" type="submit">Close it for good</button></div>
</form>
</dialog>
</main>
</div>
</div>
:::

Everything a person can change about themselves in a tool, on one screen. It is not a section of the tool, so it is not in the list on the left: it is reached from the face at the end of the bar.

## Where it is reached from

::: example column
<div class="ds-a1-bar">
<div class="ds-a1-bar-top">
<strong class="sw-ui">Overview</strong>
<span>
<button type="button" class="sw-bar-btn" aria-label="Light or dark" data-sw-theme-toggle>{{icon contrast}}</button>
<button type="button" class="sw-bar-btn" aria-label="What is new">{{icon bell}}</button>
<details class="sw-menu sw-menu-end" open>
<summary aria-label="Your account"><span class="sw-face sw-face-sm" aria-hidden="true">A</span></summary>
<div class="sw-menu-panel">
<a href="/patterns/account/">{{icon account}}<span>A. Writer<small>a.writer@example.com</small></span></a>
<hr>
<a href="/patterns/account/">{{icon sliders}}Your account</a>
<button type="button" data-sw-theme-toggle>{{icon contrast}}Light or dark</button>
<hr>
<a href="/patterns/account/">{{icon leave}}Sign out</a>
</div>
</details>
</span>
</div>
</div>
:::

The face is a [menu](/components/menu/). Its first line says who is signed in, because a person with two accounts needs to know which this is. Signing out is last and set apart, and it is on the menu as well as on the screen: nobody should have to open a page to leave.

## What is on it

1. **Who you are here.** A name, a picture and one line. These are the only things about you another person sees, so the heading says where they are shown.
2. **How you sign in.** There is no password in this system: an address, and a link that is mailed to it. So this part has one field and a list of the places you are signed in, each with its own way out and one button for all of them.
3. **What you are told about.** A [switch](/components/switch/) for each kind of mail, with a line that says how often it comes. One that cannot be turned off is shown, switched on and disabled, with the reason.
4. **Leaving.** Taking your things with you, then closing the account. The first changes nothing and comes first.

::: do
<div class="sw-stack sw-stack-2" style="width:100%"><p class="sw-ui sw-strong">How you sign in</p><p class="sw-small sw-quiet">A link is mailed to a.writer@example.com. It works once, and for fifteen minutes.</p></div>
---
Say how signing in works, in a sentence, where the person can change it.
:::
::: dont
<div class="sw-stack sw-stack-2" style="width:100%"><div class="sw-field"><label class="sw-label" for="no-old">Current password</label><input class="sw-input sw-input-sm" id="no-old" type="password" value="12345678"></div><div class="sw-field"><label class="sw-label" for="no-new">New password</label><input class="sw-input sw-input-sm" id="no-new" type="password"></div><p class="sw-help">8 or more characters, with a capital, a number and a symbol.</p></div>
---
Password fields and a rule to remember. The system has no passwords, so it has no screen for changing one.
:::

## Rules

- **The profile is saved with a button; the switches are not.** A form of fields is saved whole. A switch takes effect when it is pressed, and the part says so.
- **A device is named by what it is and where**, "A phone, Amsterdam", never by a string a browser sent.
- **The device you are on is marked**, and has no button: signing out of it is the button at the top.
- **Leaving asks twice.** The dialog says what stays and what goes, and wants your address typed before its second button works. The ink button keeps the account.
- **Nothing here is about the site.** Its name, its letter and its members are in [settings](/patterns/admin/). A person looks for their own name in one place and the site's in another.
- A visitor with a free account has a page of their own, set out for reading: see [Membership](/patterns/membership/).

## Related

[An admin console](/patterns/admin/), [App frame](/components/app/), [Menu](/components/menu/), [Face](/components/face/), [Switch](/components/switch/), [Upload](/components/upload/), [Dialog](/components/dialog/), [Forms and signing in](/patterns/forms/).
