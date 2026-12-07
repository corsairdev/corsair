// Generated with endpoints/operation-types.ts from FinancialDatasets's OpenAPI spec:
// one entry per operation in financialdatasets-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { financialdatasetsSchemaEntry } from './openapi-schema';
import { createFinancialDatasetsOperation as op } from './operations';

export const financialdatasetsEndpointsNested = {
	activistOwnership: {
		list: op('activistOwnership.list'),
	},
	beneficialOwnership: {
		list: op('beneficialOwnership.list'),
	},
	companies: {
		getCompanyFacts: op('companies.getCompanyFacts'),
		listCiks: op('companies.listCiks'),
		listTickers: op('companies.listTickers'),
	},
	earnings: {
		list: op('earnings.list'),
		listTickers: op('earnings.listTickers'),
	},
	filings: {
		getFilingItemsRequestResult: op('filings.getFilingItemsRequestResult'),
		getItems: op('filings.getItems'),
		list: op('filings.list'),
		listCiks: op('filings.listCiks'),
		listItemTypes: op('filings.listItemTypes'),
		listTickers: op('filings.listTickers'),
		listTypes: op('filings.listTypes'),
	},
	financials: {
		getAllAsReportedFinancials: op('financials.getAllAsReportedFinancials'),
		getAllFinancialStatements: op('financials.getAllFinancialStatements'),
		getAllSegmentedFinancials: op('financials.getAllSegmentedFinancials'),
		getBalanceSheetAsReported: op('financials.getBalanceSheetAsReported'),
		getBalanceSheetSegments: op('financials.getBalanceSheetSegments'),
		getBalanceSheets: op('financials.getBalanceSheets'),
		getCashFlowStatementAsReported: op(
			'financials.getCashFlowStatementAsReported',
		),
		getCashFlowStatementSegments: op('financials.getCashFlowStatementSegments'),
		getCashFlowStatements: op('financials.getCashFlowStatements'),
		getCustomerConcentrations: op('financials.getCustomerConcentrations'),
		getDebtSchedule: op('financials.getDebtSchedule'),
		getDeferredRevenue: op('financials.getDeferredRevenue'),
		getEquityInvestments: op('financials.getEquityInvestments'),
		getIncomeStatementAsReported: op('financials.getIncomeStatementAsReported'),
		getIncomeStatementSegments: op('financials.getIncomeStatementSegments'),
		getIncomeStatements: op('financials.getIncomeStatements'),
		getIncomeTaxes: op('financials.getIncomeTaxes'),
		getInventory: op('financials.getInventory'),
		getInvestmentSecurities: op('financials.getInvestmentSecurities'),
		getLeases: op('financials.getLeases'),
		getMergersAndAcquisitions: op('financials.getMergersAndAcquisitions'),
		getScreenerFilters: op('financials.getScreenerFilters'),
		getSegmentCosts: op('financials.getSegmentCosts'),
		getShareRepurchases: op('financials.getShareRepurchases'),
		getStockBasedCompensation: op('financials.getStockBasedCompensation'),
		searchFinancials: op('financials.searchFinancials'),
		searchLineItems: op('financials.searchLineItems'),
	},
	indexFunds: {
		list: op('indexFunds.list'),
		listTickers: op('indexFunds.listTickers'),
	},
	insiderOwnership: {
		list: op('insiderOwnership.list'),
	},
	insiderSaleNotices: {
		list: op('insiderSaleNotices.list'),
	},
	insiderTrades: {
		list: op('insiderTrades.list'),
	},
	institutionalHoldings: {
		list: op('institutionalHoldings.list'),
		listInvestors: op('institutionalHoldings.listInvestors'),
		listTickers: op('institutionalHoldings.listTickers'),
	},
	ipos: {
		list: op('ipos.list'),
	},
	kpis: {
		listGuidance: op('kpis.listGuidance'),
		listMetrics: op('kpis.listMetrics'),
		listNonGaapMetrics: op('kpis.listNonGaapMetrics'),
		listSectors: op('kpis.listSectors'),
		listTickers: op('kpis.listTickers'),
	},
	macro: {
		getGdp: op('macro.getGdp'),
		getGdpSnapshot: op('macro.getGdpSnapshot'),
		getGpuPrices: op('macro.getGpuPrices'),
		getGpuPricesSeries: op('macro.getGpuPricesSeries'),
		getGpuPricesSnapshot: op('macro.getGpuPricesSnapshot'),
		getInflation: op('macro.getInflation'),
		getInflationSeries: op('macro.getInflationSeries'),
		getInflationSnapshot: op('macro.getInflationSnapshot'),
		getInterestRates: op('macro.getInterestRates'),
		getInterestRatesBanks: op('macro.getInterestRatesBanks'),
		getInterestRatesSnapshot: op('macro.getInterestRatesSnapshot'),
		getLabor: op('macro.getLabor'),
		getLaborSeries: op('macro.getLaborSeries'),
		getLaborSnapshot: op('macro.getLaborSnapshot'),
		getYieldCurve: op('macro.getYieldCurve'),
		getYieldCurveSnapshot: op('macro.getYieldCurveSnapshot'),
		listGdpSeries: op('macro.listGdpSeries'),
	},
	metrics: {
		getSnapshot: op('metrics.getSnapshot'),
		list: op('metrics.list'),
		listTickers: op('metrics.listTickers'),
	},
	news: {
		list: op('news.list'),
	},
	politicianTrades: {
		list: op('politicianTrades.list'),
	},
	prices: {
		getPriceBeta: op('prices.getPriceBeta'),
		getPriceSnapshotMarket: op('prices.getPriceSnapshotMarket'),
		getPriceSnapshotTickers: op('prices.getPriceSnapshotTickers'),
		getSnapshot: op('prices.getSnapshot'),
		list: op('prices.list'),
		listTickers: op('prices.listTickers'),
	},
	tokenizedStocks: {
		getMarketSnapshot: op('tokenizedStocks.getMarketSnapshot'),
		getSnapshot: op('tokenizedStocks.getSnapshot'),
	},
} as const;

export const financialdatasetsEndpointSchemas = {
	'activistOwnership.list': financialdatasetsSchemaEntry(
		'activistOwnership.list',
	),
	'beneficialOwnership.list': financialdatasetsSchemaEntry(
		'beneficialOwnership.list',
	),
	'companies.getCompanyFacts': financialdatasetsSchemaEntry(
		'companies.getCompanyFacts',
	),
	'companies.listCiks': financialdatasetsSchemaEntry('companies.listCiks'),
	'companies.listTickers': financialdatasetsSchemaEntry(
		'companies.listTickers',
	),
	'earnings.list': financialdatasetsSchemaEntry('earnings.list'),
	'earnings.listTickers': financialdatasetsSchemaEntry('earnings.listTickers'),
	'filings.getFilingItemsRequestResult': financialdatasetsSchemaEntry(
		'filings.getFilingItemsRequestResult',
	),
	'filings.getItems': financialdatasetsSchemaEntry('filings.getItems'),
	'filings.list': financialdatasetsSchemaEntry('filings.list'),
	'filings.listCiks': financialdatasetsSchemaEntry('filings.listCiks'),
	'filings.listItemTypes': financialdatasetsSchemaEntry(
		'filings.listItemTypes',
	),
	'filings.listTickers': financialdatasetsSchemaEntry('filings.listTickers'),
	'filings.listTypes': financialdatasetsSchemaEntry('filings.listTypes'),
	'financials.getAllAsReportedFinancials': financialdatasetsSchemaEntry(
		'financials.getAllAsReportedFinancials',
	),
	'financials.getAllFinancialStatements': financialdatasetsSchemaEntry(
		'financials.getAllFinancialStatements',
	),
	'financials.getAllSegmentedFinancials': financialdatasetsSchemaEntry(
		'financials.getAllSegmentedFinancials',
	),
	'financials.getBalanceSheetAsReported': financialdatasetsSchemaEntry(
		'financials.getBalanceSheetAsReported',
	),
	'financials.getBalanceSheetSegments': financialdatasetsSchemaEntry(
		'financials.getBalanceSheetSegments',
	),
	'financials.getBalanceSheets': financialdatasetsSchemaEntry(
		'financials.getBalanceSheets',
	),
	'financials.getCashFlowStatementAsReported': financialdatasetsSchemaEntry(
		'financials.getCashFlowStatementAsReported',
	),
	'financials.getCashFlowStatementSegments': financialdatasetsSchemaEntry(
		'financials.getCashFlowStatementSegments',
	),
	'financials.getCashFlowStatements': financialdatasetsSchemaEntry(
		'financials.getCashFlowStatements',
	),
	'financials.getCustomerConcentrations': financialdatasetsSchemaEntry(
		'financials.getCustomerConcentrations',
	),
	'financials.getDebtSchedule': financialdatasetsSchemaEntry(
		'financials.getDebtSchedule',
	),
	'financials.getDeferredRevenue': financialdatasetsSchemaEntry(
		'financials.getDeferredRevenue',
	),
	'financials.getEquityInvestments': financialdatasetsSchemaEntry(
		'financials.getEquityInvestments',
	),
	'financials.getIncomeStatementAsReported': financialdatasetsSchemaEntry(
		'financials.getIncomeStatementAsReported',
	),
	'financials.getIncomeStatementSegments': financialdatasetsSchemaEntry(
		'financials.getIncomeStatementSegments',
	),
	'financials.getIncomeStatements': financialdatasetsSchemaEntry(
		'financials.getIncomeStatements',
	),
	'financials.getIncomeTaxes': financialdatasetsSchemaEntry(
		'financials.getIncomeTaxes',
	),
	'financials.getInventory': financialdatasetsSchemaEntry(
		'financials.getInventory',
	),
	'financials.getInvestmentSecurities': financialdatasetsSchemaEntry(
		'financials.getInvestmentSecurities',
	),
	'financials.getLeases': financialdatasetsSchemaEntry('financials.getLeases'),
	'financials.getMergersAndAcquisitions': financialdatasetsSchemaEntry(
		'financials.getMergersAndAcquisitions',
	),
	'financials.getScreenerFilters': financialdatasetsSchemaEntry(
		'financials.getScreenerFilters',
	),
	'financials.getSegmentCosts': financialdatasetsSchemaEntry(
		'financials.getSegmentCosts',
	),
	'financials.getShareRepurchases': financialdatasetsSchemaEntry(
		'financials.getShareRepurchases',
	),
	'financials.getStockBasedCompensation': financialdatasetsSchemaEntry(
		'financials.getStockBasedCompensation',
	),
	'financials.searchFinancials': financialdatasetsSchemaEntry(
		'financials.searchFinancials',
	),
	'financials.searchLineItems': financialdatasetsSchemaEntry(
		'financials.searchLineItems',
	),
	'indexFunds.list': financialdatasetsSchemaEntry('indexFunds.list'),
	'indexFunds.listTickers': financialdatasetsSchemaEntry(
		'indexFunds.listTickers',
	),
	'insiderOwnership.list': financialdatasetsSchemaEntry(
		'insiderOwnership.list',
	),
	'insiderSaleNotices.list': financialdatasetsSchemaEntry(
		'insiderSaleNotices.list',
	),
	'insiderTrades.list': financialdatasetsSchemaEntry('insiderTrades.list'),
	'institutionalHoldings.list': financialdatasetsSchemaEntry(
		'institutionalHoldings.list',
	),
	'institutionalHoldings.listInvestors': financialdatasetsSchemaEntry(
		'institutionalHoldings.listInvestors',
	),
	'institutionalHoldings.listTickers': financialdatasetsSchemaEntry(
		'institutionalHoldings.listTickers',
	),
	'ipos.list': financialdatasetsSchemaEntry('ipos.list'),
	'kpis.listGuidance': financialdatasetsSchemaEntry('kpis.listGuidance'),
	'kpis.listMetrics': financialdatasetsSchemaEntry('kpis.listMetrics'),
	'kpis.listNonGaapMetrics': financialdatasetsSchemaEntry(
		'kpis.listNonGaapMetrics',
	),
	'kpis.listSectors': financialdatasetsSchemaEntry('kpis.listSectors'),
	'kpis.listTickers': financialdatasetsSchemaEntry('kpis.listTickers'),
	'macro.getGdp': financialdatasetsSchemaEntry('macro.getGdp'),
	'macro.getGdpSnapshot': financialdatasetsSchemaEntry('macro.getGdpSnapshot'),
	'macro.getGpuPrices': financialdatasetsSchemaEntry('macro.getGpuPrices'),
	'macro.getGpuPricesSeries': financialdatasetsSchemaEntry(
		'macro.getGpuPricesSeries',
	),
	'macro.getGpuPricesSnapshot': financialdatasetsSchemaEntry(
		'macro.getGpuPricesSnapshot',
	),
	'macro.getInflation': financialdatasetsSchemaEntry('macro.getInflation'),
	'macro.getInflationSeries': financialdatasetsSchemaEntry(
		'macro.getInflationSeries',
	),
	'macro.getInflationSnapshot': financialdatasetsSchemaEntry(
		'macro.getInflationSnapshot',
	),
	'macro.getInterestRates': financialdatasetsSchemaEntry(
		'macro.getInterestRates',
	),
	'macro.getInterestRatesBanks': financialdatasetsSchemaEntry(
		'macro.getInterestRatesBanks',
	),
	'macro.getInterestRatesSnapshot': financialdatasetsSchemaEntry(
		'macro.getInterestRatesSnapshot',
	),
	'macro.getLabor': financialdatasetsSchemaEntry('macro.getLabor'),
	'macro.getLaborSeries': financialdatasetsSchemaEntry('macro.getLaborSeries'),
	'macro.getLaborSnapshot': financialdatasetsSchemaEntry(
		'macro.getLaborSnapshot',
	),
	'macro.getYieldCurve': financialdatasetsSchemaEntry('macro.getYieldCurve'),
	'macro.getYieldCurveSnapshot': financialdatasetsSchemaEntry(
		'macro.getYieldCurveSnapshot',
	),
	'macro.listGdpSeries': financialdatasetsSchemaEntry('macro.listGdpSeries'),
	'metrics.getSnapshot': financialdatasetsSchemaEntry('metrics.getSnapshot'),
	'metrics.list': financialdatasetsSchemaEntry('metrics.list'),
	'metrics.listTickers': financialdatasetsSchemaEntry('metrics.listTickers'),
	'news.list': financialdatasetsSchemaEntry('news.list'),
	'politicianTrades.list': financialdatasetsSchemaEntry(
		'politicianTrades.list',
	),
	'prices.getPriceBeta': financialdatasetsSchemaEntry('prices.getPriceBeta'),
	'prices.getPriceSnapshotMarket': financialdatasetsSchemaEntry(
		'prices.getPriceSnapshotMarket',
	),
	'prices.getPriceSnapshotTickers': financialdatasetsSchemaEntry(
		'prices.getPriceSnapshotTickers',
	),
	'prices.getSnapshot': financialdatasetsSchemaEntry('prices.getSnapshot'),
	'prices.list': financialdatasetsSchemaEntry('prices.list'),
	'prices.listTickers': financialdatasetsSchemaEntry('prices.listTickers'),
	'tokenizedStocks.getMarketSnapshot': financialdatasetsSchemaEntry(
		'tokenizedStocks.getMarketSnapshot',
	),
	'tokenizedStocks.getSnapshot': financialdatasetsSchemaEntry(
		'tokenizedStocks.getSnapshot',
	),
} satisfies RequiredPluginEndpointSchemas<
	typeof financialdatasetsEndpointsNested
>;

export const financialdatasetsEndpointMeta = {
	'activistOwnership.list': {
		riskLevel: 'read',
		description: 'Get activist stakes from Financial Datasets.',
	},
	'beneficialOwnership.list': {
		riskLevel: 'read',
		description: 'Get beneficial ownership.',
	},
	'companies.getCompanyFacts': {
		riskLevel: 'read',
		description: 'Get company facts from Financial Datasets.',
	},
	'companies.listCiks': {
		riskLevel: 'read',
		description: 'Available CIKs for company facts.',
	},
	'companies.listTickers': {
		riskLevel: 'read',
		description: 'Available tickers for company facts.',
	},
	'earnings.list': {
		riskLevel: 'read',
		description: 'Get earnings snapshot.',
	},
	'earnings.listTickers': {
		riskLevel: 'read',
		description: 'Available tickers for earnings.',
	},
	'filings.getFilingItemsRequestResult': {
		riskLevel: 'read',
		description: 'Get the result of an accepted filing items request.',
	},
	'filings.getItems': {
		riskLevel: 'read',
		description: 'Get SEC filing items.',
	},
	'filings.list': {
		riskLevel: 'read',
		description: 'Get SEC filings from Financial Datasets.',
	},
	'filings.listCiks': {
		riskLevel: 'read',
		description: 'Available CIKs for SEC filings.',
	},
	'filings.listItemTypes': {
		riskLevel: 'read',
		description: 'Available filing item types.',
	},
	'filings.listTickers': {
		riskLevel: 'read',
		description: 'Available tickers for SEC filings.',
	},
	'filings.listTypes': {
		riskLevel: 'read',
		description: 'Available SEC filing types.',
	},
	'financials.getAllAsReportedFinancials': {
		riskLevel: 'read',
		description: 'Get all as-reported financials.',
	},
	'financials.getAllFinancialStatements': {
		riskLevel: 'read',
		description: 'Get all financial statements.',
	},
	'financials.getAllSegmentedFinancials': {
		riskLevel: 'read',
		description: 'Get all segmented financials.',
	},
	'financials.getBalanceSheetAsReported': {
		riskLevel: 'read',
		description: 'Get balance sheet (as-reported).',
	},
	'financials.getBalanceSheetSegments': {
		riskLevel: 'read',
		description: 'Get balance sheet segments.',
	},
	'financials.getBalanceSheets': {
		riskLevel: 'read',
		description: 'Get balance sheets from Financial Datasets.',
	},
	'financials.getCashFlowStatementAsReported': {
		riskLevel: 'read',
		description: 'Get cash flow statement (as-reported).',
	},
	'financials.getCashFlowStatementSegments': {
		riskLevel: 'read',
		description: 'Get cash flow statement segments.',
	},
	'financials.getCashFlowStatements': {
		riskLevel: 'read',
		description: 'Get cash flow statements.',
	},
	'financials.getCustomerConcentrations': {
		riskLevel: 'read',
		description: 'Get customer concentrations.',
	},
	'financials.getDebtSchedule': {
		riskLevel: 'read',
		description: 'Get debt schedules from Financial Datasets.',
	},
	'financials.getDeferredRevenue': {
		riskLevel: 'read',
		description: 'Get deferred revenue.',
	},
	'financials.getEquityInvestments': {
		riskLevel: 'read',
		description: 'Get equity investments.',
	},
	'financials.getIncomeStatementAsReported': {
		riskLevel: 'read',
		description: 'Get income statement (as-reported).',
	},
	'financials.getIncomeStatementSegments': {
		riskLevel: 'read',
		description: 'Get income statement segments.',
	},
	'financials.getIncomeStatements': {
		riskLevel: 'read',
		description: 'Get income statements.',
	},
	'financials.getIncomeTaxes': {
		riskLevel: 'read',
		description: 'Get income taxes from Financial Datasets.',
	},
	'financials.getInventory': {
		riskLevel: 'read',
		description: 'Get inventory from Financial Datasets.',
	},
	'financials.getInvestmentSecurities': {
		riskLevel: 'read',
		description: 'Get investment securities.',
	},
	'financials.getLeases': {
		riskLevel: 'read',
		description: 'Get leases from Financial Datasets.',
	},
	'financials.getMergersAndAcquisitions': {
		riskLevel: 'read',
		description: 'Get mergers and acquisitions.',
	},
	'financials.getScreenerFilters': {
		riskLevel: 'read',
		description: 'Available screener filter fields.',
	},
	'financials.getSegmentCosts': {
		riskLevel: 'read',
		description: 'Get segment costs from Financial Datasets.',
	},
	'financials.getShareRepurchases': {
		riskLevel: 'read',
		description: 'Get share repurchases.',
	},
	'financials.getStockBasedCompensation': {
		riskLevel: 'read',
		description: 'Get stock-based compensation.',
	},
	'financials.searchFinancials': {
		riskLevel: 'read',
		description: 'Search financial statements.',
	},
	'financials.searchLineItems': {
		riskLevel: 'read',
		description: 'Search specific financial metrics.',
	},
	'indexFunds.list': {
		riskLevel: 'read',
		description: 'Get ETF / index-fund holdings.',
	},
	'indexFunds.listTickers': {
		riskLevel: 'read',
		description: 'List available fund tickers (discovery).',
	},
	'insiderOwnership.list': {
		riskLevel: 'read',
		description: 'Get insider ownership.',
	},
	'insiderSaleNotices.list': {
		riskLevel: 'read',
		description: 'Get insider sale notices.',
	},
	'insiderTrades.list': {
		riskLevel: 'read',
		description: 'Get insider trades from Financial Datasets.',
	},
	'institutionalHoldings.list': {
		riskLevel: 'read',
		description: 'Get 13F institutional holdings.',
	},
	'institutionalHoldings.listInvestors': {
		riskLevel: 'read',
		description: "Find an investor's CIK by name (discovery).",
	},
	'institutionalHoldings.listTickers': {
		riskLevel: 'read',
		description: 'List tickers currently held by any 13F filer (discovery).',
	},
	'ipos.list': {
		riskLevel: 'read',
		description: 'Get IPO filings from Financial Datasets.',
	},
	'kpis.listGuidance': {
		riskLevel: 'read',
		description: 'Get forward guidance.',
	},
	'kpis.listMetrics': {
		riskLevel: 'read',
		description: 'Get KPI metrics from Financial Datasets.',
	},
	'kpis.listNonGaapMetrics': {
		riskLevel: 'read',
		description: 'Get non-GAAP metrics.',
	},
	'kpis.listSectors': {
		riskLevel: 'read',
		description: 'Get available KPI sectors.',
	},
	'kpis.listTickers': {
		riskLevel: 'read',
		description: 'Get available KPI tickers.',
	},
	'macro.getGdp': {
		riskLevel: 'read',
		description: 'GDP (Historical) from Financial Datasets.',
	},
	'macro.getGdpSnapshot': {
		riskLevel: 'read',
		description: 'GDP (Snapshot) from Financial Datasets.',
	},
	'macro.getGpuPrices': {
		riskLevel: 'read',
		description: 'GPU Prices (Historical).',
	},
	'macro.getGpuPricesSeries': {
		riskLevel: 'read',
		description: 'GPU Prices (Series) from Financial Datasets.',
	},
	'macro.getGpuPricesSnapshot': {
		riskLevel: 'read',
		description: 'GPU Prices (Snapshot).',
	},
	'macro.getInflation': {
		riskLevel: 'read',
		description: 'Inflation (Historical).',
	},
	'macro.getInflationSeries': {
		riskLevel: 'read',
		description: 'Inflation series from Financial Datasets.',
	},
	'macro.getInflationSnapshot': {
		riskLevel: 'read',
		description: 'Inflation (Snapshot).',
	},
	'macro.getInterestRates': {
		riskLevel: 'read',
		description: 'Interest Rates (Historical).',
	},
	'macro.getInterestRatesBanks': {
		riskLevel: 'read',
		description: 'Available central banks.',
	},
	'macro.getInterestRatesSnapshot': {
		riskLevel: 'read',
		description: 'Interest Rates (Snapshot).',
	},
	'macro.getLabor': {
		riskLevel: 'read',
		description: 'Labor Market (Historical).',
	},
	'macro.getLaborSeries': {
		riskLevel: 'read',
		description: 'Labor market series from Financial Datasets.',
	},
	'macro.getLaborSnapshot': {
		riskLevel: 'read',
		description: 'Labor Market (Snapshot).',
	},
	'macro.getYieldCurve': {
		riskLevel: 'read',
		description: 'Treasury Yields (Historical).',
	},
	'macro.getYieldCurveSnapshot': {
		riskLevel: 'read',
		description: 'Treasury Yields (Snapshot).',
	},
	'macro.listGdpSeries': {
		riskLevel: 'read',
		description: 'GDP series from Financial Datasets.',
	},
	'metrics.getSnapshot': {
		riskLevel: 'read',
		description: 'Financial Metrics Snapshot (Real-Time).',
	},
	'metrics.list': {
		riskLevel: 'read',
		description: 'Get financial metrics.',
	},
	'metrics.listTickers': {
		riskLevel: 'read',
		description: 'Available tickers for financial metrics snapshots.',
	},
	'news.list': {
		riskLevel: 'read',
		description: 'Get news articles from Financial Datasets.',
	},
	'politicianTrades.list': {
		riskLevel: 'read',
		description: 'Get politician trades.',
	},
	'prices.getPriceBeta': {
		riskLevel: 'read',
		description: 'Get market beta snapshot.',
	},
	'prices.getPriceSnapshotMarket': {
		riskLevel: 'read',
		description: 'Market Snapshot (Real-Time).',
	},
	'prices.getPriceSnapshotTickers': {
		riskLevel: 'read',
		description: 'Available tickers for price snapshots.',
	},
	'prices.getSnapshot': {
		riskLevel: 'read',
		description: 'Price Snapshot (Real-Time).',
	},
	'prices.list': {
		riskLevel: 'read',
		description: 'Get historical stock price data.',
	},
	'prices.listTickers': {
		riskLevel: 'read',
		description: 'Available tickers for price history.',
	},
	'tokenizedStocks.getMarketSnapshot': {
		riskLevel: 'read',
		description: 'Tokenized Stock Market Snapshot (Real-Time).',
	},
	'tokenizedStocks.getSnapshot': {
		riskLevel: 'read',
		description: 'Tokenized Stock Price Snapshot (Real-Time).',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof financialdatasetsEndpointsNested
>;
