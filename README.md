# 퀀트 알고리즘 카탈로그

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](LICENSE)

"전 세계 모든 퀀트 알고리즘을 수집한다"는 말이 성립하는지 따져 보고, 실제로 수집할 수 있는 범위를 모은 저장소입니다. 기준일은 2026년 12월 14일입니다.

## 결론

문자 그대로는 불가능합니다.

- **돈이 되는 알고리즘은 영업비밀입니다.** 운용사 자체 전략은 비밀유지 계약과 소송으로 지켜집니다.
- **알고리즘은 셀 수 있는 단위가 아닙니다.** 전략은 신호·종목군·데이터·집행·비용 모형·매개변수의 조합이라 같은 아이디어도 변형이 끝없이 나옵니다.
- **공개되면 가치가 줄어듭니다.** 논문으로 발표된 예측 변수는 발표 뒤 수익이 평균 58% 줄었습니다.

공개된 층은 수집할 수 있습니다. 이 저장소는 그 층을 출처를 확인할 수 있는 방식으로 모았습니다. 근거와 수치는 [docs/evidence.md](docs/evidence.md)에 있습니다.

## 들어 있는 것

<!-- stats:start -->
| 층 | 건수 | 수집 방법 | 검증 | 문서 |
|---|---|---|---|---|
| 대표 알고리즘 (원전 논문 기준) | 892 | 직접 편찬 | 서지 863건을 Crossref·DataCite와 대조 | [docs/algorithms](docs/algorithms/README.md) |
| 공개 엔진·라이브러리 내장 구현 | 900 | GitHub API로 경로 조회 | 경로 존재 확인 | [docs/engine-modules.md](docs/engine-modules.md) |
| 공개 구현 저장소 | 557 | GitHub 토픽 검색 | 메타데이터만 (코드 미검증) | [docs/repos.md](docs/repos.md) |
| 2026년 arXiv 계량금융 논문 | 2,321 | DataCite 메타데이터 조회 | 등록 자료 그대로 (내용 미검토) | [docs/arxiv-2026](docs/arxiv-2026/README.md) |
| 데이터 출처·다른 목록 | 41 | 직접 편찬 | 주소 응답 확인 | [docs/data-sources.md](docs/data-sources.md) |
| **합계** | **4,711** | | | |
<!-- stats:end -->

- **대표 알고리즘**은 원전 논문이 있는 전략·모형·검정을 18개 분야로 나눈 목록입니다. 한 줄 설명과 원전, 논문 고유 번호 링크가 붙어 있습니다.
- **공개 엔진·라이브러리 내장 구현**은 논문이 아니라 실행되는 코드로 존재하는 것들입니다. 전략과 예측 모형뿐 아니라 지표, 캔들 패턴, 파생상품 가격결정 엔진도 이름과 위치를 실었습니다.
- **공개 구현 저장소**는 백테스트 엔진, 봇, 라이브러리, 연구 코드입니다.
- **2026년 arXiv 계량금융 논문**은 올해 올라온 사전 공개 논문의 제목·저자·분류입니다. 내용은 검토하지 않은 목록입니다.
- **데이터 출처**는 재현에 필요한 자료가 어디에 있고 무료인지 유료인지를 적었습니다.

## 어디서부터 볼까

| 궁금한 것 | 문서 |
|---|---|
| 왜 전부는 못 모으나, 공개된 것은 얼마나 믿을 만한가 | [docs/evidence.md](docs/evidence.md) |
| 대표 전략 10종과 2026년 상태 | [docs/evidence.md](docs/evidence.md#3-대표-10종과-2026년-상태) |
| 분야별 알고리즘 | [docs/algorithms/README.md](docs/algorithms/README.md) |
| 주식 팩터 전체 목록 | [Open Source Asset Pricing](https://www.openassetpricing.com/) (외부 · 이 저장소에는 싣지 않음) |
| 바로 실행해 볼 수 있는 구현 | [docs/engine-modules.md](docs/engine-modules.md), [docs/repos.md](docs/repos.md) |
| 올해 어떤 연구가 나왔나 | [docs/arxiv-2026/README.md](docs/arxiv-2026/README.md) |
| 데이터는 어디서 구하나 | [docs/data-sources.md](docs/data-sources.md) |
| 어떻게 모으고 무엇을 확인했나 | [docs/methodology.md](docs/methodology.md) |

기계가 읽을 자료는 `data/`에 한 줄에 한 건씩(JSON Lines) 들어 있습니다.

## 읽을 때 주의

- **수익을 보장하는 목록이 아닙니다.** 발표된 이상현상 452개를 다시 검정한 연구에서는 65%가 유의하지 않았습니다. 여기 실린 것은 "공개된 것"이지 "지금도 통하는 것"이 아닙니다.
- **한 줄 설명은 사람이 원문과 대조하지 않았습니다.** 서지(제목·저자·연도)는 등록 기관 자료와 대조했고, 설명 문장은 작성에 쓰지 않은 다른 언어 모형의 독립 검토를 받아 지적을 논문 초록과 대조한 뒤 고쳤습니다. 범위와 결과는 [수집·검증 방법](docs/methodology.md)에 있습니다.
- **저장소 목록은 검증하지 않았습니다.** 별 수와 토픽으로 기계 수집했습니다. 코드를 실행하기 전에 직접 확인해야 합니다.
- **arXiv 논문 목록은 내용을 검토하지 않았습니다.** 동료 심사를 거치지 않은 사전 공개본이며 성과 수치가 있어도 재현된 결과가 아닙니다.
- 투자 권유가 아닙니다.

## 수집하지 못한 것

- 운용사의 자체 전략, 실제 매개변수, 비용 모형, 자금 규모별 수용 한계.
- 유료 전략 데이터베이스의 내용. 주소만 실었습니다.
- 라이선스가 없는 공개 목록의 본문. 93개국 153개 팩터 자료(JKP)는 개수와 주소만 적었습니다.
- 남이 쓴 문장. 공개 재현 프로젝트의 주식 신호 설명(Open Source Asset Pricing · GPL-2.0), GitHub 저장소 설명, 라이브러리 README와 함수 목록의 설명 문구는 싣지 않았습니다. 이름·위치·숫자만 싣고 나머지는 원본 링크로 대신했습니다.
- 책과 잡지 기고로만 전해지는 기법의 서지 대조. 목록에는 넣되 "대조 안 함"으로 표시했습니다.

## 갱신 방법

Node 22.18 이상(또는 Bun)과 로그인된 GitHub CLI가 필요합니다. 외부 패키지는 쓰지 않습니다.

```sh
node scripts/collect.ts            # 저장소·내장 구현·arXiv 목록을 다시 수집
node scripts/verify-citations.ts   # 새로 추가했거나 바뀐 항목의 서지를 대조
node scripts/check-updates.ts      # 철회·정정 공지 조회
node scripts/check-links.ts        # 데이터 출처 주소 응답 확인
node scripts/build.ts              # data/ 와 docs/ 를 다시 생성
node scripts/check.ts              # 구조 점검
```

항목을 추가하려면 `seed/`의 해당 분야 파일에 한 줄을 넣고 위 순서대로 실행합니다. 형식은 [docs/methodology.md](docs/methodology.md)에 있습니다.

## 출처와 라이선스

- 코드(`scripts/`, `package.json`)와 편찬한 목록·문서(`seed/`, `data/`, `docs/`, 이 README 등 Markdown 문서) 모두 [MITNC-1.0](LICENSE) (MIT + No Claude · [LICENSE-DATA.md](LICENSE-DATA.md))입니다.
- 서지와 arXiv 메타데이터(제목·저자·연도·학술지·고유 번호)는 Crossref와 DataCite가 제공한 사실 정보입니다. 저장소와 모듈 목록은 이름·위치·숫자만 실었습니다. 출처별 내역은 [NOTICE.md](NOTICE.md)에 있습니다.
