// Generated with endpoints/operation-types.ts from Coinranking's REST reference:
// one entry per operation in coinranking-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { coinrankingSchemaEntry } from './openapi-schema';
import { createCoinrankingOperation as op } from './operations';

export const coinrankingEndpointsNested = {
	assets: {
		list: op('assets.list'),
	},
	blockchains: {
		get: op('blockchains.get'),
		list: op('blockchains.list'),
		lookupContract: op('blockchains.lookupContract'),
	},
	coins: {
		blockchains: op('coins.blockchains'),
		bulk: op('coins.bulk'),
		exchanges: op('coins.exchanges'),
		fiatPrices: op('coins.fiatPrices'),
		gainsAndLosses: op('coins.gainsAndLosses'),
		get: op('coins.get'),
		list: op('coins.list'),
		marketCapHistory: op('coins.marketCapHistory'),
		markets: op('coins.markets'),
		ohlcv: op('coins.ohlcv'),
		price: op('coins.price'),
		priceHistory: op('coins.priceHistory'),
		rankHistory: op('coins.rankHistory'),
		supplyHistory: op('coins.supplyHistory'),
		supplyModifiers: op('coins.supplyModifiers'),
		tradingVolumeHistory: op('coins.tradingVolumeHistory'),
		trending: op('coins.trending'),
	},
	currencies: {
		list: op('currencies.list'),
	},
	dexs: {
		coins: op('dexs.coins'),
		get: op('dexs.get'),
		list: op('dexs.list'),
		listProtocols: op('dexs.listProtocols'),
		markets: op('dexs.markets'),
		newCoins: op('dexs.newCoins'),
	},
	exchanges: {
		coins: op('exchanges.coins'),
		get: op('exchanges.get'),
		list: op('exchanges.list'),
		markets: op('exchanges.markets'),
		newCoins: op('exchanges.newCoins'),
	},
	futuresCoins: {
		exchanges: op('futuresCoins.exchanges'),
		get: op('futuresCoins.get'),
		list: op('futuresCoins.list'),
		markets: op('futuresCoins.markets'),
		ohlcv: op('futuresCoins.ohlcv'),
	},
	futuresExchanges: {
		coins: op('futuresExchanges.coins'),
		list: op('futuresExchanges.list'),
		markets: op('futuresExchanges.markets'),
	},
	futuresMarkets: {
		get: op('futuresMarkets.get'),
		list: op('futuresMarkets.list'),
	},
	indicators: {
		atr: op('indicators.atr'),
		fearAndGreed: op('indicators.fearAndGreed'),
		macd: op('indicators.macd'),
		movingAverages: op('indicators.movingAverages'),
		rsi: op('indicators.rsi'),
		supertrend: op('indicators.supertrend'),
	},
	mappings: {
		findCoin: op('mappings.findCoin'),
	},
	markets: {
		get: op('markets.get'),
		list: op('markets.list'),
	},
	search: {
		suggest: op('search.suggest'),
	},
	stats: {
		bitcoinDominanceHistory: op('stats.bitcoinDominanceHistory'),
		forCoins: op('stats.forCoins'),
		get: op('stats.get'),
		globalMarketCaps: op('stats.globalMarketCaps'),
		globalTradingVolumes: op('stats.globalTradingVolumes'),
	},
	tags: {
		get: op('tags.get'),
		list: op('tags.list'),
	},
} as const;

export const coinrankingEndpointSchemas = {
	'assets.list': coinrankingSchemaEntry('assets.list'),
	'blockchains.get': coinrankingSchemaEntry('blockchains.get'),
	'blockchains.list': coinrankingSchemaEntry('blockchains.list'),
	'blockchains.lookupContract': coinrankingSchemaEntry(
		'blockchains.lookupContract',
	),
	'coins.blockchains': coinrankingSchemaEntry('coins.blockchains'),
	'coins.bulk': coinrankingSchemaEntry('coins.bulk'),
	'coins.exchanges': coinrankingSchemaEntry('coins.exchanges'),
	'coins.fiatPrices': coinrankingSchemaEntry('coins.fiatPrices'),
	'coins.gainsAndLosses': coinrankingSchemaEntry('coins.gainsAndLosses'),
	'coins.get': coinrankingSchemaEntry('coins.get'),
	'coins.list': coinrankingSchemaEntry('coins.list'),
	'coins.marketCapHistory': coinrankingSchemaEntry('coins.marketCapHistory'),
	'coins.markets': coinrankingSchemaEntry('coins.markets'),
	'coins.ohlcv': coinrankingSchemaEntry('coins.ohlcv'),
	'coins.price': coinrankingSchemaEntry('coins.price'),
	'coins.priceHistory': coinrankingSchemaEntry('coins.priceHistory'),
	'coins.rankHistory': coinrankingSchemaEntry('coins.rankHistory'),
	'coins.supplyHistory': coinrankingSchemaEntry('coins.supplyHistory'),
	'coins.supplyModifiers': coinrankingSchemaEntry('coins.supplyModifiers'),
	'coins.tradingVolumeHistory': coinrankingSchemaEntry(
		'coins.tradingVolumeHistory',
	),
	'coins.trending': coinrankingSchemaEntry('coins.trending'),
	'currencies.list': coinrankingSchemaEntry('currencies.list'),
	'dexs.coins': coinrankingSchemaEntry('dexs.coins'),
	'dexs.get': coinrankingSchemaEntry('dexs.get'),
	'dexs.list': coinrankingSchemaEntry('dexs.list'),
	'dexs.listProtocols': coinrankingSchemaEntry('dexs.listProtocols'),
	'dexs.markets': coinrankingSchemaEntry('dexs.markets'),
	'dexs.newCoins': coinrankingSchemaEntry('dexs.newCoins'),
	'exchanges.coins': coinrankingSchemaEntry('exchanges.coins'),
	'exchanges.get': coinrankingSchemaEntry('exchanges.get'),
	'exchanges.list': coinrankingSchemaEntry('exchanges.list'),
	'exchanges.markets': coinrankingSchemaEntry('exchanges.markets'),
	'exchanges.newCoins': coinrankingSchemaEntry('exchanges.newCoins'),
	'futuresCoins.exchanges': coinrankingSchemaEntry('futuresCoins.exchanges'),
	'futuresCoins.get': coinrankingSchemaEntry('futuresCoins.get'),
	'futuresCoins.list': coinrankingSchemaEntry('futuresCoins.list'),
	'futuresCoins.markets': coinrankingSchemaEntry('futuresCoins.markets'),
	'futuresCoins.ohlcv': coinrankingSchemaEntry('futuresCoins.ohlcv'),
	'futuresExchanges.coins': coinrankingSchemaEntry('futuresExchanges.coins'),
	'futuresExchanges.list': coinrankingSchemaEntry('futuresExchanges.list'),
	'futuresExchanges.markets': coinrankingSchemaEntry(
		'futuresExchanges.markets',
	),
	'futuresMarkets.get': coinrankingSchemaEntry('futuresMarkets.get'),
	'futuresMarkets.list': coinrankingSchemaEntry('futuresMarkets.list'),
	'indicators.atr': coinrankingSchemaEntry('indicators.atr'),
	'indicators.fearAndGreed': coinrankingSchemaEntry('indicators.fearAndGreed'),
	'indicators.macd': coinrankingSchemaEntry('indicators.macd'),
	'indicators.movingAverages': coinrankingSchemaEntry(
		'indicators.movingAverages',
	),
	'indicators.rsi': coinrankingSchemaEntry('indicators.rsi'),
	'indicators.supertrend': coinrankingSchemaEntry('indicators.supertrend'),
	'mappings.findCoin': coinrankingSchemaEntry('mappings.findCoin'),
	'markets.get': coinrankingSchemaEntry('markets.get'),
	'markets.list': coinrankingSchemaEntry('markets.list'),
	'search.suggest': coinrankingSchemaEntry('search.suggest'),
	'stats.bitcoinDominanceHistory': coinrankingSchemaEntry(
		'stats.bitcoinDominanceHistory',
	),
	'stats.forCoins': coinrankingSchemaEntry('stats.forCoins'),
	'stats.get': coinrankingSchemaEntry('stats.get'),
	'stats.globalMarketCaps': coinrankingSchemaEntry('stats.globalMarketCaps'),
	'stats.globalTradingVolumes': coinrankingSchemaEntry(
		'stats.globalTradingVolumes',
	),
	'tags.get': coinrankingSchemaEntry('tags.get'),
	'tags.list': coinrankingSchemaEntry('tags.list'),
} satisfies RequiredPluginEndpointSchemas<typeof coinrankingEndpointsNested>;

export const coinrankingEndpointMeta = {
	'assets.list': {
		riskLevel: 'read',
		description: 'Get List of Assets from Coinranking.',
	},
	'blockchains.get': {
		riskLevel: 'read',
		description: 'Get Blockchain Details.',
	},
	'blockchains.list': {
		riskLevel: 'read',
		description: 'Get Blockchains from Coinranking.',
	},
	'blockchains.lookupContract': {
		riskLevel: 'read',
		description: 'Get Blockchain Contract Address Lookup.',
	},
	'coins.blockchains': {
		riskLevel: 'read',
		description: 'Get Coin Blockchains.',
	},
	'coins.bulk': {
		riskLevel: 'read',
		description: 'Get Bulk Coins Data from Coinranking.',
	},
	'coins.exchanges': {
		riskLevel: 'read',
		description: 'Get Coin Exchange Listings.',
	},
	'coins.fiatPrices': {
		riskLevel: 'read',
		description: 'Get Coin Fiat Prices.',
	},
	'coins.gainsAndLosses': {
		riskLevel: 'read',
		description: 'Get Coin Gains and Losses.',
	},
	'coins.get': {
		riskLevel: 'read',
		description: 'Get Coin Details from Coinranking.',
	},
	'coins.list': {
		riskLevel: 'read',
		description: 'Get List of Coins from Coinranking.',
	},
	'coins.marketCapHistory': {
		riskLevel: 'read',
		description: 'Get Coin Market Cap History.',
	},
	'coins.markets': {
		riskLevel: 'read',
		description: 'Get Coin Market Listings.',
	},
	'coins.ohlcv': {
		riskLevel: 'read',
		description: 'Get Coin OHLCV from Coinranking.',
	},
	'coins.price': {
		riskLevel: 'read',
		description: 'Get Coin Price from Coinranking.',
	},
	'coins.priceHistory': {
		riskLevel: 'read',
		description: 'Get Coin Price History.',
	},
	'coins.rankHistory': {
		riskLevel: 'read',
		description: 'Get Coin Rank History.',
	},
	'coins.supplyHistory': {
		riskLevel: 'read',
		description: 'Get Coin Supply History.',
	},
	'coins.supplyModifiers': {
		riskLevel: 'read',
		description: 'Get Coin Supply Modifiers.',
	},
	'coins.tradingVolumeHistory': {
		riskLevel: 'read',
		description: 'Get Coin Trading Volume History.',
	},
	'coins.trending': {
		riskLevel: 'read',
		description: 'Get Trending Coins from Coinranking.',
	},
	'currencies.list': {
		riskLevel: 'read',
		description: 'Get Reference Currencies.',
	},
	'dexs.coins': {
		riskLevel: 'read',
		description: 'Get DEX Coin Listings.',
	},
	'dexs.get': {
		riskLevel: 'read',
		description: 'Get DEX Details from Coinranking.',
	},
	'dexs.list': {
		riskLevel: 'read',
		description: 'Get DEXs from Coinranking.',
	},
	'dexs.listProtocols': {
		riskLevel: 'read',
		description: 'Get DEX Protocols from Coinranking.',
	},
	'dexs.markets': {
		riskLevel: 'read',
		description: 'Get DEX List of Markets.',
	},
	'dexs.newCoins': {
		riskLevel: 'read',
		description: 'Get DEX New Coin Listings.',
	},
	'exchanges.coins': {
		riskLevel: 'read',
		description: 'Get Exchange Coin Listings.',
	},
	'exchanges.get': {
		riskLevel: 'read',
		description: 'Get Exchange Details.',
	},
	'exchanges.list': {
		riskLevel: 'read',
		description: 'Get Exchanges from Coinranking.',
	},
	'exchanges.markets': {
		riskLevel: 'read',
		description: 'Get Exchange List of Markets.',
	},
	'exchanges.newCoins': {
		riskLevel: 'read',
		description: 'Get Exchange New Coin Listings.',
	},
	'futuresCoins.exchanges': {
		riskLevel: 'read',
		description: 'Get Futures Coin Exchanges.',
	},
	'futuresCoins.get': {
		riskLevel: 'read',
		description: 'Get Futures Coin Details.',
	},
	'futuresCoins.list': {
		riskLevel: 'read',
		description: 'Get Futures Coins from Coinranking.',
	},
	'futuresCoins.markets': {
		riskLevel: 'read',
		description: 'Get Futures Coin Markets.',
	},
	'futuresCoins.ohlcv': {
		riskLevel: 'read',
		description: 'Get Futures Coin OHLCV.',
	},
	'futuresExchanges.coins': {
		riskLevel: 'read',
		description: 'Get Futures Exchange Coins.',
	},
	'futuresExchanges.list': {
		riskLevel: 'read',
		description: 'Get Futures Exchanges.',
	},
	'futuresExchanges.markets': {
		riskLevel: 'read',
		description: 'Get Futures Exchange Markets.',
	},
	'futuresMarkets.get': {
		riskLevel: 'read',
		description: 'Get Futures Market Details.',
	},
	'futuresMarkets.list': {
		riskLevel: 'read',
		description: 'Get Futures Markets from Coinranking.',
	},
	'indicators.atr': {
		riskLevel: 'read',
		description: 'Get Coin ATR from Coinranking.',
	},
	'indicators.fearAndGreed': {
		riskLevel: 'read',
		description: 'Get Fear and Greed Index.',
	},
	'indicators.macd': {
		riskLevel: 'read',
		description: 'Get Coin MACD from Coinranking.',
	},
	'indicators.movingAverages': {
		riskLevel: 'read',
		description: 'Get Coin Moving Averages.',
	},
	'indicators.rsi': {
		riskLevel: 'read',
		description: 'Get Coin RSI from Coinranking.',
	},
	'indicators.supertrend': {
		riskLevel: 'read',
		description: 'Get Coin Supertrend from Coinranking.',
	},
	'mappings.findCoin': {
		riskLevel: 'read',
		description: 'Get Coin by External Provider ID.',
	},
	'markets.get': {
		riskLevel: 'read',
		description: 'Get Market Details from Coinranking.',
	},
	'markets.list': {
		riskLevel: 'read',
		description: 'Get Markets from Coinranking.',
	},
	'search.suggest': {
		riskLevel: 'read',
		description: 'Get Search Suggestions.',
	},
	'stats.bitcoinDominanceHistory': {
		riskLevel: 'read',
		description: 'Get Bitcoin Dominance History.',
	},
	'stats.forCoins': {
		riskLevel: 'read',
		description: 'Get Stats for Selection of Coins.',
	},
	'stats.get': {
		riskLevel: 'read',
		description: 'Get Global Stats from Coinranking.',
	},
	'stats.globalMarketCaps': {
		riskLevel: 'read',
		description: 'Get Global Market Cap History.',
	},
	'stats.globalTradingVolumes': {
		riskLevel: 'read',
		description: 'Get Global Trading Volume History.',
	},
	'tags.get': {
		riskLevel: 'read',
		description: 'Get Tag Details from Coinranking.',
	},
	'tags.list': {
		riskLevel: 'read',
		description: 'Get Tags from Coinranking.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof coinrankingEndpointsNested
>;
