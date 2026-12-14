// Checks every seed citation against a bibliographic registry and caches the result.
//   ref "arxiv:<id>"   -> DataCite (DOI 10.48550/arXiv.<id>): title, creators, year, abstract
//   ref "doi:<doi>"    -> Crossref works/<doi>
//   ref "nodoi:<kind>" -> no lookup; recorded as not machine-verifiable
//   no ref             -> Crossref bibliographic search (title + author family names), candidates scored
// Results live in data/cache/citations.json keyed by entry id; an entry is re-queried only when its
// title, authors, year or ref change. One request at a time, spaced out; a rate-limit or server
// error aborts the whole run (no retries) so the cache keeps what was already confirmed.
// Usage: node scripts/verify-citations.ts [--only id1,id2] [--force] [--retry-unmatched]
import { join } from "node:path";
import { ROOT, type SeedEntry, normalize, readJson, readSeed, sleep, titleContainment, titleSimilarity, writeText } from "./lib.ts";

const PAUSE_MS = 1200;
const USER_AGENT = "quant-algo-catalog/0.1 (citation check)";
const TITLE_THRESHOLD = 0.82;

export interface CitationRecord {
  id: string;
  fingerprint: string;
  source: "crossref" | "datacite" | "none";
  /** verified | verified-year-differs | working-paper | title-mismatch | unmatched | not-found | not-checked */
  status: string;
  doi: string;
  title: string;
  authors: string[];
  year: number | null;
  venue: string;
  type: string;
  similarity: number;
  abstract: string;
  checked_at: string;
}

const cachePath = join(ROOT, "data", "cache", "citations.json");
const cache = readJson<Record<string, CitationRecord>>(cachePath, {});

function fingerprint(entry: SeedEntry): string {
  return [entry.title, entry.authors.join(";"), entry.year, entry.ref].join("|");
}

// Abstracts are kept for local reading only (git-ignored); the committed cache holds bibliographic fields.
const abstractsPath = join(ROOT, "data", "cache", "abstracts.local.json");

function saveCache(): void {
  const abstracts = readJson<Record<string, string>>(abstractsPath, {});
  const entries = Object.entries(cache)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([id, record]): [string, CitationRecord] => {
      if (record.abstract !== "") abstracts[id] = record.abstract;
      return [id, { ...record, abstract: "" }];
    });
  writeText(cachePath, JSON.stringify(Object.fromEntries(entries), null, 1));
  writeText(abstractsPath, JSON.stringify(Object.fromEntries(Object.entries(abstracts).sort(([a], [b]) => a.localeCompare(b))), null, 1));
}

class AbortRun extends Error {}

async function getJson(url: string): Promise<{ status: number; body: any }> {
  const response = await fetch(url, { headers: { "User-Agent": USER_AGENT, Accept: "application/json" } });
  if (response.status === 404) return { status: 404, body: null };
  if (!response.ok) throw new AbortRun(`${new URL(url).host} answered HTTP ${response.status}; stopping`);
  return { status: response.status, body: await response.json() };
}

interface CrossrefItem {
  DOI: string;
  title?: string[];
  subtitle?: string[];
  author?: { family?: string; name?: string }[];
  issued?: { "date-parts"?: number[][] };
  "published-print"?: { "date-parts"?: number[][] };
  "container-title"?: string[];
  type?: string;
}

function crossrefYear(item: CrossrefItem): number | null {
  return item["published-print"]?.["date-parts"]?.[0]?.[0] ?? item.issued?.["date-parts"]?.[0]?.[0] ?? null;
}

// SSRN registers its preprints as journal articles in "SSRN Electronic Journal"; they are working-paper copies.
function isSsrnCopy(item: CrossrefItem): boolean {
  return /^10\.2139\/ssrn\./i.test(item.DOI) || /^SSRN\b/i.test(item["container-title"]?.[0] ?? "");
}

function typeRank(item: CrossrefItem): number {
  if (isSsrnCopy(item)) return 1;
  const type = item.type;
  if (type === "journal-article") return 3;
  if (type === "proceedings-article") return 2.5;
  if (type === "book-chapter" || type === "book" || type === "monograph" || type === "reference-entry") return 2;
  return 1; // posted-content, report, dataset, ... (working-paper versions)
}

function authorHits(seedAuthors: string[], found: string[]): number {
  const foundNorm = found.map(normalize).filter(Boolean);
  return seedAuthors
    .map(normalize)
    .filter((seed) => seed !== "" && foundNorm.some((candidate) => candidate.includes(seed) || seed.includes(candidate))).length;
}

function crossrefTitleSimilarity(seedTitle: string, item: CrossrefItem): number {
  const title = item.title?.[0] ?? "";
  const withSubtitle = item.subtitle?.[0] ? `${title}: ${item.subtitle[0]}` : title;
  return Math.max(titleSimilarity(seedTitle, title), titleSimilarity(seedTitle, withSubtitle));
}

function fromCrossref(entry: SeedEntry, item: CrossrefItem, status: string, similarity: number): CitationRecord {
  return {
    id: entry.id,
    fingerprint: fingerprint(entry),
    source: "crossref",
    status,
    doi: item.DOI,
    title: (item.subtitle?.[0] ? `${item.title?.[0] ?? ""}: ${item.subtitle[0]}` : (item.title?.[0] ?? "")).replace(/\s+/g, " ").trim(),
    authors: (item.author ?? []).map((author) => author.family ?? author.name ?? "").filter(Boolean),
    year: crossrefYear(item),
    venue: item["container-title"]?.[0] ?? "",
    type: item.type ?? "",
    similarity: Number(similarity.toFixed(3)),
    abstract: "",
    checked_at: new Date().toISOString(),
  };
}

function blank(entry: SeedEntry, source: CitationRecord["source"], status: string): CitationRecord {
  return {
    id: entry.id,
    fingerprint: fingerprint(entry),
    source,
    status,
    doi: "",
    title: "",
    authors: [],
    year: null,
    venue: "",
    type: "",
    similarity: 0,
    abstract: "",
    checked_at: new Date().toISOString(),
  };
}

async function searchCrossref(entry: SeedEntry, withYear = false): Promise<CitationRecord> {
  // The retry form adds the year, which helps Crossref rank old journal articles above later namesakes.
  const query = withYear ? `${entry.authors.join(" ")} ${entry.year} ${entry.title}` : `${entry.title} ${entry.authors.join(" ")}`;
  const params = new URLSearchParams({
    "query.bibliographic": query,
    rows: withYear ? "12" : "8",
    select: "DOI,title,subtitle,author,issued,published-print,container-title,type",
  });
  const { body } = await getJson(`https://api.crossref.org/works?${params.toString()}`);
  const items: CrossrefItem[] = body?.message?.items ?? [];
  const candidates = items
    .map((item) => ({
      item,
      similarity: crossrefTitleSimilarity(entry.title, item),
      containment: titleContainment(entry.title, item.title?.[0] ?? ""),
      hits: authorHits(entry.authors, (item.author ?? []).map((author) => author.family ?? author.name ?? "")),
      yearDiff: Math.abs((crossrefYear(item) ?? 0) - entry.year),
      rank: typeRank(item),
    }))
    .filter(
      (candidate) =>
        (candidate.similarity >= TITLE_THRESHOLD && candidate.hits >= 1) ||
        // Registry record without the subtitle: every word of the shorter title matches, all authors match, same year.
        (candidate.containment >= 0.95 && candidate.hits === entry.authors.length && candidate.yearDiff <= 1),
    );
  if (candidates.length === 0) {
    const record = blank(entry, "crossref", "unmatched");
    const first = items[0];
    if (first) {
      // Keep the top hit for manual review.
      record.title = first.title?.[0] ?? "";
      record.doi = first.DOI;
      record.year = crossrefYear(first);
      record.venue = first["container-title"]?.[0] ?? "";
      record.type = first.type ?? "";
      record.authors = (first.author ?? []).map((author) => author.family ?? author.name ?? "").filter(Boolean);
      record.similarity = Number(crossrefTitleSimilarity(entry.title, first).toFixed(3));
    }
    return record;
  }
  candidates.sort(
    (a, b) =>
      Number(b.rank >= 2) - Number(a.rank >= 2) || a.yearDiff - b.yearDiff || b.rank - a.rank || b.similarity - a.similarity,
  );
  const best = candidates[0];
  const status = best.rank < 2 ? "working-paper" : best.yearDiff <= 1 ? "verified" : "verified-year-differs";
  return fromCrossref(entry, best.item, status, best.similarity);
}

async function lookupCrossrefDoi(entry: SeedEntry, doi: string): Promise<CitationRecord> {
  const { status, body } = await getJson(`https://api.crossref.org/works/${encodeURIComponent(doi)}`);
  if (status === 404 || !body?.message) return blank(entry, "crossref", "not-found");
  const item = body.message as CrossrefItem;
  const similarity = crossrefTitleSimilarity(entry.title, item);
  const containment = titleContainment(entry.title, item.title?.[0] ?? "", 1);
  const hits = authorHits(entry.authors, (item.author ?? []).map((author) => author.family ?? author.name ?? ""));
  const yearDiff = Math.abs((crossrefYear(item) ?? 0) - entry.year);
  // A pinned DOI is accepted on a title match, or on a truncated registry title when every author and the year agree.
  const accepted = similarity >= TITLE_THRESHOLD || (containment >= 0.95 && hits === entry.authors.length && yearDiff <= 1);
  const verdict = !accepted ? "title-mismatch" : isSsrnCopy(item) ? "working-paper" : yearDiff > 1 ? "verified-year-differs" : "verified";
  return fromCrossref(entry, item, verdict, similarity);
}

async function lookupArxiv(entry: SeedEntry, arxivId: string): Promise<CitationRecord> {
  const doi = `10.48550/arxiv.${arxivId.toLowerCase()}`;
  const { status, body } = await getJson(`https://api.datacite.org/dois/${encodeURIComponent(doi)}`);
  if (status === 404 || !body?.data?.attributes) return blank(entry, "datacite", "not-found");
  const attributes = body.data.attributes;
  const title = String(attributes.titles?.[0]?.title ?? "").replace(/\s+/g, " ").trim();
  const similarity = titleSimilarity(entry.title, title);
  const abstract = String(
    (attributes.descriptions ?? []).find((description: any) => description.descriptionType === "Abstract")?.description ?? "",
  )
    .replace(/\s+/g, " ")
    .trim();
  return {
    id: entry.id,
    fingerprint: fingerprint(entry),
    source: "datacite",
    status: similarity >= TITLE_THRESHOLD ? "verified" : "title-mismatch",
    doi: `10.48550/arXiv.${arxivId}`,
    title,
    authors: (attributes.creators ?? []).map((creator: any) => String(creator.familyName ?? creator.name ?? "")).filter(Boolean),
    year: Number(attributes.publicationYear) || null,
    venue: "arXiv",
    type: "preprint",
    similarity: Number(similarity.toFixed(3)),
    abstract,
    checked_at: new Date().toISOString(),
  };
}

// ---------------------------------------------------------------------------------------------

const args = process.argv.slice(2);
const force = args.includes("--force");
const onlyIndex = args.indexOf("--only");
const only = onlyIndex >= 0 ? new Set(args[onlyIndex + 1].split(",")) : null;

const seed = readSeed();
const seedIds = new Set(seed.map((entry) => entry.id));
for (const id of Object.keys(cache)) if (!seedIds.has(id)) delete cache[id];

const retryUnmatched = args.includes("--retry-unmatched");
const todo = seed.filter((entry) => {
  if (only && !only.has(entry.id)) return false;
  if (retryUnmatched && cache[entry.id]?.status === "unmatched" && cache[entry.id]?.source === "crossref") return true;
  return force || cache[entry.id]?.fingerprint !== fingerprint(entry);
});
console.error(`verify: ${seed.length} seed entries, ${todo.length} to check`);

let done = 0;
try {
  for (const entry of todo) {
    let record: CitationRecord;
    if (entry.ref.startsWith("nodoi:")) {
      record = blank(entry, "none", "not-checked");
      record.type = entry.ref.slice("nodoi:".length);
    } else {
      if (entry.ref.startsWith("arxiv:")) record = await lookupArxiv(entry, entry.ref.slice("arxiv:".length));
      else if (entry.ref.startsWith("doi:")) record = await lookupCrossrefDoi(entry, entry.ref.slice("doi:".length));
      else {
        record = await searchCrossref(entry, retryUnmatched);
        if (record.status === "unmatched" && !retryUnmatched) {
          await sleep(PAUSE_MS);
          const second = await searchCrossref(entry, true);
          if (second.status !== "unmatched") record = second;
        }
      }
      await sleep(PAUSE_MS);
    }
    cache[entry.id] = record;
    done += 1;
    if (done % 25 === 0) {
      saveCache();
      console.error(`verify: ${done}/${todo.length}`);
    }
  }
} catch (error) {
  saveCache();
  if (error instanceof AbortRun) {
    console.error(`verify: ABORTED after ${done}/${todo.length}: ${error.message}`);
    process.exit(2);
  }
  throw error;
}
saveCache();

const counts = new Map<string, number>();
for (const entry of seed) {
  const status = cache[entry.id]?.status ?? "missing";
  counts.set(status, (counts.get(status) ?? 0) + 1);
}
console.log([...counts.entries()].sort().map(([status, count]) => `${status}=${count}`).join(" "));
for (const entry of seed) {
  const record = cache[entry.id];
  if (!record || ["verified", "not-checked"].includes(record.status)) continue;
  console.log(
    [record.status, entry.id, `seed=${entry.year} "${entry.title}"`, `found=${record.year ?? "-"} "${record.title}" [${record.type}] ${record.venue} sim=${record.similarity} doi=${record.doi}`].join("\t"),
  );
}
