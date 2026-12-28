# The MCP server

`server.mjs` gives the design system to a tool that speaks the Model Context Protocol. It is one file with no dependencies. It speaks over stdin and stdout, opens no port, and sends nothing anywhere.

The page for people who use it is `docs/ai/mcp.md`, served at `/ai/mcp/`. This file is for whoever changes it.

## Start it

```bash
npm run mcp          # or: node mcp/server.mjs
```

In a tool's settings:

```json
{
	"mcpServers": {
		"swarnil-design": { "command": "node", "args": ["mcp/server.mjs"] }
	}
}
```

From another project, give the whole path to `server.mjs`. It finds the repository from where its own file is, so the working directory does not matter.

## The tools

| Tool | Arguments | Returns |
| --- | --- | --- |
| `rules` | none | The rule sheet, as the site serves it at `/rules.md`. |
| `tokens` | `group` (optional) | The tokens as JSON: name, value or light and dark, and what each is for. |
| `list_components` | none | Every part: name, summary, classes, page. |
| `component` | `name`: a stylesheet, a title or a class | That part's page as Markdown, then its stylesheet. |
| `page` | `address` | Any page as Markdown. |
| `search_docs` | `query`, `limit` (optional) | The best pages, with the line that matched. |
| `check` | `css`, `file` (optional) | `{ passes, findings, says }` from `tools/check.mjs`. |

## How it works

- **It answers from a build, not from its own reading of the files.** On the first call it runs `build()` from `site/build.mjs` into a temporary folder and reads `rules.md`, `components.json` and the pages' Markdown from there. What a tool is told is therefore exactly what the site serves.
- **It builds again only when something changed.** Before each call it takes the newest modified time under `docs/`, `src/`, `tokens/` and `site/`. If that has moved, it builds again. Nothing needs restarting after an edit.
- **Nothing but protocol goes to stdout.** While the build runs, `console.log` is pointed at stderr. A stray line on stdout would break the tool on the other end.
- **Messages are answered one at a time, in the order they came,** bad JSON included. A notification gets no answer.
- **The temporary folder is removed** when the process ends.

It answers `initialize`, `ping`, `tools/list` and `tools/call`. The protocol versions it accepts are at the top of the file; it echoes the client's if it knows it, and offers its newest if it does not.

Errors follow JSON-RPC: -32700 for a line that is not JSON, -32601 for a method it does not have, -32602 for a tool it does not have. A tool that was found and then failed (no such part, no such group) answers with `isError: true` and a sentence that says what does exist.

## Change it

A tool is one entry in `TOOLS`: a name, a description a model will read, a schema for its arguments, and a function that returns text. Add the tool there, add its row to the tables in this file and in `docs/ai/mcp.md`, and add a call to `test/mcp.test.mjs`, which starts the server and talks to it the way a tool would.

```bash
node --test test/mcp.test.mjs
```
