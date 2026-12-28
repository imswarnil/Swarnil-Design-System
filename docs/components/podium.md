---
title: Podium
summary: The first three of anything that is counted, first in the middle and highest.
group: Display
order: 117
icon: badge
css: podium
---

::: example column
<ol class="sw-podium">
<li><p class="sw-podium-who"><span class="sw-face" aria-hidden="true">M</span>M. Walker</p><p class="sw-podium-says">Finished every lesson the week it came out.</p><p class="sw-podium-step"><b>1</b><span>8 lessons<small>In 6 days</small></span></p></li>
<li><p class="sw-podium-who"><span class="sw-face" aria-hidden="true">I</span>I. Santos</p><p class="sw-podium-says">Asked the question the next lesson answers.</p><p class="sw-podium-step"><b>2</b><span>8 lessons<small>In 11 days</small></span></p></li>
<li><p class="sw-podium-who"><span class="sw-face" aria-hidden="true">T</span>T. Novak</p><p class="sw-podium-says">Sent a picture of the finished page.</p><p class="sw-podium-step"><b>3</b><span>7 lessons<small>So far</small></span></p></li>
</ol>
:::

## When to use it

When three people, or three things, are being thanked for a number that is true and that you wrote down: who left the most notes, who finished the most lessons.

Not for a ranking nobody asked to be in, and never with a number that was made up. If there is no honest count, there is no podium.

## What it is made of

| Piece | Class | What it is |
| --- | --- | --- |
| The three places | `sw-podium` | An ordered list, written first, second, third |
| Who | `sw-podium-who` | A [face](/components/face/) and a name |
| What they said or did | `sw-podium-says` | One or two lines |
| The step | `sw-podium-step` | The place as a large numeral and the count beside it |

The list is written in the order first, second, third, and it is read aloud in that order. On a wide window the first place is drawn in the middle and stands highest. On a phone the three are stacked, first on top.

## Rules

- Three places and no more. Everybody after third is a plain [list](/components/rows/) under it.
- The count is shown, with its unit, so the order can be checked by looking.
- First stands on ink. Second and third stand on the soft ground. Nothing is gold.

## Accessibility

- It is an `ol`, so the order is in the markup and not only in the picture.
- The numeral on a step is decoration for the eye: the list already says which place is which.

## Related

[People](/patterns/people/), [Face](/components/face/), [Stat](/components/stat/).
