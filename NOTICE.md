# 제3자 자료의 출처

이 저장소는 여러 공개 자료에서 색인용 사실 정보(이름, 서지, 위치, 숫자)를 모았습니다. 남이 쓴 문장(설명 문구·본문)과 코드는 옮기지 않았습니다. 이 저장소 자체의 라이선스는 [README](README.md#출처와-라이선스)에 있습니다.

## 서지 메타데이터

`data/cache/citations.json`과 `data/algorithms.jsonl`의 제목, 저자, 연도, 학술지, 논문 고유 번호는 [Crossref REST API](https://api.crossref.org)와 [DataCite REST API](https://api.datacite.org) 응답입니다. 철회·정정 표시는 Crossref에 등록된 편집 공지에서 왔습니다. 논문 초록은 싣지 않았습니다.

## arXiv 논문 메타데이터

`data/arxiv_papers.jsonl`과 `docs/arxiv-2026/`의 제목, 저자, 제출일, 분류는 [DataCite REST API](https://api.datacite.org)가 제공하는 arXiv 등록 메타데이터입니다. 논문 본문과 초록은 싣지 않았습니다. 각 논문의 권리는 저자에게 있고, 이용 조건은 논문마다 arXiv 페이지에 표시돼 있습니다.

## 공개 엔진·라이브러리의 모듈 이름과 경로

`data/engine_modules.jsonl`과 `docs/engine-modules.md`는 아래 저장소의 디렉터리 목록에서 모듈 이름, 경로, 구현 언어만 가져왔습니다. 코드와 설명 문구는 옮기지 않았습니다.

| 저장소 | 라이선스 |
|---|---|
| [QuantConnect/Lean](https://github.com/QuantConnect/Lean) | Apache-2.0 |
| [QuantConnect/Tutorials](https://github.com/QuantConnect/Tutorials) | Apache-2.0 |
| [microsoft/qlib](https://github.com/microsoft/qlib) | MIT |
| [hummingbot/hummingbot](https://github.com/hummingbot/hummingbot) | Apache-2.0 |
| [freqtrade/freqtrade-strategies](https://github.com/freqtrade/freqtrade-strategies) | GPL-3.0 |
| [pst-group/pysystemtrade](https://github.com/pst-group/pysystemtrade) | GPL-3.0 |
| [je-suis-tm/quant-trading](https://github.com/je-suis-tm/quant-trading) | Apache-2.0 |
| [lballabio/QuantLib](https://github.com/lballabio/QuantLib) | QuantLib License (수정 BSD 계열) |
| [TA-Lib/ta-lib](https://github.com/TA-Lib/ta-lib) | BSD-3-Clause |

## GitHub 저장소 메타데이터

`data/repos.jsonl`과 `docs/repos.md`의 이름, 주소, 별 수, 언어, 라이선스, 날짜, 토픽은 GitHub REST API 응답입니다. 저장소 설명 문구는 각 소유자가 쓴 글이라 싣지 않았습니다.

## 주소만 실은 자료

- [Open Source Asset Pricing](https://www.openassetpricing.com/)(Chen·Zimmermann)의 주식 신호 목록은 신호 설명이 GPL-2.0 원본 문구라 옮기지 않았습니다.
- [JKP Global Factor Data](https://jkpfactors.com/)와 [bkelly-lab/ReplicationCrisis](https://github.com/bkelly-lab/ReplicationCrisis)는 라이선스 표기가 없어 목록을 복사하지 않았습니다.
- [wilsonfreitas/awesome-quant](https://github.com/wilsonfreitas/awesome-quant), [Quantpedia](https://quantpedia.com/) 등 다른 목록은 주소만 실었습니다.
