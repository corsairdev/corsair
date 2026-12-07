// Generated with endpoints/operation-types.ts from CoinGecko's OpenAPI spec:
// one entry per operation in coingecko-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { coingeckoSchemaEntry } from './openapi-schema';
import { createCoinGeckoOperation as op } from './operations';

export const coingeckoEndpointsNested = {
	categories: {
		list: op('categories.list'),
		markets: op('categories.markets'),
	},
	coins: {
		get: op('coins.get'),
		history: op('coins.history'),
		list: op('coins.list'),
		marketChart: op('coins.marketChart'),
		marketChartRange: op('coins.marketChartRange'),
		markets: op('coins.markets'),
		ohlc: op('coins.ohlc'),
		tickers: op('coins.tickers'),
	},
	contracts: {
		get: op('contracts.get'),
		marketChart: op('contracts.marketChart'),
		marketChartRange: op('contracts.marketChartRange'),
	},
	derivatives: {
		exchangeIds: op('derivatives.exchangeIds'),
		exchanges: op('derivatives.exchanges'),
		getExchange: op('derivatives.getExchange'),
		tickers: op('derivatives.tickers'),
		underlyings: op('derivatives.underlyings'),
	},
	exchanges: {
		get: op('exchanges.get'),
		ids: op('exchanges.ids'),
		list: op('exchanges.list'),
		tickers: op('exchanges.tickers'),
		volumeChart: op('exchanges.volumeChart'),
	},
	markets: {
		defi: op('markets.defi'),
		exchangeRates: op('markets.exchangeRates'),
		global: op('markets.global'),
	},
	nfts: {
		byContract: op('nfts.byContract'),
		get: op('nfts.get'),
		list: op('nfts.list'),
	},
	onchain: {
		dexes: op('onchain.dexes'),
		getPool: op('onchain.getPool'),
		getPools: op('onchain.getPools'),
		getToken: op('onchain.getToken'),
		getTokens: op('onchain.getTokens'),
		networks: op('onchain.networks'),
		newNetworkPools: op('onchain.newNetworkPools'),
		newPools: op('onchain.newPools'),
		ohlcv: op('onchain.ohlcv'),
		poolTokenInfo: op('onchain.poolTokenInfo'),
		recentTokenUpdates: op('onchain.recentTokenUpdates'),
		searchPools: op('onchain.searchPools'),
		tokenInfo: op('onchain.tokenInfo'),
		tokenPools: op('onchain.tokenPools'),
		tokenPrices: op('onchain.tokenPrices'),
		topDexPools: op('onchain.topDexPools'),
		topNetworkPools: op('onchain.topNetworkPools'),
		trades: op('onchain.trades'),
		trendingNetworkPools: op('onchain.trendingNetworkPools'),
		trendingPools: op('onchain.trendingPools'),
	},
	platforms: {
		list: op('platforms.list'),
		tokenList: op('platforms.tokenList'),
	},
	prices: {
		currencies: op('prices.currencies'),
		simple: op('prices.simple'),
		tokens: op('prices.tokens'),
	},
	realWorldAssets: {
		get: op('realWorldAssets.get'),
		getIssuer: op('realWorldAssets.getIssuer'),
		issuers: op('realWorldAssets.issuers'),
		list: op('realWorldAssets.list'),
		markets: op('realWorldAssets.markets'),
	},
	search: {
		all: op('search.all'),
		trending: op('search.trending'),
	},
	server: {
		ping: op('server.ping'),
	},
	treasury: {
		entities: op('treasury.entities'),
		get: op('treasury.get'),
		holders: op('treasury.holders'),
		holdingChart: op('treasury.holdingChart'),
		transactions: op('treasury.transactions'),
	},
} as const;

export const coingeckoEndpointSchemas = {
	'categories.list': coingeckoSchemaEntry('categories.list'),
	'categories.markets': coingeckoSchemaEntry('categories.markets'),
	'coins.get': coingeckoSchemaEntry('coins.get'),
	'coins.history': coingeckoSchemaEntry('coins.history'),
	'coins.list': coingeckoSchemaEntry('coins.list'),
	'coins.marketChart': coingeckoSchemaEntry('coins.marketChart'),
	'coins.marketChartRange': coingeckoSchemaEntry('coins.marketChartRange'),
	'coins.markets': coingeckoSchemaEntry('coins.markets'),
	'coins.ohlc': coingeckoSchemaEntry('coins.ohlc'),
	'coins.tickers': coingeckoSchemaEntry('coins.tickers'),
	'contracts.get': coingeckoSchemaEntry('contracts.get'),
	'contracts.marketChart': coingeckoSchemaEntry('contracts.marketChart'),
	'contracts.marketChartRange': coingeckoSchemaEntry(
		'contracts.marketChartRange',
	),
	'derivatives.exchangeIds': coingeckoSchemaEntry('derivatives.exchangeIds'),
	'derivatives.exchanges': coingeckoSchemaEntry('derivatives.exchanges'),
	'derivatives.getExchange': coingeckoSchemaEntry('derivatives.getExchange'),
	'derivatives.tickers': coingeckoSchemaEntry('derivatives.tickers'),
	'derivatives.underlyings': coingeckoSchemaEntry('derivatives.underlyings'),
	'exchanges.get': coingeckoSchemaEntry('exchanges.get'),
	'exchanges.ids': coingeckoSchemaEntry('exchanges.ids'),
	'exchanges.list': coingeckoSchemaEntry('exchanges.list'),
	'exchanges.tickers': coingeckoSchemaEntry('exchanges.tickers'),
	'exchanges.volumeChart': coingeckoSchemaEntry('exchanges.volumeChart'),
	'markets.defi': coingeckoSchemaEntry('markets.defi'),
	'markets.exchangeRates': coingeckoSchemaEntry('markets.exchangeRates'),
	'markets.global': coingeckoSchemaEntry('markets.global'),
	'nfts.byContract': coingeckoSchemaEntry('nfts.byContract'),
	'nfts.get': coingeckoSchemaEntry('nfts.get'),
	'nfts.list': coingeckoSchemaEntry('nfts.list'),
	'onchain.dexes': coingeckoSchemaEntry('onchain.dexes'),
	'onchain.getPool': coingeckoSchemaEntry('onchain.getPool'),
	'onchain.getPools': coingeckoSchemaEntry('onchain.getPools'),
	'onchain.getToken': coingeckoSchemaEntry('onchain.getToken'),
	'onchain.getTokens': coingeckoSchemaEntry('onchain.getTokens'),
	'onchain.networks': coingeckoSchemaEntry('onchain.networks'),
	'onchain.newNetworkPools': coingeckoSchemaEntry('onchain.newNetworkPools'),
	'onchain.newPools': coingeckoSchemaEntry('onchain.newPools'),
	'onchain.ohlcv': coingeckoSchemaEntry('onchain.ohlcv'),
	'onchain.poolTokenInfo': coingeckoSchemaEntry('onchain.poolTokenInfo'),
	'onchain.recentTokenUpdates': coingeckoSchemaEntry(
		'onchain.recentTokenUpdates',
	),
	'onchain.searchPools': coingeckoSchemaEntry('onchain.searchPools'),
	'onchain.tokenInfo': coingeckoSchemaEntry('onchain.tokenInfo'),
	'onchain.tokenPools': coingeckoSchemaEntry('onchain.tokenPools'),
	'onchain.tokenPrices': coingeckoSchemaEntry('onchain.tokenPrices'),
	'onchain.topDexPools': coingeckoSchemaEntry('onchain.topDexPools'),
	'onchain.topNetworkPools': coingeckoSchemaEntry('onchain.topNetworkPools'),
	'onchain.trades': coingeckoSchemaEntry('onchain.trades'),
	'onchain.trendingNetworkPools': coingeckoSchemaEntry(
		'onchain.trendingNetworkPools',
	),
	'onchain.trendingPools': coingeckoSchemaEntry('onchain.trendingPools'),
	'platforms.list': coingeckoSchemaEntry('platforms.list'),
	'platforms.tokenList': coingeckoSchemaEntry('platforms.tokenList'),
	'prices.currencies': coingeckoSchemaEntry('prices.currencies'),
	'prices.simple': coingeckoSchemaEntry('prices.simple'),
	'prices.tokens': coingeckoSchemaEntry('prices.tokens'),
	'realWorldAssets.get': coingeckoSchemaEntry('realWorldAssets.get'),
	'realWorldAssets.getIssuer': coingeckoSchemaEntry(
		'realWorldAssets.getIssuer',
	),
	'realWorldAssets.issuers': coingeckoSchemaEntry('realWorldAssets.issuers'),
	'realWorldAssets.list': coingeckoSchemaEntry('realWorldAssets.list'),
	'realWorldAssets.markets': coingeckoSchemaEntry('realWorldAssets.markets'),
	'search.all': coingeckoSchemaEntry('search.all'),
	'search.trending': coingeckoSchemaEntry('search.trending'),
	'server.ping': coingeckoSchemaEntry('server.ping'),
	'treasury.entities': coingeckoSchemaEntry('treasury.entities'),
	'treasury.get': coingeckoSchemaEntry('treasury.get'),
	'treasury.holders': coingeckoSchemaEntry('treasury.holders'),
	'treasury.holdingChart': coingeckoSchemaEntry('treasury.holdingChart'),
	'treasury.transactions': coingeckoSchemaEntry('treasury.transactions'),
} satisfies RequiredPluginEndpointSchemas<typeof coingeckoEndpointsNested>;

export const coingeckoEndpointMeta = {
	'categories.list': {
		riskLevel: 'read',
		description: 'Query all the supported coins categories on CoinGecko.',
	},
	'categories.markets': {
		riskLevel: 'read',
		description:
			'Query all the coins categories with market data (market cap, volume, etc.) on CoinGecko.',
	},
	'coins.get': {
		riskLevel: 'read',
		description:
			'Query all the metadata (image, websites, socials, description, contract address, etc.) and market data (price, ATH, exchange tickers, etc.) of a coin based on a particular coin ID.',
	},
	'coins.history': {
		riskLevel: 'read',
		description:
			'Query the historical data (price, market cap, 24hrs volume, etc.) at a given date for a coin based on a particular coin ID.',
	},
	'coins.list': {
		riskLevel: 'read',
		description:
			'Query all the supported coins on CoinGecko with coin ID, name and symbol.',
	},
	'coins.marketChart': {
		riskLevel: 'read',
		description:
			'Get the historical chart data of a coin including time in UNIX, price, market cap and 24hrs volume based on particular coin ID.',
	},
	'coins.marketChartRange': {
		riskLevel: 'read',
		description:
			'Get the historical chart data of a coin within certain time range in UNIX along with price, market cap and 24hrs volume based on particular coin ID.',
	},
	'coins.markets': {
		riskLevel: 'read',
		description:
			'Query all the supported coins with price, market cap, volume and market related data.',
	},
	'coins.ohlc': {
		riskLevel: 'read',
		description:
			'Get the OHLC chart (Open, High, Low, Close) of a coin based on particular coin ID.',
	},
	'coins.tickers': {
		riskLevel: 'read',
		description:
			'Query the coin tickers on both centralized exchange (CEX) and decentralized exchange (DEX) based on a particular coin ID.',
	},
	'contracts.get': {
		riskLevel: 'read',
		description:
			'Query all the metadata (image, websites, socials, description, contract address, etc.) and market data (price, ATH, exchange tickers, etc.) of a coin based on an asset platform and a particular token contract address.',
	},
	'contracts.marketChart': {
		riskLevel: 'read',
		description:
			'Get the historical chart data including time in UNIX, price, market cap and 24hrs volume based on asset platform and particular token contract address.',
	},
	'contracts.marketChartRange': {
		riskLevel: 'read',
		description:
			'Get the historical chart data within certain time range in UNIX along with price, market cap and 24hrs volume based on asset platform and particular token contract address.',
	},
	'derivatives.exchangeIds': {
		riskLevel: 'read',
		description:
			'Query all the supported derivatives exchanges with ID and name on CoinGecko.',
	},
	'derivatives.exchanges': {
		riskLevel: 'read',
		description:
			'Query all the derivatives exchanges with related data (ID, name, open interest, ...) on CoinGecko.',
	},
	'derivatives.getExchange': {
		riskLevel: 'read',
		description:
			"Query the derivatives exchange's related data (name, open interest, trade volume, ...) based on the exchange's ID.",
	},
	'derivatives.tickers': {
		riskLevel: 'read',
		description:
			'Query all the tickers from derivatives exchanges on CoinGecko.',
	},
	'derivatives.underlyings': {
		riskLevel: 'read',
		description:
			'Query all the supported derivatives underlying assets with ID, name, symbol and underlying type.',
	},
	'exchanges.get': {
		riskLevel: 'read',
		description:
			"Query exchange's data (name, year established, country, etc.), exchange volume in BTC and top 100 tickers based on exchange's ID.",
	},
	'exchanges.ids': {
		riskLevel: 'read',
		description: 'Query all the supported exchanges with ID and name.',
	},
	'exchanges.list': {
		riskLevel: 'read',
		description:
			"Query all the supported exchanges with exchanges' data (ID, name, country, etc.) that have active trading volumes on CoinGecko.",
	},
	'exchanges.tickers': {
		riskLevel: 'read',
		description: "Query exchange's tickers based on exchange's ID.",
	},
	'exchanges.volumeChart': {
		riskLevel: 'read',
		description:
			"Query the historical volume chart data with time in UNIX and trading volume data in BTC based on exchange's ID.",
	},
	'markets.defi': {
		riskLevel: 'read',
		description:
			'Query top 100 cryptocurrency global decentralized finance (DeFi) data including DeFi market cap, trading volume.',
	},
	'markets.exchangeRates': {
		riskLevel: 'read',
		description: 'Query BTC exchange rates with other currencies.',
	},
	'markets.global': {
		riskLevel: 'read',
		description:
			'Query cryptocurrency global data including active cryptocurrencies, markets, total crypto market cap and etc.',
	},
	'nfts.byContract': {
		riskLevel: 'read',
		description:
			'Query all the NFT data (name, floor price, 24hr volume, ...) based on the NFT collection contract address and respective asset platform.',
	},
	'nfts.get': {
		riskLevel: 'read',
		description:
			'Query all the NFT data (name, floor price, 24hr volume, ...) based on the NFT collection ID.',
	},
	'nfts.list': {
		riskLevel: 'read',
		description:
			'Query all supported NFTs with ID, contract address, name, asset platform ID and symbol on CoinGecko.',
	},
	'onchain.dexes': {
		riskLevel: 'read',
		description:
			'Query all the supported decentralized exchanges (DEXs) based on the provided network on GeckoTerminal.',
	},
	'onchain.getPool': {
		riskLevel: 'read',
		description:
			'Query the specific pool based on the provided network and pool address.',
	},
	'onchain.getPools': {
		riskLevel: 'read',
		description:
			'Query multiple pools based on the provided network and pool addresses.',
	},
	'onchain.getToken': {
		riskLevel: 'read',
		description:
			'Query specific token data based on the provided token contract address on a network.',
	},
	'onchain.getTokens': {
		riskLevel: 'read',
		description:
			'Query multiple tokens data based on the provided token contract addresses on a network.',
	},
	'onchain.networks': {
		riskLevel: 'read',
		description: 'Retrieve a list of all supported networks on GeckoTerminal.',
	},
	'onchain.newNetworkPools': {
		riskLevel: 'read',
		description: 'Query all the latest pools based on the provided network.',
	},
	'onchain.newPools': {
		riskLevel: 'read',
		description:
			'Query all the latest pools across all networks on GeckoTerminal.',
	},
	'onchain.ohlcv': {
		riskLevel: 'read',
		description:
			'Get the OHLCV chart (Open, High, Low, Close, Volume) of a pool based on the provided pool address on a network.',
	},
	'onchain.poolTokenInfo': {
		riskLevel: 'read',
		description:
			'Query pool metadata (base and quote token details, image, socials, websites, description, contract address, etc.) based on a provided pool contract address on a network.',
	},
	'onchain.recentTokenUpdates': {
		riskLevel: 'read',
		description:
			'Query 100 most recently updated tokens info of a specific network or across all networks on GeckoTerminal.',
	},
	'onchain.searchPools': {
		riskLevel: 'read',
		description:
			'Search for pools across all networks by pool address, token name, token symbol, or token contract address.',
	},
	'onchain.tokenInfo': {
		riskLevel: 'read',
		description:
			'Query token metadata (name, symbol, CoinGecko ID, image, socials, websites, description, etc.) based on a provided token contract address on a network.',
	},
	'onchain.tokenPools': {
		riskLevel: 'read',
		description:
			'Query top pools based on the provided token contract address on a network.',
	},
	'onchain.tokenPrices': {
		riskLevel: 'read',
		description:
			'Get token price based on the provided token contract address on a network.',
	},
	'onchain.topDexPools': {
		riskLevel: 'read',
		description:
			'Query all the top pools based on the provided network and decentralized exchange (DEX).',
	},
	'onchain.topNetworkPools': {
		riskLevel: 'read',
		description: 'Query all the top pools based on the provided network.',
	},
	'onchain.trades': {
		riskLevel: 'read',
		description: 'Query the trades based on the provided pool address.',
	},
	'onchain.trendingNetworkPools': {
		riskLevel: 'read',
		description: 'Query the trending pools based on the provided network.',
	},
	'onchain.trendingPools': {
		riskLevel: 'read',
		description:
			'Query all the trending pools across all networks on GeckoTerminal.',
	},
	'platforms.list': {
		riskLevel: 'read',
		description:
			'Query all the supported asset platforms (blockchain networks) on CoinGecko.',
	},
	'platforms.tokenList': {
		riskLevel: 'read',
		description:
			'Get full list of tokens of a blockchain network (asset platform) that is supported by Ethereum token list standard.',
	},
	'prices.currencies': {
		riskLevel: 'read',
		description: 'Query all the supported currencies on CoinGecko.',
	},
	'prices.simple': {
		riskLevel: 'read',
		description:
			'Query the prices of one or more coins by using their unique Coin API IDs, symbols, or names.',
	},
	'prices.tokens': {
		riskLevel: 'read',
		description:
			'Query one or more token prices by using their token contract addresses.',
	},
	'realWorldAssets.get': {
		riskLevel: 'read',
		description:
			'Query all the metadata, market data and tokens of a RWA based on a particular RWA ID.',
	},
	'realWorldAssets.getIssuer': {
		riskLevel: 'read',
		description:
			'Query the market data (market cap, volume, etc.) and tokens of an issuer based on a particular issuer ID.',
	},
	'realWorldAssets.issuers': {
		riskLevel: 'read',
		description: 'Query all the supported RWA issuers on CoinGecko.',
	},
	'realWorldAssets.list': {
		riskLevel: 'read',
		description:
			'Query all the supported real world assets (RWAs) on CoinGecko with RWA ID, name and symbol.',
	},
	'realWorldAssets.markets': {
		riskLevel: 'read',
		description:
			'Query all the supported RWAs with price, market cap, volume and market related data.',
	},
	'search.all': {
		riskLevel: 'read',
		description:
			'Search for coins, categories and markets listed on CoinGecko.',
	},
	'search.trending': {
		riskLevel: 'read',
		description:
			'Query trending search coins, NFTs and categories on CoinGecko in the last 24 hours.',
	},
	'server.ping': {
		riskLevel: 'read',
		description: 'Check whether the CoinGecko API is responding.',
	},
	'treasury.entities': {
		riskLevel: 'read',
		description:
			'Query all the supported entities on CoinGecko with entity ID, name, symbol, country, and FIGI.',
	},
	'treasury.get': {
		riskLevel: 'read',
		description:
			"Query public companies' and governments' cryptocurrency holdings by entity ID.",
	},
	'treasury.holders': {
		riskLevel: 'read',
		description:
			"Query public companies' and governments' cryptocurrency holdings by coin ID.",
	},
	'treasury.holdingChart': {
		riskLevel: 'read',
		description:
			'Query historical cryptocurrency holdings chart of public companies and governments by entity ID and coin ID.',
	},
	'treasury.transactions': {
		riskLevel: 'read',
		description:
			"Query public companies' and governments' cryptocurrency transaction history by entity ID.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof coingeckoEndpointsNested
>;
