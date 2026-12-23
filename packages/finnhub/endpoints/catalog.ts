// Generated with endpoints/operation-types.ts from Finnhub's OpenAPI spec:
// one entry per operation in finnhub-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { finnhubSchemaEntry } from './openapi-schema';
import { createFinnhubOperation as op } from './operations';

export const finnhubEndpointsNested = {
	airlines: {
		getPriceIndex: op('airlines.getPriceIndex'),
	},
	banks: {
		listBranches: op('banks.listBranches'),
	},
	bonds: {
		getPrice: op('bonds.getPrice'),
		getProfile: op('bonds.getProfile'),
		getTick: op('bonds.getTick'),
		getYieldCurve: op('bonds.getYieldCurve'),
	},
	calendars: {
		getEarnings: op('calendars.getEarnings'),
		getEconomic: op('calendars.getEconomic'),
		getFdaMeetings: op('calendars.getFdaMeetings'),
		getIpo: op('calendars.getIpo'),
	},
	copilot: {
		chat: op('copilot.chat'),
	},
	corporateActions: {
		getIsinChange: op('corporateActions.getIsinChange'),
		getSymbolChange: op('corporateActions.getSymbolChange'),
	},
	crypto: {
		getCandle: op('crypto.getCandle'),
		getExchange: op('crypto.getExchange'),
		getProfile: op('crypto.getProfile'),
		getSymbol: op('crypto.getSymbol'),
	},
	economics: {
		getCode: op('economics.getCode'),
		getSeries: op('economics.getSeries'),
		listCountries: op('economics.listCountries'),
	},
	etfs: {
		getAllocation: op('etfs.getAllocation'),
		getCountry: op('etfs.getCountry'),
		getHoldings: op('etfs.getHoldings'),
		getProfile: op('etfs.getProfile'),
		getSector: op('etfs.getSector'),
	},
	forex: {
		getCandle: op('forex.getCandle'),
		getExchange: op('forex.getExchange'),
		getRates: op('forex.getRates'),
		getSymbol: op('forex.getSymbol'),
	},
	globalFilings: {
		download: op('globalFilings.download'),
		getFilter: op('globalFilings.getFilter'),
		search: op('globalFilings.search'),
		searchInFiling: op('globalFilings.searchInFiling'),
	},
	health: {
		getUs: op('health.getUs'),
	},
	indices: {
		getConstituents: op('indices.getConstituents'),
	},
	institutional: {
		getOwnership: op('institutional.getOwnership'),
		getPortfolio: op('institutional.getPortfolio'),
		getProfile: op('institutional.getProfile'),
	},
	mutualFunds: {
		getCountry: op('mutualFunds.getCountry'),
		getEet: op('mutualFunds.getEet'),
		getEetPai: op('mutualFunds.getEetPai'),
		getHoldings: op('mutualFunds.getHoldings'),
		getProfile: op('mutualFunds.getProfile'),
		getSector: op('mutualFunds.getSector'),
	},
	news: {
		getSentiment: op('news.getSentiment'),
		listCompany: op('news.listCompany'),
		listMarket: op('news.listMarket'),
		listPressReleases: op('news.listPressReleases'),
	},
	sectors: {
		getMetrics: op('sectors.getMetrics'),
	},
	stocks: {
		getBasicDividends: op('stocks.getBasicDividends'),
		getBbo: op('stocks.getBbo'),
		getBidask: op('stocks.getBidask'),
		getCandle: op('stocks.getCandle'),
		getCapexEstimate: op('stocks.getCapexEstimate'),
		getCompanyProfile: op('stocks.getCompanyProfile'),
		getCompanyProfileBasic: op('stocks.getCompanyProfileBasic'),
		getCongressionalTrading: op('stocks.getCongressionalTrading'),
		getDividend: op('stocks.getDividend'),
		getDpsEstimate: op('stocks.getDpsEstimate'),
		getEarnings: op('stocks.getEarnings'),
		getEarningsCallLive: op('stocks.getEarningsCallLive'),
		getEarningsQualityScore: op('stocks.getEarningsQualityScore'),
		getEbitEstimate: op('stocks.getEbitEstimate'),
		getEbitdaEstimate: op('stocks.getEbitdaEstimate'),
		getEpsEstimate: op('stocks.getEpsEstimate'),
		getEsg: op('stocks.getEsg'),
		getExecutive: op('stocks.getExecutive'),
		getFcfEstimate: op('stocks.getFcfEstimate'),
		getFilings: op('stocks.getFilings'),
		getFilingsSentiment: op('stocks.getFilingsSentiment'),
		getFinancials: op('stocks.getFinancials'),
		getFinancialsReported: op('stocks.getFinancialsReported'),
		getFundOwnership: op('stocks.getFundOwnership'),
		getGrossIncomeEstimate: op('stocks.getGrossIncomeEstimate'),
		getHistoricalEmployeeCount: op('stocks.getHistoricalEmployeeCount'),
		getHistoricalEsg: op('stocks.getHistoricalEsg'),
		getHistoricalMarketCap: op('stocks.getHistoricalMarketCap'),
		getHistoricalPriceTarget: op('stocks.getHistoricalPriceTarget'),
		getInsiderSentiment: op('stocks.getInsiderSentiment'),
		getInsiderTransactions: op('stocks.getInsiderTransactions'),
		getInvestmentTheme: op('stocks.getInvestmentTheme'),
		getLobbying: op('stocks.getLobbying'),
		getMarketHoliday: op('stocks.getMarketHoliday'),
		getMarketStatus: op('stocks.getMarketStatus'),
		getMetric: op('stocks.getMetric'),
		getNetIncomeEstimate: op('stocks.getNetIncomeEstimate'),
		getNewsroom: op('stocks.getNewsroom'),
		getOcfEstimate: op('stocks.getOcfEstimate'),
		getOwnership: op('stocks.getOwnership'),
		getPeers: op('stocks.getPeers'),
		getPresentation: op('stocks.getPresentation'),
		getPretaxIncomeEstimate: op('stocks.getPretaxIncomeEstimate'),
		getPriceMetric: op('stocks.getPriceMetric'),
		getPriceTarget: op('stocks.getPriceTarget'),
		getQuote: op('stocks.getQuote'),
		getRecommendation: op('stocks.getRecommendation'),
		getRevenueBreakdown: op('stocks.getRevenueBreakdown'),
		getRevenueBreakdownAndKpis: op('stocks.getRevenueBreakdownAndKpis'),
		getRevenueEstimate: op('stocks.getRevenueEstimate'),
		getSimilarityIndex: op('stocks.getSimilarityIndex'),
		getSocialSentiment: op('stocks.getSocialSentiment'),
		getSplit: op('stocks.getSplit'),
		getSupplyChain: op('stocks.getSupplyChain'),
		getSymbol: op('stocks.getSymbol'),
		getTick: op('stocks.getTick'),
		getTranscript: op('stocks.getTranscript'),
		getUpgradeDowngrade: op('stocks.getUpgradeDowngrade'),
		getUsaSpending: op('stocks.getUsaSpending'),
		getUsptoPatent: op('stocks.getUsptoPatent'),
		getVisaApplication: op('stocks.getVisaApplication'),
		listTranscripts: op('stocks.listTranscripts'),
	},
	symbols: {
		search: op('symbols.search'),
	},
	technicalAnalysis: {
		getIndicator: op('technicalAnalysis.getIndicator'),
		getPattern: op('technicalAnalysis.getPattern'),
		getSupportResistance: op('technicalAnalysis.getSupportResistance'),
		getTechnicalIndicator: op('technicalAnalysis.getTechnicalIndicator'),
	},
} as const;

export const finnhubEndpointSchemas = {
	'airlines.getPriceIndex': finnhubSchemaEntry('airlines.getPriceIndex'),
	'banks.listBranches': finnhubSchemaEntry('banks.listBranches'),
	'bonds.getPrice': finnhubSchemaEntry('bonds.getPrice'),
	'bonds.getProfile': finnhubSchemaEntry('bonds.getProfile'),
	'bonds.getTick': finnhubSchemaEntry('bonds.getTick'),
	'bonds.getYieldCurve': finnhubSchemaEntry('bonds.getYieldCurve'),
	'calendars.getEarnings': finnhubSchemaEntry('calendars.getEarnings'),
	'calendars.getEconomic': finnhubSchemaEntry('calendars.getEconomic'),
	'calendars.getFdaMeetings': finnhubSchemaEntry('calendars.getFdaMeetings'),
	'calendars.getIpo': finnhubSchemaEntry('calendars.getIpo'),
	'copilot.chat': finnhubSchemaEntry('copilot.chat'),
	'corporateActions.getIsinChange': finnhubSchemaEntry(
		'corporateActions.getIsinChange',
	),
	'corporateActions.getSymbolChange': finnhubSchemaEntry(
		'corporateActions.getSymbolChange',
	),
	'crypto.getCandle': finnhubSchemaEntry('crypto.getCandle'),
	'crypto.getExchange': finnhubSchemaEntry('crypto.getExchange'),
	'crypto.getProfile': finnhubSchemaEntry('crypto.getProfile'),
	'crypto.getSymbol': finnhubSchemaEntry('crypto.getSymbol'),
	'economics.getCode': finnhubSchemaEntry('economics.getCode'),
	'economics.getSeries': finnhubSchemaEntry('economics.getSeries'),
	'economics.listCountries': finnhubSchemaEntry('economics.listCountries'),
	'etfs.getAllocation': finnhubSchemaEntry('etfs.getAllocation'),
	'etfs.getCountry': finnhubSchemaEntry('etfs.getCountry'),
	'etfs.getHoldings': finnhubSchemaEntry('etfs.getHoldings'),
	'etfs.getProfile': finnhubSchemaEntry('etfs.getProfile'),
	'etfs.getSector': finnhubSchemaEntry('etfs.getSector'),
	'forex.getCandle': finnhubSchemaEntry('forex.getCandle'),
	'forex.getExchange': finnhubSchemaEntry('forex.getExchange'),
	'forex.getRates': finnhubSchemaEntry('forex.getRates'),
	'forex.getSymbol': finnhubSchemaEntry('forex.getSymbol'),
	'globalFilings.download': finnhubSchemaEntry('globalFilings.download'),
	'globalFilings.getFilter': finnhubSchemaEntry('globalFilings.getFilter'),
	'globalFilings.search': finnhubSchemaEntry('globalFilings.search'),
	'globalFilings.searchInFiling': finnhubSchemaEntry(
		'globalFilings.searchInFiling',
	),
	'health.getUs': finnhubSchemaEntry('health.getUs'),
	'indices.getConstituents': finnhubSchemaEntry('indices.getConstituents'),
	'institutional.getOwnership': finnhubSchemaEntry(
		'institutional.getOwnership',
	),
	'institutional.getPortfolio': finnhubSchemaEntry(
		'institutional.getPortfolio',
	),
	'institutional.getProfile': finnhubSchemaEntry('institutional.getProfile'),
	'mutualFunds.getCountry': finnhubSchemaEntry('mutualFunds.getCountry'),
	'mutualFunds.getEet': finnhubSchemaEntry('mutualFunds.getEet'),
	'mutualFunds.getEetPai': finnhubSchemaEntry('mutualFunds.getEetPai'),
	'mutualFunds.getHoldings': finnhubSchemaEntry('mutualFunds.getHoldings'),
	'mutualFunds.getProfile': finnhubSchemaEntry('mutualFunds.getProfile'),
	'mutualFunds.getSector': finnhubSchemaEntry('mutualFunds.getSector'),
	'news.getSentiment': finnhubSchemaEntry('news.getSentiment'),
	'news.listCompany': finnhubSchemaEntry('news.listCompany'),
	'news.listMarket': finnhubSchemaEntry('news.listMarket'),
	'news.listPressReleases': finnhubSchemaEntry('news.listPressReleases'),
	'sectors.getMetrics': finnhubSchemaEntry('sectors.getMetrics'),
	'stocks.getBasicDividends': finnhubSchemaEntry('stocks.getBasicDividends'),
	'stocks.getBbo': finnhubSchemaEntry('stocks.getBbo'),
	'stocks.getBidask': finnhubSchemaEntry('stocks.getBidask'),
	'stocks.getCandle': finnhubSchemaEntry('stocks.getCandle'),
	'stocks.getCapexEstimate': finnhubSchemaEntry('stocks.getCapexEstimate'),
	'stocks.getCompanyProfile': finnhubSchemaEntry('stocks.getCompanyProfile'),
	'stocks.getCompanyProfileBasic': finnhubSchemaEntry(
		'stocks.getCompanyProfileBasic',
	),
	'stocks.getCongressionalTrading': finnhubSchemaEntry(
		'stocks.getCongressionalTrading',
	),
	'stocks.getDividend': finnhubSchemaEntry('stocks.getDividend'),
	'stocks.getDpsEstimate': finnhubSchemaEntry('stocks.getDpsEstimate'),
	'stocks.getEarnings': finnhubSchemaEntry('stocks.getEarnings'),
	'stocks.getEarningsCallLive': finnhubSchemaEntry(
		'stocks.getEarningsCallLive',
	),
	'stocks.getEarningsQualityScore': finnhubSchemaEntry(
		'stocks.getEarningsQualityScore',
	),
	'stocks.getEbitEstimate': finnhubSchemaEntry('stocks.getEbitEstimate'),
	'stocks.getEbitdaEstimate': finnhubSchemaEntry('stocks.getEbitdaEstimate'),
	'stocks.getEpsEstimate': finnhubSchemaEntry('stocks.getEpsEstimate'),
	'stocks.getEsg': finnhubSchemaEntry('stocks.getEsg'),
	'stocks.getExecutive': finnhubSchemaEntry('stocks.getExecutive'),
	'stocks.getFcfEstimate': finnhubSchemaEntry('stocks.getFcfEstimate'),
	'stocks.getFilings': finnhubSchemaEntry('stocks.getFilings'),
	'stocks.getFilingsSentiment': finnhubSchemaEntry(
		'stocks.getFilingsSentiment',
	),
	'stocks.getFinancials': finnhubSchemaEntry('stocks.getFinancials'),
	'stocks.getFinancialsReported': finnhubSchemaEntry(
		'stocks.getFinancialsReported',
	),
	'stocks.getFundOwnership': finnhubSchemaEntry('stocks.getFundOwnership'),
	'stocks.getGrossIncomeEstimate': finnhubSchemaEntry(
		'stocks.getGrossIncomeEstimate',
	),
	'stocks.getHistoricalEmployeeCount': finnhubSchemaEntry(
		'stocks.getHistoricalEmployeeCount',
	),
	'stocks.getHistoricalEsg': finnhubSchemaEntry('stocks.getHistoricalEsg'),
	'stocks.getHistoricalMarketCap': finnhubSchemaEntry(
		'stocks.getHistoricalMarketCap',
	),
	'stocks.getHistoricalPriceTarget': finnhubSchemaEntry(
		'stocks.getHistoricalPriceTarget',
	),
	'stocks.getInsiderSentiment': finnhubSchemaEntry(
		'stocks.getInsiderSentiment',
	),
	'stocks.getInsiderTransactions': finnhubSchemaEntry(
		'stocks.getInsiderTransactions',
	),
	'stocks.getInvestmentTheme': finnhubSchemaEntry('stocks.getInvestmentTheme'),
	'stocks.getLobbying': finnhubSchemaEntry('stocks.getLobbying'),
	'stocks.getMarketHoliday': finnhubSchemaEntry('stocks.getMarketHoliday'),
	'stocks.getMarketStatus': finnhubSchemaEntry('stocks.getMarketStatus'),
	'stocks.getMetric': finnhubSchemaEntry('stocks.getMetric'),
	'stocks.getNetIncomeEstimate': finnhubSchemaEntry(
		'stocks.getNetIncomeEstimate',
	),
	'stocks.getNewsroom': finnhubSchemaEntry('stocks.getNewsroom'),
	'stocks.getOcfEstimate': finnhubSchemaEntry('stocks.getOcfEstimate'),
	'stocks.getOwnership': finnhubSchemaEntry('stocks.getOwnership'),
	'stocks.getPeers': finnhubSchemaEntry('stocks.getPeers'),
	'stocks.getPresentation': finnhubSchemaEntry('stocks.getPresentation'),
	'stocks.getPretaxIncomeEstimate': finnhubSchemaEntry(
		'stocks.getPretaxIncomeEstimate',
	),
	'stocks.getPriceMetric': finnhubSchemaEntry('stocks.getPriceMetric'),
	'stocks.getPriceTarget': finnhubSchemaEntry('stocks.getPriceTarget'),
	'stocks.getQuote': finnhubSchemaEntry('stocks.getQuote'),
	'stocks.getRecommendation': finnhubSchemaEntry('stocks.getRecommendation'),
	'stocks.getRevenueBreakdown': finnhubSchemaEntry(
		'stocks.getRevenueBreakdown',
	),
	'stocks.getRevenueBreakdownAndKpis': finnhubSchemaEntry(
		'stocks.getRevenueBreakdownAndKpis',
	),
	'stocks.getRevenueEstimate': finnhubSchemaEntry('stocks.getRevenueEstimate'),
	'stocks.getSimilarityIndex': finnhubSchemaEntry('stocks.getSimilarityIndex'),
	'stocks.getSocialSentiment': finnhubSchemaEntry('stocks.getSocialSentiment'),
	'stocks.getSplit': finnhubSchemaEntry('stocks.getSplit'),
	'stocks.getSupplyChain': finnhubSchemaEntry('stocks.getSupplyChain'),
	'stocks.getSymbol': finnhubSchemaEntry('stocks.getSymbol'),
	'stocks.getTick': finnhubSchemaEntry('stocks.getTick'),
	'stocks.getTranscript': finnhubSchemaEntry('stocks.getTranscript'),
	'stocks.getUpgradeDowngrade': finnhubSchemaEntry(
		'stocks.getUpgradeDowngrade',
	),
	'stocks.getUsaSpending': finnhubSchemaEntry('stocks.getUsaSpending'),
	'stocks.getUsptoPatent': finnhubSchemaEntry('stocks.getUsptoPatent'),
	'stocks.getVisaApplication': finnhubSchemaEntry('stocks.getVisaApplication'),
	'stocks.listTranscripts': finnhubSchemaEntry('stocks.listTranscripts'),
	'symbols.search': finnhubSchemaEntry('symbols.search'),
	'technicalAnalysis.getIndicator': finnhubSchemaEntry(
		'technicalAnalysis.getIndicator',
	),
	'technicalAnalysis.getPattern': finnhubSchemaEntry(
		'technicalAnalysis.getPattern',
	),
	'technicalAnalysis.getSupportResistance': finnhubSchemaEntry(
		'technicalAnalysis.getSupportResistance',
	),
	'technicalAnalysis.getTechnicalIndicator': finnhubSchemaEntry(
		'technicalAnalysis.getTechnicalIndicator',
	),
} satisfies RequiredPluginEndpointSchemas<typeof finnhubEndpointsNested>;

export const finnhubEndpointMeta = {
	'airlines.getPriceIndex': {
		riskLevel: 'read',
		description:
			'Airline Price Index. The Flight Ticket Price Index API provides comprehensive data on airline ticket prices, including the average daily ticket price and its percentage change (price index). Some datasets require a paid plan.',
	},
	'banks.listBranches': {
		riskLevel: 'read',
		description:
			'Bank Branch List. Retrieve list of US bank branches information for a given symbol. Some datasets require a paid plan.',
	},
	'bonds.getPrice': {
		riskLevel: 'read',
		description:
			"Bond price data. Get bond's price data. Some datasets require a paid plan.",
	},
	'bonds.getProfile': {
		riskLevel: 'read',
		description:
			'Bond Profile. Get general information of a bond. Some datasets require a paid plan.',
	},
	'bonds.getTick': {
		riskLevel: 'read',
		description:
			'Bond Tick Data. Get trade-level data for bonds. Some datasets require a paid plan.',
	},
	'bonds.getYieldCurve': {
		riskLevel: 'read',
		description:
			'Bond Yield Curve. Get yield curve data for Treasury bonds. Some datasets require a paid plan.',
	},
	'calendars.getEarnings': {
		riskLevel: 'read',
		description:
			'Earnings Calendar. Get historical and coming earnings release.',
	},
	'calendars.getEconomic': {
		riskLevel: 'read',
		description:
			'Economic Calendar. Get recent and upcoming economic releases. Some datasets require a paid plan.',
	},
	'calendars.getFdaMeetings': {
		riskLevel: 'read',
		description:
			'FDA Committee Meeting Calendar. Request Finnhub data at /fda-advisory-committee-calendar.',
	},
	'calendars.getIpo': {
		riskLevel: 'read',
		description: 'IPO Calendar. Get recent and upcoming IPO.',
	},
	'copilot.chat': {
		riskLevel: 'destructive',
		description:
			"AI Copilot. Chat with our AI copilot trained on the extensive Finnhub's global data. Some datasets require a paid plan.",
	},
	'corporateActions.getIsinChange': {
		riskLevel: 'read',
		description:
			'ISIN Change. Get a list of ISIN changes for EU-listed securities. Some datasets require a paid plan.',
	},
	'corporateActions.getSymbolChange': {
		riskLevel: 'read',
		description:
			'Symbol Change. Get a list of symbol changes for US-listed, EU-listed, NSE and ASX securities. Some datasets require a paid plan.',
	},
	'crypto.getCandle': {
		riskLevel: 'read',
		description:
			'Crypto Candles. Get candlestick data for crypto symbols. Some datasets require a paid plan.',
	},
	'crypto.getExchange': {
		riskLevel: 'read',
		description: 'Crypto Exchanges. List supported crypto exchanges',
	},
	'crypto.getProfile': {
		riskLevel: 'read',
		description:
			"Crypto Profile. Get crypto's profile. Some datasets require a paid plan.",
	},
	'crypto.getSymbol': {
		riskLevel: 'read',
		description: 'Crypto Symbol. List supported crypto symbols by exchange',
	},
	'economics.getCode': {
		riskLevel: 'read',
		description:
			'Economic Code. List codes of supported economic data. Some datasets require a paid plan.',
	},
	'economics.getSeries': {
		riskLevel: 'read',
		description:
			'Economic Data. Get economic data. Some datasets require a paid plan.',
	},
	'economics.listCountries': {
		riskLevel: 'read',
		description: 'Country Metadata. List all countries and metadata.',
	},
	'etfs.getAllocation': {
		riskLevel: 'read',
		description:
			'ETFs Equity Allocation. Get ETF equity allocation based on the characteristics of the holdings. Some datasets require a paid plan.',
	},
	'etfs.getCountry': {
		riskLevel: 'read',
		description:
			'ETFs Country Exposure. Get ETF country exposure data. Some datasets require a paid plan.',
	},
	'etfs.getHoldings': {
		riskLevel: 'read',
		description:
			'ETFs Holdings. Get full ETF holdings/constituents. Some datasets require a paid plan.',
	},
	'etfs.getProfile': {
		riskLevel: 'read',
		description:
			'ETFs Profile. Get ETF profile information. Some datasets require a paid plan.',
	},
	'etfs.getSector': {
		riskLevel: 'read',
		description:
			'ETFs Sector Exposure. Get ETF sector exposure data. Some datasets require a paid plan.',
	},
	'forex.getCandle': {
		riskLevel: 'read',
		description:
			'Forex Candles. Get candlestick data for forex symbols. Some datasets require a paid plan.',
	},
	'forex.getExchange': {
		riskLevel: 'read',
		description: 'Forex Exchanges. List supported forex exchanges',
	},
	'forex.getRates': {
		riskLevel: 'read',
		description:
			'Forex rates. Get rates for all forex pairs. Some datasets require a paid plan.',
	},
	'forex.getSymbol': {
		riskLevel: 'read',
		description: 'Forex Symbol. List supported forex symbols.',
	},
	'globalFilings.download': {
		riskLevel: 'read',
		description:
			'Download Filings. Download filings using document ids. Some datasets require a paid plan.',
	},
	'globalFilings.getFilter': {
		riskLevel: 'read',
		description:
			'Search Filter. Get available values for each filter in search body. Some datasets require a paid plan.',
	},
	'globalFilings.search': {
		riskLevel: 'read',
		description:
			"Global Filings Search. Search for best-matched filings across global companies' filings, transcripts and press releases. Some datasets require a paid plan.",
	},
	'globalFilings.searchInFiling': {
		riskLevel: 'read',
		description:
			'Search In Filing. Get a list of excerpts and highlight positions within a document using your query. Some datasets require a paid plan.',
	},
	'health.getUs': {
		riskLevel: 'read',
		description:
			'COVID-19. Get real-time updates on the number of COVID-19 (Corona virus) cases in the US with a state-by-state breakdown.',
	},
	'indices.getConstituents': {
		riskLevel: 'read',
		description:
			"Indices Constituents. Get a list of index's constituents. Some datasets require a paid plan.",
	},
	'institutional.getOwnership': {
		riskLevel: 'read',
		description:
			"Institutional Ownership. Get a list institutional investors' positions for a particular stock overtime. Some datasets require a paid plan.",
	},
	'institutional.getPortfolio': {
		riskLevel: 'read',
		description:
			'Institutional Portfolio. Get the holdings/portfolio data of institutional investors from 13-F filings. Some datasets require a paid plan.',
	},
	'institutional.getProfile': {
		riskLevel: 'read',
		description:
			'Institutional Profile. Get a list of well-known institutional investors. Some datasets require a paid plan.',
	},
	'mutualFunds.getCountry': {
		riskLevel: 'read',
		description:
			'Mutual Funds Country Exposure. Get Mutual Funds country exposure data. Some datasets require a paid plan.',
	},
	'mutualFunds.getEet': {
		riskLevel: 'read',
		description:
			'Mutual Funds EET. Get EET data for EU funds. Some datasets require a paid plan.',
	},
	'mutualFunds.getEetPai': {
		riskLevel: 'read',
		description:
			'Mutual Funds EET PAI. Get EET PAI data for EU funds. Some datasets require a paid plan.',
	},
	'mutualFunds.getHoldings': {
		riskLevel: 'read',
		description:
			'Mutual Funds Holdings. Get full Mutual Funds holdings/constituents. Some datasets require a paid plan.',
	},
	'mutualFunds.getProfile': {
		riskLevel: 'read',
		description:
			'Mutual Funds Profile. Get mutual funds profile information. Some datasets require a paid plan.',
	},
	'mutualFunds.getSector': {
		riskLevel: 'read',
		description:
			'Mutual Funds Sector Exposure. Get Mutual Funds sector exposure data. Some datasets require a paid plan.',
	},
	'news.getSentiment': {
		riskLevel: 'read',
		description:
			"News Sentiment. Get company's news sentiment and statistics. Some datasets require a paid plan.",
	},
	'news.listCompany': {
		riskLevel: 'read',
		description: 'Company News. List latest company news by symbol.',
	},
	'news.listMarket': {
		riskLevel: 'read',
		description: 'Market News. Get latest market news.',
	},
	'news.listPressReleases': {
		riskLevel: 'read',
		description:
			'Major Press Releases. Get latest major press releases of a company. Some datasets require a paid plan.',
	},
	'sectors.getMetrics': {
		riskLevel: 'read',
		description:
			'Sector Metrics. Get ratios for different sectors and regions/indices. Some datasets require a paid plan.',
	},
	'stocks.getBasicDividends': {
		riskLevel: 'read',
		description:
			'Dividends 2 (Basic). Get global dividends data. Some datasets require a paid plan.',
	},
	'stocks.getBbo': {
		riskLevel: 'read',
		description:
			'Historical NBBO. Get historical best bid and offer for US stocks, LSE, TSX, Euronext and Deutsche Borse. Some datasets require a paid plan.',
	},
	'stocks.getBidask': {
		riskLevel: 'read',
		description:
			'Last Bid-Ask. Get last bid/ask data for US stocks. Some datasets require a paid plan.',
	},
	'stocks.getCandle': {
		riskLevel: 'read',
		description:
			'Stock Candles. Get candlestick data (OHLCV) for stocks. Some datasets require a paid plan.',
	},
	'stocks.getCapexEstimate': {
		riskLevel: 'read',
		description:
			"Capex Estimates. Get company's capital expenditure estimates. Some datasets require a paid plan.",
	},
	'stocks.getCompanyProfile': {
		riskLevel: 'read',
		description:
			'Company Profile. Get general information of a company. Some datasets require a paid plan.',
	},
	'stocks.getCompanyProfileBasic': {
		riskLevel: 'read',
		description: 'Company Profile 2. Get general information of a company.',
	},
	'stocks.getCongressionalTrading': {
		riskLevel: 'read',
		description:
			'Congressional Trading. Get stock trades data disclosed by members of congress. Some datasets require a paid plan.',
	},
	'stocks.getDividend': {
		riskLevel: 'read',
		description:
			'Dividends. Get dividends data for common stocks going back 30 years. Some datasets require a paid plan.',
	},
	'stocks.getDpsEstimate': {
		riskLevel: 'read',
		description:
			"DPS Estimates. Get company's Dividend per Share estimates. Some datasets require a paid plan.",
	},
	'stocks.getEarnings': {
		riskLevel: 'read',
		description:
			'Earnings Surprises. Get company historical quarterly earnings surprise going back to 2000.',
	},
	'stocks.getEarningsCallLive': {
		riskLevel: 'read',
		description:
			'Earnings Call Audio Live. Stream live earnings calls with data provided in the calendar. Some datasets require a paid plan.',
	},
	'stocks.getEarningsQualityScore': {
		riskLevel: 'read',
		description:
			'Company Earnings Quality Score. This endpoint provides Earnings Quality Score for global companies. Some datasets require a paid plan.',
	},
	'stocks.getEbitEstimate': {
		riskLevel: 'read',
		description:
			"EBIT Estimates. Get company's ebit estimates. Some datasets require a paid plan.",
	},
	'stocks.getEbitdaEstimate': {
		riskLevel: 'read',
		description:
			"EBITDA Estimates. Get company's ebitda estimates. Some datasets require a paid plan.",
	},
	'stocks.getEpsEstimate': {
		riskLevel: 'read',
		description:
			"Earnings Estimates. Get company's EPS estimates. Some datasets require a paid plan.",
	},
	'stocks.getEsg': {
		riskLevel: 'read',
		description:
			'Company ESG Scores. This endpoint provides the latest ESG scores and important indicators for 7000+ global companies. Some datasets require a paid plan.',
	},
	'stocks.getExecutive': {
		riskLevel: 'read',
		description:
			"Company Executive. Get a list of company's executives and members of the Board. Some datasets require a paid plan.",
	},
	'stocks.getFcfEstimate': {
		riskLevel: 'read',
		description:
			"FCF Estimates. Get company's free cash flow estimates. Some datasets require a paid plan.",
	},
	'stocks.getFilings': {
		riskLevel: 'read',
		description: "SEC Filings. List company's filing.",
	},
	'stocks.getFilingsSentiment': {
		riskLevel: 'read',
		description:
			'SEC Sentiment Analysis. Get sentiment analysis of 10-K and 10-Q filings from SEC. Some datasets require a paid plan.',
	},
	'stocks.getFinancials': {
		riskLevel: 'read',
		description:
			'Financial Statements. Get standardized balance sheet, income statement and cash flow for global companies going back 30+ years. Some datasets require a paid plan.',
	},
	'stocks.getFinancialsReported': {
		riskLevel: 'read',
		description: 'Financials As Reported. Get financials as reported.',
	},
	'stocks.getFundOwnership': {
		riskLevel: 'read',
		description:
			'Fund Ownership. Get a full list fund and institutional investors of a company in descending order of the number of shares held. Some datasets require a paid plan.',
	},
	'stocks.getGrossIncomeEstimate': {
		riskLevel: 'read',
		description:
			"Gross Income Estimates. Get company's gross income estimates. Some datasets require a paid plan.",
	},
	'stocks.getHistoricalEmployeeCount': {
		riskLevel: 'read',
		description:
			'Historical Employee Count. Get historical employee count for global companies. Some datasets require a paid plan.',
	},
	'stocks.getHistoricalEsg': {
		riskLevel: 'read',
		description:
			'Historical ESG Scores. This endpoint provides historical ESG scores and important indicators for 7000+ global companies. Some datasets require a paid plan.',
	},
	'stocks.getHistoricalMarketCap': {
		riskLevel: 'read',
		description:
			'Historical Market Cap. Get historical market cap data for global companies. Some datasets require a paid plan.',
	},
	'stocks.getHistoricalPriceTarget': {
		riskLevel: 'read',
		description:
			'Historical Price Target. Get historical price target consensus. Some datasets require a paid plan.',
	},
	'stocks.getInsiderSentiment': {
		riskLevel: 'read',
		description:
			'Insider Sentiment. Get insider sentiment data for US companies calculated using method discussed here .',
	},
	'stocks.getInsiderTransactions': {
		riskLevel: 'read',
		description:
			"Insider Transactions. Company insider transactions data sourced from Form 3,4,5 , SEDI and relevant companies' filings.",
	},
	'stocks.getInvestmentTheme': {
		riskLevel: 'read',
		description:
			'Investment Themes (Thematic Investing). Request Finnhub data at /stock/investment-theme. Some datasets require a paid plan.',
	},
	'stocks.getLobbying': {
		riskLevel: 'read',
		description:
			'Senate Lobbying. Get a list of reported lobbying activities in the Senate and the House.',
	},
	'stocks.getMarketHoliday': {
		riskLevel: 'read',
		description: 'Market Holiday. Get a list of holidays for global exchanges.',
	},
	'stocks.getMarketStatus': {
		riskLevel: 'read',
		description:
			'Market Status. Get current market status for global exchanges (whether exchanges are open or close).',
	},
	'stocks.getMetric': {
		riskLevel: 'read',
		description:
			'Basic Financials. Get company basic financials such as margin, P/E ratio, 52-week high/low etc.',
	},
	'stocks.getNetIncomeEstimate': {
		riskLevel: 'read',
		description:
			"Net Income Estimates. Get company's net income estimates. Some datasets require a paid plan.",
	},
	'stocks.getNewsroom': {
		riskLevel: 'read',
		description:
			"Newsroom. Get latest articles posted directly on the companies' newsroom and investor relations page. Some datasets require a paid plan.",
	},
	'stocks.getOcfEstimate': {
		riskLevel: 'read',
		description:
			"OCF Estimates. Get company's operating cash flow estimates. Some datasets require a paid plan.",
	},
	'stocks.getOwnership': {
		riskLevel: 'read',
		description:
			'Ownership. Get a full list of shareholders of a company in descending order of the number of shares held. Some datasets require a paid plan.',
	},
	'stocks.getPeers': {
		riskLevel: 'read',
		description: 'Peers. Get company peers.',
	},
	'stocks.getPresentation': {
		riskLevel: 'read',
		description:
			'Company Presentation. Get presentations/slides data in PDF format that are usually used during earnings calls. Some datasets require a paid plan.',
	},
	'stocks.getPretaxIncomeEstimate': {
		riskLevel: 'read',
		description:
			"Pretax Income Estimates. Get company's pretax income estimates. Some datasets require a paid plan.",
	},
	'stocks.getPriceMetric': {
		riskLevel: 'read',
		description:
			'Price Metrics. Get company price performance statistics such as 52-week high/low, YTD return and much more. Some datasets require a paid plan.',
	},
	'stocks.getPriceTarget': {
		riskLevel: 'read',
		description:
			'Price Target. Get latest price target consensus. Some datasets require a paid plan.',
	},
	'stocks.getQuote': {
		riskLevel: 'read',
		description: 'Quote. Get real-time quote data for US stocks.',
	},
	'stocks.getRecommendation': {
		riskLevel: 'read',
		description:
			'Recommendation Trends. Get latest analyst recommendation trends for a company.',
	},
	'stocks.getRevenueBreakdown': {
		riskLevel: 'read',
		description:
			'Revenue Breakdown. Get revenue breakdown as-reporetd by product and geography. Some datasets require a paid plan.',
	},
	'stocks.getRevenueBreakdownAndKpis': {
		riskLevel: 'read',
		description:
			'Revenue Breakdown & KPI. Get standardized revenue breakdown and KPIs data for 30,000+ global companies. Some datasets require a paid plan.',
	},
	'stocks.getRevenueEstimate': {
		riskLevel: 'read',
		description:
			"Revenue Estimates. Get company's revenue estimates. Some datasets require a paid plan.",
	},
	'stocks.getSimilarityIndex': {
		riskLevel: 'read',
		description:
			"Similarity Index. Calculate the textual difference between a company's 10-K / 10-Q reports and the same type of report in the previous year using Cosine Similarity. Some datasets require a paid plan.",
	},
	'stocks.getSocialSentiment': {
		riskLevel: 'read',
		description:
			'Social Sentiment. Get social sentiment for stocks on Reddit and Twitter. Some datasets require a paid plan.',
	},
	'stocks.getSplit': {
		riskLevel: 'read',
		description:
			'Splits. Get splits data for stocks. Some datasets require a paid plan.',
	},
	'stocks.getSupplyChain': {
		riskLevel: 'read',
		description:
			"Supply Chain Relationships. This endpoint provides an overall map of public companies' key customers and suppliers. Some datasets require a paid plan.",
	},
	'stocks.getSymbol': {
		riskLevel: 'read',
		description: 'Stock Symbol. List supported stocks.',
	},
	'stocks.getTick': {
		riskLevel: 'read',
		description:
			'Tick Data. Get historical tick data for global exchanges. Some datasets require a paid plan.',
	},
	'stocks.getTranscript': {
		riskLevel: 'read',
		description:
			"Earnings Call Transcripts. Get earnings call transcripts, audio and participants' list. Some datasets require a paid plan.",
	},
	'stocks.getUpgradeDowngrade': {
		riskLevel: 'read',
		description:
			'Stock Upgrade/Downgrade. Get latest stock upgrade and downgrade. Some datasets require a paid plan.',
	},
	'stocks.getUsaSpending': {
		riskLevel: 'read',
		description:
			"USA Spending. Get a list of government's spending activities from USASpending dataset for public companies.",
	},
	'stocks.getUsptoPatent': {
		riskLevel: 'read',
		description: 'USPTO Patents. List USPTO patents for companies.',
	},
	'stocks.getVisaApplication': {
		riskLevel: 'read',
		description:
			'H1-B Visa Application. Get a list of H1-B and Permanent visa applications for companies from the DOL.',
	},
	'stocks.listTranscripts': {
		riskLevel: 'read',
		description:
			"Earnings Call Transcripts List. List earnings call transcripts' metadata. Some datasets require a paid plan.",
	},
	'symbols.search': {
		riskLevel: 'read',
		description:
			'Symbol Lookup. Search for best-matching symbols based on your query.',
	},
	'technicalAnalysis.getIndicator': {
		riskLevel: 'read',
		description:
			'Technical Indicators. Return technical indicator with price data. Some datasets require a paid plan.',
	},
	'technicalAnalysis.getPattern': {
		riskLevel: 'read',
		description:
			'Pattern Recognition. Run pattern recognition algorithm on a symbol. Some datasets require a paid plan.',
	},
	'technicalAnalysis.getSupportResistance': {
		riskLevel: 'read',
		description:
			'Support/Resistance. Get support and resistance levels for a symbol. Some datasets require a paid plan.',
	},
	'technicalAnalysis.getTechnicalIndicator': {
		riskLevel: 'read',
		description:
			'Aggregate Indicators. Get aggregate signal of multiple technical indicators such as MACD, RSI, Moving Average v.v. Some datasets require a paid plan.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof finnhubEndpointsNested>;
