import type {
	KalshiOperationInputs as In,
	KalshiOperationOutputs as Out,
} from './operation-types';

// The type names 0.1.x exported, kept so code that imported them still
// compiles. Each one is the generated type of the same operation.

export type ExchangeStatusInput = In['exchange.status'];
export type ExchangeStatusResponse = Out['exchange.status'];
export type ExchangeScheduleInput = In['exchange.schedule'];
export type ExchangeScheduleResponse = Out['exchange.schedule'];
export type MarketsListInput = In['markets.list'];
export type MarketsListResponse = Out['markets.list'];
export type MarketsGetInput = In['markets.get'];
export type MarketsGetResponse = Out['markets.get'];
export type MarketsOrderbookInput = In['markets.orderbook'];
export type MarketsOrderbookResponse = Out['markets.orderbook'];
export type MarketsTradesInput = In['markets.trades'];
export type MarketsTradesResponse = Out['markets.trades'];
export type MarketsCandlesticksInput = In['markets.candlesticks'];
export type MarketsCandlesticksResponse = Out['markets.candlesticks'];
export type EventsListInput = In['events.list'];
export type EventsListResponse = Out['events.list'];
export type EventsGetInput = In['events.get'];
export type EventsGetResponse = Out['events.get'];
export type SeriesListInput = In['series.list'];
export type SeriesListResponse = Out['series.list'];
export type SeriesGetInput = In['series.get'];
export type SeriesGetResponse = Out['series.get'];
export type PortfolioBalanceInput = In['portfolio.balance'];
export type PortfolioBalanceResponse = Out['portfolio.balance'];
export type PortfolioPositionsInput = In['portfolio.positions'];
export type PortfolioPositionsResponse = Out['portfolio.positions'];
export type PortfolioFillsInput = In['portfolio.fills'];
export type PortfolioFillsResponse = Out['portfolio.fills'];
export type PortfolioSettlementsInput = In['portfolio.settlements'];
export type PortfolioSettlementsResponse = Out['portfolio.settlements'];
export type OrdersListInput = In['orders.list'];
export type OrdersListResponse = Out['orders.list'];
export type OrdersGetInput = In['orders.get'];
export type OrdersGetResponse = Out['orders.get'];
export type OrdersCreateInput = In['orders.create'];
export type OrdersCreateResponse = Out['orders.create'];
export type OrdersAmendInput = In['orders.amend'];
export type OrdersAmendResponse = Out['orders.amend'];
export type OrdersCancelInput = In['orders.cancel'];
export type OrdersCancelResponse = Out['orders.cancel'];
export type OrdersBatchCreateInput = In['orders.batchCreate'];
export type OrdersBatchCreateResponse = Out['orders.batchCreate'];

/** 0.1.x's camelCase keys (`ordersCreate`), each the same operation's types. */
export type LegacyKalshiEndpointInputs = {
	exchangeStatus: In['exchange.status'];
	exchangeSchedule: In['exchange.schedule'];
	marketsList: In['markets.list'];
	marketsGet: In['markets.get'];
	marketsOrderbook: In['markets.orderbook'];
	marketsTrades: In['markets.trades'];
	marketsCandlesticks: In['markets.candlesticks'];
	eventsList: In['events.list'];
	eventsGet: In['events.get'];
	seriesList: In['series.list'];
	seriesGet: In['series.get'];
	portfolioBalance: In['portfolio.balance'];
	portfolioPositions: In['portfolio.positions'];
	portfolioFills: In['portfolio.fills'];
	portfolioSettlements: In['portfolio.settlements'];
	ordersList: In['orders.list'];
	ordersGet: In['orders.get'];
	ordersCreate: In['orders.create'];
	ordersAmend: In['orders.amend'];
	ordersCancel: In['orders.cancel'];
	ordersBatchCreate: In['orders.batchCreate'];
};

export type LegacyKalshiEndpointOutputs = {
	exchangeStatus: Out['exchange.status'];
	exchangeSchedule: Out['exchange.schedule'];
	marketsList: Out['markets.list'];
	marketsGet: Out['markets.get'];
	marketsOrderbook: Out['markets.orderbook'];
	marketsTrades: Out['markets.trades'];
	marketsCandlesticks: Out['markets.candlesticks'];
	eventsList: Out['events.list'];
	eventsGet: Out['events.get'];
	seriesList: Out['series.list'];
	seriesGet: Out['series.get'];
	portfolioBalance: Out['portfolio.balance'];
	portfolioPositions: Out['portfolio.positions'];
	portfolioFills: Out['portfolio.fills'];
	portfolioSettlements: Out['portfolio.settlements'];
	ordersList: Out['orders.list'];
	ordersGet: Out['orders.get'];
	ordersCreate: Out['orders.create'];
	ordersAmend: Out['orders.amend'];
	ordersCancel: Out['orders.cancel'];
	ordersBatchCreate: Out['orders.batchCreate'];
};
