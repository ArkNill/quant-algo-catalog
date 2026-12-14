// Checks that each data-source URL answers, one request per URL, and caches the HTTP status in
// data/cache/links.json. A refusal (401/403/429) is recorded as-is and never retried.
// Usage: node scripts/check-links.ts [--force]
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT, readJson, sleep, writeText } from "./lib.ts";

const PAUSE_MS = 1500;
const TIMEOUT_MS = 20_000;
const cachePath = join(ROOT, "data", "cache", "links.json");
const cache = readJson<Record<string, { status: number | null; checked_at: string; note: string }>>(cachePath, {});
const force = process.argv.includes("--force");

const urls = readFileSync(join(ROOT, "seed", "extra", "data-sources.psv"), "utf8")
  .split("\n")
  .map((line) => line.trim())
  .filter((line) => line !== "" && !line.startsWith("#"))
  .map((line) => line.split("|")[4].trim());

for (const url of urls) {
  if (!force && cache[url]) continue;
  let status: number | null = null;
  let note = "";
  try {
    const response = await fetch(url, {
      method: "GET",
      redirect: "follow",
      headers: { "User-Agent": "quant-algo-catalog/0.1 (link check)", Accept: "text/html,*/*" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    status = response.status;
    await response.body?.cancel();
  } catch (error) {
    note = error instanceof Error ? error.name : "error";
  }
  cache[url] = { status, checked_at: new Date().toISOString(), note };
  console.error(`links: ${status ?? note} ${url}`);
  await sleep(PAUSE_MS);
}

for (const url of Object.keys(cache)) if (!urls.includes(url)) delete cache[url];
writeText(cachePath, JSON.stringify(Object.fromEntries(Object.entries(cache).sort(([a], [b]) => a.localeCompare(b))), null, 1));
const summary = new Map<string, number>();
for (const url of urls) {
  const key = String(cache[url].status ?? cache[url].note);
  summary.set(key, (summary.get(key) ?? 0) + 1);
}
console.log([...summary.entries()].sort().map(([status, count]) => `${status}=${count}`).join(" "));
