// Collects the machine-readable layers of the catalog through the GitHub API (`gh` CLI, authenticated):
//   1. data/repos.jsonl            - open-source repositories found by topic search
//   2. data/engine_modules.jsonl   - strategy / model modules shipped inside open engines
//   3. data/arxiv_papers.jsonl     - this year's arXiv quantitative-finance papers (DataCite metadata)
// Only names, paths, counts and bibliographic metadata are stored; text written by others
// (repository descriptions, README or function-list wording) is used for filtering at most, never saved.
// Usage: node scripts/collect.ts [repos] [modules] [arxiv]   (no argument = all three)
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { ROOT, readJson, sleep, writeJsonl, writeText } from "./lib.ts";

const SEARCH_PAUSE_MS = 2500; // GitHub search API allows 30 requests per minute
const API_PAUSE_MS = 400;
const MIN_STARS = 300;
const YOUNG_DAYS = 365;

function ghRaw(path: string, raw = false): string {
  const args = ["api", path];
  if (raw) args.push("-H", "Accept: application/vnd.github.raw");
  return execFileSync("gh", args, { encoding: "utf8", maxBuffer: 128 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
}

function gh<T>(path: string): T {
  return JSON.parse(ghRaw(path)) as T;
}

// ---------------------------------------------------------------------------------------------
// 1. Repositories by topic
// ---------------------------------------------------------------------------------------------

const TOPICS = [
  "algorithmic-trading",
  "algo-trading",
  "quantitative-finance",
  "quantitative-trading",
  "quantitative-analysis",
  "quant",
  "backtesting",
  "backtesting-engine",
  "backtest",
  "trading-strategies",
  "trading-algorithms",
  "systematic-trading",
  "market-making",
  "market-maker",
  "statistical-arbitrage",
  "pairs-trading",
  "portfolio-optimization",
  "portfolio-management",
  "factor-investing",
  "asset-pricing",
  "options-pricing",
  "option-pricing",
  "derivatives-pricing",
  "financial-engineering",
  "quantlib",
  "high-frequency-trading",
  "hft",
  "limit-order-book",
  "orderbook",
  "technical-analysis",
  "technical-indicators",
  "financial-machine-learning",
  "stock-prediction",
  "trading-bot",
  "hedge-fund",
  "algorithmic-trading-engine",
  "trading-platform",
  "trading-systems",
  "trading-simulator",
  "trading-strategy",
  "investment-strategies",
  "quant-finance",
  "quantitative-investment",
  "quantitative-research",
  "options-trading",
];

// Topic search also surfaces crypto "bot" repositories that are frequently scams. These are dropped
// from the automatic list; the remaining list is still unvetted (see docs/methodology.md).
const EXCLUDE_PATTERN =
  /(mev|sniper|sandwich|front-?run|pump|airdrop|drainer|flash-?loan|copy-?trad|wallet-?track|volume-?bot|bundler|memecoin|pumpfun|raydium)/i;

interface SearchItem {
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
  license: { spdx_id: string | null } | null;
  created_at: string;
  pushed_at: string;
  archived: boolean;
  topics: string[];
}

interface RepoRow {
  full_name: string;
  url: string;
  stars: number;
  language: string;
  license: string;
  created: string;
  pushed: string;
  archived: boolean;
  /** Created less than YOUNG_DAYS before the snapshot; listed separately because it has no track record yet. */
  young: boolean;
  matched_topics: string[];
  topics: string[];
}

async function collectRepos(now: Date): Promise<{ rows: RepoRow[]; excluded: number; requests: number }> {
  const byName = new Map<string, RepoRow>();
  let excluded = 0;
  let requests = 0;
  for (const topic of TOPICS) {
    for (let page = 1; page <= 3; page += 1) {
      const query = encodeURIComponent(`topic:${topic} stars:>=${MIN_STARS}`);
      const result = gh<{ total_count: number; items: SearchItem[] }>(
        `search/repositories?q=${query}&sort=stars&order=desc&per_page=100&page=${page}`,
      );
      requests += 1;
      for (const item of result.items) {
        const haystack = `${item.full_name} ${item.description ?? ""} ${item.topics.join(" ")}`;
        const ageDays = (now.getTime() - Date.parse(item.created_at)) / 86_400_000;
        const keyword = haystack.match(EXCLUDE_PATTERN)?.[0];
        if (keyword) {
          excluded += 1;
          console.error(`repos: excluded ${item.full_name} stars=${item.stargazers_count} reason=keyword:${keyword}`);
          continue;
        }
        const existing = byName.get(item.full_name);
        if (existing) {
          if (!existing.matched_topics.includes(topic)) existing.matched_topics.push(topic);
          continue;
        }
        byName.set(item.full_name, {
          full_name: item.full_name,
          url: item.html_url,
          stars: item.stargazers_count,
          language: item.language ?? "",
          license: item.license?.spdx_id ?? "NONE",
          created: item.created_at.slice(0, 10),
          pushed: item.pushed_at.slice(0, 10),
          archived: item.archived,
          young: ageDays < YOUNG_DAYS,
          matched_topics: [topic],
          topics: item.topics,
        });
      }
      console.error(`repos: topic=${topic} page=${page} total=${result.total_count} kept=${byName.size}`);
      await sleep(SEARCH_PAUSE_MS);
      if (result.items.length < 100) break;
    }
  }
  const rows = [...byName.values()].sort((a, b) => b.stars - a.stars || a.full_name.localeCompare(b.full_name));
  return { rows, excluded, requests };
}

// ---------------------------------------------------------------------------------------------
// 2. Modules inside open engines
// ---------------------------------------------------------------------------------------------

interface ModuleSource {
  repo: string;
  path: string;
  kind: string;
  /** "dir" lists sub-directories, "file" lists files with one of `exts`. */
  list: "dir" | "file";
  exts?: string[];
  skip?: RegExp;
}

const MODULE_SOURCES: ModuleSource[] = [
  { repo: "QuantConnect/Lean", path: "Algorithm.Framework/Alphas", kind: "alpha-model", list: "file", exts: [".py", ".cs"] },
  { repo: "QuantConnect/Lean", path: "Algorithm.Framework/Portfolio", kind: "portfolio-model", list: "file", exts: [".py", ".cs"], skip: /^(PortfolioOptimizerPythonWrapper|ReturnsSymbolData)$/ },
  { repo: "QuantConnect/Lean", path: "Algorithm.Framework/Execution", kind: "execution-model", list: "file", exts: [".py", ".cs"] },
  { repo: "QuantConnect/Lean", path: "Algorithm.Framework/Risk", kind: "risk-model", list: "file", exts: [".py", ".cs"] },
  { repo: "QuantConnect/Tutorials", path: "04 Strategy Library", kind: "strategy-tutorial", list: "dir", skip: /^00 / },
  { repo: "microsoft/qlib", path: "examples/benchmarks", kind: "ml-model", list: "dir" },
  { repo: "hummingbot/hummingbot", path: "hummingbot/strategy", kind: "strategy", list: "dir", skip: /^__/ },
  { repo: "hummingbot/hummingbot", path: "controllers/market_making", kind: "controller", list: "file", exts: [".py"], skip: /^__/ },
  { repo: "hummingbot/hummingbot", path: "controllers/directional_trading", kind: "controller", list: "file", exts: [".py"], skip: /^__/ },
  { repo: "hummingbot/hummingbot", path: "controllers/generic", kind: "controller", list: "file", exts: [".py"], skip: /^__/ },
  { repo: "freqtrade/freqtrade-strategies", path: "user_data/strategies", kind: "strategy", list: "file", exts: [".py"] },
  { repo: "freqtrade/freqtrade-strategies", path: "user_data/strategies/berlinguyinca", kind: "strategy", list: "file", exts: [".py"] },
  { repo: "freqtrade/freqtrade-strategies", path: "user_data/strategies/futures", kind: "strategy", list: "file", exts: [".py"] },
  { repo: "pst-group/pysystemtrade", path: "systems/provided/rules", kind: "trading-rule", list: "file", exts: [".py"], skip: /^__/ },
  { repo: "QuantConnect/Lean", path: "Algorithm.Python/Alphas", kind: "alpha-example", list: "file", exts: [".py"] },
  {
    repo: "QuantConnect/Lean",
    path: "Indicators",
    kind: "indicator",
    list: "file",
    exts: [".cs"],
    // Base classes and plumbing rather than indicators.
    skip: /^(BarIndicator|CompositeIndicator|ConstantIndicator|CorrelationType|DualSymbolIndicator|FilteredIdentity|FunctionalIndicator|GreeksIndicators|Identity|Indicator|IndicatorBase.*|IndicatorBasedOptionPriceModel.*|IndicatorExtensions|IndicatorResult|IndicatorStatus|MovingAverageType.*|MultiSymbolIndicator|OptionGreekIndicator.*|OptionIndicatorBase|PythonIndicator|ResetCompositeIndicator|TimeSeriesIndicator|TradeBarIndicator|WindowIdentity|WindowIndicator|Delay)$/,
  },
  { repo: "QuantConnect/Lean", path: "Indicators/CandlestickPatterns", kind: "candlestick-pattern", list: "file", exts: [".cs"], skip: /^(CandlestickPattern|CandleSettings?|CandleSettingType|CandleEnums|CandleRangeType|CandleColor)$/ },
  { repo: "hummingbot/hummingbot", path: "scripts", kind: "script-example", list: "file", exts: [".py"], skip: /^__/ },
  { repo: "je-suis-tm/quant-trading", path: "", kind: "strategy", list: "file", exts: [".py"] },
];

/** Sources read through the git tree because the interesting files sit in nested folders. */
interface TreeSource {
  repo: string;
  pattern: RegExp;
  skip: RegExp;
  kind: (path: string) => string;
}

const TREE_SOURCES: TreeSource[] = [
  {
    repo: "lballabio/QuantLib",
    pattern: /^ql\/(pricingengines\/.+|models\/(equity|shortrate|volatility)\/.+)\.hpp$/,
    skip: /(^|\/)all\.hpp$/,
    kind: (path) => (path.startsWith("ql/pricingengines/") ? "pricing-engine" : "pricing-model"),
  },
];

/** TA-Lib publishes its function list as "CODE   Description" lines; only the code is kept. */
const TALIB = { repo: "TA-Lib/ta-lib", file: "ta_func_list.txt" };

interface ContentItem {
  type: "file" | "dir" | string;
  name: string;
  path: string;
}

interface ModuleRow {
  source: string;
  license: string;
  kind: string;
  name: string;
  path: string;
  url: string;
  languages: string[];
  note: string;
}

function encodePath(path: string): string {
  return path.split("/").map(encodeURIComponent).join("/");
}

async function collectModules(): Promise<{ rows: ModuleRow[]; missing: string[] }> {
  const rows: ModuleRow[] = [];
  const missing: string[] = [];
  const repoMeta = new Map<string, { license: string; branch: string }>();

  for (const source of MODULE_SOURCES) {
    if (!repoMeta.has(source.repo)) {
      const meta = gh<{ license: { spdx_id: string | null } | null; default_branch: string }>(`repos/${source.repo}`);
      repoMeta.set(source.repo, { license: meta.license?.spdx_id ?? "NONE", branch: meta.default_branch });
      await sleep(API_PAUSE_MS);
    }
    const { license, branch } = repoMeta.get(source.repo)!;

    let items: ContentItem[];
    try {
      const contentsPath = source.path === "" ? "" : `/${encodePath(source.path)}`;
      items = gh<ContentItem[]>(`repos/${source.repo}/contents${contentsPath}?ref=${branch}`);
    } catch {
      missing.push(`${source.repo}:${source.path}`);
      continue;
    }
    await sleep(API_PAUSE_MS);

    const grouped = new Map<string, ModuleRow>();
    for (const item of items) {
      let base = item.name;
      let language = "";
      if (source.list === "dir") {
        if (item.type !== "dir") continue;
      } else {
        if (item.type !== "file") continue;
        const ext = (source.exts ?? []).find((candidate) => item.name.endsWith(candidate));
        if (!ext) continue;
        base = item.name.slice(0, -ext.length);
        language = ext.slice(1);
      }
      if (source.skip?.test(base)) continue;
      const existing = grouped.get(base);
      if (existing) {
        if (language && !existing.languages.includes(language)) existing.languages.push(language);
        continue;
      }
      grouped.set(base, {
        source: source.repo,
        license,
        kind: source.kind,
        name: base,
        path: item.path,
        url: `https://github.com/${source.repo}/${source.list === "dir" ? "tree" : "blob"}/${branch}/${encodePath(item.path)}`,
        languages: language ? [language] : [],
        note: "",
      });
    }
    rows.push(...grouped.values());
    console.error(`modules: ${source.repo}:${source.path} -> ${grouped.size}`);
  }

  for (const source of TREE_SOURCES) {
    const meta = gh<{ license: { spdx_id: string | null } | null; default_branch: string }>(`repos/${source.repo}`);
    await sleep(API_PAUSE_MS);
    const tree = gh<{ truncated: boolean; tree: { path: string; type: string }[] }>(
      `repos/${source.repo}/git/trees/${meta.default_branch}?recursive=1`,
    );
    await sleep(API_PAUSE_MS);
    if (tree.truncated) missing.push(`${source.repo}: tree listing truncated`);
    const paths = tree.tree
      .filter((node) => node.type === "blob" && source.pattern.test(node.path) && !source.skip.test(node.path))
      .map((node) => node.path)
      .sort();
    for (const path of paths) {
      const parts = path.split("/");
      const file = parts[parts.length - 1];
      rows.push({
        source: source.repo,
        license: meta.license?.spdx_id ?? "NONE",
        kind: source.kind(path),
        name: file.replace(/\.[^.]+$/, ""),
        path,
        url: `https://github.com/${source.repo}/blob/${meta.default_branch}/${encodePath(path)}`,
        languages: [],
        note: parts.slice(1, -1).join("/"),
      });
    }
    console.error(`modules: ${source.repo}:tree -> ${paths.length}`);
  }

  {
    const meta = gh<{ license: { spdx_id: string | null } | null; default_branch: string }>(`repos/${TALIB.repo}`);
    await sleep(API_PAUSE_MS);
    const text = ghRaw(`repos/${TALIB.repo}/contents/${TALIB.file}?ref=${meta.default_branch}`, true);
    await sleep(API_PAUSE_MS);
    let count = 0;
    for (const line of text.split("\n")) {
      const match = line.match(/^(\S+)\s+(\S.*?)\s*$/);
      // "Vector ..." entries are element-wise math helpers, not indicators. The wording is read, not stored.
      if (!match || /^Vector\b/i.test(match[2])) continue;
      rows.push({
        source: TALIB.repo,
        license: meta.license?.spdx_id ?? "NONE",
        kind: "indicator-function",
        name: match[1],
        path: TALIB.file,
        url: `https://github.com/${TALIB.repo}/blob/${meta.default_branch}/${TALIB.file}`,
        languages: [],
        note: "",
      });
      count += 1;
    }
    console.error(`modules: ${TALIB.repo}:${TALIB.file} -> ${count}`);
  }
  return { rows, missing };
}

// ---------------------------------------------------------------------------------------------
// 3. This year's arXiv quantitative-finance papers (metadata from DataCite; unreviewed listing)
// ---------------------------------------------------------------------------------------------

const ARXIV_YEAR = 2026;
const ARXIV_PAUSE_MS = 1500;
const ARXIV_PAGE_SIZE = 1000;

/** Listed in the order used to file a paper that carries several of these categories. */
const ARXIV_CATEGORIES: [code: string, subject: string][] = [
  ["q-fin.TR", "Trading and Market Microstructure (q-fin.TR)"],
  ["q-fin.PM", "Portfolio Management (q-fin.PM)"],
  ["q-fin.ST", "Statistical Finance (q-fin.ST)"],
  ["q-fin.CP", "Computational Finance (q-fin.CP)"],
  ["q-fin.PR", "Pricing of Securities (q-fin.PR)"],
  ["q-fin.RM", "Risk Management (q-fin.RM)"],
  ["q-fin.MF", "Mathematical Finance (q-fin.MF)"],
];

/** Title phrases that catch trading papers filed only under computer-science categories. */
const ARXIV_TITLE_PHRASES = [
  "alpha mining",
  "alpha factor",
  "alpha discovery",
  "quantitative trading",
  "quantitative investment",
  "algorithmic trading",
  "trading agent",
  "trading agents",
  "financial trading",
  "stock trading",
  "portfolio optimization",
  "portfolio management",
  "market making",
  "limit order book",
  "optimal execution",
  "stock prediction",
  "stock return prediction",
  "statistical arbitrage",
  "pairs trading",
  "option pricing",
  "deep hedging",
  "return prediction",
  "asset pricing",
  "factor mining",
  "factor investing",
  "factor zoo",
  "quantitative research",
  "quant researcher",
  "trading strategy",
  "trading strategies",
  "market microstructure",
  "order book",
  "volatility forecasting",
  "cryptocurrency trading",
];

/** Phrase matches that are not about markets ("out-of-stock prediction" in retail vision papers). */
const ARXIV_TITLE_EXCLUDE = /out-of-stock/i;

interface ArxivRow {
  arxiv_id: string;
  doi: string;
  title: string;
  authors: string[];
  author_count: number;
  submitted: string;
  categories: string[];
  /** Category page the paper is filed under: the first match in ARXIV_CATEGORIES, or "keyword". */
  bucket: string;
}

async function dataciteQuery(query: string, onRow: (attributes: any) => void): Promise<number> {
  let page = 1;
  let requests = 0;
  for (;;) {
    const params = new URLSearchParams({
      "client-id": "arxiv.content",
      query,
      "page[size]": String(ARXIV_PAGE_SIZE),
      "page[number]": String(page),
      "fields[dois]": "doi,titles,creators,dates,subjects,publicationYear",
    });
    const response = await fetch(`https://api.datacite.org/dois?${params.toString()}`, {
      headers: { "User-Agent": "quant-algo-catalog/0.1 (metadata listing)", Accept: "application/json" },
    });
    requests += 1;
    if (!response.ok) throw new Error(`api.datacite.org answered HTTP ${response.status}; stopping`);
    const body: any = await response.json();
    for (const item of body.data ?? []) onRow(item.attributes);
    await sleep(ARXIV_PAUSE_MS);
    const totalPages = Number(body.meta?.totalPages ?? 1);
    if (page >= totalPages || (body.data ?? []).length === 0) break;
    page += 1;
  }
  return requests;
}

async function collectArxiv(): Promise<{ rows: ArxivRow[]; requests: number }> {
  const byId = new Map<string, ArxivRow>();
  let requests = 0;
  const add = (attributes: any): void => {
    const doi = String(attributes.doi ?? "");
    const match = doi.match(/^10\.48550\/arxiv\.(.+)$/i);
    if (!match) return;
    if (byId.has(match[1])) return;
    if (ARXIV_TITLE_EXCLUDE.test(String(attributes.titles?.[0]?.title ?? ""))) return;
    const categories: string[] = (attributes.subjects ?? [])
      .filter((subject: any) => subject.subjectScheme === "arXiv")
      .map((subject: any) => String(subject.subject).match(/\(([^()]+)\)\s*$/)?.[1] ?? "")
      .filter(Boolean);
    const submitted = (attributes.dates ?? [])
      .filter((date: any) => date.dateType === "Submitted")
      .map((date: any) => String(date.date).slice(0, 10))
      .sort()[0];
    const creators: string[] = (attributes.creators ?? []).map((creator: any) => String(creator.familyName ?? creator.name ?? "")).filter(Boolean);
    const bucket = ARXIV_CATEGORIES.find(([code]) => categories.includes(code))?.[0] ?? "keyword";
    byId.set(match[1], {
      arxiv_id: match[1],
      doi: `10.48550/arXiv.${match[1]}`,
      title: String(attributes.titles?.[0]?.title ?? "").replace(/\s+/g, " ").trim(),
      authors: creators.slice(0, 8),
      author_count: creators.length,
      submitted: submitted ?? `${attributes.publicationYear ?? ""}`,
      categories,
      bucket,
    });
  };
  for (const [code, subject] of ARXIV_CATEGORIES) {
    requests += await dataciteQuery(`subjects.subject:"${subject}" AND publicationYear:${ARXIV_YEAR}`, add);
    console.error(`arxiv: ${code} -> total so far ${byId.size}`);
  }
  const phrases = ARXIV_TITLE_PHRASES.map((phrase) => `"${phrase}"`).join(" OR ");
  requests += await dataciteQuery(`titles.title:(${phrases}) AND publicationYear:${ARXIV_YEAR}`, add);
  console.error(`arxiv: title phrases -> total so far ${byId.size}`);
  const rows = [...byId.values()].sort((a, b) => b.submitted.localeCompare(a.submitted) || a.arxiv_id.localeCompare(b.arxiv_id));
  return { rows, requests };
}

// ---------------------------------------------------------------------------------------------

const wanted = process.argv.slice(2);
const want = (name: string): boolean => wanted.length === 0 || wanted.includes(name);
const now = new Date();
const snapshotPath = join(ROOT, "data", "snapshot.json");
const snapshot = readJson<Record<string, unknown>>(snapshotPath, {});

if (want("repos")) {
  const { rows, excluded, requests } = await collectRepos(now);
  writeJsonl(join(ROOT, "data", "repos.jsonl"), rows);
  snapshot.repos = {
    collected_at: now.toISOString(),
    topics: TOPICS,
    min_stars: MIN_STARS,
    young_days: YOUNG_DAYS,
    kept: rows.length,
    young: rows.filter((row) => row.young).length,
    excluded_by_keyword: excluded,
    search_requests: requests,
  };
}

if (want("modules")) {
  const { rows, missing } = await collectModules();
  writeJsonl(join(ROOT, "data", "engine_modules.jsonl"), rows);
  snapshot.engine_modules = { collected_at: now.toISOString(), kept: rows.length, missing_paths: missing };
}

if (want("arxiv")) {
  const { rows, requests } = await collectArxiv();
  writeJsonl(join(ROOT, "data", "arxiv_papers.jsonl"), rows);
  snapshot.arxiv = {
    collected_at: now.toISOString(),
    source: "https://api.datacite.org (client arxiv.content)",
    year: ARXIV_YEAR,
    categories: ARXIV_CATEGORIES.map(([code]) => code),
    title_phrases: ARXIV_TITLE_PHRASES,
    kept: rows.length,
    requests,
  };
}

writeText(snapshotPath, JSON.stringify(snapshot, null, 2));
console.error("collect: done");
