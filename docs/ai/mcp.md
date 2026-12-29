---
title: MCP server
summary: The system as a set of tools a model can call: the rules, the tokens, any part, a search, and the checker.
order: 50
icon: terminal
---

::: art mcp-asks

## What it is

A tool that speaks the Model Context Protocol can be given this system as something to ask questions of, the way it is given a file system or a database. It asks for the rule sheet, looks up a part before using it, and checks its own CSS before it says it is done.

The server is one file, `mcp/server.mjs`, with nothing to install. It reads this repository when it is asked, so what it says is what is on disk at that moment. There is nothing to build first and nothing to keep in step.

## Add it to a tool

It needs a copy of this repository on your machine and Node 22 or newer. Then tell the tool how to start it. Most tools read a file shaped like this, named `.mcp.json` at a project's root or kept in the tool's own settings:

```json
{
	"mcpServers": {
		"swarnil-design": {
			"command": "node",
			"args": ["mcp/server.mjs"]
		}
	}
}
```

That is for a tool started inside this repository. From any other project, give the whole path: `"args": ["/where/you/keep/it/mcp/server.mjs"]`. The server finds the rest from where its own file is. `npm run mcp` starts the same thing by hand.

The server speaks over stdin and stdout and never opens a port. It sends nothing anywhere.

## The tools

| Tool | Give it | It returns |
| --- | --- | --- |
| `rules` | Nothing | The [rule sheet](/ai/rules/) as Markdown. |
| `tokens` | Nothing, or `group`: `colour`, `on-pictures`, `code`, `type`, `space`, `measure`, `shape`, `motion`, `layer` | Each token: its custom property, its value (light and dark where it has two), and what it is for. |
| `list_components` | Nothing | Every part: its name, one sentence on what it is, its classes, and its page. |
| `component` | `name`: a stylesheet (`btn`), a title (`Button`) or a class (`sw-btn-ink`) | That part's page as Markdown, then its whole stylesheet. |
| `page` | `address`: `/foundations/colour/` | Any page of this site as Markdown. |
| `search_docs` | `query`, and `limit` if eight is not the number wanted | The best pages: title, address, summary, and the line that matched. |
| `check` | `css`: a stylesheet, or a page of HTML; `file` to name it | Whether it passes, and each finding with its line, the rule and what to do. |

The server also tells the tool, when it connects, to call `rules` before writing anything, `component` before inventing a part, and `check` before handing work over. A tool that keeps to that needs very little steering.

## What an answer looks like

A tool asks for one group of tokens:

```json
{ "jsonrpc": "2.0", "id": 4, "method": "tools/call", "params": { "name": "tokens", "arguments": { "group": "shape" } } }
```

and gets text back, which here is JSON (two of its eight tokens shown):

```json
{
	"id": "shape",
	"title": "Shape",
	"tokens": [
		{ "name": "--sw-radius-1", "value": "0.375rem", "for": "A word of code, a small mark, a tick box." },
		{ "name": "--sw-radius-2", "value": "0.875rem", "for": "A tile, a field with several lines, a picture in a row, a box of code." }
	]
}
```

It checks a line it has just written:

```json
{ "name": "check", "arguments": { "css": ".card { box-shadow: 0 4px 12px #0002; }" } }
```

```json
{
	"passes": false,
	"findings": [
		{ "file": "input.css", "line": 1, "rule": "colour", "message": "A colour written by hand. Use one of the seven greys by its token (var(--sw-ink), var(--sw-soft) …). (#0002)", "text": "box-shadow: 0 4px 12px #0002" },
		{ "file": "input.css", "line": 1, "rule": "shadow", "message": "A shadow. The only one is var(--sw-float), for a thing that floats over the page; a hairline drawn inside is fine.", "text": "box-shadow: 0 4px 12px #0002" }
	],
	"says": "2 to fix."
}
```

When something is not there, the answer says what is: a group of tokens that does not exist comes back with the names of the groups that do.

## Try it by hand

The protocol is lines of JSON, so the server can be spoken to from a shell.

```bash
printf '%s\n' \
  '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"hand","version":"0"}}}' \
  '{"jsonrpc":"2.0","id":2,"method":"tools/list"}' \
  '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"search_docs","arguments":{"query":"contrast"}}}' \
  | node mcp/server.mjs
```

Three lines come back, one for each question. `test/mcp.test.mjs` does the same thing and checks the answers.

## Without it

Nothing here is only in the server. The rule sheet is [/rules.md](/rules.md), the parts are [/components.json](/components.json), the tokens are [/tokens.json](/tokens.json), every page is Markdown at its own address, and the checker runs from a shell. The server is those five things behind one door, for a tool that would rather ask than fetch.
