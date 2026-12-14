# 공개 엔진·라이브러리에 내장된 구현

논문이 아니라 코드로 존재하는 구현을 모았습니다. 공개 저장소 9곳의 지정 경로를 GitHub API로 읽어 모듈 900개의 이름과 위치를 적었습니다. 코드 내용은 복사하지 않았고, 동작이나 수익성을 검증하지도 않았습니다.

| 출처 | 성격 | 라이선스 | 모듈 수 |
|---|---|---|---|
| [QuantConnect/Lean](https://github.com/QuantConnect/Lean) | 백테스트·실거래 엔진에 내장된 프레임워크 모형 | Apache-2.0 | 243 |
| [QuantConnect/Tutorials](https://github.com/QuantConnect/Tutorials) | 논문 기반 전략을 구현한 전략 라이브러리 예제 | Apache-2.0 | 84 |
| [microsoft/qlib](https://github.com/microsoft/qlib) | 플랫폼에 딸린 수익률 예측 모형 벤치마크 | MIT | 25 |
| [hummingbot/hummingbot](https://github.com/hummingbot/hummingbot) | 암호화폐 시장조성·차익 봇의 내장 전략 | Apache-2.0 | 46 |
| [freqtrade/freqtrade-strategies](https://github.com/freqtrade/freqtrade-strategies) | 암호화폐 봇 프레임워크의 커뮤니티 전략 모음 | GPL-3.0 | 64 |
| [pst-group/pysystemtrade](https://github.com/pst-group/pysystemtrade) | 선물 체계적 매매 프레임워크의 내장 매매 규칙 | GPL-3.0 | 8 |
| [je-suis-tm/quant-trading](https://github.com/je-suis-tm/quant-trading) | 전략별 백테스트 스크립트 모음 | Apache-2.0 | 12 |
| [lballabio/QuantLib](https://github.com/lballabio/QuantLib) | 파생상품 가격결정 라이브러리의 엔진과 모형 헤더 | 자체 라이선스 | 183 |
| [TA-Lib/ta-lib](https://github.com/TA-Lib/ta-lib) | 기술적 분석 함수 라이브러리의 함수 목록 | BSD-3-Clause | 235 |

## QuantConnect/Lean

| 모듈 | 종류 | 비고 |
|---|---|---|
| [BasePairsTradingAlphaModel](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Alphas/BasePairsTradingAlphaModel.cs) | 신호 모형 | cs, py |
| [ConstantAlphaModel](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Alphas/ConstantAlphaModel.cs) | 신호 모형 | cs, py |
| [EmaCrossAlphaModel](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Alphas/EmaCrossAlphaModel.cs) | 신호 모형 | cs, py |
| [HistoricalReturnsAlphaModel](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Alphas/HistoricalReturnsAlphaModel.cs) | 신호 모형 | cs, py |
| [MacdAlphaModel](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Alphas/MacdAlphaModel.cs) | 신호 모형 | cs, py |
| [PearsonCorrelationPairsTradingAlphaModel](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Alphas/PearsonCorrelationPairsTradingAlphaModel.cs) | 신호 모형 | cs, py |
| [RsiAlphaModel](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Alphas/RsiAlphaModel.cs) | 신호 모형 | cs, py |
| [AccumulativeInsightPortfolioConstructionModel](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Portfolio/AccumulativeInsightPortfolioConstructionModel.cs) | 포트폴리오 구성 모형 | cs, py |
| [AlphaStreamsPortfolioConstructionModel](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Portfolio/AlphaStreamsPortfolioConstructionModel.cs) | 포트폴리오 구성 모형 | cs |
| [BlackLittermanOptimizationPortfolioConstructionModel](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Portfolio/BlackLittermanOptimizationPortfolioConstructionModel.cs) | 포트폴리오 구성 모형 | cs, py |
| [ConfidenceWeightedPortfolioConstructionModel](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Portfolio/ConfidenceWeightedPortfolioConstructionModel.cs) | 포트폴리오 구성 모형 | cs, py |
| [EqualWeightingPortfolioConstructionModel](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Portfolio/EqualWeightingPortfolioConstructionModel.cs) | 포트폴리오 구성 모형 | cs, py |
| [InsightWeightingPortfolioConstructionModel](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Portfolio/InsightWeightingPortfolioConstructionModel.cs) | 포트폴리오 구성 모형 | cs, py |
| [MaximumSharpeRatioPortfolioOptimizer](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Portfolio/MaximumSharpeRatioPortfolioOptimizer.cs) | 포트폴리오 구성 모형 | cs, py |
| [MeanReversionPortfolioConstructionModel](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Portfolio/MeanReversionPortfolioConstructionModel.cs) | 포트폴리오 구성 모형 | cs, py |
| [MeanVarianceOptimizationPortfolioConstructionModel](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Portfolio/MeanVarianceOptimizationPortfolioConstructionModel.cs) | 포트폴리오 구성 모형 | cs, py |
| [MinimumVariancePortfolioOptimizer](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Portfolio/MinimumVariancePortfolioOptimizer.cs) | 포트폴리오 구성 모형 | cs, py |
| [RiskParityPortfolioConstructionModel](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Portfolio/RiskParityPortfolioConstructionModel.cs) | 포트폴리오 구성 모형 | cs, py |
| [RiskParityPortfolioOptimizer](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Portfolio/RiskParityPortfolioOptimizer.cs) | 포트폴리오 구성 모형 | cs, py |
| [SectorWeightingPortfolioConstructionModel](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Portfolio/SectorWeightingPortfolioConstructionModel.cs) | 포트폴리오 구성 모형 | cs, py |
| [UnconstrainedMeanVariancePortfolioOptimizer](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Portfolio/UnconstrainedMeanVariancePortfolioOptimizer.cs) | 포트폴리오 구성 모형 | cs, py |
| [SpreadExecutionModel](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Execution/SpreadExecutionModel.cs) | 집행 모형 | cs, py |
| [StandardDeviationExecutionModel](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Execution/StandardDeviationExecutionModel.cs) | 집행 모형 | cs, py |
| [VolumeWeightedAveragePriceExecutionModel](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Execution/VolumeWeightedAveragePriceExecutionModel.cs) | 집행 모형 | cs, py |
| [MaximumDrawdownPercentPerSecurity](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Risk/MaximumDrawdownPercentPerSecurity.cs) | 위험 관리 모형 | cs, py |
| [MaximumDrawdownPercentPortfolio](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Risk/MaximumDrawdownPercentPortfolio.cs) | 위험 관리 모형 | cs, py |
| [MaximumSectorExposureRiskManagementModel](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Risk/MaximumSectorExposureRiskManagementModel.cs) | 위험 관리 모형 | cs, py |
| [MaximumUnrealizedProfitPercentPerSecurity](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Risk/MaximumUnrealizedProfitPercentPerSecurity.cs) | 위험 관리 모형 | cs, py |
| [TrailingStopRiskManagementModel](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Framework/Risk/TrailingStopRiskManagementModel.cs) | 위험 관리 모형 | cs, py |
| [ContingentClaimsAnalysisDefaultPredictionAlpha](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Python/Alphas/ContingentClaimsAnalysisDefaultPredictionAlpha.py) | 신호 예제 | py |
| [GasAndCrudeOilEnergyCorrelationAlpha](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Python/Alphas/GasAndCrudeOilEnergyCorrelationAlpha.py) | 신호 예제 | py |
| [GlobalEquityMeanReversionIBSAlpha](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Python/Alphas/GlobalEquityMeanReversionIBSAlpha.py) | 신호 예제 | py |
| [GreenblattMagicFormulaAlpha](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Python/Alphas/GreenblattMagicFormulaAlpha.py) | 신호 예제 | py |
| [IntradayReversalCurrencyMarketsAlpha](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Python/Alphas/IntradayReversalCurrencyMarketsAlpha.py) | 신호 예제 | py |
| [MeanReversionLunchBreakAlpha](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Python/Alphas/MeanReversionLunchBreakAlpha.py) | 신호 예제 | py |
| [MortgageRateVolatilityAlpha](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Python/Alphas/MortgageRateVolatilityAlpha.py) | 신호 예제 | py |
| [PriceGapMeanReversionAlpha](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Python/Alphas/PriceGapMeanReversionAlpha.py) | 신호 예제 | py |
| [RebalancingLeveragedETFAlpha](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Python/Alphas/RebalancingLeveragedETFAlpha.py) | 신호 예제 | py |
| [ShareClassMeanReversionAlpha](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Python/Alphas/ShareClassMeanReversionAlpha.py) | 신호 예제 | py |
| [SykesShortMicroCapAlpha](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Python/Alphas/SykesShortMicroCapAlpha.py) | 신호 예제 | py |
| [TriangleExchangeRateArbitrageAlpha](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Python/Alphas/TriangleExchangeRateArbitrageAlpha.py) | 신호 예제 | py |
| [TripleLeverageETFPairVolatilityDecayAlpha](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Python/Alphas/TripleLeverageETFPairVolatilityDecayAlpha.py) | 신호 예제 | py |
| [VIXDualThrustAlpha](https://github.com/QuantConnect/Lean/blob/master/Algorithm.Python/Alphas/VIXDualThrustAlpha.py) | 신호 예제 | py |
| [AbsolutePriceOscillator](https://github.com/QuantConnect/Lean/blob/master/Indicators/AbsolutePriceOscillator.cs) | 지표 | cs |
| [AccelerationBands](https://github.com/QuantConnect/Lean/blob/master/Indicators/AccelerationBands.cs) | 지표 | cs |
| [AccumulationDistribution](https://github.com/QuantConnect/Lean/blob/master/Indicators/AccumulationDistribution.cs) | 지표 | cs |
| [AccumulationDistributionOscillator](https://github.com/QuantConnect/Lean/blob/master/Indicators/AccumulationDistributionOscillator.cs) | 지표 | cs |
| [AdvanceDeclineDifference](https://github.com/QuantConnect/Lean/blob/master/Indicators/AdvanceDeclineDifference.cs) | 지표 | cs |
| [AdvanceDeclineIndicator](https://github.com/QuantConnect/Lean/blob/master/Indicators/AdvanceDeclineIndicator.cs) | 지표 | cs |
| [AdvanceDeclineRatio](https://github.com/QuantConnect/Lean/blob/master/Indicators/AdvanceDeclineRatio.cs) | 지표 | cs |
| [AdvanceDeclineVolumeRatio](https://github.com/QuantConnect/Lean/blob/master/Indicators/AdvanceDeclineVolumeRatio.cs) | 지표 | cs |
| [Alpha](https://github.com/QuantConnect/Lean/blob/master/Indicators/Alpha.cs) | 지표 | cs |
| [ArmsIndex](https://github.com/QuantConnect/Lean/blob/master/Indicators/ArmsIndex.cs) | 지표 | cs |
| [ArnaudLegouxMovingAverage](https://github.com/QuantConnect/Lean/blob/master/Indicators/ArnaudLegouxMovingAverage.cs) | 지표 | cs |
| [AroonOscillator](https://github.com/QuantConnect/Lean/blob/master/Indicators/AroonOscillator.cs) | 지표 | cs |
| [AugenPriceSpike](https://github.com/QuantConnect/Lean/blob/master/Indicators/AugenPriceSpike.cs) | 지표 | cs |
| [AutoRegressiveIntegratedMovingAverage](https://github.com/QuantConnect/Lean/blob/master/Indicators/AutoRegressiveIntegratedMovingAverage.cs) | 지표 | cs |
| [AverageDirectionalIndex](https://github.com/QuantConnect/Lean/blob/master/Indicators/AverageDirectionalIndex.cs) | 지표 | cs |
| [AverageDirectionalMovementIndexRating](https://github.com/QuantConnect/Lean/blob/master/Indicators/AverageDirectionalMovementIndexRating.cs) | 지표 | cs |
| [AverageRange](https://github.com/QuantConnect/Lean/blob/master/Indicators/AverageRange.cs) | 지표 | cs |
| [AverageTrueRange](https://github.com/QuantConnect/Lean/blob/master/Indicators/AverageTrueRange.cs) | 지표 | cs |
| [AwesomeOscillator](https://github.com/QuantConnect/Lean/blob/master/Indicators/AwesomeOscillator.cs) | 지표 | cs |
| [BalanceOfPower](https://github.com/QuantConnect/Lean/blob/master/Indicators/BalanceOfPower.cs) | 지표 | cs |
| [Beta](https://github.com/QuantConnect/Lean/blob/master/Indicators/Beta.cs) | 지표 | cs |
| [BollingerBands](https://github.com/QuantConnect/Lean/blob/master/Indicators/BollingerBands.cs) | 지표 | cs |
| [ChaikinMoneyFlow](https://github.com/QuantConnect/Lean/blob/master/Indicators/ChaikinMoneyFlow.cs) | 지표 | cs |
| [ChaikinOscillator](https://github.com/QuantConnect/Lean/blob/master/Indicators/ChaikinOscillator.cs) | 지표 | cs |
| [ChandeKrollStop](https://github.com/QuantConnect/Lean/blob/master/Indicators/ChandeKrollStop.cs) | 지표 | cs |
| [ChandeMomentumOscillator](https://github.com/QuantConnect/Lean/blob/master/Indicators/ChandeMomentumOscillator.cs) | 지표 | cs |
| [ChoppinessIndex](https://github.com/QuantConnect/Lean/blob/master/Indicators/ChoppinessIndex.cs) | 지표 | cs |
| [CommodityChannelIndex](https://github.com/QuantConnect/Lean/blob/master/Indicators/CommodityChannelIndex.cs) | 지표 | cs |
| [ConnorsRelativeStrengthIndex](https://github.com/QuantConnect/Lean/blob/master/Indicators/ConnorsRelativeStrengthIndex.cs) | 지표 | cs |
| [CoppockCurve](https://github.com/QuantConnect/Lean/blob/master/Indicators/CoppockCurve.cs) | 지표 | cs |
| [Correlation](https://github.com/QuantConnect/Lean/blob/master/Indicators/Correlation.cs) | 지표 | cs |
| [Covariance](https://github.com/QuantConnect/Lean/blob/master/Indicators/Covariance.cs) | 지표 | cs |
| [CrossSectionalInformationCoefficient](https://github.com/QuantConnect/Lean/blob/master/Indicators/CrossSectionalInformationCoefficient.cs) | 지표 | cs |
| [DeMarkerIndicator](https://github.com/QuantConnect/Lean/blob/master/Indicators/DeMarkerIndicator.cs) | 지표 | cs |
| [Delta](https://github.com/QuantConnect/Lean/blob/master/Indicators/Delta.cs) | 지표 | cs |
| [DerivativeOscillator](https://github.com/QuantConnect/Lean/blob/master/Indicators/DerivativeOscillator.cs) | 지표 | cs |
| [DetrendedPriceOscillator](https://github.com/QuantConnect/Lean/blob/master/Indicators/DetrendedPriceOscillator.cs) | 지표 | cs |
| [DonchianChannel](https://github.com/QuantConnect/Lean/blob/master/Indicators/DonchianChannel.cs) | 지표 | cs |
| [DoubleExponentialMovingAverage](https://github.com/QuantConnect/Lean/blob/master/Indicators/DoubleExponentialMovingAverage.cs) | 지표 | cs |
| [EaseOfMovementValue](https://github.com/QuantConnect/Lean/blob/master/Indicators/EaseOfMovementValue.cs) | 지표 | cs |
| [ExponentialMovingAverage](https://github.com/QuantConnect/Lean/blob/master/Indicators/ExponentialMovingAverage.cs) | 지표 | cs |
| [FisherTransform](https://github.com/QuantConnect/Lean/blob/master/Indicators/FisherTransform.cs) | 지표 | cs |
| [ForceIndex](https://github.com/QuantConnect/Lean/blob/master/Indicators/ForceIndex.cs) | 지표 | cs |
| [FractalAdaptiveMovingAverage](https://github.com/QuantConnect/Lean/blob/master/Indicators/FractalAdaptiveMovingAverage.cs) | 지표 | cs |
| [Gamma](https://github.com/QuantConnect/Lean/blob/master/Indicators/Gamma.cs) | 지표 | cs |
| [HeikinAshi](https://github.com/QuantConnect/Lean/blob/master/Indicators/HeikinAshi.cs) | 지표 | cs |
| [HilbertTransform](https://github.com/QuantConnect/Lean/blob/master/Indicators/HilbertTransform.cs) | 지표 | cs |
| [HullMovingAverage](https://github.com/QuantConnect/Lean/blob/master/Indicators/HullMovingAverage.cs) | 지표 | cs |
| [HurstExponent](https://github.com/QuantConnect/Lean/blob/master/Indicators/HurstExponent.cs) | 지표 | cs |
| [IchimokuKinkoHyo](https://github.com/QuantConnect/Lean/blob/master/Indicators/IchimokuKinkoHyo.cs) | 지표 | cs |
| [ImpliedVolatility](https://github.com/QuantConnect/Lean/blob/master/Indicators/ImpliedVolatility.cs) | 지표 | cs |
| [InternalBarStrength](https://github.com/QuantConnect/Lean/blob/master/Indicators/InternalBarStrength.cs) | 지표 | cs |
| [IntradayVwap](https://github.com/QuantConnect/Lean/blob/master/Indicators/IntradayVwap.cs) | 지표 | cs |
| [KaufmanAdaptiveMovingAverage](https://github.com/QuantConnect/Lean/blob/master/Indicators/KaufmanAdaptiveMovingAverage.cs) | 지표 | cs |
| [KaufmanEfficiencyRatio](https://github.com/QuantConnect/Lean/blob/master/Indicators/KaufmanEfficiencyRatio.cs) | 지표 | cs |
| [KeltnerChannels](https://github.com/QuantConnect/Lean/blob/master/Indicators/KeltnerChannels.cs) | 지표 | cs |
| [KlingerVolumeOscillator](https://github.com/QuantConnect/Lean/blob/master/Indicators/KlingerVolumeOscillator.cs) | 지표 | cs |
| [KnowSureThing](https://github.com/QuantConnect/Lean/blob/master/Indicators/KnowSureThing.cs) | 지표 | cs |
| [LeastSquaresMovingAverage](https://github.com/QuantConnect/Lean/blob/master/Indicators/LeastSquaresMovingAverage.cs) | 지표 | cs |
| [LeastSquaresMovingAverageWithReference](https://github.com/QuantConnect/Lean/blob/master/Indicators/LeastSquaresMovingAverageWithReference.cs) | 지표 | cs |
| [LinearWeightedMovingAverage](https://github.com/QuantConnect/Lean/blob/master/Indicators/LinearWeightedMovingAverage.cs) | 지표 | cs |
| [LogReturn](https://github.com/QuantConnect/Lean/blob/master/Indicators/LogReturn.cs) | 지표 | cs |
| [MarketProfile](https://github.com/QuantConnect/Lean/blob/master/Indicators/MarketProfile.cs) | 지표 | cs |
| [MassIndex](https://github.com/QuantConnect/Lean/blob/master/Indicators/MassIndex.cs) | 지표 | cs |
| [Maximum](https://github.com/QuantConnect/Lean/blob/master/Indicators/Maximum.cs) | 지표 | cs |
| [McClellanOscillator](https://github.com/QuantConnect/Lean/blob/master/Indicators/McClellanOscillator.cs) | 지표 | cs |
| [McClellanSummationIndex](https://github.com/QuantConnect/Lean/blob/master/Indicators/McClellanSummationIndex.cs) | 지표 | cs |
| [McGinleyDynamic](https://github.com/QuantConnect/Lean/blob/master/Indicators/McGinleyDynamic.cs) | 지표 | cs |
| [MeanAbsoluteDeviation](https://github.com/QuantConnect/Lean/blob/master/Indicators/MeanAbsoluteDeviation.cs) | 지표 | cs |
| [MesaAdaptiveMovingAverage](https://github.com/QuantConnect/Lean/blob/master/Indicators/MesaAdaptiveMovingAverage.cs) | 지표 | cs |
| [MidPoint](https://github.com/QuantConnect/Lean/blob/master/Indicators/MidPoint.cs) | 지표 | cs |
| [MidPrice](https://github.com/QuantConnect/Lean/blob/master/Indicators/MidPrice.cs) | 지표 | cs |
| [Minimum](https://github.com/QuantConnect/Lean/blob/master/Indicators/Minimum.cs) | 지표 | cs |
| [Momentum](https://github.com/QuantConnect/Lean/blob/master/Indicators/Momentum.cs) | 지표 | cs |
| [MomentumPercent](https://github.com/QuantConnect/Lean/blob/master/Indicators/MomentumPercent.cs) | 지표 | cs |
| [Momersion](https://github.com/QuantConnect/Lean/blob/master/Indicators/Momersion.cs) | 지표 | cs |
| [MomersionIndicator](https://github.com/QuantConnect/Lean/blob/master/Indicators/MomersionIndicator.cs) | 지표 | cs |
| [MoneyFlowIndex](https://github.com/QuantConnect/Lean/blob/master/Indicators/MoneyFlowIndex.cs) | 지표 | cs |
| [MovingAverageConvergenceDivergence](https://github.com/QuantConnect/Lean/blob/master/Indicators/MovingAverageConvergenceDivergence.cs) | 지표 | cs |
| [NewHighsNewLows](https://github.com/QuantConnect/Lean/blob/master/Indicators/NewHighsNewLows.cs) | 지표 | cs |
| [NewHighsNewLowsVolume](https://github.com/QuantConnect/Lean/blob/master/Indicators/NewHighsNewLowsVolume.cs) | 지표 | cs |
| [NormalizedAverageTrueRange](https://github.com/QuantConnect/Lean/blob/master/Indicators/NormalizedAverageTrueRange.cs) | 지표 | cs |
| [OnBalanceVolume](https://github.com/QuantConnect/Lean/blob/master/Indicators/OnBalanceVolume.cs) | 지표 | cs |
| [ParabolicStopAndReverse](https://github.com/QuantConnect/Lean/blob/master/Indicators/ParabolicStopAndReverse.cs) | 지표 | cs |
| [ParabolicStopAndReverseExtended](https://github.com/QuantConnect/Lean/blob/master/Indicators/ParabolicStopAndReverseExtended.cs) | 지표 | cs |
| [PercentagePriceOscillator](https://github.com/QuantConnect/Lean/blob/master/Indicators/PercentagePriceOscillator.cs) | 지표 | cs |
| [PivotPointsHighLow](https://github.com/QuantConnect/Lean/blob/master/Indicators/PivotPointsHighLow.cs) | 지표 | cs |
| [PremierStochasticOscillator](https://github.com/QuantConnect/Lean/blob/master/Indicators/PremierStochasticOscillator.cs) | 지표 | cs |
| [RateOfChange](https://github.com/QuantConnect/Lean/blob/master/Indicators/RateOfChange.cs) | 지표 | cs |
| [RateOfChangePercent](https://github.com/QuantConnect/Lean/blob/master/Indicators/RateOfChangePercent.cs) | 지표 | cs |
| [RateOfChangeRatio](https://github.com/QuantConnect/Lean/blob/master/Indicators/RateOfChangeRatio.cs) | 지표 | cs |
| [RegressionChannel](https://github.com/QuantConnect/Lean/blob/master/Indicators/RegressionChannel.cs) | 지표 | cs |
| [RelativeDailyVolume](https://github.com/QuantConnect/Lean/blob/master/Indicators/RelativeDailyVolume.cs) | 지표 | cs |
| [RelativeMovingAverage](https://github.com/QuantConnect/Lean/blob/master/Indicators/RelativeMovingAverage.cs) | 지표 | cs |
| [RelativeStrengthIndex](https://github.com/QuantConnect/Lean/blob/master/Indicators/RelativeStrengthIndex.cs) | 지표 | cs |
| [RelativeVigorIndex](https://github.com/QuantConnect/Lean/blob/master/Indicators/RelativeVigorIndex.cs) | 지표 | cs |
| [RelativeVigorIndexSignal](https://github.com/QuantConnect/Lean/blob/master/Indicators/RelativeVigorIndexSignal.cs) | 지표 | cs |
| [Rho](https://github.com/QuantConnect/Lean/blob/master/Indicators/Rho.cs) | 지표 | cs |
| [RogersSatchellVolatility](https://github.com/QuantConnect/Lean/blob/master/Indicators/RogersSatchellVolatility.cs) | 지표 | cs |
| [SchaffTrendCycle](https://github.com/QuantConnect/Lean/blob/master/Indicators/SchaffTrendCycle.cs) | 지표 | cs |
| [SharpeRatio](https://github.com/QuantConnect/Lean/blob/master/Indicators/SharpeRatio.cs) | 지표 | cs |
| [SimpleMovingAverage](https://github.com/QuantConnect/Lean/blob/master/Indicators/SimpleMovingAverage.cs) | 지표 | cs |
| [SmoothedOnBalanceVolume](https://github.com/QuantConnect/Lean/blob/master/Indicators/SmoothedOnBalanceVolume.cs) | 지표 | cs |
| [SortinoRatio](https://github.com/QuantConnect/Lean/blob/master/Indicators/SortinoRatio.cs) | 지표 | cs |
| [SqueezeMomentum](https://github.com/QuantConnect/Lean/blob/master/Indicators/SqueezeMomentum.cs) | 지표 | cs |
| [StandardDeviation](https://github.com/QuantConnect/Lean/blob/master/Indicators/StandardDeviation.cs) | 지표 | cs |
| [Stochastic](https://github.com/QuantConnect/Lean/blob/master/Indicators/Stochastic.cs) | 지표 | cs |
| [StochasticRelativeStrengthIndex](https://github.com/QuantConnect/Lean/blob/master/Indicators/StochasticRelativeStrengthIndex.cs) | 지표 | cs |
| [Sum](https://github.com/QuantConnect/Lean/blob/master/Indicators/Sum.cs) | 지표 | cs |
| [SuperTrend](https://github.com/QuantConnect/Lean/blob/master/Indicators/SuperTrend.cs) | 지표 | cs |
| [SwissArmyKnife](https://github.com/QuantConnect/Lean/blob/master/Indicators/SwissArmyKnife.cs) | 지표 | cs |
| [T3MovingAverage](https://github.com/QuantConnect/Lean/blob/master/Indicators/T3MovingAverage.cs) | 지표 | cs |
| [TargetDownsideDeviation](https://github.com/QuantConnect/Lean/blob/master/Indicators/TargetDownsideDeviation.cs) | 지표 | cs |
| [Theta](https://github.com/QuantConnect/Lean/blob/master/Indicators/Theta.cs) | 지표 | cs |
| [TimeProfile](https://github.com/QuantConnect/Lean/blob/master/Indicators/TimeProfile.cs) | 지표 | cs |
| [TimeSeriesForecast](https://github.com/QuantConnect/Lean/blob/master/Indicators/TimeSeriesForecast.cs) | 지표 | cs |
| [TimeSeriesInformationCoefficient](https://github.com/QuantConnect/Lean/blob/master/Indicators/TimeSeriesInformationCoefficient.cs) | 지표 | cs |
| [TomDemarkSequential](https://github.com/QuantConnect/Lean/blob/master/Indicators/TomDemarkSequential.cs) | 지표 | cs |
| [TriangularMovingAverage](https://github.com/QuantConnect/Lean/blob/master/Indicators/TriangularMovingAverage.cs) | 지표 | cs |
| [TripleExponentialMovingAverage](https://github.com/QuantConnect/Lean/blob/master/Indicators/TripleExponentialMovingAverage.cs) | 지표 | cs |
| [Trix](https://github.com/QuantConnect/Lean/blob/master/Indicators/Trix.cs) | 지표 | cs |
| [TrueRange](https://github.com/QuantConnect/Lean/blob/master/Indicators/TrueRange.cs) | 지표 | cs |
| [TrueStrengthIndex](https://github.com/QuantConnect/Lean/blob/master/Indicators/TrueStrengthIndex.cs) | 지표 | cs |
| [UltimateOscillator](https://github.com/QuantConnect/Lean/blob/master/Indicators/UltimateOscillator.cs) | 지표 | cs |
| [ValueAtRisk](https://github.com/QuantConnect/Lean/blob/master/Indicators/ValueAtRisk.cs) | 지표 | cs |
| [VariableIndexDynamicAverage](https://github.com/QuantConnect/Lean/blob/master/Indicators/VariableIndexDynamicAverage.cs) | 지표 | cs |
| [Variance](https://github.com/QuantConnect/Lean/blob/master/Indicators/Variance.cs) | 지표 | cs |
| [Vega](https://github.com/QuantConnect/Lean/blob/master/Indicators/Vega.cs) | 지표 | cs |
| [VolumeProfile](https://github.com/QuantConnect/Lean/blob/master/Indicators/VolumeProfile.cs) | 지표 | cs |
| [VolumeWeightedAveragePriceIndicator](https://github.com/QuantConnect/Lean/blob/master/Indicators/VolumeWeightedAveragePriceIndicator.cs) | 지표 | cs |
| [VolumeWeightedMovingAverage](https://github.com/QuantConnect/Lean/blob/master/Indicators/VolumeWeightedMovingAverage.cs) | 지표 | cs |
| [Vortex](https://github.com/QuantConnect/Lean/blob/master/Indicators/Vortex.cs) | 지표 | cs |
| [WaveTrendOscillator](https://github.com/QuantConnect/Lean/blob/master/Indicators/WaveTrendOscillator.cs) | 지표 | cs |
| [WilderAccumulativeSwingIndex](https://github.com/QuantConnect/Lean/blob/master/Indicators/WilderAccumulativeSwingIndex.cs) | 지표 | cs |
| [WilderMovingAverage](https://github.com/QuantConnect/Lean/blob/master/Indicators/WilderMovingAverage.cs) | 지표 | cs |
| [WilderSwingIndex](https://github.com/QuantConnect/Lean/blob/master/Indicators/WilderSwingIndex.cs) | 지표 | cs |
| [WilliamsPercentR](https://github.com/QuantConnect/Lean/blob/master/Indicators/WilliamsPercentR.cs) | 지표 | cs |
| [ZeroLagExponentialMovingAverage](https://github.com/QuantConnect/Lean/blob/master/Indicators/ZeroLagExponentialMovingAverage.cs) | 지표 | cs |
| [ZigZag](https://github.com/QuantConnect/Lean/blob/master/Indicators/ZigZag.cs) | 지표 | cs |
| [AbandonedBaby](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/AbandonedBaby.cs) | 캔들 패턴 | cs |
| [AdvanceBlock](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/AdvanceBlock.cs) | 캔들 패턴 | cs |
| [BeltHold](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/BeltHold.cs) | 캔들 패턴 | cs |
| [Breakaway](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/Breakaway.cs) | 캔들 패턴 | cs |
| [ClosingMarubozu](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/ClosingMarubozu.cs) | 캔들 패턴 | cs |
| [ConcealedBabySwallow](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/ConcealedBabySwallow.cs) | 캔들 패턴 | cs |
| [Counterattack](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/Counterattack.cs) | 캔들 패턴 | cs |
| [DarkCloudCover](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/DarkCloudCover.cs) | 캔들 패턴 | cs |
| [Doji](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/Doji.cs) | 캔들 패턴 | cs |
| [DojiStar](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/DojiStar.cs) | 캔들 패턴 | cs |
| [DragonflyDoji](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/DragonflyDoji.cs) | 캔들 패턴 | cs |
| [Engulfing](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/Engulfing.cs) | 캔들 패턴 | cs |
| [EveningDojiStar](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/EveningDojiStar.cs) | 캔들 패턴 | cs |
| [EveningStar](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/EveningStar.cs) | 캔들 패턴 | cs |
| [GapSideBySideWhite](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/GapSideBySideWhite.cs) | 캔들 패턴 | cs |
| [GravestoneDoji](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/GravestoneDoji.cs) | 캔들 패턴 | cs |
| [Hammer](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/Hammer.cs) | 캔들 패턴 | cs |
| [HangingMan](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/HangingMan.cs) | 캔들 패턴 | cs |
| [Harami](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/Harami.cs) | 캔들 패턴 | cs |
| [HaramiCross](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/HaramiCross.cs) | 캔들 패턴 | cs |
| [HighWaveCandle](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/HighWaveCandle.cs) | 캔들 패턴 | cs |
| [Hikkake](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/Hikkake.cs) | 캔들 패턴 | cs |
| [HikkakeModified](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/HikkakeModified.cs) | 캔들 패턴 | cs |
| [HomingPigeon](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/HomingPigeon.cs) | 캔들 패턴 | cs |
| [IdenticalThreeCrows](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/IdenticalThreeCrows.cs) | 캔들 패턴 | cs |
| [InNeck](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/InNeck.cs) | 캔들 패턴 | cs |
| [InvertedHammer](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/InvertedHammer.cs) | 캔들 패턴 | cs |
| [Kicking](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/Kicking.cs) | 캔들 패턴 | cs |
| [KickingByLength](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/KickingByLength.cs) | 캔들 패턴 | cs |
| [LadderBottom](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/LadderBottom.cs) | 캔들 패턴 | cs |
| [LongLeggedDoji](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/LongLeggedDoji.cs) | 캔들 패턴 | cs |
| [LongLineCandle](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/LongLineCandle.cs) | 캔들 패턴 | cs |
| [Marubozu](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/Marubozu.cs) | 캔들 패턴 | cs |
| [MatHold](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/MatHold.cs) | 캔들 패턴 | cs |
| [MatchingLow](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/MatchingLow.cs) | 캔들 패턴 | cs |
| [MorningDojiStar](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/MorningDojiStar.cs) | 캔들 패턴 | cs |
| [MorningStar](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/MorningStar.cs) | 캔들 패턴 | cs |
| [OnNeck](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/OnNeck.cs) | 캔들 패턴 | cs |
| [Piercing](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/Piercing.cs) | 캔들 패턴 | cs |
| [RickshawMan](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/RickshawMan.cs) | 캔들 패턴 | cs |
| [RiseFallThreeMethods](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/RiseFallThreeMethods.cs) | 캔들 패턴 | cs |
| [SeparatingLines](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/SeparatingLines.cs) | 캔들 패턴 | cs |
| [ShootingStar](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/ShootingStar.cs) | 캔들 패턴 | cs |
| [ShortLineCandle](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/ShortLineCandle.cs) | 캔들 패턴 | cs |
| [SpinningTop](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/SpinningTop.cs) | 캔들 패턴 | cs |
| [StalledPattern](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/StalledPattern.cs) | 캔들 패턴 | cs |
| [StickSandwich](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/StickSandwich.cs) | 캔들 패턴 | cs |
| [Takuri](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/Takuri.cs) | 캔들 패턴 | cs |
| [TasukiGap](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/TasukiGap.cs) | 캔들 패턴 | cs |
| [ThreeBlackCrows](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/ThreeBlackCrows.cs) | 캔들 패턴 | cs |
| [ThreeInside](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/ThreeInside.cs) | 캔들 패턴 | cs |
| [ThreeLineStrike](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/ThreeLineStrike.cs) | 캔들 패턴 | cs |
| [ThreeOutside](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/ThreeOutside.cs) | 캔들 패턴 | cs |
| [ThreeStarsInSouth](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/ThreeStarsInSouth.cs) | 캔들 패턴 | cs |
| [ThreeWhiteSoldiers](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/ThreeWhiteSoldiers.cs) | 캔들 패턴 | cs |
| [Thrusting](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/Thrusting.cs) | 캔들 패턴 | cs |
| [Tristar](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/Tristar.cs) | 캔들 패턴 | cs |
| [TwoCrows](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/TwoCrows.cs) | 캔들 패턴 | cs |
| [UniqueThreeRiver](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/UniqueThreeRiver.cs) | 캔들 패턴 | cs |
| [UpDownGapThreeMethods](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/UpDownGapThreeMethods.cs) | 캔들 패턴 | cs |
| [UpsideGapTwoCrows](https://github.com/QuantConnect/Lean/blob/master/Indicators/CandlestickPatterns/UpsideGapTwoCrows.cs) | 캔들 패턴 | cs |

## QuantConnect/Tutorials

| 모듈 | 종류 | 비고 |
|---|---|---|
| [01 CAPM Alpha Ranking Strategy on Dow 30 Companies](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/01%20CAPM%20Alpha%20Ranking%20Strategy%20on%20Dow%2030%20Companies) | 전략 구현 예제 |  |
| [02 Combining Mean Reversion and Momentum in Forex Market](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/02%20Combining%20Mean%20Reversion%20and%20Momentum%20in%20Forex%20Market) | 전략 구현 예제 |  |
| [03 Pairs Trading-Copula vs Cointegration](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/03%20Pairs%20Trading-Copula%20vs%20Cointegration) | 전략 구현 예제 |  |
| [04 The Dynamic Breakout II Strategy](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/04%20The%20Dynamic%20Breakout%20II%20Strategy) | 전략 구현 예제 |  |
| [05 Dual Thrust Trading Algorithm](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/05%20Dual%20Thrust%20Trading%20Algorithm) | 전략 구현 예제 |  |
| [06 Can Crude Oil Predict Equity Returns](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/06%20Can%20Crude%20Oil%20Predict%20Equity%20Returns) | 전략 구현 예제 |  |
| [07 Intraday Dynamic Pairs Trading using Correlation and Cointegration Approach](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/07%20Intraday%20Dynamic%20Pairs%20Trading%20using%20Correlation%20and%20Cointegration%20Approach) | 전략 구현 예제 |  |
| [08 The Momentum Strategy Based on the Low Frequency Component of Forex Market](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/08%20The%20Momentum%20Strategy%20Based%20on%20the%20Low%20Frequency%20Component%20of%20Forex%20Market) | 전략 구현 예제 |  |
| [09 Stock Selection Strategy Based on Fundamental Factors](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/09%20Stock%20Selection%20Strategy%20Based%20on%20Fundamental%20Factors) | 전략 구현 예제 |  |
| [10 Short-Term Reversal Strategy in Stocks](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/10%20Short-Term%20Reversal%20Strategy%20in%20Stocks) | 전략 구현 예제 |  |
| [100 Trading with WTI BRENT Spread](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/100%20Trading%20with%20WTI%20BRENT%20Spread) | 전략 구현 예제 |  |
| [102 Option Expiration Week Effect](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/102%20Option%20Expiration%20Week%20Effect) | 전략 구현 예제 |  |
| [1023 Intraday Arbitrage Between Index ETFs](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/1023%20Intraday%20Arbitrage%20Between%20Index%20ETFs) | 전략 구현 예제 |  |
| [1024 Forecasting Stock Prices using a Temporal CNN Model](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/1024%20Forecasting%20Stock%20Prices%20using%20a%20Temporal%20CNN%20Model) | 전략 구현 예제 |  |
| [1025 Leveraged ETFs with Systematic Risk Management](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/1025%20Leveraged%20ETFs%20with%20Systematic%20Risk%20Management) | 전략 구현 예제 |  |
| [1026 Intraday ETF Momentum](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/1026%20Intraday%20ETF%20Momentum) | 전략 구현 예제 |  |
| [1027 Using News Sentiment to Predict Price Direction of Drug Manufacturers](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/1027%20Using%20News%20Sentiment%20to%20Predict%20Price%20Direction%20of%20Drug%20Manufacturers) | 전략 구현 예제 |  |
| [1028 Ichimoku Clouds in the Energy Sector](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/1028%20Ichimoku%20Clouds%20in%20the%20Energy%20Sector) | 전략 구현 예제 |  |
| [1029 Optimal Pairs Trading](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/1029%20Optimal%20Pairs%20Trading) | 전략 구현 예제 |  |
| [1030 G-Score Investing](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/1030%20G-Score%20Investing) | 전략 구현 예제 |  |
| [1031 SVM Wavelet Forecasting](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/1031%20SVM%20Wavelet%20Forecasting) | 전략 구현 예제 |  |
| [1033 Gradient Boosting Model](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/1033%20Gradient%20Boosting%20Model) | 전략 구현 예제 |  |
| [1036 Gaussian Naive Bayes Model](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/1036%20Gaussian%20Naive%20Bayes%20Model) | 전략 구현 예제 |  |
| [11 Fundamental Factor Long Short Strategy](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/11%20Fundamental%20Factor%20Long%20Short%20Strategy) | 전략 구현 예제 |  |
| [113 January Barometer](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/113%20January%20Barometer) | 전략 구현 예제 |  |
| [114 January Effect in Stocks](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/114%20January%20Effect%20in%20Stocks) | 전략 구현 예제 |  |
| [118 Time Series Momentum Effect](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/118%20Time%20Series%20Momentum%20Effect) | 전략 구현 예제 |  |
| [12 Asset Class Trend Following](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/12%20Asset%20Class%20Trend%20Following) | 전략 구현 예제 |  |
| [125 12 Month Cycle in Cross-Section of Stocks Returns](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/125%2012%20Month%20Cycle%20in%20Cross-Section%20of%20Stocks%20Returns) | 전략 구현 예제 |  |
| [13 Asset Class Momentum](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/13%20Asset%20Class%20Momentum) | 전략 구현 예제 |  |
| [136 Residual Momentum](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/136%20Residual%20Momentum) | 전략 구현 예제 |  |
| [14 Sector Momentum](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/14%20Sector%20Momentum) | 전략 구현 예제 |  |
| [15 Short Term Reversal](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/15%20Short%20Term%20Reversal) | 전략 구현 예제 |  |
| [152 Momentum Effect in REITs](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/152%20Momentum%20Effect%20in%20REITs) | 전략 구현 예제 |  |
| [155 Momentum and Reversal Combined with Volatility Effect in Stocks](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/155%20Momentum%20and%20Reversal%20Combined%20with%20Volatility%20Effect%20in%20Stocks) | 전략 구현 예제 |  |
| [16 Overnight Anomaly](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/16%20Overnight%20Anomaly) | 전략 구현 예제 |  |
| [162 Momentum Effect in Stocks in Small Portfolios](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/162%20Momentum%20Effect%20in%20Stocks%20in%20Small%20Portfolios) | 전략 구현 예제 |  |
| [17 Forex Momentum](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/17%20Forex%20Momentum) | 전략 구현 예제 |  |
| [18 Volatility Effect in Stocks](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/18%20Volatility%20Effect%20in%20Stocks) | 전략 구현 예제 |  |
| [19 Pairs Trading with Stocks](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/19%20Pairs%20Trading%20with%20Stocks) | 전략 구현 예제 |  |
| [198 Exploiting Term Structure of VIX Futures](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/198%20Exploiting%20Term%20Structure%20of%20VIX%20Futures) | 전략 구현 예제 |  |
| [199 ROA Effect within Stocks](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/199%20ROA%20Effect%20within%20Stocks) | 전략 구현 예제 |  |
| [20 Forex Carry Trade](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/20%20Forex%20Carry%20Trade) | 전략 구현 예제 |  |
| [207 Value Effect within Countries](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/207%20Value%20Effect%20within%20Countries) | 전략 구현 예제 |  |
| [21 Momentum Effect in Stocks](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/21%20Momentum%20Effect%20in%20Stocks) | 전략 구현 예제 |  |
| [211 Mean-Reversion Statistical Arbitrage Strategy in Stocks](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/211%20Mean-Reversion%20Statistical%20Arbitrage%20Strategy%20in%20Stocks) | 전략 구현 예제 |  |
| [22 Momentum Effect in Country Equity Indexes](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/22%20Momentum%20Effect%20in%20Country%20Equity%20Indexes) | 전략 구현 예제 |  |
| [229 Earnings Quality Factor](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/229%20Earnings%20Quality%20Factor) | 전략 구현 예제 |  |
| [23 Mean Reversion Effect in Country Equity Indexes](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/23%20Mean%20Reversion%20Effect%20in%20Country%20Equity%20Indexes) | 전략 구현 예제 |  |
| [24 Liquidity Effect in Stocks](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/24%20Liquidity%20Effect%20in%20Stocks) | 전략 구현 예제 |  |
| [25 Volatility Risk Premium Effect](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/25%20Volatility%20Risk%20Premium%20Effect) | 전략 구현 예제 |  |
| [26 Quantpedia](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/26%20Quantpedia) | 전략 구현 예제 |  |
| [269 Seasonality Effect based on Same-Calendar Month Returns](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/269%20Seasonality%20Effect%20based%20on%20Same-Calendar%20Month%20Returns) | 전략 구현 예제 |  |
| [27 Momentum Effect in Commodities Futures](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/27%20Momentum%20Effect%20in%20Commodities%20Futures) | 전략 구현 예제 |  |
| [270 Risk Premia in Forex Markets](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/270%20Risk%20Premia%20in%20Forex%20Markets) | 전략 구현 예제 |  |
| [271 Price and Earning Momentum](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/271%20Price%20and%20Earning%20Momentum) | 전략 구현 예제 |  |
| [28 Small Capitalization Stocks Premium Anomaly](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/28%20Small%20Capitalization%20Stocks%20Premium%20Anomaly) | 전략 구현 예제 |  |
| [29 Term Structure Effect in Commodities](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/29%20Term%20Structure%20Effect%20in%20Commodities) | 전략 구현 예제 |  |
| [30 Momentum Effect Combined with Term Structure in Commodities](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/30%20Momentum%20Effect%20Combined%20with%20Term%20Structure%20in%20Commodities) | 전략 구현 예제 |  |
| [31 Book-to-Market Value Anomaly](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/31%20Book-to-Market%20Value%20Anomaly) | 전략 구현 예제 |  |
| [32 Gold Market Timing](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/32%20Gold%20Market%20Timing) | 전략 구현 예제 |  |
| [33 Paired Switching](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/33%20Paired%20Switching) | 전략 구현 예제 |  |
| [34 Momentum-Short Term Reversal Strategy](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/34%20Momentum-Short%20Term%20Reversal%20Strategy) | 전략 구현 예제 |  |
| [35 Turn of the Month in Equity Indexes](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/35%20Turn%20of%20the%20Month%20in%20Equity%20Indexes) | 전략 구현 예제 |  |
| [353 Fama French Five Factors](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/353%20Fama%20French%20Five%20Factors) | 전략 구현 예제 |  |
| [354 Expected Idiosyncratic Skewness](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/354%20Expected%20Idiosyncratic%20Skewness) | 전략 구현 예제 |  |
| [355 Standardized Unexpected Earnings](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/355%20Standardized%20Unexpected%20Earnings) | 전략 구현 예제 |  |
| [356 Improved Momentum Strategy on Commodities Futures](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/356%20Improved%20Momentum%20Strategy%20on%20Commodities%20Futures) | 전략 구현 예제 |  |
| [357 Commodities Futures Trend Following](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/357%20Commodities%20Futures%20Trend%20Following) | 전략 구현 예제 |  |
| [36 Sentiment and Style Rotation Effect in Stocks](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/36%20Sentiment%20and%20Style%20Rotation%20Effect%20in%20Stocks) | 전략 구현 예제 |  |
| [37 Momentum and State of Market Filters](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/37%20Momentum%20and%20State%20of%20Market%20Filters) | 전략 구현 예제 |  |
| [38 Accrual Anomaly](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/38%20Accrual%20Anomaly) | 전략 구현 예제 |  |
| [39 Asset Growth Effect](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/39%20Asset%20Growth%20Effect) | 전략 구현 예제 |  |
| [40 Pairs Trading with Country ETFs](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/40%20Pairs%20Trading%20with%20Country%20ETFs) | 전략 구현 예제 |  |
| [58 VIX Predicts Stock Index Returns](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/58%20VIX%20Predicts%20Stock%20Index%20Returns) | 전략 구현 예제 |  |
| [61 Lunar Cycle in Equity Market](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/61%20Lunar%20Cycle%20in%20Equity%20Market) | 전략 구현 예제 |  |
| [66 Combining Momentum Effect with Volume](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/66%20Combining%20Momentum%20Effect%20with%20Volume) | 전략 구현 예제 |  |
| [71 Short Term Reversal with Futures](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/71%20Short%20Term%20Reversal%20with%20Futures) | 전략 구현 예제 |  |
| [77 Beta Factors in Stocks](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/77%20Beta%20Factors%20in%20Stocks) | 전략 구현 예제 |  |
| [78 Beta Factor in Country Equity Indexes](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/78%20Beta%20Factor%20in%20Country%20Equity%20Indexes) | 전략 구현 예제 |  |
| [83 Pre-Holiday Effect](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/83%20Pre-Holiday%20Effect) | 전략 구현 예제 |  |
| [85 Momentum in Mutual Fund Returns](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/85%20Momentum%20in%20Mutual%20Fund%20Returns) | 전략 구현 예제 |  |
| [91 Momentum and Style Rotation Effect](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/91%20Momentum%20and%20Style%20Rotation%20Effect) | 전략 구현 예제 |  |
| [92 Price Earnings Anomaly](https://github.com/QuantConnect/Tutorials/tree/master/04%20Strategy%20Library/92%20Price%20Earnings%20Anomaly) | 전략 구현 예제 |  |

## microsoft/qlib

| 모듈 | 종류 | 비고 |
|---|---|---|
| [ADARNN](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/ADARNN) | 예측 모형 |  |
| [ADD](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/ADD) | 예측 모형 |  |
| [ALSTM](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/ALSTM) | 예측 모형 |  |
| [CatBoost](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/CatBoost) | 예측 모형 |  |
| [DoubleEnsemble](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/DoubleEnsemble) | 예측 모형 |  |
| [GATs](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/GATs) | 예측 모형 |  |
| [GRU](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/GRU) | 예측 모형 |  |
| [GeneralPtNN](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/GeneralPtNN) | 예측 모형 |  |
| [HIST](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/HIST) | 예측 모형 |  |
| [IGMTF](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/IGMTF) | 예측 모형 |  |
| [KRNN](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/KRNN) | 예측 모형 |  |
| [LSTM](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/LSTM) | 예측 모형 |  |
| [LightGBM](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/LightGBM) | 예측 모형 |  |
| [Linear](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/Linear) | 예측 모형 |  |
| [Localformer](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/Localformer) | 예측 모형 |  |
| [MLP](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/MLP) | 예측 모형 |  |
| [SFM](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/SFM) | 예측 모형 |  |
| [Sandwich](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/Sandwich) | 예측 모형 |  |
| [TCN](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/TCN) | 예측 모형 |  |
| [TCTS](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/TCTS) | 예측 모형 |  |
| [TFT](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/TFT) | 예측 모형 |  |
| [TRA](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/TRA) | 예측 모형 |  |
| [TabNet](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/TabNet) | 예측 모형 |  |
| [Transformer](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/Transformer) | 예측 모형 |  |
| [XGBoost](https://github.com/microsoft/qlib/tree/main/examples/benchmarks/XGBoost) | 예측 모형 |  |

## hummingbot/hummingbot

| 모듈 | 종류 | 비고 |
|---|---|---|
| [amm_arb](https://github.com/hummingbot/hummingbot/tree/master/hummingbot/strategy/amm_arb) | 전략 |  |
| [avellaneda_market_making](https://github.com/hummingbot/hummingbot/tree/master/hummingbot/strategy/avellaneda_market_making) | 전략 |  |
| [cross_exchange_market_making](https://github.com/hummingbot/hummingbot/tree/master/hummingbot/strategy/cross_exchange_market_making) | 전략 |  |
| [cross_exchange_mining](https://github.com/hummingbot/hummingbot/tree/master/hummingbot/strategy/cross_exchange_mining) | 전략 |  |
| [hedge](https://github.com/hummingbot/hummingbot/tree/master/hummingbot/strategy/hedge) | 전략 |  |
| [liquidity_mining](https://github.com/hummingbot/hummingbot/tree/master/hummingbot/strategy/liquidity_mining) | 전략 |  |
| [perpetual_market_making](https://github.com/hummingbot/hummingbot/tree/master/hummingbot/strategy/perpetual_market_making) | 전략 |  |
| [pure_market_making](https://github.com/hummingbot/hummingbot/tree/master/hummingbot/strategy/pure_market_making) | 전략 |  |
| [spot_perpetual_arbitrage](https://github.com/hummingbot/hummingbot/tree/master/hummingbot/strategy/spot_perpetual_arbitrage) | 전략 |  |
| [dman_maker_v2](https://github.com/hummingbot/hummingbot/blob/master/controllers/market_making/dman_maker_v2.py) | 전략 제어기 | py |
| [pmm_dynamic](https://github.com/hummingbot/hummingbot/blob/master/controllers/market_making/pmm_dynamic.py) | 전략 제어기 | py |
| [pmm_simple](https://github.com/hummingbot/hummingbot/blob/master/controllers/market_making/pmm_simple.py) | 전략 제어기 | py |
| [ai_livestream](https://github.com/hummingbot/hummingbot/blob/master/controllers/directional_trading/ai_livestream.py) | 전략 제어기 | py |
| [bollinger_v1](https://github.com/hummingbot/hummingbot/blob/master/controllers/directional_trading/bollinger_v1.py) | 전략 제어기 | py |
| [bollinger_v2](https://github.com/hummingbot/hummingbot/blob/master/controllers/directional_trading/bollinger_v2.py) | 전략 제어기 | py |
| [bollingrid](https://github.com/hummingbot/hummingbot/blob/master/controllers/directional_trading/bollingrid.py) | 전략 제어기 | py |
| [dman_v3](https://github.com/hummingbot/hummingbot/blob/master/controllers/directional_trading/dman_v3.py) | 전략 제어기 | py |
| [macd_bb_v1](https://github.com/hummingbot/hummingbot/blob/master/controllers/directional_trading/macd_bb_v1.py) | 전략 제어기 | py |
| [supertrend_v1](https://github.com/hummingbot/hummingbot/blob/master/controllers/directional_trading/supertrend_v1.py) | 전략 제어기 | py |
| [arbitrage_controller](https://github.com/hummingbot/hummingbot/blob/master/controllers/generic/arbitrage_controller.py) | 전략 제어기 | py |
| [grid_strike](https://github.com/hummingbot/hummingbot/blob/master/controllers/generic/grid_strike.py) | 전략 제어기 | py |
| [hedge_asset](https://github.com/hummingbot/hummingbot/blob/master/controllers/generic/hedge_asset.py) | 전략 제어기 | py |
| [multi_grid_strike](https://github.com/hummingbot/hummingbot/blob/master/controllers/generic/multi_grid_strike.py) | 전략 제어기 | py |
| [pmm_mister](https://github.com/hummingbot/hummingbot/blob/master/controllers/generic/pmm_mister.py) | 전략 제어기 | py |
| [pmm_v1](https://github.com/hummingbot/hummingbot/blob/master/controllers/generic/pmm_v1.py) | 전략 제어기 | py |
| [quantum_grid_allocator](https://github.com/hummingbot/hummingbot/blob/master/controllers/generic/quantum_grid_allocator.py) | 전략 제어기 | py |
| [stat_arb](https://github.com/hummingbot/hummingbot/blob/master/controllers/generic/stat_arb.py) | 전략 제어기 | py |
| [xemm_multiple_levels](https://github.com/hummingbot/hummingbot/blob/master/controllers/generic/xemm_multiple_levels.py) | 전략 제어기 | py |
| [amm_data_feed_example](https://github.com/hummingbot/hummingbot/blob/master/scripts/amm_data_feed_example.py) | 전략 예제 스크립트 | py |
| [backtest_bollinger_v2](https://github.com/hummingbot/hummingbot/blob/master/scripts/backtest_bollinger_v2.py) | 전략 예제 스크립트 | py |
| [backtest_grid_strike](https://github.com/hummingbot/hummingbot/blob/master/scripts/backtest_grid_strike.py) | 전략 예제 스크립트 | py |
| [backtest_pmm_mister](https://github.com/hummingbot/hummingbot/blob/master/scripts/backtest_pmm_mister.py) | 전략 예제 스크립트 | py |
| [candles_example](https://github.com/hummingbot/hummingbot/blob/master/scripts/candles_example.py) | 전략 예제 스크립트 | py |
| [download_order_book_and_trades](https://github.com/hummingbot/hummingbot/blob/master/scripts/download_order_book_and_trades.py) | 전략 예제 스크립트 | py |
| [external_events_example](https://github.com/hummingbot/hummingbot/blob/master/scripts/external_events_example.py) | 전략 예제 스크립트 | py |
| [format_status_example](https://github.com/hummingbot/hummingbot/blob/master/scripts/format_status_example.py) | 전략 예제 스크립트 | py |
| [log_price_example](https://github.com/hummingbot/hummingbot/blob/master/scripts/log_price_example.py) | 전략 예제 스크립트 | py |
| [screener_volatility](https://github.com/hummingbot/hummingbot/blob/master/scripts/screener_volatility.py) | 전략 예제 스크립트 | py |
| [simple_pmm](https://github.com/hummingbot/hummingbot/blob/master/scripts/simple_pmm.py) | 전략 예제 스크립트 | py |
| [simple_vwap](https://github.com/hummingbot/hummingbot/blob/master/scripts/simple_vwap.py) | 전략 예제 스크립트 | py |
| [simple_xemm](https://github.com/hummingbot/hummingbot/blob/master/scripts/simple_xemm.py) | 전략 예제 스크립트 | py |
| [v2_executors_qa](https://github.com/hummingbot/hummingbot/blob/master/scripts/v2_executors_qa.py) | 전략 예제 스크립트 | py |
| [v2_funding_rate_arb](https://github.com/hummingbot/hummingbot/blob/master/scripts/v2_funding_rate_arb.py) | 전략 예제 스크립트 | py |
| [v2_with_controllers](https://github.com/hummingbot/hummingbot/blob/master/scripts/v2_with_controllers.py) | 전략 예제 스크립트 | py |
| [xrpl_arb_example](https://github.com/hummingbot/hummingbot/blob/master/scripts/xrpl_arb_example.py) | 전략 예제 스크립트 | py |
| [xrpl_liquidity_example](https://github.com/hummingbot/hummingbot/blob/master/scripts/xrpl_liquidity_example.py) | 전략 예제 스크립트 | py |

## freqtrade/freqtrade-strategies

| 모듈 | 종류 | 비고 |
|---|---|---|
| [AlmgrenChrissStrategy](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/AlmgrenChrissStrategy.py) | 전략 | py |
| [Bandtastic](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/Bandtastic.py) | 전략 | py |
| [BreakEven](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/BreakEven.py) | 전략 | py |
| [CustomStoplossWithPSAR](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/CustomStoplossWithPSAR.py) | 전략 | py |
| [Diamond](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/Diamond.py) | 전략 | py |
| [FixedRiskRewardLoss](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/FixedRiskRewardLoss.py) | 전략 | py |
| [GodStra](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/GodStra.py) | 전략 | py |
| [Heracles](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/Heracles.py) | 전략 | py |
| [HourBasedStrategy](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/HourBasedStrategy.py) | 전략 | py |
| [InformativeSample](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/InformativeSample.py) | 전략 | py |
| [MultiMa](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/MultiMa.py) | 전략 | py |
| [PatternRecognition](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/PatternRecognition.py) | 전략 | py |
| [PowerTower](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/PowerTower.py) | 전략 | py |
| [Strategy001](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/Strategy001.py) | 전략 | py |
| [Strategy001_custom_exit](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/Strategy001_custom_exit.py) | 전략 | py |
| [Strategy002](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/Strategy002.py) | 전략 | py |
| [Strategy003](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/Strategy003.py) | 전략 | py |
| [Strategy004](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/Strategy004.py) | 전략 | py |
| [Strategy005](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/Strategy005.py) | 전략 | py |
| [Supertrend](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/Supertrend.py) | 전략 | py |
| [SwingHighToSky](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/SwingHighToSky.py) | 전략 | py |
| [TWAPStrategy](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/TWAPStrategy.py) | 전략 | py |
| [TrendRiderStrategy](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/TrendRiderStrategy.py) | 전략 | py |
| [UniversalMACD](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/UniversalMACD.py) | 전략 | py |
| [hlhb](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/hlhb.py) | 전략 | py |
| [mabStra](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/mabStra.py) | 전략 | py |
| [multi_tf](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/multi_tf.py) | 전략 | py |
| [ADXMomentum](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/ADXMomentum.py) | 전략 | py |
| [ASDTSRockwellTrading](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/ASDTSRockwellTrading.py) | 전략 | py |
| [AdxSmas](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/AdxSmas.py) | 전략 | py |
| [AverageStrategy](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/AverageStrategy.py) | 전략 | py |
| [AwesomeMacd](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/AwesomeMacd.py) | 전략 | py |
| [BbandRsi](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/BbandRsi.py) | 전략 | py |
| [BinHV27](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/BinHV27.py) | 전략 | py |
| [BinHV45](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/BinHV45.py) | 전략 | py |
| [CCIStrategy](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/CCIStrategy.py) | 전략 | py |
| [CMCWinner](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/CMCWinner.py) | 전략 | py |
| [ClucMay72018](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/ClucMay72018.py) | 전략 | py |
| [CofiBitStrategy](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/CofiBitStrategy.py) | 전략 | py |
| [CombinedBinHAndCluc](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/CombinedBinHAndCluc.py) | 전략 | py |
| [DoesNothingStrategy](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/DoesNothingStrategy.py) | 전략 | py |
| [EMASkipPump](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/EMASkipPump.py) | 전략 | py |
| [Freqtrade_backtest_validation_freqtrade1](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/Freqtrade_backtest_validation_freqtrade1.py) | 전략 | py |
| [Low_BB](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/Low_BB.py) | 전략 | py |
| [MACDStrategy](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/MACDStrategy.py) | 전략 | py |
| [MACDStrategy_crossed](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/MACDStrategy_crossed.py) | 전략 | py |
| [MultiRSI](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/MultiRSI.py) | 전략 | py |
| [Quickie](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/Quickie.py) | 전략 | py |
| [ReinforcedAverageStrategy](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/ReinforcedAverageStrategy.py) | 전략 | py |
| [ReinforcedQuickie](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/ReinforcedQuickie.py) | 전략 | py |
| [ReinforcedSmoothScalp](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/ReinforcedSmoothScalp.py) | 전략 | py |
| [Scalp](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/Scalp.py) | 전략 | py |
| [Simple](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/Simple.py) | 전략 | py |
| [SmoothOperator](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/SmoothOperator.py) | 전략 | py |
| [SmoothScalp](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/SmoothScalp.py) | 전략 | py |
| [TDSequentialStrategy](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/TDSequentialStrategy.py) | 전략 | py |
| [TechnicalExampleStrategy](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/berlinguyinca/TechnicalExampleStrategy.py) | 전략 | py |
| [FAdxSmaStrategy](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/futures/FAdxSmaStrategy.py) | 전략 | py |
| [FOttStrategy](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/futures/FOttStrategy.py) | 전략 | py |
| [FReinforcedStrategy](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/futures/FReinforcedStrategy.py) | 전략 | py |
| [FSampleStrategy](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/futures/FSampleStrategy.py) | 전략 | py |
| [FSupertrendStrategy](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/futures/FSupertrendStrategy.py) | 전략 | py |
| [TrendFollowingStrategy](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/futures/TrendFollowingStrategy.py) | 전략 | py |
| [VolatilitySystem](https://github.com/freqtrade/freqtrade-strategies/blob/main/user_data/strategies/futures/VolatilitySystem.py) | 전략 | py |

## pst-group/pysystemtrade

| 모듈 | 종류 | 비고 |
|---|---|---|
| [accel](https://github.com/pst-group/pysystemtrade/blob/develop/systems/provided/rules/accel.py) | 매매 규칙 | py |
| [breakout](https://github.com/pst-group/pysystemtrade/blob/develop/systems/provided/rules/breakout.py) | 매매 규칙 | py |
| [carry](https://github.com/pst-group/pysystemtrade/blob/develop/systems/provided/rules/carry.py) | 매매 규칙 | py |
| [cs_mr](https://github.com/pst-group/pysystemtrade/blob/develop/systems/provided/rules/cs_mr.py) | 매매 규칙 | py |
| [ewmac](https://github.com/pst-group/pysystemtrade/blob/develop/systems/provided/rules/ewmac.py) | 매매 규칙 | py |
| [factors](https://github.com/pst-group/pysystemtrade/blob/develop/systems/provided/rules/factors.py) | 매매 규칙 | py |
| [mr_wings](https://github.com/pst-group/pysystemtrade/blob/develop/systems/provided/rules/mr_wings.py) | 매매 규칙 | py |
| [rel_mom](https://github.com/pst-group/pysystemtrade/blob/develop/systems/provided/rules/rel_mom.py) | 매매 규칙 | py |

## je-suis-tm/quant-trading

| 모듈 | 종류 | 비고 |
|---|---|---|
| [Awesome Oscillator backtest](https://github.com/je-suis-tm/quant-trading/blob/master/Awesome%20Oscillator%20backtest.py) | 전략 | py |
| [Bollinger Bands Pattern Recognition backtest](https://github.com/je-suis-tm/quant-trading/blob/master/Bollinger%20Bands%20Pattern%20Recognition%20backtest.py) | 전략 | py |
| [Dual Thrust backtest](https://github.com/je-suis-tm/quant-trading/blob/master/Dual%20Thrust%20backtest.py) | 전략 | py |
| [Heikin-Ashi backtest](https://github.com/je-suis-tm/quant-trading/blob/master/Heikin-Ashi%20backtest.py) | 전략 | py |
| [London Breakout backtest](https://github.com/je-suis-tm/quant-trading/blob/master/London%20Breakout%20backtest.py) | 전략 | py |
| [MACD Oscillator backtest](https://github.com/je-suis-tm/quant-trading/blob/master/MACD%20Oscillator%20backtest.py) | 전략 | py |
| [Options Straddle backtest](https://github.com/je-suis-tm/quant-trading/blob/master/Options%20Straddle%20backtest.py) | 전략 | py |
| [Pair trading backtest](https://github.com/je-suis-tm/quant-trading/blob/master/Pair%20trading%20backtest.py) | 전략 | py |
| [Parabolic SAR backtest](https://github.com/je-suis-tm/quant-trading/blob/master/Parabolic%20SAR%20backtest.py) | 전략 | py |
| [RSI Pattern Recognition backtest](https://github.com/je-suis-tm/quant-trading/blob/master/RSI%20Pattern%20Recognition%20backtest.py) | 전략 | py |
| [Shooting Star backtest](https://github.com/je-suis-tm/quant-trading/blob/master/Shooting%20Star%20backtest.py) | 전략 | py |
| [VIX Calculator](https://github.com/je-suis-tm/quant-trading/blob/master/VIX%20Calculator.py) | 전략 | py |

## lballabio/QuantLib

| 모듈 | 종류 | 비고 |
|---|---|---|
| [batesmodel](https://github.com/lballabio/QuantLib/blob/master/ql/models/equity/batesmodel.hpp) | 가격결정 모형 | models/equity |
| [gjrgarchmodel](https://github.com/lballabio/QuantLib/blob/master/ql/models/equity/gjrgarchmodel.hpp) | 가격결정 모형 | models/equity |
| [hestonmodel](https://github.com/lballabio/QuantLib/blob/master/ql/models/equity/hestonmodel.hpp) | 가격결정 모형 | models/equity |
| [hestonmodelhelper](https://github.com/lballabio/QuantLib/blob/master/ql/models/equity/hestonmodelhelper.hpp) | 가격결정 모형 | models/equity |
| [hestonslvfdmmodel](https://github.com/lballabio/QuantLib/blob/master/ql/models/equity/hestonslvfdmmodel.hpp) | 가격결정 모형 | models/equity |
| [hestonslvmcmodel](https://github.com/lballabio/QuantLib/blob/master/ql/models/equity/hestonslvmcmodel.hpp) | 가격결정 모형 | models/equity |
| [hestonsmallsigmaexpansion](https://github.com/lballabio/QuantLib/blob/master/ql/models/equity/hestonsmallsigmaexpansion.hpp) | 가격결정 모형 | models/equity |
| [piecewisetimedependenthestonmodel](https://github.com/lballabio/QuantLib/blob/master/ql/models/equity/piecewisetimedependenthestonmodel.hpp) | 가격결정 모형 | models/equity |
| [roughhestonmodel](https://github.com/lballabio/QuantLib/blob/master/ql/models/equity/roughhestonmodel.hpp) | 가격결정 모형 | models/equity |
| [caphelper](https://github.com/lballabio/QuantLib/blob/master/ql/models/shortrate/calibrationhelpers/caphelper.hpp) | 가격결정 모형 | models/shortrate/calibrationhelpers |
| [swaptionhelper](https://github.com/lballabio/QuantLib/blob/master/ql/models/shortrate/calibrationhelpers/swaptionhelper.hpp) | 가격결정 모형 | models/shortrate/calibrationhelpers |
| [onefactormodel](https://github.com/lballabio/QuantLib/blob/master/ql/models/shortrate/onefactormodel.hpp) | 가격결정 모형 | models/shortrate |
| [blackkarasinski](https://github.com/lballabio/QuantLib/blob/master/ql/models/shortrate/onefactormodels/blackkarasinski.hpp) | 가격결정 모형 | models/shortrate/onefactormodels |
| [coxingersollross](https://github.com/lballabio/QuantLib/blob/master/ql/models/shortrate/onefactormodels/coxingersollross.hpp) | 가격결정 모형 | models/shortrate/onefactormodels |
| [extendedcoxingersollross](https://github.com/lballabio/QuantLib/blob/master/ql/models/shortrate/onefactormodels/extendedcoxingersollross.hpp) | 가격결정 모형 | models/shortrate/onefactormodels |
| [gaussian1dmodel](https://github.com/lballabio/QuantLib/blob/master/ql/models/shortrate/onefactormodels/gaussian1dmodel.hpp) | 가격결정 모형 | models/shortrate/onefactormodels |
| [gsr](https://github.com/lballabio/QuantLib/blob/master/ql/models/shortrate/onefactormodels/gsr.hpp) | 가격결정 모형 | models/shortrate/onefactormodels |
| [hullwhite](https://github.com/lballabio/QuantLib/blob/master/ql/models/shortrate/onefactormodels/hullwhite.hpp) | 가격결정 모형 | models/shortrate/onefactormodels |
| [markovfunctional](https://github.com/lballabio/QuantLib/blob/master/ql/models/shortrate/onefactormodels/markovfunctional.hpp) | 가격결정 모형 | models/shortrate/onefactormodels |
| [vasicek](https://github.com/lballabio/QuantLib/blob/master/ql/models/shortrate/onefactormodels/vasicek.hpp) | 가격결정 모형 | models/shortrate/onefactormodels |
| [twofactormodel](https://github.com/lballabio/QuantLib/blob/master/ql/models/shortrate/twofactormodel.hpp) | 가격결정 모형 | models/shortrate |
| [g2](https://github.com/lballabio/QuantLib/blob/master/ql/models/shortrate/twofactormodels/g2.hpp) | 가격결정 모형 | models/shortrate/twofactormodels |
| [constantestimator](https://github.com/lballabio/QuantLib/blob/master/ql/models/volatility/constantestimator.hpp) | 가격결정 모형 | models/volatility |
| [garch](https://github.com/lballabio/QuantLib/blob/master/ql/models/volatility/garch.hpp) | 가격결정 모형 | models/volatility |
| [garmanklass](https://github.com/lballabio/QuantLib/blob/master/ql/models/volatility/garmanklass.hpp) | 가격결정 모형 | models/volatility |
| [simplelocalestimator](https://github.com/lballabio/QuantLib/blob/master/ql/models/volatility/simplelocalestimator.hpp) | 가격결정 모형 | models/volatility |
| [americanpayoffatexpiry](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/americanpayoffatexpiry.hpp) | 가격결정 엔진 | pricingengines |
| [americanpayoffathit](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/americanpayoffathit.hpp) | 가격결정 엔진 | pricingengines |
| [analytic_cont_geom_av_price](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/asian/analytic_cont_geom_av_price.hpp) | 가격결정 엔진 | pricingengines/asian |
| [analytic_discr_geom_av_price](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/asian/analytic_discr_geom_av_price.hpp) | 가격결정 엔진 | pricingengines/asian |
| [analytic_discr_geom_av_strike](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/asian/analytic_discr_geom_av_strike.hpp) | 가격결정 엔진 | pricingengines/asian |
| [choiasianengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/asian/choiasianengine.hpp) | 가격결정 엔진 | pricingengines/asian |
| [continuousarithmeticasianlevyengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/asian/continuousarithmeticasianlevyengine.hpp) | 가격결정 엔진 | pricingengines/asian |
| [fdblackscholesasianengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/asian/fdblackscholesasianengine.hpp) | 가격결정 엔진 | pricingengines/asian |
| [mc_discr_arith_av_price](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/asian/mc_discr_arith_av_price.hpp) | 가격결정 엔진 | pricingengines/asian |
| [mc_discr_arith_av_price_heston](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/asian/mc_discr_arith_av_price_heston.hpp) | 가격결정 엔진 | pricingengines/asian |
| [mc_discr_arith_av_strike](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/asian/mc_discr_arith_av_strike.hpp) | 가격결정 엔진 | pricingengines/asian |
| [mc_discr_geom_av_price](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/asian/mc_discr_geom_av_price.hpp) | 가격결정 엔진 | pricingengines/asian |
| [mc_discr_geom_av_price_heston](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/asian/mc_discr_geom_av_price_heston.hpp) | 가격결정 엔진 | pricingengines/asian |
| [mcdiscreteasianenginebase](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/asian/mcdiscreteasianenginebase.hpp) | 가격결정 엔진 | pricingengines/asian |
| [turnbullwakemanasianengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/asian/turnbullwakemanasianengine.hpp) | 가격결정 엔진 | pricingengines/asian |
| [bacheliercalculator](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/bacheliercalculator.hpp) | 가격결정 엔진 | pricingengines |
| [analyticbarrierengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/barrier/analyticbarrierengine.hpp) | 가격결정 엔진 | pricingengines/barrier |
| [analyticbinarybarrierengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/barrier/analyticbinarybarrierengine.hpp) | 가격결정 엔진 | pricingengines/barrier |
| [analyticdoublebarrierbinaryengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/barrier/analyticdoublebarrierbinaryengine.hpp) | 가격결정 엔진 | pricingengines/barrier |
| [analyticdoublebarrierengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/barrier/analyticdoublebarrierengine.hpp) | 가격결정 엔진 | pricingengines/barrier |
| [analyticpartialtimebarrieroptionengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/barrier/analyticpartialtimebarrieroptionengine.hpp) | 가격결정 엔진 | pricingengines/barrier |
| [analyticsoftbarrierengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/barrier/analyticsoftbarrierengine.hpp) | 가격결정 엔진 | pricingengines/barrier |
| [analytictwoassetbarrierengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/barrier/analytictwoassetbarrierengine.hpp) | 가격결정 엔진 | pricingengines/barrier |
| [binomialbarrierengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/barrier/binomialbarrierengine.hpp) | 가격결정 엔진 | pricingengines/barrier |
| [discretizedbarrieroption](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/barrier/discretizedbarrieroption.hpp) | 가격결정 엔진 | pricingengines/barrier |
| [fdblackscholesbarrierengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/barrier/fdblackscholesbarrierengine.hpp) | 가격결정 엔진 | pricingengines/barrier |
| [fdblackscholesrebateengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/barrier/fdblackscholesrebateengine.hpp) | 가격결정 엔진 | pricingengines/barrier |
| [fdhestonbarrierengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/barrier/fdhestonbarrierengine.hpp) | 가격결정 엔진 | pricingengines/barrier |
| [fdhestondoublebarrierengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/barrier/fdhestondoublebarrierengine.hpp) | 가격결정 엔진 | pricingengines/barrier |
| [fdhestonrebateengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/barrier/fdhestonrebateengine.hpp) | 가격결정 엔진 | pricingengines/barrier |
| [mcbarrierengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/barrier/mcbarrierengine.hpp) | 가격결정 엔진 | pricingengines/barrier |
| [bjerksundstenslandspreadengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/basket/bjerksundstenslandspreadengine.hpp) | 가격결정 엔진 | pricingengines/basket |
| [choibasketengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/basket/choibasketengine.hpp) | 가격결정 엔진 | pricingengines/basket |
| [denglizhoubasketengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/basket/denglizhoubasketengine.hpp) | 가격결정 엔진 | pricingengines/basket |
| [fd2dblackscholesvanillaengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/basket/fd2dblackscholesvanillaengine.hpp) | 가격결정 엔진 | pricingengines/basket |
| [fdndimblackscholesvanillaengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/basket/fdndimblackscholesvanillaengine.hpp) | 가격결정 엔진 | pricingengines/basket |
| [gaussiancopulaspreadengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/basket/gaussiancopulaspreadengine.hpp) | 가격결정 엔진 | pricingengines/basket |
| [kirkengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/basket/kirkengine.hpp) | 가격결정 엔진 | pricingengines/basket |
| [mcamericanbasketengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/basket/mcamericanbasketengine.hpp) | 가격결정 엔진 | pricingengines/basket |
| [mceuropeanbasketengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/basket/mceuropeanbasketengine.hpp) | 가격결정 엔진 | pricingengines/basket |
| [operatorsplittingspreadengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/basket/operatorsplittingspreadengine.hpp) | 가격결정 엔진 | pricingengines/basket |
| [pearsonspreadengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/basket/pearsonspreadengine.hpp) | 가격결정 엔진 | pricingengines/basket |
| [singlefactorbsmbasketengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/basket/singlefactorbsmbasketengine.hpp) | 가격결정 엔진 | pricingengines/basket |
| [spreadblackscholesvanillaengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/basket/spreadblackscholesvanillaengine.hpp) | 가격결정 엔진 | pricingengines/basket |
| [stulzengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/basket/stulzengine.hpp) | 가격결정 엔진 | pricingengines/basket |
| [vectorbsmprocessextractor](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/basket/vectorbsmprocessextractor.hpp) | 가격결정 엔진 | pricingengines/basket |
| [blackcalculator](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/blackcalculator.hpp) | 가격결정 엔진 | pricingengines |
| [blackdeltacalculator](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/blackdeltacalculator.hpp) | 가격결정 엔진 | pricingengines |
| [blackformula](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/blackformula.hpp) | 가격결정 엔진 | pricingengines |
| [blackscholescalculator](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/blackscholescalculator.hpp) | 가격결정 엔진 | pricingengines |
| [binomialconvertibleengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/bond/binomialconvertibleengine.hpp) | 가격결정 엔진 | pricingengines/bond |
| [bondfunctions](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/bond/bondfunctions.hpp) | 가격결정 엔진 | pricingengines/bond |
| [discountingbondengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/bond/discountingbondengine.hpp) | 가격결정 엔진 | pricingengines/bond |
| [discretizedconvertible](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/bond/discretizedconvertible.hpp) | 가격결정 엔진 | pricingengines/bond |
| [riskybondengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/bond/riskybondengine.hpp) | 가격결정 엔진 | pricingengines/bond |
| [analyticcapfloorengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/capfloor/analyticcapfloorengine.hpp) | 가격결정 엔진 | pricingengines/capfloor |
| [bacheliercapfloorengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/capfloor/bacheliercapfloorengine.hpp) | 가격결정 엔진 | pricingengines/capfloor |
| [blackcapfloorengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/capfloor/blackcapfloorengine.hpp) | 가격결정 엔진 | pricingengines/capfloor |
| [discretizedcapfloor](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/capfloor/discretizedcapfloor.hpp) | 가격결정 엔진 | pricingengines/capfloor |
| [gaussian1dcapfloorengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/capfloor/gaussian1dcapfloorengine.hpp) | 가격결정 엔진 | pricingengines/capfloor |
| [mchullwhiteengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/capfloor/mchullwhiteengine.hpp) | 가격결정 엔진 | pricingengines/capfloor |
| [treecapfloorengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/capfloor/treecapfloorengine.hpp) | 가격결정 엔진 | pricingengines/capfloor |
| [analyticcliquetengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/cliquet/analyticcliquetengine.hpp) | 가격결정 엔진 | pricingengines/cliquet |
| [analyticperformanceengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/cliquet/analyticperformanceengine.hpp) | 가격결정 엔진 | pricingengines/cliquet |
| [mcperformanceengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/cliquet/mcperformanceengine.hpp) | 가격결정 엔진 | pricingengines/cliquet |
| [integralcdsengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/credit/integralcdsengine.hpp) | 가격결정 엔진 | pricingengines/credit |
| [isdacdsengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/credit/isdacdsengine.hpp) | 가격결정 엔진 | pricingengines/credit |
| [midpointcdsengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/credit/midpointcdsengine.hpp) | 가격결정 엔진 | pricingengines/credit |
| [analyticamericanmargrabeengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/exotic/analyticamericanmargrabeengine.hpp) | 가격결정 엔진 | pricingengines/exotic |
| [analyticcomplexchooserengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/exotic/analyticcomplexchooserengine.hpp) | 가격결정 엔진 | pricingengines/exotic |
| [analyticcompoundoptionengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/exotic/analyticcompoundoptionengine.hpp) | 가격결정 엔진 | pricingengines/exotic |
| [analyticeuropeanmargrabeengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/exotic/analyticeuropeanmargrabeengine.hpp) | 가격결정 엔진 | pricingengines/exotic |
| [analyticholderextensibleoptionengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/exotic/analyticholderextensibleoptionengine.hpp) | 가격결정 엔진 | pricingengines/exotic |
| [analyticsimplechooserengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/exotic/analyticsimplechooserengine.hpp) | 가격결정 엔진 | pricingengines/exotic |
| [analytictwoassetcorrelationengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/exotic/analytictwoassetcorrelationengine.hpp) | 가격결정 엔진 | pricingengines/exotic |
| [analyticwriterextensibleoptionengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/exotic/analyticwriterextensibleoptionengine.hpp) | 가격결정 엔진 | pricingengines/exotic |
| [discountingfxforwardengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/forward/discountingfxforwardengine.hpp) | 가격결정 엔진 | pricingengines/forward |
| [forwardengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/forward/forwardengine.hpp) | 가격결정 엔진 | pricingengines/forward |
| [forwardperformanceengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/forward/forwardperformanceengine.hpp) | 가격결정 엔진 | pricingengines/forward |
| [mcforwardeuropeanbsengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/forward/mcforwardeuropeanbsengine.hpp) | 가격결정 엔진 | pricingengines/forward |
| [mcforwardeuropeanhestonengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/forward/mcforwardeuropeanhestonengine.hpp) | 가격결정 엔진 | pricingengines/forward |
| [mcforwardvanillaengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/forward/mcforwardvanillaengine.hpp) | 가격결정 엔진 | pricingengines/forward |
| [mcvarianceswapengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/forward/mcvarianceswapengine.hpp) | 가격결정 엔진 | pricingengines/forward |
| [replicatingvarianceswapengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/forward/replicatingvarianceswapengine.hpp) | 가격결정 엔진 | pricingengines/forward |
| [discountingperpetualfuturesengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/futures/discountingperpetualfuturesengine.hpp) | 가격결정 엔진 | pricingengines/futures |
| [genericmodelengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/genericmodelengine.hpp) | 가격결정 엔진 | pricingengines |
| [greeks](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/greeks.hpp) | 가격결정 엔진 | pricingengines |
| [inflationcapfloorengines](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/inflation/inflationcapfloorengines.hpp) | 가격결정 엔진 | pricingengines/inflation |
| [latticeshortratemodelengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/latticeshortratemodelengine.hpp) | 가격결정 엔진 | pricingengines |
| [analyticcontinuousfixedlookback](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/lookback/analyticcontinuousfixedlookback.hpp) | 가격결정 엔진 | pricingengines/lookback |
| [analyticcontinuousfloatinglookback](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/lookback/analyticcontinuousfloatinglookback.hpp) | 가격결정 엔진 | pricingengines/lookback |
| [analyticcontinuouspartialfixedlookback](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/lookback/analyticcontinuouspartialfixedlookback.hpp) | 가격결정 엔진 | pricingengines/lookback |
| [analyticcontinuouspartialfloatinglookback](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/lookback/analyticcontinuouspartialfloatinglookback.hpp) | 가격결정 엔진 | pricingengines/lookback |
| [mclookbackengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/lookback/mclookbackengine.hpp) | 가격결정 엔진 | pricingengines/lookback |
| [mclongstaffschwartzengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/mclongstaffschwartzengine.hpp) | 가격결정 엔진 | pricingengines |
| [mcsimulation](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/mcsimulation.hpp) | 가격결정 엔진 | pricingengines |
| [quantoengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/quanto/quantoengine.hpp) | 가격결정 엔진 | pricingengines/quanto |
| [cvaswapengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/swap/cvaswapengine.hpp) | 가격결정 엔진 | pricingengines/swap |
| [discountingconstnotionalcrosscurrencyswapengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/swap/discountingconstnotionalcrosscurrencyswapengine.hpp) | 가격결정 엔진 | pricingengines/swap |
| [discountingswapengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/swap/discountingswapengine.hpp) | 가격결정 엔진 | pricingengines/swap |
| [discretizedswap](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/swap/discretizedswap.hpp) | 가격결정 엔진 | pricingengines/swap |
| [treeswapengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/swap/treeswapengine.hpp) | 가격결정 엔진 | pricingengines/swap |
| [basketgeneratingengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/swaption/basketgeneratingengine.hpp) | 가격결정 엔진 | pricingengines/swaption |
| [blackswaptionengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/swaption/blackswaptionengine.hpp) | 가격결정 엔진 | pricingengines/swaption |
| [discretizedswaption](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/swaption/discretizedswaption.hpp) | 가격결정 엔진 | pricingengines/swaption |
| [fdg2swaptionengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/swaption/fdg2swaptionengine.hpp) | 가격결정 엔진 | pricingengines/swaption |
| [fdhullwhiteswaptionengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/swaption/fdhullwhiteswaptionengine.hpp) | 가격결정 엔진 | pricingengines/swaption |
| [g2swaptionengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/swaption/g2swaptionengine.hpp) | 가격결정 엔진 | pricingengines/swaption |
| [gaussian1dfloatfloatswaptionengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/swaption/gaussian1dfloatfloatswaptionengine.hpp) | 가격결정 엔진 | pricingengines/swaption |
| [gaussian1djamshidianswaptionengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/swaption/gaussian1djamshidianswaptionengine.hpp) | 가격결정 엔진 | pricingengines/swaption |
| [gaussian1dnonstandardswaptionengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/swaption/gaussian1dnonstandardswaptionengine.hpp) | 가격결정 엔진 | pricingengines/swaption |
| [gaussian1dswaptionengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/swaption/gaussian1dswaptionengine.hpp) | 가격결정 엔진 | pricingengines/swaption |
| [jamshidianswaptionengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/swaption/jamshidianswaptionengine.hpp) | 가격결정 엔진 | pricingengines/swaption |
| [treeswaptionengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/swaption/treeswaptionengine.hpp) | 가격결정 엔진 | pricingengines/swaption |
| [analyticbsmhullwhiteengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/analyticbsmhullwhiteengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [analyticcevengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/analyticcevengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [analyticdigitalamericanengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/analyticdigitalamericanengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [analyticdividendeuropeanengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/analyticdividendeuropeanengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [analyticeuropeanengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/analyticeuropeanengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [analyticeuropeanvasicekengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/analyticeuropeanvasicekengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [analyticgjrgarchengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/analyticgjrgarchengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [analytich1hwengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/analytich1hwengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [analytichestonengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/analytichestonengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [analytichestonhullwhiteengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/analytichestonhullwhiteengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [analyticpdfhestonengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/analyticpdfhestonengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [analyticptdhestonengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/analyticptdhestonengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [analyticroughhestonengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/analyticroughhestonengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [baroneadesiwhaleyengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/baroneadesiwhaleyengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [batesengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/batesengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [binomialengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/binomialengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [bjerksundstenslandengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/bjerksundstenslandengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [cashdividendeuropeanengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/cashdividendeuropeanengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [coshestonengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/coshestonengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [discretizedvanillaoption](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/discretizedvanillaoption.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [exponentialfittinghestonengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/exponentialfittinghestonengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [fdbatesvanillaengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/fdbatesvanillaengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [fdblackscholesshoutengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/fdblackscholesshoutengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [fdblackscholesvanillaengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/fdblackscholesvanillaengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [fdcevvanillaengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/fdcevvanillaengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [fdcirvanillaengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/fdcirvanillaengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [fdhestonhullwhitevanillaengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/fdhestonhullwhitevanillaengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [fdhestonvanillaengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/fdhestonvanillaengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [fdsabrvanillaengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/fdsabrvanillaengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [fdsimplebsswingengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/fdsimplebsswingengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [hestonexpansionengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/hestonexpansionengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [integralengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/integralengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [jumpdiffusionengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/jumpdiffusionengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [juquadraticengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/juquadraticengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [mcamericanengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/mcamericanengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [mcdigitalengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/mcdigitalengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [mceuropeanengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/mceuropeanengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [mceuropeangjrgarchengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/mceuropeangjrgarchengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [mceuropeanhestonengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/mceuropeanhestonengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [mchestonhullwhiteengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/mchestonhullwhiteengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [mcvanillaengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/mcvanillaengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [qdfpamericanengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/qdfpamericanengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |
| [qdplusamericanengine](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/vanilla/qdplusamericanengine.hpp) | 가격결정 엔진 | pricingengines/vanilla |

## TA-Lib/ta-lib

| 모듈 | 종류 | 비고 |
|---|---|---|
| [AC](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [ACCBANDS](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [AD](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [ADOSC](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [ADR](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [ADX](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [ADXR](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [ALLIGATOR](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [ALMA](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [AO](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [APO](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [AROON](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [AROONOSC](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [ASI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [ATR](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [AVGDEV](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [AVGPRICE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [BBANDS](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [BBW](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [BETA](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [BOP](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CCI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDL2CROWS](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDL3BLACKCROWS](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDL3INSIDE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDL3LINESTRIKE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDL3OUTSIDE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDL3STARSINSOUTH](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDL3WHITESOLDIERS](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLABANDONEDBABY](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLADVANCEBLOCK](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLBELTHOLD](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLBREAKAWAY](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLCLOSINGMARUBOZU](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLCONCEALBABYSWALL](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLCOUNTERATTACK](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLDARKCLOUDCOVER](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLDOJI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLDOJISTAR](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLDRAGONFLYDOJI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLENGULFING](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLEVENINGDOJISTAR](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLEVENINGSTAR](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLGAPSIDESIDEWHITE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLGRAVESTONEDOJI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLHAMMER](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLHANGINGMAN](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLHARAMI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLHARAMICROSS](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLHIGHWAVE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLHIKKAKE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLHIKKAKEMOD](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLHOMINGPIGEON](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLIDENTICAL3CROWS](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLINNECK](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLINVERTEDHAMMER](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLKICKING](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLKICKINGBYLENGTH](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLLADDERBOTTOM](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLLONGLEGGEDDOJI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLLONGLINE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLMARUBOZU](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLMATCHINGLOW](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLMATHOLD](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLMORNINGDOJISTAR](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLMORNINGSTAR](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLONNECK](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLPIERCING](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLRICKSHAWMAN](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLRISEFALL3METHODS](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLSEPARATINGLINES](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLSHOOTINGSTAR](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLSHORTLINE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLSPINNINGTOP](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLSTALLEDPATTERN](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLSTICKSANDWICH](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLTAKURI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLTASUKIGAP](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLTHRUSTING](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLTRISTAR](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLUNIQUE3RIVER](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLUPSIDEGAP2CROWS](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CDLXSIDEGAP3METHODS](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CG](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CHOP](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CHOPTR](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CKSP](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CMF](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CMO](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CMOU](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [COPPOCK](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CORREL](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CPR](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CRSI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CTI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CUMSUM](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [CVI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [DEMA](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [DISPARITY](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [DONCHIAN](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [DOSC](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [DPO](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [DX](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [EFI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [EMA](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [EMV](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [ER](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [ERI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [FISHER](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [FOSC](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [FRACTAL](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [FRAMA](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [GATOR](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [HA](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [HMA](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [HT_DCPERIOD](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [HT_DCPHASE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [HT_PHASOR](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [HT_SINE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [HT_TRENDLINE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [HT_TRENDMODE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [HV](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [IBS](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [ICHIMOKU](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [IMI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [KAMA](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [KC](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [KDJ](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [KST](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [KSTEXT](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [KURTOSIS](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [KVO](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [LINEARREG](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [LINEARREG_ANGLE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [LINEARREG_INTERCEPT](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [LINEARREG_SLOPE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MA](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MACD](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MACDEXT](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MACDFIX](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MACDV](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MAENV](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MAMA](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MARKETFI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MASSI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MAVP](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MAX](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MAXDD](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MAXINDEX](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MCGD](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MEDIAN](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MEDPRICE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MFI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MIDPOINT](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MIDPRICE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MIN](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MININDEX](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MINMAX](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MINMAXINDEX](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MINUS_DI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MINUS_DM](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [MOM](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [NATR](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [NVI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [OBV](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [PERCENTB](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [PERCENTILE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [PERCENTRANK](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [PLUS_DI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [PLUS_DM](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [PPO](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [PSO](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [PSY](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [PVI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [PVO](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [PVT](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [QSTICK](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [RMA](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [ROC](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [ROCP](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [ROCR](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [ROCR100](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [ROGERSSATCHELL](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [RSI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [RVI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [RVIR](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [RVOL](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [SAR](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [SAREXT](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [SHARPE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [SI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [SKEW](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [SMA](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [SMI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [SORTINO](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [SQZMOM](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [SSF](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [STC](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [STDDEV](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [STOCH](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [STOCHF](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [STOCHRSI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [SUM](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [SUPERTREND](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [SWAK_2PHP](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [SWAK_BP](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [SWAK_BUTTER](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [SWAK_GAUSS](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [SWAK_HP](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [T3](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [TEMA](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [TRANGE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [TRIMA](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [TRIX](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [TSF](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [TSI](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [TYPPRICE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [ULCER](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [ULCER_ROLL](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [ULTOSC](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [VAR](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [VHF](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [VIDYA](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [VORTEX](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [VWAP](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [VWMA](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [WAD](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [WAVETREND](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [WCLPRICE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [WILLR](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [WMA](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [ZIGZAG](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [ZLEMA](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |
| [ZSCORE](https://github.com/TA-Lib/ta-lib/blob/main/ta_func_list.txt) | 지표 함수 |  |

수집일: 2026-12-14 · [수집·검증 방법](methodology.md)
