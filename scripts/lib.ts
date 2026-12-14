// Shared helpers. Zero dependencies; runs on Node >= 22.18 (type stripping) or Bun.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

export const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

export function ensureDir(path: string): void {
  mkdirSync(path, { recursive: true });
}

export function writeText(path: string, text: string): void {
  ensureDir(dirname(path));
  writeFileSync(path, text.endsWith("\n") ? text : `${text}\n`);
}

export function writeJsonl(path: string, rows: unknown[]): void {
  writeText(path, rows.map((row) => JSON.stringify(row)).join("\n"));
}

export function readJsonl<T>(path: string): T[] {
  if (!existsSync(path)) return [];
  return readFileSync(path, "utf8")
    .split("\n")
    .filter((line) => line.trim() !== "")
    .map((line) => JSON.parse(line) as T);
}

export function readJson<T>(path: string, fallback: T): T {
  if (!existsSync(path)) return fallback;
  return JSON.parse(readFileSync(path, "utf8")) as T;
}

/** Escape a value for use inside a Markdown table cell. */
export function mdCell(value: unknown, max = 0): string {
  let text = String(value ?? "")
    .replace(/[\r\n]+/g, " ")
    .replace(/\|/g, "\\|")
    .replace(/</g, "&lt;")
    .trim();
  if (max > 0 && text.length > max) text = `${text.slice(0, max - 1).trimEnd()}…`;
  return text;
}

export interface SeedEntry {
  id: string;
  cat: string;
  asset: string;
  name: string;
  year: number;
  authors: string[];
  title: string;
  ko: string;
  /** Optional reference hint: `arxiv:<id>`, `doi:<doi>`, or `nodoi:<book|magazine|report|wp>`. */
  ref: string;
  file: string;
  line: number;
}

/**
 * Seed files are pipe-separated, one algorithm per line:
 *   id | category | asset | name | year | authors (semicolon-separated) | title | summary (Korean) [| ref]
 * Blank lines and lines starting with `#` are ignored.
 */
export function readSeed(): SeedEntry[] {
  const dir = join(ROOT, "seed");
  const entries: SeedEntry[] = [];
  const seen = new Map<string, string>();
  const problems: string[] = [];
  for (const file of readdirSync(dir).filter((name) => name.endsWith(".psv")).sort()) {
    const lines = readFileSync(join(dir, file), "utf8").split("\n");
    lines.forEach((raw, index) => {
      const line = raw.trim();
      if (line === "" || line.startsWith("#")) return;
      const where = `${file}:${index + 1}`;
      const parts = line.split("|").map((part) => part.trim());
      if (parts.length !== 8 && parts.length !== 9) {
        problems.push(`${where}: expected 8 or 9 fields, got ${parts.length}`);
        return;
      }
      const [id, cat, asset, name, yearText, authorText, title, ko, ref = ""] = parts;
      const year = Number(yearText);
      if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) problems.push(`${where}: bad id "${id}"`);
      if (!Number.isInteger(year) || year < 1900 || year > 2100) problems.push(`${where}: bad year "${yearText}"`);
      if (seen.has(id)) problems.push(`${where}: duplicate id "${id}" (first at ${seen.get(id)})`);
      if ([cat, asset, name, authorText, title, ko].some((field) => field === "")) problems.push(`${where}: empty field`);
      if (ref !== "" && !/^(arxiv|doi|nodoi):\S+$/.test(ref)) problems.push(`${where}: bad ref "${ref}"`);
      seen.set(id, where);
      entries.push({
        id,
        cat,
        asset,
        name,
        year,
        authors: authorText.split(";").map((author) => author.trim()).filter(Boolean),
        title,
        ko,
        ref,
        file,
        line: index + 1,
      });
    });
  }
  if (problems.length > 0) {
    throw new Error(`Seed problems:\n${problems.join("\n")}`);
  }
  return entries;
}

/** Lowercase, strip accents and punctuation; used for fuzzy title/author comparison. */
export function normalize(text: string): string {
  return text
    .normalize("NFKD")
    .replace(/\p{M}+/gu, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z]+;/g, " ")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/**
 * Share of the shorter title's words found in the longer one, in [0, 1]. Catches registry records
 * that store only the main title while the seed carries "Main title: Subtitle".
 */
export function titleContainment(a: string, b: string, minTokens = 3): number {
  const ta = normalize(a).split(" ").filter(Boolean);
  const tb = normalize(b).split(" ").filter(Boolean);
  const [short, long] = ta.length <= tb.length ? [ta, tb] : [tb, ta];
  if (short.length < minTokens) return 0;
  const pool = new Map<string, number>();
  for (const token of long) pool.set(token, (pool.get(token) ?? 0) + 1);
  let found = 0;
  for (const token of short) {
    const left = pool.get(token) ?? 0;
    if (left > 0) {
      found += 1;
      pool.set(token, left - 1);
    }
  }
  return found / short.length;
}

/** Token-set similarity in [0, 1] (Dice coefficient over word multisets). */
export function titleSimilarity(a: string, b: string): number {
  const ta = normalize(a).split(" ").filter(Boolean);
  const tb = normalize(b).split(" ").filter(Boolean);
  if (ta.length === 0 || tb.length === 0) return 0;
  const counts = new Map<string, number>();
  for (const token of ta) counts.set(token, (counts.get(token) ?? 0) + 1);
  let overlap = 0;
  for (const token of tb) {
    const left = counts.get(token) ?? 0;
    if (left > 0) {
      overlap += 1;
      counts.set(token, left - 1);
    }
  }
  return (2 * overlap) / (ta.length + tb.length);
}
