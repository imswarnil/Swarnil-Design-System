---
title: Curves and lengths
summary: Five lengths of time, four curves, one beat and one hold. Every movement in the system is made from these.
order: 20
icon: spline
---

## Five lengths

A movement takes one of five lengths of time. There is no sixth, and nobody types a number of milliseconds into a part.

The bar under each one crosses in that length. Point at a row to see it again.

::: times

Why so short: an answer that takes longer than a fifth of a second stops feeling like the thing you touched and starts feeling like something happening after you touched it. Only an entrance is allowed to take longer, because an entrance is meant to be seen.

## Four curves

A curve says how the time is spent: where a movement is fast and where it is slow. Each graph runs from the start, bottom left, to the end, top right. The square under it moves on that curve.

::: curves

### The curve to know

`--sw-ease-glide` is the one every entrance uses, on a page and on video. It covers half the distance in the first tenth of the time and nine tenths in the first third, and then spends the rest settling. That is why a lower third on this curve looks placed and not thrown: it is in position almost at once, and you watch it come to rest.

::: example replay column left
<span class="ds-thing sw-in-fade sw-from-left sw-slow">On the glide curve</span>
<span class="ds-thing sw-in-fade sw-from-left sw-slow sw-ease-cross">On the crossing curve, same length</span>
:::

The crossing curve is slow at both ends. It is right when two things change places, because neither should look as if it is leading. It is wrong for an entrance, because the eye waits for it to get going.

## Which one for what

| If it is | Length | Curve |
| --- | --- | --- |
| A ground under the pointer, a press, a tick | `--sw-time-2` | `--sw-ease` |
| A colour or a ground changing with no travel | `--sw-time-1` or `--sw-time-2` | `--sw-ease` |
| A menu, a tooltip, a fold opening | `--sw-time-3` | `--sw-ease` |
| A window opening, a picture opening | `--sw-time-4` | `--sw-ease-glide` |
| A section rising into view | `--sw-time-4` | `--sw-ease` |
| A title or a line of words arriving | `--sw-time-4` | `--sw-ease-glide` |
| Anything arriving on video | `--sw-time-5` | `--sw-ease-glide` |
| Anything leaving | `--sw-time-3` (video: `--sw-time-4`) | `--sw-ease-leave` |
| Two things changing places: a cross-fade, a push | the length of the slower one | `--sw-ease-cross` |

Leaving is always shorter than arriving. Nobody needs to watch a thing go.

## The beat

When several things arrive in a row, each starts one `--sw-beat` after the one before: eight hundredths of a second. It is long enough to read as "one, then the next" and short enough that six things are all in place within half a second.

::: example replay column left
<ul class="sw-stagger" style="display:grid;gap:.5rem">
<li class="ds-thing sw-in-fade sw-from-left">One</li>
<li class="ds-thing sw-in-fade sw-from-left">A beat later</li>
<li class="ds-thing sw-in-fade sw-from-left">Another beat</li>
</ul>
:::

The beat is also the unit for ordering a sequence by hand: `sw-after-3` starts a thing three beats late. See [Sequences](/motion/sequences/).

## The hold

On video a thing arrives, stays and leaves. How long it stays is `--sw-hold`, four seconds, which is enough to read a name and one line twice at an easy pace.

The rule for anything longer: four seconds for up to six words, and one more second for every three words after that. If the sum passes eight seconds, the line is too long for the screen and belongs in what you are saying.

```html
<div class="sw-v-lower sw-in-slide sw-from-left sw-out-fade" style="--sw-hold: 6s">…</div>
```

## The two distances

A slide fade and a blur travel a set distance, and there are two. `--sw-shift-1`, eight pixels, is for a page: a section rises by it. `--sw-shift-2`, forty pixels, is for an entrance that is meant to be seen. A slide travels neither: it moves its own width or height, because it comes out from behind its own edge.

## Every token

::: tokens motion

## Rules

::: do
Read the length from a token: `transition: background-color var(--sw-time-2) var(--sw-ease)`.
:::
::: dont
A number of your own: `transition: all 0.35s ease-in-out`. It will be a little different from everything round it, and people feel that without knowing why.
:::
::: do
Name what changes: `background-color`, `opacity`, `translate`.
:::
::: dont
`transition: all`. It animates things you did not mean to, such as the page changing between light and dark.
:::
