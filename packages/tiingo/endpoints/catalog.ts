// Generated with endpoints/operation-types.ts from Tiingo's OpenAPI spec:
// one entry per operation in tiingo-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { tiingoSchemaEntry } from './openapi-schema';
import { createTiingoOperation as op } from './operations';

export const tiingoEndpointsNested = {
	account: {
		test: op('account.test'),
	},
	boats: {
		getPrices: op('boats.getPrices'),
		getQuote: op('boats.getQuote'),
		listQuotes: op('boats.listQuotes'),
	},
	crypto: {
		getPrices: op('crypto.getPrices'),
		listTickers: op('crypto.listTickers'),
	},
	cryptoYield: {
		getMetrics: op('cryptoYield.getMetrics'),
		getTicks: op('cryptoYield.getTicks'),
		listPlatforms: op('cryptoYield.listPlatforms'),
		listPools: op('cryptoYield.listPools'),
	},
	daily: {
		getPrices: op('daily.getPrices'),
		getTicker: op('daily.getTicker'),
	},
	distributions: {
		getHistory: op('distributions.getHistory'),
		getYield: op('distributions.getYield'),
		list: op('distributions.list'),
	},
	equity: {
		getPrices: op('equity.getPrices'),
		getQuote: op('equity.getQuote'),
		listQuotes: op('equity.listQuotes'),
	},
	forex: {
		getPrices: op('forex.getPrices'),
		getQuote: op('forex.getQuote'),
		listQuotes: op('forex.listQuotes'),
	},
	fundamentals: {
		getDaily: op('fundamentals.getDaily'),
		getStatements: op('fundamentals.getStatements'),
		listDefinitions: op('fundamentals.listDefinitions'),
		listMetadata: op('fundamentals.listMetadata'),
	},
	funds: {
		getMetadata: op('funds.getMetadata'),
		getMetrics: op('funds.getMetrics'),
	},
	iex: {
		getPrices: op('iex.getPrices'),
		getQuote: op('iex.getQuote'),
		listQuotes: op('iex.listQuotes'),
	},
	news: {
		list: op('news.list'),
	},
	smallExchange: {
		getDaily: op('smallExchange.getDaily'),
		getIntraday: op('smallExchange.getIntraday'),
		getQuote: op('smallExchange.getQuote'),
		listContracts: op('smallExchange.listContracts'),
		listQuotes: op('smallExchange.listQuotes'),
	},
	splits: {
		getHistory: op('splits.getHistory'),
		list: op('splits.list'),
	},
	symbols: {
		search: op('symbols.search'),
		searchByPath: op('symbols.searchByPath'),
	},
} as const;

export const tiingoEndpointSchemas = {
	'account.test': tiingoSchemaEntry('account.test'),
	'boats.getPrices': tiingoSchemaEntry('boats.getPrices'),
	'boats.getQuote': tiingoSchemaEntry('boats.getQuote'),
	'boats.listQuotes': tiingoSchemaEntry('boats.listQuotes'),
	'crypto.getPrices': tiingoSchemaEntry('crypto.getPrices'),
	'crypto.listTickers': tiingoSchemaEntry('crypto.listTickers'),
	'cryptoYield.getMetrics': tiingoSchemaEntry('cryptoYield.getMetrics'),
	'cryptoYield.getTicks': tiingoSchemaEntry('cryptoYield.getTicks'),
	'cryptoYield.listPlatforms': tiingoSchemaEntry('cryptoYield.listPlatforms'),
	'cryptoYield.listPools': tiingoSchemaEntry('cryptoYield.listPools'),
	'daily.getPrices': tiingoSchemaEntry('daily.getPrices'),
	'daily.getTicker': tiingoSchemaEntry('daily.getTicker'),
	'distributions.getHistory': tiingoSchemaEntry('distributions.getHistory'),
	'distributions.getYield': tiingoSchemaEntry('distributions.getYield'),
	'distributions.list': tiingoSchemaEntry('distributions.list'),
	'equity.getPrices': tiingoSchemaEntry('equity.getPrices'),
	'equity.getQuote': tiingoSchemaEntry('equity.getQuote'),
	'equity.listQuotes': tiingoSchemaEntry('equity.listQuotes'),
	'forex.getPrices': tiingoSchemaEntry('forex.getPrices'),
	'forex.getQuote': tiingoSchemaEntry('forex.getQuote'),
	'forex.listQuotes': tiingoSchemaEntry('forex.listQuotes'),
	'fundamentals.getDaily': tiingoSchemaEntry('fundamentals.getDaily'),
	'fundamentals.getStatements': tiingoSchemaEntry('fundamentals.getStatements'),
	'fundamentals.listDefinitions': tiingoSchemaEntry(
		'fundamentals.listDefinitions',
	),
	'fundamentals.listMetadata': tiingoSchemaEntry('fundamentals.listMetadata'),
	'funds.getMetadata': tiingoSchemaEntry('funds.getMetadata'),
	'funds.getMetrics': tiingoSchemaEntry('funds.getMetrics'),
	'iex.getPrices': tiingoSchemaEntry('iex.getPrices'),
	'iex.getQuote': tiingoSchemaEntry('iex.getQuote'),
	'iex.listQuotes': tiingoSchemaEntry('iex.listQuotes'),
	'news.list': tiingoSchemaEntry('news.list'),
	'smallExchange.getDaily': tiingoSchemaEntry('smallExchange.getDaily'),
	'smallExchange.getIntraday': tiingoSchemaEntry('smallExchange.getIntraday'),
	'smallExchange.getQuote': tiingoSchemaEntry('smallExchange.getQuote'),
	'smallExchange.listContracts': tiingoSchemaEntry(
		'smallExchange.listContracts',
	),
	'smallExchange.listQuotes': tiingoSchemaEntry('smallExchange.listQuotes'),
	'splits.getHistory': tiingoSchemaEntry('splits.getHistory'),
	'splits.list': tiingoSchemaEntry('splits.list'),
	'symbols.search': tiingoSchemaEntry('symbols.search'),
	'symbols.searchByPath': tiingoSchemaEntry('symbols.searchByPath'),
} satisfies RequiredPluginEndpointSchemas<typeof tiingoEndpointsNested>;

export const tiingoEndpointMeta = {
	'account.test': {
		riskLevel: 'read',
		description: 'Test the account token.',
	},
	'boats.getPrices': {
		riskLevel: 'read',
		description: 'Get historical BOATS overnight intraday bars.',
	},
	'boats.getQuote': {
		riskLevel: 'read',
		description: 'Get the latest BOATS overnight stock quote.',
	},
	'boats.listQuotes': {
		riskLevel: 'read',
		description: 'List BOATS overnight stock quotes.',
	},
	'crypto.getPrices': {
		riskLevel: 'read',
		description: 'Get recent or historical cryptocurrency prices.',
	},
	'crypto.listTickers': {
		riskLevel: 'read',
		description: 'List cryptocurrency pair metadata.',
	},
	'cryptoYield.getMetrics': {
		riskLevel: 'read',
		description: 'Read historical lending pool metrics.',
	},
	'cryptoYield.getTicks': {
		riskLevel: 'read',
		description: 'Read the latest lending pool metrics.',
	},
	'cryptoYield.listPlatforms': {
		riskLevel: 'read',
		description: 'List supported cryptocurrency lending platforms.',
	},
	'cryptoYield.listPools': {
		riskLevel: 'read',
		description: 'List supported cryptocurrency lending pools.',
	},
	'daily.getPrices': {
		riskLevel: 'read',
		description: 'Get current or historical end-of-day prices.',
	},
	'daily.getTicker': {
		riskLevel: 'read',
		description: 'Get end-of-day ticker metadata.',
	},
	'distributions.getHistory': {
		riskLevel: 'read',
		description: 'Read a ticker’s distribution history.',
	},
	'distributions.getYield': {
		riskLevel: 'read',
		description: 'Read the trailing dividend yield.',
	},
	'distributions.list': {
		riskLevel: 'read',
		description: 'List distributions across tickers by ex-date.',
	},
	'equity.getPrices': {
		riskLevel: 'read',
		description: 'Get historical 24x5 equity intraday bars.',
	},
	'equity.getQuote': {
		riskLevel: 'read',
		description: 'Get the latest 24x5 equity stock quote.',
	},
	'equity.listQuotes': {
		riskLevel: 'read',
		description: 'List 24x5 equity stock quotes.',
	},
	'forex.getPrices': {
		riskLevel: 'read',
		description: 'Read historical prices for a currency pair.',
	},
	'forex.getQuote': {
		riskLevel: 'read',
		description: 'Read the latest quote for one currency pair.',
	},
	'forex.listQuotes': {
		riskLevel: 'read',
		description: 'Read quotes for multiple currency pairs.',
	},
	'fundamentals.getDaily': {
		riskLevel: 'read',
		description: 'Read historical daily fundamental metrics.',
	},
	'fundamentals.getStatements': {
		riskLevel: 'read',
		description: 'Read historical financial statements.',
	},
	'fundamentals.listDefinitions': {
		riskLevel: 'read',
		description: 'List available fundamental metrics.',
	},
	'fundamentals.listMetadata': {
		riskLevel: 'read',
		description: 'List tickers covered by the fundamentals feed.',
	},
	'funds.getMetadata': {
		riskLevel: 'read',
		description: 'Get current fund fee and share class metadata.',
	},
	'funds.getMetrics': {
		riskLevel: 'read',
		description: 'Read historical fund fee metrics.',
	},
	'iex.getPrices': {
		riskLevel: 'read',
		description: 'Get historical IEX intraday bars.',
	},
	'iex.getQuote': {
		riskLevel: 'read',
		description: 'Get the latest IEX stock quote.',
	},
	'iex.listQuotes': {
		riskLevel: 'read',
		description: 'List IEX stock quotes.',
	},
	'news.list': {
		riskLevel: 'read',
		description: 'List financial news articles.',
	},
	'smallExchange.getDaily': {
		riskLevel: 'read',
		description: 'Read official Small Exchange end-of-day prices.',
	},
	'smallExchange.getIntraday': {
		riskLevel: 'read',
		description: 'Read Small Exchange historical intraday bars.',
	},
	'smallExchange.getQuote': {
		riskLevel: 'read',
		description: 'Read a Small Exchange futures quote.',
	},
	'smallExchange.listContracts': {
		riskLevel: 'read',
		description: 'List Small Exchange futures contracts.',
	},
	'smallExchange.listQuotes': {
		riskLevel: 'read',
		description: 'Read Small Exchange futures quotes.',
	},
	'splits.getHistory': {
		riskLevel: 'read',
		description: 'Read a ticker’s split history.',
	},
	'splits.list': {
		riskLevel: 'read',
		description: 'List share splits across tickers by ex-date.',
	},
	'symbols.search': {
		riskLevel: 'read',
		description: 'Search assets by ticker or name.',
	},
	'symbols.searchByPath': {
		riskLevel: 'read',
		description: 'Search assets using a path query.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof tiingoEndpointsNested>;
