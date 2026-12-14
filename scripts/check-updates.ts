// Looks up editorial updates (retraction, withdrawal, correction, erratum, expression of concern)
// that Crossref records for the confirmed DOIs, in batches, and caches them in data/cache/updates.json.
// arXiv identifiers are not covered: Crossref does not carry arXiv withdrawals.
// Usage: node scripts/check-updates.ts
import { join } from "node:path";
import { ROOT, readJson, sleep, writeText } from "./lib.ts";
import type { CitationRecord } from "./verify-citations.ts";

const PAUSE_MS = 1500;
const BATCH = 30;
const USER_AGENT = "quant-algo-catalog/0.1 (update check)";

export interface UpdateNotice {
  type: string;
  label: string;
  notice_doi: string;
  date: string;
  source: string;
}

const citations = readJson<Record<string, CitationRecord>>(join(ROOT, "data", "cache", "citations.json"), {});
const dois = [
  ...new Set(
    Object.values(citations)
      .filter((record) => record.source === "crossref" && record.doi !== "" && ["verified", "verified-year-differs", "working-paper"].includes(record.status))
      .map((record) => record.doi.toLowerCase()),
  ),
].sort();

const result: Record<string, UpdateNotice[]> = {};
let seen = 0;
for (let start = 0; start < dois.length; start += BATCH) {
  const batch = dois.slice(start, start + BATCH);
  const params = new URLSearchParams({ filter: batch.map((doi) => `doi:${doi}`).join(","), rows: String(BATCH) });
  const response = await fetch(`https://api.crossref.org/works?${params.toString()}`, {
    headers: { "User-Agent": USER_AGENT, Accept: "application/json" },
  });
  if (!response.ok) {
    console.error(`updates: api.crossref.org answered HTTP ${response.status}; stopping after ${seen} of ${dois.length}`);
    process.exit(2);
  }
  const body: any = await response.json();
  for (const item of body.message?.items ?? []) {
    seen += 1;
    const notices: UpdateNotice[] = (item["updated-by"] ?? []).map((update: any) => ({
      type: String(update.type ?? ""),
      label: String(update.label ?? ""),
      notice_doi: String(update.DOI ?? ""),
      date: (update.updated?.["date-parts"]?.[0] ?? []).join("-"),
      source: String(update.source ?? ""),
    }));
    if (notices.length > 0) result[String(item.DOI).toLowerCase()] = notices;
  }
  console.error(`updates: ${Math.min(start + BATCH, dois.length)}/${dois.length}`);
  await sleep(PAUSE_MS);
}

writeText(
  join(ROOT, "data", "cache", "updates.json"),
  JSON.stringify({ checked_at: new Date().toISOString(), dois_requested: dois.length, dois_returned: seen, notices: Object.fromEntries(Object.entries(result).sort()) }, null, 1),
);
const byType = new Map<string, number>();
for (const notices of Object.values(result)) for (const notice of notices) byType.set(notice.type, (byType.get(notice.type) ?? 0) + 1);
console.log(`requested=${dois.length} returned=${seen} with_notices=${Object.keys(result).length} ${[...byType.entries()].map(([type, count]) => `${type}=${count}`).join(" ")}`);
