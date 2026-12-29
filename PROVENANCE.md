# Where everything came from

This system was written for imswarnil.com. Nothing in it is copied from another theme or another design system: no code, no markup, no class names, no file structure. What did come from outside is listed here, with its licence and where it sits. If something is added from outside, it gets a line here in the same change.

## From outside

| What | From | Licence | Where it is |
| --- | --- | --- | --- |
| The icons | Lucide 1.47.0, lucide.dev | ISC | The drawings are in `site/icons.mjs`; the licence is `site/icons.LICENSE.txt`. They are copied in, so nothing is installed or fetched. |
| The marks of other people's products | Simple Icons 16.32.0, simpleicons.org | CC0 1.0 | The drawings are in `site/brands.mjs`; the licence is `site/brands.LICENSE.txt`. |
| Twenty photographs | Unsplash, each by the photographer named in the credits | Unsplash licence | `assets/photos/*.jpg`, with the photographer and the source of each in `assets/photos/credits.json`. Four of them also have a cut-out beside them (`film-camera-cut.webp`, `desk-coffee-cut.webp`, `coffee-brew-cut.webp`, `camera-street-cut.webp`): the subject with everything else see-through, made on the owner's machine from the photograph of the same name, for a word that stands behind the subject of a thumbnail. Nothing was sent anywhere to make them, and each stays under its photograph's licence. |
| The colours of the code window | The default dark theme that most code editors ship | Colour values only | The `--sw-code-*` tokens in `tokens/tokens.json`. |

Notes on each:

- **Icons.** Lucide's licence asks that its notice travels with the drawings. It does: the file is beside them, and it must be kept in any copy.
- **Marks.** CC0 covers the drawing, not the name or the mark. Each mark is still its owner's trademark. They are drawn in one colour, the page's ink, and only to say what something is built with or where a link leads. A mark is never used as decoration, and never to suggest that its owner has anything to do with this system.
- **Photographs.** They are stock, used only as sample pictures in the documentation's examples. They are not part of the stylesheet, and a site that uses the system does not get them. They are not the owner's own photographs and are not presented as his.
- **Code colours.** A window of code is the one place the system uses colour, and it uses the values a reader already knows from their editor. Sixteen colour values were taken. No code, no theme file and no grammar came with them: the highlighting is written here, in `site/markdown.mjs`.

## The owner's own

| What | Where it is |
| --- | --- |
| A portrait, three stills and one short clip | `assets/owner/`. They are Swarnil Singhai's own, used on the first page and in a few examples. They are not stock and not free to reuse. |
| Four cut-outs of those pictures (`*-cut.webp`) | `assets/owner/`. The person, with everything else see-through, for a word that stands behind the subject. Made on the owner's machine with the system's own subject lifting (the Vision framework of macOS); no picture was sent anywhere. They are his, like the pictures they came from. |
| The card a link shows (`assets/site/card.jpg`) | A picture of the system's own parts and one of the owner's stills, taken from the running site. |

## Made here

Everything else: the tokens, every stylesheet under `src/`, the scripts, the build under `site/`, the checker, the MCP server, the tests, and every word of the documentation.

- **`assets/sound/two-notes.wav`** is two plain tones, 440 and 659 hertz, written out sample by sample for the audio player's example. It is not a recording and is not taken from anywhere.
- **The typeface** is the reader's own. No font file is in this repository and none is loaded by any page.
- **The brand** is a letter in that typeface on a square. The favicon is drawn in SVG by the build.

## Checks

These should each print nothing. Run them from the repository's root after any sizeable change.

```bash
# no font file, and no font loaded from anywhere
find . -path ./node_modules -prune -o -path ./dist -prune -o \( -name '*.woff*' -o -name '*.ttf' -o -name '*.otf' \) -print
grep -rnE '@font-face|fonts\.googleapis|fonts\.gstatic|use\.typekit' src site docs --include='*.css' --include='*.mjs' --include='*.js'

# nothing fetched while building, and nothing read from outside the repository
grep -rnE "fetch\(|https?\.get\(|from 'https?:" site/*.mjs tools mcp

# no dependency crept in
test ! -d node_modules || ls node_modules
grep -nE '"(dependencies|devDependencies)"' package.json
```

`npm test` holds the rest: no colour outside the tokens, no stylesheet without a page, and none of the things the owner ruled out.
