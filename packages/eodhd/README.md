# @corsair-dev/eodhd

EODHD prices, fundamentals, market calendars and economic data (63 operations).

## Install

```bash
pnpm add @corsair-dev/eodhd
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `eodhd.api.account.get` | `read` | Get current user details. |
| `calendars.getEarningsTrends` | `eodhd.api.calendars.getEarningsTrends` | `read` | Retrieve earnings trends data. |
| `calendars.getUpcomingDividends` | `eodhd.api.calendars.getUpcomingDividends` | `read` | Retrieve upcoming dividends calendar. |
| `calendars.getUpcomingEarnings` | `eodhd.api.calendars.getUpcomingEarnings` | `read` | Retrieve upcoming earnings data. |
| `calendars.getUpcomingIPOs` | `eodhd.api.calendars.getUpcomingIPOs` | `read` | Retrieve upcoming IPO data. |
| `calendars.getUpcomingSplits` | `eodhd.api.calendars.getUpcomingSplits` | `read` | Retrieve upcoming and historical stock splits. |
| `cboe.getIndex` | `eodhd.api.cboe.getIndex` | `read` | Get CBOE index historical data. |
| `cboe.listIndices` | `eodhd.api.cboe.listIndices` | `read` | List the Cboe indices available through EODHD. |
| `corporateActions.getHistoricalDividends` | `eodhd.api.corporateActions.getHistoricalDividends` | `read` | Retrieve historical dividend data. |
| `corporateActions.getHistoricalSplits` | `eodhd.api.corporateActions.getHistoricalSplits` | `read` | Retrieve historical split data. |
| `corporateActions.getInsiderTransactionsV2` | `eodhd.api.corporateActions.getInsiderTransactionsV2` | `read` | Insider Transactions v2 (SEC Form 4). |
| `corporateActions.getSymbolChangeHistory` | `eodhd.api.corporateActions.getSymbolChangeHistory` | `read` | Retrieve symbol change history. |
| `creditRisk.getCdsMarketAggregates` | `eodhd.api.creditRisk.getCdsMarketAggregates` | `read` | Get CDS market aggregate statistics. |
| `creditRisk.getCorporateCmdi` | `eodhd.api.creditRisk.getCorporateCmdi` | `read` | Get corporate market debt indices (CMDI). |
| `creditRisk.getCorporateHqmYields` | `eodhd.api.creditRisk.getCorporateHqmYields` | `read` | Get high quality market (HQM) corporate bond yields. |
| `creditRisk.getSovereignCdsSpreads` | `eodhd.api.creditRisk.getSovereignCdsSpreads` | `read` | Get sovereign CDS spreads. |
| `creditRisk.getSovereignCreditRatings` | `eodhd.api.creditRisk.getSovereignCreditRatings` | `read` | Get sovereign credit ratings. |
| `creditRisk.getSovereignDefaultSpreads` | `eodhd.api.creditRisk.getSovereignDefaultSpreads` | `read` | Get default spreads by rating. |
| `creditRisk.getSovereignRiskPremium` | `eodhd.api.creditRisk.getSovereignRiskPremium` | `read` | Get sovereign country risk premiums. |
| `economics.getCommodityHistoricalData` | `eodhd.api.economics.getCommodityHistoricalData` | `read` | Get historical commodity prices. |
| `economics.getEconomicEventsData` | `eodhd.api.economics.getEconomicEventsData` | `read` | Retrieve economic events data. |
| `economics.getMacroIndicatorData` | `eodhd.api.economics.getMacroIndicatorData` | `read` | Retrieve macroeconomic indicators for a specific country. |
| `exchanges.getExchangeDetails` | `eodhd.api.exchanges.getExchangeDetails` | `read` | Retrieve details for a specific exchange. |
| `exchanges.getExchangeDetailsV2` | `eodhd.api.exchanges.getExchangeDetailsV2` | `read` | Get exchange details and trading hours (v2). |
| `exchanges.getIdMapping` | `eodhd.api.exchanges.getIdMapping` | `read` | Map between financial identifiers. |
| `exchanges.list` | `eodhd.api.exchanges.list` | `read` | List supported exchanges. |
| `exchanges.listExchangeDetailsV2` | `eodhd.api.exchanges.listExchangeDetailsV2` | `read` | List available exchanges (v2). |
| `exchanges.listSymbols` | `eodhd.api.exchanges.listSymbols` | `read` | Retrieve the list of tickers for a specific exchange. |
| `fundamentals.getBulkFundamentals` | `eodhd.api.fundamentals.getBulkFundamentals` | `read` | Retrieve bulk fundamental data for an exchange. |
| `fundamentals.getBulkFundamentalsV11` | `eodhd.api.fundamentals.getBulkFundamentalsV11` | `read` | Retrieve bulk fundamental data for an exchange (v1.1). |
| `fundamentals.getFundamentalData` | `eodhd.api.fundamentals.getFundamentalData` | `read` | Retrieve filtered fundamental data for a specific symbol. |
| `fundamentals.getFundamentalDataV11` | `eodhd.api.fundamentals.getFundamentalDataV11` | `read` | Retrieve filtered fundamental data for a specific symbol (v1.1). |
| `logos.getTickerLogo` | `eodhd.api.logos.getTickerLogo` | `read` | Get ticker logo (PNG). |
| `logos.getTickerLogoSvg` | `eodhd.api.logos.getTickerLogoSvg` | `read` | Get ticker logo (SVG). |
| `news.getFinancialNews` | `eodhd.api.news.getFinancialNews` | `read` | Retrieve financial news articles. |
| `news.getNewsWordWeights` | `eodhd.api.news.getNewsWordWeights` | `read` | Top weighted news keywords for a ticker. |
| `news.getSentimentData` | `eodhd.api.news.getSentimentData` | `read` | Retrieve market news sentiment data. |
| `prices.getBulkEod` | `eodhd.api.prices.getBulkEod` | `read` | Retrieve bulk EOD, splits, or dividends data. |
| `prices.getDelayedQuotes` | `eodhd.api.prices.getDelayedQuotes` | `read` | Retrieve delayed real-time stock prices. |
| `prices.getEod` | `eodhd.api.prices.getEod` | `read` | Retrieve end-of-day historical price data. |
| `prices.getIntradayHistoricalData` | `eodhd.api.prices.getIntradayHistoricalData` | `read` | Retrieve intraday historical price data. |
| `prices.getRealTimeHistory` | `eodhd.api.prices.getRealTimeHistory` | `read` | Retrieve recent closed one-minute bars for a real-time symbol. |
| `prices.getTickData` | `eodhd.api.prices.getTickData` | `read` | Retrieve historical tick data. |
| `prices.getUSQuoteDelayed` | `eodhd.api.prices.getUSQuoteDelayed` | `read` | Get US delayed stock quotes. |
| `rates.getFundingStressSpreads` | `eodhd.api.rates.getFundingStressSpreads` | `read` | Get funding-stress spreads. |
| `rates.getPolicyRates` | `eodhd.api.rates.getPolicyRates` | `read` | Get central bank policy rates. |
| `rates.getReferenceRates` | `eodhd.api.rates.getReferenceRates` | `read` | Get reference interest rates. |
| `realEstate.getRealEstateCountries` | `eodhd.api.realEstate.getRealEstateCountries` | `read` | List covered real estate countries. |
| `realEstate.getRealEstateDetailedPrices` | `eodhd.api.realEstate.getRealEstateDetailedPrices` | `read` | Get detailed real estate property prices. |
| `realEstate.getRealEstateDetailedSeries` | `eodhd.api.realEstate.getRealEstateDetailedSeries` | `read` | List available detailed real estate series. |
| `realEstate.getRealEstateSelectedPrices` | `eodhd.api.realEstate.getRealEstateSelectedPrices` | `read` | Get selected real estate property prices. |
| `sanctions.getSanctionsEntities` | `eodhd.api.sanctions.getSanctionsEntities` | `read` | Get sanctioned entities. |
| `sanctions.getSanctionsPrograms` | `eodhd.api.sanctions.getSanctionsPrograms` | `read` | Get sanctions programs. |
| `sanctions.getSanctionsSources` | `eodhd.api.sanctions.getSanctionsSources` | `read` | Get sanctions sources. |
| `sanctions.getSanctionsVessels` | `eodhd.api.sanctions.getSanctionsVessels` | `read` | Get sanctioned vessels. |
| `stocks.getHistoricalMarketCap` | `eodhd.api.stocks.getHistoricalMarketCap` | `read` | Retrieve historical market capitalization data. |
| `symbols.screen` | `eodhd.api.symbols.screen` | `read` | Get filtered stock data based on user-defined criteria. |
| `symbols.search` | `eodhd.api.symbols.search` | `read` | Search stocks, companies, and ISINs. |
| `technical.getTechnicalIndicatorData` | `eodhd.api.technical.getTechnicalIndicatorData` | `read` | Retrieve technical indicator data for a specified symbol. |
| `treasury.getUSTBillRates` | `eodhd.api.treasury.getUSTBillRates` | `read` | Get US Treasury bill rates. |
| `treasury.getUSTLongTermRates` | `eodhd.api.treasury.getUSTLongTermRates` | `read` | Get US Treasury long-term rates. |
| `treasury.getUSTRealYieldRates` | `eodhd.api.treasury.getUSTRealYieldRates` | `read` | Get US Treasury real yield curve rates. |
| `treasury.getUSTYieldRates` | `eodhd.api.treasury.getUSTYieldRates` | `read` | Get US Treasury yield curve rates. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/eodhd

## License

Apache-2.0
