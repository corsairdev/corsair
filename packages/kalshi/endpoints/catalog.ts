// Generated with endpoints/operation-types.ts from Kalshi's OpenAPI spec:
// one entry per operation in kalshi-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { kalshiSchemaEntry } from './openapi-schema';
import { createKalshiOperation as op } from './operations';

export const kalshiEndpointsNested = {
	account: {
		apiUsageLevelProgress: op('account.apiUsageLevelProgress'),
		endpointCosts: op('account.endpointCosts'),
		limits: op('account.limits'),
		upgradeApiUsageLevel: op('account.upgradeApiUsageLevel'),
	},
	apiKeys: {
		create: op('apiKeys.create'),
		delete: op('apiKeys.delete'),
		generate: op('apiKeys.generate'),
		list: op('apiKeys.list'),
	},
	communications: {
		blockTrades: {
			accept: op('communications.blockTrades.accept'),
			cancel: op('communications.blockTrades.cancel'),
			list: op('communications.blockTrades.list'),
			propose: op('communications.blockTrades.propose'),
			reject: op('communications.blockTrades.reject'),
		},
		id: op('communications.id'),
		quotes: {
			create: op('communications.quotes.create'),
			list: op('communications.quotes.list'),
		},
		rfqs: {
			create: op('communications.rfqs.create'),
			delete: op('communications.rfqs.delete'),
			get: op('communications.rfqs.get'),
			list: op('communications.rfqs.list'),
			quotes: {
				accept: op('communications.rfqs.quotes.accept'),
				confirm: op('communications.rfqs.quotes.confirm'),
				delete: op('communications.rfqs.quotes.delete'),
				get: op('communications.rfqs.quotes.get'),
			},
		},
	},
	customMarkets: {
		concertCancellation: {
			availability: op('customMarkets.concertCancellation.availability'),
			concerts: op('customMarkets.concertCancellation.concerts'),
			create: op('customMarkets.concertCancellation.create'),
			searchConcerts: op('customMarkets.concertCancellation.searchConcerts'),
		},
		weatherPoint: {
			availability: op('customMarkets.weatherPoint.availability'),
			create: op('customMarkets.weatherPoint.create'),
		},
	},
	events: {
		candlesticks: op('events.candlesticks'),
		feeChanges: op('events.feeChanges'),
		forecastPercentileHistory: op('events.forecastPercentileHistory'),
		get: op('events.get'),
		list: op('events.list'),
		listMultivariate: op('events.listMultivariate'),
		metadata: op('events.metadata'),
	},
	exchange: {
		schedule: op('exchange.schedule'),
		status: op('exchange.status'),
		userDataTimestamp: op('exchange.userDataTimestamp'),
	},
	fcm: {
		fills: op('fcm.fills'),
		orders: op('fcm.orders'),
		positions: {
			list: op('fcm.positions.list'),
			transfer: op('fcm.positions.transfer'),
		},
		subtraders: {
			blockedCategories: {
				get: op('fcm.subtraders.blockedCategories.get'),
				update: op('fcm.subtraders.blockedCategories.update'),
			},
			create: op('fcm.subtraders.create'),
			dailyCap: {
				delete: op('fcm.subtraders.dailyCap.delete'),
				get: op('fcm.subtraders.dailyCap.get'),
				update: op('fcm.subtraders.dailyCap.update'),
			},
			list: op('fcm.subtraders.list'),
		},
	},
	historical: {
		cutoff: op('historical.cutoff'),
		fills: op('historical.fills'),
		markets: {
			candlesticks: op('historical.markets.candlesticks'),
			get: op('historical.markets.get'),
			list: op('historical.markets.list'),
		},
		orders: op('historical.orders'),
		positions: op('historical.positions'),
		trades: op('historical.trades'),
	},
	incentives: {
		dlpPrograms: op('incentives.dlpPrograms'),
		programs: op('incentives.programs'),
		schedules: op('incentives.schedules'),
	},
	liveData: {
		batch: op('liveData.batch'),
		event: op('liveData.event'),
		gameStats: op('liveData.gameStats'),
		get: op('liveData.get'),
		getByMilestone: op('liveData.getByMilestone'),
		weather: op('liveData.weather'),
		weatherCalibrations: op('liveData.weatherCalibrations'),
	},
	markets: {
		batchCandlesticks: op('markets.batchCandlesticks'),
		candlesticks: op('markets.candlesticks'),
		get: op('markets.get'),
		list: op('markets.list'),
		orderbook: op('markets.orderbook'),
		orderbooks: op('markets.orderbooks'),
		trades: op('markets.trades'),
	},
	milestones: {
		get: op('milestones.get'),
		list: op('milestones.list'),
	},
	multivariateCollections: {
		createMarket: op('multivariateCollections.createMarket'),
		get: op('multivariateCollections.get'),
		list: op('multivariateCollections.list'),
	},
	orderGroups: {
		create: op('orderGroups.create'),
		delete: op('orderGroups.delete'),
		get: op('orderGroups.get'),
		list: op('orderGroups.list'),
		reset: op('orderGroups.reset'),
		trigger: op('orderGroups.trigger'),
		updateLimit: op('orderGroups.updateLimit'),
	},
	orders: {
		amend: op('orders.amend'),
		batchCancel: op('orders.batchCancel'),
		batchCreate: op('orders.batchCreate'),
		cancel: op('orders.cancel'),
		cancelAll: op('orders.cancelAll'),
		create: op('orders.create'),
		decrease: op('orders.decrease'),
		get: op('orders.get'),
		list: op('orders.list'),
		queuePosition: op('orders.queuePosition'),
		queuePositions: op('orders.queuePositions'),
	},
	portfolio: {
		balance: op('portfolio.balance'),
		creditHistory: op('portfolio.creditHistory'),
		deposits: op('portfolio.deposits'),
		fills: op('portfolio.fills'),
		positions: op('portfolio.positions'),
		restingOrderValue: op('portfolio.restingOrderValue'),
		settlements: op('portfolio.settlements'),
		subaccounts: {
			balances: op('portfolio.subaccounts.balances'),
			create: op('portfolio.subaccounts.create'),
			getNetting: op('portfolio.subaccounts.getNetting'),
			listTransfers: op('portfolio.subaccounts.listTransfers'),
			transfer: op('portfolio.subaccounts.transfer'),
			updateNetting: op('portfolio.subaccounts.updateNetting'),
		},
		targetAllocation: {
			get: op('portfolio.targetAllocation.get'),
			set: op('portfolio.targetAllocation.set'),
		},
		transfers: {
			create: op('portfolio.transfers.create'),
			get: op('portfolio.transfers.get'),
			list: op('portfolio.transfers.list'),
		},
		withdrawals: op('portfolio.withdrawals'),
	},
	search: {
		filtersBySport: op('search.filtersBySport'),
		tagsByCategories: op('search.tagsByCategories'),
	},
	series: {
		feeChanges: op('series.feeChanges'),
		get: op('series.get'),
		list: op('series.list'),
	},
	structuredTargets: {
		get: op('structuredTargets.get'),
		list: op('structuredTargets.list'),
	},
} as const;

export const kalshiEndpointSchemas = {
	'account.apiUsageLevelProgress': kalshiSchemaEntry(
		'account.apiUsageLevelProgress',
	),
	'account.endpointCosts': kalshiSchemaEntry('account.endpointCosts'),
	'account.limits': kalshiSchemaEntry('account.limits'),
	'account.upgradeApiUsageLevel': kalshiSchemaEntry(
		'account.upgradeApiUsageLevel',
	),
	'apiKeys.create': kalshiSchemaEntry('apiKeys.create'),
	'apiKeys.delete': kalshiSchemaEntry('apiKeys.delete'),
	'apiKeys.generate': kalshiSchemaEntry('apiKeys.generate'),
	'apiKeys.list': kalshiSchemaEntry('apiKeys.list'),
	'communications.blockTrades.accept': kalshiSchemaEntry(
		'communications.blockTrades.accept',
	),
	'communications.blockTrades.cancel': kalshiSchemaEntry(
		'communications.blockTrades.cancel',
	),
	'communications.blockTrades.list': kalshiSchemaEntry(
		'communications.blockTrades.list',
	),
	'communications.blockTrades.propose': kalshiSchemaEntry(
		'communications.blockTrades.propose',
	),
	'communications.blockTrades.reject': kalshiSchemaEntry(
		'communications.blockTrades.reject',
	),
	'communications.id': kalshiSchemaEntry('communications.id'),
	'communications.quotes.create': kalshiSchemaEntry(
		'communications.quotes.create',
	),
	'communications.quotes.list': kalshiSchemaEntry('communications.quotes.list'),
	'communications.rfqs.create': kalshiSchemaEntry('communications.rfqs.create'),
	'communications.rfqs.delete': kalshiSchemaEntry('communications.rfqs.delete'),
	'communications.rfqs.get': kalshiSchemaEntry('communications.rfqs.get'),
	'communications.rfqs.list': kalshiSchemaEntry('communications.rfqs.list'),
	'communications.rfqs.quotes.accept': kalshiSchemaEntry(
		'communications.rfqs.quotes.accept',
	),
	'communications.rfqs.quotes.confirm': kalshiSchemaEntry(
		'communications.rfqs.quotes.confirm',
	),
	'communications.rfqs.quotes.delete': kalshiSchemaEntry(
		'communications.rfqs.quotes.delete',
	),
	'communications.rfqs.quotes.get': kalshiSchemaEntry(
		'communications.rfqs.quotes.get',
	),
	'customMarkets.concertCancellation.availability': kalshiSchemaEntry(
		'customMarkets.concertCancellation.availability',
	),
	'customMarkets.concertCancellation.concerts': kalshiSchemaEntry(
		'customMarkets.concertCancellation.concerts',
	),
	'customMarkets.concertCancellation.create': kalshiSchemaEntry(
		'customMarkets.concertCancellation.create',
	),
	'customMarkets.concertCancellation.searchConcerts': kalshiSchemaEntry(
		'customMarkets.concertCancellation.searchConcerts',
	),
	'customMarkets.weatherPoint.availability': kalshiSchemaEntry(
		'customMarkets.weatherPoint.availability',
	),
	'customMarkets.weatherPoint.create': kalshiSchemaEntry(
		'customMarkets.weatherPoint.create',
	),
	'events.candlesticks': kalshiSchemaEntry('events.candlesticks'),
	'events.feeChanges': kalshiSchemaEntry('events.feeChanges'),
	'events.forecastPercentileHistory': kalshiSchemaEntry(
		'events.forecastPercentileHistory',
	),
	'events.get': kalshiSchemaEntry('events.get'),
	'events.list': kalshiSchemaEntry('events.list'),
	'events.listMultivariate': kalshiSchemaEntry('events.listMultivariate'),
	'events.metadata': kalshiSchemaEntry('events.metadata'),
	'exchange.schedule': kalshiSchemaEntry('exchange.schedule'),
	'exchange.status': kalshiSchemaEntry('exchange.status'),
	'exchange.userDataTimestamp': kalshiSchemaEntry('exchange.userDataTimestamp'),
	'fcm.fills': kalshiSchemaEntry('fcm.fills'),
	'fcm.orders': kalshiSchemaEntry('fcm.orders'),
	'fcm.positions.list': kalshiSchemaEntry('fcm.positions.list'),
	'fcm.positions.transfer': kalshiSchemaEntry('fcm.positions.transfer'),
	'fcm.subtraders.blockedCategories.get': kalshiSchemaEntry(
		'fcm.subtraders.blockedCategories.get',
	),
	'fcm.subtraders.blockedCategories.update': kalshiSchemaEntry(
		'fcm.subtraders.blockedCategories.update',
	),
	'fcm.subtraders.create': kalshiSchemaEntry('fcm.subtraders.create'),
	'fcm.subtraders.dailyCap.delete': kalshiSchemaEntry(
		'fcm.subtraders.dailyCap.delete',
	),
	'fcm.subtraders.dailyCap.get': kalshiSchemaEntry(
		'fcm.subtraders.dailyCap.get',
	),
	'fcm.subtraders.dailyCap.update': kalshiSchemaEntry(
		'fcm.subtraders.dailyCap.update',
	),
	'fcm.subtraders.list': kalshiSchemaEntry('fcm.subtraders.list'),
	'historical.cutoff': kalshiSchemaEntry('historical.cutoff'),
	'historical.fills': kalshiSchemaEntry('historical.fills'),
	'historical.markets.candlesticks': kalshiSchemaEntry(
		'historical.markets.candlesticks',
	),
	'historical.markets.get': kalshiSchemaEntry('historical.markets.get'),
	'historical.markets.list': kalshiSchemaEntry('historical.markets.list'),
	'historical.orders': kalshiSchemaEntry('historical.orders'),
	'historical.positions': kalshiSchemaEntry('historical.positions'),
	'historical.trades': kalshiSchemaEntry('historical.trades'),
	'incentives.dlpPrograms': kalshiSchemaEntry('incentives.dlpPrograms'),
	'incentives.programs': kalshiSchemaEntry('incentives.programs'),
	'incentives.schedules': kalshiSchemaEntry('incentives.schedules'),
	'liveData.batch': kalshiSchemaEntry('liveData.batch'),
	'liveData.event': kalshiSchemaEntry('liveData.event'),
	'liveData.gameStats': kalshiSchemaEntry('liveData.gameStats'),
	'liveData.get': kalshiSchemaEntry('liveData.get'),
	'liveData.getByMilestone': kalshiSchemaEntry('liveData.getByMilestone'),
	'liveData.weather': kalshiSchemaEntry('liveData.weather'),
	'liveData.weatherCalibrations': kalshiSchemaEntry(
		'liveData.weatherCalibrations',
	),
	'markets.batchCandlesticks': kalshiSchemaEntry('markets.batchCandlesticks'),
	'markets.candlesticks': kalshiSchemaEntry('markets.candlesticks'),
	'markets.get': kalshiSchemaEntry('markets.get'),
	'markets.list': kalshiSchemaEntry('markets.list'),
	'markets.orderbook': kalshiSchemaEntry('markets.orderbook'),
	'markets.orderbooks': kalshiSchemaEntry('markets.orderbooks'),
	'markets.trades': kalshiSchemaEntry('markets.trades'),
	'milestones.get': kalshiSchemaEntry('milestones.get'),
	'milestones.list': kalshiSchemaEntry('milestones.list'),
	'multivariateCollections.createMarket': kalshiSchemaEntry(
		'multivariateCollections.createMarket',
	),
	'multivariateCollections.get': kalshiSchemaEntry(
		'multivariateCollections.get',
	),
	'multivariateCollections.list': kalshiSchemaEntry(
		'multivariateCollections.list',
	),
	'orderGroups.create': kalshiSchemaEntry('orderGroups.create'),
	'orderGroups.delete': kalshiSchemaEntry('orderGroups.delete'),
	'orderGroups.get': kalshiSchemaEntry('orderGroups.get'),
	'orderGroups.list': kalshiSchemaEntry('orderGroups.list'),
	'orderGroups.reset': kalshiSchemaEntry('orderGroups.reset'),
	'orderGroups.trigger': kalshiSchemaEntry('orderGroups.trigger'),
	'orderGroups.updateLimit': kalshiSchemaEntry('orderGroups.updateLimit'),
	'orders.amend': kalshiSchemaEntry('orders.amend'),
	'orders.batchCancel': kalshiSchemaEntry('orders.batchCancel'),
	'orders.batchCreate': kalshiSchemaEntry('orders.batchCreate'),
	'orders.cancel': kalshiSchemaEntry('orders.cancel'),
	'orders.cancelAll': kalshiSchemaEntry('orders.cancelAll'),
	'orders.create': kalshiSchemaEntry('orders.create'),
	'orders.decrease': kalshiSchemaEntry('orders.decrease'),
	'orders.get': kalshiSchemaEntry('orders.get'),
	'orders.list': kalshiSchemaEntry('orders.list'),
	'orders.queuePosition': kalshiSchemaEntry('orders.queuePosition'),
	'orders.queuePositions': kalshiSchemaEntry('orders.queuePositions'),
	'portfolio.balance': kalshiSchemaEntry('portfolio.balance'),
	'portfolio.creditHistory': kalshiSchemaEntry('portfolio.creditHistory'),
	'portfolio.deposits': kalshiSchemaEntry('portfolio.deposits'),
	'portfolio.fills': kalshiSchemaEntry('portfolio.fills'),
	'portfolio.positions': kalshiSchemaEntry('portfolio.positions'),
	'portfolio.restingOrderValue': kalshiSchemaEntry(
		'portfolio.restingOrderValue',
	),
	'portfolio.settlements': kalshiSchemaEntry('portfolio.settlements'),
	'portfolio.subaccounts.balances': kalshiSchemaEntry(
		'portfolio.subaccounts.balances',
	),
	'portfolio.subaccounts.create': kalshiSchemaEntry(
		'portfolio.subaccounts.create',
	),
	'portfolio.subaccounts.getNetting': kalshiSchemaEntry(
		'portfolio.subaccounts.getNetting',
	),
	'portfolio.subaccounts.listTransfers': kalshiSchemaEntry(
		'portfolio.subaccounts.listTransfers',
	),
	'portfolio.subaccounts.transfer': kalshiSchemaEntry(
		'portfolio.subaccounts.transfer',
	),
	'portfolio.subaccounts.updateNetting': kalshiSchemaEntry(
		'portfolio.subaccounts.updateNetting',
	),
	'portfolio.targetAllocation.get': kalshiSchemaEntry(
		'portfolio.targetAllocation.get',
	),
	'portfolio.targetAllocation.set': kalshiSchemaEntry(
		'portfolio.targetAllocation.set',
	),
	'portfolio.transfers.create': kalshiSchemaEntry('portfolio.transfers.create'),
	'portfolio.transfers.get': kalshiSchemaEntry('portfolio.transfers.get'),
	'portfolio.transfers.list': kalshiSchemaEntry('portfolio.transfers.list'),
	'portfolio.withdrawals': kalshiSchemaEntry('portfolio.withdrawals'),
	'search.filtersBySport': kalshiSchemaEntry('search.filtersBySport'),
	'search.tagsByCategories': kalshiSchemaEntry('search.tagsByCategories'),
	'series.feeChanges': kalshiSchemaEntry('series.feeChanges'),
	'series.get': kalshiSchemaEntry('series.get'),
	'series.list': kalshiSchemaEntry('series.list'),
	'structuredTargets.get': kalshiSchemaEntry('structuredTargets.get'),
	'structuredTargets.list': kalshiSchemaEntry('structuredTargets.list'),
} satisfies RequiredPluginEndpointSchemas<typeof kalshiEndpointsNested>;

export const kalshiEndpointMeta = {
	'account.apiUsageLevelProgress': {
		riskLevel: 'read',
		description: 'Get Account API Usage Level Volume Progress',
	},
	'account.endpointCosts': {
		riskLevel: 'read',
		description: 'List Non-Default Endpoint Costs',
	},
	'account.limits': {
		riskLevel: 'read',
		description: 'Get Account API Limits',
	},
	'account.upgradeApiUsageLevel': {
		riskLevel: 'write',
		description: 'Upgrade Account API Usage Level',
	},
	'apiKeys.create': {
		riskLevel: 'destructive',
		description: 'Create API Key',
	},
	'apiKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete API Key',
	},
	'apiKeys.generate': {
		riskLevel: 'destructive',
		description: 'Generate API Key',
	},
	'apiKeys.list': {
		riskLevel: 'read',
		description: 'Get API Keys',
	},
	'communications.blockTrades.accept': {
		riskLevel: 'destructive',
		description: 'Accept Block Trade Proposal',
	},
	'communications.blockTrades.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel Block Trade Proposal',
	},
	'communications.blockTrades.list': {
		riskLevel: 'read',
		description: 'Get Block Trade Proposals',
	},
	'communications.blockTrades.propose': {
		riskLevel: 'destructive',
		description: 'Propose Block Trade',
	},
	'communications.blockTrades.reject': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Reject Block Trade Proposal',
	},
	'communications.id': {
		riskLevel: 'read',
		description: 'Get Communications ID',
	},
	'communications.quotes.create': {
		riskLevel: 'destructive',
		description: 'Create Quote',
	},
	'communications.quotes.list': {
		riskLevel: 'read',
		description: 'Get Quotes',
	},
	'communications.rfqs.create': {
		riskLevel: 'destructive',
		description:
			'Create a request for quotes, which other traders see and can quote on. With replace_existing, Kalshi also closes your older RFQs in the same subaccount',
	},
	'communications.rfqs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete RFQ',
	},
	'communications.rfqs.get': {
		riskLevel: 'read',
		description: 'Get RFQ',
	},
	'communications.rfqs.list': {
		riskLevel: 'read',
		description: 'Get RFQs',
	},
	'communications.rfqs.quotes.accept': {
		riskLevel: 'destructive',
		description: 'Accept RFQ Quote',
	},
	'communications.rfqs.quotes.confirm': {
		riskLevel: 'destructive',
		description: 'Confirm RFQ Quote',
	},
	'communications.rfqs.quotes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete RFQ Quote',
	},
	'communications.rfqs.quotes.get': {
		riskLevel: 'read',
		description: 'Get RFQ Quote',
	},
	'customMarkets.concertCancellation.availability': {
		riskLevel: 'read',
		description: 'Get Concert Cancellation Market Availability',
	},
	'customMarkets.concertCancellation.concerts': {
		riskLevel: 'read',
		description: 'Get Concerts',
	},
	'customMarkets.concertCancellation.create': {
		riskLevel: 'write',
		description: 'Create Concert Cancellation Market',
	},
	'customMarkets.concertCancellation.searchConcerts': {
		riskLevel: 'read',
		description: 'Search Concerts',
	},
	'customMarkets.weatherPoint.availability': {
		riskLevel: 'read',
		description: 'Get Weather Point Market Availability',
	},
	'customMarkets.weatherPoint.create': {
		riskLevel: 'write',
		description: 'Create Weather Point Market',
	},
	'events.candlesticks': {
		riskLevel: 'read',
		description: 'Get Event Candlesticks',
	},
	'events.feeChanges': {
		riskLevel: 'read',
		description: 'Get Event Fee Changes',
	},
	'events.forecastPercentileHistory': {
		riskLevel: 'read',
		description: 'Get Event Forecast Percentile History',
	},
	'events.get': {
		riskLevel: 'read',
		description: 'Get an event by ticker',
	},
	'events.list': {
		riskLevel: 'read',
		description: 'List events with filters and cursor pagination',
	},
	'events.listMultivariate': {
		riskLevel: 'read',
		description: 'Get Multivariate Events',
	},
	'events.metadata': {
		riskLevel: 'read',
		description: 'Get Event Metadata',
	},
	'exchange.schedule': {
		riskLevel: 'read',
		description: 'Get the exchange trading schedule and maintenance windows',
	},
	'exchange.status': {
		riskLevel: 'read',
		description:
			'Get whether the exchange and trading are active, per exchange shard',
	},
	'exchange.userDataTimestamp': {
		riskLevel: 'read',
		description: 'Get User Data Timestamp',
	},
	'fcm.fills': {
		riskLevel: 'read',
		description: 'Get FCM Fills',
	},
	'fcm.orders': {
		riskLevel: 'read',
		description: 'Get FCM Orders',
	},
	'fcm.positions.list': {
		riskLevel: 'read',
		description: 'Get FCM Positions',
	},
	'fcm.positions.transfer': {
		riskLevel: 'destructive',
		description: 'Create FCM Position Transfer',
	},
	'fcm.subtraders.blockedCategories.get': {
		riskLevel: 'read',
		description: 'Get FCM Subtrader Blocked Categories',
	},
	'fcm.subtraders.blockedCategories.update': {
		riskLevel: 'write',
		description: 'Update FCM Subtrader Blocked Categories',
	},
	'fcm.subtraders.create': {
		riskLevel: 'write',
		description: 'Create FCM Subtrader',
	},
	'fcm.subtraders.dailyCap.delete': {
		riskLevel: 'destructive',
		description: 'Delete FCM Subtrader Event Contract Daily Cap',
	},
	'fcm.subtraders.dailyCap.get': {
		riskLevel: 'read',
		description: 'Get FCM Subtrader Event Contract Daily Cap',
	},
	'fcm.subtraders.dailyCap.update': {
		riskLevel: 'write',
		description: 'Update FCM Subtrader Event Contract Daily Cap',
	},
	'fcm.subtraders.list': {
		riskLevel: 'read',
		description: 'List FCM Subtraders',
	},
	'historical.cutoff': {
		riskLevel: 'read',
		description: 'Get Historical Cutoff Timestamps',
	},
	'historical.fills': {
		riskLevel: 'read',
		description: 'Get Historical Fills',
	},
	'historical.markets.candlesticks': {
		riskLevel: 'read',
		description: 'Get Historical Market Candlesticks',
	},
	'historical.markets.get': {
		riskLevel: 'read',
		description: 'Get Historical Market',
	},
	'historical.markets.list': {
		riskLevel: 'read',
		description: 'Get Historical Markets',
	},
	'historical.orders': {
		riskLevel: 'read',
		description: 'Get Historical Orders',
	},
	'historical.positions': {
		riskLevel: 'read',
		description: 'Get Historical Positions',
	},
	'historical.trades': {
		riskLevel: 'read',
		description: 'Get Historical Trades',
	},
	'incentives.dlpPrograms': {
		riskLevel: 'read',
		description:
			"List designated liquidity provider programs. In Kalshi's spec, but every Kalshi host answered 404 on 2026-12-04, so expect Not Found until Kalshi serves it",
	},
	'incentives.programs': {
		riskLevel: 'read',
		description: 'Get Incentives',
	},
	'incentives.schedules': {
		riskLevel: 'read',
		description: 'Get Incentive Schedules',
	},
	'liveData.batch': {
		riskLevel: 'read',
		description: 'Get Multiple Live Data',
	},
	'liveData.event': {
		riskLevel: 'read',
		description: 'Get Event Live Data',
	},
	'liveData.gameStats': {
		riskLevel: 'read',
		description: 'Get Game Stats',
	},
	'liveData.get': {
		riskLevel: 'read',
		description: 'Get Live Data (with type)',
	},
	'liveData.getByMilestone': {
		riskLevel: 'read',
		description: 'Get Live Data',
	},
	'liveData.weather': {
		riskLevel: 'read',
		description: 'Get Weather Index',
	},
	'liveData.weatherCalibrations': {
		riskLevel: 'read',
		description: 'Get Weather Index Calibrations',
	},
	'markets.batchCandlesticks': {
		riskLevel: 'read',
		description: 'Batch Get Market Candlesticks',
	},
	'markets.candlesticks': {
		riskLevel: 'read',
		description:
			'Get OHLC candlesticks for a market over a time range, by minute, hour or day',
	},
	'markets.get': {
		riskLevel: 'read',
		description:
			'Get a market by ticker, including its price ranges and exchange_index (shard)',
	},
	'markets.list': {
		riskLevel: 'read',
		description:
			'List markets with filters and cursor pagination; each market carries its exchange_index',
	},
	'markets.orderbook': {
		riskLevel: 'read',
		description: 'Get the order book for a market',
	},
	'markets.orderbooks': {
		riskLevel: 'read',
		description: 'Get Multiple Market Orderbooks',
	},
	'markets.trades': {
		riskLevel: 'read',
		description: 'List recent trades, optionally for one market',
	},
	'milestones.get': {
		riskLevel: 'read',
		description: 'Get Milestone',
	},
	'milestones.list': {
		riskLevel: 'read',
		description: 'Get Milestones',
	},
	'multivariateCollections.createMarket': {
		riskLevel: 'write',
		description: 'Create Market In Multivariate Event Collection',
	},
	'multivariateCollections.get': {
		riskLevel: 'read',
		description: 'Get Multivariate Event Collection',
	},
	'multivariateCollections.list': {
		riskLevel: 'read',
		description: 'Get Multivariate Event Collections',
	},
	'orderGroups.create': {
		riskLevel: 'write',
		description: 'Create Order Group',
	},
	'orderGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Order Group',
	},
	'orderGroups.get': {
		riskLevel: 'read',
		description: 'Get Order Group',
	},
	'orderGroups.list': {
		riskLevel: 'read',
		description: 'Get Order Groups',
	},
	'orderGroups.reset': {
		riskLevel: 'write',
		description: 'Reset Order Group',
	},
	'orderGroups.trigger': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Trigger Order Group',
	},
	'orderGroups.updateLimit': {
		riskLevel: 'destructive',
		description:
			"Change an order group's contract limit. If the group has already reached the new limit, Kalshi triggers it and cancels every resting order in the group",
	},
	'orders.amend': {
		riskLevel: 'destructive',
		description:
			"Change an existing order's price or size; a new price can fill at once. Spends real money when the environment is production.",
	},
	'orders.batchCancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel several resting orders in one request',
	},
	'orders.batchCreate': {
		riskLevel: 'destructive',
		description:
			"Place several orders in one request; each order that fails carries its own error in the response. Spends real money when the environment is production. Kalshi keeps a separate balance per exchange shard (exchange_index: 0 default, 1 combos, 2 crypto and commodities, 3 tennis, baseball and basketball); an API order is paid only from the balance on its market's shard.",
	},
	'orders.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Cancel a resting order's remaining contracts; a cancelled order can't be restored",
	},
	'orders.cancelAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Cancel every resting order on the account, or only one subaccount's",
	},
	'orders.create': {
		riskLevel: 'destructive',
		description:
			"Place an order. Spends real money when the environment is production. Kalshi keeps a separate balance per exchange shard (exchange_index: 0 default, 1 combos, 2 crypto and commodities, 3 tennis, baseball and basketball); an API order is paid only from the balance on its market's shard. If it fails with insufficient_balance, move cash to that shard first with portfolio.transfers.create",
	},
	'orders.decrease': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Reduce the remaining size of a resting order without changing its price or queue place',
	},
	'orders.get': {
		riskLevel: 'read',
		description: 'Get a single order by ID',
	},
	'orders.list': {
		riskLevel: 'read',
		description:
			'List orders, optionally filtered by status, market or exchange shard',
	},
	'orders.queuePosition': {
		riskLevel: 'read',
		description: 'Get Order Queue Position',
	},
	'orders.queuePositions': {
		riskLevel: 'read',
		description: 'Get Queue Positions for Orders',
	},
	'portfolio.balance': {
		riskLevel: 'read',
		description:
			'Get the account balance and portfolio value. exchange_index narrows balance and portfolio value to one exchange shard; balance_breakdown always lists every shard, summed over all subaccounts',
	},
	'portfolio.creditHistory': {
		riskLevel: 'read',
		description: 'Get Credit History',
	},
	'portfolio.deposits': {
		riskLevel: 'read',
		description: 'Get Deposits',
	},
	'portfolio.fills': {
		riskLevel: 'read',
		description: 'List order fills for the account',
	},
	'portfolio.positions': {
		riskLevel: 'read',
		description:
			'List market and event positions. Includes closed markets awaiting settlement and fully exited positions, so not every row is open exposure',
	},
	'portfolio.restingOrderValue': {
		riskLevel: 'read',
		description: 'Get Total Resting Order Value',
	},
	'portfolio.settlements': {
		riskLevel: 'read',
		description: 'List settled positions for the account',
	},
	'portfolio.subaccounts.balances': {
		riskLevel: 'read',
		description: 'Get All Subaccount Balances',
	},
	'portfolio.subaccounts.create': {
		riskLevel: 'write',
		description: 'Create Subaccount',
	},
	'portfolio.subaccounts.getNetting': {
		riskLevel: 'read',
		description: 'Get Subaccount Netting',
	},
	'portfolio.subaccounts.listTransfers': {
		riskLevel: 'read',
		description: 'Get Subaccount Transfers',
	},
	'portfolio.subaccounts.transfer': {
		riskLevel: 'write',
		description:
			'Move cash between subaccounts on one exchange shard. amount_cents is in cents (not centicents)',
	},
	'portfolio.subaccounts.updateNetting': {
		riskLevel: 'write',
		description: 'Update Subaccount Netting',
	},
	'portfolio.targetAllocation.get': {
		riskLevel: 'read',
		description:
			'Get the target split of cash across exchange shards Kalshi rebalances to, if one is set',
	},
	'portfolio.targetAllocation.set': {
		riskLevel: 'write',
		description:
			'Set the percent of cash Kalshi keeps on each exchange shard (must add up to 100); Kalshi then rebalances every 10 seconds when at least $100 needs to move. An empty allocations list turns it off',
	},
	'portfolio.transfers.create': {
		riskLevel: 'write',
		description:
			'Move cash between exchange shards of your own account (Kalshi calls it an intra account transfer), e.g. from shard 0 to shard 3 before trading basketball markets. amount is in centicents: $1 = 10000. The transfer completes asynchronously; check it with portfolio.transfers.get',
	},
	'portfolio.transfers.get': {
		riskLevel: 'read',
		description:
			'Get one transfer between exchange shards, with its status (pending, complete or failed)',
	},
	'portfolio.transfers.list': {
		riskLevel: 'read',
		description: 'List transfers between exchange shards, newest first',
	},
	'portfolio.withdrawals': {
		riskLevel: 'read',
		description: 'Get Withdrawals',
	},
	'search.filtersBySport': {
		riskLevel: 'read',
		description: 'Get Filters for Sports',
	},
	'search.tagsByCategories': {
		riskLevel: 'read',
		description: 'Get Tags for Series Categories',
	},
	'series.feeChanges': {
		riskLevel: 'read',
		description: 'Get Series Fee Changes',
	},
	'series.get': {
		riskLevel: 'read',
		description: 'Get a series by ticker',
	},
	'series.list': {
		riskLevel: 'read',
		description: 'List event series, optionally by category or tags',
	},
	'structuredTargets.get': {
		riskLevel: 'read',
		description: 'Get Structured Target',
	},
	'structuredTargets.list': {
		riskLevel: 'read',
		description: 'Get Structured Targets',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof kalshiEndpointsNested>;
