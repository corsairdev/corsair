// Generated with endpoints/operation-types.ts from Coinranking's OpenAPI spec:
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
		listBlockchains: op('coins.listBlockchains'),
		getMany: op('coins.getMany'),
		listExchanges: op('coins.listExchanges'),
		listFiatPrices: op('coins.listFiatPrices'),
		getGainsAndLosses: op('coins.getGainsAndLosses'),
		get: op('coins.get'),
		list: op('coins.list'),
		listMarketCapHistory: op('coins.listMarketCapHistory'),
		listMarkets: op('coins.listMarkets'),
		listOhlcv: op('coins.listOhlcv'),
		getPrice: op('coins.getPrice'),
		listPriceHistory: op('coins.listPriceHistory'),
		listRankHistory: op('coins.listRankHistory'),
		listSupplyHistory: op('coins.listSupplyHistory'),
		listSupplyModifiers: op('coins.listSupplyModifiers'),
		listTradingVolumeHistory: op('coins.listTradingVolumeHistory'),
		listTrending: op('coins.listTrending'),
	},
	currencies: {
		list: op('currencies.list'),
	},
	dexs: {
		listCoins: op('dexs.listCoins'),
		get: op('dexs.get'),
		list: op('dexs.list'),
		listProtocols: op('dexs.listProtocols'),
		listMarkets: op('dexs.listMarkets'),
		listNewCoins: op('dexs.listNewCoins'),
	},
	exchanges: {
		listCoins: op('exchanges.listCoins'),
		get: op('exchanges.get'),
		list: op('exchanges.list'),
		listMarkets: op('exchanges.listMarkets'),
		listNewCoins: op('exchanges.listNewCoins'),
	},
	futuresCoins: {
		listExchanges: op('futuresCoins.listExchanges'),
		get: op('futuresCoins.get'),
		list: op('futuresCoins.list'),
		listMarkets: op('futuresCoins.listMarkets'),
		listOhlcv: op('futuresCoins.listOhlcv'),
	},
	futuresExchanges: {
		listCoins: op('futuresExchanges.listCoins'),
		list: op('futuresExchanges.list'),
		listMarkets: op('futuresExchanges.listMarkets'),
	},
	futuresMarkets: {
		get: op('futuresMarkets.get'),
		list: op('futuresMarkets.list'),
	},
	indicators: {
		getAtr: op('indicators.getAtr'),
		getFearAndGreed: op('indicators.getFearAndGreed'),
		getMacd: op('indicators.getMacd'),
		getMovingAverages: op('indicators.getMovingAverages'),
		getRsi: op('indicators.getRsi'),
		getSupertrend: op('indicators.getSupertrend'),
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
		listBitcoinDominanceHistory: op('stats.listBitcoinDominanceHistory'),
		getForCoins: op('stats.getForCoins'),
		get: op('stats.get'),
		listGlobalMarketCaps: op('stats.listGlobalMarketCaps'),
		listGlobalTradingVolumes: op('stats.listGlobalTradingVolumes'),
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
	'coins.listBlockchains': coinrankingSchemaEntry('coins.listBlockchains'),
	'coins.getMany': coinrankingSchemaEntry('coins.getMany'),
	'coins.listExchanges': coinrankingSchemaEntry('coins.listExchanges'),
	'coins.listFiatPrices': coinrankingSchemaEntry('coins.listFiatPrices'),
	'coins.getGainsAndLosses': coinrankingSchemaEntry('coins.getGainsAndLosses'),
	'coins.get': coinrankingSchemaEntry('coins.get'),
	'coins.list': coinrankingSchemaEntry('coins.list'),
	'coins.listMarketCapHistory': coinrankingSchemaEntry(
		'coins.listMarketCapHistory',
	),
	'coins.listMarkets': coinrankingSchemaEntry('coins.listMarkets'),
	'coins.listOhlcv': coinrankingSchemaEntry('coins.listOhlcv'),
	'coins.getPrice': coinrankingSchemaEntry('coins.getPrice'),
	'coins.listPriceHistory': coinrankingSchemaEntry('coins.listPriceHistory'),
	'coins.listRankHistory': coinrankingSchemaEntry('coins.listRankHistory'),
	'coins.listSupplyHistory': coinrankingSchemaEntry('coins.listSupplyHistory'),
	'coins.listSupplyModifiers': coinrankingSchemaEntry(
		'coins.listSupplyModifiers',
	),
	'coins.listTradingVolumeHistory': coinrankingSchemaEntry(
		'coins.listTradingVolumeHistory',
	),
	'coins.listTrending': coinrankingSchemaEntry('coins.listTrending'),
	'currencies.list': coinrankingSchemaEntry('currencies.list'),
	'dexs.listCoins': coinrankingSchemaEntry('dexs.listCoins'),
	'dexs.get': coinrankingSchemaEntry('dexs.get'),
	'dexs.list': coinrankingSchemaEntry('dexs.list'),
	'dexs.listProtocols': coinrankingSchemaEntry('dexs.listProtocols'),
	'dexs.listMarkets': coinrankingSchemaEntry('dexs.listMarkets'),
	'dexs.listNewCoins': coinrankingSchemaEntry('dexs.listNewCoins'),
	'exchanges.listCoins': coinrankingSchemaEntry('exchanges.listCoins'),
	'exchanges.get': coinrankingSchemaEntry('exchanges.get'),
	'exchanges.list': coinrankingSchemaEntry('exchanges.list'),
	'exchanges.listMarkets': coinrankingSchemaEntry('exchanges.listMarkets'),
	'exchanges.listNewCoins': coinrankingSchemaEntry('exchanges.listNewCoins'),
	'futuresCoins.listExchanges': coinrankingSchemaEntry(
		'futuresCoins.listExchanges',
	),
	'futuresCoins.get': coinrankingSchemaEntry('futuresCoins.get'),
	'futuresCoins.list': coinrankingSchemaEntry('futuresCoins.list'),
	'futuresCoins.listMarkets': coinrankingSchemaEntry(
		'futuresCoins.listMarkets',
	),
	'futuresCoins.listOhlcv': coinrankingSchemaEntry('futuresCoins.listOhlcv'),
	'futuresExchanges.listCoins': coinrankingSchemaEntry(
		'futuresExchanges.listCoins',
	),
	'futuresExchanges.list': coinrankingSchemaEntry('futuresExchanges.list'),
	'futuresExchanges.listMarkets': coinrankingSchemaEntry(
		'futuresExchanges.listMarkets',
	),
	'futuresMarkets.get': coinrankingSchemaEntry('futuresMarkets.get'),
	'futuresMarkets.list': coinrankingSchemaEntry('futuresMarkets.list'),
	'indicators.getAtr': coinrankingSchemaEntry('indicators.getAtr'),
	'indicators.getFearAndGreed': coinrankingSchemaEntry(
		'indicators.getFearAndGreed',
	),
	'indicators.getMacd': coinrankingSchemaEntry('indicators.getMacd'),
	'indicators.getMovingAverages': coinrankingSchemaEntry(
		'indicators.getMovingAverages',
	),
	'indicators.getRsi': coinrankingSchemaEntry('indicators.getRsi'),
	'indicators.getSupertrend': coinrankingSchemaEntry(
		'indicators.getSupertrend',
	),
	'mappings.findCoin': coinrankingSchemaEntry('mappings.findCoin'),
	'markets.get': coinrankingSchemaEntry('markets.get'),
	'markets.list': coinrankingSchemaEntry('markets.list'),
	'search.suggest': coinrankingSchemaEntry('search.suggest'),
	'stats.listBitcoinDominanceHistory': coinrankingSchemaEntry(
		'stats.listBitcoinDominanceHistory',
	),
	'stats.getForCoins': coinrankingSchemaEntry('stats.getForCoins'),
	'stats.get': coinrankingSchemaEntry('stats.get'),
	'stats.listGlobalMarketCaps': coinrankingSchemaEntry(
		'stats.listGlobalMarketCaps',
	),
	'stats.listGlobalTradingVolumes': coinrankingSchemaEntry(
		'stats.listGlobalTradingVolumes',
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
	'coins.listBlockchains': {
		riskLevel: 'read',
		description: 'Get Coin Blockchains.',
	},
	'coins.getMany': {
		riskLevel: 'read',
		description: 'Get Bulk Coins Data from Coinranking.',
	},
	'coins.listExchanges': {
		riskLevel: 'read',
		description: 'Get Coin Exchange Listings.',
	},
	'coins.listFiatPrices': {
		riskLevel: 'read',
		description: 'Get Coin Fiat Prices.',
	},
	'coins.getGainsAndLosses': {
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
	'coins.listMarketCapHistory': {
		riskLevel: 'read',
		description: 'Get Coin Market Cap History.',
	},
	'coins.listMarkets': {
		riskLevel: 'read',
		description: 'Get Coin Market Listings.',
	},
	'coins.listOhlcv': {
		riskLevel: 'read',
		description: 'Get Coin OHLCV from Coinranking.',
	},
	'coins.getPrice': {
		riskLevel: 'read',
		description: 'Get Coin Price from Coinranking.',
	},
	'coins.listPriceHistory': {
		riskLevel: 'read',
		description: 'Get Coin Price History.',
	},
	'coins.listRankHistory': {
		riskLevel: 'read',
		description: 'Get Coin Rank History.',
	},
	'coins.listSupplyHistory': {
		riskLevel: 'read',
		description: 'Get Coin Supply History.',
	},
	'coins.listSupplyModifiers': {
		riskLevel: 'read',
		description: 'Get Coin Supply Modifiers.',
	},
	'coins.listTradingVolumeHistory': {
		riskLevel: 'read',
		description: 'Get Coin Trading Volume History.',
	},
	'coins.listTrending': {
		riskLevel: 'read',
		description: 'Get Trending Coins from Coinranking.',
	},
	'currencies.list': {
		riskLevel: 'read',
		description: 'Get Reference Currencies.',
	},
	'dexs.listCoins': {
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
	'dexs.listMarkets': {
		riskLevel: 'read',
		description: 'Get DEX List of Markets.',
	},
	'dexs.listNewCoins': {
		riskLevel: 'read',
		description: 'Get DEX New Coin Listings.',
	},
	'exchanges.listCoins': {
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
	'exchanges.listMarkets': {
		riskLevel: 'read',
		description: 'Get Exchange List of Markets.',
	},
	'exchanges.listNewCoins': {
		riskLevel: 'read',
		description: 'Get Exchange New Coin Listings.',
	},
	'futuresCoins.listExchanges': {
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
	'futuresCoins.listMarkets': {
		riskLevel: 'read',
		description: 'Get Futures Coin Markets.',
	},
	'futuresCoins.listOhlcv': {
		riskLevel: 'read',
		description: 'Get Futures Coin OHLCV.',
	},
	'futuresExchanges.listCoins': {
		riskLevel: 'read',
		description: 'Get Futures Exchange Coins.',
	},
	'futuresExchanges.list': {
		riskLevel: 'read',
		description: 'Get Futures Exchanges.',
	},
	'futuresExchanges.listMarkets': {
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
	'indicators.getAtr': {
		riskLevel: 'read',
		description: 'Get Coin ATR from Coinranking.',
	},
	'indicators.getFearAndGreed': {
		riskLevel: 'read',
		description: 'Get Fear and Greed Index.',
	},
	'indicators.getMacd': {
		riskLevel: 'read',
		description: 'Get Coin MACD from Coinranking.',
	},
	'indicators.getMovingAverages': {
		riskLevel: 'read',
		description: 'Get Coin Moving Averages.',
	},
	'indicators.getRsi': {
		riskLevel: 'read',
		description: 'Get Coin RSI from Coinranking.',
	},
	'indicators.getSupertrend': {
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
	'stats.listBitcoinDominanceHistory': {
		riskLevel: 'read',
		description: 'Get Bitcoin Dominance History.',
	},
	'stats.getForCoins': {
		riskLevel: 'read',
		description: 'Get Stats for Selection of Coins.',
	},
	'stats.get': {
		riskLevel: 'read',
		description: 'Get Global Stats from Coinranking.',
	},
	'stats.listGlobalMarketCaps': {
		riskLevel: 'read',
		description: 'Get Global Market Cap History.',
	},
	'stats.listGlobalTradingVolumes': {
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
