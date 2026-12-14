# 공개 데이터 출처와 다른 목록

알고리즘을 재현할 때 쓰는 자료 출처 41곳입니다. "주소 확인" 열은 수집 시점에 주소가 응답했는지만 뜻하며, 자료의 품질이나 이용 조건을 확인한 것은 아닙니다.

| 구분 | 출처 | 접근 | 내용 | 주소 확인 |
|---|---|---|---|---|
| 팩터 수익률 | [Kenneth R. French Data Library](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html) | 무료 | 3·5팩터, 모멘텀, 규모·가치·수익성·투자 정렬 포트폴리오의 일·월간 수익률. | 응답 정상 |
| 팩터 수익률 | [AQR Data Sets](https://www.aqr.com/Insights/Datasets) | 무료 | 저베타·퀄리티·가치·모멘텀·추세추종 팩터의 장기 수익률. | 응답 정상 |
| 팩터 수익률 | [Open Source Asset Pricing](https://www.openassetpricing.com/) | 무료 | 주식 예측 변수 212개의 포트폴리오 수익률과 재현 코드. 종목 단위 일부 신호는 기관 구독 자료가 필요하다. | 응답 정상 |
| 팩터 수익률 | [Open Source Asset Pricing (Hugging Face)](https://huggingface.co/datasets/OpenSourceAP/CrossSection) | 무료 | 위 자료의 배포본. 2026년 10월 릴리스부터 이 위치로 제공된다. | 응답 정상 |
| 팩터 수익률 | [JKP Global Factor Data](https://jkpfactors.com/) | 무료 | 93개국 153개 팩터의 포트폴리오 수익률. | 응답 정상 |
| 팩터 수익률 | [global-q.org](https://global-q.org/) | 무료 | q 팩터와 시험 자산 수익률. | 응답 정상 |
| 거시·금리 | [Welch-Goyal predictor data](https://sites.google.com/view/agoyal145) | 무료 | 주식 프리미엄 예측 변수의 갱신 자료. | 응답 정상 |
| 거시·금리 | [Robert Shiller online data](https://shillerdata.com/) | 무료 | 장기 주가·배당·이익과 경기조정 주가수익비율. | 응답 정상 |
| 거시·금리 | [FRED](https://fred.stlouisfed.org/) | 무료(가입) | 거시·금리·신용 스프레드 시계열. 프로그램 접근에는 무료 키가 필요하다. | 응답 정상 |
| 거시·금리 | [Federal Reserve nominal yield curve](https://www.federalreserve.gov/data/nominal-yield-curve.htm) | 무료 | 매일의 국채 금리 곡선 추정치. | 응답 정상 |
| 거시·금리 | [BIS Data Portal](https://data.bis.org/) | 무료 | 실효 환율·파생상품·국제 은행 통계. | 응답 정상 |
| 포지션 | [CFTC Commitments of Traders](https://www.cftc.gov/MarketReports/CommitmentsofTraders/index.htm) | 무료 | 선물 시장 참여자 유형별 포지션. 헤징 압력 신호의 원자료. | 응답 정상 |
| 공시 | [SEC EDGAR](https://www.sec.gov/search-filings) | 무료 | 미국 상장사 공시, 재무제표, 내부자 거래 보고, 기관 보유 보고. | 응답 정상 |
| 변동성·옵션 지수 | [Cboe VIX historical data](https://www.cboe.com/tradable_products/vix/vix_historical_data/) | 무료 | 변동성 지수의 일간 이력. | 응답 정상 |
| 변동성·옵션 지수 | [Cboe benchmark indices](https://www.cboe.com/us/indices/benchmark_indices/) | 무료 | 옵션 매도·커버드콜 전략 지수를 포함한 지수 목록. | 응답 정상 |
| 전략 지수 | [SG Prime Services indices](https://wholesale.banking.societegenerale.com/en/prime-services-indices/) | 무료 | 추세추종·선물 운용 펀드 지수. | 응답 정상 |
| 가격 | [Stooq historical data](https://stooq.com/db/h/) | 무료 | 주식·지수·선물·외환의 일간과 분 단위 가격 묶음. | 자동 접근 거부(403) |
| 가격 | [Alpha Vantage](https://www.alphavantage.co/) | 일부 무료 | 주식·외환·암호화폐 가격과 기술적 지표 API. | 응답 정상 |
| 가격 | [Tiingo](https://www.tiingo.com/) | 일부 무료 | 주식 일간 가격과 뉴스 API. | 응답 정상 |
| 가격 | [Alpaca Markets](https://alpaca.markets/) | 일부 무료 | 미국 주식·옵션·암호화폐 시세와 주문 API. | 응답 정상 |
| 가격 | [Nasdaq Data Link](https://data.nasdaq.com/) | 일부 무료 | 가격·기초 자료·대체 데이터 판매 창구. 일부 자료는 무료다. | 응답 정상 |
| 암호화폐 | [Binance public data](https://data.binance.vision/) | 무료 | 현물·선물의 체결, 캔들, 호가 스냅샷 묶음. | 응답 정상 |
| 암호화폐 | [Tardis.dev](https://tardis.dev/) | 유료 | 암호화폐 거래소의 틱 단위 호가창 이력. | 응답 정상 |
| 틱·호가창 | [Databento](https://databento.com/) | 유료 | 미국 주식·선물·옵션의 틱과 호가창. 사용량 과금이다. | 응답 정상 |
| 틱·호가창 | [LOBSTER](https://lobsterdata.com/) | 유료 | 나스닥 종목의 호가창 재구성 자료. 학술 요금제가 있다. | 응답 정상 |
| 기관 구독 자료 | [WRDS](https://wrds-www.wharton.upenn.edu/) | 기관 구독 | 주가·재무·옵션·체결 자료를 묶어 제공하는 기관 구독 창구. | 응답 정상 |
| 기관 구독 자료 | [CRSP](https://www.crsp.org/) | 유료 | 상장폐지 종목을 포함한 미국 주식 수익률 표준 자료. | 응답 정상 |
| 기관 구독 자료 | [OptionMetrics](https://optionmetrics.com/) | 유료 | 옵션 가격과 내재 변동성 곡면 이력. | 응답 정상 |
| 기계학습용 자료 | [Dacheng Xiu research data](https://dachxiu.chicagobooth.edu/) | 무료 | 기계학습 수익률 예측 논문에 쓰인 종목 특성 자료. | 응답 정상 |
| 기계학습용 자료 | [Qlib data](https://github.com/microsoft/qlib) | 무료 | 플랫폼에 딸린 일간 가격 자료와 수집 스크립트. | 응답 정상 |
| 대회 자료 | [Kaggle: Optiver Realized Volatility Prediction](https://www.kaggle.com/competitions/optiver-realized-volatility-prediction) | 무료(가입) | 호가창과 체결 자료로 단기 실현 변동성을 예측하는 대회 자료. | 응답 정상 |
| 대회 자료 | [Kaggle: Optiver Trading at the Close](https://www.kaggle.com/competitions/optiver-trading-at-the-close) | 무료(가입) | 종가 경매 구간의 가격 움직임을 예측하는 대회 자료. | 응답 정상 |
| 대회 자료 | [Kaggle: Jane Street Market Prediction](https://www.kaggle.com/competitions/jane-street-market-prediction) | 무료(가입) | 익명화한 특성으로 거래 여부를 정하는 대회 자료. | 응답 정상 |
| 대회 자료 | [Kaggle: Jane Street Real-Time Market Data Forecasting](https://www.kaggle.com/competitions/jane-street-real-time-market-data-forecasting) | 무료(가입) | 익명화한 실시간 시장 자료 예측 대회 자료. | 응답 정상 |
| 대회 자료 | [Numerai](https://numer.ai/) | 무료(가입) | 익명화한 주식 특성으로 예측을 제출하는 상시 대회. | 응답 정상 |
| 논문 저장소 | [arXiv q-fin](https://arxiv.org/archive/q-fin) | 무료 | 계량 금융 분야 사전 공개 논문. | 응답 정상 |
| 논문 저장소 | [SSRN](https://www.ssrn.com/) | 무료 | 금융·회계 분야 작업 논문 저장소. | 자동 접근 거부(403) |
| 다른 목록 | [Quantpedia](https://quantpedia.com/) | 일부 무료 | 학술 논문 기반 전략 데이터베이스. 대부분 유료다. | 응답 정상 |
| 다른 목록 | [awesome-quant](https://github.com/wilsonfreitas/awesome-quant) | 무료 | 언어별 퀀트 라이브러리 목록. | 응답 정상 |
| 다른 목록 | [awesome-systematic-trading](https://github.com/paperswithbacktest/awesome-systematic-trading) | 무료 | 체계적 매매 관련 라이브러리·전략·자료 목록. | 응답 정상 |
| 다른 목록 | [QuantConnect Strategy Library](https://www.quantconnect.com/tutorials/strategy-library) | 무료 | 논문 기반 전략을 구현 코드와 함께 설명한 목록. | 응답 정상 |

[수집·검증 방법](methodology.md)
