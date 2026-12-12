# @websearch/cli

[![npm](https://img.shields.io/npm/v/@websearch/cli)](https://www.npmjs.com/package/@websearch/cli)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![engines](https://img.shields.io/badge/keyless%20engines-25-blue)](https://github.com/terry2010/free-search-core)
[![llms.txt](https://img.shields.io/badge/llms.txt-agent--readable-purple)](llms.txt)


Keyless multi-engine web search CLI — 25 free engines, zero API keys, failure-aware fallback, consensus fan-out.

The `websearch`-branded CLI twin of the [free-search](https://github.com/terry2010/free-search) family — same engine chain, `web_*` tool names in MCP mode. It can also serve as a stdio MCP server via `--mcp`.

## Install

```bash
npm install -g @websearch/cli
```

The command is `websearch` — unique in the family, no name collisions.

## Use

```bash
websearch "your query"              # fallback-chain search
websearch "your query" --all        # parallel fan-out, consensus-ranked
websearch "your query" --engine bing
websearch --test                    # probe every engine's health right now
websearch --engines                 # list engine ids
websearch --mcp                     # run as stdio MCP server
websearch --fetch <url>           # fetch a page, get clean markdown content
```

## MCP mode

`websearch --mcp` starts a stdio MCP server exposing the **web_* series** — `web_search`, `web_fetch`, `web_search_test` — for any MCP-compatible host. Wire names are env-overridable (`FS_TOOL_SEARCH`/`FS_TOOL_FETCH`/`FS_TOOL_PROBE`).

```json
{ "mcpServers": { "websearch": { "command": "npx", "args": ["-y", "@websearch/cli", "--mcp"] } } }
```

For dedicated MCP shells see the family below — `@free-search/mcp` is the canonical one every family plugin wraps; `@websearch/mcp` is its `web_*` sibling.

## Why it exists

- **Zero API keys, zero accounts** — every engine in the chain is free and anonymous
- **Failure-aware fallback** — soft-blocked or rate-limited engines cool down automatically, the chain reorders itself
- **25 engines** — Bing, DuckDuckGo, Baidu-family, independent indexes and more
- **Consensus fan-out** — `--all` queries engines in parallel and ranks URLs seen by multiple engines higher
- **Proxy-aware** — engine traffic honors `HTTP_PROXY`/`HTTPS_PROXY`/`NO_PROXY`, works in restricted networks with zero extra configuration

## Which package?

The `@websearch` scope holds two sibling products:

- **This package (`@websearch/cli`)** — terminal CLI + `--mcp` MCP mode, command `websearch`.
- **`@websearch/mcp`** — MCP-only shell with the same `web_*` tool names and no CLI surface. Pick it when you only need the MCP server.
- **`@free-search/mcp`** — canonical MCP shell (`free_*` names) that every family plugin wraps.
- **The `free-search` command is contested** by three packages (flagship, free-search-cli, free-mcp-search) with asymmetric defaults — this package sidesteps that entirely via the unique `websearch` name.

## Family

- [free-search](https://www.npmjs.com/package/free-search) — flagship CLI + `--mcp`
- [free-search-core](https://www.npmjs.com/package/free-search-core) — the engine chain library everything here is built on
- [@free-search/mcp](https://www.npmjs.com/package/@free-search/mcp) — canonical MCP shell (all family plugins wrap it)
- [@websearch/mcp](https://www.npmjs.com/package/@websearch/mcp) — MCP shell sibling, same `web_*` names
- [free-mcp-search](https://www.npmjs.com/package/free-mcp-search) — unscoped MCP shell alias
- [free-search-cli](https://www.npmjs.com/package/free-search-cli) / [free-web-search](https://www.npmjs.com/package/free-web-search) — free_* CLI twins
- [kilo-free-search](https://www.npmjs.com/package/kilo-free-search) / [opencode-free-search](https://www.npmjs.com/package/opencode-free-search) / [pi-free-search](https://www.npmjs.com/package/pi-free-search) — native in-process plugins
- Host plugins: [claude-free-search](https://github.com/terry2010/claude-free-search) (Claude Code + Codex/Grok marketplaces), copilot/junie/cline/cursor/vibe-free-search on GitHub

## License

MIT
