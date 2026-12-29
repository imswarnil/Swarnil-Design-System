---
title: Live
summary: A stream is a set of scenes that somebody switches between. Twenty one of them on one skeleton, from the clock before it starts to the sting after it ends.
group: Whole frames
order: 100
css: live
icon: record
---

A stream is a set of scenes that somebody switches between. Every scene here hangs from one skeleton, so a switch never moves the things that stay.

::: anatomy flush
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
<div class="sw-v-chat sw-v-chat-side">
<span class="sw-v-chat-head">{{icon talk}}Comments</span>
<p class="sw-v-chat-row"><b>A. Reader</b><span>Which microphone is that?</span></p>
<p class="sw-v-chat-row"><b>M. Walker</b><span>The sound is good today</span></p>
<p class="sw-v-chat-row"><b>J. Lane</b><span>Can you show the folder again?</span></p>
<p class="sw-v-chat-row"><b>K. Mills</b><span>Do you name the folder or the file first?</span></p>
<p class="sw-v-chat-row"><b>B. Stone</b><span>Joining late. What did I miss?</span></p>
</div>
</div>
---
.sw-v-chip-corner | The state | Top left in every scene. Soon before, Live during, Ended after. It is not red and it does not flash | right
.sw-v-mark | The mark | Top right, as on every video | left
.sw-v-lower | A name | Low on the left. Who is talking, or the one question being answered | top
.sw-v-chat | An aside | Low on the right, standing on the same line as the name. The comments, a poll, the agenda, a small camera, what is next. One at a time | left
:::

## Every scene, in one frame

Press a name. The state, the mark, the name and the aside stay where they are. Only what the scene is about changes.

::: example flush nocode
<div class="ds-l-switch">
<div class="ds-l-set">
<div class="sw-v-frame sw-v-frame-page" data-ds-l="soon">
<i class="sw-v-back sw-v-back-grid sw-v-back-drift"></i>
<span class="sw-v-chip sw-v-chip-corner sw-v-live-off">Soon</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-card">
<span class="sw-v-card-kicker">Starts in</span>
<b class="sw-v-live-count" role="timer"><span>5:00</span></b>
<b class="sw-v-card-head">Naming things before building them</b>
<span class="sw-v-card-line">With Swarnil Singhai. Get a drink.</span>
</div>
<div class="sw-v-live-panel sw-in-build sw-from-right sw-after-4">
<span class="sw-v-live-head">{{icon list}}Today</span>
<ol class="sw-v-live-agenda">
<li><b>Why names come first</b></li>
<li><b>Three I got wrong</b></li>
<li><b>A guest joins</b></li>
<li><b>Your questions</b></li>
</ol>
</div>
</div>
<div class="sw-v-frame" data-ds-l="cam">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-lower sw-in-build sw-after-4"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
</div>
<div class="sw-v-frame" data-ds-l="chat">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-lower "><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div>
<div class="sw-v-chat sw-v-chat-side sw-in-build sw-from-right">
<span class="sw-v-chat-head">{{icon talk}}Comments</span>
<p class="sw-v-chat-row"><b>A. Reader</b><span>Which microphone is that?</span></p>
<p class="sw-v-chat-row"><b>M. Walker</b><span>The sound is good today</span></p>
<p class="sw-v-chat-row"><b>J. Lane</b><span>Can you show the folder again?</span></p>
<p class="sw-v-chat-row"><b>K. Mills</b><span>Do you name the folder or the file first?</span></p>
<p class="sw-v-chat-row sw-in-fade sw-from-bottom sw-after-12"><b>B. Stone</b><span>Joining late. What did I miss?</span></p>
</div>
</div>
<div class="sw-v-frame" data-ds-l="screen">
<i class="sw-v-ground ds-l-screen" aria-hidden="true"></i>
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-lower sw-in-build sw-after-6"><span class="sw-v-lower-tile">{{icon code}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">names.js</b><small class="sw-v-lower-line">The file from last week</small></span></div>
<div class="sw-v-cam sw-v-cam-pip sw-in-build sw-from-right"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"></div>
</div>
<div class="sw-v-frame" data-ds-l="bar">
<i class="sw-v-ground ds-l-screen" aria-hidden="true"></i>
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-topic sw-v-topic-slim sw-in-build">
<span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span>
<span class="sw-v-topic-text"><b>Swarnil Singhai</b><small>is talking</small></span>
<span class="sw-v-topic-text"><small>On screen</small><b>names.js</b></span>
</div>
</div>
<div class="sw-v-frame" data-ds-l="pair">
<div class="sw-v-live-split">
<figure class="sw-v-live-view" aria-current="true"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-2"><b>Swarnil Singhai</b><small>imswarnil.com</small></figcaption></figure>
<figure class="sw-v-live-view"><img src="/assets/photos/hands-camera.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-8"><b>M. Walker</b><small>Repairs old cameras</small></figcaption></figure>
</div>
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
</div>
<div class="sw-v-frame" data-ds-l="talk">
<div class="sw-v-live-split">
<figure class="sw-v-live-view" aria-current="true"><img src="/assets/photos/hands-camera.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-2"><b>M. Walker</b><small>Repairs old cameras</small></figcaption></figure>
</div>
<span class="sw-v-chip sw-v-chip-corner sw-v-chip-media"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-cam sw-v-cam-pip sw-in-build sw-from-right sw-after-8"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"><span class="sw-v-cam-name">Swarnil Singhai</span></div>
</div>
<div class="sw-v-frame" data-ds-l="three">
<div class="sw-v-live-split">
<figure class="sw-v-live-view"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-2"><b>Swarnil Singhai</b></figcaption></figure>
<figure class="sw-v-live-view" aria-current="true"><img src="/assets/photos/hands-camera.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-5"><b>M. Walker</b></figcaption></figure>
<figure class="sw-v-live-view"><img src="/assets/photos/camera-street.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-8"><b>J. Lane</b></figcaption></figure>
</div>
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
</div>
<div class="sw-v-frame" data-ds-l="grid">
<div class="sw-v-live-split">
<figure class="sw-v-live-view" aria-current="true"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-2"><b>Swarnil Singhai</b></figcaption></figure>
<figure class="sw-v-live-view"><img src="/assets/photos/hands-camera.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-4"><b>M. Walker</b></figcaption></figure>
<figure class="sw-v-live-view"><img src="/assets/photos/camera-street.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-6"><b>J. Lane</b></figcaption></figure>
<figure class="sw-v-live-view"><img src="/assets/photos/desk-hands.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-8"><b>K. Mills</b></figcaption></figure>
</div>
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
</div>
<div class="sw-v-frame" data-ds-l="lead">
<div class="sw-v-live-split sw-v-live-lead">
<figure class="sw-v-live-view" aria-current="true"><img src="/assets/photos/hands-camera.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-2"><b>M. Walker</b><small>Repairs old cameras</small></figcaption></figure>
<figure class="sw-v-live-view"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-5"><b>Swarnil Singhai</b></figcaption></figure>
<figure class="sw-v-live-view"><img src="/assets/photos/camera-street.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-7"><b>J. Lane</b></figcaption></figure>
<figure class="sw-v-live-view"><img src="/assets/photos/desk-hands.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-9"><b>K. Mills</b></figcaption></figure>
</div>
<span class="sw-v-chip sw-v-chip-corner sw-v-chip-media"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
</div>
<div class="sw-v-frame" data-ds-l="said">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-lower sw-v-live-said sw-in-build"><span class="sw-v-lower-tile">{{icon talk}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Do you name the folder or the file first?</b><small class="sw-v-lower-line">Asked by K. Mills</small></span></div>
</div>
<div class="sw-v-frame" data-ds-l="poll">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-live-panel sw-in-build sw-from-right">
<span class="sw-v-live-head">{{icon bars}}Poll</span>
<b>What do you name first?</b>
<ul class="sw-v-live-poll">
<li style="--sw-v-live-share: 58"><span>The folder</span><b>58%</b><i></i></li>
<li style="--sw-v-live-share: 31"><span>The file</span><b>31%</b><i></i></li>
<li style="--sw-v-live-share: 11"><span>Neither. I just start</span><b>11%</b><i></i></li>
</ul>
</div>
</div>
<div class="sw-v-frame" data-ds-l="next">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<p class="sw-v-live-next sw-in-slide sw-from-right sw-after-4"><small>Next</small><b>A guest joins</b></p>
</div>
<div class="sw-v-frame" data-ds-l="agenda">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-live-panel sw-in-build sw-from-right">
<span class="sw-v-live-head">{{icon list}}Today</span>
<ol class="sw-v-live-agenda">
<li>{{icon check}}<b>Why names come first</b></li>
<li aria-current="true"><b>Three I got wrong</b><small>Now</small></li>
<li><b>A guest joins</b></li>
<li><b>Your questions</b></li>
</ol>
</div>
</div>
<div class="sw-v-frame" data-ds-l="topic">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-topic sw-in-build">
<span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span>
<span class="sw-v-topic-text"><small>Now</small><b>Three I got wrong</b></span>
<span class="sw-v-topic-text"><small>Next</small><b>A guest joins</b></span>
</div>
</div>
<div class="sw-v-frame" data-ds-l="join">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<p class="sw-v-live-join sw-in-fade sw-from-left sw-after-4"><b>M. Walker</b> joined</p>
</div>
<div class="sw-v-frame sw-v-frame-page" data-ds-l="back">
<i class="sw-v-back sw-v-back-grid sw-v-back-drift"></i>
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-card">
<span class="sw-v-card-kicker">Naming things before building them</span>
<b class="sw-v-card-title">Back in a moment</b>
<i class="sw-v-wait"></i>
<span class="sw-v-card-line">Two minutes. The chat is open.</span>
</div>
<div class="sw-v-chat">
<span class="sw-v-chat-head">{{icon talk}}Comments</span>
<p class="sw-v-chat-row"><b>J. Lane</b><span>Good moment for a tea</span></p>
<p class="sw-v-chat-row"><b>A. Reader</b><span>Will the file be shared?</span></p>
</div>
</div>
<div class="sw-v-frame sw-v-frame-page" data-ds-l="fix">
<i class="sw-v-back sw-v-back-grid sw-v-back-drift"></i>
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-card">
<span class="sw-v-card-kicker">{{icon wrench}}A technical pause</span>
<b class="sw-v-card-title">Fixing the sound</b>
<i class="sw-v-wait"></i>
<span class="sw-v-card-line">Nothing is wrong at your end. Stay where you are.</span>
</div>
</div>
<div class="sw-v-frame sw-v-frame-page" data-ds-l="break">
<i class="sw-v-back sw-v-back-grid sw-v-back-drift"></i>
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-card">
<span class="sw-v-card-kicker">Naming things before building them</span>
<b class="sw-v-card-title">Intermission</b>
<i class="sw-v-wait"></i>
<span class="sw-v-card-line">Back in five minutes. The second half is the guest.</span>
</div>
<div class="sw-v-live-panel">
<span class="sw-v-live-head">{{icon list}}So far, and next</span>
<ol class="sw-v-live-agenda">
<li>{{icon check}}<b>Why names come first</b></li>
<li>{{icon check}}<b>Three I got wrong</b></li>
<li aria-current="true"><b>A guest joins</b><small>Next</small></li>
<li><b>Your questions</b></li>
</ol>
</div>
</div>
<div class="sw-v-frame sw-v-frame-page" data-ds-l="thanks">
<i class="sw-v-back sw-v-back-grid sw-v-back-drift"></i>
<span class="sw-v-chip sw-v-chip-corner sw-v-live-off">Ended</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-card">
<span class="sw-v-card-kicker">That is it for today</span>
<b class="sw-v-card-title">Thanks for watching</b>
<span class="sw-v-card-line">Naming things before building them</span>
</div>
<div class="sw-v-live-panel sw-in-build sw-from-right sw-after-4">
<span class="sw-v-live-head">{{icon go}}Where to next</span>
<ul class="sw-v-places">
<li class="sw-v-place"><span class="sw-v-place-tile">{{brand youtube}}</span><b class="sw-v-place-name">@imswarnil</b><span class="sw-v-place-of">The recording stays here</span></li>
<li class="sw-v-place"><span class="sw-v-place-tile">{{icon date}}</span><b class="sw-v-place-name">Thursday</b><span class="sw-v-place-of">The next stream</span></li>
</ul>
</div>
</div>
<div class="sw-v-frame sw-v-frame-page" data-ds-l="out">
<div class="sw-v-sting"><span class="sw-v-sting-tile sw-in-pop">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-sting-word sw-in-slide sw-from-left sw-after-3">swarnil</span></div>
</div>
</div>
<div class="ds-l-says">
<p data-ds-l="soon"><b>Starting soon.</b> The five minutes before. The clock counts down by itself, the paper drifts, and what is coming is listed where an aside always stands.</p>
<p data-ds-l="cam"><b>Camera.</b> The camera alone. The word Live in its corner, the mark in the other, and a name when somebody starts talking.</p>
<p data-ds-l="chat"><b>Camera and chat.</b> The comments as a column. The picture gives up a third of its width, and the name stays where it was.</p>
<p data-ds-l="screen"><b>Screen and camera.</b> A screen, with the camera small in the aside's place. What is being shown is named where a person would be.</p>
<p data-ds-l="bar"><b>Screen and a bar.</b> The screen alone. A slim bar along the foot says who is talking, because nobody can see them.</p>
<p data-ds-l="pair"><b>Side by side.</b> Two pictures, each a tile on the page. Each person is named low on the left of their own picture, and the one talking has a short line before their name.</p>
<p data-ds-l="talk"><b>Interview.</b> One large and one small. Whoever is answering has the frame, and the other stands over it in the aside's place, parted from it by the same strip.</p>
<p data-ds-l="three"><b>Three across.</b> Three people, three equal tiles. The same gap, the same corner, and each name the same distance in from its own corner.</p>
<p data-ds-l="grid"><b>Four in a grid.</b> Four make a grid of two by two, and every tile is close to the shape the camera sent. Four is the most: past that it is a call, not a show.</p>
<p data-ds-l="lead"><b>One and a column.</b> Whoever has the floor gets the room and the rest wait in a column. The large one can be a screen.</p>
<p data-ds-l="said"><b>A question.</b> One question out of the chat, large, with who asked it. It is the lower third, grown to hold a sentence.</p>
<p data-ds-l="poll"><b>A poll.</b> Two or three answers, each with a bar that fills. A share, never how many people answered.</p>
<p data-ds-l="next"><b>Up next.</b> One line slides in low on the right a minute before a change, stays a few seconds and goes.</p>
<p data-ds-l="agenda"><b>Agenda.</b> The whole plan, for someone who arrived half way. The part being talked about is marked, and what is done goes quiet.</p>
<p data-ds-l="topic"><b>Topic bar.</b> A bar that stays: who is talking, what about, and what comes after. With it up, nothing else stands low.</p>
<p data-ds-l="join"><b>Someone joined.</b> A name and one word under the state. Small, one at a time, and never a count.</p>
<p data-ds-l="back"><b>Back in a moment.</b> A short break. The stream is still live, so the word stays, and the comments stay open beside the card.</p>
<p data-ds-l="fix"><b>Technical pause.</b> Something broke. Say what, say that it is being fixed, and keep one line moving.</p>
<p data-ds-l="break"><b>Intermission.</b> A longer break, with what was covered and what is next, so the second half has a reason to stay for.</p>
<p data-ds-l="thanks"><b>Thanks.</b> The last scene. Where the recording will be and the day of the next stream, in the aside's place.</p>
<p data-ds-l="out"><b>Leaving sting.</b> The mark, alone: the square lands and the name comes out from behind it. On air it stays a second and a half, leaves, and the stream ends on an empty frame.</p>
</div>
<div class="ds-l-names" role="radiogroup" aria-label="Scene">
<p><b>Before</b><span><label><input type="radio" name="ds-l-scene" value="soon" checked><span class="sw-tag">Starting soon</span></label></span></p>
<p><b>During</b><span><label><input type="radio" name="ds-l-scene" value="cam"><span class="sw-tag">Camera</span></label><label><input type="radio" name="ds-l-scene" value="chat"><span class="sw-tag">Camera and chat</span></label><label><input type="radio" name="ds-l-scene" value="screen"><span class="sw-tag">Screen and camera</span></label><label><input type="radio" name="ds-l-scene" value="bar"><span class="sw-tag">Screen and a bar</span></label><label><input type="radio" name="ds-l-scene" value="said"><span class="sw-tag">A question</span></label><label><input type="radio" name="ds-l-scene" value="poll"><span class="sw-tag">A poll</span></label><label><input type="radio" name="ds-l-scene" value="next"><span class="sw-tag">Up next</span></label><label><input type="radio" name="ds-l-scene" value="agenda"><span class="sw-tag">Agenda</span></label><label><input type="radio" name="ds-l-scene" value="topic"><span class="sw-tag">Topic bar</span></label><label><input type="radio" name="ds-l-scene" value="join"><span class="sw-tag">Someone joined</span></label></span></p>
<p><b>Guests</b><span><label><input type="radio" name="ds-l-scene" value="pair"><span class="sw-tag">Side by side</span></label><label><input type="radio" name="ds-l-scene" value="talk"><span class="sw-tag">Interview</span></label><label><input type="radio" name="ds-l-scene" value="three"><span class="sw-tag">Three across</span></label><label><input type="radio" name="ds-l-scene" value="grid"><span class="sw-tag">Four in a grid</span></label><label><input type="radio" name="ds-l-scene" value="lead"><span class="sw-tag">One and a column</span></label></span></p>
<p><b>Between</b><span><label><input type="radio" name="ds-l-scene" value="back"><span class="sw-tag">Back in a moment</span></label><label><input type="radio" name="ds-l-scene" value="fix"><span class="sw-tag">Technical pause</span></label><label><input type="radio" name="ds-l-scene" value="break"><span class="sw-tag">Intermission</span></label></span></p>
<p><b>After</b><span><label><input type="radio" name="ds-l-scene" value="thanks"><span class="sw-tag">Thanks</span></label><label><input type="radio" name="ds-l-scene" value="out"><span class="sw-tag">Leaving sting</span></label></span></p>
</div>
</div>
:::

The names are radio buttons and the stylesheet does the rest, so this needs no script. A scene's entrance plays when it is picked, which is what a streaming tool does when it shows a layer.

## One skeleton

| What | Where | What it is, scene by scene |
| --- | --- | --- |
| The state | Top left | `sw-v-chip sw-v-chip-corner`. Soon, Live, Ended |
| The mark | Top right | `sw-v-mark`. The same square, the whole stream |
| A name | Low left | `sw-v-lower`. A person, a file on screen, a question from the chat |
| An aside | Low right | `sw-v-chat`, `sw-v-live-panel`, `sw-v-cam-pip`, `sw-v-live-next`. On the name's line, one at a time |
| A bar | The foot | `sw-v-topic`. Under the name's line. With it up, nothing else stands low |
| The scene | Behind | A camera, a screen, two to four cameras as tiles, or a card on a [back](/video/backgrounds/) |

The margins are [the frame's](/video/frame/): a twentieth in for anything with a ground, a tenth in for bare words. A waiting scene's words start on the inner line and its state on the outer one, like every card.

## A run of show

Forty five minutes, and which scene is on when. The times are an example: yours follow what you say.

::: track 2700 minutes
Starting soon | 0 | 300
Camera | 300 | 540 | 2520 | 2610
Screen and camera | 540 | 900 | 960 | 1200
Technical pause | 900 | 960
Screen and a bar | 1200 | 1320
Intermission | 1320 | 1620
Side by side | 1620 | 1740
Interview | 1740 | 2100
Back in a moment | 2100 | 2160
Camera and chat | 2160 | 2520
Thanks | 2610 | 2685
Leaving sting | 2685 | 2700
:::

And what is laid over the scene that is on. Each of these comes and goes; the scene under it does not change.

::: track 2700 minutes
The word Live | 300 | 2610
A name | 305 | 311 | 1625 | 1631 | 1745 | 1751
Topic bar | 330 | 540
Someone joined | 370 | 374 | 800 | 804 | 2200 | 2204
Agenda | 420 | 450 | 1640 | 1670
Up next | 480 | 486 | 1260 | 1266 | 2040 | 2046
A poll | 1900 | 1990
A question | 2220 | 2250 | 2340 | 2370 | 2430 | 2460
:::

## Before: the clock

A clock that the stylesheet counts down, one whole second at a time, to 0:00. It starts when the scene is shown.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<i class="sw-v-back sw-v-back-grid sw-v-back-drift"></i>
<span class="sw-v-chip sw-v-chip-corner sw-v-live-off">Soon</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-card">
<span class="sw-v-card-kicker">Starts in</span>
<b class="sw-v-live-count" role="timer"><span>5:00</span></b>
<b class="sw-v-card-head">Naming things before building them</b>
<span class="sw-v-card-line">With Swarnil Singhai. Get a drink.</span>
</div>
<div class="sw-v-live-panel sw-in-build sw-from-right sw-after-4">
<span class="sw-v-live-head">{{icon list}}Today</span>
<ol class="sw-v-live-agenda">
<li><b>Why names come first</b></li>
<li><b>Three I got wrong</b></li>
<li><b>A guest joins</b></li>
<li><b>Your questions</b></li>
</ol>
</div>
</div>
:::

```html
<b class="sw-v-live-count" role="timer"><span>5:00</span></b>
```

Five minutes unless `--sw-v-live-from` gives another number of seconds. Write the same time inside it: that is what a viewer who has asked for less motion sees, and a clock that does not run is still true for the moment the scene went up.

::: example two nocode
<div><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-grid sw-v-back-drift"></i><span class="sw-v-chip sw-v-chip-corner sw-v-live-off">Soon</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><div class="sw-v-card"><span class="sw-v-card-kicker">Starts in</span><b class="sw-v-live-count" role="timer" style="--sw-v-live-from: 90"><span>1:30</span></b><b class="sw-v-card-head">Naming things before building them</b></div></div><p class="sw-small"><b>Ninety seconds.</b> <code>--sw-v-live-from: 90</code> on the clock</p></div>
<div><div class="sw-v-frame sw-v-frame-page" data-sw-theme="dark"><i class="sw-v-back sw-v-back-grid sw-v-back-drift"></i><span class="sw-v-chip sw-v-chip-corner sw-v-live-off">Soon</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><div class="sw-v-card"><span class="sw-v-card-kicker">Starts in</span><b class="sw-v-live-count" role="timer" style="--sw-v-live-from: 600"><span>10:00</span></b><b class="sw-v-card-head">Naming things before building them</b></div></div><p class="sw-small"><b>Ten minutes, on ink.</b> <code>--sw-v-live-from: 600</code>, and <code>data-sw-theme="dark"</code> on the frame</p></div>
:::

A clock is a promise. Put one up only if you will start when it reaches nought.

## The word Live

A word in a small ink box, top left, for as long as the stream is live. A short line before the word breathes, slowly, so the mark is seen to be running. Before the stream and after it the same box goes quiet and says so. This is the top left corner of the frame, four times its size.

::: example four nocode
<div><div class="ds-l-close"><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-grid sw-v-back-drift"></i><span class="sw-v-chip sw-v-chip-corner sw-v-live-off">Soon</span></div></div><p class="sw-small"><b>Before.</b> <code>sw-v-live-off</code></p></div>
<div><div class="ds-l-close"><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span></div></div><p class="sw-small"><b>During.</b> The line is <code>sw-v-live-on sw-pulse</code></p></div>
<div><div class="ds-l-close"><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/photos/hands-camera.jpg" alt="" loading="lazy"><span class="sw-v-chip sw-v-chip-corner sw-v-chip-media"><i class="sw-v-live-on sw-pulse"></i>Live</span></div></div><p class="sw-small"><b>Over a dark picture.</b> <code>sw-v-chip-media</code>: white, in both themes</p></div>
<div><div class="ds-l-close"><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-grid sw-v-back-drift"></i><span class="sw-v-chip sw-v-chip-corner sw-v-live-off">Ended</span></div></div><p class="sw-small"><b>After.</b> <code>sw-v-live-off</code></p></div>
:::

```html
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-chip sw-v-chip-corner sw-v-live-off">Soon</span>
<span class="sw-v-chip sw-v-chip-corner sw-v-chip-media"><i class="sw-v-live-on sw-pulse"></i>Live</span>
```

It is not red, it does not flash, and with less motion asked for the line is still. It comes off the recording: a video watched next week is not live, and should not say so.

## The camera and the comments

The comments are the aside most streams keep up longest. A window when they are a few, a column when the stream is about them.

::: example two replay nocode
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><div class="sw-v-chat sw-in-build sw-from-right"><span class="sw-v-chat-head">{{icon talk}}Comments</span><p class="sw-v-chat-row"><b>A. Reader</b><span>Which microphone is that?</span></p><p class="sw-v-chat-row"><b>M. Walker</b><span>The sound is good today</span></p><p class="sw-v-chat-row sw-in-fade sw-from-bottom sw-after-12"><b>J. Lane</b><span>Can you show the folder again?</span></p></div></div><p class="sw-small"><b>A window.</b> <code>sw-v-chat</code>. Three comments, four at most, the newest at the bottom. A new one rises into place: <code>sw-in-fade sw-from-bottom</code></p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b><small class="sw-v-lower-line">imswarnil.com</small></span></div><div class="sw-v-chat sw-v-chat-side sw-in-build sw-from-right"><span class="sw-v-chat-head">{{icon talk}}Comments</span><p class="sw-v-chat-row"><b>A. Reader</b><span>Which microphone is that?</span></p><p class="sw-v-chat-row"><b>M. Walker</b><span>The sound is good today</span></p><p class="sw-v-chat-row"><b>J. Lane</b><span>Can you show the folder again?</span></p><p class="sw-v-chat-row"><b>K. Mills</b><span>Do you name the folder or the file first?</span></p><p class="sw-v-chat-row sw-in-fade sw-from-bottom sw-after-12"><b>B. Stone</b><span>Joining late. What did I miss?</span></p></div></div><p class="sw-small"><b>A column.</b> <code>sw-v-chat sw-v-chat-side</code>. The whole height, six at most. The picture gives up a third of its width, so frame yourself left of the middle</p></div>
:::

```html
<div class="sw-v-chat sw-v-chat-side sw-in-build sw-from-right">
  <span class="sw-v-chat-head">Comments</span>
  <p class="sw-v-chat-row"><b>A. Reader</b><span>Which microphone is that?</span></p>
  <p class="sw-v-chat-row"><b>M. Walker</b><span>The sound is good today</span></p>
</div>
```

A row shows a name and what was said. It does not show a picture of the person, a badge, a count or the time. Comments go on screen only after somebody has read them: never straight from the chat.

## A question on screen

When you answer a question, put that one question up and take the comments away. It is the lower third, grown to hold a sentence: the speech mark in the square, the question, and who asked. Try how it arrives.

::: play flush build left
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-lower sw-v-live-said" data-ds-play><span class="sw-v-lower-tile">{{icon talk}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Do you name the folder or the file first?</b><small class="sw-v-lower-line">Asked by K. Mills</small></span></div>
</div>
:::

```html
<div class="sw-v-lower sw-v-live-said sw-in-build sw-out-build">
  <span class="sw-v-lower-tile"><svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#talk"/></svg></span>
  <span class="sw-v-lower-text">
    <b class="sw-v-lower-name">Do you name the folder or the file first?</b>
    <small class="sw-v-lower-line">Asked by K. Mills</small>
  </span>
</div>
```

Two lines at most. Shorten a long question to its first sentence, and read the whole of it out loud.

## A screen

The screen is the picture, and the camera goes small in the aside's place. What is being shown is named where a person would be. The grey window here stands in for your screen.

::: example flush replay
<div class="sw-v-frame">
<i class="sw-v-ground ds-l-screen" aria-hidden="true"></i>
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-lower sw-in-build sw-after-6"><span class="sw-v-lower-tile">{{icon code}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">names.js</b><small class="sw-v-lower-line">The file from last week</small></span></div>
<div class="sw-v-cam sw-v-cam-pip sw-in-build sw-from-right"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"></div>
</div>
:::

```html
<div class="sw-v-cam sw-v-cam-pip sw-in-build sw-from-right">
  <img src="camera.jpg" alt="">
</div>
```

### Which corner

Low on the right, unless what you are showing is there.

::: example two nocode
<div><div class="sw-v-frame"><i class="sw-v-ground ds-l-screen" aria-hidden="true"></i><span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><div class="sw-v-cam sw-v-cam-pip"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"></div></div><p class="sw-small"><b>Low on the right. Start here.</b> <code>sw-v-cam-pip</code>. The aside's place, and the corner of a screen that is most often empty</p></div>
<div><div class="sw-v-frame"><i class="sw-v-ground ds-l-screen" aria-hidden="true"></i><span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><div class="sw-v-cam sw-v-cam-pip sw-v-cam-left"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"><span class="sw-v-cam-name">Swarnil Singhai</span></div></div><p class="sw-small"><b>Low on the left.</b> <code>sw-v-cam-left</code>. When the thing to look at is low on the right. It stands where a name would, so the name goes under the picture</p></div>
<div><div class="sw-v-frame"><i class="sw-v-ground ds-l-screen" aria-hidden="true"></i><span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><div class="sw-v-cam sw-v-cam-pip sw-v-cam-top"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"></div></div><p class="sw-small"><b>Top right, under the mark.</b> <code>sw-v-cam-top</code>. When the foot of the screen is what you are showing: a terminal, a timeline</p></div>
<div><div class="sw-v-frame"><i class="sw-v-ground ds-l-screen" aria-hidden="true"></i><span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><div class="sw-v-cam sw-v-cam-pip sw-v-cam-top sw-v-cam-left"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"></div></div><p class="sw-small"><b>Top left, under the word Live.</b> <code>sw-v-cam-top sw-v-cam-left</code>. The last choice: most screens begin in that corner</p></div>
:::

Pick one corner for a stream and keep it. A camera that changes corner is a thing to follow.

### The screen alone

With no camera in the picture, a slim bar along the foot says who is talking.

::: example flush replay
<div class="sw-v-frame">
<i class="sw-v-ground ds-l-screen" aria-hidden="true"></i>
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-topic sw-v-topic-slim sw-in-build">
<span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span>
<span class="sw-v-topic-text"><b>Swarnil Singhai</b><small>is talking</small></span>
<span class="sw-v-topic-text"><small>On screen</small><b>names.js</b></span>
</div>
</div>
:::

```html
<div class="sw-v-topic sw-v-topic-slim sw-in-build">
  <span class="sw-v-lower-tile">S<img class="sw-v-face" src="me.jpg" alt=""></span>
  <span class="sw-v-topic-text"><b>Swarnil Singhai</b><small>is talking</small></span>
  <span class="sw-v-topic-text"><small>On screen</small><b>names.js</b></span>
</div>
```

### A screen that does not fill the frame

A phone, a window, a tall page. The screen takes the room, the camera sits on a mat beside it with a name under it, and what is left over is paper, not black. The dashed shape is the place for the screen.

::: example flush replay
<div class="sw-v-frame sw-v-frame-page">
<i class="sw-v-back sw-v-back-plus sw-v-back-whole"></i>
<div class="sw-v-desk">
<span class="sw-v-slot">Your screen</span>
<div class="sw-v-cam sw-in-build sw-from-right"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"><span class="sw-v-cam-name">Swarnil Singhai<small>imswarnil.com</small></span></div>
</div>
</div>
:::

The mat is the page's colour with a rounded corner. It is not a ring, a glow or a shape: a camera picture is a rectangle and stays one.

## More than one picture

One picture fills the frame. Two or more are tiles on the page's colour, and all of them are one family: the same strip round the tiles and between them, the same corner, and every name low on the left of its own picture.

::: example grid nocode
<div><div class="sw-v-frame"><div class="sw-v-live-split"><figure class="sw-v-live-view" aria-current="true"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who"><b>Swarnil Singhai</b></figcaption></figure><figure class="sw-v-live-view"><img src="/assets/photos/hands-camera.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who"><b>M. Walker</b></figcaption></figure></div><span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span></div><p class="sw-small"><b>Two.</b> Side by side</p></div>
<div><div class="sw-v-frame"><div class="sw-v-live-split"><figure class="sw-v-live-view"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who"><b>Swarnil Singhai</b></figcaption></figure><figure class="sw-v-live-view" aria-current="true"><img src="/assets/photos/hands-camera.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who"><b>M. Walker</b></figcaption></figure><figure class="sw-v-live-view"><img src="/assets/photos/camera-street.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who"><b>J. Lane</b></figcaption></figure></div><span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span></div><p class="sw-small"><b>Three.</b> Across</p></div>
<div><div class="sw-v-frame"><div class="sw-v-live-split"><figure class="sw-v-live-view" aria-current="true"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who"><b>Swarnil Singhai</b></figcaption></figure><figure class="sw-v-live-view"><img src="/assets/photos/hands-camera.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who"><b>M. Walker</b></figcaption></figure><figure class="sw-v-live-view"><img src="/assets/photos/camera-street.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who"><b>J. Lane</b></figcaption></figure><figure class="sw-v-live-view"><img src="/assets/photos/desk-hands.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who"><b>K. Mills</b></figcaption></figure></div><span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span></div><p class="sw-small"><b>Four.</b> A grid of two by two</p></div>
<div><div class="sw-v-frame"><div class="sw-v-live-split"><figure class="sw-v-live-view" aria-current="true"><img src="/assets/photos/hands-camera.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who"><b>M. Walker</b></figcaption></figure></div><span class="sw-v-chip sw-v-chip-corner sw-v-chip-media"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><div class="sw-v-cam sw-v-cam-pip"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"><span class="sw-v-cam-name">Swarnil Singhai</span></div></div><p class="sw-small"><b>One large, one small.</b> The small one stands over the large</p></div>
<div><div class="sw-v-frame"><div class="sw-v-live-split sw-v-live-lead"><figure class="sw-v-live-view" aria-current="true"><img src="/assets/photos/hands-camera.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who"><b>M. Walker</b></figcaption></figure><figure class="sw-v-live-view"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who"><b>Swarnil Singhai</b></figcaption></figure><figure class="sw-v-live-view"><img src="/assets/photos/camera-street.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who"><b>J. Lane</b></figcaption></figure><figure class="sw-v-live-view"><img src="/assets/photos/desk-hands.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who"><b>K. Mills</b></figcaption></figure></div><span class="sw-v-chip sw-v-chip-corner sw-v-chip-media"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span></div><p class="sw-small"><b>One and a column.</b> <code>sw-v-live-lead</code></p></div>
<div><div class="sw-v-frame"><div class="sw-v-live-split sw-v-live-lead"><figure class="sw-v-live-view"><i class="ds-l-screen" aria-hidden="true"></i><figcaption class="sw-v-live-who"><b>names.js</b><small>On screen</small></figcaption></figure><figure class="sw-v-live-view" aria-current="true"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who"><b>Swarnil Singhai</b></figcaption></figure><figure class="sw-v-live-view"><img src="/assets/photos/hands-camera.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who"><b>M. Walker</b></figcaption></figure></div><span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span></div><p class="sw-small"><b>A screen and two people.</b> The large one is the screen</p></div>
:::

### One set of rules

::: anatomy flush
<div class="sw-v-frame">
<div class="sw-v-live-split">
<figure class="sw-v-live-view" aria-current="true"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who"><b>Swarnil Singhai</b></figcaption></figure>
<figure class="sw-v-live-view"><img src="/assets/photos/hands-camera.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who"><b>M. Walker</b></figcaption></figure>
<figure class="sw-v-live-view"><img src="/assets/photos/camera-street.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who"><b>J. Lane</b></figcaption></figure>
<figure class="sw-v-live-view"><img src="/assets/photos/desk-hands.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who"><b>K. Mills</b></figcaption></figure>
</div>
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
</div>
---
.sw-v-live-split | The strip | The page's colour, the same width round the tiles and between them. It is the width of the mat round a small camera, so a camera standing over a tile is parted from it by the same strip | bottom
.sw-v-live-view:nth-child(2) | A tile | One corner for every picture, large or small. A picture is cropped to its tile, never squeezed
.sw-v-live-view:nth-child(3) > .sw-v-live-who | A name | Low on the left of its own picture, as far in from that picture's corner as a lower third is from the frame's. Low on the left of the frame it stands exactly where a lower third stands. In the column of a lead, where the pictures are small, it moves into the corner | top
.sw-v-live-view[aria-current] > .sw-v-live-who | The one talking | The short line of the word Live stands before their name. The tile says `aria-current="true"` | right
:::

```html
<div class="sw-v-live-split">
  <figure class="sw-v-live-view" aria-current="true">
    <img src="host.jpg" alt="">
    <figcaption class="sw-v-live-who"><b>Swarnil Singhai</b></figcaption>
  </figure>
  <figure class="sw-v-live-view">
    <img src="guest.jpg" alt="">
    <figcaption class="sw-v-live-who"><b>M. Walker</b><small>Repairs old cameras</small></figcaption>
  </figure>
</div>
```

There is nothing to say for two, three or four: the stylesheet counts the tiles. Two or three stand side by side and four make a grid. `sw-v-live-lead` on the split gives the first the room and puts the rest in a column. Four is the most.

### Two, and one over the other

A stream with one guest moves between these two: side by side while you are both talking, one large and one small while one of you answers.

::: example two replay nocode
<div><div class="sw-v-frame"><div class="sw-v-live-split"><figure class="sw-v-live-view" aria-current="true"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-2"><b>Swarnil Singhai</b><small>imswarnil.com</small></figcaption></figure><figure class="sw-v-live-view"><img src="/assets/photos/hands-camera.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-8"><b>M. Walker</b><small>Repairs old cameras</small></figcaption></figure></div><span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span></div><p class="sw-small"><b>Side by side.</b> Each name arrives in its own picture, the guest a moment after the host. A line under a name is for the first time it is shown</p></div>
<div><div class="sw-v-frame"><div class="sw-v-live-split"><figure class="sw-v-live-view" aria-current="true"><img src="/assets/photos/hands-camera.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-2"><b>M. Walker</b><small>Repairs old cameras</small></figcaption></figure></div><span class="sw-v-chip sw-v-chip-corner sw-v-chip-media"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><div class="sw-v-cam sw-v-cam-pip sw-in-build sw-from-right sw-after-8"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"><span class="sw-v-cam-name">Swarnil Singhai</span></div></div><p class="sw-small"><b>One large, one small.</b> Whoever is answering is the tile. The other is <code>sw-v-cam-pip</code>, with a name on its mat</p></div>
:::

A guest is named as they write their own name, with one line they have agreed to. The line shows when they first speak. After that the name is enough.

### Three, and four

::: example two replay nocode
<div><div class="sw-v-frame"><div class="sw-v-live-split"><figure class="sw-v-live-view"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-2"><b>Swarnil Singhai</b></figcaption></figure><figure class="sw-v-live-view" aria-current="true"><img src="/assets/photos/hands-camera.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-5"><b>M. Walker</b></figcaption></figure><figure class="sw-v-live-view"><img src="/assets/photos/camera-street.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-8"><b>J. Lane</b></figcaption></figure></div><span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span></div><p class="sw-small"><b>Three across.</b> Tall tiles, so sit each person in the middle of their own camera</p></div>
<div><div class="sw-v-frame"><div class="sw-v-live-split"><figure class="sw-v-live-view" aria-current="true"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-2"><b>Swarnil Singhai</b></figcaption></figure><figure class="sw-v-live-view"><img src="/assets/photos/hands-camera.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-4"><b>M. Walker</b></figcaption></figure><figure class="sw-v-live-view"><img src="/assets/photos/camera-street.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-6"><b>J. Lane</b></figcaption></figure><figure class="sw-v-live-view"><img src="/assets/photos/desk-hands.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-8"><b>K. Mills</b></figcaption></figure></div><span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span></div><p class="sw-small"><b>Four in a grid.</b> Every tile is close to the shape the camera sent</p></div>
:::

### One and a column

The one who has the floor gets three quarters of the width and the rest wait in a column of two or three. The large one can be a screen.

::: example flush replay
<div class="sw-v-frame">
<div class="sw-v-live-split sw-v-live-lead">
<figure class="sw-v-live-view"><i class="ds-l-screen" aria-hidden="true"></i><figcaption class="sw-v-live-who"><b>names.js</b><small>On screen</small></figcaption></figure>
<figure class="sw-v-live-view" aria-current="true"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-4"><b>Swarnil Singhai</b></figcaption></figure>
<figure class="sw-v-live-view"><img src="/assets/photos/hands-camera.jpg" alt="" loading="lazy"><figcaption class="sw-v-live-who sw-in-build sw-after-7"><b>M. Walker</b></figcaption></figure>
</div>
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
</div>
:::

```html
<div class="sw-v-live-split sw-v-live-lead">
  <figure class="sw-v-live-view">…the screen…</figure>
  <figure class="sw-v-live-view" aria-current="true">…</figure>
  <figure class="sw-v-live-view">…</figure>
</div>
```

## A poll

Two or three answers, each with a bar that fills when the panel arrives. The panel is the aside: it stands where the comments stand.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-live-panel sw-in-build sw-from-right">
<span class="sw-v-live-head">{{icon bars}}Poll</span>
<b>What do you name first?</b>
<ul class="sw-v-live-poll">
<li style="--sw-v-live-share: 58"><span>The folder</span><b>58%</b><i></i></li>
<li style="--sw-v-live-share: 31"><span>The file</span><b>31%</b><i></i></li>
<li style="--sw-v-live-share: 11"><span>Neither. I just start</span><b>11%</b><i></i></li>
</ul>
</div>
</div>
:::

```html
<div class="sw-v-live-panel sw-in-build sw-from-right">
  <span class="sw-v-live-head">Poll</span>
  <b>What do you name first?</b>
  <ul class="sw-v-live-poll">
    <li style="--sw-v-live-share: 58"><span>The folder</span><b>58%</b><i></i></li>
    <li style="--sw-v-live-share: 31"><span>The file</span><b>31%</b><i></i></li>
    <li style="--sw-v-live-share: 11"><span>Neither. I just start</span><b>11%</b><i></i></li>
  </ul>
</div>
```

`--sw-v-live-share` on an answer is its share of the answers given, 0 to 100. Change it while the poll is up and the bar moves to its new length. How many people answered is never shown.

## Where the stream is

Three ways to say it, from the quietest to the one that stays.

::: example two replay nocode
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><p class="sw-v-live-next sw-in-slide sw-from-right sw-out-slide sw-to-right"><small>Next</small><b>A guest joins</b></p></div><p class="sw-small"><b>Up next.</b> <code>sw-v-live-next</code>. One line, a minute before a change. It slides in, stays four seconds and slides back: <code>sw-in-slide sw-from-right sw-out-slide sw-to-right</code></p></div>
<div><div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><div class="sw-v-live-panel sw-in-build sw-from-right"><span class="sw-v-live-head">{{icon list}}Today</span><ol class="sw-v-live-agenda"><li>{{icon check}}<b>Why names come first</b></li><li aria-current="true"><b>Three I got wrong</b><small>Now</small></li><li><b>A guest joins</b></li><li><b>Your questions</b></li></ol></div></div><p class="sw-small"><b>The agenda.</b> <code>sw-v-live-agenda</code> in a panel. The part being talked about says <code>aria-current="true"</code>, what came before it goes quiet, and a check says it is done</p></div>
:::

```html
<p class="sw-v-live-next sw-in-slide sw-from-right sw-out-slide sw-to-right">
  <small>Next</small><b>A guest joins</b>
</p>

<div class="sw-v-live-panel sw-in-build sw-from-right">
  <span class="sw-v-live-head">Today</span>
  <ol class="sw-v-live-agenda">
    <li><svg class="sw-icon" aria-hidden="true"><use href="/icons.svg#check"/></svg><b>Why names come first</b></li>
    <li aria-current="true"><b>Three I got wrong</b><small>Now</small></li>
    <li><b>A guest joins</b></li>
    <li><b>Your questions</b></li>
  </ol>
</div>
```

### A bar that stays

Along the foot for as long as you like: who is talking, what about, and what comes after. Someone who arrives half way through reads it and is caught up. Try how it arrives.

::: play flush build left
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/talk.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-topic" data-ds-play>
<span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span>
<span class="sw-v-topic-text"><small>Now</small><b>Three I got wrong</b></span>
<span class="sw-v-topic-text"><small>Next</small><b>A guest joins</b></span>
</div>
</div>
:::

Built, the bar opens from the left and the square, Now and Next follow in that order. It lies under the line a name and an aside stand on, so while it is up nothing else stands low: use the bar, or lower thirds and asides, not both.

## Someone joined

A name and one word, under the state and the size of it. It is there for three seconds.

::: example flush replay
<div class="sw-v-frame">
<img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy">
<span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<p class="sw-v-live-join sw-in-fade sw-from-left sw-out-fade sw-to-left" style="--sw-hold: 3s"><b>M. Walker</b> joined</p>
</div>
:::

```html
<p class="sw-v-live-join sw-in-fade sw-from-left sw-out-fade sw-to-left"><b>M. Walker</b> joined</p>
```

One at a time, and only a name. Not how many are watching, not what anybody paid, and not for every arrival: in a busy stream leave it off.

## Between

A stream has gaps that a video does not. Each gets a card on the same paper, with one line that keeps moving so nobody arriving thinks the stream has frozen. The stream is still live, so the word stays.

::: example two replay nocode
<div><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-grid sw-v-back-drift"></i><span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><div class="sw-v-card"><span class="sw-v-card-kicker">Naming things before building them</span><b class="sw-v-card-title">Back in a moment</b><i class="sw-v-wait"></i><span class="sw-v-card-line">Two minutes. The chat is open.</span></div><div class="sw-v-chat"><span class="sw-v-chat-head">{{icon talk}}Comments</span><p class="sw-v-chat-row"><b>J. Lane</b><span>Good moment for a tea</span></p><p class="sw-v-chat-row"><b>A. Reader</b><span>Will the file be shared?</span></p></div></div><p class="sw-small"><b>Back in a moment.</b> A short break. The comments stay up beside the card</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-grid sw-v-back-drift"></i><span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><div class="sw-v-card"><span class="sw-v-card-kicker">{{icon wrench}}A technical pause</span><b class="sw-v-card-title">Fixing the sound</b><i class="sw-v-wait"></i><span class="sw-v-card-line">Nothing is wrong at your end. Stay where you are.</span></div></div><p class="sw-small"><b>A technical pause.</b> Say what broke and that it is being fixed. Nothing else</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-grid sw-v-back-drift"></i><span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><div class="sw-v-card"><span class="sw-v-card-kicker">Naming things before building them</span><b class="sw-v-card-title">Intermission</b><i class="sw-v-wait"></i><span class="sw-v-card-line">Back in five minutes. The second half is the guest.</span></div><div class="sw-v-live-panel"><span class="sw-v-live-head">{{icon list}}So far, and next</span><ol class="sw-v-live-agenda"><li>{{icon check}}<b>Why names come first</b></li><li>{{icon check}}<b>Three I got wrong</b></li><li aria-current="true"><b>A guest joins</b><small>Next</small></li><li><b>Your questions</b></li></ol></div></div><p class="sw-small"><b>Intermission.</b> A longer break, with what was covered and what is next</p></div>
<div><p class="sw-small"><b>What a waiting scene says</b></p><p class="sw-small"><b>What the stream is about</b>, in the small line, for someone arriving cold.</p><p class="sw-small"><b>What is happening</b>, as the large line: back in a moment, fixing the sound.</p><p class="sw-small"><b>One plain sentence</b> under the moving line. A time only if you will keep to it.</p><p class="sw-small">One paper for the whole stream, and one loop: here the squared paper, drifting.</p></div>
:::

The moving line and the drifting paper are allowed to go round because they say something true: this is still running. For a viewer who has asked for less motion both are still.

## After

The last scene says thank you, where the recording will be, and the day of the next one. Then the mark, alone, and nothing.

::: example two replay nocode
<div><div class="sw-v-frame sw-v-frame-page"><i class="sw-v-back sw-v-back-grid sw-v-back-drift"></i><span class="sw-v-chip sw-v-chip-corner sw-v-live-off">Ended</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><div class="sw-v-card"><span class="sw-v-card-kicker">That is it for today</span><b class="sw-v-card-title">Thanks for watching</b><span class="sw-v-card-line">Naming things before building them</span></div><div class="sw-v-live-panel sw-in-build sw-from-right sw-after-4"><span class="sw-v-live-head">{{icon go}}Where to next</span><ul class="sw-v-places"><li class="sw-v-place"><span class="sw-v-place-tile">{{brand youtube}}</span><b class="sw-v-place-name">@imswarnil</b><span class="sw-v-place-of">The recording stays here</span></li><li class="sw-v-place"><span class="sw-v-place-tile">{{icon date}}</span><b class="sw-v-place-name">Thursday</b><span class="sw-v-place-of">The next stream</span></li></ul></div></div><p class="sw-small"><b>Thanks for watching.</b> The state says Ended. The two places are <code>sw-v-places</code> in a panel</p></div>
<div><div class="sw-v-frame sw-v-frame-page"><div class="sw-v-sting"><span class="sw-v-sting-tile sw-in-pop sw-out-scale" style="--sw-hold: 1.9s">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-sting-word sw-in-slide sw-from-left sw-after-3 sw-out-fade sw-to-left" style="--sw-hold: 1.5s">swarnil</span></div></div><p class="sw-small"><b>The leaving sting.</b> The square lands, the name comes out from behind it, and both go. Press Replay</p></div>
:::

```html
<div class="sw-v-sting">
  <span class="sw-v-sting-tile sw-in-pop sw-out-scale">S<img class="sw-v-face" src="me.jpg" alt=""></span>
  <span class="sw-v-sting-word sw-in-slide sw-from-left sw-after-3 sw-out-fade sw-to-left">swarnil</span>
</div>
```

## One scene on its own, to put on air

Open this in a window of its own and make the window as wide as the stream. The clock starts when the page does.

::: page "Starting soon" 720
<div class="sw-v-frame sw-v-frame-page">
<i class="sw-v-back sw-v-back-grid sw-v-back-drift"></i>
<span class="sw-v-chip sw-v-chip-corner sw-v-live-off">Soon</span>
<span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span>
<div class="sw-v-card">
<span class="sw-v-card-kicker">Starts in</span>
<b class="sw-v-live-count" role="timer"><span>5:00</span></b>
<b class="sw-v-card-head">Naming things before building them</b>
<span class="sw-v-card-line">With Swarnil Singhai. Get a drink.</span>
</div>
<div class="sw-v-live-panel sw-in-build sw-from-right sw-after-4">
<span class="sw-v-live-head">{{icon list}}Today</span>
<ol class="sw-v-live-agenda">
<li><b>Why names come first</b></li>
<li><b>Three I got wrong</b></li>
<li><b>A guest joins</b></li>
<li><b>Your questions</b></li>
</ol>
</div>
</div>
:::

## Using these in a streaming tool

Most streaming tools can show a web page as a layer over the camera. Each piece here is plain HTML, so each can be a layer. Give the frame `sw-v-frame-clear` and it has nothing behind it: only the bar, the chip or the window is drawn, and the camera shows through the rest.

```html
<div class="sw-v-frame sw-v-frame-clear">
  <span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span>
  <div class="sw-v-lower sw-in-build">…</div>
</div>
```

Make the layer the size of the stream, 1920 by 1080, and the frame fills it. Showing the layer plays the entrance. Hiding it is a cut. A waiting scene is a whole page: the tool shows it in place of the camera.

## Rules

::: do
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><div class="sw-v-lower"><span class="sw-v-lower-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span><span class="sw-v-lower-text"><b class="sw-v-lower-name">Swarnil Singhai</b></span></div><div class="sw-v-chat"><span class="sw-v-chat-head">{{icon talk}}Comments</span><p class="sw-v-chat-row"><b>A. Reader</b><span>Which microphone is that?</span></p></div></div>
---
The word Live, a name when someone starts talking, and one aside.
:::
::: dont
<div class="sw-v-frame"><img class="sw-v-ground" src="/assets/owner/hero.jpg" alt="" loading="lazy"><span class="sw-v-chip sw-v-chip-corner">Live</span><div class="sw-v-topic"><span class="sw-v-chip">Goal</span><span class="sw-v-topic-text"><small>A count of viewers</small><b>A goal bar</b></span><span class="sw-v-topic-text"><small>An alert</small><b>Every time somebody follows</b></span></div><div class="sw-v-chat" style="bottom:30%"><span class="sw-v-chat-head">{{icon talk}}Straight from the chat</span><p class="sw-v-chat-row"><b>Anyone</b><span>Unread</span></p></div></div>
---
A count of viewers, a goal bar, an alert that takes the frame every time somebody follows. They are for the person streaming, not for the person watching.
:::
::: do
<div class="sw-v-frame"><i class="sw-v-ground ds-l-screen" aria-hidden="true"></i><span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><div class="sw-v-cam sw-v-cam-pip"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"></div></div>
---
One aside. The camera has the corner, so the comments are off.
:::
::: dont
<div class="sw-v-frame"><i class="sw-v-ground ds-l-screen" aria-hidden="true"></i><span class="sw-v-chip sw-v-chip-corner"><i class="sw-v-live-on sw-pulse"></i>Live</span><span class="sw-v-mark"><span class="sw-v-mark-tile">S<img class="sw-v-face" src="/assets/owner/me.jpg" alt="" loading="lazy"></span></span><div class="sw-v-cam sw-v-cam-pip"><img src="/assets/owner/hero.jpg" alt="" loading="lazy"></div><div class="sw-v-chat" style="bottom:22%"><span class="sw-v-chat-head">{{icon talk}}Comments</span><p class="sw-v-chat-row"><b>A. Reader</b><span>Which microphone is that?</span></p></div><div class="sw-v-lower"><span class="sw-v-lower-tile">{{icon bars}}</span><span class="sw-v-lower-text"><b class="sw-v-lower-name">A poll as well</b></span></div></div>
---
Everything at once. The screen was the point, and a third of it is covered.
:::

- One skeleton for the whole stream: the state, the mark, a name and an aside, each in its place.
- One aside at a time. A new one arrives after the old one has gone.
- One picture fills the frame. Two or more are tiles: one strip, one corner, each name low on the left of its own picture.
- Never a count of viewers or subscribers, and never an amount of money.
- Nothing flashes, and nothing plays a sound on its own.
- No clock on screen unless you will start when it reaches nought.
- Everything a viewer needs is said out loud as well.
- Check the scenes with the camera on. A bar that looked fine on grey can sit across your hands.

## Related

- [Backgrounds](/video/backgrounds/): the papers and the three loops a waiting scene stands on.
- [Lower thirds](/video/lower-thirds/): the bar a name, a file and a question are all written on.
- [Titles and cards](/video/titles/): what a waiting scene is made of.
- [Mark and sting](/video/mark/): the square in the corner, for the whole stream.
- [Stings](/video/stings/): the mark alone in the frame, for the last second.
