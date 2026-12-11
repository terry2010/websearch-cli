# @websearch/cli

[![npm](https://img.shields.io/npm/v/@websearch/cli)](https://www.npmjs.com/package/@websearch/cli)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![engines](https://img.shields.io/badge/keyless%20engines-25-blue)](https://github.com/terry2010/free-search-core)
[![llms.txt](https://img.shields.io/badge/llms.txt-agent--readable-purple)](llms.txt)


Keyless multi-engine web search CLI — 25 free engines, zero API keys, failure-aware fallback, consensus fan-out.

Part of the [free-search](https://github.com/terry2010/free-search) family — the same keyless multi-engine engine chain, packaged under this name.

## Install

```bash
npm install -g @websearch/cli
```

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

## Why it exists

- **Zero API keys, zero accounts** — every engine in the chain is free and anonymous
- **Failure-aware fallback** — soft-blocked or rate-limited engines cool down automatically, the chain reorders itself
- **25 engines** — Bing, DuckDuckGo, Baidu-family, independent indexes and more
- **Consensus fan-out** — `--all` queries engines in parallel and ranks URLs seen by multiple engines higher

## Family

- [free-search](https://www.npmjs.com/package/free-search) — flagship CLI + MCP server
- [free-search-core](https://www.npmjs.com/package/free-search-core) — the engine chain library everything here is built on
- [opencode-free-search](https://www.npmjs.com/package/opencode-free-search) — opencode plugin
- [pi-free-search](https://www.npmjs.com/package/pi-free-search) — pi coding agent extension

Sibling packages sharing the same engine chain: installing more than one is fine — overlapping command names resolve to the same implementation.

## License

MIT
