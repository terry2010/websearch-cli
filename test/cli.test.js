// websearch-cli CLI behavioral tests — offline, mock engine endpoints, subprocess bin.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);
const BIN = new URL("../bin/websearch.js", import.meta.url).pathname;
const html = (q) => `<html><head><title>${q} - Search</title></head><body><ol id="b_results"><li class="b_algo"><h2><a href="https://example.com/${q}">${q} result one</a></h2><p>${q} snippet one padding text here</p></li><li class="b_algo"><h2><a href="https://example.org/${q}-two">${q} result two</a></h2><p>${q} snippet two more padding text</p></li></ol>${"<!-- serp chrome padding -->".repeat(120)}</body></html>`;
let server, port, env;
before(async () => {
  server = http.createServer((req, res) => {
    const q = (new URL(req.url, "http://x").searchParams.get("q") ?? "opencode").replace(/\W/g, "") || "opencode";
    res.setHeader("content-type", "text/html").end(html(q));
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  port = server.address().port;
  env = { ...process.env, FS_CACHE_DIR: `/tmp/fs-websearch-cli-test-${port}`, HTTP_PROXY: undefined, HTTPS_PROXY: undefined, http_proxy: undefined, https_proxy: undefined, ALL_PROXY: undefined, all_proxy: undefined, FS_ALIYUN_MCP_URL: `http://127.0.0.1:${port}/fs_aliyun_mcp_url`, FS_ANYSEARCH_URL: `http://127.0.0.1:${port}/fs_anysearch_url`, FS_BAIDU_CHAT_URL: `http://127.0.0.1:${port}/fs_baidu_chat_url`, FS_BAIDU_WEB_URL: `http://127.0.0.1:${port}/fs_baidu_web_url`, FS_BING_URL: `http://127.0.0.1:${port}/fs_bing_url`, FS_BOCHA_URL: `http://127.0.0.1:${port}/fs_bocha_url`, FS_DDG_HTML_URL: `http://127.0.0.1:${port}/fs_ddg_html_url`, FS_DDG_LITE_URL: `http://127.0.0.1:${port}/fs_ddg_lite_url`, FS_DOUBAO_SEARCH_URL: `http://127.0.0.1:${port}/fs_doubao_search_url`, FS_EXA_MCP_URL: `http://127.0.0.1:${port}/fs_exa_mcp_url`, FS_EXA_URL: `http://127.0.0.1:${port}/fs_exa_url`, FS_FIRECRAWL_URL: `http://127.0.0.1:${port}/fs_firecrawl_url`, FS_JINA_URL: `http://127.0.0.1:${port}/fs_jina_url`, FS_KEENABLE_MCP_URL: `http://127.0.0.1:${port}/fs_keenable_mcp_url`, FS_KEENABLE_URL: `http://127.0.0.1:${port}/fs_keenable_url`, FS_METASO_URL: `http://127.0.0.1:${port}/fs_metaso_url`, FS_OUTCRAWL_URL: `http://127.0.0.1:${port}/fs_outcrawl_url`, FS_PARALLEL_MCP_URL: `http://127.0.0.1:${port}/fs_parallel_mcp_url`, FS_PARALLEL_URL: `http://127.0.0.1:${port}/fs_parallel_url`, FS_SERP_BAIDU_BASE: `http://127.0.0.1:${port}/fs_serp_baidu_base`, FS_SERP_SO: `http://127.0.0.1:${port}/fs_serp_so`, FS_SERP_SOGOU_BASE: `http://127.0.0.1:${port}/fs_serp_sogou_base`, FS_SERP_TOUTIAO_BASE: `http://127.0.0.1:${port}/fs_serp_toutiao_base`, FS_SERP_WECHAT_BASE: `http://127.0.0.1:${port}/fs_serp_wechat_base`, FS_SERPBASE_URL: `http://127.0.0.1:${port}/fs_serpbase_url`, FS_SERPER_URL: `http://127.0.0.1:${port}/fs_serper_url`, FS_SERPLY_URL: `http://127.0.0.1:${port}/fs_serply_url`, FS_TAVILY_URL: `http://127.0.0.1:${port}/fs_tavily_url`, FS_TINYFISH_MCP_URL: `http://127.0.0.1:${port}/fs_tinyfish_mcp_url`, FS_TINYFISH_URL: `http://127.0.0.1:${port}/fs_tinyfish_url`, FS_YOUCOM_FREE_URL: `http://127.0.0.1:${port}/fs_youcom_free_url`, FS_YOUCOM_URL: `http://127.0.0.1:${port}/fs_youcom_url`, FS_ZHIHU_MCP_URL: `http://127.0.0.1:${port}/fs_zhihu_mcp_url`, FS_ZHIPU_URL: `http://127.0.0.1:${port}/fs_zhipu_url` };
});
after(() => server.close());

test("--help shows websearch in usage lines", async () => {
  const { stdout } = await run("node", [BIN, "--help"], { env });
  assert.match(stdout, new RegExp(`websearch "query"`));
  assert.match(stdout, new RegExp(`websearch --mcp`));
});

test("--engines lists engine ids", async () => {
  const { stdout } = await run("node", [BIN, "--engines"], { env });
  assert.match(stdout, /bing/);
});

test("fallback search end-to-end prints results", async () => {
  const { stdout } = await run("node", [BIN, "opencode"], { env });
  assert.match(stdout, /Engine: /);
  assert.match(stdout, /example\.(com|org)/);
}, 30000);

test("fan-out --all prints merged results and per-engine breakdown", async () => {
  const { stdout } = await run("node", [BIN, "opencode", "--all"], { env });
  assert.match(stdout, /unique results|per-engine/);
}, 30000);

test("--test probes engines offline", async () => {
  const { stdout } = await run("node", [BIN, "--test", "--engine", "bing"], { env });
  assert.match(stdout, /Engine test/);
  assert.match(stdout, /bing: /);
}, 30000);

test("--fetch prints extracted page content", async () => {
  const { stdout } = await run("node", [BIN, "--fetch", `http://127.0.0.1:${port}/fetch-target`], { env });
  assert.match(stdout, /Fetched: /);
  assert.match(stdout, /result one|opencode/);
}, 30000);

test("--fetch without url exits nonzero with usage", async () => {
  try {
    await run("node", [BIN, "--fetch"], { env });
    assert.fail("should have exited nonzero");
  } catch (e) {
    assert.match(e.stderr ?? "", /--fetch <url>/);
  }
}, 30000);
