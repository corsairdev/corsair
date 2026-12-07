# @corsair-dev/financialdatasets

Financial Datasets market prices, financial statements, filings, ownership, news and macro data (85 operations).

## Install

```bash
pnpm add @corsair-dev/financialdatasets
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activistOwnership.list` | `financialdatasets.api.activistOwnership.list` | `read` | Get activist stakes from Financial Datasets. |
| `beneficialOwnership.list` | `financialdatasets.api.beneficialOwnership.list` | `read` | Get beneficial ownership. |
| `companies.getCompanyFacts` | `financialdatasets.api.companies.getCompanyFacts` | `read` | Get company facts from Financial Datasets. |
| `companies.listCiks` | `financialdatasets.api.companies.listCiks` | `read` | Available CIKs for company facts. |
| `companies.listTickers` | `financialdatasets.api.companies.listTickers` | `read` | Available tickers for company facts. |
| `earnings.list` | `financialdatasets.api.earnings.list` | `read` | Get earnings snapshot. |
| `earnings.listTickers` | `financialdatasets.api.earnings.listTickers` | `read` | Available tickers for earnings. |
| `filings.getFilingItemsRequestResult` | `financialdatasets.api.filings.getFilingItemsRequestResult` | `read` | Get the result of an accepted filing items request. |
| `filings.getItems` | `financialdatasets.api.filings.getItems` | `read` | Get SEC filing items. |
| `filings.list` | `financialdatasets.api.filings.list` | `read` | Get SEC filings from Financial Datasets. |
| `filings.listCiks` | `financialdatasets.api.filings.listCiks` | `read` | Available CIKs for SEC filings. |
| `filings.listItemTypes` | `financialdatasets.api.filings.listItemTypes` | `read` | Available filing item types. |
| `filings.listTickers` | `financialdatasets.api.filings.listTickers` | `read` | Available tickers for SEC filings. |
| `filings.listTypes` | `financialdatasets.api.filings.listTypes` | `read` | Available SEC filing types. |
| `financials.getAllAsReportedFinancials` | `financialdatasets.api.financials.getAllAsReportedFinancials` | `read` | Get all as-reported financials. |
| `financials.getAllFinancialStatements` | `financialdatasets.api.financials.getAllFinancialStatements` | `read` | Get all financial statements. |
| `financials.getAllSegmentedFinancials` | `financialdatasets.api.financials.getAllSegmentedFinancials` | `read` | Get all segmented financials. |
| `financials.getBalanceSheetAsReported` | `financialdatasets.api.financials.getBalanceSheetAsReported` | `read` | Get balance sheet (as-reported). |
| `financials.getBalanceSheets` | `financialdatasets.api.financials.getBalanceSheets` | `read` | Get balance sheets from Financial Datasets. |
| `financials.getBalanceSheetSegments` | `financialdatasets.api.financials.getBalanceSheetSegments` | `read` | Get balance sheet segments. |
| `financials.getCashFlowStatementAsReported` | `financialdatasets.api.financials.getCashFlowStatementAsReported` | `read` | Get cash flow statement (as-reported). |
| `financials.getCashFlowStatements` | `financialdatasets.api.financials.getCashFlowStatements` | `read` | Get cash flow statements. |
| `financials.getCashFlowStatementSegments` | `financialdatasets.api.financials.getCashFlowStatementSegments` | `read` | Get cash flow statement segments. |
| `financials.getCustomerConcentrations` | `financialdatasets.api.financials.getCustomerConcentrations` | `read` | Get customer concentrations. |
| `financials.getDebtSchedule` | `financialdatasets.api.financials.getDebtSchedule` | `read` | Get debt schedules from Financial Datasets. |
| `financials.getDeferredRevenue` | `financialdatasets.api.financials.getDeferredRevenue` | `read` | Get deferred revenue. |
| `financials.getEquityInvestments` | `financialdatasets.api.financials.getEquityInvestments` | `read` | Get equity investments. |
| `financials.getIncomeStatementAsReported` | `financialdatasets.api.financials.getIncomeStatementAsReported` | `read` | Get income statement (as-reported). |
| `financials.getIncomeStatements` | `financialdatasets.api.financials.getIncomeStatements` | `read` | Get income statements. |
| `financials.getIncomeStatementSegments` | `financialdatasets.api.financials.getIncomeStatementSegments` | `read` | Get income statement segments. |
| `financials.getIncomeTaxes` | `financialdatasets.api.financials.getIncomeTaxes` | `read` | Get income taxes from Financial Datasets. |
| `financials.getInventory` | `financialdatasets.api.financials.getInventory` | `read` | Get inventory from Financial Datasets. |
| `financials.getInvestmentSecurities` | `financialdatasets.api.financials.getInvestmentSecurities` | `read` | Get investment securities. |
| `financials.getLeases` | `financialdatasets.api.financials.getLeases` | `read` | Get leases from Financial Datasets. |
| `financials.getMergersAndAcquisitions` | `financialdatasets.api.financials.getMergersAndAcquisitions` | `read` | Get mergers and acquisitions. |
| `financials.getScreenerFilters` | `financialdatasets.api.financials.getScreenerFilters` | `read` | Available screener filter fields. |
| `financials.getSegmentCosts` | `financialdatasets.api.financials.getSegmentCosts` | `read` | Get segment costs from Financial Datasets. |
| `financials.getShareRepurchases` | `financialdatasets.api.financials.getShareRepurchases` | `read` | Get share repurchases. |
| `financials.getStockBasedCompensation` | `financialdatasets.api.financials.getStockBasedCompensation` | `read` | Get stock-based compensation. |
| `financials.searchFinancials` | `financialdatasets.api.financials.searchFinancials` | `read` | Search financial statements. |
| `financials.searchLineItems` | `financialdatasets.api.financials.searchLineItems` | `read` | Search specific financial metrics. |
| `indexFunds.list` | `financialdatasets.api.indexFunds.list` | `read` | Get ETF / index-fund holdings. |
| `indexFunds.listTickers` | `financialdatasets.api.indexFunds.listTickers` | `read` | List available fund tickers (discovery). |
| `insiderOwnership.list` | `financialdatasets.api.insiderOwnership.list` | `read` | Get insider ownership. |
| `insiderSaleNotices.list` | `financialdatasets.api.insiderSaleNotices.list` | `read` | Get insider sale notices. |
| `insiderTrades.list` | `financialdatasets.api.insiderTrades.list` | `read` | Get insider trades from Financial Datasets. |
| `institutionalHoldings.list` | `financialdatasets.api.institutionalHoldings.list` | `read` | Get 13F institutional holdings. |
| `institutionalHoldings.listInvestors` | `financialdatasets.api.institutionalHoldings.listInvestors` | `read` | Find an investor's CIK by name (discovery). |
| `institutionalHoldings.listTickers` | `financialdatasets.api.institutionalHoldings.listTickers` | `read` | List tickers currently held by any 13F filer (discovery). |
| `ipos.list` | `financialdatasets.api.ipos.list` | `read` | Get IPO filings from Financial Datasets. |
| `kpis.listGuidance` | `financialdatasets.api.kpis.listGuidance` | `read` | Get forward guidance. |
| `kpis.listMetrics` | `financialdatasets.api.kpis.listMetrics` | `read` | Get KPI metrics from Financial Datasets. |
| `kpis.listNonGaapMetrics` | `financialdatasets.api.kpis.listNonGaapMetrics` | `read` | Get non-GAAP metrics. |
| `kpis.listSectors` | `financialdatasets.api.kpis.listSectors` | `read` | Get available KPI sectors. |
| `kpis.listTickers` | `financialdatasets.api.kpis.listTickers` | `read` | Get available KPI tickers. |
| `macro.getGdp` | `financialdatasets.api.macro.getGdp` | `read` | GDP (Historical) from Financial Datasets. |
| `macro.getGdpSnapshot` | `financialdatasets.api.macro.getGdpSnapshot` | `read` | GDP (Snapshot) from Financial Datasets. |
| `macro.getGpuPrices` | `financialdatasets.api.macro.getGpuPrices` | `read` | GPU Prices (Historical). |
| `macro.getGpuPricesSeries` | `financialdatasets.api.macro.getGpuPricesSeries` | `read` | GPU Prices (Series) from Financial Datasets. |
| `macro.getGpuPricesSnapshot` | `financialdatasets.api.macro.getGpuPricesSnapshot` | `read` | GPU Prices (Snapshot). |
| `macro.getInflation` | `financialdatasets.api.macro.getInflation` | `read` | Inflation (Historical). |
| `macro.getInflationSeries` | `financialdatasets.api.macro.getInflationSeries` | `read` | Inflation series from Financial Datasets. |
| `macro.getInflationSnapshot` | `financialdatasets.api.macro.getInflationSnapshot` | `read` | Inflation (Snapshot). |
| `macro.getInterestRates` | `financialdatasets.api.macro.getInterestRates` | `read` | Interest Rates (Historical). |
| `macro.getInterestRatesBanks` | `financialdatasets.api.macro.getInterestRatesBanks` | `read` | Available central banks. |
| `macro.getInterestRatesSnapshot` | `financialdatasets.api.macro.getInterestRatesSnapshot` | `read` | Interest Rates (Snapshot). |
| `macro.getLabor` | `financialdatasets.api.macro.getLabor` | `read` | Labor Market (Historical). |
| `macro.getLaborSeries` | `financialdatasets.api.macro.getLaborSeries` | `read` | Labor market series from Financial Datasets. |
| `macro.getLaborSnapshot` | `financialdatasets.api.macro.getLaborSnapshot` | `read` | Labor Market (Snapshot). |
| `macro.getYieldCurve` | `financialdatasets.api.macro.getYieldCurve` | `read` | Treasury Yields (Historical). |
| `macro.getYieldCurveSnapshot` | `financialdatasets.api.macro.getYieldCurveSnapshot` | `read` | Treasury Yields (Snapshot). |
| `macro.listGdpSeries` | `financialdatasets.api.macro.listGdpSeries` | `read` | GDP series from Financial Datasets. |
| `metrics.getSnapshot` | `financialdatasets.api.metrics.getSnapshot` | `read` | Financial Metrics Snapshot (Real-Time). |
| `metrics.list` | `financialdatasets.api.metrics.list` | `read` | Get financial metrics. |
| `metrics.listTickers` | `financialdatasets.api.metrics.listTickers` | `read` | Available tickers for financial metrics snapshots. |
| `news.list` | `financialdatasets.api.news.list` | `read` | Get news articles from Financial Datasets. |
| `politicianTrades.list` | `financialdatasets.api.politicianTrades.list` | `read` | Get politician trades. |
| `prices.getPriceBeta` | `financialdatasets.api.prices.getPriceBeta` | `read` | Get market beta snapshot. |
| `prices.getPriceSnapshotMarket` | `financialdatasets.api.prices.getPriceSnapshotMarket` | `read` | Market Snapshot (Real-Time). |
| `prices.getPriceSnapshotTickers` | `financialdatasets.api.prices.getPriceSnapshotTickers` | `read` | Available tickers for price snapshots. |
| `prices.getSnapshot` | `financialdatasets.api.prices.getSnapshot` | `read` | Price Snapshot (Real-Time). |
| `prices.list` | `financialdatasets.api.prices.list` | `read` | Get historical stock price data. |
| `prices.listTickers` | `financialdatasets.api.prices.listTickers` | `read` | Available tickers for price history. |
| `tokenizedStocks.getMarketSnapshot` | `financialdatasets.api.tokenizedStocks.getMarketSnapshot` | `read` | Tokenized Stock Market Snapshot (Real-Time). |
| `tokenizedStocks.getSnapshot` | `financialdatasets.api.tokenizedStocks.getSnapshot` | `read` | Tokenized Stock Price Snapshot (Real-Time). |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 32 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/financialdatasets

## License

Apache-2.0
