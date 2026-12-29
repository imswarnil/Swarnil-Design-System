---
title: Audio
summary: One sound. A button to play it, what it is, how far in it is, and a way to mute it.
group: Media
order: 128
css: audio
icon: audio
---

::: example
<figure class="sw-audio" data-sw-audio style="width:min(100%,30rem)">
<audio src="/assets/sound/two-notes.wav" preload="metadata" controls></audio>
<figcaption>Two notes, three seconds</figcaption>
<div class="sw-audio-box">
<button type="button" class="sw-audio-play" data-sw-audio-play aria-label="Play">{{icon start 20}}{{icon pause 20}}</button>
<div class="sw-audio-top"><span class="sw-audio-name">Two notes, three seconds</span><span class="sw-audio-time">0:00 / 0:03</span></div>
<input class="sw-audio-line" type="range" min="0" max="3.2" step="0.01" value="0" aria-label="Where in the sound">
<div class="sw-audio-foot"><span class="sw-audio-file">{{icon audio}}two-notes.wav</span><button type="button" class="sw-audio-mute" data-sw-audio-mute aria-pressed="false" aria-label="Mute">{{icon vol}}{{icon mute}}</button></div>
</div>
</figure>
:::

For one recording inside a page: a voice note, a clip of an interview, how a thing sounds. It is not a playlist: several sounds are several of these, one under another, and starting one stops the others. A recording with pictures is a [player](/components/player/).

## What it says

::: anatomy
<figure class="sw-audio" data-sw-audio style="width:min(100%,30rem)">
<audio src="/assets/sound/two-notes.wav" preload="metadata" controls></audio>
<figcaption>The tram outside at six</figcaption>
<div class="sw-audio-box">
<button type="button" class="sw-audio-play" data-sw-audio-play aria-label="Play">{{icon start 20}}{{icon pause 20}}</button>
<div class="sw-audio-top"><span class="sw-audio-name">The tram outside at six</span><span class="sw-audio-time">0:00 / 0:03</span></div>
<input class="sw-audio-line" type="range" min="0" max="3.2" step="0.01" value="0" aria-label="Where in the sound">
<div class="sw-audio-foot"><span class="sw-audio-file">{{icon audio}}tram-at-six.wav</span><button type="button" class="sw-audio-mute" data-sw-audio-mute aria-pressed="false" aria-label="Mute">{{icon vol}}{{icon mute}}</button></div>
</div>
</figure>
---
.sw-audio-play | Play | One button, two marks: play, and pause while the sound runs | left
.sw-audio-name | The name | What will be heard, in a few words. Cut short with an ellipsis if it runs out of room | top
.sw-audio-time | The time | How far in, and how long: `0:12 / 0:41` | top
.sw-audio-line | The line | The same, as something to drag. The browser's own slider in the colour of the words | right
.sw-audio-file | The file | Its name, in the code face. Leave it out if it says nothing | bottom
.sw-audio-mute | Mute | Shows the crossed speaker and carries `aria-pressed="true"` when the sound is off | bottom
:::

```html
<figure class="sw-audio" data-sw-audio>
	<audio src="voice-note.mp3" preload="metadata" controls></audio>
	<figcaption>What the flat sounded like at night</figcaption>
	<div class="sw-audio-box">
		<button type="button" class="sw-audio-play" data-sw-audio-play aria-label="Play">…</button>
		<div class="sw-audio-top">
			<span class="sw-audio-name">What the flat sounded like at night</span>
			<span class="sw-audio-time">0:00 / 0:41</span>
		</div>
		<input class="sw-audio-line" type="range" min="0" max="41" step="0.01" value="0" aria-label="Where in the sound">
		<div class="sw-audio-foot">
			<span class="sw-audio-file">voice-note.mp3</span>
			<button type="button" class="sw-audio-mute" data-sw-audio-mute aria-pressed="false" aria-label="Mute">…</button>
		</div>
	</div>
</figure>
```

## With the script, and without

A real `<audio>` element, a caption, and a drawn player beside them. Both of these are the whole part, and nothing is missing from either.

::: example two
<div><figure class="sw-audio" data-sw-audio>
<audio src="/assets/sound/two-notes.wav" preload="metadata" controls muted></audio>
<figcaption>The same sound, starting muted</figcaption>
<div class="sw-audio-box">
<button type="button" class="sw-audio-play" data-sw-audio-play aria-label="Play">{{icon start 20}}{{icon pause 20}}</button>
<div class="sw-audio-top"><span class="sw-audio-name">Starting muted</span><span class="sw-audio-time">0:00 / 0:03</span></div>
<input class="sw-audio-line" type="range" min="0" max="3.2" step="0.01" value="0" aria-label="Where in the sound">
<div class="sw-audio-foot"><span class="sw-audio-file">{{icon audio}}two-notes.wav</span><button type="button" class="sw-audio-mute" data-sw-audio-mute aria-pressed="true" aria-label="Sound on">{{icon vol}}{{icon mute}}</button></div>
</div>
</figure><p class="sw-small"><b>With the script.</b> The drawn player takes the place of the browser's and steers the real element, which stays in the page. This one starts muted</p></div>
<div><figure class="sw-audio">
<audio src="/assets/sound/two-notes.wav" preload="none" controls></audio>
<figcaption>Two notes, three seconds</figcaption>
</figure><p class="sw-small"><b>Without it.</b> The browser's own player, with the caption under it. Leave <code>data-sw-audio</code> off to keep it this way</p></div>
:::

## In a post

Between two paragraphs, as wide as the words. If the sound is someone talking, what they say is on the page as well: a sound is the slowest way there is to get at a sentence.

::: example column
<div class="sw-prose ds-fit-lg ds-fit-mid">
<p>The flat faces the tram line. The agent said you stop hearing it after a week, which is true of the trams and not of the bell.</p>
<figure class="sw-audio" data-sw-audio>
<audio src="/assets/sound/two-notes.wav" preload="metadata" controls></audio>
<figcaption>The bell, from the kitchen window</figcaption>
<div class="sw-audio-box">
<button type="button" class="sw-audio-play" data-sw-audio-play aria-label="Play: the bell, from the kitchen window">{{icon start 20}}{{icon pause 20}}</button>
<div class="sw-audio-top"><span class="sw-audio-name">The bell, from the kitchen window</span><span class="sw-audio-time">0:00 / 0:03</span></div>
<input class="sw-audio-line" type="range" min="0" max="3.2" step="0.01" value="0" aria-label="Where in the sound">
<div class="sw-audio-foot"><span class="sw-audio-file">{{icon audio}}two-notes.wav</span><button type="button" class="sw-audio-mute" data-sw-audio-mute aria-pressed="false" aria-label="Mute">{{icon vol}}{{icon mute}}</button></div>
</div>
</figure>
<details class="sw-fold"><summary>What you hear{{icon down}}</summary><div><p>Two notes, the second lower than the first, about a second apart.</p></div></details>
<p>We took the flat anyway.</p>
</div>
:::

The sound on this page is a sample of two notes, whatever its name says.

## Rules

::: do
<p class="sw-audio-name" style="width:100%;white-space:normal">The tram outside at six in the morning</p>
---
The name says what will be heard.
:::
::: dont
<div style="display:flex;align-items:center;gap:.75rem;width:100%;padding:.75rem 1rem;border-radius:1rem;background:linear-gradient(135deg,#1db954,#0b6b2e);color:#fff;box-shadow:0 .5rem 1rem rgb(0 0 0/.2)"><b>Audio 1</b><span style="flex:1;height:1.5rem;background:repeating-linear-gradient(90deg,#fff 0 2px,transparent 2px 5px);opacity:.7"></span><b>Listen</b></div>
---
"Audio 1", a drawn waveform and a colour of its own. It says nothing about the sound.
:::

- The time is minutes and seconds.
- Nothing plays until it is asked to.

## Accessibility

- The play and mute buttons are real buttons with a name that changes with what they will do: "Play" and "Pause", "Mute" and "Sound on".
- The line is a real slider. The arrow keys move it, and it says where it is as a time, not as a number.
- Speech has a transcript on the page, under the sound or folded away beneath it.

## Related

[Player](/components/player/), [Fold](/components/fold/), [Range](/components/range/), [Prose](/components/prose/).
