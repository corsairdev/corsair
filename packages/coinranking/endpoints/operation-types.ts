// Generated from Coinranking's OpenAPI spec (https://coinranking.com/api/documentation/export/full.md,
// fetched 2026-12-08); coinranking-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type CoinrankingJsonValue =
	| null
	| boolean
	| number
	| string
	| CoinrankingJsonValue[]
	| { [key: string]: CoinrankingJsonValue | undefined };

export const COINRANKING_OPERATION_IDS = [
	'assets.list',
	'blockchains.get',
	'blockchains.list',
	'blockchains.lookupContract',
	'coins.listBlockchains',
	'coins.getMany',
	'coins.listExchanges',
	'coins.listFiatPrices',
	'coins.getGainsAndLosses',
	'coins.get',
	'coins.list',
	'coins.listMarketCapHistory',
	'coins.listMarkets',
	'coins.listOhlcv',
	'coins.getPrice',
	'coins.listPriceHistory',
	'coins.listRankHistory',
	'coins.listSupplyHistory',
	'coins.listSupplyModifiers',
	'coins.listTradingVolumeHistory',
	'coins.listTrending',
	'currencies.list',
	'dexs.listCoins',
	'dexs.get',
	'dexs.list',
	'dexs.listProtocols',
	'dexs.listMarkets',
	'dexs.listNewCoins',
	'exchanges.listCoins',
	'exchanges.get',
	'exchanges.list',
	'exchanges.listMarkets',
	'exchanges.listNewCoins',
	'futuresCoins.listExchanges',
	'futuresCoins.get',
	'futuresCoins.list',
	'futuresCoins.listMarkets',
	'futuresCoins.listOhlcv',
	'futuresExchanges.listCoins',
	'futuresExchanges.list',
	'futuresExchanges.listMarkets',
	'futuresMarkets.get',
	'futuresMarkets.list',
	'indicators.getAtr',
	'indicators.getFearAndGreed',
	'indicators.getMacd',
	'indicators.getMovingAverages',
	'indicators.getRsi',
	'indicators.getSupertrend',
	'mappings.findCoin',
	'markets.get',
	'markets.list',
	'search.suggest',
	'stats.listBitcoinDominanceHistory',
	'stats.getForCoins',
	'stats.get',
	'stats.listGlobalMarketCaps',
	'stats.listGlobalTradingVolumes',
	'tags.get',
	'tags.list',
] as const;

export type CoinrankingOperationId = (typeof COINRANKING_OPERATION_IDS)[number];

export type CoinrankingPagination = {
	limit?: number | null;
	hasNextPage?: boolean | null;
	hasPreviousPage?: boolean | null;
	nextCursor?: string | null;
	previousCursor?: string | null;
};

export type CoinrankingOperationInputs = {
	'assets.list': {
		/** Asset types to include. By default, all asset types are selected. The response always includes every asset-type array; arrays that were not requested are returned empty. Allowed values: fiat wrapped staked commodities indices stocks */
		types?: Array<string>;
		/** UUID of the currency in which all prices, market caps, volumes, sparklines, and all-time-high prices are calculated. Defaults to US Dollar, but you can use any supported reference currency. You can find UUIDs in the dedicated reference currency endpoint. Default value: yhjMzLPhuIDl */
		referenceCurrencyUuid?: string;
		/** Limit used for pagination. It applies separately to every selected asset-type array. For example, a limit of 10 can return up to 10 fiat currencies and 10 stocks in the same response. The maximum is 100 for Free and 5000 for all paid plans, including previews where available. Default value: 50… */
		limit?: number;
		/** Cursor for pagination. Use the nextCursor value from the previous response to get the next grouped page, or previousCursor to navigate back. One cursor advances every selected asset-type array. Use it with the same types and limit values as the request that created it. See Pagination for more… */
		cursor?: string;
	};
	'blockchains.get': {
		name: string;
	};
	'blockchains.list': Record<string, never>;
	'blockchains.lookupContract': {
		blockchain: string;
		address: string;
	};
	'coins.listBlockchains': {
		uuid: string;
		/** Limit. Used for pagination. Default value: 50 Size range: 0-100 */
		limit?: number;
		/** Cursor for pagination. Use the nextCursor value from the previous response to get the next page of results, or the previousCursor value to navigate back to the previous page. See Pagination for more information. */
		cursor?: string;
	};
	'coins.getMany': Record<string, never>;
	'coins.listExchanges': {
		uuid: string;
		/** UUID of coin (either fiat or crypto), in which all the prices are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default value: yhjMzLPhuIDl */
		referenceCurrencyUuid?: string;
		/** Limit. Used for pagination. The maximum amount of results you can fetch in one request is 100 for Free and 5000 for all paid plans, including previews where available. Default value: 50 Size range: 0-5000 */
		limit?: number;
		/** Index to order by. Default is 24h volume. Default value: 24hVolume Allowed values: 24hVolume price */
		orderBy?: '24hVolume' | 'price';
		/** Order in ascending or descending order Default value: desc Allowed values: desc asc */
		orderDirection?: 'desc' | 'asc';
		/** Value to search for within results, i.e. exchange names */
		search?: string;
		/** Cursor for pagination. Use the nextCursor value from the previous response to get the next page of results, or the previousCursor value to navigate back to the previous page. See Pagination for more information. */
		cursor?: string;
	};
	'coins.listFiatPrices': {
		uuid: string;
	};
	'coins.getGainsAndLosses': {
		uuid: string;
		/** UUID of coin (either fiat or crypto), in which all the prices are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default value: yhjMzLPhuIDl */
		referenceCurrencyUuid?: string;
		/** Time interval for the gains and losses calculation Default value: day Allowed values: day week month */
		interval?: 'day' | 'week' | 'month';
		/** Number of gains and losses entries to return Default value: 50 Maximum value: 100 */
		limit?: number;
	};
	'coins.get': {
		uuid: string;
		/** UUID of coin (either fiat or crypto), in which all the prices are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default value: yhjMzLPhuIDl */
		referenceCurrencyUuid?: string;
		/** Time period where the change and sparkline are based on The maximum timePeriod is 1y for Free and 5y for all paid plans. This endpoint supports up to five years of data. These limits apply to both preview and production requests. Default value: 24h Allowed values: 1h 3h 12h 24h 7d 30d 3m 1y 3y 5y */
		timePeriod?:
			| '1h'
			| '3h'
			| '12h'
			| '24h'
			| '7d'
			| '30d'
			| '3m'
			| '1y'
			| '3y'
			| '5y';
	};
	'coins.list': {
		/** UUID of coin (either fiat or crypto), in which all the prices are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default value: yhjMzLPhuIDl */
		referenceCurrencyUuid?: string;
		/** By setting the timePeriod the change percentage and sparkline in the response will be calculated accordingly. The maximum timePeriod is 1y for Free and 5y for all paid plans. This endpoint supports up to five years of data. These limits apply to both preview and production requests. Default… */
		timePeriod?:
			| '1h'
			| '3h'
			| '12h'
			| '24h'
			| '7d'
			| '30d'
			| '3m'
			| '1y'
			| '3y'
			| '5y';
		/** Symbols to filter the list on. Do note that symbols are not unique. Should you need a specific coin, then you should use the UUIDs filter. */
		symbols?: Array<string>;
		/** Contract Addresses to filter the list on. These are the addresses currencies get on their respective blockchains. Smart Contract Addresses are a common name for addresses on blockchains, but some chains might call them AssetID, Token Address or something else. We use the term Contract Address to… */
		contractAddresses?: Array<string>;
		/** Blockchains to filter the list on. With this filter you can for example fetch only coins that are minted on the Ethereum blockchain. You can filter on multiple blockchains at once. */
		blockchains?: Array<string>;
		/** UUIDs to filter the list on. If you know the UUIDs of the coins you want to fetch, you can use this filter to get the specific coins. */
		uuids?: Array<string>;
		/** CoinGecko IDs to filter the list on. Useful if you already work with CoinGecko IDs and want to fetch the matching coins. The same ID is returned per coin as coinGeckoId. IDs without a match are ignored. */
		coinGeckoIds?: Array<string>;
		/** CoinMarketCap IDs to filter the list on. Useful if you already work with CoinMarketCap IDs and want to fetch the matching coins. The same ID is returned per coin as coinMarketCapId. IDs without a match are ignored. */
		coinMarketCapIds?: Array<string>;
		/** We separate coins into three tiers. With this parameter you can filter coins on the tiers you need. Read more about our tiers in our ranking methodology. By default, only tier 1 and 2 coins are returned. To retrieve all coins, pass all tiers explicitly: tiers[]=1&tiers[]=2&tiers[]=3. Tier 3… */
		tiers?: Array<1 | 2 | 3>;
		/** Tags to filter the list on. Allowed values: defi stablecoin nft dex exchange staking dao meme privacy metaverse gaming wrapped layer-1 layer-2 fan-token football-club web3 social */
		tags?: Array<string>;
		/** Index to order by. All sortings excluding listedAt still take our different tiers of coins into account, read more about it in our ranking methodology. Default value: marketCap Allowed values: price marketCap 24hVolume change listedAt */
		orderBy?: 'price' | 'marketCap' | '24hVolume' | 'change' | 'listedAt';
		/** Applies direction to the orderBy query, which can be in ascending or descending order. Default value: desc Allowed values: desc asc */
		orderDirection?: 'desc' | 'asc';
		/** Limit. Used for pagination. The maximum amount of results you can fetch in one request is 100 for Free and 5000 for all paid plans, including previews where available. Default value: 50 Size range: 0-5000 */
		limit?: number;
		/** Cursor for pagination. Use the nextCursor value from the previous response to get the next page of results, or the previousCursor value to navigate back to the previous page. See Pagination for more information. */
		cursor?: string;
	};
	'coins.listMarketCapHistory': {
		uuid: string;
		/** The interval determines the time period over which each market cap item is determined. Default value: day Allowed values: hour day week month */
		interval?: 'hour' | 'day' | 'week' | 'month';
		/** Limit. Limit the amount of time periods for which the marketCaps are retrieved. For example, when interval=hour and limit is 10, data will be returned for the last 10 hours. The maximum amount of results you can fetch in one request is 100 for Free and 5000 for all paid plans, including previews… */
		limit?: number;
	};
	'coins.listMarkets': {
		uuid: string;
		/** UUID of coin (either fiat or crypto), the price of the reference currency is used to calculate the volume. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint UUID of coin… */
		referenceCurrencyUuid?: string;
		/** Limit. Used for pagination. The maximum amount of results you can fetch in one request is 100 for Free and 5000 for all paid plans, including previews where available. Default value: 50 Size range: 0-5000 */
		limit?: number;
		/** Index to sort on. Default is 24h volume. Default value: 24hVolume Allowed values: 24hVolume price */
		orderBy?: '24hVolume' | 'price';
		/** Order in ascending or descending order Default value: desc Allowed values: desc asc */
		orderDirection?: 'desc' | 'asc';
		/** Value to search for within results, e.g. exchange names, currency names, or currency symbols */
		search?: string;
		/** Cursor for pagination. Use the nextCursor value from the previous response to get the next page of results, or the previousCursor value to navigate back to the previous page. See Pagination for more information. */
		cursor?: string;
	};
	'coins.listOhlcv': {
		uuid: string;
		/** The interval determines the time period over which each OHLC item is determined. Default value: day Allowed values: minute 5minutes hour 8hours day week month */
		interval?:
			| 'minute'
			| '5minutes'
			| 'hour'
			| '8hours'
			| 'day'
			| 'week'
			| 'month';
		/** Limit. Limit the amount of time periods for which the OHLCV data is retrieved. For example, when interval=hour and limit is 10, data will be returned for the last 10 hours. Production access requires the Growth plan or higher. Free previews are limited to 100 results per response. All other… */
		limit?: number;
		/** Start of the historical window as a Unix timestamp in seconds. Supplying from switches the endpoint into historical window mode: instead of the latest limit candles, it returns candles for the requested time range. from is snapped down to the start of its interval, so the bucket containing from… */
		from?: number;
		/** End of the historical window as a Unix timestamp in seconds. The window is half-open: candles are returned for every interval bucket that starts before to. Unlike from, to is not snapped, so if it falls mid-interval the bucket it lands in is still returned (effectively rounding to up to the next… */
		to?: number;
		/** UUID of coin (either fiat or crypto), in which all the prices are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Note: When using a reference currency, the… */
		referenceCurrencyUuid?: string;
	};
	'coins.getPrice': {
		uuid: string;
		/** UUID of coin (either fiat or crypto), in which all the prices are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default value: yhjMzLPhuIDl */
		referenceCurrencyUuid?: string;
		/** The timestamp parameter accepts an epoch timestamp in seconds. This timestamp is used to find the nearest available price point, selecting the data's granularity based on the age of the request: Minute-level data for timestamps within the last 24 hours. Hourly data for timestamps older than 24… */
		timestamp?: number;
	};
	'coins.listPriceHistory': {
		uuid: string;
		/** Timeperiod where the change and history are based on The maximum timePeriod is 1y for Free, 5y for Basic, and all for Startup and higher plans. These historical windows apply to both preview and production requests. Default value: 24h Allowed values: 1h 3h 12h 24h 7d 30d 3m 1y 3y 5y all */
		timePeriod?:
			| '1h'
			| '3h'
			| '12h'
			| '24h'
			| '7d'
			| '30d'
			| '3m'
			| '1y'
			| '3y'
			| '5y'
			| 'all';
		/** UUID of coin (either fiat or crypto), the price of the reference currency is used to calculate the volume. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default… */
		referenceCurrencyUuid?: string;
	};
	'coins.listRankHistory': {
		uuid: string;
		/** The interval determines the time period over which each rank item is determined. Default value: day Allowed values: hour day week month */
		interval?: 'hour' | 'day' | 'week' | 'month';
		/** Limit. Limit the amount of time periods for which the ranks are retrieved. For example, when interval=hour and limit is 10, data will be returned for the last 10 hours. Free is limited to 100 results per response. Basic, Startup, Growth, and Professional can receive up to 5000 results per… */
		limit?: number;
	};
	'coins.listSupplyHistory': {
		uuid: string;
		/** The interval determines the time period over which each supply item is determined. Default value: day Allowed values: hour day week month */
		interval?: 'hour' | 'day' | 'week' | 'month';
		/** Limit. Limit the amount of time periods for which the supplies are retrieved. For example, when interval=hour and limit is 10, data will be returned for the last 10 hours. The maximum amount of results you can fetch in one request is 100 for Free and 5000 for all paid plans, including previews… */
		limit?: number;
	};
	'coins.listSupplyModifiers': {
		uuid: string;
		/** Limit. Used for pagination Default value: 50 Size range: 0-100 */
		limit?: number;
		/** Offset. Used for pagination Default value: 0 */
		offset?: number;
		/** Order of the modifiers can be either when they were added (createdAt) or by amount Default value: createdAt Allowed values: amount createdAt */
		orderBy?: 'amount' | 'createdAt';
		/** Applies direction to the orderBy query, which can be in ascending or descending order. Default value: desc Allowed values: desc asc */
		orderDirection?: 'desc' | 'asc';
	};
	'coins.listTradingVolumeHistory': {
		uuid: string;
		/** UUID of the reference currency (fiat or crypto) in which volumes are expressed. You can find UUIDs in our coin endpoints or the reference currencies endpoint. Default value: yhjMzLPhuIDl (US Dollar) */
		referenceCurrencyUuid?: string;
		/** The interval determines the time period over which each volume item is aggregated. Default value: day Allowed values: hour day week month */
		interval?: 'hour' | 'day' | 'week' | 'month';
		/** Maximum number of history entries to return. For example, when interval=day and limit=30, data is returned for the last 30 days. Free is limited to 100 results per response. All other plans can receive up to 5000 results per response, including previews. Default value: 50 Size range: 1-5000 */
		limit?: number;
	};
	'coins.listTrending': {
		/** UUID of coin (either fiat or crypto), in which all the prices are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default value: yhjMzLPhuIDl */
		referenceCurrencyUuid?: string;
		/** By setting the timePeriod the change percentage and sparkline in the response will be calculated accordingly. The maximum timePeriod is 1y for Free and 5y for all paid plans. This endpoint supports up to five years of data. These limits apply to both preview and production requests. Default… */
		timePeriod?:
			| '1h'
			| '3h'
			| '12h'
			| '24h'
			| '7d'
			| '30d'
			| '3m'
			| '1y'
			| '3y'
			| '5y';
		/** We separate coins into three tiers. With this parameter you can filter coins on the tiers you need. Read more about our tiers in our ranking methodology. Allowed values: 1 2 3 */
		tiers?: Array<1 | 2 | 3>;
		/** Limit. Used for pagination. The maximum amount of results you can fetch in one request is 100 for Free and 5000 for all paid plans, including previews where available. Default value: 50 Size range: 1-5000 */
		limit?: number;
		/** Offset. Used for pagination. Default value: 0 */
		offset?: number;
	};
	'currencies.list': {
		/** Limit. Used for pagination. The maximum amount of results you can fetch in one request is 100 for Free and 5000 for all paid plans, including previews where available. Default value: 20 Size range: 0-5000 */
		limit?: number;
		/** A currency is one of six types: coin (e.g. Bitcoin, Ethereum, etc.), fiat (US Dollar, Euro, Yen, etc.), denominator (e.g. Satoshi), commodities (e.g. Gold, Silver, etc.), indices (e.g. S&P 500, NASDAQ, etc.), or stocks (e.g. Tesla, Apple, etc.). Filter the response by providing one or more… */
		types?: Array<string>;
		/** Filter the results by searching for currency names or symbols. */
		search?: string;
		/** Cursor for pagination. Use the nextCursor value from the previous response to get the next page of results, or the previousCursor value to navigate back to the previous page. See Pagination for more information. */
		cursor?: string;
	};
	'dexs.listCoins': {
		uuid: string;
		/** UUID of coin (either fiat or crypto), the price of the reference currency is used to calculate the volume. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default… */
		referenceCurrencyUuid?: string;
		/** Limit. Used for pagination. The maximum amount of results you can fetch in one request is 100 for Free and 5000 for all paid plans, including previews where available. Default value: 50 Size range: 0-5000 */
		limit?: number;
		/** Index to sort on. Default is 24h volume Default value: 24hVolume Allowed values: 24hVolume price numberOfMarkets */
		orderBy?: '24hVolume' | 'price' | 'numberOfMarkets';
		/** order in ascending or descending order Default value: desc Allowed values: asc desc */
		orderDirection?: 'asc' | 'desc';
		/** Cursor for pagination. Use the nextCursor value from the previous response to get the next page of results, or the previousCursor value to navigate back to the previous page. See Pagination for more information. */
		cursor?: string;
	};
	'dexs.get': {
		uuid: string;
		/** UUID of coin (either fiat or crypto), in which all the prices are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default value: yhjMzLPhuIDl */
		referenceCurrencyUuid?: string;
	};
	'dexs.list': {
		/** UUID of coin (either fiat or crypto), in which all the prices are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default value: yhjMzLPhuIDl */
		referenceCurrencyUuid?: string;
		/** Limit. Used for pagination. Only usable when no filters are applied. The maximum amount of results you can fetch in one request is 100 for Free and 5000 for all paid plans, including previews where available. Default value: 50 Size range: 0-5000 */
		limit?: number;
		/** Offset. Used for pagination. Default value: 0 */
		offset?: number;
		/** Order by either 24h volume, number of markets or latest ticker. Ordering can only be done when no filters are applied. Default value: 24hVolume Allowed values: 24hVolume numberOfMarkets lastTickerCreatedAt */
		orderBy?: '24hVolume' | 'numberOfMarkets' | 'lastTickerCreatedAt';
		/** Applies direction to the orderBy query, which can be in ascending or descending order. Only usable when no filters are applied. Default value: desc Allowed values: desc asc */
		orderDirection?: 'desc' | 'asc';
		/** DEX Exchange UUIDs to filter the exchanges on. */
		uuids?: Array<string>;
		/** Value to search for within results, e.g. exchange names. */
		search?: string;
		/** Filter exchanges by supported countries using ISO 3166-1 alpha-2 country codes. Returns only exchanges that support trading in at least one of the specified countries. See the country codes reference for a full list of supported codes. */
		countries?: Array<string>;
		/** Filter exchanges by fiat currencies they support for trading pairs, using each currency's UUID. Returns only exchanges that support at least one of the specified fiat currencies. You can find fiat currency UUIDs in the reference currencies endpoint using ?types[]=fiat. Single value example:… */
		fiatCurrencyUuids?: Array<string>;
	};
	'dexs.listProtocols': {
		/** UUID of coin (either fiat or crypto), in which all the prices are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default value: yhjMzLPhuIDl */
		referenceCurrencyUuid?: string;
		/** Limit. Used for pagination. Only usable when no filters are applied. The maximum amount of results you can fetch in one request is 100 for Free and 5000 for all paid plans, including previews where available. Default value: 50 Size range: 0-5000 */
		limit?: number;
		/** Offset. Used for pagination. Default value: 0 */
		offset?: number;
		/** Order by either 24h volume, number of markets or latest ticker. Ordering can only be done when no filters are applied. Default value: 24hVolume Allowed values: 24hVolume numberOfMarkets lastTickerCreatedAt */
		orderBy?: '24hVolume' | 'numberOfMarkets' | 'lastTickerCreatedAt';
		/** Applies direction to the orderBy query, which can be in ascending or descending order. Only usable when no filters are applied. Default value: desc Allowed values: desc asc */
		orderDirection?: 'desc' | 'asc';
		/** DEX Protocol UUIDs to filter the protocols on. */
		uuids?: Array<string>;
		/** Value to search for within results, e.g. protocol names. */
		search?: string;
		/** Filter DEX protocols by supported countries using ISO 3166-1 alpha-2 country codes. Returns only protocols that support trading in at least one of the specified countries. See the country codes reference for a full list of supported codes. */
		countries?: Array<string>;
		/** Filter DEX protocols by fiat currencies they support for trading pairs, using each currency's UUID. Returns only protocols that support at least one of the specified fiat currencies. You can find fiat currency UUIDs in the reference currencies endpoint using ?types[]=fiat. Single value example:… */
		fiatCurrencyUuids?: Array<string>;
	};
	'dexs.listMarkets': {
		uuid: string;
		/** UUID of coin (either fiat or crypto), the price of the reference currency is used to calculate the volume. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default… */
		referenceCurrencyUuid?: string;
		/** Limit. Used for pagination. The maximum amount of results you can fetch in one request is 100 for Free and 5000 for all paid plans, including previews where available. Default value: 50 Size range: 0-5000 */
		limit?: number;
		/** Offset. Used for pagination Default value: 0 */
		offset?: number;
		/** Index to sort on. Default is 24h volume. Default value: 24hVolume Allowed values: 24hVolume price */
		orderBy?: '24hVolume' | 'price';
		/** Order in ascending or descending order Default value: desc Allowed values: desc asc */
		orderDirection?: 'desc' | 'asc';
		/** Value to search for within results, e.g. exchange names, currency names, or currency symbols */
		search?: string;
	};
	'dexs.listNewCoins': {
		uuid: string;
		/** UUID of coin (either fiat or crypto), in which all the market caps are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default value: yhjMzLPhuIDl */
		referenceCurrencyUuid?: string;
		/** Limit. Used for pagination. The maximum amount of results you can fetch in one request is 100 for Free and 5000 for all paid plans, including previews where available. Default value: 50 Size range: 0-5000 */
		limit?: number;
		/** Offset. Used for pagination Default value: 0 */
		offset?: number;
	};
	'exchanges.listCoins': {
		uuid: string;
		/** UUID of coin (either fiat or crypto), the price of the reference currency is used to calculate the volume. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default… */
		referenceCurrencyUuid?: string;
		/** Limit. Used for pagination. The maximum amount of results you can fetch in one request is 100 for Free and 5000 for all paid plans, including previews where available. Default value: 50 Size range: 0-5000 */
		limit?: number;
		/** Index to sort on. Default is 24h volume Default value: 24hVolume Allowed values: 24hVolume price numberOfMarkets */
		orderBy?: '24hVolume' | 'price' | 'numberOfMarkets';
		/** order in ascending or descending order Default value: desc Allowed values: asc desc */
		orderDirection?: 'asc' | 'desc';
		/** Filter the results by searching for coin names or symbols. */
		search?: string;
		/** Cursor for pagination. Use the nextCursor value from the previous response to get the next page of results, or the previousCursor value to navigate back to the previous page. See Pagination for more information. */
		cursor?: string;
	};
	'exchanges.get': {
		uuid: string;
		/** UUID of coin (either fiat or crypto), in which all the prices are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default value: yhjMzLPhuIDl */
		referenceCurrencyUuid?: string;
	};
	'exchanges.list': {
		/** UUID of coin (either fiat or crypto), in which all the prices are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default value: yhjMzLPhuIDl */
		referenceCurrencyUuid?: string;
		/** Limit. Used for pagination. Only usable when no filters are applied. Free is limited to 100 results per response. All paid plans can receive up to 5000 results per response, including previews. Default value: 50 Size range: 0-5000 */
		limit?: number;
		/** Order by either 24h volume, number of markets or latest ticker. Ordering can only be done when no filters are applied. Default value: 24hVolume Allowed values: 24hVolume numberOfMarkets lastTickerCreatedAt */
		orderBy?: '24hVolume' | 'numberOfMarkets' | 'lastTickerCreatedAt';
		/** Applies direction to the orderBy query, which can be in ascending or descending order. Only usable when no filters are applied. Default value: desc Allowed values: desc asc */
		orderDirection?: 'desc' | 'asc';
		/** Exchange UUIDs to filter the exchanges on. */
		uuids?: Array<string>;
		/** Value to search for within results, e.g. exchange names. */
		search?: string;
		/** Cursor for pagination. Use the nextCursor value from the previous response to get the next page of results, or the previousCursor value to navigate back to the previous page. See Pagination for more information. */
		cursor?: string;
		/** Filter exchanges by supported countries using ISO 3166-1 alpha-2 country codes. Returns only exchanges that support trading in at least one of the specified countries. See the country codes reference for a full list of supported codes. */
		countries?: Array<string>;
		/** Filter exchanges by fiat currencies they support for trading pairs, using each currency's UUID. Returns only exchanges that support at least one of the specified fiat currencies. You can find fiat currency UUIDs in the reference currencies endpoint using ?types[]=fiat. Single value example:… */
		fiatCurrencyUuids?: Array<string>;
	};
	'exchanges.listMarkets': {
		uuid: string;
		/** UUID of coin (either fiat or crypto), the price of the reference currency is used to calculate the volume. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default… */
		referenceCurrencyUuid?: string;
		/** Limit. Used for pagination. The maximum amount of results you can fetch in one request is 100 for Free and 5000 for all paid plans, including previews where available. Default value: 50 Size range: 0-5000 */
		limit?: number;
		/** Index to sort on. Default is 24h volume. Default value: 24hVolume Allowed values: 24hVolume price */
		orderBy?: '24hVolume' | 'price';
		/** Order in ascending or descending order Default value: desc Allowed values: desc asc */
		orderDirection?: 'desc' | 'asc';
		/** Value to search for within results, e.g. exchange names, currency names, or currency symbols */
		search?: string;
		/** Cursor for pagination. Use the nextCursor value from the previous response to get the next page of results, or the previousCursor value to navigate back to the previous page. See Pagination for more information. */
		cursor?: string;
	};
	'exchanges.listNewCoins': {
		uuid: string;
		/** UUID of coin (either fiat or crypto), in which all the market caps are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default value: yhjMzLPhuIDl */
		referenceCurrencyUuid?: string;
		/** Limit. Used for pagination. The maximum amount of results you can fetch in one request is 100 for Free and 5000 for all paid plans, including previews where available. Default value: 50 Size range: 0-5000 */
		limit?: number;
		/** Offset. Used for pagination Default value: 0 */
		offset?: number;
	};
	'futuresCoins.listExchanges': {
		uuid: string;
		/** UUID of coin (either fiat or crypto), in which all prices, volume, and open interest values are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint. Default… */
		referenceCurrencyUuid?: string;
		/** UUIDs to filter the list on. If you know the UUIDs of the exchanges you want to fetch, you can use this filter to get specific exchanges. */
		uuids?: Array<string>;
		/** Filter exchanges by name prefix. */
		search?: string;
		/** Index to order the list by. Default value: openInterest Allowed values: openInterest 24hVolume numberOfMarkets numberOfCoins lastTickerCreatedAt */
		orderBy?:
			| 'openInterest'
			| '24hVolume'
			| 'numberOfMarkets'
			| 'numberOfCoins'
			| 'lastTickerCreatedAt';
		/** Applies direction to the orderBy query. Default value: desc Allowed values: desc asc */
		orderDirection?: 'desc' | 'asc';
		/** Limit. Used for pagination. The maximum amount of results you can fetch in one request is 100 for Free and 5000 for all paid plans, including previews where available. Default value: 50 Size range: 0-5000 */
		limit?: number;
		/** Cursor for pagination. Use the nextCursor value from the previous response to get the next page of results, or the previousCursor value to navigate back to the previous page. See Pagination for more information. */
		cursor?: string;
	};
	'futuresCoins.get': {
		uuid: string;
		/** UUID of coin (either fiat or crypto), in which all prices, volume, and open interest values are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint. Default… */
		referenceCurrencyUuid?: string;
	};
	'futuresCoins.list': {
		/** UUID of coin (either fiat or crypto), in which all prices, volume, and open interest values are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default… */
		referenceCurrencyUuid?: string;
		/** UUIDs to filter the list on. If you know the UUIDs of the coins you want to fetch, you can use this filter to get specific coins. */
		uuids?: Array<string>;
		/** Symbols to filter the list on. Note that symbols are not unique. Should you need a specific coin, use the UUIDs filter instead. */
		symbols?: Array<string>;
		/** Filter coins by name or symbol prefix. */
		search?: string;
		/** Index to order the list by. Default value: openInterest Allowed values: openInterest 24hVolume price fundingRate */
		orderBy?: 'openInterest' | '24hVolume' | 'price' | 'fundingRate';
		/** Applies direction to the orderBy query. Default value: desc Allowed values: desc asc */
		orderDirection?: 'desc' | 'asc';
		/** Limit. Used for pagination. The maximum amount of results you can fetch in one request is 100 for Free and 5000 for all paid plans, including previews where available. Default value: 50 Size range: 0-5000 */
		limit?: number;
		/** Cursor for pagination. Use the nextCursor value from the previous response to get the next page of results, or the previousCursor value to navigate back to the previous page. See Pagination for more information. */
		cursor?: string;
	};
	'futuresCoins.listMarkets': {
		uuid: string;
		/** UUID of coin (either fiat or crypto), in which all prices, volume, and open interest values are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint. Default… */
		referenceCurrencyUuid?: string;
		/** Filter markets by exchange name, base currency name or symbol. */
		search?: string;
		/** Index to order the list by. Default value: openInterest Allowed values: openInterest 24hVolume price lastTickerCreatedAt */
		orderBy?: 'openInterest' | '24hVolume' | 'price' | 'lastTickerCreatedAt';
		/** Applies direction to the orderBy query. Default value: desc Allowed values: desc asc */
		orderDirection?: 'desc' | 'asc';
		/** Limit. Used for pagination. The maximum amount of results you can fetch in one request is 100 for Free and 5000 for all paid plans, including previews where available. Default value: 50 Size range: 0-5000 */
		limit?: number;
		/** Cursor for pagination. Use the nextCursor value from the previous response to get the next page of results, or the previousCursor value to navigate back to the previous page. See Pagination for more information. */
		cursor?: string;
	};
	'futuresCoins.listOhlcv': {
		uuid: string;
		/** UUID of coin (either fiat or crypto), in which all prices, volume, and open interest values are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint. Default… */
		referenceCurrencyUuid?: string;
		/** The time interval for each OHLCV candle. Default value: day Allowed values: minute hour day */
		interval?: 'minute' | 'hour' | 'day';
		/** Limit. Used for pagination. The maximum amount of results you can fetch in one request is 100 for Free and 5000 for all paid plans, including previews where available. Default value: 50 Size range: 0-5000 */
		limit?: number;
		/** Offset. Used for pagination. Default value: 0 */
		offset?: number;
	};
	'futuresExchanges.listCoins': {
		uuid: string;
		/** UUID of coin (either fiat or crypto), in which all prices, volume, and open interest values are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint. Default… */
		referenceCurrencyUuid?: string;
		/** Filter coins by name or symbol prefix. */
		search?: string;
		/** Index to order the list by. Default value: openInterest Allowed values: openInterest 24hVolume price fundingRate */
		orderBy?: 'openInterest' | '24hVolume' | 'price' | 'fundingRate';
		/** Applies direction to the orderBy query. Default value: desc Allowed values: desc asc */
		orderDirection?: 'desc' | 'asc';
		/** Limit. Used for pagination. The maximum amount of results you can fetch in one request is 100 for Free and 5000 for all paid plans, including previews where available. Default value: 50 Size range: 0-5000 */
		limit?: number;
		/** Cursor for pagination. Use the nextCursor value from the previous response to get the next page of results, or the previousCursor value to navigate back to the previous page. See Pagination for more information. */
		cursor?: string;
	};
	'futuresExchanges.list': {
		/** UUID of coin (either fiat or crypto), in which all prices, volume, and open interest values are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint. Default… */
		referenceCurrencyUuid?: string;
		/** UUIDs to filter the list on. If you know which exchanges you want, use this filter to return only those entries. */
		uuids?: Array<string>;
		/** Filter exchanges by name prefix. */
		search?: string;
		/** Index to order the list by. Default value: openInterest Allowed values: openInterest 24hVolume numberOfMarkets numberOfCoins lastTickerCreatedAt */
		orderBy?:
			| 'openInterest'
			| '24hVolume'
			| 'numberOfMarkets'
			| 'numberOfCoins'
			| 'lastTickerCreatedAt';
		/** Applies direction to the orderBy query. Default value: desc Allowed values: desc asc */
		orderDirection?: 'desc' | 'asc';
		/** Limit. Used for pagination. Free is limited to 100 results per response. All paid plans can receive up to 5000 results per response, including previews. Default value: 50 Size range: 0-5000 */
		limit?: number;
		/** Cursor for pagination. Use the nextCursor value from the previous response to get the next page of results, or the previousCursor value to navigate back to the previous page. See Pagination for more information. */
		cursor?: string;
	};
	'futuresExchanges.listMarkets': {
		uuid: string;
		/** UUID of coin (either fiat or crypto), in which all prices, volume, and open interest values are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint. Default… */
		referenceCurrencyUuid?: string;
		/** Filter markets by base currency name, base currency symbol, quote currency name, or quote currency symbol. */
		search?: string;
		/** Index to order the list by. Default value: openInterest Allowed values: openInterest 24hVolume price lastTickerCreatedAt */
		orderBy?: 'openInterest' | '24hVolume' | 'price' | 'lastTickerCreatedAt';
		/** Applies direction to the orderBy query. Default value: desc Allowed values: desc asc */
		orderDirection?: 'desc' | 'asc';
		/** Limit. Used for pagination. The maximum amount of results you can fetch in one request is 100 for Free and 5000 for all paid plans, including previews where available. Default value: 50 Size range: 0-5000 */
		limit?: number;
		/** Cursor for pagination. Use the nextCursor value from the previous response to get the next page of results, or the previousCursor value to navigate back to the previous page. See Pagination for more information. */
		cursor?: string;
	};
	'futuresMarkets.get': {
		uuid: string;
		/** UUID of coin (either fiat or crypto), in which all prices, volume, and open interest values are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint. Default… */
		referenceCurrencyUuid?: string;
	};
	'futuresMarkets.list': {
		/** UUID of coin (either fiat or crypto), in which all prices, volume, and open interest values are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint. Default… */
		referenceCurrencyUuid?: string;
		/** Filter markets by exchange name, base currency name, base currency symbol, quote currency name, or quote currency symbol. */
		search?: string;
		/** Index to order the list by. Default value: openInterest Allowed values: openInterest 24hVolume price */
		orderBy?: 'openInterest' | '24hVolume' | 'price';
		/** Applies direction to the orderBy query. Default value: desc Allowed values: desc asc */
		orderDirection?: 'desc' | 'asc';
		/** Limit. Used for pagination. The maximum amount of results you can fetch in one request is 100 for Free and 5000 for all paid plans, including previews where available. Default value: 50 Size range: 0-5000 */
		limit?: number;
		/** Cursor for pagination. Use the nextCursor value from the previous response to get the next page of results, or the previousCursor value to navigate back to the previous page. See Pagination for more information. */
		cursor?: string;
	};
	'indicators.getAtr': {
		uuid: string;
		/** The time period for which the ATR data is returned. The number of data points and the default interval are determined by the time period. Default value: 24h Allowed values: 1h 3h 12h 24h 7d 30d 3m 1y 3y 5y 10y all */
		timePeriod?:
			| '1h'
			| '3h'
			| '12h'
			| '24h'
			| '7d'
			| '30d'
			| '3m'
			| '1y'
			| '3y'
			| '5y'
			| '10y'
			| 'all';
		/** The interval determines the granularity of each data point, and therefore what one ATR period means. If not provided, a default interval is used based on the selected timePeriod. Only certain intervals are available per timePeriod — see the table below. timePeriod Available intervals (default in… */
		interval?: string;
		/** UUID of coin (either fiat or crypto), in whose terms the price is measured before the ATR is calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint The returned… */
		referenceCurrencyUuid?: string;
	};
	'indicators.getFearAndGreed': {
		/** The time period for which the Fear and Greed Index data is returned. The number of data points and the default interval are determined by the time period. Every time period up to all is available. Your plan’s historical window applies to both preview and production requests. Default value: 24h… */
		timePeriod?:
			| '24h'
			| '7d'
			| '30d'
			| '3m'
			| '1y'
			| '3y'
			| '5y'
			| '10y'
			| 'all';
		/** The interval determines the granularity of each data point. If not provided, a default interval is used based on the selected timePeriod. Only certain intervals are available per timePeriod — see the table below. timePeriod Available intervals (default in bold) 24h hour 7d hour, day 30d hour,… */
		interval?: string;
	};
	'indicators.getMacd': {
		uuid: string;
		/** The time period for which the MACD data is returned. The number of data points and the default interval are determined by the time period. Default value: 24h Allowed values: 1h 3h 12h 24h 7d 30d 3m 1y 3y 5y 10y all */
		timePeriod?:
			| '1h'
			| '3h'
			| '12h'
			| '24h'
			| '7d'
			| '30d'
			| '3m'
			| '1y'
			| '3y'
			| '5y'
			| '10y'
			| 'all';
		/** The interval determines the granularity of each data point, and therefore what one MACD length means. If not provided, a default interval is used based on the selected timePeriod. Only certain intervals are available per timePeriod — see the table below. timePeriod Available intervals (default… */
		interval?: string;
		/** UUID of coin (either fiat or crypto), in whose terms the price is measured before the MACD is calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint All three… */
		referenceCurrencyUuid?: string;
	};
	'indicators.getMovingAverages': {
		uuid: string;
		/** The time period for which the moving average data is returned. The number of data points and the default interval are determined by the time period. Growth and higher plans can use every time period up to all. Preview requests follow your plan’s historical window: Free is limited to one year,… */
		timePeriod?:
			| '1h'
			| '3h'
			| '12h'
			| '24h'
			| '7d'
			| '30d'
			| '3m'
			| '1y'
			| '3y'
			| '5y'
			| '10y'
			| 'all';
		/** The interval determines the granularity of each data point. If not provided, a default interval is used based on the selected timePeriod. Only certain intervals are available per timePeriod — see the table below. timePeriod Available intervals (default in bold) 1h minute, 5minutes 3h minute,… */
		interval?: string;
		/** UUID of coin (either fiat or crypto), in which all the moving average values are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default value: yhjMzLPhuIDl */
		referenceCurrencyUuid?: string;
	};
	'indicators.getRsi': {
		uuid: string;
		/** The time period for which the RSI data is returned. The number of data points and the default interval are determined by the time period. Default value: 24h Allowed values: 1h 3h 12h 24h 7d 30d 3m 1y 3y 5y 10y all */
		timePeriod?:
			| '1h'
			| '3h'
			| '12h'
			| '24h'
			| '7d'
			| '30d'
			| '3m'
			| '1y'
			| '3y'
			| '5y'
			| '10y'
			| 'all';
		/** The interval determines the granularity of each data point, and therefore what one RSI period means. If not provided, a default interval is used based on the selected timePeriod. Only certain intervals are available per timePeriod — see the table below. timePeriod Available intervals (default in… */
		interval?: string;
		/** UUID of coin (either fiat or crypto), in whose terms the price is measured before the RSI is calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint The RSI itself… */
		referenceCurrencyUuid?: string;
	};
	'indicators.getSupertrend': {
		uuid: string;
		/** The time period for which the Supertrend data is returned. The number of data points and the default interval are determined by the time period. Default value: 24h Allowed values: 1h 3h 12h 24h 7d 30d 3m 1y 3y 5y 10y all */
		timePeriod?:
			| '1h'
			| '3h'
			| '12h'
			| '24h'
			| '7d'
			| '30d'
			| '3m'
			| '1y'
			| '3y'
			| '5y'
			| '10y'
			| 'all';
		/** The interval determines the granularity of each data point, and therefore what one Supertrend period means. If not provided, a default interval is used based on the selected timePeriod. Only certain intervals are available per timePeriod — see the table below. timePeriod Available intervals… */
		interval?: string;
		/** UUID of coin (either fiat or crypto), in whose terms the price is measured before the Supertrend is calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint The… */
		referenceCurrencyUuid?: string;
	};
	'mappings.findCoin': {
		provider: string;
		providerId: string;
		/** UUID of coin (either fiat or crypto), in which all the prices are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default value: yhjMzLPhuIDl */
		referenceCurrencyUuid?: string;
		/** Time period where the change and sparkline are based on The maximum timePeriod is 1y for Free and 5y for all paid plans. This endpoint supports up to five years of data. These limits apply to both preview and production requests. Default value: 24h Allowed values: 1h 3h 12h 24h 7d 30d 3m 1y 3y 5y */
		timePeriod?:
			| '1h'
			| '3h'
			| '12h'
			| '24h'
			| '7d'
			| '30d'
			| '3m'
			| '1y'
			| '3y'
			| '5y';
	};
	'markets.get': {
		uuid: string;
		/** UUID of coin (either fiat or crypto), the price of the reference currency is used to calculate the volume. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default… */
		referenceCurrencyUuid?: string;
	};
	'markets.list': {
		/** UUID of coin (either fiat or crypto), in which all the prices are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default value: yhjMzLPhuIDl */
		referenceCurrencyUuid?: string;
		/** Limit. Used for pagination. Only usable when no filters are applied Default value: 50 Size range: 0-5000 */
		limit?: number;
		/** Sort by either 24h volume or price. Only usable when no filters are applied Default value: 24hVolume Allowed values: 24hVolume price */
		orderBy?: '24hVolume' | 'price';
		/** Sort in ascending or descending order. Only usable when no filters are applied. Default value: desc Allowed values: desc asc */
		orderDirection?: 'desc' | 'asc';
		/** Filter the results by searching for coin names, symbols or exchange names. */
		search?: string;
		/** Cursor for pagination. Use the nextCursor value from the previous response to get the next page of results, or the previousCursor value to navigate back to the previous page. See Pagination for more information. */
		cursor?: string;
	};
	'search.suggest': {
		/** Value to search on. Can be a part of a name or symbol, or a complete smart contract address. */
		query?: string;
		/** Suggestion buckets to search. Defaults to all buckets. You can provide a single value, repeated array values, or comma-separated values. The response includes every bucket; buckets that were not requested are returned as empty arrays. Allowed values: coins exchanges markets fiat categories… */
		types?: Array<string>;
		/** UUID of coin (either fiat or crypto), in which all the prices are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default value: yhjMzLPhuIDl */
		referenceCurrencyUuid?: string;
	};
	'stats.listBitcoinDominanceHistory': {
		/** UUID of coin (either fiat or crypto), in which all the market caps are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default value: yhjMzLPhuIDl */
		referenceCurrencyUuid?: string;
		/** Timeperiod where the percentage and marketCap are based on The maximum timePeriod is 1y for Free, 5y for Basic, and all for Startup and higher plans. These historical windows apply to both preview and production requests. Default value: 24h Allowed values: 1h 3h 12h 24h 7d 30d 3m 1y 3y 5y all */
		timePeriod?:
			| '1h'
			| '3h'
			| '12h'
			| '24h'
			| '7d'
			| '30d'
			| '3m'
			| '1y'
			| '3y'
			| '5y'
			| 'all';
	};
	'stats.getForCoins': {
		/** UUID of coin (either fiat or crypto), in which all the prices are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default value: yhjMzLPhuIDl */
		referenceCurrencyUuid?: string;
		/** Negative changes, positive changes and the change in market cap are influenced by the time period. The maximum timePeriod is 1y for Free and 5y for all paid plans. This endpoint supports up to five years of data. These limits apply to both preview and production requests. Default value: 24h… */
		timePeriod?:
			| '1h'
			| '3h'
			| '12h'
			| '24h'
			| '7d'
			| '30d'
			| '3m'
			| '1y'
			| '3y'
			| '5y';
		/** UUIDs to filter the list on. If you know the UUIDs of the coins you want to fetch, you can use this filter to get the specific coins. Uuids does not work in combination with tag. If you use both filters, the tag filter takes precedence. */
		uuids?: Array<string>;
		/** Filter the list by a tag slug such as defi, stablecoin, or nft. When supplied, the tag takes precedence over the UUID filter. */
		tag?: string;
	};
	'stats.get': {
		/** UUID of coin (either fiat or crypto), in which all the prices are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default value: yhjMzLPhuIDl */
		referenceCurrencyUuid?: string;
	};
	'stats.listGlobalMarketCaps': {
		/** UUID of coin (either fiat or crypto), in which all the market caps are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default value: yhjMzLPhuIDl */
		referenceCurrencyUuid?: string;
		/** Timeperiod where the marketCap are based on The maximum timePeriod is 1y for Free, 5y for Basic, and all for Startup, Growth, and Professional. These historical windows apply to both preview and production requests. Default value: 24h Allowed values: 1h 3h 12h 24h 7d 30d 3m 1y 3y 5y all */
		timePeriod?:
			| '1h'
			| '3h'
			| '12h'
			| '24h'
			| '7d'
			| '30d'
			| '3m'
			| '1y'
			| '3y'
			| '5y'
			| 'all';
	};
	'stats.listGlobalTradingVolumes': {
		/** UUID of coin (either fiat or crypto), in which all the trading volumes are calculated. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient dedicated reference currency endpoint Default value: yhjMzLPhuIDl */
		referenceCurrencyUuid?: string;
		/** The interval determines the time period over which each trading volume item is calculated. day: the total volume traded in a single day week: the total volume traded over a week month: the total volume traded over an entire month Default value: day Allowed values: day week month */
		interval?: 'day' | 'week' | 'month';
		/** Limit. Limit the amount of time periods for which the intervalVolume are retrieved. For example, when interval=day and limit is 10, data will be returned for the last 10 days. The maximum amount of results you can fetch in one request is 100 for Free and 1000 for all paid plans, including… */
		limit?: number;
		/** Cursor for pagination. Use the nextCursor value from the previous response to get the next page of results, or the previousCursor value to navigate back to the previous page. See Pagination for more information. */
		cursor?: string;
	};
	'tags.get': {
		slug: string;
		/** UUID of coin (either fiat or crypto), the price of the reference currency is used in all the values that represent a price, e.g. 24hVolume and marketCap. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient… */
		referenceCurrencyUuid?: string;
		/** Time period where the change and sparkline are based on The maximum timePeriod is 1y for Free and 5y for all paid plans. This endpoint supports up to five years of data. These limits apply to both preview and production requests. Default value: 24h Allowed values: 1h 3h 12h 24h 7d 30d 3m 1y 3y 5y */
		timePeriod?:
			| '1h'
			| '3h'
			| '12h'
			| '24h'
			| '7d'
			| '30d'
			| '3m'
			| '1y'
			| '3y'
			| '5y';
	};
	'tags.list': {
		/** UUID of coin (either fiat or crypto), the price of the reference currency is used in all the values that represent a price, e.g. 24hVolume and marketCap. Defaults to US Dollar, but you can use any coin. You can find UUIDs for reference currencies in any coin endpoint, including a convenient… */
		referenceCurrencyUuid?: string;
		/** Time period where the change and sparkline are based on The maximum timePeriod is 1y for Free and 5y for all paid plans. This endpoint supports up to five years of data. These limits apply to both preview and production requests. Default value: 24h Allowed values: 1h 3h 12h 24h 7d 30d 3m 1y 3y 5y */
		timePeriod?:
			| '1h'
			| '3h'
			| '12h'
			| '24h'
			| '7d'
			| '30d'
			| '3m'
			| '1y'
			| '3y'
			| '5y';
		/** Filter tags by type. Use this to get only categories or only ecosystems. Allowed values: category ecosystem */
		type?: 'category' | 'ecosystem';
		/** Limit. Used for pagination. The maximum amount of results you can fetch in one request is 100 for Free and 5000 for all paid plans, including previews where available. Default value: 50 */
		limit?: number;
		/** Cursor for pagination. Use the nextCursor value from the previous response to get the next page of results, or the previousCursor value to navigate back to the previous page. See Pagination for more information. */
		cursor?: string;
	};
};

export type CoinrankingOperationOutputs = {
	'assets.list': {
		status?: string | null;
		data?: {
			fiat?: Array<{
				uuid?: string | null;
				symbol?: string | null;
				name?: string | null;
				type?: string | null;
				color?: string | null;
				iconUrl?: string | null;
				marketCap?: string | null;
				price?: string | null;
				listedAt?: number | null;
				change?: string | null;
				sparkline?: Array<string | null> | null;
				allTimeHigh?: {
					price?: string | null;
					timestamp?: number | null;
				} | null;
				'24hVolume'?: string | null;
				coinrankingUrl?: string | null;
			}> | null;
			wrapped?: Array<{
				uuid?: string | null;
				symbol?: string | null;
				name?: string | null;
				type?: string | null;
				color?: string | null;
				iconUrl?: string | null;
				marketCap?: string | null;
				price?: string | null;
				listedAt?: number | null;
				change?: string | null;
				sparkline?: Array<string | null> | null;
				allTimeHigh?: {
					price?: string | null;
					timestamp?: number | null;
				} | null;
				'24hVolume'?: string | null;
				coinrankingUrl?: string | null;
			}> | null;
			staked?: Array<{
				uuid?: string | null;
				symbol?: string | null;
				name?: string | null;
				type?: string | null;
				color?: string | null;
				iconUrl?: string | null;
				marketCap?: string | null;
				price?: string | null;
				listedAt?: number | null;
				change?: string | null;
				sparkline?: Array<string | null> | null;
				allTimeHigh?: {
					price?: string | null;
					timestamp?: number | null;
				} | null;
				'24hVolume'?: string | null;
				coinrankingUrl?: string | null;
			}> | null;
			commodities?: Array<{
				uuid?: string | null;
				symbol?: string | null;
				name?: string | null;
				type?: string | null;
				color?: string | null;
				iconUrl?: string | null;
				marketCap?: string | null;
				price?: string | null;
				listedAt?: number | null;
				change?: string | null;
				sparkline?: Array<string | null> | null;
				allTimeHigh?: {
					price?: string | null;
					timestamp?: number | null;
				} | null;
				'24hVolume'?: string | null;
				coinrankingUrl?: string | null;
			}> | null;
			indices?: Array<{
				uuid?: string | null;
				symbol?: string | null;
				name?: string | null;
				type?: string | null;
				color?: string | null;
				iconUrl?: string | null;
				marketCap?: string | null;
				price?: string | null;
				listedAt?: number | null;
				change?: string | null;
				sparkline?: Array<string | null> | null;
				allTimeHigh?: {
					price?: string | null;
					timestamp?: number | null;
				} | null;
				'24hVolume'?: string | null;
				coinrankingUrl?: string | null;
			}> | null;
			stocks?: Array<{
				uuid?: string | null;
				symbol?: string | null;
				name?: string | null;
				type?: string | null;
				color?: string | null;
				iconUrl?: string | null;
				marketCap?: string | null;
				price?: string | null;
				listedAt?: number | null;
				change?: string | null;
				sparkline?: Array<string | null> | null;
				allTimeHigh?: {
					price?: string | null;
					timestamp?: number | null;
				} | null;
				'24hVolume'?: string | null;
				coinrankingUrl?: string | null;
			}> | null;
		} | null;
		pagination?: CoinrankingPagination | null;
	};
	'blockchains.get': {
		status?: string | null;
		data?: {
			blockchain?: {
				name?: string | null;
				totalCoins?: number | null;
			} | null;
		} | null;
	};
	'blockchains.list': {
		status?: string | null;
		data?: {
			blockchains?: Array<string> | null;
		} | null;
	};
	'blockchains.lookupContract': {
		status?: string | null;
		data?: {
			coin?: {
				uuid?: string | null;
				name?: string | null;
				symbol?: string | null;
				contractAddresses?: Array<string> | null;
				coinrankingUrl?: string | null;
			} | null;
		} | null;
	};
	'coins.listBlockchains': {
		status?: string | null;
		data?: {
			total?: number | null;
			issuanceBlockchains?: Array<{
				name?: string | null;
				referenceName?: string | null;
				reference?: string | null;
				blockExplorerUrl?: string | null;
				migratedToReference?: string | null;
				migrationDate?: number | null;
			}> | null;
		} | null;
		pagination?: CoinrankingPagination | null;
	};
	'coins.getMany': Array<{
		uuid?: string | null;
		updatedAt?: number | null;
		symbol?: string | null;
		name?: string | null;
		iconUrl?: string | null;
		links?: Array<{
			name?: string | null;
			url?: string | null;
			type?: string | null;
		}> | null;
		color?: string | null;
		listedAt?: number | null;
		tags?: Array<string> | null;
		maxSupply?: string | null;
		issuanceBlockchains?: Array<{
			name?: string | null;
			reference?: CoinrankingJsonValue | null;
		}> | null;
		price?: string | null;
		marketCap?: string | null;
		fullyDilutedMarketCap?: string | null;
		volume?: string | null;
		price1hAgo?: string | null;
		price3hAgo?: string | null;
		price12hAgo?: string | null;
		price24hAgo?: string | null;
		price7dAgo?: string | null;
		price30dAgo?: string | null;
		price3mAgo?: string | null;
		price1yAgo?: string | null;
		price3yAgo?: string | null;
		price5yAgo?: string | null;
		sparkline1h?: Array<string> | null;
		sparkline3h?: Array<string> | null;
		sparkline12h?: Array<string> | null;
		sparkline24h?: Array<string> | null;
		sparkline7d?: Array<string> | null;
		sparkline30d?: Array<string> | null;
		sparkline3m?: Array<string> | null;
		sparkline1y?: Array<string> | null;
		sparkline3y?: Array<string> | null;
		sparkline5y?: Array<string> | null;
		allTimeHighPrice?: number | null;
		allTimeHighDate?: number | null;
		tier?: number | null;
		circulatingSupply?: string | null;
		totalSupply?: string | null;
		marketCapRank?: number | null;
		fullyDilutedMarketCapRank?: number | null;
		volumeRank?: number | null;
		change1hRank?: number | null;
		change3hRank?: number | null;
		change12hRank?: number | null;
		change24hRank?: number | null;
		change7dRank?: number | null;
		change30dRank?: number | null;
		change3mRank?: number | null;
		change1yRank?: number | null;
		change3yRank?: number | null;
		change5yRank?: number | null;
		numberOfExchanges?: number | null;
		numberOfMarkets?: number | null;
		coinGeckoId?: string | null;
		coinMarketCapId?: string | null;
	}>;
	'coins.listExchanges': {
		status?: string | null;
		data?: {
			stats?: {
				'24hVolume'?: string | null;
				total?: number | null;
			} | null;
			exchanges?: Array<{
				uuid?: string | null;
				name?: string | null;
				iconUrl?: string | null;
				verified?: boolean | null;
				recommended?: boolean | null;
				numberOfMarkets?: number | null;
				coinrankingUrl?: string | null;
				btcPrice?: string | null;
				exchangeType?: string | null;
				'24hVolume'?: string | null;
				price?: string | null;
			}> | null;
		} | null;
		pagination?: CoinrankingPagination | null;
	};
	'coins.listFiatPrices': {
		status?: string | null;
		data?: {
			prices?: Array<{
				referenceCurrencyUuid?: string | null;
				referenceCurrencySymbol?: string | null;
				referenceCurrencyName?: string | null;
				referenceCurrencyIconUrl?: string | null;
				price?: string | null;
			}> | null;
		} | null;
	};
	'coins.getGainsAndLosses': {
		status?: string | null;
		/** One entry per interval, oldest first. The live API returns this list directly under data, with numeric values; the published reference shows a gainsAndLosses object with string values. */
		data?: Array<{
			timestamp?: number | null;
			/** Percentage change over the interval. */
			change?: number | null;
			open?: number | null;
			close?: number | null;
			/** True for the current, unfinished interval. */
			partial?: boolean | null;
		}> | null;
	};
	'coins.get': {
		status?: string | null;
		data?: {
			coin?: {
				uuid?: string | null;
				symbol?: string | null;
				name?: string | null;
				description?: string | null;
				color?: string | null;
				iconUrl?: string | null;
				websiteUrl?: string | null;
				links?: Array<{
					name?: string | null;
					url?: string | null;
					type?: string | null;
				}> | null;
				supply?: {
					confirmed?: boolean | null;
					supplyAt?: number | null;
					circulating?: string | null;
					total?: string | null;
					max?: string | null;
				} | null;
				'24hVolume'?: string | null;
				marketCap?: string | null;
				fullyDilutedMarketCap?: string | null;
				price?: string | null;
				btcPrice?: string | null;
				priceAt?: number | null;
				change?: string | null;
				rank?: number | null;
				numberOfMarkets?: number | null;
				numberOfExchanges?: number | null;
				sparkline?: Array<string> | null;
				allTimeHigh?: {
					price?: string | null;
					timestamp?: number | null;
				} | null;
				coinrankingUrl?: string | null;
				tier?: number | null;
				lowVolume?: boolean | null;
				listedAt?: number | null;
				notices?: Array<{
					type?: string | null;
					value?: string | null;
				}> | null;
				contractAddresses?: Array<CoinrankingJsonValue> | null;
				tags?: Array<string> | null;
				isWrappedTrustless?: boolean | null;
				wrappedTo?: CoinrankingJsonValue | null;
				coinGeckoId?: string | null;
				coinMarketCapId?: string | null;
			} | null;
		} | null;
	};
	'coins.list': {
		status?: string | null;
		data?: {
			stats?: {
				total?: number | null;
				totalCoins?: number | null;
				totalMarkets?: number | null;
				totalExchanges?: number | null;
				totalMarketCap?: string | null;
				total24hVolume?: string | null;
			} | null;
			coins?: Array<{
				uuid?: string | null;
				symbol?: string | null;
				name?: string | null;
				color?: string | null;
				iconUrl?: string | null;
				marketCap?: string | null;
				price?: string | null;
				listedAt?: number | null;
				tier?: number | null;
				change?: string | null;
				rank?: number | null;
				sparkline?: Array<string> | null;
				allTimeHigh?: {
					price?: string | null;
					timestamp?: number | null;
				} | null;
				lowVolume?: boolean | null;
				coinrankingUrl?: string | null;
				'24hVolume'?: string | null;
				btcPrice?: string | null;
				contractAddresses?: Array<CoinrankingJsonValue> | null;
				isWrappedTrustless?: boolean | null;
				wrappedTo?: CoinrankingJsonValue | null;
				coinGeckoId?: string | null;
				coinMarketCapId?: string | null;
			}> | null;
		} | null;
		pagination?: CoinrankingPagination | null;
	};
	'coins.listMarketCapHistory': {
		status?: string | null;
		data?: {
			history?: Array<{
				timestamp?: number | null;
				marketCap?: string | null;
			}> | null;
		} | null;
	};
	'coins.listMarkets': {
		status?: string | null;
		data?: {
			stats?: {
				'24hVolume'?: string | null;
				total?: number | null;
			} | null;
			markets?: Array<{
				uuid?: string | null;
				base?: {
					uuid?: string | null;
					symbol?: string | null;
				} | null;
				quote?: {
					uuid?: string | null;
					symbol?: string | null;
				} | null;
				exchange?: {
					uuid?: string | null;
					name?: string | null;
					iconUrl?: string | null;
				} | null;
				'24hVolume'?: string | null;
				price?: string | null;
				btcPrice?: string | null;
				rank?: number | null;
				marketShare?: string | null;
				recommended?: boolean | null;
				filters?: Array<CoinrankingJsonValue> | null;
			}> | null;
		} | null;
		pagination?: CoinrankingPagination | null;
	};
	'coins.listOhlcv': {
		status?: string | null;
		data?: {
			ohlc?: Array<{
				startingAt?: number | null;
				endingAt?: number | null;
				open?: string | null;
				high?: string | null;
				low?: string | null;
				close?: string | null;
				avg?: string | null;
				'24hVolume'?: string | null;
				intervalVolume?: string | null;
			}> | null;
			paging?: {
				/** Use as from to continue this historical window. Null on the last page. */
				next?: number | null;
			} | null;
		} | null;
	};
	'coins.getPrice': {
		status?: string | null;
		data?: {
			price?: string | null;
			timestamp?: number | null;
		} | null;
	};
	'coins.listPriceHistory': {
		status?: string | null;
		data?: {
			change?: string | null;
			history?: Array<{
				price?: string | null;
				timestamp?: number | null;
			}> | null;
		} | null;
	};
	'coins.listRankHistory': {
		status?: string | null;
		data?: {
			history?: Array<{
				startingAt?: number | null;
				tier?: string | null;
				marketCapRank?: string | null;
				fullyDilutedMarketCapRank?: string | null;
				volumeRank?: string | null;
				priceRank?: string | null;
			}> | null;
		} | null;
	};
	'coins.listSupplyHistory': {
		status?: string | null;
		data?: {
			history?: Array<{
				timestamp?: number | null;
				circulating?: string | null;
				total?: string | null;
			}> | null;
		} | null;
	};
	'coins.listSupplyModifiers': {
		status?: string | null;
		data?: {
			total?: number | null;
			modifiers?: Array<{
				blockchainName?: string | null;
				blockExplorerUrl?: string | null;
				name?: string | null;
				reference?: string | null;
				syncedAt?: number | null;
				amount?: string | null;
			}> | null;
		} | null;
	};
	'coins.listTradingVolumeHistory': {
		status?: string | null;
		data?: {
			history?: Array<{
				timestamp?: number | null;
				volume?: string | null;
			}> | null;
		} | null;
	};
	'coins.listTrending': {
		status?: string | null;
		data?: {
			coins?: Array<{
				uuid?: string | null;
				symbol?: string | null;
				name?: string | null;
				color?: string | null;
				iconUrl?: string | null;
				marketCap?: string | null;
				price?: string | null;
				listedAt?: number | null;
				tier?: number | null;
				change?: string | null;
				rank?: number | null;
				sparkline?: Array<string> | null;
				lowVolume?: boolean | null;
				coinrankingUrl?: string | null;
				'24hVolume'?: string | null;
				btcPrice?: string | null;
				contractAddresses?: Array<string> | null;
			}> | null;
		} | null;
	};
	'currencies.list': {
		status?: string | null;
		data?: {
			stats?: {
				total?: number | null;
			} | null;
			currencies?: Array<{
				uuid?: string | null;
				type?: string | null;
				symbol?: string | null;
				name?: string | null;
				iconUrl?: string | null;
				sign?: string | null;
			}> | null;
		} | null;
		pagination?: CoinrankingPagination | null;
	};
	'dexs.listCoins': {
		status?: string | null;
		data?: {
			stats?: {
				total?: number | null;
			} | null;
			coins?: Array<{
				rank?: number | null;
				uuid?: string | null;
				symbol?: string | null;
				name?: string | null;
				iconUrl?: string | null;
				numberOfMarkets?: number | null;
				coinrankingUrl?: string | null;
				price?: string | null;
				btcPrice?: string | null;
				'24hVolume'?: string | null;
			}> | null;
		} | null;
		pagination?: CoinrankingPagination | null;
	};
	'dexs.get': {
		status?: string | null;
		data?: {
			exchange?: {
				uuid?: string | null;
				name?: string | null;
				description?: CoinrankingJsonValue | null;
				iconUrl?: string | null;
				websiteUrl?: string | null;
				links?: Array<{
					name?: string | null;
					url?: string | null;
					type?: string | null;
				}> | null;
				lastTickerCreatedAt?: number | null;
				rank?: number | null;
				marketShare?: string | null;
				coinrankingUrl?: string | null;
				'24hVolume'?: string | null;
				numberOfMarkets?: number | null;
				numberOfCoins?: number | null;
				verified?: boolean | null;
				recommended?: boolean | null;
				delistedAt?: CoinrankingJsonValue | null;
				notices?: CoinrankingJsonValue | null;
				tags?: Array<string> | null;
				supportedCountries?: Array<string> | null;
				supportedFiatCurrencies?: {
					total?: number | null;
					fiats?: Array<CoinrankingJsonValue> | null;
				} | null;
				trustDetails?: {
					foundingCountry?: string | null;
					foundingDate?: number | null;
				} | null;
			} | null;
		} | null;
	};
	'dexs.list': {
		status?: string | null;
		data?: {
			stats?: {
				'24hVolume'?: string | null;
				total?: number | null;
			} | null;
			exchanges?: Array<{
				uuid?: string | null;
				rank?: number | null;
				name?: string | null;
				iconUrl?: string | null;
				verified?: boolean | null;
				recommended?: boolean | null;
				numberOfMarkets?: number | null;
				numberOfCoins?: number | null;
				marketShare?: string | null;
				coinrankingUrl?: string | null;
				'24hVolume'?: string | null;
			}> | null;
		} | null;
	};
	'dexs.listProtocols': {
		status?: string | null;
		data?: {
			stats?: {
				'24hVolume'?: string | null;
				total?: number | null;
			} | null;
			exchanges?: Array<{
				uuid?: string | null;
				name?: string | null;
				iconUrl?: string | null;
				verified?: boolean | null;
				recommended?: boolean | null;
				numberOfMarkets?: number | null;
				numberOfCoins?: number | null;
				marketShare?: string | null;
				'24hVolume'?: string | null;
			}> | null;
		} | null;
	};
	'dexs.listMarkets': {
		status?: string | null;
		data?: {
			stats?: {
				'24hVolume'?: string | null;
				total?: number | null;
			} | null;
			markets?: Array<{
				uuid?: string | null;
				rank?: number | null;
				active?: number | null;
				base?: {
					uuid?: string | null;
					symbol?: string | null;
				} | null;
				quote?: {
					uuid?: string | null;
					symbol?: string | null;
				} | null;
				exchange?: {
					name?: string | null;
					uuid?: string | null;
					iconUrl?: string | null;
				} | null;
				marketShare?: string | null;
				btcPrice?: string | null;
				recommended?: boolean | null;
				filters?: Array<CoinrankingJsonValue> | null;
				price?: string | null;
				'24hVolume'?: string | null;
			}> | null;
		} | null;
	};
	'dexs.listNewCoins': {
		status?: string | null;
		data?: {
			coins?: Array<{
				listedAt?: number | null;
				uuid?: string | null;
				symbol?: string | null;
				name?: string | null;
				iconUrl?: string | null;
				price?: string | null;
				'24hVolume'?: string | null;
			}> | null;
		} | null;
	};
	'exchanges.listCoins': {
		status?: string | null;
		data?: {
			stats?: {
				total?: number | null;
			} | null;
			coins?: Array<{
				rank?: number | null;
				uuid?: string | null;
				symbol?: string | null;
				name?: string | null;
				iconUrl?: string | null;
				price?: string | null;
				btcPrice?: string | null;
				'24hVolume'?: string | null;
				numberOfMarkets?: number | null;
				coinrankingUrl?: string | null;
			}> | null;
		} | null;
		pagination?: CoinrankingPagination | null;
	};
	'exchanges.get': {
		status?: string | null;
		data?: {
			exchange?: {
				numberOfMarkets?: number | null;
				numberOfCoins?: number | null;
				'24hVolume'?: string | null;
				uuid?: string | null;
				name?: string | null;
				description?: string | null;
				iconUrl?: string | null;
				websiteUrl?: string | null;
				verified?: boolean | null;
				recommended?: boolean | null;
				lastTickerCreatedAt?: number | null;
				links?: Array<{
					name?: string | null;
					url?: string | null;
					type?: string | null;
				}> | null;
				rank?: number | null;
				marketShare?: string | null;
				coinrankingUrl?: string | null;
				delistedAt?: CoinrankingJsonValue | null;
				notices?: Array<{
					type?: string | null;
					value?: string | null;
				}> | null;
				tags?: Array<string> | null;
				supportedCountries?: Array<string> | null;
				supportedFiatCurrencies?: {
					total?: number | null;
					fiats?: Array<{
						uuid?: string | null;
						name?: string | null;
						symbol?: string | null;
					}> | null;
				} | null;
				trustDetails?: {
					foundingCountry?: string | null;
					foundingDate?: number | null;
				} | null;
			} | null;
		} | null;
	};
	'exchanges.list': {
		status?: string | null;
		data?: {
			stats?: {
				'24hVolume'?: string | null;
				total?: number | null;
			} | null;
			exchanges?: Array<{
				uuid?: string | null;
				rank?: number | null;
				name?: string | null;
				iconUrl?: string | null;
				verified?: boolean | null;
				recommended?: boolean | null;
				numberOfMarkets?: number | null;
				numberOfCoins?: number | null;
				marketShare?: string | null;
				coinrankingUrl?: string | null;
				'24hVolume'?: string | null;
			}> | null;
		} | null;
		pagination?: CoinrankingPagination | null;
	};
	'exchanges.listMarkets': {
		status?: string | null;
		data?: {
			stats?: {
				'24hVolume'?: string | null;
				total?: number | null;
			} | null;
			markets?: Array<{
				uuid?: string | null;
				active?: number | null;
				base?: {
					uuid?: string | null;
					symbol?: string | null;
				} | null;
				quote?: {
					symbol?: string | null;
					uuid?: string | null;
				} | null;
				exchange?: {
					name?: string | null;
					uuid?: string | null;
					iconUrl?: string | null;
				} | null;
				'24hVolume'?: string | null;
				price?: string | null;
				btcPrice?: string | null;
				rank?: number | null;
				marketShare?: string | null;
				recommended?: boolean | null;
				filters?: Array<CoinrankingJsonValue> | null;
			}> | null;
		} | null;
		pagination?: CoinrankingPagination | null;
	};
	'exchanges.listNewCoins': {
		status?: string | null;
		data?: {
			coins?: Array<{
				listedAt?: number | null;
				uuid?: string | null;
				symbol?: string | null;
				name?: string | null;
				iconUrl?: string | null;
				price?: string | null;
				volume?: string | null;
			}> | null;
		} | null;
	};
	'futuresCoins.listExchanges': {
		status?: string | null;
		data?: {
			stats?: {
				total?: number | null;
				'24hVolume'?: string | null;
				openInterest?: string | null;
			} | null;
			exchanges?: Array<{
				uuid?: string | null;
				rank?: number | null;
				name?: string | null;
				iconUrl?: string | null;
				coinrankingUrl?: string | null;
				btcPrice?: string | null;
				numberOfMarkets?: number | null;
				exchangeType?: string | null;
				price?: string | null;
				'24hVolume'?: string | null;
				openInterest?: string | null;
			}> | null;
		} | null;
		pagination?: CoinrankingPagination | null;
	};
	'futuresCoins.get': {
		status?: string | null;
		data?: {
			coin?: {
				id?: number | null;
				uuid?: string | null;
				symbol?: string | null;
				name?: string | null;
				description?: string | null;
				links?: Array<{
					name?: string | null;
					type?: string | null;
					url?: string | null;
				}> | null;
				color?: string | null;
				iconUrl?: string | null;
				coinrankingUrl?: string | null;
				priceAt?: number | null;
				btcPrice?: string | null;
				price?: string | null;
				priceChange?: string | null;
				'24hVolume'?: string | null;
				'24hVolumeChange'?: string | null;
				openInterest?: string | null;
				openInterestChange?: string | null;
				fundingRate?: string | null;
				numberOfMarkets?: number | null;
				numberOfExchanges?: number | null;
			} | null;
		} | null;
	};
	'futuresCoins.list': {
		status?: string | null;
		data?: {
			stats?: {
				total?: number | null;
				totalCoins?: number | null;
				totalMarkets?: number | null;
				totalExchanges?: number | null;
				totalOpenInterest?: string | null;
				total24hVolume?: string | null;
				fundingRate?: string | null;
			} | null;
			coins?: Array<{
				uuid?: string | null;
				symbol?: string | null;
				name?: string | null;
				color?: string | null;
				iconUrl?: string | null;
				coinrankingUrl?: string | null;
				rank?: number | null;
				price?: string | null;
				priceChange?: string | null;
				'24hVolume'?: string | null;
				'24hVolumeChange'?: string | null;
				openInterest?: string | null;
				openInterestChange?: string | null;
				fundingRate?: string | null;
			}> | null;
		} | null;
		pagination?: CoinrankingPagination | null;
	};
	'futuresCoins.listMarkets': {
		status?: string | null;
		data?: {
			stats?: {
				total?: number | null;
				'24hVolume'?: string | null;
				openInterest?: string | null;
			} | null;
			markets?: Array<{
				uuid?: string | null;
				rank?: number | null;
				base?: {
					uuid?: string | null;
					symbol?: string | null;
					name?: string | null;
				} | null;
				quote?: {
					uuid?: string | null;
					symbol?: string | null;
					name?: string | null;
				} | null;
				exchange?: {
					uuid?: string | null;
					name?: string | null;
					iconUrl?: string | null;
					websiteUrl?: string | null;
				} | null;
				marketShare?: string | null;
				price?: string | null;
				markPrice?: string | null;
				indexPrice?: string | null;
				btcPrice?: string | null;
				'24hVolume'?: string | null;
				minuteVolume?: string | null;
				openInterest?: string | null;
				fundingRate?: number | null;
				fundingIntervalHours?: number | null;
				recommended?: boolean | null;
				filters?: Array<CoinrankingJsonValue> | null;
			}> | null;
		} | null;
		pagination?: CoinrankingPagination | null;
	};
	'futuresCoins.listOhlcv': {
		status?: string | null;
		data?: {
			ohlc?: Array<{
				startingAt?: number | null;
				endingAt?: number | null;
				open?: string | null;
				high?: string | null;
				low?: string | null;
				close?: string | null;
				avg?: string | null;
				fundingRate?: string | null;
				'24hVolume'?: string | null;
				intervalVolume?: string | null;
				openInterest?: string | null;
			}> | null;
		} | null;
	};
	'futuresExchanges.listCoins': {
		status?: string | null;
		data?: {
			stats?: {
				total?: number | null;
			} | null;
			coins?: Array<{
				uuid?: string | null;
				symbol?: string | null;
				name?: string | null;
				color?: string | null;
				iconUrl?: string | null;
				coinrankingUrl?: string | null;
				rank?: number | null;
				fundingRate?: string | null;
				numberOfMarkets?: number | null;
				price?: string | null;
				'24hVolume'?: string | null;
				openInterest?: string | null;
			}> | null;
		} | null;
		pagination?: CoinrankingPagination | null;
	};
	'futuresExchanges.list': {
		status?: string | null;
		data?: {
			stats?: {
				total?: number | null;
				'24hVolume'?: string | null;
				openInterest?: string | null;
			} | null;
			exchanges?: Array<{
				uuid?: string | null;
				rank?: number | null;
				name?: string | null;
				iconUrl?: string | null;
				lastTickerCreatedAt?: number | null;
				marketShare?: string | null;
				coinrankingUrl?: string | null;
				numberOfMarkets?: number | null;
				numberOfCoins?: number | null;
				recommended?: boolean | null;
				exchangeType?: string | null;
				'24hVolume'?: string | null;
				openInterest?: string | null;
			}> | null;
		} | null;
		pagination?: CoinrankingPagination | null;
	};
	'futuresExchanges.listMarkets': {
		status?: string | null;
		data?: {
			stats?: {
				total?: number | null;
				'24hVolume'?: string | null;
				openInterest?: string | null;
			} | null;
			markets?: Array<{
				uuid?: string | null;
				rank?: number | null;
				base?: {
					uuid?: string | null;
					symbol?: string | null;
					name?: string | null;
				} | null;
				quote?: {
					uuid?: string | null;
					symbol?: string | null;
					name?: string | null;
				} | null;
				exchange?: {
					uuid?: string | null;
					name?: string | null;
					iconUrl?: string | null;
					websiteUrl?: string | null;
				} | null;
				btcPrice?: string | null;
				markPrice?: string | null;
				indexPrice?: string | null;
				fundingRate?: number | null;
				fundingIntervalHours?: number | null;
				recommended?: boolean | null;
				filters?: Array<CoinrankingJsonValue> | null;
				marketShare?: string | null;
				price?: string | null;
				'24hVolume'?: string | null;
				minuteVolume?: string | null;
				openInterest?: string | null;
			}> | null;
		} | null;
		pagination?: CoinrankingPagination | null;
	};
	'futuresMarkets.get': {
		status?: string | null;
		data?: {
			market?: {
				uuid?: string | null;
				base?: {
					uuid?: string | null;
					symbol?: string | null;
					name?: string | null;
				} | null;
				quote?: {
					uuid?: string | null;
					symbol?: string | null;
					name?: string | null;
				} | null;
				exchange?: {
					uuid?: string | null;
					name?: string | null;
					iconUrl?: string | null;
					websiteUrl?: string | null;
				} | null;
				btcPrice?: string | null;
				markPrice?: string | null;
				indexPrice?: string | null;
				fundingRate?: number | null;
				fundingIntervalHours?: number | null;
				recommended?: boolean | null;
				filters?: Array<CoinrankingJsonValue> | null;
				latestTicker?: {
					createdAt?: number | null;
					close?: string | null;
					base24hVolume?: string | null;
					quote24hVolume?: string | null;
					baseOpenInterest?: string | null;
					quoteOpenInterest?: string | null;
				} | null;
				marketShare?: string | null;
				price?: string | null;
				'24hVolume'?: string | null;
				minuteVolume?: string | null;
				openInterest?: string | null;
			} | null;
		} | null;
	};
	'futuresMarkets.list': {
		status?: string | null;
		data?: {
			stats?: {
				total?: number | null;
				'24hVolume'?: string | null;
				openInterest?: string | null;
			} | null;
			markets?: Array<{
				uuid?: string | null;
				rank?: number | null;
				base?: {
					uuid?: string | null;
					symbol?: string | null;
					name?: string | null;
				} | null;
				quote?: {
					uuid?: string | null;
					symbol?: string | null;
					name?: string | null;
				} | null;
				exchange?: {
					uuid?: string | null;
					name?: string | null;
					iconUrl?: string | null;
					websiteUrl?: string | null;
				} | null;
				marketShare?: string | null;
				price?: string | null;
				markPrice?: string | null;
				indexPrice?: string | null;
				btcPrice?: string | null;
				'24hVolume'?: string | null;
				minuteVolume?: string | null;
				openInterest?: string | null;
				fundingRate?: number | null;
				fundingIntervalHours?: number | null;
				recommended?: boolean | null;
				filters?: Array<CoinrankingJsonValue> | null;
			}> | null;
		} | null;
		pagination?: CoinrankingPagination | null;
	};
	'indicators.getAtr': {
		status?: string | null;
		data?: Array<{
			startingAt?: number | null;
			atr?: string | null;
		}> | null;
	};
	'indicators.getFearAndGreed': {
		status?: string | null;
		data?: Array<{
			timestamp?: number | null;
			value?: number | null;
		}> | null;
	};
	'indicators.getMacd': {
		status?: string | null;
		data?: Array<{
			startingAt?: number | null;
			macd?: string | null;
			macdSignal?: string | null;
			macdHistogram?: string | null;
		}> | null;
	};
	'indicators.getMovingAverages': {
		status?: string | null;
		data?: Array<{
			startingAt?: number | null;
			ma20?: string | null;
			ma50?: string | null;
			ma100?: string | null;
			ma200?: string | null;
			ema20?: string | null;
			ema50?: string | null;
			ema100?: string | null;
			ema200?: string | null;
			bbUpper20?: string | null;
			bbLower20?: string | null;
		}> | null;
	};
	'indicators.getRsi': {
		status?: string | null;
		data?: Array<{
			startingAt?: number | null;
			rsi?: string | null;
			rsiMa?: string | null;
		}> | null;
	};
	'indicators.getSupertrend': {
		status?: string | null;
		data?: Array<{
			startingAt?: number | null;
			supertrend?: string | null;
			direction?: string | null;
		}> | null;
	};
	'mappings.findCoin': {
		status?: string | null;
		data?: {
			coin?: {
				uuid?: string | null;
				symbol?: string | null;
				name?: string | null;
				description?: string | null;
				color?: string | null;
				iconUrl?: string | null;
				websiteUrl?: string | null;
				links?: Array<{
					name?: string | null;
					url?: string | null;
					type?: string | null;
				}> | null;
				supply?: {
					confirmed?: boolean | null;
					supplyAt?: number | null;
					circulating?: string | null;
					total?: string | null;
					max?: string | null;
				} | null;
				'24hVolume'?: string | null;
				marketCap?: string | null;
				fullyDilutedMarketCap?: string | null;
				price?: string | null;
				btcPrice?: string | null;
				priceAt?: number | null;
				change?: string | null;
				rank?: number | null;
				numberOfMarkets?: number | null;
				numberOfExchanges?: number | null;
				sparkline?: Array<string> | null;
				allTimeHigh?: {
					price?: string | null;
					timestamp?: number | null;
				} | null;
				coinrankingUrl?: string | null;
				tier?: number | null;
				lowVolume?: boolean | null;
				listedAt?: number | null;
				notices?: Array<{
					type?: string | null;
					value?: string | null;
				}> | null;
				contractAddresses?: Array<CoinrankingJsonValue> | null;
				tags?: Array<string> | null;
				isWrappedTrustless?: boolean | null;
				wrappedTo?: CoinrankingJsonValue | null;
				coinGeckoId?: string | null;
				coinMarketCapId?: string | null;
			} | null;
		} | null;
	};
	'markets.get': {
		status?: string | null;
		data?: {
			market?: {
				uuid?: string | null;
				rank?: number | null;
				base?: {
					uuid?: string | null;
					symbol?: string | null;
					name?: string | null;
					type?: string | null;
				} | null;
				quote?: {
					symbol?: string | null;
					uuid?: string | null;
					name?: string | null;
					type?: string | null;
				} | null;
				exchange?: {
					name?: string | null;
					uuid?: string | null;
					iconUrl?: string | null;
					websiteUrl?: string | null;
				} | null;
				latestTicker?: {
					createdAt?: number | null;
					close?: string | null;
					base24hVolume?: string | null;
					quote24hVolume?: string | null;
				} | null;
				marketShare?: string | null;
				price?: string | null;
				btcPrice?: string | null;
				'24hVolume'?: string | null;
				recommended?: boolean | null;
				filters?: Array<CoinrankingJsonValue> | null;
			} | null;
		} | null;
	};
	'markets.list': {
		status?: string | null;
		data?: {
			stats?: {
				'24hVolume'?: string | null;
				total?: number | null;
			} | null;
			markets?: Array<{
				uuid?: string | null;
				base?: {
					uuid?: string | null;
					symbol?: string | null;
				} | null;
				quote?: {
					uuid?: string | null;
					symbol?: string | null;
				} | null;
				exchange?: {
					name?: string | null;
					uuid?: string | null;
					iconUrl?: string | null;
				} | null;
				'24hVolume'?: string | null;
				price?: string | null;
				btcPrice?: string | null;
				rank?: number | null;
				marketShare?: string | null;
				recommended?: boolean | null;
				filters?: Array<CoinrankingJsonValue> | null;
			}> | null;
		} | null;
		pagination?: CoinrankingPagination | null;
	};
	'search.suggest': {
		status?: string | null;
		data?: {
			coins?: Array<{
				uuid?: string | null;
				iconUrl?: string | null;
				name?: string | null;
				symbol?: string | null;
				price?: string | null;
			}> | null;
			exchanges?: Array<{
				uuid?: string | null;
				iconUrl?: string | null;
				name?: string | null;
				recommended?: boolean | null;
			}> | null;
			markets?: Array<{
				uuid?: string | null;
				baseSymbol?: string | null;
				quoteSymbol?: string | null;
				baseUuid?: string | null;
				quoteUuid?: string | null;
				exchangeIconUrl?: string | null;
				exchangeName?: string | null;
				exchangeUuid?: string | null;
				recommended?: boolean | null;
			}> | null;
			fiat?: Array<{
				uuid?: string | null;
				iconUrl?: string | null;
				name?: string | null;
				symbol?: string | null;
				price?: string | null;
			}> | null;
			categories?: Array<{
				slug?: string | null;
				shortname?: string | null;
				name?: string | null;
				iconUrl?: string | null;
				numberOfCoins?: number | null;
			}> | null;
			commodities?: Array<Record<string, CoinrankingJsonValue>> | null;
			indices?: Array<Record<string, CoinrankingJsonValue>> | null;
			stocks?: Array<Record<string, CoinrankingJsonValue>> | null;
		} | null;
	};
	'stats.listBitcoinDominanceHistory': {
		status?: string | null;
		data?: Array<{
			timestamp?: number | null;
			percentage?: number | null;
			marketCap?: number | null;
		}> | null;
	};
	'stats.getForCoins': {
		status?: string | null;
		data?: {
			stats?: {
				positiveChanges?: number | null;
				negativeChanges?: number | null;
				numberOfCoins?: number | null;
				volume?: string | null;
				volumeShare?: string | null;
				marketCap?: string | null;
				marketCapChange?: string | null;
				marketCapShare?: string | null;
				topCurrencySymbol?: string | null;
				topCurrencyMarketCap?: string | null;
				topCurrencyDominance?: string | null;
			} | null;
		} | null;
	};
	'stats.get': {
		status?: string | null;
		data?: {
			totalCoins?: number | null;
			totalMarkets?: number | null;
			totalExchanges?: number | null;
			totalMarketCap?: string | null;
			total24hVolume?: string | null;
			btcDominance?: number | null;
			bestCoins?: Array<{
				uuid?: string | null;
				symbol?: string | null;
				name?: string | null;
				iconUrl?: string | null;
				coinrankingUrl?: string | null;
			}> | null;
			newestCoins?: Array<{
				uuid?: string | null;
				symbol?: string | null;
				name?: string | null;
				iconUrl?: string | null;
				coinrankingUrl?: string | null;
			}> | null;
		} | null;
	};
	'stats.listGlobalMarketCaps': {
		status?: string | null;
		data?: Array<{
			timestamp?: number | null;
			marketCap?: string | null;
		}> | null;
	};
	'stats.listGlobalTradingVolumes': {
		status?: string | null;
		data?: {
			volumes?: Array<{
				timestamp?: number | null;
				intervalVolume?: string | null;
			}> | null;
		} | null;
		pagination?: CoinrankingPagination | null;
	};
	'tags.get': {
		status?: string | null;
		data?: {
			tag?: {
				slug?: string | null;
				shortname?: string | null;
				name?: string | null;
				type?: string | null;
				description?: string | null;
				iconUrl?: string | null;
				hasContent?: boolean | null;
				numberOfCoins?: number | null;
				'24hVolume'?: string | null;
				volumeShare?: string | null;
				marketCap?: string | null;
				marketCapChange?: string | null;
				marketCapShare?: string | null;
				topCurrencySymbol?: string | null;
				topCurrencyMarketCap?: string | null;
				topCurrencyDominance?: string | null;
				coinrankingUrl?: string | null;
			} | null;
		} | null;
	};
	'tags.list': {
		status?: string | null;
		data?: {
			stats?: {
				total?: number | null;
			} | null;
			tags?: Array<{
				slug?: string | null;
				shortname?: string | null;
				name?: string | null;
				type?: string | null;
				description?: string | null;
				iconUrl?: string | null;
				hasContent?: boolean | null;
				numberOfCoins?: number | null;
				'24hVolume'?: string | null;
				volumeShare?: string | null;
				marketCap?: string | null;
				marketCapChange?: string | null;
				marketCapShare?: string | null;
				topCurrencySymbol?: string | null;
				topCurrencyMarketCap?: string | null;
				topCurrencyDominance?: string | null;
				coinrankingUrl?: string | null;
			}> | null;
		} | null;
		pagination?: CoinrankingPagination | null;
	};
};
