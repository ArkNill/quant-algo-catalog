# 근거: 수집의 한계와 공개 층의 신뢰도

기준일은 2026년 12월 14일입니다. 수치마다 출처와 기준 시점을 적었고, 2차 출처를 거친 것은 따로 표시했습니다.

## 1. 왜 "전부"는 수집할 수 없나

| 이유 | 근거 |
|---|---|
| 돈이 되는 알고리즘은 영업비밀이다 | Jane Street는 2024년 4월 인도 옵션 전략 유출을 이유로 Millennium과 전직 트레이더 두 명을 제소했다. 법정에서 이 전략이 2023년에 약 10억 달러를 벌었다는 사실이 드러났고, 사건은 2024년 12월 합의로 끝났다. |
| 알고리즘은 셀 수 있는 단위가 아니다 | WorldQuant 한 곳이 알파 400만 개를 보유했다고 2017년에 보도됐고, 2018년에는 1억 개를 목표로 한다는 인터뷰가 나왔다. 신호·종목군·데이터·집행·비용 모형·매개변수가 하나만 달라도 다른 전략이므로 "모든"의 경계가 없다. |
| 공개되면 가치가 줄어든다 | McLean·Pontiff(2016)는 예측 변수 97개의 수익이 표본 밖에서 26%, 논문 발표 뒤에는 58% 줄었다고 보고했다. |

## 2. 공개된 것은 얼마나 믿을 만한가

재현 연구의 결론은 한쪽으로 모이지 않습니다. 아래 표의 위 셋은 "상당수가 버티지 못한다", 아래 둘은 "대부분 재현된다"는 쪽입니다.

| 연구 | 대상 | 결과 |
|---|---|---|
| Harvey·Liu·Zhu (2016) | 팩터 316개 | 다중 검정을 감안해 새 팩터의 유의 기준을 t 3.0으로 올리자고 제안 |
| Hou·Xue·Zhang (2020) | 이상현상 452개 | 소형주 영향을 줄이면 65%가 통상 기준(t 1.96)에 미달. 다중 검정 기준(t 2.78)으로는 82%가 미달 |
| McLean·Pontiff (2016) | 예측 변수 97개 | 발표 뒤 수익 58% 감소 |
| Jensen·Kelly·Pedersen (2023) | 팩터 153개, 93개국 | 베이지안 추정으로 대부분의 팩터가 재현된다고 결론 |
| Chen·Zimmermann (2022) | 주식 신호 300여 개 | 공개 코드로 재현. 2026년 10월 릴리스 기준 예측 변수 212개 |

마지막 줄의 신호 전수 목록은 이 저장소에 옮기지 않았습니다. 원본은 [Open Source Asset Pricing](https://www.openassetpricing.com/)에 있습니다.

## 3. 대표 10종과 2026년 상태

공인된 상위 10개 목록은 없고, 수익률 순위는 해마다 뒤집힙니다. 아래는 실제로 자금·주문이 도는 것이 통계나 보도로 확인되고 원전 논문이 공개된 전략군 10개입니다. 번호는 순위가 아니라 묶음입니다(1~6 신호, 7 배분, 8~9 체결, 10 신호를 찾는 방법).

| # | 전략군 | 하는 일 | 원전 | 2026년 상태 |
|---|---|---|---|---|
| 1 | 추세추종 | 오른 자산은 사고 내린 자산은 판다 | Moskowitz·Ooi·Pedersen 2012 | SG Trend 지수 연초 대비 +11.02% (12월 4일, 추정치). 추세추종 펀드 상반기 +8.45% |
| 2 | 횡단면 모멘텀 | 종목끼리 비교해 최근 수익률 상위를 사고 하위를 판다 | Jegadeesh·Titman 1993 | 3분기 글로벌 최하위 팩터, 연초 대비로는 근소한 1위 |
| 3 | 가치·수익성·저위험 팩터 | 재무·위험 지표로 싸고 우량하고 덜 흔들리는 종목을 고른다 | Fama·French 2015, Frazzini·Pedersen 2014 | 3분기 가치 1위, 저변동성은 연초 대비 최하위. 퀀트 주식 중립 상반기 +6.38% |
| 4 | 통계적 차익 | 함께 움직이던 종목 사이의 괴리가 되돌아오는 데 건다 | Gatev 외 2006, Avellaneda·Lee 2010 | 상반기 −0.58%, 퀀트 하위 전략 6개 중 유일한 손실 |
| 5 | 캐리 | 금리가 낮은 통화로 빌려 금리가 높은 자산을 산다 | Koijen 외 2018 | 달러 조달 신흥국 캐리 7분기 연속 수익 (8월 24일 보도) |
| 6 | 변동성 프리미엄 | 옵션을 팔아 내재 변동성과 실현 변동성의 차이를 번다 | Carr·Wu 2009 | 성과 수치는 확인하지 않음. S&P 500 지수 옵션 거래량 중 당일 만기 비중 66.2%로 최고치 (7월) |
| 7 | 리스크 패리티·변동성 타깃 | 자산별 위험 기여가 같아지게 나누고 목표 변동성에 맞춘다 | Maillard 외 2010, Moreira·Muir 2017 | 리스크 패리티 상장지수펀드(RPAR) 연초 대비 +2.58% (10월 16일) |
| 8 | 시장조성 | 매수·매도 호가를 함께 내고 스프레드를 번다 | Avellaneda·Stoikov 2008 | Citadel Securities 1~9월 수익이 2025년 연간 기록 초과. Jane Street는 7월 약 150억 달러 손실 보도 |
| 9 | 최적 집행 | 큰 주문을 쪼개 시장 충격을 줄인다 | Almgren·Chriss 2001 | 장기 투자 기관 설문에서 거래량 가중 평균가 알고리즘 사용 82.29%, 단일 종목 집행 손실 최소화 알고리즘 48.57% |
| 10 | 기계학습 예측 | 수백 개 종목 특성으로 수익률 예측 모형을 학습한다 | Gu·Kelly·Xiu 2020 | 언어 모형 에이전트 9종 모두 봉인된 2024년 구간에서 동일가중 시장 미달 |

각 전략군의 상세 항목은 [분야별 목록](algorithms/README.md)에 있습니다.

2차 출처를 거친 수치는 다음과 같습니다. 1번의 지수 수치는 은행 추정치를 다른 매체가 인용한 것입니다. 7번은 상장지수펀드 추적 사이트 수치입니다. 8번의 Citadel Securities는 기사 제목만 확인했고, Jane Street는 익명 취재원을 인용한 통신사 보도입니다.

## 4. 2026년 수치가 말해 주는 것

- **잘 되는 전략은 해마다 바뀝니다.** 추세추종 펀드는 2025년 −0.26%에서 2026년 상반기 +8.45%로, 통계적 차익은 +12.12%에서 −0.58%로 자리를 바꿨습니다. 모멘텀 팩터는 2분기 1위에서 3분기 최하위가 됐습니다.
- **같은 신호에 몰리면 같이 빠집니다.** 인공지능 관련주 모멘텀이 되돌려진 6월 말~7월 초에 퀀트 펀드의 연초 대비 수익이 14.4%에서 10.8%로 내려갔습니다(Goldman Sachs 집계).
- **언어 모형이 알파를 찾아 준다는 근거는 아직 약합니다.** 봉인 구간으로 평가한 벤치마크에서 최신 모형 9종이 모두 시장을 못 이겼고, 같은 해 조사 논문은 예측 능력이 실거래 성과로 잘 이어지지 않는다고 정리했습니다. "모형이 복잡할수록 낫다"는 주장(Kelly·Malamud·Zhou 2024)도 반박(Nagel 2025)이 나와 논쟁 중입니다.

## 5. 출처

수집의 한계

- Jane Street와 Millennium의 소송과 합의: [Bloomberg Law](https://news.bloomberglaw.com/ip-law/jane-street-millennium-settle-india-options-trade-secrets-case)
- WorldQuant 알파 개수: [Bloomberg, 2017년 보도(Yahoo 전재)](https://sg.finance.yahoo.com/news/worldquant-hunger-gamers-low-cost-141500808.html), [Bloomberg, 2018년](https://www.bloomberg.com/news/articles/2018-09-18/worldquant-s-tulchinsky-talks-bad-quants-100-million-alphas)

재현 연구

- [Harvey·Liu·Zhu (2016)](https://doi.org/10.1093/rfs/hhv059), [Hou·Xue·Zhang (2020)](https://doi.org/10.1093/rfs/hhy131), [McLean·Pontiff (2016)](https://doi.org/10.1111/jofi.12365), [Jensen·Kelly·Pedersen (2023)](https://doi.org/10.1111/jofi.13249)
- [Open Source Asset Pricing 2026년 10월 릴리스](https://www.openassetpricing.com/data/), [JKP Global Factor Data](https://jkpfactors.com/)

2026년 상태

- 1번: [Top Traders Unplugged, 12월 4일 주간 리뷰](https://www.toptradersunplugged.com/trend-following-week-in-review-december-4-2026/)
- 1·3·4번과 4절의 연도별 수익률: [Aurum 퀀트 전략 분석 자료, 2026년 상반기](https://www.aurum.com/wp-content/uploads/Aurums-Quant-strategy-analytics-pack-H1-2026.pdf)
- 2·3번: [Morningstar Factor Monitor 2026년 3분기](https://indexes.morningstar.com/insights/markets-review/blt9efc77a2e9000a91/morningstar-factor-monitor-q3-2026), [2분기](https://assets.contentstack.io/v3/assets/bltabf2a7413d5a8f05/blt93ab861a3fc7a4fe/6a54ff5224501841e06e4cb5/Morningstar_Factor_Monitor_Q2_2026.pdf)
- 5번: [Bloomberg, 8월 24일(Yahoo 전재)](https://sg.finance.yahoo.com/news/carry-world-em-trade-posts-004652189.html)
- 6번: [Cboe 2026년 7월 거래량 보도자료](https://ir.cboe.com/news/news-details/2026/Cboe-Global-Markets-Reports-Trading-Volume-for-July-2026/default.aspx)
- 7번: [ETF Database, RPAR](https://etfdb.com/etf/RPAR/)
- 8번: [Bloomberg, 11월 24일](https://www.bloomberg.com/news/articles/2026-11-24/citadel-securities-trading-revenue-already-tops-full-year-record), [CNBC(Reuters 인용), 8월 14일](https://www.cnbc.com/2026/08/14/jane-street-took-15-billion-hit-in-july-tied-to-situational-awareness-ai-selloff-sources-say-reuters.html)
- 9번: [The TRADE 2026년 장기 투자 기관 알고리즘 설문](https://www.thetradenews.com/wp-content/uploads/2026/04/Algo-Survey-LO-2026-1.pdf)
- 10번: [Quant-Arena](https://arxiv.org/abs/2610.30113), [에이전트형 퀀트 조사 논문](https://arxiv.org/abs/2608.31041), [Kelly·Malamud·Zhou (2024)](https://doi.org/10.1111/jofi.13298), [Nagel (2025)](https://www.nber.org/system/files/working_papers/w34104/w34104.pdf)
- 퀀트 펀드 되돌림: [Hedgeweek(Reuters 인용), 7월 10일](https://hedgeweek.com/news/ai-led-market-reversal-hits-quant-hedge-funds-as-crowded-trades-unravel)
