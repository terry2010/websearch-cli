#!/usr/bin/env node
// Thin shell: the implementation lives in free-search-core (runCli).
// websearch series exposes the fetch tool as web_fetch in MCP mode.
import { runCli } from "free-search-core";

process.exitCode = await runCli(process.argv.slice(2), { progname: "websearch", searchToolName: process.env.FS_TOOL_SEARCH || "web_search", fetchToolName: process.env.FS_TOOL_FETCH || "web_fetch", probeToolName: process.env.FS_TOOL_PROBE || "web_search_test" });
