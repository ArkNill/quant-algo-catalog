// Builds the published views from the seed, the citation cache and the collected layers:
//   data/algorithms.jsonl, data/data_sources.jsonl, data/stats.json,
//   docs/algorithms/*.md, docs/engine-modules.md, docs/repos.md,
//   docs/data-sources.md, and the statistics block inside README.md.
// Usage: node scripts/build.ts
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT, mdCell, normalize, readJson, readJsonl, readSeed, writeJsonl, writeText } from "./lib.ts";
import type { CitationRecord } from "./verify-citations.ts";

// ---------------------------------------------------------------------------------------------
// Vocabulary
// ---------------------------------------------------------------------------------------------

const CATEGORIES: [id: string, label: string, blurb: string][] = [
  ["trend", "추세·모멘텀", "과거 수익률의 방향이 이어진다는 데 거는 전략"],
  ["reversal", "평균회귀·통계적 차익", "벌어진 가격 관계가 되돌아온다는 데 거는 전략"],
  ["equity-factor", "주식 팩터·팩터 모형", "종목 특성으로 기대수익을 설명하는 모형과 대표 팩터"],
  ["event", "이벤트·정보 확산", "공시·지수 편입·내부자 거래 같은 사건과 정보의 느린 반영을 이용하는 전략"],
  ["macro", "캐리·매크로·계절성", "금리 차, 거시 예측 변수, 달력 효과"],
  ["volatility", "변동성·옵션 전략", "변동성 위험 프리미엄과 옵션 시장에서 나오는 신호"],
  ["pricing", "파생상품 가격결정·헤지", "옵션·금리·신용 파생상품의 가격 모형과 헤지 기법"],
  ["portfolio", "포트폴리오 구성·자금 관리", "신호를 비중으로 바꾸는 방법"],
  ["risk", "위험·변동성·시계열 모형", "변동성 추정, 위험 측정, 시계열 검정"],
  ["execution", "집행·시장 충격", "주문을 나눠 체결하는 방법과 충격 모형"],
  ["microstructure", "시장조성·미시구조·고빈도", "호가 제시, 주문 흐름 신호, 호가창 모형"],
  ["credit-rates", "채권·신용·금리 상대가치", "채권과 신용 시장의 차익·팩터 전략"],
  ["commodity", "원자재", "원자재 선물의 프리미엄과 가격 모형"],
  ["crypto", "암호화폐·탈중앙 금융", "암호화폐 팩터, 거래소 간 차익, 자동 시장조성자"],
  ["ml", "기계학습·강화학습", "수익률 예측과 매매에 쓰이는 학습 모형"],
  ["text-llm", "텍스트·대체 데이터·언어 모형 에이전트", "문서·뉴스·대체 데이터 신호와 언어 모형 기반 연구 자동화"],
  ["validation", "백테스트 검증·재현성", "과최적화 통계, 재현 연구, 차익거래의 한계"],
  ["technical", "기술적 매매 규칙", "이동평균·돌파 같은 규칙과 그 학술 검정"],
];

const ASSET_LABEL: Record<string, string> = {
  equity: "주식",
  futures: "선물",
  fx: "외환",
  rates: "금리",
  credit: "신용",
  commodity: "원자재",
  options: "옵션",
  crypto: "암호화폐",
  multi: "여러 자산",
  any: "공통",
};

const STATUS_LABEL: Record<string, string> = {
  verified: "확인",
  "verified-year-differs": "확인(연도 다름)",
  "working-paper": "작업 논문 판 확인",
  "title-mismatch": "제목 불일치",
  unmatched: "미확인",
  "not-found": "미확인",
  "not-checked": "대조 안 함",
  missing: "대조 전",
};

const NODOI_LABEL: Record<string, string> = {
  book: "책",
  magazine: "잡지 기고",
  report: "기술 문서",
  wp: "작업 논문",
  journal: "학술지 논문, 등록 번호 없음",
};

const ACCESS_LABEL: Record<string, string> = {
  free: "무료",
  "free-signup": "무료(가입)",
  freemium: "일부 무료",
  paid: "유료",
  institutional: "기관 구독",
};

const SOURCE_GROUP_LABEL: Record<string, string> = {
  "factor-returns": "팩터 수익률",
  macro: "거시·금리",
  positioning: "포지션",
  filings: "공시",
  volatility: "변동성·옵션 지수",
  benchmarks: "전략 지수",
  prices: "가격",
  crypto: "암호화폐",
  tick: "틱·호가창",
  institutional: "기관 구독 자료",
  ml: "기계학습용 자료",
  competitions: "대회 자료",
  literature: "논문 저장소",
  catalogs: "다른 목록",
};

// ---------------------------------------------------------------------------------------------
// 1. Curated algorithms
// ---------------------------------------------------------------------------------------------

interface AlgorithmRow {
  id: string;
  category: string;
  asset: string;
  name: string;
  summary_ko: string;
  reference: {
    authors: string[];
    year: number;
    title: string;
    venue: string;
    doi: string;
    url: string;
    /** Registry used for the bibliographic check: crossref | datacite | none. */
    checked_with: string;
    status: string;
    kind: string;
    /** Editorial notices Crossref records against this DOI (retraction, correction, ...). */
    notices: { type: string; date: string; notice_doi: string }[];
  };
}

const NOTICE_LABEL: Record<string, string> = {
  retraction: "철회 공지 있음",
  partial_retraction: "부분 철회 공지 있음",
  withdrawal: "철회 공지 있음",
  removal: "삭제 공지 있음",
  expression_of_concern: "우려 표명 있음",
  correction: "정정 공지 있음",
  erratum: "정정 공지 있음",
  corrigendum: "정정 공지 있음",
  addendum: "추가 공지 있음",
  clarification: "해명 공지 있음",
};

function cleanText(text: string): string {
  return text
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

/** Older registry records store family names in capitals ("JEGADEESH"); show them in normal case. */
function fixNameCase(name: string): string {
  if (name.length <= 2 || name !== name.toUpperCase()) return name;
  return name.toLowerCase().replace(/(^|[\s-])\p{L}/gu, (match) => match.toUpperCase());
}

/**
 * Author names to display. The seed list is the curated one; the registry list supplies the proper
 * spelling (diacritics) where the two agree. Registry records are sometimes incomplete or misspelt,
 * so a name is taken from the registry only when it is the same name as the seed's at that position.
 */
function displayAuthors(seedAuthors: string[], registryAuthors: string[]): string[] {
  if (seedAuthors.length === 0) return registryAuthors.map(fixNameCase);
  if (registryAuthors.length !== seedAuthors.length) return seedAuthors;
  return seedAuthors.map((seedName, index) => {
    const registryName = fixNameCase(registryAuthors[index]);
    const clean = /^[\p{L}\p{M}' .-]+$/u.test(registryName);
    return clean && normalize(registryName) === normalize(seedName) ? registryName : seedName;
  });
}

const OK_STATUSES = new Set(["verified", "verified-year-differs", "working-paper"]);

const seed = readSeed();
const citations = readJson<Record<string, CitationRecord>>(join(ROOT, "data", "cache", "citations.json"), {});
const updateNotices = readJson<{ notices: Record<string, { type: string; date: string; notice_doi: string }[]> }>(
  join(ROOT, "data", "cache", "updates.json"),
  { notices: {} },
).notices;
const knownCategories = new Set(CATEGORIES.map(([id]) => id));

const algorithms: AlgorithmRow[] = seed.map((entry) => {
  if (!knownCategories.has(entry.cat)) throw new Error(`${entry.file}:${entry.line}: unknown category ${entry.cat}`);
  if (!(entry.asset in ASSET_LABEL)) throw new Error(`${entry.file}:${entry.line}: unknown asset ${entry.asset}`);
  const record = citations[entry.id];
  const status = record?.status ?? "missing";
  const confirmed = record !== undefined && OK_STATUSES.has(status);
  // The seed may say `registry` instead of naming authors; the registry record is authoritative anyway.
  const seedAuthorsKnown = !(entry.authors.length === 1 && entry.authors[0] === "registry");
  const registryTitle = confirmed ? cleanText(record.title) : "";
  const useRegistryTitle = confirmed && registryTitle !== "" && record.similarity < 0.95 && registryTitle !== registryTitle.toUpperCase();
  return {
    id: entry.id,
    category: entry.cat,
    asset: entry.asset,
    name: entry.name,
    summary_ko: entry.ko,
    reference: {
      authors: displayAuthors(seedAuthorsKnown ? entry.authors : [], confirmed ? record.authors : []),
      // A one-year gap is the online-first versus print difference; keep the conventional citation year then.
      year: confirmed && record.year && Math.abs(record.year - entry.year) > 1 ? record.year : entry.year,
      title: useRegistryTitle ? registryTitle : entry.title,
      venue: confirmed ? cleanText(record.venue) : "",
      doi: confirmed ? record.doi : "",
      url: confirmed && record.doi ? `https://doi.org/${record.doi}` : "",
      checked_with: record?.source ?? "none",
      status,
      kind: entry.ref.startsWith("nodoi:") ? entry.ref.slice("nodoi:".length) : confirmed ? record.type : "",
      notices: confirmed && record.doi
        ? (updateNotices[record.doi.toLowerCase()] ?? []).map((notice) => ({ type: notice.type, date: notice.date, notice_doi: notice.notice_doi }))
        : [],
    },
  };
});
writeJsonl(join(ROOT, "data", "algorithms.jsonl"), algorithms);

function authorText(authors: string[]): string {
  if (authors.length === 0) return "저자 미상";
  if (authors.length <= 4) return authors.join(", ");
  return `${authors.slice(0, 3).join(", ")} 외`;
}

function referenceCell(row: AlgorithmRow): string {
  const ref = row.reference;
  const title = mdCell(ref.title);
  const linked = ref.url ? `[${title}](${ref.url})` : title;
  const venue = ref.venue ? ` ${mdCell(ref.venue)}.` : ref.kind in NODOI_LABEL ? ` (${NODOI_LABEL[ref.kind]})` : "";
  return `${mdCell(authorText(ref.authors))} (${ref.year}). ${linked}.${venue}`;
}

function checkCell(row: AlgorithmRow): string {
  const ref = row.reference;
  if (ref.status === "not-checked") return "대조 안 함";
  const registry = ref.checked_with === "crossref" ? "Crossref" : ref.checked_with === "datacite" ? "DataCite" : "";
  const label = STATUS_LABEL[ref.status] ?? ref.status;
  const base = registry && OK_STATUSES.has(ref.status) ? `${registry} ${label}` : label;
  const notices = [...new Set(ref.notices.map((notice) => NOTICE_LABEL[notice.type] ?? `${notice.type} 공지 있음`))];
  return notices.length > 0 ? `${base}. **${notices.join(", ")}**` : base;
}

const categoryFiles = new Map<string, string>();
CATEGORIES.forEach(([id, label, blurb], index) => {
  const rows = algorithms.filter((row) => row.category === id);
  const file = `${String(index + 1).padStart(2, "0")}-${id}.md`;
  categoryFiles.set(id, file);
  const confirmed = rows.filter((row) => OK_STATUSES.has(row.reference.status)).length;
  const lines = [
    `# ${label}`,
    "",
    `${blurb}. ${rows.length}건이며, 그중 ${confirmed}건은 서지를 등록 기관 자료와 대조했습니다.`,
    "",
    "| 알고리즘 | 하는 일 | 원전 | 자산 | 서지 대조 |",
    "|---|---|---|---|---|",
    ...rows.map(
      (row) =>
        `| ${mdCell(row.name)} | ${mdCell(row.summary_ko)} | ${referenceCell(row)} | ${ASSET_LABEL[row.asset]} | ${checkCell(row)} |`,
    ),
    "",
    "[분야 목록으로](README.md) · [수집·검증 방법](../methodology.md)",
  ];
  writeText(join(ROOT, "docs", "algorithms", file), lines.join("\n"));
});

const statusCounts = new Map<string, number>();
for (const row of algorithms) statusCounts.set(row.reference.status, (statusCounts.get(row.reference.status) ?? 0) + 1);
const confirmedTotal = algorithms.filter((row) => OK_STATUSES.has(row.reference.status)).length;

writeText(
  join(ROOT, "docs", "algorithms", "README.md"),
  [
    "# 대표 알고리즘 목록",
    "",
    `원전 논문이 있는 알고리즘·모형·검정 ${algorithms.length}건을 18개 분야로 나눴습니다. 서지 ${confirmedTotal}건은 Crossref 또는 DataCite 등록 자료와 대조했습니다.`,
    "",
    "| 분야 | 다루는 것 | 건수 | 서지 대조 |",
    "|---|---|---|---|",
    ...CATEGORIES.map(([id, label, blurb]) => {
      const rows = algorithms.filter((row) => row.category === id);
      const confirmed = rows.filter((row) => OK_STATUSES.has(row.reference.status)).length;
      return `| [${label}](${categoryFiles.get(id)}) | ${blurb} | ${rows.length} | ${confirmed} |`;
    }),
    "",
    "## 서지 대조 상태",
    "",
    "| 상태 | 건수 | 뜻 |",
    "|---|---|---|",
    `| 확인 | ${statusCounts.get("verified") ?? 0} | 제목·저자·연도가 등록 자료와 일치 |`,
    `| 확인(연도 다름) | ${statusCounts.get("verified-year-differs") ?? 0} | 제목·저자는 일치하고 연도가 2년 이상 다름. 표에는 등록 자료의 연도를 적음 |`,
    `| 작업 논문 판 확인 | ${statusCounts.get("working-paper") ?? 0} | 학술지 판은 못 찾고 작업 논문 판만 일치 |`,
    `| 대조 안 함 | ${statusCounts.get("not-checked") ?? 0} | 책·잡지 기고·기술 문서라 등록 번호로 대조하지 않음 |`,
    `| 미확인 | ${(statusCounts.get("unmatched") ?? 0) + (statusCounts.get("not-found") ?? 0) + (statusCounts.get("title-mismatch") ?? 0) + (statusCounts.get("missing") ?? 0)} | 등록 자료에서 일치하는 항목을 찾지 못함 |`,
    "",
    "\"하는 일\" 열은 편찬 과정에서 쓴 한 줄 요약이며 원문 대조를 거치지 않았습니다. 기준과 한계는 [수집·검증 방법](../methodology.md)에 있습니다.",
  ].join("\n"),
);

const snapshot = readJson<Record<string, any>>(join(ROOT, "data", "snapshot.json"), {});

// ---------------------------------------------------------------------------------------------
// 2. Engine modules
// ---------------------------------------------------------------------------------------------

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

const KIND_LABEL: Record<string, string> = {
  "alpha-model": "신호 모형",
  "portfolio-model": "포트폴리오 구성 모형",
  "execution-model": "집행 모형",
  "risk-model": "위험 관리 모형",
  "strategy-tutorial": "전략 구현 예제",
  "ml-model": "예측 모형",
  strategy: "전략",
  controller: "전략 제어기",
  "trading-rule": "매매 규칙",
  "alpha-example": "신호 예제",
  "script-example": "전략 예제 스크립트",
  indicator: "지표",
  "candlestick-pattern": "캔들 패턴",
  "indicator-function": "지표 함수",
  "pricing-engine": "가격결정 엔진",
  "pricing-model": "가격결정 모형",
};

const MODULE_SOURCE_NOTE: Record<string, string> = {
  "QuantConnect/Lean": "백테스트·실거래 엔진에 내장된 프레임워크 모형",
  "QuantConnect/Tutorials": "논문 기반 전략을 구현한 전략 라이브러리 예제",
  "microsoft/qlib": "플랫폼에 딸린 수익률 예측 모형 벤치마크",
  "hummingbot/hummingbot": "암호화폐 시장조성·차익 봇의 내장 전략",
  "freqtrade/freqtrade-strategies": "암호화폐 봇 프레임워크의 커뮤니티 전략 모음",
  "pst-group/pysystemtrade": "선물 체계적 매매 프레임워크의 내장 매매 규칙",
  "je-suis-tm/quant-trading": "전략별 백테스트 스크립트 모음",
  "lballabio/QuantLib": "파생상품 가격결정 라이브러리의 엔진과 모형 헤더",
  "TA-Lib/ta-lib": "기술적 분석 함수 라이브러리의 함수 목록",
};

function licenseLabel(license: string): string {
  if (license === "NOASSERTION") return "자체 라이선스";
  if (license === "NONE") return "없음";
  return license;
}

const modules = readJsonl<ModuleRow>(join(ROOT, "data", "engine_modules.jsonl"));
if (modules.length > 0) {
  const sources = [...new Set(modules.map((row) => row.source))];
  const lines = [
    "# 공개 엔진·라이브러리에 내장된 구현",
    "",
    `논문이 아니라 코드로 존재하는 구현을 모았습니다. 공개 저장소 ${sources.length}곳의 지정 경로를 GitHub API로 읽어 모듈 ${modules.length}개의 이름과 위치를 적었습니다. 코드 내용은 복사하지 않았고, 동작이나 수익성을 검증하지도 않았습니다.`,
    "",
    "| 출처 | 성격 | 라이선스 | 모듈 수 |",
    "|---|---|---|---|",
    ...sources.map((source) => {
      const rows = modules.filter((row) => row.source === source);
      return `| [${source}](https://github.com/${source}) | ${MODULE_SOURCE_NOTE[source] ?? ""} | ${licenseLabel(rows[0].license)} | ${rows.length} |`;
    }),
  ];
  for (const source of sources) {
    const rows = modules.filter((row) => row.source === source);
    lines.push("", `## ${source}`, "");
    // The last column shows the sub-folder or the implementation languages (text written by others is not stored).
    lines.push("| 모듈 | 종류 | 비고 |", "|---|---|---|");
    for (const row of rows) {
      const last = row.note !== "" ? mdCell(row.note) : row.languages.join(", ");
      lines.push(`| [${mdCell(row.name)}](${row.url}) | ${KIND_LABEL[row.kind] ?? row.kind} | ${last} |`);
    }
  }
  lines.push("", `수집일: ${String(snapshot.engine_modules?.collected_at ?? "-").slice(0, 10)} · [수집·검증 방법](methodology.md)`);
  writeText(join(ROOT, "docs", "engine-modules.md"), lines.join("\n"));
}

// ---------------------------------------------------------------------------------------------
// 3. Repositories
// ---------------------------------------------------------------------------------------------

interface RepoRow {
  full_name: string;
  url: string;
  stars: number;
  language: string;
  license: string;
  created: string;
  pushed: string;
  archived: boolean;
  young: boolean;
  matched_topics: string[];
}

const repos = readJsonl<RepoRow>(join(ROOT, "data", "repos.jsonl"));
const establishedRepos = repos.filter((row) => !row.young);
const youngRepos = repos.filter((row) => row.young);

function repoTable(rows: RepoRow[]): string[] {
  return [
    "| 저장소 | 별 | 언어 | 라이선스 | 생성 | 최근 푸시 | 걸린 토픽 |",
    "|---|---|---|---|---|---|---|",
    ...rows.map(
      (row) =>
        `| [${mdCell(row.full_name)}](${row.url})${row.archived ? " (보관됨)" : ""} | ${row.stars.toLocaleString("en-US")} | ${mdCell(row.language) || "-"} | ${licenseLabel(row.license)} | ${row.created} | ${row.pushed} | ${mdCell(row.matched_topics.join(", "))} |`,
    ),
  ];
}

if (repos.length > 0) {
  const info = snapshot.repos ?? {};
  writeText(
    join(ROOT, "docs", "repos.md"),
    [
      "# 공개 구현 저장소",
      "",
      `GitHub 토픽 ${info.topics?.length ?? "-"}개를 검색해 별 ${info.min_stars ?? "-"}개 이상인 저장소 ${repos.length}곳을 모았습니다. 수집일은 ${String(info.collected_at ?? "-").slice(0, 10)}입니다.`,
      "",
      "**주의**: 별 수와 토픽만으로 기계 수집한 목록입니다. 코드의 안전성·품질·수익성은 검증하지 않았습니다. 특히 암호화폐 봇류는 실행 전에 코드를 직접 확인해야 합니다. 사기에 자주 쓰이는 낱말이 이름·설명·토픽에 들어간 저장소는 수집 단계에서 제외했습니다. 저장소 설명 문구는 각 소유자가 쓴 글이라 싣지 않았습니다. 「걸린 토픽」은 이 저장소가 검색에 쓴 토픽 가운데 그 저장소에 붙어 있던 것입니다.",
      "",
      `## 생성 1년 이상 ${establishedRepos.length}곳`,
      "",
      ...repoTable(establishedRepos),
      "",
      `## 생성 1년 미만 ${youngRepos.length}곳`,
      "",
      "최근에 만들어져 운영 이력이 짧은 저장소입니다. 별 수가 빠르게 늘었더라도 검증 기간이 짧으므로 따로 둡니다.",
      "",
      ...repoTable(youngRepos),
      "",
      "[수집·검증 방법](methodology.md)",
    ].join("\n"),
  );
}

// ---------------------------------------------------------------------------------------------
// 4. Data sources
// ---------------------------------------------------------------------------------------------

interface DataSourceRow {
  id: string;
  group: string;
  name: string;
  access: string;
  url: string;
  summary_ko: string;
  link_status: number | null;
}

const links = readJson<Record<string, { status: number | null }>>(join(ROOT, "data", "cache", "links.json"), {});
const sourcesPath = join(ROOT, "seed", "extra", "data-sources.psv");
const dataSources: DataSourceRow[] = existsSync(sourcesPath)
  ? readFileSync(sourcesPath, "utf8")
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line !== "" && !line.startsWith("#"))
      .map((line, index) => {
        const parts = line.split("|").map((part) => part.trim());
        if (parts.length !== 6) throw new Error(`data-sources.psv entry ${index + 1}: expected 6 fields, got ${parts.length}`);
        const [id, group, name, access, url, summary] = parts;
        if (!(group in SOURCE_GROUP_LABEL)) throw new Error(`data-sources.psv: unknown group ${group}`);
        if (!(access in ACCESS_LABEL)) throw new Error(`data-sources.psv: unknown access ${access}`);
        return { id, group, name, access, url, summary_ko: summary, link_status: links[url]?.status ?? null };
      })
  : [];
writeJsonl(join(ROOT, "data", "data_sources.jsonl"), dataSources);

function linkCell(status: number | null): string {
  if (status === null) return "확인 안 함";
  if (status >= 200 && status < 400) return "응답 정상";
  if (status === 401 || status === 403 || status === 429) return `자동 접근 거부(${status})`;
  return `응답 ${status}`;
}

if (dataSources.length > 0) {
  writeText(
    join(ROOT, "docs", "data-sources.md"),
    [
      "# 공개 데이터 출처와 다른 목록",
      "",
      `알고리즘을 재현할 때 쓰는 자료 출처 ${dataSources.length}곳입니다. \"주소 확인\" 열은 수집 시점에 주소가 응답했는지만 뜻하며, 자료의 품질이나 이용 조건을 확인한 것은 아닙니다.`,
      "",
      "| 구분 | 출처 | 접근 | 내용 | 주소 확인 |",
      "|---|---|---|---|---|",
      ...dataSources.map(
        (row) =>
          `| ${SOURCE_GROUP_LABEL[row.group]} | [${mdCell(row.name)}](${row.url}) | ${ACCESS_LABEL[row.access]} | ${mdCell(row.summary_ko)} | ${linkCell(row.link_status)} |`,
      ),
      "",
      "[수집·검증 방법](methodology.md)",
    ].join("\n"),
  );
}

// ---------------------------------------------------------------------------------------------
// 5. This year's arXiv papers
// ---------------------------------------------------------------------------------------------

interface ArxivRow {
  arxiv_id: string;
  doi: string;
  title: string;
  authors: string[];
  author_count: number;
  submitted: string;
  categories: string[];
  bucket: string;
}

const ARXIV_BUCKETS: [code: string, label: string][] = [
  ["q-fin.TR", "매매·시장 미시구조"],
  ["q-fin.PM", "포트폴리오 운용"],
  ["q-fin.ST", "통계적 금융"],
  ["q-fin.CP", "계산 금융"],
  ["q-fin.PR", "증권 가격결정"],
  ["q-fin.RM", "위험 관리"],
  ["q-fin.MF", "수리 금융"],
  ["keyword", "계량금융 분류 밖(제목 검색)"],
];

const arxiv = readJsonl<ArxivRow>(join(ROOT, "data", "arxiv_papers.jsonl"));
const arxivYear = snapshot.arxiv?.year ?? "";
const arxivDir = `arxiv-${arxivYear}`;
if (arxiv.length > 0) {
  const fileFor = (code: string): string => `${code.replace(/\./g, "-")}.md`;
  for (const [code, label] of ARXIV_BUCKETS) {
    const rows = arxiv.filter((row) => row.bucket === code);
    const heading = code === "keyword" ? label : `${label} (${code})`;
    writeText(
      join(ROOT, "docs", arxivDir, fileFor(code)),
      [
        `# ${arxivYear}년 arXiv: ${heading}`,
        "",
        `${rows.length}편입니다. 제출일이 최근인 순서입니다. 여러 분류에 걸친 논문은 한 곳에만 실었습니다.`,
        "",
        "| 제출일 | 제목 | 저자 | 분류 |",
        "|---|---|---|---|",
        ...rows.map((row) => {
          const authors =
            row.author_count > 3 ? `${row.authors.slice(0, 3).join(", ")} 외 ${row.author_count - 3}명` : row.authors.join(", ");
          return `| ${row.submitted} | [${mdCell(row.title)}](https://arxiv.org/abs/${row.arxiv_id}) | ${mdCell(authors)} | ${row.categories.join(", ")} |`;
        }),
        "",
        "[목록으로](README.md)",
      ].join("\n"),
    );
  }
  writeText(
    join(ROOT, "docs", arxivDir, "README.md"),
    [
      `# ${arxivYear}년 arXiv 계량금융 논문 목록`,
      "",
      `${arxivYear}년에 arXiv에 올라온 계량금융 논문 ${arxiv.length.toLocaleString("en-US")}편의 제목·저자·분류입니다. 수집일은 ${String(snapshot.arxiv?.collected_at ?? "-").slice(0, 10)}입니다.`,
      "",
      "- 등록 기관(DataCite)의 메타데이터를 그대로 받은 목록이며 **내용을 검토하지 않았습니다.**",
      "- arXiv 논문은 동료 심사를 거치지 않은 사전 공개본입니다. 성과 수치가 있어도 재현된 결과로 읽으면 안 됩니다.",
      "- 계량금융 분류 7개에 속한 논문과, 분류는 컴퓨터과학 쪽이지만 제목에 매매·포트폴리오 관련 어구가 들어간 논문을 모았습니다.",
      "",
      "| 분류 | 편수 |",
      "|---|---|",
      ...ARXIV_BUCKETS.map(([code, label]) => {
        const count = arxiv.filter((row) => row.bucket === code).length;
        return `| [${code === "keyword" ? label : `${label} (${code})`}](${fileFor(code)}) | ${count.toLocaleString("en-US")} |`;
      }),
      "",
      "[수집·검증 방법](../methodology.md)",
    ].join("\n"),
  );
}

// ---------------------------------------------------------------------------------------------
// 6. Statistics and README block
// ---------------------------------------------------------------------------------------------

const stats = {
  generated_at: new Date().toISOString(),
  algorithms: {
    total: algorithms.length,
    citation_confirmed: confirmedTotal,
    by_status: Object.fromEntries([...statusCounts.entries()].sort()),
    by_category: Object.fromEntries(CATEGORIES.map(([id]) => [id, algorithms.filter((row) => row.category === id).length])),
  },
  engine_modules: { total: modules.length, sources: new Set(modules.map((row) => row.source)).size },
  repos: { total: repos.length, established: establishedRepos.length, young: youngRepos.length },
  data_sources: { total: dataSources.length },
  arxiv_papers: { total: arxiv.length, year: arxivYear },
};
writeText(join(ROOT, "data", "stats.json"), JSON.stringify(stats, null, 2));

const grandTotal = algorithms.length + modules.length + repos.length + dataSources.length + arxiv.length;
const statsBlock = [
  "<!-- stats:start -->",
  "| 층 | 건수 | 수집 방법 | 검증 | 문서 |",
  "|---|---|---|---|---|",
  `| 대표 알고리즘 (원전 논문 기준) | ${algorithms.length} | 직접 편찬 | 서지 ${confirmedTotal}건을 Crossref·DataCite와 대조 | [docs/algorithms](docs/algorithms/README.md) |`,
  `| 공개 엔진·라이브러리 내장 구현 | ${modules.length} | GitHub API로 경로 조회 | 경로 존재 확인 | [docs/engine-modules.md](docs/engine-modules.md) |`,
  `| 공개 구현 저장소 | ${repos.length} | GitHub 토픽 검색 | 메타데이터만 (코드 미검증) | [docs/repos.md](docs/repos.md) |`,
  ...(arxiv.length > 0
    ? [
        `| ${arxivYear}년 arXiv 계량금융 논문 | ${arxiv.length.toLocaleString("en-US")} | DataCite 메타데이터 조회 | 등록 자료 그대로 (내용 미검토) | [docs/${arxivDir}](docs/${arxivDir}/README.md) |`,
      ]
    : []),
  `| 데이터 출처·다른 목록 | ${dataSources.length} | 직접 편찬 | 주소 응답 확인 | [docs/data-sources.md](docs/data-sources.md) |`,
  `| **합계** | **${grandTotal.toLocaleString("en-US")}** | | | |`,
  "<!-- stats:end -->",
].join("\n");

const readmePath = join(ROOT, "README.md");
if (existsSync(readmePath)) {
  const readme = readFileSync(readmePath, "utf8");
  const pattern = /<!-- stats:start -->[\s\S]*?<!-- stats:end -->/;
  if (!pattern.test(readme)) throw new Error("README.md: stats markers not found");
  writeText(readmePath, readme.replace(pattern, statsBlock));
}

console.log(JSON.stringify(stats, null, 2));
