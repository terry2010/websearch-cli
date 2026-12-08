#!/usr/bin/env node
// Thin shell: the implementation lives in free-search-core (runCli).
import { runCli } from "free-search-core";

process.exitCode = await runCli(process.argv.slice(2), { progname: "websearch" });
