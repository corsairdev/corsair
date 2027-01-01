import * as run from './operations';

export const zerodhaEndpointsNested = {
	account: {
		profile: run.accountProfile,
		margins: run.accountMargins,
		session: run.accountSession,
	},
	portfolio: {
		holdings: run.portfolioHoldings,
		holdingsSummary: run.portfolioHoldingsSummary,
		positions: run.portfolioPositions,
		mutualFunds: run.portfolioMutualFunds,
	},
	orders: {
		list: run.ordersList,
		history: run.ordersHistory,
		trades: run.ordersTrades,
		allTrades: run.ordersAllTrades,
		place: run.ordersPlace,
		modify: run.ordersModify,
		cancel: run.ordersCancel,
		approvalStatus: run.ordersApprovalStatus,
		permissions: run.ordersPermissions,
	},
	gtt: {
		list: run.gttList,
		place: run.gttPlace,
		placeTwoLeg: run.gttPlaceTwoLeg,
		modify: run.gttModify,
		modifyTwoLeg: run.gttModifyTwoLeg,
		delete: run.gttDelete,
	},
	alerts: {
		list: run.alertsList,
		get: run.alertsGet,
		create: run.alertsCreate,
		createWithOrders: run.alertsCreateWithOrders,
		modify: run.alertsModify,
		modifyWithOrders: run.alertsModifyWithOrders,
		delete: run.alertsDelete,
	},
	market: {
		quote: run.marketQuote,
		lastPrice: run.marketLastPrice,
		ohlc: run.marketOhlc,
		historical: run.marketHistorical,
		search: run.marketSearch,
		optionChain: run.marketOptionChain,
	},
} as const;

export * from './types';
