import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { KrakenContext } from '../index';
import { routes } from './routes';
import {
	krakenEndpointInputSchemas as inputs,
	krakenEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

export function operation<K extends Id>(
	id: K,
): CorsairEndpoint<KrakenContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Kraken ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') ||
						(input.error.issues[0]?.code === 'unrecognized_keys'
							? input.error.issues[0].keys[0]
							: 'request')),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Kraken ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	markets: {
		getServerTime: operation('markets.getServerTime'),
		getSystemStatus: operation('markets.getSystemStatus'),
		getMaintenanceSchedule: operation('markets.getMaintenanceSchedule'),
		getAssetInfo: operation('markets.getAssetInfo'),
		getTradableAssetPairs: operation('markets.getTradableAssetPairs'),
		getTickerInformation: operation('markets.getTickerInformation'),
		getOHLCData: operation('markets.getOHLCData'),
		getOrderBook: operation('markets.getOrderBook'),
		getLevel3OrderBook: operation('markets.getLevel3OrderBook'),
		getGroupedOrderBook: operation('markets.getGroupedOrderBook'),
		getRecentTrades: operation('markets.getRecentTrades'),
		getRecentSpreads: operation('markets.getRecentSpreads'),
	},
	account: {
		getAccountBalance: operation('account.getAccountBalance'),
		getExtendedBalance: operation('account.getExtendedBalance'),
		getCreditLines: operation('account.getCreditLines'),
		getTradeBalance: operation('account.getTradeBalance'),
		getOpenOrders: operation('account.getOpenOrders'),
		getClosedOrders: operation('account.getClosedOrders'),
		getOrdersInfo: operation('account.getOrdersInfo'),
		getOrderAmends: operation('account.getOrderAmends'),
		getTradeHistory: operation('account.getTradeHistory'),
		getTradesInfo: operation('account.getTradesInfo'),
		getOpenPositions: operation('account.getOpenPositions'),
		getLedgers: operation('account.getLedgers'),
		getLedgersInfo: operation('account.getLedgersInfo'),
		getTradeVolume: operation('account.getTradeVolume'),
		listWalletAccounts: operation('account.listWalletAccounts'),
	},
	exports: {
		addExport: operation('exports.addExport'),
		exportStatus: operation('exports.exportStatus'),
		retrieveExport: operation('exports.retrieveExport'),
		removeExport: operation('exports.removeExport'),
	},
	access: {
		checkSpotKey: operation('access.checkSpotKey'),
		checkFuturesKey: operation('access.checkFuturesKey'),
		check: operation('access.check'),
	},
	orders: {
		addOrder: operation('orders.addOrder'),
		amendOrder: operation('orders.amendOrder'),
		cancelOrder: operation('orders.cancelOrder'),
		cancelAllOrders: operation('orders.cancelAllOrders'),
		cancelAllOrdersAfter: operation('orders.cancelAllOrdersAfter'),
		addOrderBatch: operation('orders.addOrderBatch'),
		cancelOrderBatch: operation('orders.cancelOrderBatch'),
		addGroup: operation('orders.addGroup'),
		cancelGroup: operation('orders.cancelGroup'),
	},
	strategies: {
		addStrategy: operation('strategies.addStrategy'),
		cancelStrategy: operation('strategies.cancelStrategy'),
		getOpenStrategies: operation('strategies.getOpenStrategies'),
		queryStrategies: operation('strategies.queryStrategies'),
		getClosedStrategies: operation('strategies.getClosedStrategies'),
	},
	funding: {
		calculateFees: operation('funding.calculateFees'),
		claimDepositAddress: operation('funding.claimDepositAddress'),
		listAddresses: operation('funding.listAddresses'),
		createAddress: operation('funding.createAddress'),
		listWithdrawals: operation('funding.listWithdrawals'),
		createWithdrawal: operation('funding.createWithdrawal'),
		updateAddress: operation('funding.updateAddress'),
		deleteAddress: operation('funding.deleteAddress'),
		listAssets: operation('funding.listAssets'),
		listClaimedAddresses: operation('funding.listClaimedAddresses'),
		listDepositLimits: operation('funding.listDepositLimits'),
		listDeposits: operation('funding.listDeposits'),
		listMethods: operation('funding.listMethods'),
		listNetworks: operation('funding.listNetworks'),
		listWithdrawalLimits: operation('funding.listWithdrawalLimits'),
	},
	transfers: {
		createAccountTransfer: operation('transfers.createAccountTransfer'),
	},
	subaccounts: {
		createSubaccount: operation('subaccounts.createSubaccount'),
		accountTransfer: operation('subaccounts.accountTransfer'),
		listAccountTransfers: operation('subaccounts.listAccountTransfers'),
	},
	earn: {
		allocateStrategy: operation('earn.allocateStrategy'),
		deallocateStrategy: operation('earn.deallocateStrategy'),
		getAllocateStrategyStatus: operation('earn.getAllocateStrategyStatus'),
		getDeallocateStrategyStatus: operation('earn.getDeallocateStrategyStatus'),
		listStrategies: operation('earn.listStrategies'),
		listAllocations: operation('earn.listAllocations'),
	},
	transparency: {
		getPreTrade: operation('transparency.getPreTrade'),
		getPostTrade: operation('transparency.getPostTrade'),
	},
	futuresMargin: {
		getPnlCurrencyPreference: operation(
			'futuresMargin.getPnlCurrencyPreference',
		),
		setPnlCurrencyPreference: operation(
			'futuresMargin.setPnlCurrencyPreference',
		),
		deletePnlCurrencyPreference: operation(
			'futuresMargin.deletePnlCurrencyPreference',
		),
		getLeverageSetting: operation('futuresMargin.getLeverageSetting'),
		setLeverageSetting: operation('futuresMargin.setLeverageSetting'),
	},
	futuresSettings: {
		getRfqAssignmentMaxLeverage: operation(
			'futuresSettings.getRfqAssignmentMaxLeverage',
		),
		updateRfqAssignmentMaxLeverage: operation(
			'futuresSettings.updateRfqAssignmentMaxLeverage',
		),
		deleteRfqAssignmentMaxLeverage: operation(
			'futuresSettings.deleteRfqAssignmentMaxLeverage',
		),
		getSelfTradeStrategy: operation('futuresSettings.getSelfTradeStrategy'),
		setSelfTradeStrategy: operation('futuresSettings.setSelfTradeStrategy'),
		getOptionsMmGreekLimits: operation(
			'futuresSettings.getOptionsMmGreekLimits',
		),
		setOptionsMmGreekLimits: operation(
			'futuresSettings.setOptionsMmGreekLimits',
		),
		deleteOptionsMmGreekLimits: operation(
			'futuresSettings.deleteOptionsMmGreekLimits',
		),
	},
	futuresAccount: {
		getAccounts: operation('futuresAccount.getAccounts'),
		getNotifications: operation('futuresAccount.getNotifications'),
		getOpenPositions: operation('futuresAccount.getOpenPositions'),
		getUnwindQueue: operation('futuresAccount.getUnwindQueue'),
		getPortfolioMarginingParameters: operation(
			'futuresAccount.getPortfolioMarginingParameters',
		),
		simulatePortfolio: operation('futuresAccount.simulatePortfolio'),
		simulateIv: operation('futuresAccount.simulateIv'),
	},
	futuresOrders: {
		sendBatchOrder: operation('futuresOrders.sendBatchOrder'),
		cancelAllOrders: operation('futuresOrders.cancelAllOrders'),
		cancelAllOrdersAfter: operation('futuresOrders.cancelAllOrdersAfter'),
		cancelOrder: operation('futuresOrders.cancelOrder'),
		editOrder: operation('futuresOrders.editOrder'),
		getOpenOrders: operation('futuresOrders.getOpenOrders'),
		sendOrder: operation('futuresOrders.sendOrder'),
		getOrderStatus: operation('futuresOrders.getOrderStatus'),
	},
	futuresHistory: {
		getFills: operation('futuresHistory.getFills'),
		getExecutionEvents: operation('futuresHistory.getExecutionEvents'),
		getOrderEvents: operation('futuresHistory.getOrderEvents'),
		getRestTransactionEvents: operation(
			'futuresHistory.getRestTransactionEvents',
		),
		getTriggerEvents: operation('futuresHistory.getTriggerEvents'),
		getPositionEvents: operation('futuresHistory.getPositionEvents'),
		accountLog: operation('futuresHistory.accountLog'),
		accountLogCsv: operation('futuresHistory.accountLogCsv'),
	},
	futuresMarkets: {
		getHistory: operation('futuresMarkets.getHistory'),
		getOrderbook: operation('futuresMarkets.getOrderbook'),
		getTickers: operation('futuresMarkets.getTickers'),
		getTicker: operation('futuresMarkets.getTicker'),
		historicalFundingRates: operation('futuresMarkets.historicalFundingRates'),
	},
	instruments: {
		getInstruments: operation('instruments.getInstruments'),
		getTradingInstruments: operation('instruments.getTradingInstruments'),
		instrumentsStatus: operation('instruments.instrumentsStatus'),
		instrumentStatus: operation('instruments.instrumentStatus'),
	},
	futuresSubaccounts: {
		getSubaccountTradingCapability: operation(
			'futuresSubaccounts.getSubaccountTradingCapability',
		),
		updateSubaccountTradingCapability: operation(
			'futuresSubaccounts.updateSubaccountTradingCapability',
		),
		listSubaccounts: operation('futuresSubaccounts.listSubaccounts'),
	},
	futuresTransfers: {
		transfer: operation('futuresTransfers.transfer'),
		subAccountTransfer: operation('futuresTransfers.subAccountTransfer'),
		getTransferableAssets: operation('futuresTransfers.getTransferableAssets'),
	},
	assignments: {
		getAssignmentProgramCurrent: operation(
			'assignments.getAssignmentProgramCurrent',
		),
		addAssignmentProgram: operation('assignments.addAssignmentProgram'),
		deleteAssignmentProgram: operation('assignments.deleteAssignmentProgram'),
		getAssignmentProgramHistory: operation(
			'assignments.getAssignmentProgramHistory',
		),
	},
	quotes: {
		getOpenRfqs: operation('quotes.getOpenRfqs'),
		getRfq: operation('quotes.getRfq'),
		getOpenRfqOffers: operation('quotes.getOpenRfqOffers'),
		getClosedRfqOffers: operation('quotes.getClosedRfqOffers'),
		placeRfqOffer: operation('quotes.placeRfqOffer'),
		cancelRfqOffer: operation('quotes.cancelRfqOffer'),
		getOpenRfqsForAccount: operation('quotes.getOpenRfqsForAccount'),
		createUserRfq: operation('quotes.createUserRfq'),
		cancelUserRfq: operation('quotes.cancelUserRfq'),
		acceptRfqOffer: operation('quotes.acceptRfqOffer'),
	},
	marketHistory: {
		getPublicExecutionEvents: operation(
			'marketHistory.getPublicExecutionEvents',
		),
		getPublicOrderEvents: operation('marketHistory.getPublicOrderEvents'),
		getPublicPriceEvents: operation('marketHistory.getPublicPriceEvents'),
	},
	charts: {
		tickTypes: operation('charts.tickTypes'),
		symbols: operation('charts.symbols'),
		resolutions: operation('charts.resolutions'),
		candles: operation('charts.candles'),
	},
	analytics: {
		liquidityPoolStats: operation('analytics.liquidityPoolStats'),
		marketAnalytics: operation('analytics.marketAnalytics'),
	},
};
