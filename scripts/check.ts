// Structural checks on the built catalog. Exits non-zero when something is inconsistent.
// Usage: node scripts/check.ts
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { ROOT, readJson, readJsonl, readSeed } from "./lib.ts";

const problems: string[] = [];
const notes: string[] = [];

// 1. Every seed entry has a citation record and a built row.
const seed = readSeed();
const citations = readJson<Record<string, { status: string; fingerprint: string }>>(join(ROOT, "data", "cache", "citations.json"), {});
const built = readJsonl<{ id: string; reference: { status: string; doi: string; url: string } }>(join(ROOT, "data", "algorithms.jsonl"));
const builtIds = new Set(built.map((row) => row.id));
for (const entry of seed) {
  if (!citations[entry.id]) problems.push(`no citation record: ${entry.id}`);
  if (!builtIds.has(entry.id)) problems.push(`not in data/algorithms.jsonl: ${entry.id}`);
}
if (built.length !== seed.length) problems.push(`algorithms.jsonl has ${built.length} rows, seed has ${seed.length}`);

// 2. A DOI is unique unless two entries deliberately cite the same work.
const byDoi = new Map<string, string[]>();
for (const row of built) {
  if (!row.reference.doi) continue;
  const key = row.reference.doi.toLowerCase();
  byDoi.set(key, [...(byDoi.get(key) ?? []), row.id]);
}
for (const [doi, ids] of byDoi) if (ids.length > 1) notes.push(`same DOI ${doi}: ${ids.join(", ")}`);

// 3. JSON Lines files parse and have the expected keys.
const expectations: [file: string, keys: string[]][] = [
  ["data/algorithms.jsonl", ["id", "category", "asset", "name", "summary_ko", "reference"]],
  ["data/engine_modules.jsonl", ["source", "license", "kind", "name", "path", "url"]],
  ["data/repos.jsonl", ["full_name", "url", "stars", "license", "created", "pushed", "archived", "young"]],
  ["data/data_sources.jsonl", ["id", "group", "name", "access", "url", "summary_ko"]],
  ["data/arxiv_papers.jsonl", ["arxiv_id", "doi", "title", "authors", "submitted", "categories", "bucket"]],
];
for (const [file, keys] of expectations) {
  const path = join(ROOT, file);
  if (!existsSync(path)) {
    problems.push(`missing ${file}`);
    continue;
  }
  const rows = readJsonl<Record<string, unknown>>(path);
  if (rows.length === 0) problems.push(`${file} is empty`);
  rows.forEach((row, index) => {
    for (const key of keys) if (!(key in row)) problems.push(`${file}:${index + 1} lacks "${key}"`);
  });
}

// 3b. Text written by others is not published: no repository descriptions, no copied module wording.
readJsonl<Record<string, unknown>>(join(ROOT, "data", "repos.jsonl")).forEach((row, index) => {
  if ("description" in row) problems.push(`data/repos.jsonl:${index + 1} carries a third-party description`);
});
readJsonl<{ source: string; note: string }>(join(ROOT, "data", "engine_modules.jsonl")).forEach((row, index) => {
  if (row.note !== "" && row.source !== "lballabio/QuantLib") problems.push(`data/engine_modules.jsonl:${index + 1} carries third-party wording`);
});
if (existsSync(join(ROOT, "data", "third_party"))) problems.push("data/third_party/ should not exist in the public catalog");

// 4. Relative links in Markdown point at files that exist.
function markdownFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (name === "node_modules" || name === ".git") return [];
    if (statSync(path).isDirectory()) return markdownFiles(path);
    return name.endsWith(".md") ? [path] : [];
  });
}
for (const file of markdownFiles(ROOT)) {
  const text = readFileSync(file, "utf8");
  for (const match of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    const target = match[1];
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    const path = join(dirname(file), decodeURIComponent(target.split("#")[0]));
    if (!existsSync(path)) problems.push(`${relative(ROOT, file)}: broken link ${target}`);
  }
  // A table row must have as many cells as its header.
  const lines = text.split("\n");
  for (let i = 0; i + 1 < lines.length; i += 1) {
    if (!/^\|.*\|$/.test(lines[i]) || !/^\|[\s:|-]+\|$/.test(lines[i + 1])) continue;
    const width = lines[i].replace(/\\\|/g, "").split("|").length;
    for (let j = i + 2; j < lines.length && lines[j].startsWith("|"); j += 1) {
      const cells = lines[j].replace(/\\\|/g, "").split("|").length;
      if (cells !== width) problems.push(`${relative(ROOT, file)}:${j + 1}: table row has ${cells - 2} cells, header has ${width - 2}`);
    }
  }
}

// 5. README statistics block is filled in.
const readme = readFileSync(join(ROOT, "README.md"), "utf8");
if (/<!-- stats:start -->\s*<!-- stats:end -->/.test(readme)) problems.push("README.md: statistics block is empty (run scripts/build.ts)");

const statusCounts = new Map<string, number>();
for (const row of built) statusCounts.set(row.reference.status, (statusCounts.get(row.reference.status) ?? 0) + 1);
console.log(`seed=${seed.length} built=${built.length} ${[...statusCounts.entries()].sort().map(([status, count]) => `${status}=${count}`).join(" ")}`);
for (const note of notes) console.log(`note: ${note}`);
if (problems.length > 0) {
  console.error(problems.join("\n"));
  console.error(`check: ${problems.length} problem(s)`);
  process.exit(1);
}
console.log("check: ok");
