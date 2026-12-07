// Generated with endpoints/operation-types.ts from Eodhd's OpenAPI spec:
// one entry per operation in eodhd-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { eodhdSchemaEntry } from './openapi-schema';
import { createEodhdOperation as op } from './operations';

export const eodhdEndpointsNested = {
	account: {
		get: op('account.get'),
	},
	calendars: {
		getEarningsTrends: op('calendars.getEarningsTrends'),
		getUpcomingDividends: op('calendars.getUpcomingDividends'),
		getUpcomingEarnings: op('calendars.getUpcomingEarnings'),
		getUpcomingIPOs: op('calendars.getUpcomingIPOs'),
		getUpcomingSplits: op('calendars.getUpcomingSplits'),
	},
	cboe: {
		getIndex: op('cboe.getIndex'),
		listIndices: op('cboe.listIndices'),
	},
	corporateActions: {
		getHistoricalDividends: op('corporateActions.getHistoricalDividends'),
		getHistoricalSplits: op('corporateActions.getHistoricalSplits'),
		getInsiderTransactionsV2: op('corporateActions.getInsiderTransactionsV2'),
		getSymbolChangeHistory: op('corporateActions.getSymbolChangeHistory'),
	},
	creditRisk: {
		getCdsMarketAggregates: op('creditRisk.getCdsMarketAggregates'),
		getCorporateCmdi: op('creditRisk.getCorporateCmdi'),
		getCorporateHqmYields: op('creditRisk.getCorporateHqmYields'),
		getSovereignCdsSpreads: op('creditRisk.getSovereignCdsSpreads'),
		getSovereignCreditRatings: op('creditRisk.getSovereignCreditRatings'),
		getSovereignDefaultSpreads: op('creditRisk.getSovereignDefaultSpreads'),
		getSovereignRiskPremium: op('creditRisk.getSovereignRiskPremium'),
	},
	economics: {
		getCommodityHistoricalData: op('economics.getCommodityHistoricalData'),
		getEconomicEventsData: op('economics.getEconomicEventsData'),
		getMacroIndicatorData: op('economics.getMacroIndicatorData'),
	},
	exchanges: {
		getExchangeDetails: op('exchanges.getExchangeDetails'),
		getExchangeDetailsV2: op('exchanges.getExchangeDetailsV2'),
		getIdMapping: op('exchanges.getIdMapping'),
		list: op('exchanges.list'),
		listExchangeDetailsV2: op('exchanges.listExchangeDetailsV2'),
		listSymbols: op('exchanges.listSymbols'),
	},
	fundamentals: {
		getBulkFundamentals: op('fundamentals.getBulkFundamentals'),
		getBulkFundamentalsV11: op('fundamentals.getBulkFundamentalsV11'),
		getFundamentalData: op('fundamentals.getFundamentalData'),
		getFundamentalDataV11: op('fundamentals.getFundamentalDataV11'),
	},
	logos: {
		getTickerLogo: op('logos.getTickerLogo'),
		getTickerLogoSvg: op('logos.getTickerLogoSvg'),
	},
	news: {
		getFinancialNews: op('news.getFinancialNews'),
		getNewsWordWeights: op('news.getNewsWordWeights'),
		getSentimentData: op('news.getSentimentData'),
	},
	prices: {
		getBulkEod: op('prices.getBulkEod'),
		getDelayedQuotes: op('prices.getDelayedQuotes'),
		getEod: op('prices.getEod'),
		getIntradayHistoricalData: op('prices.getIntradayHistoricalData'),
		getRealTimeHistory: op('prices.getRealTimeHistory'),
		getTickData: op('prices.getTickData'),
		getUSQuoteDelayed: op('prices.getUSQuoteDelayed'),
	},
	rates: {
		getFundingStressSpreads: op('rates.getFundingStressSpreads'),
		getPolicyRates: op('rates.getPolicyRates'),
		getReferenceRates: op('rates.getReferenceRates'),
	},
	realEstate: {
		getRealEstateCountries: op('realEstate.getRealEstateCountries'),
		getRealEstateDetailedPrices: op('realEstate.getRealEstateDetailedPrices'),
		getRealEstateDetailedSeries: op('realEstate.getRealEstateDetailedSeries'),
		getRealEstateSelectedPrices: op('realEstate.getRealEstateSelectedPrices'),
	},
	sanctions: {
		getSanctionsEntities: op('sanctions.getSanctionsEntities'),
		getSanctionsPrograms: op('sanctions.getSanctionsPrograms'),
		getSanctionsSources: op('sanctions.getSanctionsSources'),
		getSanctionsVessels: op('sanctions.getSanctionsVessels'),
	},
	stocks: {
		getHistoricalMarketCap: op('stocks.getHistoricalMarketCap'),
	},
	symbols: {
		screen: op('symbols.screen'),
		search: op('symbols.search'),
	},
	technical: {
		getTechnicalIndicatorData: op('technical.getTechnicalIndicatorData'),
	},
	treasury: {
		getUSTBillRates: op('treasury.getUSTBillRates'),
		getUSTLongTermRates: op('treasury.getUSTLongTermRates'),
		getUSTRealYieldRates: op('treasury.getUSTRealYieldRates'),
		getUSTYieldRates: op('treasury.getUSTYieldRates'),
	},
} as const;

export const eodhdEndpointSchemas = {
	'account.get': eodhdSchemaEntry('account.get'),
	'calendars.getEarningsTrends': eodhdSchemaEntry(
		'calendars.getEarningsTrends',
	),
	'calendars.getUpcomingDividends': eodhdSchemaEntry(
		'calendars.getUpcomingDividends',
	),
	'calendars.getUpcomingEarnings': eodhdSchemaEntry(
		'calendars.getUpcomingEarnings',
	),
	'calendars.getUpcomingIPOs': eodhdSchemaEntry('calendars.getUpcomingIPOs'),
	'calendars.getUpcomingSplits': eodhdSchemaEntry(
		'calendars.getUpcomingSplits',
	),
	'cboe.getIndex': eodhdSchemaEntry('cboe.getIndex'),
	'cboe.listIndices': eodhdSchemaEntry('cboe.listIndices'),
	'corporateActions.getHistoricalDividends': eodhdSchemaEntry(
		'corporateActions.getHistoricalDividends',
	),
	'corporateActions.getHistoricalSplits': eodhdSchemaEntry(
		'corporateActions.getHistoricalSplits',
	),
	'corporateActions.getInsiderTransactionsV2': eodhdSchemaEntry(
		'corporateActions.getInsiderTransactionsV2',
	),
	'corporateActions.getSymbolChangeHistory': eodhdSchemaEntry(
		'corporateActions.getSymbolChangeHistory',
	),
	'creditRisk.getCdsMarketAggregates': eodhdSchemaEntry(
		'creditRisk.getCdsMarketAggregates',
	),
	'creditRisk.getCorporateCmdi': eodhdSchemaEntry(
		'creditRisk.getCorporateCmdi',
	),
	'creditRisk.getCorporateHqmYields': eodhdSchemaEntry(
		'creditRisk.getCorporateHqmYields',
	),
	'creditRisk.getSovereignCdsSpreads': eodhdSchemaEntry(
		'creditRisk.getSovereignCdsSpreads',
	),
	'creditRisk.getSovereignCreditRatings': eodhdSchemaEntry(
		'creditRisk.getSovereignCreditRatings',
	),
	'creditRisk.getSovereignDefaultSpreads': eodhdSchemaEntry(
		'creditRisk.getSovereignDefaultSpreads',
	),
	'creditRisk.getSovereignRiskPremium': eodhdSchemaEntry(
		'creditRisk.getSovereignRiskPremium',
	),
	'economics.getCommodityHistoricalData': eodhdSchemaEntry(
		'economics.getCommodityHistoricalData',
	),
	'economics.getEconomicEventsData': eodhdSchemaEntry(
		'economics.getEconomicEventsData',
	),
	'economics.getMacroIndicatorData': eodhdSchemaEntry(
		'economics.getMacroIndicatorData',
	),
	'exchanges.getExchangeDetails': eodhdSchemaEntry(
		'exchanges.getExchangeDetails',
	),
	'exchanges.getExchangeDetailsV2': eodhdSchemaEntry(
		'exchanges.getExchangeDetailsV2',
	),
	'exchanges.getIdMapping': eodhdSchemaEntry('exchanges.getIdMapping'),
	'exchanges.list': eodhdSchemaEntry('exchanges.list'),
	'exchanges.listExchangeDetailsV2': eodhdSchemaEntry(
		'exchanges.listExchangeDetailsV2',
	),
	'exchanges.listSymbols': eodhdSchemaEntry('exchanges.listSymbols'),
	'fundamentals.getBulkFundamentals': eodhdSchemaEntry(
		'fundamentals.getBulkFundamentals',
	),
	'fundamentals.getBulkFundamentalsV11': eodhdSchemaEntry(
		'fundamentals.getBulkFundamentalsV11',
	),
	'fundamentals.getFundamentalData': eodhdSchemaEntry(
		'fundamentals.getFundamentalData',
	),
	'fundamentals.getFundamentalDataV11': eodhdSchemaEntry(
		'fundamentals.getFundamentalDataV11',
	),
	'logos.getTickerLogo': eodhdSchemaEntry('logos.getTickerLogo'),
	'logos.getTickerLogoSvg': eodhdSchemaEntry('logos.getTickerLogoSvg'),
	'news.getFinancialNews': eodhdSchemaEntry('news.getFinancialNews'),
	'news.getNewsWordWeights': eodhdSchemaEntry('news.getNewsWordWeights'),
	'news.getSentimentData': eodhdSchemaEntry('news.getSentimentData'),
	'prices.getBulkEod': eodhdSchemaEntry('prices.getBulkEod'),
	'prices.getDelayedQuotes': eodhdSchemaEntry('prices.getDelayedQuotes'),
	'prices.getEod': eodhdSchemaEntry('prices.getEod'),
	'prices.getIntradayHistoricalData': eodhdSchemaEntry(
		'prices.getIntradayHistoricalData',
	),
	'prices.getRealTimeHistory': eodhdSchemaEntry('prices.getRealTimeHistory'),
	'prices.getTickData': eodhdSchemaEntry('prices.getTickData'),
	'prices.getUSQuoteDelayed': eodhdSchemaEntry('prices.getUSQuoteDelayed'),
	'rates.getFundingStressSpreads': eodhdSchemaEntry(
		'rates.getFundingStressSpreads',
	),
	'rates.getPolicyRates': eodhdSchemaEntry('rates.getPolicyRates'),
	'rates.getReferenceRates': eodhdSchemaEntry('rates.getReferenceRates'),
	'realEstate.getRealEstateCountries': eodhdSchemaEntry(
		'realEstate.getRealEstateCountries',
	),
	'realEstate.getRealEstateDetailedPrices': eodhdSchemaEntry(
		'realEstate.getRealEstateDetailedPrices',
	),
	'realEstate.getRealEstateDetailedSeries': eodhdSchemaEntry(
		'realEstate.getRealEstateDetailedSeries',
	),
	'realEstate.getRealEstateSelectedPrices': eodhdSchemaEntry(
		'realEstate.getRealEstateSelectedPrices',
	),
	'sanctions.getSanctionsEntities': eodhdSchemaEntry(
		'sanctions.getSanctionsEntities',
	),
	'sanctions.getSanctionsPrograms': eodhdSchemaEntry(
		'sanctions.getSanctionsPrograms',
	),
	'sanctions.getSanctionsSources': eodhdSchemaEntry(
		'sanctions.getSanctionsSources',
	),
	'sanctions.getSanctionsVessels': eodhdSchemaEntry(
		'sanctions.getSanctionsVessels',
	),
	'stocks.getHistoricalMarketCap': eodhdSchemaEntry(
		'stocks.getHistoricalMarketCap',
	),
	'symbols.screen': eodhdSchemaEntry('symbols.screen'),
	'symbols.search': eodhdSchemaEntry('symbols.search'),
	'technical.getTechnicalIndicatorData': eodhdSchemaEntry(
		'technical.getTechnicalIndicatorData',
	),
	'treasury.getUSTBillRates': eodhdSchemaEntry('treasury.getUSTBillRates'),
	'treasury.getUSTLongTermRates': eodhdSchemaEntry(
		'treasury.getUSTLongTermRates',
	),
	'treasury.getUSTRealYieldRates': eodhdSchemaEntry(
		'treasury.getUSTRealYieldRates',
	),
	'treasury.getUSTYieldRates': eodhdSchemaEntry('treasury.getUSTYieldRates'),
} satisfies RequiredPluginEndpointSchemas<typeof eodhdEndpointsNested>;

export const eodhdEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description: 'Get current user details.',
	},
	'calendars.getEarningsTrends': {
		riskLevel: 'read',
		description: 'Retrieve earnings trends data.',
	},
	'calendars.getUpcomingDividends': {
		riskLevel: 'read',
		description: 'Retrieve upcoming dividends calendar.',
	},
	'calendars.getUpcomingEarnings': {
		riskLevel: 'read',
		description: 'Retrieve upcoming earnings data.',
	},
	'calendars.getUpcomingIPOs': {
		riskLevel: 'read',
		description: 'Retrieve upcoming IPO data.',
	},
	'calendars.getUpcomingSplits': {
		riskLevel: 'read',
		description: 'Retrieve upcoming and historical stock splits.',
	},
	'cboe.getIndex': {
		riskLevel: 'read',
		description: 'Get CBOE index historical data.',
	},
	'cboe.listIndices': {
		riskLevel: 'read',
		description: 'List the Cboe indices available through EODHD.',
	},
	'corporateActions.getHistoricalDividends': {
		riskLevel: 'read',
		description: 'Retrieve historical dividend data.',
	},
	'corporateActions.getHistoricalSplits': {
		riskLevel: 'read',
		description: 'Retrieve historical split data.',
	},
	'corporateActions.getInsiderTransactionsV2': {
		riskLevel: 'read',
		description: 'Insider Transactions v2 (SEC Form 4).',
	},
	'corporateActions.getSymbolChangeHistory': {
		riskLevel: 'read',
		description: 'Retrieve symbol change history.',
	},
	'creditRisk.getCdsMarketAggregates': {
		riskLevel: 'read',
		description: 'Get CDS market aggregate statistics.',
	},
	'creditRisk.getCorporateCmdi': {
		riskLevel: 'read',
		description: 'Get corporate market debt indices (CMDI).',
	},
	'creditRisk.getCorporateHqmYields': {
		riskLevel: 'read',
		description: 'Get high quality market (HQM) corporate bond yields.',
	},
	'creditRisk.getSovereignCdsSpreads': {
		riskLevel: 'read',
		description: 'Get sovereign CDS spreads.',
	},
	'creditRisk.getSovereignCreditRatings': {
		riskLevel: 'read',
		description: 'Get sovereign credit ratings.',
	},
	'creditRisk.getSovereignDefaultSpreads': {
		riskLevel: 'read',
		description: 'Get default spreads by rating.',
	},
	'creditRisk.getSovereignRiskPremium': {
		riskLevel: 'read',
		description: 'Get sovereign country risk premiums.',
	},
	'economics.getCommodityHistoricalData': {
		riskLevel: 'read',
		description: 'Get historical commodity prices.',
	},
	'economics.getEconomicEventsData': {
		riskLevel: 'read',
		description: 'Retrieve economic events data.',
	},
	'economics.getMacroIndicatorData': {
		riskLevel: 'read',
		description: 'Retrieve macroeconomic indicators for a specific country.',
	},
	'exchanges.getExchangeDetails': {
		riskLevel: 'read',
		description: 'Retrieve details for a specific exchange.',
	},
	'exchanges.getExchangeDetailsV2': {
		riskLevel: 'read',
		description: 'Get exchange details and trading hours (v2).',
	},
	'exchanges.getIdMapping': {
		riskLevel: 'read',
		description: 'Map between financial identifiers.',
	},
	'exchanges.list': {
		riskLevel: 'read',
		description: 'List supported exchanges.',
	},
	'exchanges.listExchangeDetailsV2': {
		riskLevel: 'read',
		description: 'List available exchanges (v2).',
	},
	'exchanges.listSymbols': {
		riskLevel: 'read',
		description: 'Retrieve the list of tickers for a specific exchange.',
	},
	'fundamentals.getBulkFundamentals': {
		riskLevel: 'read',
		description: 'Retrieve bulk fundamental data for an exchange.',
	},
	'fundamentals.getBulkFundamentalsV11': {
		riskLevel: 'read',
		description: 'Retrieve bulk fundamental data for an exchange (v1.1).',
	},
	'fundamentals.getFundamentalData': {
		riskLevel: 'read',
		description: 'Retrieve filtered fundamental data for a specific symbol.',
	},
	'fundamentals.getFundamentalDataV11': {
		riskLevel: 'read',
		description:
			'Retrieve filtered fundamental data for a specific symbol (v1.1).',
	},
	'logos.getTickerLogo': {
		riskLevel: 'read',
		description: 'Get ticker logo (PNG).',
	},
	'logos.getTickerLogoSvg': {
		riskLevel: 'read',
		description: 'Get ticker logo (SVG).',
	},
	'news.getFinancialNews': {
		riskLevel: 'read',
		description: 'Retrieve financial news articles.',
	},
	'news.getNewsWordWeights': {
		riskLevel: 'read',
		description: 'Top weighted news keywords for a ticker.',
	},
	'news.getSentimentData': {
		riskLevel: 'read',
		description: 'Retrieve market news sentiment data.',
	},
	'prices.getBulkEod': {
		riskLevel: 'read',
		description: 'Retrieve bulk EOD, splits, or dividends data.',
	},
	'prices.getDelayedQuotes': {
		riskLevel: 'read',
		description: 'Retrieve delayed real-time stock prices.',
	},
	'prices.getEod': {
		riskLevel: 'read',
		description: 'Retrieve end-of-day historical price data.',
	},
	'prices.getIntradayHistoricalData': {
		riskLevel: 'read',
		description: 'Retrieve intraday historical price data.',
	},
	'prices.getRealTimeHistory': {
		riskLevel: 'read',
		description:
			'Retrieve recent closed one-minute bars for a real-time symbol.',
	},
	'prices.getTickData': {
		riskLevel: 'read',
		description: 'Retrieve historical tick data.',
	},
	'prices.getUSQuoteDelayed': {
		riskLevel: 'read',
		description: 'Get US delayed stock quotes.',
	},
	'rates.getFundingStressSpreads': {
		riskLevel: 'read',
		description: 'Get funding-stress spreads.',
	},
	'rates.getPolicyRates': {
		riskLevel: 'read',
		description: 'Get central bank policy rates.',
	},
	'rates.getReferenceRates': {
		riskLevel: 'read',
		description: 'Get reference interest rates.',
	},
	'realEstate.getRealEstateCountries': {
		riskLevel: 'read',
		description: 'List covered real estate countries.',
	},
	'realEstate.getRealEstateDetailedPrices': {
		riskLevel: 'read',
		description: 'Get detailed real estate property prices.',
	},
	'realEstate.getRealEstateDetailedSeries': {
		riskLevel: 'read',
		description: 'List available detailed real estate series.',
	},
	'realEstate.getRealEstateSelectedPrices': {
		riskLevel: 'read',
		description: 'Get selected real estate property prices.',
	},
	'sanctions.getSanctionsEntities': {
		riskLevel: 'read',
		description: 'Get sanctioned entities.',
	},
	'sanctions.getSanctionsPrograms': {
		riskLevel: 'read',
		description: 'Get sanctions programs.',
	},
	'sanctions.getSanctionsSources': {
		riskLevel: 'read',
		description: 'Get sanctions sources.',
	},
	'sanctions.getSanctionsVessels': {
		riskLevel: 'read',
		description: 'Get sanctioned vessels.',
	},
	'stocks.getHistoricalMarketCap': {
		riskLevel: 'read',
		description: 'Retrieve historical market capitalization data.',
	},
	'symbols.screen': {
		riskLevel: 'read',
		description: 'Get filtered stock data based on user-defined criteria.',
	},
	'symbols.search': {
		riskLevel: 'read',
		description: 'Search stocks, companies, and ISINs.',
	},
	'technical.getTechnicalIndicatorData': {
		riskLevel: 'read',
		description: 'Retrieve technical indicator data for a specified symbol.',
	},
	'treasury.getUSTBillRates': {
		riskLevel: 'read',
		description: 'Get US Treasury bill rates.',
	},
	'treasury.getUSTLongTermRates': {
		riskLevel: 'read',
		description: 'Get US Treasury long-term rates.',
	},
	'treasury.getUSTRealYieldRates': {
		riskLevel: 'read',
		description: 'Get US Treasury real yield curve rates.',
	},
	'treasury.getUSTYieldRates': {
		riskLevel: 'read',
		description: 'Get US Treasury yield curve rates.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof eodhdEndpointsNested>;
