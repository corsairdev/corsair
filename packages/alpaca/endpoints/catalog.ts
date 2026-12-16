// One entry per operation in alpaca-manifest.json (Alpaca's OpenAPI spec). Risk levels
// follow .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { alpacaSchemaEntry } from './openapi-schema';
import { createAlpacaOperation as op } from './operations';

export const alpacaEndpointsNested = {
	account: {
		get: op('account.get'),
	},
	accountActivities: {
		list: op('accountActivities.list'),
		listByType: op('accountActivities.listByType'),
	},
	accountConfigurations: {
		get: op('accountConfigurations.get'),
		update: op('accountConfigurations.update'),
	},
	assets: {
		get: op('assets.get'),
		list: op('assets.list'),
	},
	calendar: {
		list: op('calendar.list'),
		listUs: op('calendar.listUs'),
	},
	clock: {
		getUs: op('clock.getUs'),
		list: op('clock.list'),
	},
	corporateActions: {
		list: op('corporateActions.list'),
	},
	crypto: {
		bars: op('crypto.bars'),
		latestBars: op('crypto.latestBars'),
		latestOrderbooks: op('crypto.latestOrderbooks'),
		latestQuotes: op('crypto.latestQuotes'),
		latestTrades: op('crypto.latestTrades'),
		quotes: op('crypto.quotes'),
		snapshots: op('crypto.snapshots'),
		trades: op('crypto.trades'),
	},
	eventContracts: {
		bars: op('eventContracts.bars'),
		latestBars: op('eventContracts.latestBars'),
		latestQuotes: op('eventContracts.latestQuotes'),
		latestTrades: op('eventContracts.latestTrades'),
		listCategories: op('eventContracts.listCategories'),
		listContracts: op('eventContracts.listContracts'),
		listEvents: op('eventContracts.listEvents'),
		listSeries: op('eventContracts.listSeries'),
		quotes: op('eventContracts.quotes'),
		snapshots: op('eventContracts.snapshots'),
		trades: op('eventContracts.trades'),
	},
	fixedIncome: {
		latestPrices: op('fixedIncome.latestPrices'),
		latestQuotes: op('fixedIncome.latestQuotes'),
	},
	internationalStocks: {
		bars: op('internationalStocks.bars'),
		latestBars: op('internationalStocks.latestBars'),
		latestQuotes: op('internationalStocks.latestQuotes'),
		latestTrades: op('internationalStocks.latestTrades'),
		quotes: op('internationalStocks.quotes'),
		snapshots: op('internationalStocks.snapshots'),
		trades: op('internationalStocks.trades'),
	},
	locates: {
		create: op('locates.create'),
		get: op('locates.get'),
		list: op('locates.list'),
		listQuotes: op('locates.listQuotes'),
	},
	logos: {
		get: op('logos.get'),
	},
	news: {
		list: op('news.list'),
	},
	optionContracts: {
		get: op('optionContracts.get'),
		list: op('optionContracts.list'),
	},
	options: {
		bars: op('options.bars'),
		chain: op('options.chain'),
		conditions: op('options.conditions'),
		exchanges: op('options.exchanges'),
		latestQuotes: op('options.latestQuotes'),
		latestTrades: op('options.latestTrades'),
		snapshots: op('options.snapshots'),
		trades: op('options.trades'),
	},
	orders: {
		cancel: op('orders.cancel'),
		cancelAll: op('orders.cancelAll'),
		create: op('orders.create'),
		get: op('orders.get'),
		getByClientOrderId: op('orders.getByClientOrderId'),
		list: op('orders.list'),
		replace: op('orders.replace'),
	},
	portfolioHistory: {
		get: op('portfolioHistory.get'),
	},
	positions: {
		close: op('positions.close'),
		closeAll: op('positions.closeAll'),
		doNotExercise: op('positions.doNotExercise'),
		exercise: op('positions.exercise'),
		get: op('positions.get'),
		list: op('positions.list'),
	},
	screener: {
		mostActives: op('screener.mostActives'),
		movers: op('screener.movers'),
	},
	stocks: {
		auctions: op('stocks.auctions'),
		bars: op('stocks.bars'),
		conditions: op('stocks.conditions'),
		exchanges: op('stocks.exchanges'),
		latestBars: op('stocks.latestBars'),
		latestQuotes: op('stocks.latestQuotes'),
		latestTrades: op('stocks.latestTrades'),
		quotes: op('stocks.quotes'),
		snapshots: op('stocks.snapshots'),
		symbolAuctions: op('stocks.symbolAuctions'),
		symbolBars: op('stocks.symbolBars'),
		symbolLatestBar: op('stocks.symbolLatestBar'),
		symbolLatestQuote: op('stocks.symbolLatestQuote'),
		symbolLatestTrade: op('stocks.symbolLatestTrade'),
		symbolQuotes: op('stocks.symbolQuotes'),
		symbolSnapshot: op('stocks.symbolSnapshot'),
		symbolTrades: op('stocks.symbolTrades'),
		trades: op('stocks.trades'),
	},
	tokenization: {
		getRequest: op('tokenization.getRequest'),
		getRequestByClientRequestId: op('tokenization.getRequestByClientRequestId'),
		listRequests: op('tokenization.listRequests'),
		mint: op('tokenization.mint'),
	},
	walletTransfers: {
		get: op('walletTransfers.get'),
		list: op('walletTransfers.list'),
	},
	wallets: {
		estimateTransferFee: op('wallets.estimateTransferFee'),
		list: op('wallets.list'),
		searchVasps: op('wallets.searchVasps'),
	},
	watchlists: {
		addAsset: op('watchlists.addAsset'),
		addAssetByName: op('watchlists.addAssetByName'),
		create: op('watchlists.create'),
		delete: op('watchlists.delete'),
		deleteByName: op('watchlists.deleteByName'),
		get: op('watchlists.get'),
		getByName: op('watchlists.getByName'),
		list: op('watchlists.list'),
		removeAsset: op('watchlists.removeAsset'),
		update: op('watchlists.update'),
		updateByName: op('watchlists.updateByName'),
	},
	whitelistedAddresses: {
		create: op('whitelistedAddresses.create'),
		delete: op('whitelistedAddresses.delete'),
		list: op('whitelistedAddresses.list'),
		updateTravelRule: op('whitelistedAddresses.updateTravelRule'),
	},
} as const;

export const alpacaEndpointSchemas = {
	'account.get': alpacaSchemaEntry('account.get'),
	'accountActivities.list': alpacaSchemaEntry('accountActivities.list'),
	'accountActivities.listByType': alpacaSchemaEntry(
		'accountActivities.listByType',
	),
	'accountConfigurations.get': alpacaSchemaEntry('accountConfigurations.get'),
	'accountConfigurations.update': alpacaSchemaEntry(
		'accountConfigurations.update',
	),
	'assets.get': alpacaSchemaEntry('assets.get'),
	'assets.list': alpacaSchemaEntry('assets.list'),
	'calendar.list': alpacaSchemaEntry('calendar.list'),
	'calendar.listUs': alpacaSchemaEntry('calendar.listUs'),
	'clock.getUs': alpacaSchemaEntry('clock.getUs'),
	'clock.list': alpacaSchemaEntry('clock.list'),
	'corporateActions.list': alpacaSchemaEntry('corporateActions.list'),
	'crypto.bars': alpacaSchemaEntry('crypto.bars'),
	'crypto.latestBars': alpacaSchemaEntry('crypto.latestBars'),
	'crypto.latestOrderbooks': alpacaSchemaEntry('crypto.latestOrderbooks'),
	'crypto.latestQuotes': alpacaSchemaEntry('crypto.latestQuotes'),
	'crypto.latestTrades': alpacaSchemaEntry('crypto.latestTrades'),
	'crypto.quotes': alpacaSchemaEntry('crypto.quotes'),
	'crypto.snapshots': alpacaSchemaEntry('crypto.snapshots'),
	'crypto.trades': alpacaSchemaEntry('crypto.trades'),
	'eventContracts.bars': alpacaSchemaEntry('eventContracts.bars'),
	'eventContracts.latestBars': alpacaSchemaEntry('eventContracts.latestBars'),
	'eventContracts.latestQuotes': alpacaSchemaEntry(
		'eventContracts.latestQuotes',
	),
	'eventContracts.latestTrades': alpacaSchemaEntry(
		'eventContracts.latestTrades',
	),
	'eventContracts.listCategories': alpacaSchemaEntry(
		'eventContracts.listCategories',
	),
	'eventContracts.listContracts': alpacaSchemaEntry(
		'eventContracts.listContracts',
	),
	'eventContracts.listEvents': alpacaSchemaEntry('eventContracts.listEvents'),
	'eventContracts.listSeries': alpacaSchemaEntry('eventContracts.listSeries'),
	'eventContracts.quotes': alpacaSchemaEntry('eventContracts.quotes'),
	'eventContracts.snapshots': alpacaSchemaEntry('eventContracts.snapshots'),
	'eventContracts.trades': alpacaSchemaEntry('eventContracts.trades'),
	'fixedIncome.latestPrices': alpacaSchemaEntry('fixedIncome.latestPrices'),
	'fixedIncome.latestQuotes': alpacaSchemaEntry('fixedIncome.latestQuotes'),
	'internationalStocks.bars': alpacaSchemaEntry('internationalStocks.bars'),
	'internationalStocks.latestBars': alpacaSchemaEntry(
		'internationalStocks.latestBars',
	),
	'internationalStocks.latestQuotes': alpacaSchemaEntry(
		'internationalStocks.latestQuotes',
	),
	'internationalStocks.latestTrades': alpacaSchemaEntry(
		'internationalStocks.latestTrades',
	),
	'internationalStocks.quotes': alpacaSchemaEntry('internationalStocks.quotes'),
	'internationalStocks.snapshots': alpacaSchemaEntry(
		'internationalStocks.snapshots',
	),
	'internationalStocks.trades': alpacaSchemaEntry('internationalStocks.trades'),
	'locates.create': alpacaSchemaEntry('locates.create'),
	'locates.get': alpacaSchemaEntry('locates.get'),
	'locates.list': alpacaSchemaEntry('locates.list'),
	'locates.listQuotes': alpacaSchemaEntry('locates.listQuotes'),
	'logos.get': alpacaSchemaEntry('logos.get'),
	'news.list': alpacaSchemaEntry('news.list'),
	'optionContracts.get': alpacaSchemaEntry('optionContracts.get'),
	'optionContracts.list': alpacaSchemaEntry('optionContracts.list'),
	'options.bars': alpacaSchemaEntry('options.bars'),
	'options.chain': alpacaSchemaEntry('options.chain'),
	'options.conditions': alpacaSchemaEntry('options.conditions'),
	'options.exchanges': alpacaSchemaEntry('options.exchanges'),
	'options.latestQuotes': alpacaSchemaEntry('options.latestQuotes'),
	'options.latestTrades': alpacaSchemaEntry('options.latestTrades'),
	'options.snapshots': alpacaSchemaEntry('options.snapshots'),
	'options.trades': alpacaSchemaEntry('options.trades'),
	'orders.cancel': alpacaSchemaEntry('orders.cancel'),
	'orders.cancelAll': alpacaSchemaEntry('orders.cancelAll'),
	'orders.create': alpacaSchemaEntry('orders.create'),
	'orders.get': alpacaSchemaEntry('orders.get'),
	'orders.getByClientOrderId': alpacaSchemaEntry('orders.getByClientOrderId'),
	'orders.list': alpacaSchemaEntry('orders.list'),
	'orders.replace': alpacaSchemaEntry('orders.replace'),
	'portfolioHistory.get': alpacaSchemaEntry('portfolioHistory.get'),
	'positions.close': alpacaSchemaEntry('positions.close'),
	'positions.closeAll': alpacaSchemaEntry('positions.closeAll'),
	'positions.doNotExercise': alpacaSchemaEntry('positions.doNotExercise'),
	'positions.exercise': alpacaSchemaEntry('positions.exercise'),
	'positions.get': alpacaSchemaEntry('positions.get'),
	'positions.list': alpacaSchemaEntry('positions.list'),
	'screener.mostActives': alpacaSchemaEntry('screener.mostActives'),
	'screener.movers': alpacaSchemaEntry('screener.movers'),
	'stocks.auctions': alpacaSchemaEntry('stocks.auctions'),
	'stocks.bars': alpacaSchemaEntry('stocks.bars'),
	'stocks.conditions': alpacaSchemaEntry('stocks.conditions'),
	'stocks.exchanges': alpacaSchemaEntry('stocks.exchanges'),
	'stocks.latestBars': alpacaSchemaEntry('stocks.latestBars'),
	'stocks.latestQuotes': alpacaSchemaEntry('stocks.latestQuotes'),
	'stocks.latestTrades': alpacaSchemaEntry('stocks.latestTrades'),
	'stocks.quotes': alpacaSchemaEntry('stocks.quotes'),
	'stocks.snapshots': alpacaSchemaEntry('stocks.snapshots'),
	'stocks.symbolAuctions': alpacaSchemaEntry('stocks.symbolAuctions'),
	'stocks.symbolBars': alpacaSchemaEntry('stocks.symbolBars'),
	'stocks.symbolLatestBar': alpacaSchemaEntry('stocks.symbolLatestBar'),
	'stocks.symbolLatestQuote': alpacaSchemaEntry('stocks.symbolLatestQuote'),
	'stocks.symbolLatestTrade': alpacaSchemaEntry('stocks.symbolLatestTrade'),
	'stocks.symbolQuotes': alpacaSchemaEntry('stocks.symbolQuotes'),
	'stocks.symbolSnapshot': alpacaSchemaEntry('stocks.symbolSnapshot'),
	'stocks.symbolTrades': alpacaSchemaEntry('stocks.symbolTrades'),
	'stocks.trades': alpacaSchemaEntry('stocks.trades'),
	'tokenization.getRequest': alpacaSchemaEntry('tokenization.getRequest'),
	'tokenization.getRequestByClientRequestId': alpacaSchemaEntry(
		'tokenization.getRequestByClientRequestId',
	),
	'tokenization.listRequests': alpacaSchemaEntry('tokenization.listRequests'),
	'tokenization.mint': alpacaSchemaEntry('tokenization.mint'),
	'walletTransfers.get': alpacaSchemaEntry('walletTransfers.get'),
	'walletTransfers.list': alpacaSchemaEntry('walletTransfers.list'),
	'wallets.estimateTransferFee': alpacaSchemaEntry(
		'wallets.estimateTransferFee',
	),
	'wallets.list': alpacaSchemaEntry('wallets.list'),
	'wallets.searchVasps': alpacaSchemaEntry('wallets.searchVasps'),
	'watchlists.addAsset': alpacaSchemaEntry('watchlists.addAsset'),
	'watchlists.addAssetByName': alpacaSchemaEntry('watchlists.addAssetByName'),
	'watchlists.create': alpacaSchemaEntry('watchlists.create'),
	'watchlists.delete': alpacaSchemaEntry('watchlists.delete'),
	'watchlists.deleteByName': alpacaSchemaEntry('watchlists.deleteByName'),
	'watchlists.get': alpacaSchemaEntry('watchlists.get'),
	'watchlists.getByName': alpacaSchemaEntry('watchlists.getByName'),
	'watchlists.list': alpacaSchemaEntry('watchlists.list'),
	'watchlists.removeAsset': alpacaSchemaEntry('watchlists.removeAsset'),
	'watchlists.update': alpacaSchemaEntry('watchlists.update'),
	'watchlists.updateByName': alpacaSchemaEntry('watchlists.updateByName'),
	'whitelistedAddresses.create': alpacaSchemaEntry(
		'whitelistedAddresses.create',
	),
	'whitelistedAddresses.delete': alpacaSchemaEntry(
		'whitelistedAddresses.delete',
	),
	'whitelistedAddresses.list': alpacaSchemaEntry('whitelistedAddresses.list'),
	'whitelistedAddresses.updateTravelRule': alpacaSchemaEntry(
		'whitelistedAddresses.updateTravelRule',
	),
} satisfies RequiredPluginEndpointSchemas<typeof alpacaEndpointsNested>;

export const alpacaEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description: 'Returns your account details.',
	},
	'accountActivities.list': {
		riskLevel: 'read',
		description:
			'Returns a list of activities Notes: Pagination is handled using the `page_token` and `page_size` parameters. `page_token` represents the ID of the last item on your current page of results. For example, if the ID of the last activity in your first response is `20220203000000000::045b3b8d-c566-4bef-b741-2bf598dd6ae7`, you would pass that value as `page_token` to retrieve the next page of results.',
	},
	'accountActivities.listByType': {
		riskLevel: 'read',
		description:
			'Returns account activity entries for a specific type of activity.',
	},
	'accountConfigurations.get': {
		riskLevel: 'read',
		description: 'gets the current account configuration values.',
	},
	'accountConfigurations.update': {
		riskLevel: 'destructive',
		description:
			"Updates and returns the current account configuration values. Changes the account's trading settings: `suspend_trade` blocks new orders, `no_shorting`, the margin multiplier, the options trading level, PDT checks and fill emails. They govern every later order, so the call needs approval.",
	},
	'assets.get': {
		riskLevel: 'read',
		description:
			'Get the asset model for a given symbol or asset_id. The symbol or asset_id should be passed in as a path parameter. Note: For crypto, the symbol has to follow old symbology, e.g. BTCUSD. Note: For coin pairs, the symbol should be separated by a slash (/), e.g. BTC/USDT. Since the slash is a special character in HTTP, use the URL encoded version instead, e.g. /v2/assets/BTC%2FUSDT.',
	},
	'assets.list': {
		riskLevel: 'read',
		description:
			'The assets API serves as the master list of assets available for trade and data consumption from Alpaca. Assets are sorted by asset class, exchange and symbol.',
	},
	'calendar.list': {
		riskLevel: 'read',
		description: 'This endpoint returns the market calendar.',
	},
	'calendar.listUs': {
		riskLevel: 'read',
		description:
			'The calendar API serves the full list of market days from 1970 to 2029. It can also be queried by specifying a start and/or end time to narrow down the results. In addition to the dates, the response also contains the specific open and close times for the market days, taking into account early closures.',
	},
	'clock.getUs': {
		riskLevel: 'read',
		description:
			'The clock API serves the current market timestamp, whether or not the market is currently open, as well as the times of the next market open and close.',
	},
	'clock.list': {
		riskLevel: 'read',
		description:
			"This API serves information about multiple markets: the current time, if it's a market day, the current phase of the market, etc.",
	},
	'corporateActions.list': {
		riskLevel: 'read',
		description:
			'This endpoint provides data about the corporate actions for each given symbol over a specified time period. By default (`data_quality=complete`), corporate actions that are still incomplete (for example, missing required fields such as ex-date or CUSIP/ISIN) and have not yet been processed are excluded from the response. Pass `data_quality=all` to also receive those early, incomplete records. Already-processed corporate actions are always returned when `data_quality=complete`, even if they would otherwise be considered incomplete. ⚠️ Warning Currently Alpaca has no guarantees on the creation time of corporate actions. There may be delays in receiving corporate actions from our data providers, and there may be delays in processing and making them available via this API. As a result, corporate actions may not be available immediately after they are announced.',
	},
	'crypto.bars': {
		riskLevel: 'read',
		description:
			'The crypto bars API provides historical aggregates for a list of crypto symbols between the specified dates.',
	},
	'crypto.latestBars': {
		riskLevel: 'read',
		description:
			'The latest multi-bars endpoint returns the latest minute-aggregated historical bar data for each of the crypto symbols provided.',
	},
	'crypto.latestOrderbooks': {
		riskLevel: 'read',
		description:
			'The latest orderbook endpoint returns the latest bid and ask orderbook for the crypto symbols provided.',
	},
	'crypto.latestQuotes': {
		riskLevel: 'read',
		description:
			'The latest quotes endpoint returns the latest bid and ask prices for the crypto symbols provided.',
	},
	'crypto.latestTrades': {
		riskLevel: 'read',
		description:
			'The latest trades endpoint returns the latest trade data for the crypto symbols provided.',
	},
	'crypto.quotes': {
		riskLevel: 'read',
		description:
			'The crypto quotes API provides historical quote data for a list of crypto symbols between the specified dates. The oldest date to retrieve historical quotes of us-1 location is 14th October, 2025 12AM UTC.',
	},
	'crypto.snapshots': {
		riskLevel: 'read',
		description:
			'The snapshots endpoint returns the latest trade, latest quote, latest minute bar, latest daily bar, and previous daily bar data for crypto symbols.',
	},
	'crypto.trades': {
		riskLevel: 'read',
		description:
			'The crypto trades API provides historical trade data for a list of crypto symbols between the specified dates.',
	},
	'eventContracts.bars': {
		riskLevel: 'read',
		description:
			'Returns historical bars for event contracts between the specified timestamps. Results are sorted by symbol first, then timestamp, so a page may contain data for only one symbol. Symbols without data in the requested interval, including unknown symbols, are omitted from the response. Daily, weekly and monthly bars start at midnight New York time. Weeks start on Monday.',
	},
	'eventContracts.latestBars': {
		riskLevel: 'read',
		description:
			'Returns the latest bar for each requested event contract. Symbols without a bar, including unknown symbols, are omitted from the response.',
	},
	'eventContracts.latestQuotes': {
		riskLevel: 'read',
		description:
			'Returns the latest quote for each requested event contract. Symbols without a quote, including unknown symbols, are omitted from the response.',
	},
	'eventContracts.latestTrades': {
		riskLevel: 'read',
		description:
			'Returns the latest trade for each requested event contract. Symbols without a trade, including unknown symbols, are omitted from the response.',
	},
	'eventContracts.listCategories': {
		riskLevel: 'read',
		description:
			'Returns the union of category/tag pairs found across series, grouped by category name.',
	},
	'eventContracts.listContracts': {
		riskLevel: 'read',
		description: 'Returns a paginated list of event contracts.',
	},
	'eventContracts.listEvents': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of events. The categories filter resolves against the parent series only.',
	},
	'eventContracts.listSeries': {
		riskLevel: 'read',
		description: 'Returns a paginated list of event contract series.',
	},
	'eventContracts.quotes': {
		riskLevel: 'read',
		description:
			'Returns historical quotes for event contracts between the specified timestamps. Results are sorted by symbol first, then timestamp, so a page may contain data for only one symbol. Symbols without data in the requested interval, including unknown symbols, are omitted from the response.',
	},
	'eventContracts.snapshots': {
		riskLevel: 'read',
		description:
			'Returns the latest trade, latest quote and the minute, daily and previous daily bars for each requested event contract. Missing fields are omitted. Symbols without any data, including unknown symbols, are omitted from the response.',
	},
	'eventContracts.trades': {
		riskLevel: 'read',
		description:
			'Returns historical trades for event contracts between the specified timestamps. Results are sorted by symbol first, then timestamp, so a page may contain data for only one symbol. Symbols without data in the requested interval, including unknown symbols, are omitted from the response.',
	},
	'fixedIncome.latestPrices': {
		riskLevel: 'read',
		description:
			'This endpoint returns the latest prices for the given fixed income securities.',
	},
	'fixedIncome.latestQuotes': {
		riskLevel: 'read',
		description:
			'This endpoint returns the latest quotes for the given fixed income securities.',
	},
	'internationalStocks.bars': {
		riskLevel: 'read',
		description:
			"The historical bars API provides aggregates for a list of symbols between the specified times. Bars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used. Bars may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied. Daily, weekly and monthly bars start at midnight in the market's time zone. Weekly bars start on the market's first trading day of the week. The bars of each symbol are sorted by timestamp. The order of symbols is not guaranteed. Continue with `next_page_token`.",
	},
	'internationalStocks.latestBars': {
		riskLevel: 'read',
		description:
			'The latest bars endpoint provides the latest minute bar for the given symbols. Bars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used. Latest bars may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.',
	},
	'internationalStocks.latestQuotes': {
		riskLevel: 'read',
		description:
			'The latest quotes endpoint provides the latest best bid and ask prices for the given symbols.',
	},
	'internationalStocks.latestTrades': {
		riskLevel: 'read',
		description:
			'The latest trades endpoint provides the latest trade for the given symbols.',
	},
	'internationalStocks.quotes': {
		riskLevel: 'read',
		description:
			'The historical quotes API provides quote data for a list of symbols between the specified times. The quotes of each symbol are sorted by timestamp. The order of symbols is not guaranteed. Continue with `next_page_token`.',
	},
	'internationalStocks.snapshots': {
		riskLevel: 'read',
		description:
			'The snapshot endpoint provides the latest trade, latest quote, minute bar, daily bar, and previous daily bar for each requested symbol. Bars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used. Trades, bars, and snapshots may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.',
	},
	'internationalStocks.trades': {
		riskLevel: 'read',
		description:
			'The historical trades API provides trade data for a list of symbols between the specified times. The trades of each symbol are sorted by timestamp. The order of symbols is not guaranteed. A page can contain one symbol when that symbol fills `page_size`. Continue with `next_page_token`.',
	},
	'locates.create': {
		riskLevel: 'destructive',
		description:
			'Creates a locate request for a short sale. This endpoint is not available in paper trading. Idempotency: Reusing the same key with the same request returns the original locate response. Reusing the same key with a different request returns HTTP 422. Requests a locate to borrow shares for a short sale (live accounts only; locates carry a fee). Pass `idempotency_key` so a retried request returns the original locate.',
	},
	'locates.get': {
		riskLevel: 'read',
		description:
			'Returns a locate by ID. This endpoint is not available in paper trading.',
	},
	'locates.list': {
		riskLevel: 'read',
		description:
			'Returns locates filtered by status, symbol, or date range. Results are sorted by `created_at` descending, with `id` descending as the tie-breaker. This endpoint is not available in paper trading.',
	},
	'locates.listQuotes': {
		riskLevel: 'read',
		description:
			'Returns locate availability and pricing for one or more symbols. This endpoint is not available in paper trading.',
	},
	'logos.get': {
		riskLevel: 'read',
		description: 'Get the image of the company logo for the given symbol.',
	},
	'news.list': {
		riskLevel: 'read',
		description:
			'Returns the latest news articles across stocks and crypto. By default, returns the latest 10 news articles.',
	},
	'optionContracts.get': {
		riskLevel: 'read',
		description:
			'Get an option contract by symbol or contract ID. The symbol or id should be passed in as a path parameter.',
	},
	'optionContracts.list': {
		riskLevel: 'read',
		description:
			'This endpoint allows you to retrieve a list of option contracts based on various filtering criteria. By default only active contracts that expire before the upcoming weekend are returned.',
	},
	'options.bars': {
		riskLevel: 'read',
		description:
			'The historical option bars API provides aggregates for a list of option symbols between the specified dates. The returned results are sorted by symbol first, then by bar timestamp. This means that you are likely to see only one symbol in your first response if there are enough bars for that symbol to hit the limit you requested. In these situations, if you keep requesting again with the `next_page_token` from the previous response, you will eventually reach the other symbols if any bars were found for them.',
	},
	'options.chain': {
		riskLevel: 'read',
		description:
			'The option chain endpoint provides the latest trade, latest quote, and greeks for each contract symbol of the underlying symbol.',
	},
	'options.conditions': {
		riskLevel: 'read',
		description: 'Returns the mapping between the condition codes and names.',
	},
	'options.exchanges': {
		riskLevel: 'read',
		description:
			'Returns the mapping between the option exchange codes and the corresponding exchange names.',
	},
	'options.latestQuotes': {
		riskLevel: 'read',
		description:
			'The latest multi-quotes endpoint provides the latest bid and ask prices for each given contract symbol.',
	},
	'options.latestTrades': {
		riskLevel: 'read',
		description:
			'The latest multi-trades endpoint provides the latest historical trade data for multiple given contract symbols.',
	},
	'options.snapshots': {
		riskLevel: 'read',
		description:
			'The snapshots endpoint provides the latest trade, latest quote and greeks for each given contract symbol.',
	},
	'options.trades': {
		riskLevel: 'read',
		description:
			'The historical option trades API provides trade data for a list of contract symbols between the specified dates. The returned results are sorted by symbol first then by trade timestamp. This means that you are likely to see only one symbol in your first response if there are enough trades for that symbol to hit the limit you requested. In these situations, if you keep requesting again with the `next_page_token` from the previous response, you will eventually reach the other symbols if any trades were found for them.',
	},
	'orders.cancel': {
		riskLevel: 'destructive',
		description:
			'Attempts to cancel an Open Order. If the order is no longer cancelable, the request will be rejected with status 422; otherwise accepted with return status 204. Cancels one open order; a fill that already happened stays. On a live account this moves real money; the plugin uses the paper host unless the account is set to `live`.',
	},
	'orders.cancelAll': {
		riskLevel: 'destructive',
		description:
			'Attempts to cancel all open orders. A response will be provided for each order that is attempted to be cancelled. If an order is no longer cancelable, the server will respond with status 500 and reject the request. Cancels every open order of the account and answers one result per order (HTTP 207). On a live account this moves real money; the plugin uses the paper host unless the account is set to `live`.',
	},
	'orders.create': {
		riskLevel: 'destructive',
		description:
			'Places a new order for the given account. An order request may be rejected if the account is not authorized for trading, or if the tradable balance is insufficient to fill the order. Places an order to buy or sell a stock, option, crypto pair or event contract. On a live account this moves real money; the plugin uses the paper host unless the account is set to `live`, so the call needs approval. Quantities and prices are decimal strings (`qty: "2"`, `limit_price: "150"`); `notional` buys a dollar amount instead of a quantity.',
	},
	'orders.get': {
		riskLevel: 'read',
		description: 'Retrieves a single order for the given order_id.',
	},
	'orders.getByClientOrderId': {
		riskLevel: 'read',
		description: 'Retrieves a single order specified by the client order ID.',
	},
	'orders.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of orders for the account, filtered by the supplied query parameters.',
	},
	'orders.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a single order with updated parameters. Each parameter overrides the corresponding attribute of the existing order. The other attributes remain the same as the existing order. A success return code from a replaced order does NOT guarantee the existing open order has been replaced. If the existing open order is filled before the replacing (new) order reaches the execution venue, the replacing (new) order is rejected, and these events are sent in the trade_updates stream channel. While an order is being replaced, buying power is reduced by the larger of the two orders that have been placed (the old order being replaced, and the newly placed order to replace it). If you are replacing a buy entry order with a higher limit price than the original order, the buying power is calculated based on the newly placed order. If you are replacing it with a lower limit price, the buying power is calculated based on the old order. Note: Order cannot be replaced when the status is `accepted`, `pending_new`, `pending_cancel` or `pending_replace`. Note: Notional orders for non-IPO asset classes cannot be replaced. Any attempt to modify a non-IPO notional order via this endpoint will be rejected; cancel it and submit a new one instead. Note: IPO indications of interest (`asset_class: "ipo"`) are notional and can be replaced via this endpoint by providing a new `notional` value. `qty` and `notional` are mutually exclusive on a single replace request. Changes the quantity, limit or stop price, trail or time in force of an open order. On a live account this moves real money; the plugin uses the paper host unless the account is set to `live`.',
	},
	'portfolioHistory.get': {
		riskLevel: 'read',
		description:
			'Returns timeseries data about equity and profit/loss (P/L) of the account in requested timespan.',
	},
	'positions.close': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Closes (liquidates) the account's open position for the given symbol. Works for both long and short positions. Closes (liquidates) one open position, all of it or `qty`/`percentage` of it, with a market order. On a live account this moves real money; the plugin uses the paper host unless the account is set to `live`; a sale can't be undone.",
	},
	'positions.closeAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Closes (liquidates) all of the account's open long and short positions. The 207 response contains one result per position: `body` is the closing Order when `status` is 200, otherwise the error describing why that position was not closed. Closes (liquidates) every open position with market orders, and with `cancel_orders: true` cancels open orders first; answers one result per position (HTTP 207). On a live account this moves real money; the plugin uses the paper host unless the account is set to `live`; sales can't be undone.",
	},
	'positions.doNotExercise': {
		riskLevel: 'destructive',
		description:
			'This endpoint enables users to submit a do-not-exercise (DNE) instruction for a held option contract, preventing automatic exercise at expiry. By default, Alpaca will automatically exercise in-the-money (ITM) contracts at expiry. This endpoint allows users to override that behavior. To override this behavior and submit an exercise instruction, please contact our support team. Tells Alpaca not to auto-exercise a held in-the-money option at expiry, so the contract may expire worthless. On a live account this moves real money; the plugin uses the paper host unless the account is set to `live`.',
	},
	'positions.exercise': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"This endpoint enables users to exercise a held option contract, converting it into the underlying asset based on the specified terms. All available held shares of this option contract will be exercised. By default, Alpaca will automatically exercise in-the-money (ITM) contracts at expiry. Exercise requests will be processed immediately once received. Exercise requests submitted between market close and midnight will be rejected to avoid any confusion about when the exercise will settle. To cancel an exercise request or to submit a Do-not-exercise (DNE) instruction, you can use the do-not-exercise endpoint or contact our support team. Exercises a held option contract now. On a live account this moves real money; the plugin uses the paper host unless the account is set to `live`; an exercise can't be undone.",
	},
	'positions.get': {
		riskLevel: 'read',
		description:
			"Retrieves the account's open position for the given symbol or assetId.",
	},
	'positions.list': {
		riskLevel: 'read',
		description:
			"The positions API provides information about an account's current open positions. The response will include information such as cost basis, shares traded, and market value, which will be updated live as price information is updated. Once a position is closed, it will no longer be queryable through this API Retrieves a list of the account's open positions.",
	},
	'screener.mostActives': {
		riskLevel: 'read',
		description:
			'Returns the most active stocks by volume or trade count based on real time SIP data. By default, returns the top 10 symbols by volume.',
	},
	'screener.movers': {
		riskLevel: 'read',
		description:
			"Returns the top market movers (gainers and losers) based on real time SIP data. The change for each symbol is calculated from the previous closing price and the latest closing price. For stocks, the endpoint resets at market open. Until then, it shows the previous market day's movers. The data is split-adjusted. Only tradable symbols in exchanges are included. For crypto, the endpoint resets at midnight.",
	},
	'stocks.auctions': {
		riskLevel: 'read',
		description:
			'The historical auctions endpoint provides auction prices for a list of stock symbols between the specified dates.',
	},
	'stocks.bars': {
		riskLevel: 'read',
		description:
			'The historical stock bars API provides aggregates for a list of stock symbols between the specified dates. The returned results are sorted by symbol first, then by bar timestamp. This means that you are likely to see only one symbol in your first response if there are enough bars for that symbol to hit the limit you requested. In these situations, if you keep requesting again with the `next_page_token` from the previous response, you will eventually reach the other symbols if any bars were found for them.',
	},
	'stocks.conditions': {
		riskLevel: 'read',
		description: 'Returns the mapping between the condition codes and names.',
	},
	'stocks.exchanges': {
		riskLevel: 'read',
		description:
			'Returns the mapping between the stock exchange codes and the corresponding exchange names.',
	},
	'stocks.latestBars': {
		riskLevel: 'read',
		description:
			'The latest bars endpoint provides the latest minute bar for the given ticker symbols.',
	},
	'stocks.latestQuotes': {
		riskLevel: 'read',
		description:
			'The latest quotes endpoint provides the latest best bid and ask prices for the given ticker symbols.',
	},
	'stocks.latestTrades': {
		riskLevel: 'read',
		description:
			'The latest trades endpoint provides the latest trades for the given ticker symbols. Trades with any conditions that causes them to not update the bar price are excluded. For example a trade with condition `I` (odd lot) will never appear on this endpoint. You can find the complete list of excluded conditions in [this FAQ](https://docs.alpaca.markets/docs/market-data-faq#how-are-bars-aggregated).',
	},
	'stocks.quotes': {
		riskLevel: 'read',
		description:
			'The historical stock quotes API provides quote data for a list of stock symbols between the specified dates. The returned results are sorted by symbol first, then by the quote timestamp. This means that you are likely to see only one symbol in your first response if there are enough quotes for that symbol to hit the limit you requested. In these situations, if you keep requesting again with the `next_page_token` from the previous response, you will eventually reach the other symbols if any quotes were found for them.',
	},
	'stocks.snapshots': {
		riskLevel: 'read',
		description:
			'The snapshot endpoint for multiple tickers provides the latest trade, latest quote, minute bar, daily bar, and previous daily bar data for each given ticker symbol.',
	},
	'stocks.symbolAuctions': {
		riskLevel: 'read',
		description:
			'The historical auctions endpoint provides auction prices for the given stock symbol between the specified dates.',
	},
	'stocks.symbolBars': {
		riskLevel: 'read',
		description:
			'The historical stock bars API provides aggregates for the stock symbol between the specified dates.',
	},
	'stocks.symbolLatestBar': {
		riskLevel: 'read',
		description:
			'The latest bar endpoint returns the latest minute bar for the given ticker symbol.',
	},
	'stocks.symbolLatestQuote': {
		riskLevel: 'read',
		description:
			'The latest quote endpoint provides the latest best bid and ask prices for a given ticker symbol.',
	},
	'stocks.symbolLatestTrade': {
		riskLevel: 'read',
		description:
			'The latest trade endpoint provides the latest trade for the given ticker symbol. Trades with any conditions that causes them to not update the bar price are excluded. For example a trade with condition `I` (odd lot) will never appear on this endpoint. You can find the complete list of excluded conditions in [this FAQ](https://docs.alpaca.markets/docs/market-data-faq#how-are-bars-aggregated).',
	},
	'stocks.symbolQuotes': {
		riskLevel: 'read',
		description:
			'The historical stock quotes API provides quote data for a stock symbol between the specified dates.',
	},
	'stocks.symbolSnapshot': {
		riskLevel: 'read',
		description:
			'The snapshot endpoint provides the latest trade, latest quote, minute bar, daily bar, and previous daily bar data for a given ticker symbol.',
	},
	'stocks.symbolTrades': {
		riskLevel: 'read',
		description:
			'The historical stock trades API provides trade data for a stock symbol between the specified dates.',
	},
	'stocks.trades': {
		riskLevel: 'read',
		description:
			'The historical stock trades API provides trade data for a list of stock symbols between the specified dates. The returned results are sorted by symbol first then by trade timestamp. This means that you are likely to see only one symbol in your first response if there are enough trades for that symbol to hit the limit you requested. In these situations, if you keep requesting again with the `next_page_token` from the previous response, you will eventually reach the other symbols if any trades were found for them.',
	},
	'tokenization.getRequest': {
		riskLevel: 'read',
		description:
			'An Authorized Participant can use this endpoint to retrieve a single tokenization request, mint or redeem, by its `tokenization_request_id`.',
	},
	'tokenization.getRequestByClientRequestId': {
		riskLevel: 'read',
		description:
			'An Authorized Participant can use this endpoint to retrieve a single mint tokenization request by their own `client_request_id` -- the AP-supplied label originally passed on the mint request. If the AP has reused a `client_request_id` across multiple requests, the most recently created request is returned.',
	},
	'tokenization.listRequests': {
		riskLevel: 'read',
		description:
			'An Authorized Participant can use this endpoint to list the tokenization requests performed on the Instant Tokenization Network (ITN).',
	},
	'tokenization.mint': {
		riskLevel: 'destructive',
		description:
			'This endpoint is used by an Authorized Participant to request the minting of a tokenized asset. Idempotency: When the `idempotency_key` header is supplied, this endpoint is idempotent. Multiple requests with the same key and identical request body will create only one mint request. A subsequent request returns the previously created request with the same response (no duplicate is created). If the same key is used with a different request body, the API returns `422 Unprocessable Entity`. Recommended for production: Always supply `idempotency_key` when requesting a mint. This allows safe retries on timeouts, network errors, or 5xx responses without risking duplicate requests. Use a client-generated unique value (e.g. UUID). Asks Alpaca to convert an underlying holding into a tokenized asset sent to `wallet_address` (Authorized Participants only). Pass `idempotency_key` so a retried request returns the original one.',
	},
	'walletTransfers.get': {
		riskLevel: 'read',
		description:
			'Returns a specific wallet transfer by passing into the query the transfer_id.',
	},
	'walletTransfers.list': {
		riskLevel: 'read',
		description:
			'Returns an array of all transfers associated with the given account across all wallets.',
	},
	'wallets.estimateTransferFee': {
		riskLevel: 'read',
		description:
			'Returns the estimated on-chain network (gas) fee for a proposed crypto withdrawal at current chain conditions. Pass the `asset`, `from_address`, `to_address`, and `amount` you intend to send; the response reports the network fee that would be charged for the corresponding transaction.',
	},
	'wallets.list': {
		riskLevel: 'read',
		description:
			'Lists wallets for the account given in the path parameter. If an asset is specified and no wallet for the account and asset pair exists one will be created. If no asset is specified only existing wallets will be listed for the account. An account may have at most one wallet per asset.',
	},
	'wallets.searchVasps': {
		riskLevel: 'read',
		description:
			"Search for Virtual Asset Service Providers, or crypto exchanges, on Notabene's network. This endpoint can be used to find the VASP DID for your beneficiary's exchange when submitting travel rule information for your whitelisted wallets. Use the `q` parameter to search for exchanges.",
	},
	'watchlists.addAsset': {
		riskLevel: 'write',
		description:
			'Append an asset for the symbol to the end of watchlist asset list.',
	},
	'watchlists.addAssetByName': {
		riskLevel: 'write',
		description:
			'Append an asset for the symbol to the end of watchlist asset list.',
	},
	'watchlists.create': {
		riskLevel: 'write',
		description: 'Create a new watchlist with initial set of assets.',
	},
	'watchlists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a watchlist. This is a permanent deletion. Deletes the watchlist; it can't be restored.",
	},
	'watchlists.deleteByName': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a watchlist. This is a permanent deletion. Deletes the named watchlist; it can't be restored.",
	},
	'watchlists.get': {
		riskLevel: 'read',
		description: 'Returns a watchlist identified by the ID.',
	},
	'watchlists.getByName': {
		riskLevel: 'read',
		description:
			'You can also call GET, PUT, POST and DELETE with watchlist name with another endpoint /v2/watchlists:by_name and query parameter name=, instead of /v2/watchlists/{watchlist_id} endpoints Returns a watchlist by name.',
	},
	'watchlists.list': {
		riskLevel: 'read',
		description: 'Returns the list of watchlists registered under the account.',
	},
	'watchlists.removeAsset': {
		riskLevel: 'destructive',
		description: 'Delete one entry for an asset by symbol name.',
	},
	'watchlists.update': {
		riskLevel: 'destructive',
		description:
			"Update the name and/or content of watchlist. Replaces the watchlist's name and its whole symbol list.",
	},
	'watchlists.updateByName': {
		riskLevel: 'destructive',
		description:
			"Update the name and/or content of watchlist. Replaces the named watchlist's name (`new_name`) and its whole symbol list; `name` picks the watchlist.",
	},
	'whitelistedAddresses.create': {
		riskLevel: 'destructive',
		description:
			'Submits a new whitelisted withdrawal address for your account. The chain is derived from the supplied asset symbol and address, and the same address cannot be whitelisted twice on the same chain. Where travel rule reporting applies to your account, supply travel rule information for the destination wallet. Use the `Search VASPs` endpoint to find the VASP DID for the destination exchange. For a self-hosted wallet, set `beneficiary_is_self_hosted` to true. If the exchange is not in the directory, provide its information in `beneficiary_manual_entry`. Note that whitelisted addresses must wait at least 24 hours before they can be used as a withdrawal destination. Adds a crypto wallet address withdrawals may go to; once approved, funds can leave the account to it, so the call needs approval.',
	},
	'whitelistedAddresses.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a whitelisted withdrawal address by ID. Subsequent withdrawals targeting the deleted address will be rejected. Removes a crypto withdrawal address from the allowlist.',
	},
	'whitelistedAddresses.list': {
		riskLevel: 'read',
		description:
			'Returns the list of whitelisted withdrawal addresses for your account.',
	},
	'whitelistedAddresses.updateTravelRule': {
		riskLevel: 'destructive',
		description:
			"You are required to supply travel rule information for the crypto wallets you're withdrawing to. It is preferred that you use the `Search VASPs` endpoint to find the VASP DID for the exchange you are withdrawing to, otherwise, if it's a self-hosted wallet, please set `beneficiary_is_self_hosted` to true. If the exchange cannot be found in our directory, please supply the information manually using the `beneficiary_manual_entry` object. Sets the travel rule information (beneficiary, VASP) Alpaca needs before withdrawing to the address.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof alpacaEndpointsNested>;
