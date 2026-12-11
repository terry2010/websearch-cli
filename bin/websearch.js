#!/usr/bin/env node
// Thin shell: the implementation lives in free-search-core (runCli).
// websearch series exposes the fetch tool as web_fetch in MCP mode.
import { runCli } from "free-search-core";

process.exitCode = await runCli(process.argv.slice(2), { progname: "websearch", searchToolName: "web_search", fetchToolName: "web_fetch", probeToolName: "web_search_test" });
