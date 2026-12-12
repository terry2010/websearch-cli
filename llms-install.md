# Install @websearch/cli (agent guide)

Keyless CLI web search — 25 engines, no API keys, no accounts. The `websearch`-branded member of the free-search family; also serves MCP over stdio via `--mcp` with `web_*` tool names.

## Step 1 — check Node.js

```bash
node --version   # needs >= 20
```

If missing or too old, tell the user to install Node.js 20+ and stop.

## Step 2 — install and smoke-test

```bash
npm install -g @websearch/cli
websearch --engines | head -5    # prints engine ids — success
```

First global install may take 30-60s. A live query smoke test:

```bash
websearch "nodejs release notes" --max-results 3
```

Any results (even from a fallback engine) = success. Soft-blocked engines are normal — the fallback chain handles them.

## Step 3 — optional: use as an MCP server

If the host needs MCP tools rather than CLI calls:

```json
{ "mcpServers": { "websearch": { "command": "npx", "args": ["-y", "@websearch/cli", "--mcp"] } } }
```

This exposes `web_search` / `web_fetch` / `web_search_test` (the web_* series; env-overridable via `FS_TOOL_SEARCH`/`FS_TOOL_FETCH`/`FS_TOOL_PROBE`).

**Prefer the dedicated shells for MCP**: `@free-search/mcp` is the canonical shell every family plugin wraps (`npx -y @free-search/mcp`); `@websearch/mcp` is the MCP-only sibling with the same `web_*` names. Use this package's `--mcp` only when the CLI is already installed or a minimal footprint matters.

## Which package? (@websearch scope has two products)

- `@websearch/cli` (this) — terminal CLI + `--mcp` MCP mode, command `websearch`
- `@websearch/mcp` — MCP-only shell, same `web_*` tool names, no CLI
- `@free-search/mcp` — canonical MCP shell (`free_*` names)
- Note: the `websearch` command name is unique — unlike `free-search`, which three packages contest

## Troubleshooting

- `websearch: command not found` → global install didn't finish or PATH lacks npm global bin; retry `npm install -g @websearch/cli` or use `npx -y @websearch/cli "query"`
- All engines fail → check proxy env (`HTTP_PROXY`/`HTTPS_PROXY`/`NO_PROXY` are honored); run `websearch --test` for per-engine health
- Want the debug evidence log → `~/.free-search/config.json` with `{"debugLog": true}` writes JSONL logs (server-side only, never affects results)
