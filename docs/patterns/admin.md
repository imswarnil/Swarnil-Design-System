---
title: An admin console
summary: The screens a person works in behind a site. What needs doing, a list that is worked, and settings that are saved a part at a time.
group: Apps
order: 70
icon: sliders
---

::: page "overview" 1040
{{skip}}
{{app Overview}}
<main class="sw-app-body" id="main">
<div class="sw-app-head"><div><h1>Overview</h1><p>Monday 14 December. Three things are waiting.</p></div><p class="sw-btns"><a class="sw-btn sw-btn-ink" href="#main">{{icon plus 16}}New post</a></p></div>
<div class="sw-dash">
<section class="sw-dash-part" aria-labelledby="o-wait">
<div class="sw-head sw-head-sm"><h2 class="sw-head-title" id="o-wait">Waiting for you</h2></div>
<ul class="sw-rows">
<li><a class="sw-row" href="#main"><span class="sw-tile">{{icon pen}}</span><span class="sw-row-text"><span class="sw-row-name">Two drafts are not finished</span><span class="sw-row-line">One stylesheet, twenty lines was changed yesterday.</span></span><span class="sw-row-end">{{icon right 16}}</span></a></li>
<li><a class="sw-row" href="#main"><span class="sw-tile">{{icon talk}}</span><span class="sw-row-text"><span class="sw-row-name">Four comments to look at</span><span class="sw-row-line">The oldest has waited two days.</span></span><span class="sw-row-end">{{icon right 16}}</span></a></li>
<li><a class="sw-row" href="#main"><span class="sw-tile">{{icon mail}}</span><span class="sw-row-text"><span class="sw-row-name">The December letter is not written</span><span class="sw-row-line">It goes out on the 20th, to 96 members.</span></span><span class="sw-row-end">{{icon right 16}}</span></a></li>
</ul>
</section>
<section class="sw-dash-part" aria-labelledby="o-start">
<div class="sw-head sw-head-sm"><h2 class="sw-head-title" id="o-start">Start something</h2></div>
<ul class="sw-rows sw-rows-tight">
<li><a class="sw-row" href="#main"><span class="sw-tile sw-tile-sm">{{icon pen 16}}</span><span class="sw-row-text"><span class="sw-row-name">Write a post</span></span><span class="sw-row-end">{{icon right 16}}</span></a></li>
<li><a class="sw-row" href="#main"><span class="sw-tile sw-tile-sm">{{icon play 16}}</span><span class="sw-row-text"><span class="sw-row-name">Read a new video from the channel</span></span><span class="sw-row-end">{{icon right 16}}</span></a></li>
<li><a class="sw-row" href="#main"><span class="sw-tile sw-tile-sm">{{icon upload 16}}</span><span class="sw-row-text"><span class="sw-row-name">Put pictures in the library</span></span><span class="sw-row-end">{{icon right 16}}</span></a></li>
<li><a class="sw-row" href="#main"><span class="sw-tile sw-tile-sm">{{icon mail 16}}</span><span class="sw-row-text"><span class="sw-row-name">Write the letter</span></span><span class="sw-row-end">{{icon right 16}}</span></a></li>
<li><a class="sw-row" href="#main"><span class="sw-tile sw-tile-sm">{{icon external 16}}</span><span class="sw-row-text"><span class="sw-row-name">See the site as a visitor</span></span><span class="sw-row-end">{{icon right 16}}</span></a></li>
</ul>
</section>
<section class="sw-dash-part sw-dash-wide" aria-labelledby="o-num">
<div class="sw-head sw-head-sm"><h2 class="sw-head-title" id="o-num">The last 30 days</h2><span class="sw-head-says">Each against the 30 days before</span><a class="sw-more" href="#main">All the numbers{{icon right 16}}</a></div>
<dl class="sw-stats">
<div class="sw-stat"><dt class="sw-stat-label">Visits</dt><dd class="sw-stat-num">4,600</dd><dd class="sw-stat-change">{{icon arrow-up}}<span class="sw-sr">Up </span>15%</dd><dd class="sw-stat-line"><span class="sw-spark" role="img" aria-label="Visits a day over 30 days, higher in the last ten"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 81.97L3.45 73.19L6.9 63.16L10.34 67.55L13.79 75.07L17.24 88.24L20.69 92L24.14 78.21L27.59 68.81L31.03 56.9L34.48 61.28L37.93 65.67L41.38 81.34L44.83 85.1L48.28 73.82L51.72 62.54L55.17 50.63L58.62 53.76L62.07 61.91L65.52 75.7L68.97 79.46L72.41 62.54L75.86 45.61L79.31 21.79L82.76 8L86.21 17.4L89.66 37.46L93.1 44.36L96.55 33.07L100 28.06"/></svg></span></dd></div>
<div class="sw-stat"><dt class="sw-stat-label">Members</dt><dd class="sw-stat-num">122</dd><dd class="sw-stat-change">{{icon arrow-up}}<span class="sw-sr">Up </span>14</dd><dd class="sw-stat-line"><span class="sw-spark" role="img" aria-label="Members over 30 days, rising steadily"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 92L3.45 92L6.9 86L10.34 86L13.79 80L17.24 80L20.69 80L24.14 74L27.59 74L31.03 68L34.48 68L37.93 68L41.38 62L44.83 62L48.28 56L51.72 56L55.17 50L58.62 50L62.07 50L65.52 44L68.97 44L72.41 38L75.86 32L79.31 26L82.76 20L86.21 20L89.66 14L93.1 14L96.55 8L100 8"/></svg></span></dd></div>
<div class="sw-stat"><dt class="sw-stat-label">Letters opened</dt><dd class="sw-stat-num">61%</dd><dd class="sw-stat-change">{{icon arrow-down}}<span class="sw-sr">Down </span>3 points</dd><dd class="sw-stat-line"><span class="sw-spark" role="img" aria-label="The share of letters opened over 30 days, a little lower"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 8L3.45 22L6.9 8L10.34 36L13.79 22L17.24 36L20.69 50L24.14 36L27.59 50L31.03 64L34.48 50L37.93 64L41.38 64L44.83 78L48.28 64L51.72 78L55.17 92L58.62 78L62.07 78L65.52 92L68.97 78L72.41 64L75.86 78L79.31 92L82.76 78L86.21 78L89.66 92L93.1 78L96.55 78L100 78"/></svg></span></dd></div>
<div class="sw-stat"><dt class="sw-stat-label">Comments</dt><dd class="sw-stat-num">38</dd><dd class="sw-stat-change">{{icon arrow-up}}<span class="sw-sr">Up </span>9</dd><dd class="sw-stat-line"><span class="sw-spark" role="img" aria-label="Comments in each seven days, rising towards the end"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 92L3.45 92L6.9 80L10.34 74L13.79 74L17.24 68L20.69 68L24.14 62L27.59 56L31.03 62L34.48 68L37.93 62L41.38 56L44.83 56L48.28 62L51.72 62L55.17 50L58.62 38L62.07 38L65.52 50L68.97 44L72.41 38L75.86 26L79.31 20L82.76 20L86.21 20L89.66 14L93.1 8L96.55 14L100 26"/></svg></span></dd></div>
</dl>
</section>
<section class="sw-dash-part sw-dash-wide" aria-labelledby="o-visits">
<figure class="sw-chart">
<figcaption><b id="o-visits">Visits rose in the last ten days.</b><span>Visits a day. The broken line is the 30 days before these.</span></figcaption>
<div class="sw-plot" style="--sw-plot-height:15rem">
<div class="sw-plot-y" aria-hidden="true"><span style="--y:0%">0</span><span style="--y:33.33%">80</span><span style="--y:66.67%">160</span><span style="--y:100%">240</span></div>
<div class="sw-plot-area">
<svg class="sw-in-wipe sw-from-left" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Two lines over 30 days. Visits a day ran between 102 and 236, and between 106 and 157 in the 30 days before.">
<path class="sw-plot-grid" d="M0 100H100M0 66.67H100M0 33.33H100M0 0H100"/>
<path class="sw-plot-line sw-plot-line-2" d="M0 49.17L3.45 45.42L6.9 40.42L10.34 42.92L13.79 45L17.24 53.75L20.69 55.83L24.14 47.5L27.59 42.92L31.03 38.33L34.48 41.25L37.93 43.33L41.38 51.67L44.83 53.75L48.28 47.08L51.72 41.25L55.17 36.67L58.62 39.17L62.07 42.92L65.52 49.58L68.97 51.67L72.41 45L75.86 39.17L79.31 34.58L82.76 37.08L86.21 41.25L89.66 47.5L93.1 49.58L96.55 42.92L100 36.67"/>
<path class="sw-plot-line" d="M0 50.83L3.45 45L6.9 38.33L10.34 41.25L13.79 46.25L17.24 55L20.69 57.5L24.14 48.33L27.59 42.08L31.03 34.17L34.48 37.08L37.93 40L41.38 50.42L44.83 52.92L48.28 45.42L51.72 37.92L55.17 30L58.62 32.08L62.07 37.5L65.52 46.67L68.97 49.17L72.41 37.92L75.86 26.67L79.31 10.83L82.76 1.67L86.21 7.92L89.66 21.25L93.1 25.83L96.55 18.33L100 15"/>
</svg>
<span class="sw-plot-end" style="--y:85%">Now</span>
<span class="sw-plot-end sw-plot-end-2" style="--y:63.33%">Before</span>
<ul class="sw-plot-points" aria-label="Each day">
<li style="--y:49.17%;--y2:50.83%"><i></i><i></i><b>Sun 15 Nov<span>118 <small>now</small></span><span>122 <small>before</small></span></b></li>
<li style="--y:55%;--y2:54.58%"><i></i><i></i><b>Mon 16 Nov<span>132 <small>now</small></span><span>131 <small>before</small></span></b></li>
<li style="--y:61.67%;--y2:59.58%"><i></i><i></i><b>Tue 17 Nov<span>148 <small>now</small></span><span>143 <small>before</small></span></b></li>
<li style="--y:58.75%;--y2:57.08%"><i></i><i></i><b>Wed 18 Nov<span>141 <small>now</small></span><span>137 <small>before</small></span></b></li>
<li style="--y:53.75%;--y2:55%"><i></i><i></i><b>Thu 19 Nov<span>129 <small>now</small></span><span>132 <small>before</small></span></b></li>
<li style="--y:45%;--y2:46.25%"><i></i><i></i><b>Fri 20 Nov<span>108 <small>now</small></span><span>111 <small>before</small></span></b></li>
<li style="--y:42.5%;--y2:44.17%"><i></i><i></i><b>Sat 21 Nov<span>102 <small>now</small></span><span>106 <small>before</small></span></b></li>
<li style="--y:51.67%;--y2:52.5%"><i></i><i></i><b>Sun 22 Nov<span>124 <small>now</small></span><span>126 <small>before</small></span></b></li>
<li style="--y:57.92%;--y2:57.08%"><i></i><i></i><b>Mon 23 Nov<span>139 <small>now</small></span><span>137 <small>before</small></span></b></li>
<li style="--y:65.83%;--y2:61.67%"><i></i><i></i><b>Tue 24 Nov<span>158 <small>now</small></span><span>148 <small>before</small></span></b></li>
<li style="--y:62.92%;--y2:58.75%"><i></i><i></i><b>Wed 25 Nov<span>151 <small>now</small></span><span>141 <small>before</small></span></b></li>
<li style="--y:60%;--y2:56.67%"><i></i><i></i><b>Thu 26 Nov<span>144 <small>now</small></span><span>136 <small>before</small></span></b></li>
<li style="--y:49.58%;--y2:48.33%"><i></i><i></i><b>Fri 27 Nov<span>119 <small>now</small></span><span>116 <small>before</small></span></b></li>
<li style="--y:47.08%;--y2:46.25%"><i></i><i></i><b>Sat 28 Nov<span>113 <small>now</small></span><span>111 <small>before</small></span></b></li>
<li style="--y:54.58%;--y2:52.92%"><i></i><i></i><b>Sun 29 Nov<span>131 <small>now</small></span><span>127 <small>before</small></span></b></li>
<li style="--y:62.08%;--y2:58.75%"><i></i><i></i><b>Mon 30 Nov<span>149 <small>now</small></span><span>141 <small>before</small></span></b></li>
<li style="--y:70%;--y2:63.33%"><i></i><i></i><b>Tue 1 Dec<span>168 <small>now</small></span><span>152 <small>before</small></span></b></li>
<li style="--y:67.92%;--y2:60.83%" data-sw-left><i></i><i></i><b>Wed 2 Dec<span>163 <small>now</small></span><span>146 <small>before</small></span></b></li>
<li style="--y:62.5%;--y2:57.08%" data-sw-left><i></i><i></i><b>Thu 3 Dec<span>150 <small>now</small></span><span>137 <small>before</small></span></b></li>
<li style="--y:53.33%;--y2:50.42%" data-sw-left><i></i><i></i><b>Fri 4 Dec<span>128 <small>now</small></span><span>121 <small>before</small></span></b></li>
<li style="--y:50.83%;--y2:48.33%" data-sw-left><i></i><i></i><b>Sat 5 Dec<span>122 <small>now</small></span><span>116 <small>before</small></span></b></li>
<li style="--y:62.08%;--y2:55%" data-sw-left><i></i><i></i><b>Sun 6 Dec<span>149 <small>now</small></span><span>132 <small>before</small></span></b></li>
<li style="--y:73.33%;--y2:60.83%" data-sw-left><i></i><i></i><b>Mon 7 Dec<span>176 <small>now</small></span><span>146 <small>before</small></span></b></li>
<li style="--y:89.17%;--y2:65.42%" data-sw-left><i></i><i></i><b>Tue 8 Dec<span>214 <small>now</small></span><span>157 <small>before</small></span></b></li>
<li style="--y:98.33%;--y2:62.92%" data-sw-left><i></i><i></i><b>Wed 9 Dec<span>236 <small>now</small></span><span>151 <small>before</small></span></b></li>
<li style="--y:92.08%;--y2:58.75%" data-sw-left><i></i><i></i><b>Thu 10 Dec<span>221 <small>now</small></span><span>141 <small>before</small></span></b></li>
<li style="--y:78.75%;--y2:52.5%" data-sw-left><i></i><i></i><b>Fri 11 Dec<span>189 <small>now</small></span><span>126 <small>before</small></span></b></li>
<li style="--y:74.17%;--y2:50.42%" data-sw-left><i></i><i></i><b>Sat 12 Dec<span>178 <small>now</small></span><span>121 <small>before</small></span></b></li>
<li style="--y:81.67%;--y2:57.08%" data-sw-left><i></i><i></i><b>Sun 13 Dec<span>196 <small>now</small></span><span>137 <small>before</small></span></b></li>
<li style="--y:85%;--y2:63.33%" data-sw-left><i></i><i></i><b>Mon 14 Dec<span>204 <small>now</small></span><span>152 <small>before</small></span></b></li>
</ul>
</div>
<div class="sw-plot-x" aria-hidden="true"><span style="--x:0%">15 Nov</span><span style="--x:24.14%">22 Nov</span><span style="--x:48.28%">29 Nov</span><span style="--x:72.41%">6 Dec</span><span style="--x:100%">14 Dec</span></div>
</div>
<details class="sw-fold"><summary>The same numbers as a table{{icon down 16}}</summary><div><div class="sw-table sw-table-tight"><table><thead><tr><th>Day</th><th class="sw-num">Now</th><th class="sw-num">Before</th></tr></thead><tbody><tr><th>Sun 15 Nov</th><td class="sw-num">118</td><td class="sw-num">122</td></tr><tr><th>Mon 16 Nov</th><td class="sw-num">132</td><td class="sw-num">131</td></tr><tr><th>Tue 17 Nov</th><td class="sw-num">148</td><td class="sw-num">143</td></tr><tr><th>Wed 18 Nov</th><td class="sw-num">141</td><td class="sw-num">137</td></tr><tr><th>Thu 19 Nov</th><td class="sw-num">129</td><td class="sw-num">132</td></tr><tr><th>Fri 20 Nov</th><td class="sw-num">108</td><td class="sw-num">111</td></tr><tr><th>Sat 21 Nov</th><td class="sw-num">102</td><td class="sw-num">106</td></tr><tr><th>Sun 22 Nov</th><td class="sw-num">124</td><td class="sw-num">126</td></tr><tr><th>Mon 23 Nov</th><td class="sw-num">139</td><td class="sw-num">137</td></tr><tr><th>Tue 24 Nov</th><td class="sw-num">158</td><td class="sw-num">148</td></tr><tr><th>Wed 25 Nov</th><td class="sw-num">151</td><td class="sw-num">141</td></tr><tr><th>Thu 26 Nov</th><td class="sw-num">144</td><td class="sw-num">136</td></tr><tr><th>Fri 27 Nov</th><td class="sw-num">119</td><td class="sw-num">116</td></tr><tr><th>Sat 28 Nov</th><td class="sw-num">113</td><td class="sw-num">111</td></tr><tr><th>Sun 29 Nov</th><td class="sw-num">131</td><td class="sw-num">127</td></tr><tr><th>Mon 30 Nov</th><td class="sw-num">149</td><td class="sw-num">141</td></tr><tr><th>Tue 1 Dec</th><td class="sw-num">168</td><td class="sw-num">152</td></tr><tr><th>Wed 2 Dec</th><td class="sw-num">163</td><td class="sw-num">146</td></tr><tr><th>Thu 3 Dec</th><td class="sw-num">150</td><td class="sw-num">137</td></tr><tr><th>Fri 4 Dec</th><td class="sw-num">128</td><td class="sw-num">121</td></tr><tr><th>Sat 5 Dec</th><td class="sw-num">122</td><td class="sw-num">116</td></tr><tr><th>Sun 6 Dec</th><td class="sw-num">149</td><td class="sw-num">132</td></tr><tr><th>Mon 7 Dec</th><td class="sw-num">176</td><td class="sw-num">146</td></tr><tr><th>Tue 8 Dec</th><td class="sw-num">214</td><td class="sw-num">157</td></tr><tr><th>Wed 9 Dec</th><td class="sw-num">236</td><td class="sw-num">151</td></tr><tr><th>Thu 10 Dec</th><td class="sw-num">221</td><td class="sw-num">141</td></tr><tr><th>Fri 11 Dec</th><td class="sw-num">189</td><td class="sw-num">126</td></tr><tr><th>Sat 12 Dec</th><td class="sw-num">178</td><td class="sw-num">121</td></tr><tr><th>Sun 13 Dec</th><td class="sw-num">196</td><td class="sw-num">137</td></tr><tr><th>Mon 14 Dec</th><td class="sw-num">204</td><td class="sw-num">152</td></tr></tbody></table></div></div></details>
</figure>
</section>
<section class="sw-dash-part sw-dash-wide" aria-labelledby="o-log">
<div class="sw-head sw-head-sm"><h2 class="sw-head-title" id="o-log">Lately</h2></div>
<ol class="sw-timeline">
<li><div class="sw-timeline-row"><span class="sw-timeline-mark">{{icon talk 16}}</span><span class="sw-timeline-when">Today, 09:12</span><span class="sw-timeline-head"><span class="sw-timeline-name">A. Reader wrote under What the move cost</span><span class="sw-timeline-at">Waiting to be looked at</span></span></div></li>
<li><div class="sw-timeline-row"><span class="sw-timeline-mark">{{icon pen 16}}</span><span class="sw-timeline-when">Yesterday</span><span class="sw-timeline-head"><span class="sw-timeline-name">One stylesheet, twenty lines was saved</span><span class="sw-timeline-at">A draft, 640 words</span></span></div></li>
<li><div class="sw-timeline-row"><span class="sw-timeline-mark">{{icon users 16}}</span><span class="sw-timeline-when">12 Dec</span><span class="sw-timeline-head"><span class="sw-timeline-name">Three people made an account</span><span class="sw-timeline-at">Two of them asked for the letter</span></span></div></li>
<li><div class="sw-timeline-row"><span class="sw-timeline-mark">{{icon play 16}}</span><span class="sw-timeline-when">8 Dec</span><span class="sw-timeline-head"><span class="sw-timeline-name">Coffee before code was read from the channel</span><span class="sw-timeline-at">Shown third on the videos page</span></span></div></li>
</ol>
</section>
</div>
</main>
</div>
</div>
:::

A console is the other side of a site: where its posts are written, its members looked after and its numbers read. It is built on the [app frame](/components/app/), and every screen in it is made of parts that already exist. What changes from a page a visitor reads is the order of things: a tool opens on what needs doing, not on a title.

## The overview

What a person opening the tool wants, in the order they want it.

1. **What is waiting.** Drafts not finished, comments not looked at, a letter that is due. Each is a row that leads to the place where it is dealt with. When nothing is waiting, this part says so in one line and the rest moves up.
2. **Ways to start.** The few things done most often, one press away.
3. **A few figures.** Four at most, each with how far it moved and a small line. They are a [stat](/components/stat/) that is followed.
4. **One chart.** The one number the site is run by, over the same period as the figures.
5. **What happened lately.** A short [timeline](/components/timeline/). It is a log, so it is last.

::: do
<ul class="sw-rows" style="width:100%"><li><a class="sw-row" href="#top"><span class="sw-tile">{{icon talk}}</span><span class="sw-row-text"><span class="sw-row-name">Four comments to look at</span><span class="sw-row-line">The oldest has waited two days.</span></span><span class="sw-row-end">{{icon right 16}}</span></a></li></ul>
---
A thing to do, said as a sentence, with how long it has waited. One press takes you to it.
:::
::: dont
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:.5rem;width:100%"><div style="padding:.75rem;border:1px solid var(--sw-line);border-radius:.75rem;box-shadow:0 .25rem .75rem rgb(0 0 0 / .12)"><b class="sw-h2">4</b><p class="sw-small">Comments</p></div><div style="padding:.75rem;border:1px solid var(--sw-line);border-radius:.75rem;box-shadow:0 .25rem .75rem rgb(0 0 0 / .12)"><b class="sw-h2">2</b><p class="sw-small">Drafts</p></div><div style="padding:.75rem;border:1px solid var(--sw-line);border-radius:.75rem;box-shadow:0 .25rem .75rem rgb(0 0 0 / .12)"><b class="sw-h2">1</b><p class="sw-small">Letter</p></div></div>
---
A wall of boxes with a count in each. It says how many, not what to do, and every box weighs the same.
:::

## A list that is worked

A table in a tool is not only read. Its rows are searched, narrowed, sorted, ticked and opened. That is a [table](/components/table/) inside `sw-table-work`, with the picked row's details in the frame's panel.

::: page "members" 900
{{skip}}
{{app Members panel}}
<main class="sw-app-body" id="main">
<div class="sw-app-head"><div><h1>Members</h1><p>122 people have an account. 96 of them get the letter.</p></div><p class="sw-btns"><button class="sw-btn" type="button">{{icon download 16}}Take the list</button><button class="sw-btn sw-btn-ink" type="button">{{icon plus 16}}Add a member</button></p></div>
<div class="sw-table-work">
<div class="sw-table-tools">
<label class="sw-input-with"><span class="sw-sr">Search the members</span>{{icon search 16}}<input class="sw-input sw-input-sm" type="search" placeholder="A name or an address"></label>
<nav class="sw-tabs" aria-label="Which members"><a href="#main" aria-current="true">All<span class="sw-count">122</span></a><a href="#main">Get the letter<span class="sw-count">96</span></a><a href="#main">New this month<span class="sw-count">14</span></a></nav>
</div>
<div class="sw-table sw-table-tight"><table>
<thead><tr><th class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick every member on this page"></label></th><th><a class="sw-table-sort" href="#main">Member{{icon sort 14}}</a></th><th class="sw-table-extra">The letter</th><th aria-sort="descending"><a class="sw-table-sort" href="#main">Joined{{icon arrow-down 14}}</a></th><th class="sw-table-extra"><a class="sw-table-sort" href="#main">Last here{{icon sort 14}}</a></th><th class="sw-num sw-table-extra"><a class="sw-table-sort" href="#main">Comments{{icon sort 14}}</a></th></tr></thead>
<tbody>
<tr><td class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick A. Reader"></label></td><th><a class="sw-table-name" href="#main" aria-current="true"><span class="sw-face sw-face-sm" aria-hidden="true">A</span><span><b>A. Reader</b><small>a.reader@example.com</small></span></a></th><td class="sw-table-extra">Gets it</td><td>12 Dec</td><td class="sw-table-extra">Today</td><td class="sw-num sw-table-extra">3</td></tr>
<tr><td class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick B. Viewer"></label></td><th><a class="sw-table-name" href="#main"><span class="sw-face sw-face-sm" aria-hidden="true">B</span><span><b>B. Viewer</b><small>b.viewer@example.com</small></span></a></th><td class="sw-table-extra">Gets it</td><td>11 Dec</td><td class="sw-table-extra">Yesterday</td><td class="sw-num sw-table-extra">0</td></tr>
<tr><td class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick C. Walker"></label></td><th><a class="sw-table-name" href="#main"><span class="sw-face sw-face-sm" aria-hidden="true">C</span><span><b>C. Walker</b><small>c.walker@example.com</small></span></a></th><td class="sw-table-extra">No</td><td>9 Dec</td><td class="sw-table-extra">10 Dec</td><td class="sw-num sw-table-extra">1</td></tr>
<tr><td class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick D. Writer"></label></td><th><a class="sw-table-name" href="#main"><span class="sw-face sw-face-sm" aria-hidden="true">D</span><span><b>D. Writer</b><small>d.writer@example.com</small></span></a></th><td class="sw-table-extra">Gets it</td><td>6 Dec</td><td class="sw-table-extra">Today</td><td class="sw-num sw-table-extra">7</td></tr>
<tr><td class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick E. Baker"></label></td><th><a class="sw-table-name" href="#main"><span class="sw-face sw-face-sm" aria-hidden="true">E</span><span><b>E. Baker</b><small>e.baker@example.com</small></span></a></th><td class="sw-table-extra">Gets it</td><td>2 Dec</td><td class="sw-table-extra">8 Dec</td><td class="sw-num sw-table-extra">0</td></tr>
<tr><td class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick F. Rower"></label></td><th><a class="sw-table-name" href="#main"><span class="sw-face sw-face-sm" aria-hidden="true">F</span><span><b>F. Rower</b><small>f.rower@example.com</small></span></a></th><td class="sw-table-extra">No</td><td>28 Nov</td><td class="sw-table-extra">30 Nov</td><td class="sw-num sw-table-extra">0</td></tr>
<tr><td class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick G. Painter"></label></td><th><a class="sw-table-name" href="#main"><span class="sw-face sw-face-sm" aria-hidden="true">G</span><span><b>G. Painter</b><small>g.painter@example.com</small></span></a></th><td class="sw-table-extra">Gets it</td><td>21 Nov</td><td class="sw-table-extra">12 Dec</td><td class="sw-num sw-table-extra">2</td></tr>
<tr><td class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick H. Gardener"></label></td><th><a class="sw-table-name" href="#main"><span class="sw-face sw-face-sm" aria-hidden="true">H</span><span><b>H. Gardener</b><small>h.gardener@example.com</small></span></a></th><td class="sw-table-extra">Gets it</td><td>15 Nov</td><td class="sw-table-extra">3 Dec</td><td class="sw-num sw-table-extra">1</td></tr>
</tbody>
</table></div>
<div class="sw-table-picked" role="group" aria-label="With the picked members"><span><span class="sw-table-count"></span>picked</span><button class="sw-btn sw-btn-sm" type="button">{{icon mail 16}}Write to them</button><button class="sw-btn sw-btn-sm" type="button">{{icon download 16}}Take as a list</button><button class="sw-btn sw-btn-sm sw-btn-quiet" type="button" data-sw-open="#remove">{{icon trash 16}}Remove</button></div>
<div class="sw-table-foot"><span>1 to 8 of 122, newest first</span><nav class="sw-btns" aria-label="Pages of members"><a class="sw-btn sw-btn-sm" href="#main" aria-disabled="true">{{icon left 16}}Before</a><a class="sw-btn sw-btn-sm" href="#main">Next{{icon right 16}}</a></nav></div>
</div>
<dialog class="sw-dialog" id="remove" data-sw-dialog aria-labelledby="remove-title">
<div class="sw-dialog-head"><h2 class="sw-dialog-title" id="remove-title">Remove the picked members?</h2><button class="sw-btn sw-btn-quiet sw-btn-icon sw-btn-sm" type="button" data-sw-close aria-label="Close">{{icon close}}</button></div>
<div class="sw-dialog-body"><p>Their accounts and what they are told about go. What they wrote stays, with no name on it. This cannot be undone.</p></div>
<div class="sw-dialog-end"><button class="sw-btn sw-btn-ink" type="button" data-sw-close>Keep them</button><button class="sw-btn" type="button" data-sw-close>Remove them</button></div>
</dialog>
</main>
</div>
<aside class="sw-app-panel" aria-label="Details">
<div class="sw-cluster sw-cluster-4"><span class="sw-face sw-face-lg" aria-hidden="true">A</span><div><h2 class="sw-h3">A. Reader</h2><p class="sw-small">a.reader@example.com</p></div></div>
<dl class="sw-facts">
<div><dt>{{icon date 16}}Joined</dt><dd>12 Dec 2026</dd></div>
<div><dt>{{icon eye 16}}Last here</dt><dd>Today</dd></div>
<div><dt>{{icon mail 16}}The letter</dt><dd>Gets it</dd></div>
<div><dt>{{icon cap 16}}Course</dt><dd>2 of 8 lessons</dd></div>
</dl>
<div class="sw-stack sw-stack-2">
<h3 class="sw-caption sw-strong">What they wrote</h3>
<ul class="sw-rows sw-rows-tight">
<li><a class="sw-row" href="#main"><span class="sw-row-text"><span class="sw-row-name">"Which question was it?"</span><span class="sw-row-line">Under What the move cost. Waiting.</span></span></a></li>
<li><a class="sw-row" href="#main"><span class="sw-row-text"><span class="sw-row-name">"The stand is two pieces of card?"</span><span class="sw-row-line">Under A desk that fits in a bag.</span></span></a></li>
</ul>
</div>
<p class="sw-btns"><a class="sw-btn sw-btn-sm" href="#main">{{icon mail 16}}Write to them</a><button class="sw-btn sw-btn-sm sw-btn-quiet" type="button" data-sw-open="#remove">{{icon trash 16}}Remove</button></p>
</aside>
</div>
:::

Tick a row and the search gives way to what can be done with the ticked ones, in the same place, so nothing on the screen moves.

::: example flush
<div class="ds-app">
{{app Members}}
<div class="sw-app-body">
<div class="sw-table-work">
<div class="sw-table-tools">
<label class="sw-input-with"><span class="sw-sr">Search the members</span>{{icon search 16}}<input class="sw-input sw-input-sm" type="search" placeholder="A name or an address"></label>
<nav class="sw-tabs" aria-label="Which members"><a href="#top" aria-current="true">All<span class="sw-count">122</span></a><a href="#top">Get the letter<span class="sw-count">96</span></a></nav>
</div>
<div class="sw-table sw-table-tight"><table>
<thead><tr><th class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick every member on this page" data-sw-mixed></label></th><th><a class="sw-table-sort" href="#top">Member{{icon sort 14}}</a></th><th class="sw-table-extra">The letter</th><th aria-sort="descending"><a class="sw-table-sort" href="#top">Joined{{icon arrow-down 14}}</a></th><th class="sw-table-extra">Last here</th><th class="sw-num sw-table-extra">Comments</th></tr></thead>
<tbody>
<tr><td class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick A. Reader"></label></td><th><a class="sw-table-name" href="#top"><span class="sw-face sw-face-sm" aria-hidden="true">A</span><span><b>A. Reader</b><small>a.reader@example.com</small></span></a></th><td class="sw-table-extra">Gets it</td><td>12 Dec</td><td class="sw-table-extra">Today</td><td class="sw-num sw-table-extra">3</td></tr>
<tr><td class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick B. Viewer" checked></label></td><th><a class="sw-table-name" href="#top"><span class="sw-face sw-face-sm" aria-hidden="true">B</span><span><b>B. Viewer</b><small>b.viewer@example.com</small></span></a></th><td class="sw-table-extra">Gets it</td><td>11 Dec</td><td class="sw-table-extra">Yesterday</td><td class="sw-num sw-table-extra">0</td></tr>
<tr><td class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick C. Walker" checked></label></td><th><a class="sw-table-name" href="#top"><span class="sw-face sw-face-sm" aria-hidden="true">C</span><span><b>C. Walker</b><small>c.walker@example.com</small></span></a></th><td class="sw-table-extra">No</td><td>9 Dec</td><td class="sw-table-extra">10 Dec</td><td class="sw-num sw-table-extra">1</td></tr>
<tr><td class="sw-table-pick"><label class="sw-check"><input type="checkbox" aria-label="Pick D. Writer"></label></td><th><a class="sw-table-name" href="#top"><span class="sw-face sw-face-sm" aria-hidden="true">D</span><span><b>D. Writer</b><small>d.writer@example.com</small></span></a></th><td class="sw-table-extra">Gets it</td><td>6 Dec</td><td class="sw-table-extra">Today</td><td class="sw-num sw-table-extra">7</td></tr>
</tbody>
</table></div>
<div class="sw-table-picked" role="group" aria-label="With the picked members"><span><span class="sw-table-count"></span>picked</span><button class="sw-btn sw-btn-sm" type="button">{{icon mail 16}}Write to them</button><button class="sw-btn sw-btn-sm" type="button">{{icon download 16}}Take as a list</button><button class="sw-btn sw-btn-sm sw-btn-quiet" type="button">{{icon trash 16}}Remove</button></div>
<div class="sw-table-foot"><span>1 to 4 of 122, newest first</span><nav class="sw-btns" aria-label="Pages of members"><a class="sw-btn sw-btn-sm" href="#top" aria-disabled="true">{{icon left 16}}Before</a><a class="sw-btn sw-btn-sm" href="#top">Next{{icon right 16}}</a></nav></div>
</div>
</div>
</div>
</div>
</div>
:::

When a search finds nobody, the table gives way to an [empty](/components/empty/) state. It says what was searched and offers the one way back.

::: page "nothing found" 560
{{skip}}
{{app Members}}
<main class="sw-app-body" id="main">
<div class="sw-app-head"><div><h1>Members</h1><p>122 people have an account. 96 of them get the letter.</p></div><p class="sw-btns"><button class="sw-btn sw-btn-ink" type="button">{{icon plus 16}}Add a member</button></p></div>
<div class="sw-table-work">
<div class="sw-table-tools">
<label class="sw-input-with"><span class="sw-sr">Search the members</span>{{icon search 16}}<input class="sw-input sw-input-sm" type="search" value="walter"></label>
<nav class="sw-tabs" aria-label="Which members"><a href="#main" aria-current="true">All<span class="sw-count">122</span></a><a href="#main">Get the letter<span class="sw-count">96</span></a><a href="#main">New this month<span class="sw-count">14</span></a></nav>
</div>
<div class="sw-empty"><span class="sw-tile sw-tile-lg">{{icon search 24}}</span><p class="sw-empty-title">No member is called "walter"</p><p class="sw-empty-line">Names and addresses were searched, in all 122 members.</p><p class="sw-btns"><a class="sw-btn sw-btn-sm" href="#main">{{icon close 16}}Clear the search</a></p></div>
</div>
</main>
</div>
</div>
:::

- **The tools are above the table**, in one row: a search, then the few ways to narrow the list as [tabs](/components/tabs/), each with its count.
- **One column is sorted**, and says so: its head has `aria-sort` and an arrow. The others that can be sorted show that they can.
- **A ticked row** takes the soft ground. The box in the head stands for all of them, and shows a bar when only some are ticked.
- **The picked row**, the one whose details are in the panel, has an edge of ink. On a phone the panel is a drawer and the table keeps two columns.
- **The foot** says which rows these are out of how many, and has the way to the next page.
- **Removing** asks first, in a [dialog](/components/dialog/), and the button that keeps things is the ink one.

## Settings

Settings are a long form cut into parts. Each part is a [form](/components/form/) of its own with its own button, so a change to one is never lost because of a mistake in another. A short list of the parts stays beside them.

::: page "settings" 1000
{{skip}}
{{app Settings}}
<main class="sw-app-body" id="main">
<div class="sw-app-head"><div><h1>Settings</h1><p>Each part is saved by itself.</p></div></div>
<div class="sw-split sw-split-left" style="--sw-rail:11rem">
<aside class="sw-rail"><nav class="sw-toc sw-rail-stick" aria-label="The parts of settings"><p class="sw-toc-title">In settings</p><ol><li><a href="#set-site" aria-current="true">The site</a></li><li><a href="#set-people">Members and comments</a></li><li><a href="#set-letter">The letter</a></li><li><a href="#set-end">Cannot be undone</a></li></ol></nav></aside>
<div class="sw-stack sw-stack-7">
<form class="sw-form sw-form-wide" id="set-site" action="#main">
<fieldset class="sw-form-group"><legend>The site<small>What a visitor sees before anything else.</small></legend>
<div class="sw-form-row">
<div class="sw-field"><label class="sw-label" for="set-name">Name</label><input class="sw-input" id="set-name" type="text" value="swarnil"></div>
<div class="sw-field"><label class="sw-label" for="set-lang">Language</label><select class="sw-input" id="set-lang"><option>English</option><option>German</option></select></div>
</div>
<div class="sw-field"><label class="sw-label" for="set-line">One line about it</label><input class="sw-input" id="set-line" type="text" value="Videos, writing and a few tools, by one person."><p class="sw-help">Shown under the name, and to a search engine.</p></div>
<div class="sw-field"><label class="sw-label" for="set-zone">Time zone</label><select class="sw-input" id="set-zone"><option>Amsterdam</option><option>London</option></select><p class="sw-help">Dates on the site and the hour a letter goes out are counted on this clock.</p></div>
</fieldset>
<div class="sw-form-end"><button class="sw-btn" type="submit">Save the site</button><span class="sw-form-note">Saved today at 09:12</span></div>
</form>
<div class="sw-form sw-form-wide" id="set-people">
<fieldset class="sw-form-group"><legend>Members and comments<small>These take effect the moment they are pressed.</small></legend>
<label class="sw-switch sw-switch-end"><input type="checkbox" role="switch" checked><span>Anyone can make an account<small>Off, and only people you add can sign in</small></span></label>
<label class="sw-switch sw-switch-end"><input type="checkbox" role="switch" checked><span>Comments wait to be looked at<small>A comment shows only after you let it through</small></span></label>
<label class="sw-switch sw-switch-end"><input type="checkbox" role="switch"><span>Members can send a picture<small>With a comment or a note in the guestbook</small></span></label>
<label class="sw-switch sw-switch-end"><input type="checkbox" role="switch" checked><span>Count visits<small>On this site only. Nothing is sent to anybody else</small></span></label>
</fieldset>
</div>
<form class="sw-form sw-form-wide" id="set-letter" action="#main">
<fieldset class="sw-form-group"><legend>The letter<small>The email that goes to members who asked for it.</small></legend>
<div class="sw-form-row">
<div class="sw-field"><label class="sw-label" for="set-from">Sent in the name of</label><input class="sw-input" id="set-from" type="text" value="swarnil"></div>
<div class="sw-field"><label class="sw-label" for="set-reply">Answers go to</label><input class="sw-input" id="set-reply" type="email" value="you@example.com"></div>
</div>
<div class="sw-field"><label class="sw-label" for="set-foot">The last line of every letter <small>Optional</small></label><textarea class="sw-input" id="set-foot" rows="3">You get this because you asked for it. One press below and it stops.</textarea></div>
</fieldset>
<div class="sw-form-end"><button class="sw-btn" type="submit">Save the letter</button></div>
</form>
<div class="sw-form sw-form-wide" id="set-end">
<fieldset class="sw-form-group"><legend>Cannot be undone<small>Kept apart from the rest, and each asks twice.</small></legend>
<aside class="sw-note sw-note-warn">{{icon warn}}<div><p><strong>What is deleted here is gone for good.</strong> There is no bin to bring it back from. Take the file first.</p></div></aside>
<ul class="sw-rows">
<li><div class="sw-row"><span class="sw-row-text"><span class="sw-row-name">Take everything away with you</span><span class="sw-row-line">Posts, pictures and the list of members, as one file. This one changes nothing.</span></span><button class="sw-btn sw-btn-sm" type="button">{{icon download 16}}Make the file</button></div></li>
<li><div class="sw-row"><span class="sw-row-text"><span class="sw-row-name">Delete the site</span><span class="sw-row-line">Every post, picture, member and number, and this studio with them.</span></span><button class="sw-btn sw-btn-sm" type="button" data-sw-open="#end-site">Delete the site</button></div></li>
</ul>
</fieldset>
</div>
</div>
</div>
<dialog class="sw-dialog" id="end-site" data-sw-dialog aria-labelledby="end-site-title">
<form method="dialog">
<div class="sw-dialog-head"><h2 class="sw-dialog-title" id="end-site-title">Delete the site and everything in it?</h2><button class="sw-btn sw-btn-quiet sw-btn-icon sw-btn-sm" type="button" data-sw-close aria-label="Close">{{icon close}}</button></div>
<div class="sw-dialog-body"><p>14 posts, 9 videos, 212 pictures and 122 members go, today. Nothing is kept anywhere, and nobody can bring it back.</p><div class="sw-field"><label class="sw-label" for="end-name">To go on, type the name of the site</label><input class="sw-input" id="end-name" type="text" required pattern="swarnil" autocomplete="off"><p class="sw-help">It is: swarnil</p></div></div>
<div class="sw-dialog-end"><button class="sw-btn sw-btn-ink" type="button" data-sw-close>Keep the site</button><button class="sw-btn" type="submit">Delete it for good</button></div>
</form>
</dialog>
</main>
</div>
</div>
:::

- **A part with a button** is a `<form>`. Its button says what it saves, and the line beside it says when that was last done.
- **A part of switches** has no button. A [switch](/components/switch/) takes effect when it is pressed, and the part says so under its name.
- **What cannot be undone stands apart**, last, under a name that says so. The system has no colour for danger, so it is said in words: what will go, how much of it, and that nothing brings it back.
- **It asks twice.** The button opens a dialog, and the dialog wants the site's name typed before its second button works. The ink button is the one that keeps things.

::: do
<div class="sw-stack sw-stack-3" style="width:100%"><p class="sw-ui"><b class="sw-strong">Delete the site</b><br><span class="sw-quiet">Every post, picture and member, today. Nobody can bring it back.</span></p><p class="sw-btns"><button class="sw-btn sw-btn-ink sw-btn-sm" type="button">Keep the site</button><button class="sw-btn sw-btn-sm" type="button">Delete it for good</button></p></div>
---
What will go and when, in plain words. The safe answer is the ink button.
:::
::: dont
<div class="sw-stack sw-stack-3" style="width:100%"><p class="sw-ui"><b style="color:#d92d20">Danger zone</b><br><span class="sw-quiet">Are you sure? This action is irreversible.</span></p><p class="sw-btns"><button class="sw-btn sw-btn-sm" type="button">Cancel</button><button class="sw-btn sw-btn-sm" type="button" style="background:#d92d20;color:#fff">OK</button></p></div>
---
A red word and a red button. Neither says what is lost, and "OK" does not say what it does.
:::

## What every screen keeps

- The title row says what the screen is and holds its one ink button. A screen with nothing most wanted, like settings, has none.
- Parts of a screen are separated by space and a hairline (`sw-dash-part`), never by a box with an outline and a ground.
- Every figure in a console is the site's own, counted by the site. A screen never shows a number it cannot explain.
- A list with nothing in it, a search with no result and a first day with no numbers each say so in a sentence. See [Empty, loading and wrong](/patterns/states/).

## Related

[App frame](/components/app/), [A dashboard](/patterns/dashboard/), [Your account](/patterns/account/), [Table](/components/table/), [Chart](/components/chart/), [Form](/components/form/).
