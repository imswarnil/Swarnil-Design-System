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

## When to use it

- For one recording inside a page: a voice note, a clip of an interview, how a thing sounds.
- When the reader should hear it without leaving what they are reading.

It is not a playlist. Several sounds are several of these, one under another, and starting one stops the others. A recording with pictures is a video, and that is a [player](/components/player/).

## What it is made of

A real `<audio>` element, a caption, and a drawn player beside them.

Without the script, the browser's own player shows, with the caption under it. That is a complete part and nothing is missing. With the script, the drawn player takes its place and steers the real element, which stays in the page.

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

The play button holds two icons, play and then pause, and the mute button holds two, sound and then muted. The part shows the one that applies.

## The four things it says

| Piece | What it says |
| --- | --- |
| The name | What the sound is, in a few words. It is cut short with an ellipsis if it runs out of room. |
| The time | How far in, and how long: `0:12 / 0:41`. |
| The line | The same, as something you can drag. It is the browser's own slider in the colour of the words. |
| The file | The file's name, in the code face, for someone who wants to know what they are hearing. Leave it out if it says nothing. |

## States

At rest the button shows play. While the sound runs it shows pause, and the line and the time move. Muted, the small button at the foot shows the crossed speaker and carries `aria-pressed="true"`.

::: example column
<figure class="sw-audio" data-sw-audio style="width:min(100%,30rem);margin-inline:auto">
<audio src="/assets/sound/two-notes.wav" preload="metadata" controls muted></audio>
<figcaption>The same sound, starting muted</figcaption>
<div class="sw-audio-box">
<button type="button" class="sw-audio-play" data-sw-audio-play aria-label="Play">{{icon start 20}}{{icon pause 20}}</button>
<div class="sw-audio-top"><span class="sw-audio-name">The same sound, starting muted</span><span class="sw-audio-time">0:00 / 0:03</span></div>
<input class="sw-audio-line" type="range" min="0" max="3.2" step="0.01" value="0" aria-label="Where in the sound">
<div class="sw-audio-foot"><span class="sw-audio-file">{{icon audio}}two-notes.wav</span><button type="button" class="sw-audio-mute" data-sw-audio-mute aria-pressed="true" aria-label="Sound on">{{icon vol}}{{icon mute}}</button></div>
</div>
</figure>
:::

## Words

- The name says what will be heard: "The tram outside at six in the morning". Not "Audio 1", not "Listen".
- The time is minutes and seconds.
- If the sound is someone talking, put what they say in the page as well. A sound is the slowest way there is to get at a sentence.

## Accessibility

- The play and mute buttons are real buttons with a name that changes with what they will do: "Play" and "Pause", "Mute" and "Sound on".
- The line is a real slider. The arrow keys move it, and it says where it is as a time, not as a number.
- Nothing plays until it is asked to.
- Speech has a transcript on the page, under the sound or folded away beneath it.
