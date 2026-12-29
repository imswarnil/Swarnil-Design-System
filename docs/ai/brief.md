---
title: Brief a tool
summary: Which file to hand to which tool, where it goes, and what to say with it.
order: 20
icon: send
---

::: art one-file-names

## One file, five names

Every tool wants the same thing: the [rule sheet](/ai/rules/). They differ only in what the file is called and where they look for it. The site serves the sheet under each name, so nothing has to be renamed by hand.

| Tool | Where the file goes in your project | Take it from |
| --- | --- | --- |
| Any agent that reads `AGENTS.md` (Codex, Cursor, Zed, most others) | `AGENTS.md` at the root | [/for/agents.md](/for/agents.md) |
| Claude Code | `CLAUDE.md` at the root | [/for/claude.md](/for/claude.md) |
| Cursor | `.cursor/rules/swarnil-design.mdc` | [/for/cursor.mdc](/for/cursor.mdc) |
| GitHub Copilot | `.github/copilot-instructions.md` | [/for/copilot-instructions.md](/for/copilot-instructions.md) |
| A chat window, an image tool, anything else | Paste it as the first message | [/rules.md](/rules.md) |

The Cursor copy starts with the few lines Cursor needs to apply a rule to every request. The others are the sheet and nothing else.

## Put it in a project

From the root of the project, one line fetches the file under the right name.

```bash
curl -o AGENTS.md https://design.imswarnil.com/for/agents.md
curl -o CLAUDE.md https://design.imswarnil.com/for/claude.md
curl --create-dirs -o .cursor/rules/swarnil-design.mdc https://design.imswarnil.com/for/cursor.mdc
curl --create-dirs -o .github/copilot-instructions.md https://design.imswarnil.com/for/copilot-instructions.md
```

If the project already has one of these files, do not overwrite it. Add the sheet under a heading of its own, `## How anything visual must look`, and leave the rest as it was.

::: note Keep the copy fresh
The file in your project is a copy from the day you fetched it. When a token changes here, fetch it again. The sheet is short so that this stays a ten-second job.
:::

## What to say with it

A tool follows a file better when it is told, once and plainly, that the file is the law. Paste one of these with your first request.

For a project that has the file in it:

```text
This project follows the Swarnil Design System. The rules are in AGENTS.md.
Read them before you write any HTML or CSS, and keep to them exactly.
If something I ask for would break a rule, say which rule and stop.
Do not add a colour, a font, a shadow or an animation the rules do not name.
```

For a chat with no project, after pasting the sheet:

```text
Everything above is the design system this page must follow.
Build with the stylesheet it names. Use only the classes and tokens it lists.
When you are done, go through "Before you finish" and tell me what you checked.
```

For a tool that can fetch a page:

```text
Read https://design.imswarnil.com/rules.md and follow it exactly.
The index of everything else is https://design.imswarnil.com/llms.txt.
Read a part's own page before you use that part.
```

## When the tool can do more

- **It can read files.** Point it at [llms.txt](/llms.txt) and let it open the pages it needs. See [Files a tool can read](/ai/files/).
- **It can call tools.** Give it the [MCP server](/ai/mcp/), and it can ask for a part, search the pages and check its own CSS.
- **It can run commands.** Have it run [the checker](/ai/check/) on what it wrote before it tells you it is done.

## When it drifts

A tool that has been going for an hour forgets what it read at the start. The signs are always the same: a blue link, a card with a shadow, a heading in capitals, a button that says "Learn more".

Do not argue with it line by line. Say this, and it will usually find the rest itself:

```text
Stop. Read the rule sheet again from the top.
List every place in what you have written that breaks one of the ten rules or appears under "Never".
Then fix them, and change nothing else.
```

There are more of these on the [Prompts](/ai/prompts/) page.
