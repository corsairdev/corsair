// Generated from Kalshi's OpenAPI spec (docs.kalshi.com/openapi.yaml 3.39.0,
// fetched 2026-12-04); kalshi-manifest.json is the same contract as JSON.
// Inputs are the parameters and body fields in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type KalshiJsonValue =
	| null
	| boolean
	| number
	| string
	| KalshiJsonValue[]
	| { [key: string]: KalshiJsonValue | undefined };

export const KALSHI_OPERATION_IDS = [
	'account.apiUsageLevelProgress',
	'account.endpointCosts',
	'account.limits',
	'account.upgradeApiUsageLevel',
	'apiKeys.create',
	'apiKeys.delete',
	'apiKeys.generate',
	'apiKeys.list',
	'communications.blockTrades.accept',
	'communications.blockTrades.cancel',
	'communications.blockTrades.list',
	'communications.blockTrades.propose',
	'communications.blockTrades.reject',
	'communications.id',
	'communications.quotes.create',
	'communications.quotes.list',
	'communications.rfqs.create',
	'communications.rfqs.delete',
	'communications.rfqs.get',
	'communications.rfqs.list',
	'communications.rfqs.quotes.accept',
	'communications.rfqs.quotes.confirm',
	'communications.rfqs.quotes.delete',
	'communications.rfqs.quotes.get',
	'customMarkets.concertCancellation.availability',
	'customMarkets.concertCancellation.concerts',
	'customMarkets.concertCancellation.create',
	'customMarkets.concertCancellation.searchConcerts',
	'customMarkets.weatherPoint.availability',
	'customMarkets.weatherPoint.create',
	'events.candlesticks',
	'events.feeChanges',
	'events.forecastPercentileHistory',
	'events.get',
	'events.list',
	'events.listMultivariate',
	'events.metadata',
	'exchange.schedule',
	'exchange.status',
	'exchange.userDataTimestamp',
	'fcm.fills',
	'fcm.orders',
	'fcm.positions.list',
	'fcm.positions.transfer',
	'fcm.subtraders.blockedCategories.get',
	'fcm.subtraders.blockedCategories.update',
	'fcm.subtraders.create',
	'fcm.subtraders.dailyCap.delete',
	'fcm.subtraders.dailyCap.get',
	'fcm.subtraders.dailyCap.update',
	'fcm.subtraders.list',
	'historical.cutoff',
	'historical.fills',
	'historical.markets.candlesticks',
	'historical.markets.get',
	'historical.markets.list',
	'historical.orders',
	'historical.positions',
	'historical.trades',
	'incentives.dlpPrograms',
	'incentives.programs',
	'incentives.schedules',
	'liveData.batch',
	'liveData.event',
	'liveData.gameStats',
	'liveData.get',
	'liveData.getByMilestone',
	'liveData.weather',
	'liveData.weatherCalibrations',
	'markets.batchCandlesticks',
	'markets.candlesticks',
	'markets.get',
	'markets.list',
	'markets.orderbook',
	'markets.orderbooks',
	'markets.trades',
	'milestones.get',
	'milestones.list',
	'multivariateCollections.createMarket',
	'multivariateCollections.get',
	'multivariateCollections.list',
	'orderGroups.create',
	'orderGroups.delete',
	'orderGroups.get',
	'orderGroups.list',
	'orderGroups.reset',
	'orderGroups.trigger',
	'orderGroups.updateLimit',
	'orders.amend',
	'orders.batchCancel',
	'orders.batchCreate',
	'orders.cancel',
	'orders.cancelAll',
	'orders.create',
	'orders.decrease',
	'orders.get',
	'orders.list',
	'orders.queuePosition',
	'orders.queuePositions',
	'portfolio.balance',
	'portfolio.creditHistory',
	'portfolio.deposits',
	'portfolio.fills',
	'portfolio.positions',
	'portfolio.restingOrderValue',
	'portfolio.settlements',
	'portfolio.subaccounts.balances',
	'portfolio.subaccounts.create',
	'portfolio.subaccounts.getNetting',
	'portfolio.subaccounts.listTransfers',
	'portfolio.subaccounts.transfer',
	'portfolio.subaccounts.updateNetting',
	'portfolio.targetAllocation.get',
	'portfolio.targetAllocation.set',
	'portfolio.transfers.create',
	'portfolio.transfers.get',
	'portfolio.transfers.list',
	'portfolio.withdrawals',
	'search.filtersBySport',
	'search.tagsByCategories',
	'series.feeChanges',
	'series.get',
	'series.list',
	'structuredTargets.get',
	'structuredTargets.list',
] as const;

export type KalshiOperationId = (typeof KALSHI_OPERATION_IDS)[number];

/** Scope granted to an API key. Parent scopes grant broad access; for example, `read` grants all read endpoints and `write` grants all write endpoints. Child scopes such as `read::block_trade_accept`, `read::portfolio_balance`, `write::trade`, `write::transfer`, `write::fcm_risk` (FCM subtrader… */
export type KalshiApiKeyScopeInput =
	| 'read'
	| 'write'
	| 'read::block_trade_accept'
	| 'read::portfolio_balance'
	| 'write::trade'
	| 'write::transfer'
	| 'write::fcm_risk'
	| 'write::block_trade_accept';

/** Signature algorithm of an API key pair. `rsa` - 2048-bit RSA; requests are signed with RSA-PSS SHA-256. `ed25519` - Ed25519 (RFC 8032) signatures over the same pre-sign text, with lower client-side signing cost. Defaults to `rsa` when omitted from a generate request, for compatibility with… */
export type KalshiApiKeyTypeInput = 'rsa' | 'ed25519';

/** Side of the book for an order or trade. For event markets, this refers to the YES leg only: `bid` means buy YES, `ask` means sell YES. (Selling YES is economically equivalent to buying NO at `1 - price`, but this endpoint quotes everything from the YES side.) */
export type KalshiBookSideInput = 'bid' | 'ask';

/** What a concert cancellation market pays on: what the show's listing first shows from the market's creation to the show's scheduled start (the market's close time is one minute before it), whatever the listing says afterwards. - `postponed`: Yes when the show is postponed, or moved to a later… */
export type KalshiConcertCoverInput = 'postponed' | 'cancelled' | 'either';

export type KalshiCreateOrderV2RequestInput = {
	ticker: string;
	/** Optional client-assigned ID, up to 64 characters from letters, digits and `_ - : + = /`. It must be unique per subaccount on the market's exchange shard while the order is open. See [Order Errors](/getting_started/order_errors#client-order-ids). */
	client_order_id?: string;
	side: KalshiBookSideInput;
	/** String representation of the order quantity in contracts. */
	count: KalshiFixedPointCountInput;
	/** Price for the order in fixed-point dollars. */
	price: KalshiFixedPointDollarsInput;
	/** Optional Unix timestamp in seconds for when the order expires. To place an expiring order, set `time_in_force` to `good_till_canceled` and provide this `expiration_time`. `GTT` is an internal execution type and is not a valid API value for `time_in_force`. The `immediate_or_cancel` time-in-force… */
	expiration_time?: number;
	/** Specifies how long the order remains active. Use `good_till_canceled` with `expiration_time` for an order that should rest until a specific expiration time; without `expiration_time`, `good_till_canceled` is a true good-till-canceled order. `GTT` is not a valid API value. */
	time_in_force: 'fill_or_kill' | 'good_till_canceled' | 'immediate_or_cancel';
	post_only?: boolean;
	self_trade_prevention_type?: KalshiSelfTradePreventionTypeInput;
	/** If this flag is set to true, the order will be canceled if the order is open and trading on the exchange is paused for any reason. */
	cancel_order_on_pause?: boolean;
	/** Specifies whether the order place count should be capped by the member's current position. Orders with reduce_only set to true will be rejected unless time_in_force is immediate_or_cancel. */
	reduce_only?: boolean;
	/** The subaccount number to use for this order. 0 is the primary subaccount. Subaccount-restricted API keys must omit this field or pass their locked subaccount. */
	subaccount?: number;
	/** The order group this order is part of */
	order_group_id?: string;
	/** Exchange shard index. If omitted, auto-routes when ticker is provided; otherwise defaults to 0. Use -1 to require auto-routing by ticker. */
	exchange_index?: KalshiExchangeIndexInput;
};

/** Identifier for an exchange shard. */
export type KalshiExchangeIndexInput = number;

/** The exchange instance type */
export type KalshiExchangeInstanceInput = 'event_contract' | 'margined';

/** Fixed-point contract count string (2 decimals, e.g., "10.00"; referred to as "fp" in field names). Requests accept 0-2 decimal places (e.g., "10", "10.0", "10.00"); responses always emit 2 decimals. Fractional contract values (e.g., "2.50") are supported; the minimum granularity is 0.01 contracts. */
export type KalshiFixedPointCountInput = string;

/** Fixed-point US dollar string. Most request fields accept 2-4 decimal places (e.g., "0.56", "0.5600"); responses emit up to 6. Valid quote intervals for a given market are constrained by that market's price level structure. */
export type KalshiFixedPointDollarsInput = string;

/** Collateral an automatic rebalance leaves behind for resting orders. `none` reserves no collateral for resting orders. `max` reserves the largest single market-side commitment. `sum` reserves the summed margin of every resting order. */
export type KalshiRestingMarginReservationInput = 'none' | 'max' | 'sum';

/** The self-trade prevention type for orders. `taker_at_cross` cancels the taker order when it would trade against another order from the same user; execution stops and any partial fills already matched are executed. `maker` cancels the resting maker order and continues matching. */
export type KalshiSelfTradePreventionTypeInput = 'taker_at_cross' | 'maker';

export type KalshiTargetBalanceAllocationInputInput = {
	/** Exchange index that receives this percentage of sweepable balance */
	exchange_index: number;
	/** Target percentage of sweepable balance for the exchange index */
	percent: number;
};

export type KalshiTickerPairInput = {
	/** Market ticker identifier. */
	market_ticker: string;
	/** Event ticker identifier. */
	event_ticker: string;
	/** Side of the market (yes or no). */
	side: 'yes' | 'no';
};

/** Omit or leave empty to return all results. Use `self` to filter by the authenticated user. */
export type KalshiUserFilterInput = 'self' | '';

/** What a weather point market measures over its window, and the unit and allowed range of its thresholds: - `precip_hours`: number of whole hours with at least 0.01 inch of precipitation. Whole hours, 0 to the length of the window. - `precip_total`: total precipitation. Hundredths of an inch, 0 to… */
export type KalshiWeatherPointVariableInput =
	| 'precip_hours'
	| 'precip_total'
	| 'max_temp'
	| 'min_temp';

export type KalshiAccountApiUsageLevelVolumeGoal = {
	/** API usage level for this Predictions volume goal. */
	level?: string | null;
	earn_volume_goal_fp?: KalshiFixedPointCount | null;
	keep_volume_goal_fp?: KalshiFixedPointCount | null;
	[key: string]: unknown;
};

export type KalshiAccountApiUsageLevelVolumeProgress = {
	/** Unix timestamp (seconds) when this progress was computed; trailing_30d_volume_fp covers the trailing 30 days ending at this time. */
	computed_ts?: number | null;
	trailing_30d_volume_fp?: KalshiFixedPointCount | null;
	goals?: Array<KalshiAccountApiUsageLevelVolumeGoal> | null;
	[key: string]: unknown;
};

export type KalshiAmendOrderV2Response = {
	order_id?: string | null;
	client_order_id?: string | null;
	/** Number of resting contracts remaining after the amend. This is the actual post-amend resting quantity, not the request's total/max fillable count. Only present when the amend caused a fill or changed the resting size. */
	remaining_count?: KalshiFixedPointCount | null;
	/** Number of contracts filled as a result of the amend crossing the book. Only present when fills occurred or remaining size changed. */
	fill_count?: KalshiFixedPointCount | null;
	/** Volume-weighted average fill price for fills resulting from the amend. Only present when fills occurred. */
	average_fill_price?: KalshiFixedPointDollars | null;
	/** Volume-weighted average fee paid per contract for fills resulting from the amend. Only present when fills occurred. */
	average_fee_paid?: KalshiFixedPointDollars | null;
	/** Matching engine timestamp at which the amend was processed, as Unix epoch milliseconds. */
	ts_ms?: number | null;
	[key: string]: unknown;
};

export type KalshiApiKey = {
	/** Unique identifier for the API key */
	api_key_id?: string | null;
	/** User-provided name for the API key */
	name?: string | null;
	/** Signing algorithm of this key, derived from its stored public key. Present for RSA and Ed25519 keys, including existing keys. Omitted when the algorithm is unknown. */
	key_type?: KalshiApiKeyType | null;
	/** List of scopes granted to this API key. */
	scopes?: Array<KalshiApiKeyScope> | null;
	/** If set, the API key is restricted to this single sub-account and may only read and trade on it. Absent/null means the key is unrestricted. */
	subaccount?: number | null;
	/** If set, the API key is bound to this single FCM subtrader ({fcm_user_id}_{suffix}) and is usable only as that institution's trading credential - FIX sessions and subtrader-scoped margin WebSocket sessions; every REST endpoint is denied. Absent/null means the key carries no subtrader binding. */
	fcm_subtrader_id?: string | null;
	[key: string]: unknown;
};

/** Scope granted to an API key. Parent scopes grant broad access; for example, `read` grants all read endpoints and `write` grants all write endpoints. Child scopes such as `read::block_trade_accept`, `read::portfolio_balance`, `write::trade`, `write::transfer`, `write::fcm_risk` (FCM subtrader… */
export type KalshiApiKeyScope = string;

/** Signature algorithm of an API key pair. `rsa` - 2048-bit RSA; requests are signed with RSA-PSS SHA-256. `ed25519` - Ed25519 (RFC 8032) signatures over the same pre-sign text, with lower client-side signing cost. Defaults to `rsa` when omitted from a generate request, for compatibility with… */
export type KalshiApiKeyType = string;

export type KalshiApiUsageLevelGrant = {
	exchange_instance?: KalshiExchangeInstance | null;
	/** API usage level this grant confers (for example, expert, premier, paragon, prime, or prestige). */
	level?: string | null;
	/** Unix timestamp (seconds) when the grant expires. Absent for permanent grants. */
	expires_ts?: number | null;
	/** How the grant was created: "volume" (earned from trading volume) or "manual" (assigned by Kalshi). */
	source?: string | null;
	[key: string]: unknown;
};

/** Empty response indicating successful transfer. */
export type KalshiApplySubaccountTransferResponse = Record<
	string,
	KalshiJsonValue
>;

export type KalshiAssociatedEvent = {
	/** The event ticker. */
	ticker?: string | null;
	/** Whether only the 'yes' side can be used for this event. */
	is_yes_only?: boolean | null;
	/** Maximum number of markets from this event (inclusive). Null means no limit. */
	size_max?: number | null;
	/** Minimum number of markets from this event (inclusive). Null means no limit. */
	size_min?: number | null;
	/** List of active quoters for this event. */
	active_quoters?: Array<string> | null;
	[key: string]: unknown;
};

export type KalshiBatchCancelOrdersV2Response = {
	orders?: Array<{
		/** The order ID identifying which order this entry corresponds to. */
		order_id?: string | null;
		client_order_id?: string | null;
		/** Number of contracts that were canceled (i.e. the remaining count at time of cancellation). Zero if the cancel errored. */
		reduced_by?: KalshiFixedPointCount | null;
		/** Matching engine timestamp at which the cancellation was processed, as Unix epoch milliseconds. Absent when the cancel errored. */
		ts_ms?: number | null;
		error?: KalshiErrorResponse | null;
		[key: string]: unknown;
	}> | null;
	[key: string]: unknown;
};

export type KalshiBatchCreateOrdersV2Response = {
	orders?: Array<{
		order_id?: string | null;
		client_order_id?: string | null;
		/** Number of contracts filled immediately upon placement. */
		fill_count?: KalshiFixedPointCount | null;
		/** Number of contracts remaining after placement. */
		remaining_count?: KalshiFixedPointCount | null;
		/** Volume-weighted average fill price. Only present when fill_count > 0. */
		average_fill_price?: KalshiFixedPointDollars | null;
		/** Volume-weighted average fee paid per contract. Only present when fill_count > 0. */
		average_fee_paid?: KalshiFixedPointDollars | null;
		/** Matching engine timestamp at which the order was processed, as Unix epoch milliseconds. Absent when the request errored. */
		ts_ms?: number | null;
		error?: KalshiErrorResponse | null;
		[key: string]: unknown;
	}> | null;
	[key: string]: unknown;
};

export type KalshiBatchGetMarketCandlesticksResponse = {
	/** Array of market candlestick data, one entry per requested market. */
	markets?: Array<KalshiMarketCandlesticksResponse> | null;
	[key: string]: unknown;
};

export type KalshiBidAskDistribution = {
	/** Offer price on the market at the start of the candlestick period (in dollars). */
	open_dollars?: KalshiFixedPointDollars | null;
	/** Lowest offer price on the market during the candlestick period (in dollars). */
	low_dollars?: KalshiFixedPointDollars | null;
	/** Highest offer price on the market during the candlestick period (in dollars). */
	high_dollars?: KalshiFixedPointDollars | null;
	/** Offer price on the market at the end of the candlestick period (in dollars). */
	close_dollars?: KalshiFixedPointDollars | null;
	[key: string]: unknown;
};

export type KalshiBidAskDistributionHistorical = {
	/** Offer price on the market at the start of the candlestick period (in dollars). */
	open?: KalshiFixedPointDollars | null;
	/** Lowest offer price on the market during the candlestick period (in dollars). */
	low?: KalshiFixedPointDollars | null;
	/** Highest offer price on the market during the candlestick period (in dollars). */
	high?: KalshiFixedPointDollars | null;
	/** Offer price on the market at the end of the candlestick period (in dollars). */
	close?: KalshiFixedPointDollars | null;
	[key: string]: unknown;
};

export type KalshiBlockTradeProposal = {
	/** Unique identifier for the block trade proposal */
	id?: string | null;
	/** User ID of the proposal creator */
	proposer_user_id?: string | null;
	/** User ID of the buyer. Empty when the authenticated user is not the buyer. */
	buyer_user_id?: string | null;
	/** Subtrader ID of the buyer. Empty when the authenticated user is not the buyer. */
	buyer_subtrader_id?: string | null;
	/** User ID of the seller. Empty when the authenticated user is not the seller. */
	seller_user_id?: string | null;
	/** Subtrader ID of the seller. Empty when the authenticated user is not the seller. */
	seller_subtrader_id?: string | null;
	/** The ticker of the market for this block trade */
	market_ticker?: string | null;
	/** Price in centi-cents */
	price_centi_cents?: number | null;
	/** Number of contracts in centicounts */
	centicount?: number | null;
	/** The maker side of the trade */
	maker_side?: string | null;
	/** Expiration time of the proposal */
	expiration_ts?: string | null;
	/** Current status of the proposal: pending, executed, cancelled (by the proposer, or on expiry) or rejected (by a counterparty) */
	status?: string | null;
	/** Timestamp when the proposal was created */
	created_ts?: string | null;
	/** Timestamp when the proposal was last updated */
	updated_ts?: string | null;
	/** Whether the buyer has accepted the proposal */
	buyer_accepted?: boolean | null;
	/** Whether the seller has accepted the proposal */
	seller_accepted?: boolean | null;
	/** Timestamp when the buyer accepted */
	buyer_accepted_ts?: string | null;
	/** Timestamp when the seller accepted */
	seller_accepted_ts?: string | null;
	/** Timestamp when the proposal was executed */
	executed_ts?: string | null;
	/** Order ID for the buyer after the proposal is executed */
	buyer_order_id?: string | null;
	/** Order ID for the seller after the proposal is executed */
	seller_order_id?: string | null;
	[key: string]: unknown;
};

/** Side of the book for an order or trade. For event markets, this refers to the YES leg only: `bid` means buy YES, `ask` means sell YES. (Selling YES is economically equivalent to buying NO at `1 - price`, but this endpoint quotes everything from the YES side.) */
export type KalshiBookSide = string;

/** Token-bucket budget for one rate-limit bucket. Each request deducts tokens equal to its endpoint cost; the bucket refills at refill_rate tokens per second up to bucket_capacity. A request is allowed if the bucket holds enough tokens to cover its cost; otherwise the request is rejected with HTTP 429. */
export type KalshiBucketLimit = {
	/** Tokens added to the bucket per second. */
	refill_rate?: number | null;
	/** Maximum tokens the bucket can hold. When equal to refill_rate the bucket holds one second of budget; larger values represent burst headroom that idle clients accumulate and can spend in a single pulse (e.g. write buckets at non-Basic tiers hold two seconds of budget). */
	bucket_capacity?: number | null;
	[key: string]: unknown;
};

export type KalshiCancelOrderV2Response = {
	order_id?: string | null;
	client_order_id?: string | null;
	/** Number of contracts that were canceled (i.e. the remaining count at time of cancellation). */
	reduced_by?: KalshiFixedPointCount | null;
	/** Matching engine timestamp at which the cancellation was processed, as Unix epoch milliseconds. */
	ts_ms?: number | null;
	[key: string]: unknown;
};

export type KalshiConcert = {
	/** The show's id, as `jambase:`. */
	jambase_event_id?: string | null;
	/** The show's name as listed. */
	name?: string | null;
	/** The top-billed act. Left out when the listing names none. */
	headliner?: string | null;
	/** The acts on the bill, in billing order. */
	lineup?: Array<string> | null;
	/** The venue's name. */
	venue_name?: string | null;
	/** The venue's city. */
	city?: string | null;
	/** The venue's state or region. */
	region?: string | null;
	/** The venue's country code. */
	country?: string | null;
	/** IANA time zone of the venue, which `scheduled_date` and `start_time` are local to. */
	timezone?: string | null;
	/** The venue-local date the show is scheduled for, as YYYY-MM-DD. */
	scheduled_date?: string | null;
	/** Venue-local start time with no UTC offset, as YYYY-MM-DDTHH:MM:SS. Left out while only the date is announced. */
	start_time?: string | null;
	/** Latitude of the venue. Left out when unknown. */
	latitude?: number | null;
	/** Longitude of the venue. Left out when unknown. */
	longitude?: number | null;
	/** The show's listing page. */
	url?: string | null;
	/** One entry per offered cover. */
	markets?: Array<KalshiConcertMarket> | null;
	[key: string]: unknown;
};

/** What a concert cancellation market pays on: what the show's listing first shows from the market's creation to the show's scheduled start (the market's close time is one minute before it), whatever the listing says afterwards. - `postponed`: Yes when the show is postponed, or moved to a later… */
export type KalshiConcertCover = string;

export type KalshiConcertMarket = {
	cover?: KalshiConcertCover | null;
	/** Event ticker the show has or would get for this cover. */
	event_ticker?: string | null;
	/** Market ticker the show has or would get for this cover. The market may not exist yet. */
	market_ticker?: string | null;
	[key: string]: unknown;
};

export type KalshiConcertMetro = {
	/** Metro id to pass as `metro_id` when listing concerts. */
	id?: string | null;
	/** Metro name. */
	name?: string | null;
	/** Latitude of the metro's center. Left out when unknown. */
	latitude?: number | null;
	/** Longitude of the metro's center. Left out when unknown. */
	longitude?: number | null;
	/** Upcoming shows listed in the metro, within the request's dates when given. 0 when no count is available. */
	upcoming_shows?: number | null;
	[key: string]: unknown;
};

export type KalshiCreateApiKeyResponse = {
	/** Unique identifier for the newly created API key */
	api_key_id?: string | null;
	/** Present only when the minted key is bound to an FCM subtrader that is missing a per-subtrader risk control - the initial-margin cap (margin lane) or the event-contract daily cap. The mint still succeeds; the warning names each missing control - an event-contract subtrader without a daily cap has… */
	warning?: string | null;
	[key: string]: unknown;
};

export type KalshiCreateConcertCancellationMarketResponse = {
	cover?: KalshiConcertCover | null;
	/** Event ticker of the market. */
	event_ticker?: string | null;
	/** Market ticker of the market. */
	market_ticker?: string | null;
	/** False when a market for the same request already existed. */
	created?: boolean | null;
	[key: string]: unknown;
};

export type KalshiCreateFCMPositionTransferResponse = {
	/** Id of the executed transfer. Store it; no Trade API endpoint lists past transfers. */
	position_transfer_id?: string | null;
	[key: string]: unknown;
};

export type KalshiCreateFCMSubtraderResponse = {
	/** The full id of the created subtrader. */
	subtrader_id?: string | null;
	[key: string]: unknown;
};

export type KalshiCreateMarketInMultivariateEventCollectionResponse = {
	/** Event ticker for the created market. */
	event_ticker?: string | null;
	/** Market ticker for the created market. */
	market_ticker?: string | null;
	/** Market payload of the created market. */
	market?: KalshiMarket | null;
	[key: string]: unknown;
};

export type KalshiCreateOrderGroupResponse = {
	/** The unique identifier for the created order group */
	order_group_id?: string | null;
	/** Subaccount number that owns the created order group (0 for primary, 1-63 for subaccounts). */
	subaccount?: number | null;
	exchange_index?: KalshiExchangeIndex | null;
	[key: string]: unknown;
};

export type KalshiCreateOrderV2Response = {
	order_id?: string | null;
	client_order_id?: string | null;
	/** Number of contracts filled immediately upon placement. */
	fill_count?: KalshiFixedPointCount | null;
	/** Number of contracts remaining after placement. For IOC orders, this reflects the final state after unfilled contracts are canceled. */
	remaining_count?: KalshiFixedPointCount | null;
	/** Volume-weighted average fill price. Only present when fill_count > 0. */
	average_fill_price?: KalshiFixedPointDollars | null;
	/** Volume-weighted average fee paid per contract for fills resulting from this request. Only present when fill_count > 0. */
	average_fee_paid?: KalshiFixedPointDollars | null;
	/** Matching engine timestamp at which the order was processed, as Unix epoch milliseconds. */
	ts_ms?: number | null;
	[key: string]: unknown;
};

export type KalshiCreateQuoteResponse = {
	/** UUID of the newly created quote. Pass it unchanged in subsequent requests. */
	id?: string | null;
	[key: string]: unknown;
};

export type KalshiCreateRFQResponse = {
	/** UUID of the newly created RFQ. Pass it unchanged in subsequent requests. */
	id?: string | null;
	[key: string]: unknown;
};

export type KalshiCreateSubaccountResponse = {
	/** The sequential number assigned to this subaccount (1-63). */
	subaccount_number?: number | null;
	[key: string]: unknown;
};

export type KalshiCreateWeatherPointMarketResponse = {
	/** Event ticker of the market. */
	event_ticker?: string | null;
	/** Market ticker of the market. */
	market_ticker?: string | null;
	/** False when a market for the same request already existed. */
	created?: boolean | null;
	/** Latitude of the market's location, the requested latitude to three decimal places. */
	latitude?: number | null;
	/** Longitude of the market's location, the requested longitude to three decimal places. */
	longitude?: number | null;
	[key: string]: unknown;
};

export type KalshiCreditHistory = {
	/** Unique credit identifier. */
	credit_id?: string | null;
	/** Credit category. */
	type?: string | null;
	/** Credit processing status. */
	status?: string | null;
	/** Credit amount in dollars. */
	amount_dollars?: KalshiFixedPointDollars | null;
	/** Credit description, which may include a market or event ticker. */
	reason?: string | null;
	/** Time the credit was created. */
	created_time?: string | null;
	[key: string]: unknown;
};

export type KalshiDailySchedule = {
	/** Opening time in ET (Eastern Time) format HH:MM. */
	open_time?: string | null;
	/** Closing time in ET (Eastern Time) format HH:MM. */
	close_time?: string | null;
	[key: string]: unknown;
};

export type KalshiDecreaseOrderV2Response = {
	order_id?: string | null;
	client_order_id?: string | null;
	/** Number of contracts remaining after the decrease. */
	remaining_count?: KalshiFixedPointCount | null;
	/** Matching engine timestamp at which the decrease was processed, as Unix epoch milliseconds. */
	ts_ms?: number | null;
	[key: string]: unknown;
};

export type KalshiDeposit = {
	/** Unique identifier for the deposit. */
	id?: string | null;
	/** Current status of the deposit. 'applied' means funds are reflected in balance. */
	status?: string | null;
	/** Payment method used for the deposit. */
	type?: string | null;
	/** Deposit amount in cents. */
	amount_cents?: number | null;
	/** Fee charged for the deposit in cents. */
	fee_cents?: number | null;
	/** Unix timestamp of when the deposit was created. */
	created_ts?: number | null;
	/** Unix timestamp of when the deposit was finalized (applied, failed, or returned). */
	finalized_ts?: number | null;
	[key: string]: unknown;
};

export type KalshiDlpBiddingProgram = {
	/** The program's id. */
	id?: string | null;
	/** The program's category, as the DLP program's caps table names it. */
	category?: string | null;
	title?: string | null;
	/** The series the program covers. */
	series_tickers?: Array<string> | null;
	/** When the incentive period starts. */
	period_start?: string | null;
	/** When the incentive period ends. */
	period_end?: string | null;
	/** How many DLPs the program seeks. */
	target_dlps?: number | null;
	/** When bidding closes. */
	closes_ts?: string | null;
	[key: string]: unknown;
};

export type KalshiDlpIncentivizedProgram = {
	/** The program's id. */
	id?: string | null;
	/** The program's category, as the DLP program's caps table names it. */
	category?: string | null;
	title?: string | null;
	/** The series the program covers. */
	series_tickers?: Array<string> | null;
	/** When the incentive period starts. */
	period_start?: string | null;
	/** When the incentive period ends. */
	period_end?: string | null;
	/** How many DLPs were selected. */
	selected_dlps?: number | null;
	[key: string]: unknown;
};

/** An empty response body */
export type KalshiEmptyResponse = Record<string, KalshiJsonValue>;

export type KalshiEndpointTokenCost = {
	/** HTTP method for the endpoint. */
	method?: string | null;
	/** API route path for the endpoint. */
	path?: string | null;
	/** Configured token cost for an endpoint whose cost differs from the default cost. */
	cost?: number | null;
	[key: string]: unknown;
};

export type KalshiErrorResponse = {
	/** Error code */
	code?: string | null;
	/** Human-readable error message */
	message?: string | null;
	/** Additional details about the error, if available */
	details?: string | null;
	[key: string]: unknown;
};

export type KalshiEventData = {
	/** Unique identifier for this event. */
	event_ticker?: string | null;
	/** Unique identifier for the series this event belongs to. */
	series_ticker?: string | null;
	/** Shortened descriptive title for the event. */
	sub_title?: string | null;
	/** Full title of the event. */
	title?: string | null;
	/** Collateral-return netting type for this event: `MECNET` for mutually exclusive markets, `DIRECNET` for directional netting, or an empty string for no collateral-return netting. Netting applies within this event, not across all events in its series, and also requires netting to be enabled for the… */
	collateral_return_type?: string | null;
	/** True when `collateral_return_type` is `MECNET`: at most one market in this event can resolve to 'yes'. False for both `DIRECNET` and an empty collateral-return type. A false value does not mean collateral-return netting is unavailable. Use `collateral_return_type` to distinguish these cases. */
	mutually_exclusive?: boolean | null;
	/** Event category (deprecated, use series-level category instead). */
	category?: string | null;
	/** The specific date this event is based on. Only filled when the event uses a date strike (mutually exclusive with strike_period). */
	strike_date?: string | null;
	/** The time period this event covers (e.g., 'week', 'month'). Only filled when the event uses a period strike (mutually exclusive with strike_date). */
	strike_period?: string | null;
	/** Array of markets associated with this event. Only populated when 'with_nested_markets=true' is specified in the request. */
	markets?: Array<KalshiMarket> | null;
	/** Additional metadata for the event. */
	product_metadata?: Record<string, KalshiJsonValue> | null;
	/** The official sources used for the determination of markets within this event. Methodology is defined in the rulebook. */
	settlement_sources?: Array<KalshiSettlementSource> | null;
	/** Timestamp of when this event's metadata was last updated. */
	last_updated_ts?: string | null;
	/** Fee type override for this event. When present, takes precedence over the series-level fee for this event's markets. */
	fee_type_override?: string | null;
	/** Fee multiplier override for this event. Paired with fee_type_override. */
	fee_multiplier_override?: number | null;
	exchange_index?: KalshiExchangeIndex | null;
	[key: string]: unknown;
};

export type KalshiEventFeeChange = {
	/** Unique identifier for this fee change */
	id?: string | null;
	/** Event ticker this fee change applies to */
	event_ticker?: string | null;
	/** Series ticker for the event */
	series_ticker?: string | null;
	/** New fee type override for the event. When null, the event clears any prior override and falls back to the parent series' fee structure. */
	fee_type_override?: KalshiFeeType | null;
	/** New fee multiplier override for the event. When null, the event clears any prior override and falls back to the parent series' fee multiplier. */
	fee_multiplier_override?: number | null;
	/** Timestamp when this fee change is scheduled to take effect */
	scheduled_ts?: string | null;
	[key: string]: unknown;
};

export type KalshiEventLiveData = {
	/** Type of live data. Names the schema of the details object. */
	type?: string | null;
	/** Live data details as a flexible object whose shape depends on the type. */
	details?: Record<string, KalshiJsonValue> | null;
	/** Present for crypto live data. True when the event has matured and the payload is a frozen historical snapshot. */
	is_historical?: boolean | null;
	/** Chart range the client should default to (e.g. `15min`, `1h`). Omitted when unset. */
	default_range?: string | null;
	/** Chart range menu options. Omitted when unset. */
	range_options?: Array<string> | null;
	[key: string]: unknown;
};

export type KalshiEventPosition = {
	/** Unique identifier for events */
	event_ticker?: string | null;
	/** Total spent on this event in dollars */
	total_cost_dollars?: KalshiFixedPointDollars | null;
	/** String representation of the total number of shares traded on this event (including both YES and NO contracts) */
	total_cost_shares_fp?: KalshiFixedPointCount | null;
	/** Cost of the aggregate event position in dollars */
	event_exposure_dollars?: KalshiFixedPointDollars | null;
	/** Locked in profit and loss, in dollars, before fees. Fees are reported separately in `fees_paid_dollars`. */
	realized_pnl_dollars?: KalshiFixedPointDollars | null;
	/** Fees paid on fill orders, in dollars */
	fees_paid_dollars?: KalshiFixedPointDollars | null;
	[key: string]: unknown;
};

/** Identifier for an exchange shard. */
export type KalshiExchangeIndex = number;

export type KalshiExchangeIndexStatus = {
	exchange_index?: KalshiExchangeIndex | null;
	/** Description of this exchange shard. */
	description?: string | null;
	/** False if this exchange index is no longer taking any state changes at all. True unless under maintenance. */
	exchange_active?: boolean | null;
	/** True if trading is currently permitted on this exchange index. False outside exchange hours or during pauses. */
	trading_active?: boolean | null;
	/** True if intra-exchange transfers are currently permitted on this exchange index. False when transfers are temporarily blocked. */
	intra_exchange_transfers_active?: boolean | null;
	[key: string]: unknown;
};

/** The exchange instance type */
export type KalshiExchangeInstance = string;

export type KalshiExchangeStatus = {
	/** False if the core Kalshi exchange is no longer taking any state changes at all. This includes but is not limited to trading, new users, and transfers. True unless we are under maintenance. */
	exchange_active?: boolean | null;
	/** True if we are currently permitting trading on the exchange. This is true during trading hours and false outside exchange hours. Kalshi reserves the right to pause at any time in case issues are detected. */
	trading_active?: boolean | null;
	/** True if intra-exchange transfers are currently permitted. False when transfers are temporarily blocked. */
	intra_exchange_transfers_active?: boolean | null;
	/** Estimated downtime for the current exchange maintenance window. However, this is not guaranteed and can be extended. */
	exchange_estimated_resume_time?: string | null;
	/** Status of each exchange index. The top-level fields above reflect the default exchange index (0). Absent when the per-index breakdown is unavailable. */
	exchange_index_statuses?: Array<KalshiExchangeIndexStatus> | null;
	[key: string]: unknown;
};

export type KalshiFCMSubtrader = {
	/** Full subtrader identifier owned by the authenticated FCM. */
	subtrader_id?: string | null;
	/** Exchange indices where this subtrader has been observed. */
	exchange_indices?: Array<number> | null;
	/** Effective trading block, including firm-wide and Kalshi restrictions. */
	trading_blocked?: boolean | null;
	/** Whether an FCM-owned per-subtrader trading block is configured. */
	fcm_trading_blocked?: boolean | null;
	/** Whether a configured per-subtrader block is awaiting engine application. */
	propagation_pending?: boolean | null;
	[key: string]: unknown;
};

export type KalshiFcmFill = {
	/** Fill ID. */
	fill_id?: string | null;
	exchange_index?: KalshiExchangeIndex | null;
	/** Market ticker. */
	ticker?: string | null;
	/** Taker outcome side. The maker has the opposite outcome. */
	taker_outcome_side?: KalshiOutcomeSide | null;
	/** Filled contract count. */
	count_fp?: KalshiFixedPointCount | null;
	/** YES price in dollars. */
	yes_price_dollars?: KalshiFixedPointDollars | null;
	/** Fill execution time. */
	created_time?: string | null;
	/** Maker order ID when owned by the FCM. */
	maker_order_id?: string | null;
	/** Maker subtrader ID when owned by the FCM. */
	maker_subtrader_id?: string | null;
	/** Maker fee in dollars when owned by the FCM. */
	maker_fee_cost?: KalshiFixedPointDollars | null;
	/** Taker order ID when owned by the FCM. */
	taker_order_id?: string | null;
	/** Taker subtrader ID when owned by the FCM. */
	taker_subtrader_id?: string | null;
	/** Taker fee in dollars when owned by the FCM. */
	taker_fee_cost?: KalshiFixedPointDollars | null;
	[key: string]: unknown;
};

/** Fee type for a series or scheduled fee override. */
export type KalshiFeeType = string;

export type KalshiFill = {
	/** Unique identifier for this fill */
	fill_id?: string | null;
	exchange_index?: KalshiExchangeIndex | null;
	/** Unique identifier for this fill (legacy field name, same as fill_id) */
	trade_id?: string | null;
	/** Unique identifier for the order that resulted in this fill */
	order_id?: string | null;
	/** Unique identifier for the market */
	ticker?: string | null;
	/** Unique identifier for the market (legacy field name, same as ticker) */
	market_ticker?: string | null;
	/** Deprecated. Use `outcome_side` (or `book_side`) instead. See [Order direction](/getting_started/order_direction). This field will not be removed before May 14, 2026. */
	side?: string | null;
	/** Deprecated. Use `outcome_side` (or `book_side`) instead. See [Order direction](/getting_started/order_direction). This field will not be removed before May 14, 2026. */
	action?: string | null;
	/** The outcome side this fill positioned the user for. buy-yes and sell-no produce 'yes'; buy-no and sell-yes produce 'no'. `outcome_side` describes directional exposure only; it does not change the fill's price. A fill at price `p` with `outcome_side=no` is matched against an order at the same… */
	outcome_side?: KalshiOutcomeSide | null;
	/** Same directional bit as outcome_side in book vocabulary. 'bid' is equivalent to outcome_side 'yes'; 'ask' is equivalent to outcome_side 'no'. `outcome_side` and `book_side` will become the canonical way to determine fill direction. The legacy `action` and `side` fields will be deprecated in a… */
	book_side?: KalshiBookSide | null;
	/** String representation of the number of contracts bought or sold in this fill */
	count_fp?: KalshiFixedPointCount | null;
	/** Fill price for the yes side in fixed-point dollars */
	yes_price_dollars?: KalshiFixedPointDollars | null;
	/** Fill price for the no side in fixed-point dollars */
	no_price_dollars?: KalshiFixedPointDollars | null;
	/** If true, this fill was a taker (removed liquidity from the order book) */
	is_taker?: boolean | null;
	/** Timestamp when this fill was executed */
	created_time?: string | null;
	/** Fee cost in fixed-point dollars */
	fee_cost?: KalshiFixedPointDollars | null;
	/** Subaccount number (0 for primary, 1-63 for subaccounts). Present for direct users. */
	subaccount_number?: number | null;
	/** Unix timestamp when this fill was executed (legacy field name) */
	ts?: number | null;
	[key: string]: unknown;
};

/** Fixed-point contract count string (2 decimals, e.g., "10.00"; referred to as "fp" in field names). Requests accept 0-2 decimal places (e.g., "10", "10.0", "10.00"); responses always emit 2 decimals. Fractional contract values (e.g., "2.50") are supported; the minimum granularity is 0.01 contracts. */
export type KalshiFixedPointCount = string;

/** Fixed-point US dollar string. Most request fields accept 2-4 decimal places (e.g., "0.56", "0.5600"); responses emit up to 6. Valid quote intervals for a given market are constrained by that market's price level structure. */
export type KalshiFixedPointDollars = string;

export type KalshiForecastPercentilesPoint = {
	/** The event ticker this forecast is for. */
	event_ticker?: string | null;
	/** Unix timestamp for the inclusive end of the forecast period. */
	end_period_ts?: number | null;
	/** Length of the forecast period in minutes. */
	period_interval?: number | null;
	/** Array of forecast values at different percentiles. */
	percentile_points?: Array<KalshiPercentilePoint> | null;
	[key: string]: unknown;
};

export type KalshiGenerateApiKeyResponse = {
	/** Unique identifier for the newly generated API key */
	api_key_id?: string | null;
	key_type?: KalshiApiKeyType | null;
	/** Private key in PEM format - PKCS#1 (`-----BEGIN RSA PRIVATE KEY-----`) for `rsa`, PKCS#8 (`-----BEGIN PRIVATE KEY-----`) for `ed25519`. This must be stored securely and cannot be retrieved again after this response */
	private_key?: string | null;
	/** Present only when the minted key is bound to an FCM subtrader that is missing a per-subtrader risk control - the initial-margin cap (margin lane) or the event-contract daily cap. The mint still succeeds; the warning names each missing control - an event-contract subtrader without a daily cap has… */
	warning?: string | null;
	[key: string]: unknown;
};

export type KalshiGetAccountApiLimitsResponse = {
	/** User's effective Predictions API usage tier for these limits (for example, basic, advanced, expert, premier, paragon, prime, or prestige). */
	usage_tier?: string | null;
	read?: KalshiBucketLimit | null;
	write?: KalshiBucketLimit | null;
	/** The caller's active API usage level grants across exchange lanes, where each grant applies to its exchange_instance and usage_tier reflects the effective tier for the lane reported by this endpoint. */
	grants?: Array<KalshiApiUsageLevelGrant> | null;
	[key: string]: unknown;
};

export type KalshiGetAccountApiUsageLevelVolumeProgressResponse = {
	/** Latest cron-computed trading volume progress toward volume-based API usage tiers for the predictions (event_contract) lane. Volume-based public tiers are Expert, Premier, Paragon, Prime, and Prestige. */
	volume_progress?: Array<KalshiAccountApiUsageLevelVolumeProgress> | null;
	[key: string]: unknown;
};

export type KalshiGetAccountEndpointCostsResponse = {
	/** Default token cost applied to endpoints that are not listed in `endpoint_costs`. This is currently 10. */
	default_cost?: number | null;
	/** API v2 endpoints whose configured token cost differs from `default_cost`. Endpoints that use the default cost are omitted. */
	endpoint_costs?: Array<KalshiEndpointTokenCost> | null;
	[key: string]: unknown;
};

export type KalshiGetApiKeysResponse = {
	/** List of all API keys associated with the user */
	api_keys?: Array<KalshiApiKey> | null;
	/** Unix timestamp (seconds) when the account's location attestation for API key requests expires; a past value means the attestation has lapsed. Absent when the account has never attested. */
	api_key_region_expiration_ts?: number | null;
	[key: string]: unknown;
};

export type KalshiGetBalanceResponse = {
	/** Member's available balance in cents for the requested account and exchange index. It includes all exchange indexes when `exchange_index` is omitted. */
	balance?: number | null;
	/** Member's available balance as a fixed-point dollar string for the requested account and exchange index. It includes all exchange indexes when `exchange_index` is omitted. */
	balance_dollars?: KalshiFixedPointDollars | null;
	/** DEPRECATED: Member's portfolio value in cents, rounded down to a whole cent, for the requested account and exchange index. It includes all exchange indexes when `exchange_index` is omitted. Use `portfolio_value_dollars` instead. */
	portfolio_value?: number | null;
	/** Member's portfolio value as a fixed-point dollar string for the requested account and exchange index. It includes all exchange indexes when `exchange_index` is omitted. */
	portfolio_value_dollars?: KalshiFixedPointDollars | null;
	/** Unix timestamp of the last update to the balance. */
	updated_ts?: number | null;
	/** Balance for every exchange index, summed across all subaccounts, including zero balances. Unaffected by the `subaccount` and `exchange_index` parameters. Omitted when access is restricted to a subaccount. */
	balance_breakdown?: Array<KalshiIndexedBalance> | null;
	[key: string]: unknown;
};

export type KalshiGetBlockTradeProposalsResponse = {
	/** List of block trade proposals */
	block_trade_proposals?: Array<KalshiBlockTradeProposal> | null;
	/** Cursor for pagination to get the next page of results */
	cursor?: string | null;
	[key: string]: unknown;
};

export type KalshiGetCommunicationsIDResponse = {
	/** A public communications ID which is used to identify the user */
	communications_id?: string | null;
	[key: string]: unknown;
};

export type KalshiGetConcertCancellationAvailabilityResponse = {
	/** Whether concert cancellation markets are listed. It doesn't promise that they can be created: where concerts are listed before markets are offered, it is true and every create request returns 409. */
	enabled?: boolean | null;
	/** The covers on offer. A cover left out can't be created. */
	covers?: Array<KalshiConcertCover> | null;
	/** How many days ahead a show may be scheduled for a new market. */
	max_days_ahead?: number | null;
	/** The metros whose concerts are listed. */
	metros?: Array<KalshiConcertMetro> | null;
	[key: string]: unknown;
};

export type KalshiGetConcertsResponse = {
	concerts?: Array<KalshiConcert> | null;
	/** The page returned. */
	page?: number | null;
	/** Pages available for this metro and these dates. */
	total_pages?: number | null;
	[key: string]: unknown;
};

export type KalshiGetCreditHistoryResponse = {
	credits?: Array<KalshiCreditHistory> | null;
	/** Pagination cursor; empty when there are no more results. */
	cursor?: string | null;
	[key: string]: unknown;
};

export type KalshiGetDepositsResponse = {
	deposits?: Array<KalshiDeposit> | null;
	cursor?: string | null;
	[key: string]: unknown;
};

export type KalshiGetDlpProgramsResponse = {
	/** Programs whose round is taking bids now. */
	bidding_periods?: Array<KalshiDlpBiddingProgram> | null;
	/** Programs whose DLPs are selected and whose incentive period has not ended. */
	incentivized_series?: Array<KalshiDlpIncentivizedProgram> | null;
	[key: string]: unknown;
};

export type KalshiGetEventCandlesticksResponse = {
	/** Array of market tickers in the event. */
	market_tickers?: Array<string> | null;
	/** Array of market candlestick arrays, one for each market in the event. */
	market_candlesticks?: Array<Array<KalshiMarketCandlestick>> | null;
	/** Adjusted end timestamp if the requested candlesticks would be larger than maxAggregateCandidates. */
	adjusted_end_ts?: number | null;
	[key: string]: unknown;
};

export type KalshiGetEventFeeChangesResponse = {
	event_fee_changes?: Array<KalshiEventFeeChange> | null;
	/** Pagination cursor for the next page. Empty if there are no more results. */
	cursor?: string | null;
	[key: string]: unknown;
};

export type KalshiGetEventForecastPercentilesHistoryResponse = {
	/** Array of forecast percentile data points over time. */
	forecast_history?: Array<KalshiForecastPercentilesPoint> | null;
	[key: string]: unknown;
};

export type KalshiGetEventLiveDataResponse = {
	live_data?: KalshiEventLiveData | null;
	[key: string]: unknown;
};

export type KalshiGetEventMetadataResponse = {
	/** A path to an image that represents this event. */
	image_url?: string | null;
	/** A path to an image that represents the image of the featured market. */
	featured_image_url?: string | null;
	/** Metadata for the markets in this event. */
	market_details?: Array<KalshiMarketMetadata> | null;
	/** A list of settlement sources for this event. */
	settlement_sources?: Array<KalshiSettlementSource> | null;
	/** Event competition. */
	competition?: string | null;
	/** Event scope, based on the competition. */
	competition_scope?: string | null;
	[key: string]: unknown;
};

export type KalshiGetEventResponse = {
	/** Data for the event. */
	event?: KalshiEventData | null;
	/** Data for the markets in this event. This field is deprecated in favour of the "markets" field inside the event. Which will be filled with the same value if you use the query parameter "with_nested_markets=true". */
	markets?: Array<KalshiMarket> | null;
	[key: string]: unknown;
};

export type KalshiGetEventsResponse = {
	/** Array of events matching the query criteria. */
	events?: Array<KalshiEventData> | null;
	/** Array of milestones related to the events. */
	milestones?: Array<KalshiMilestone> | null;
	/** Pagination cursor for the next page. Empty if there are no more results. */
	cursor?: string | null;
	[key: string]: unknown;
};

export type KalshiGetExchangeScheduleResponse = {
	schedule?: KalshiSchedule | null;
	[key: string]: unknown;
};

export type KalshiGetFCMEventContractDailyCapResponse = {
	subtrader_id?: string | null;
	limit?: KalshiFixedPointDollars | null;
	executed_utilization?: KalshiFixedPointDollars | null;
	resting_order_utilization?: KalshiFixedPointDollars | null;
	pending_order_utilization?: KalshiFixedPointDollars | null;
	/** The New York calendar date the executed utilization applies to. Executed utilization resets at midnight New York time; resting and pending reservations persist while their orders remain open. */
	cap_date?: string | null;
	[key: string]: unknown;
};

export type KalshiGetFCMSubtraderBlockedCategoriesResponse = {
	/** The event categories blocked for the subtrader, sorted ascending. Empty when no categories are blocked. */
	categories?: Array<string> | null;
	[key: string]: unknown;
};

export type KalshiGetFcmFillsResponse = {
	fills?: Array<KalshiFcmFill> | null;
	cursor?: string | null;
	[key: string]: unknown;
};

export type KalshiGetFillsResponse = {
	fills?: Array<KalshiFill> | null;
	cursor?: string | null;
	[key: string]: unknown;
};

export type KalshiGetFiltersBySportsResponse = {
	/** Mapping of sports to their filter details */
	filters_by_sports?: Record<string, KalshiSportFilterDetails> | null;
	/** Ordered list of sports for display */
	sport_ordering?: Array<string> | null;
	[key: string]: unknown;
};

export type KalshiGetGameStatsResponse = {
	pbp?: KalshiPlayByPlay | null;
	[key: string]: unknown;
};

export type KalshiGetHistoricalCutoffResponse = {
	/** Cutoff based on **market settlement time**. Markets and their candlesticks that settled before this timestamp must be accessed via `GET /historical/markets` and `GET /historical/markets/{ticker}/candlesticks`. */
	market_settled_ts?: string | null;
	/** Cutoff based on **trade fill time**. Fills that occurred before this timestamp must be accessed via `GET /historical/fills`. */
	trades_created_ts?: string | null;
	/** Cutoff based on **order cancellation or execution time**. Orders canceled or fully executed before this timestamp must be accessed via `GET /historical/orders`. Resting (active) orders are always available in `GET /portfolio/orders`. */
	orders_updated_ts?: string | null;
	/** Cutoff based on **position last-update time**. Settled positions archived from the live data set before this timestamp are served through the historical section of position reads. */
	market_positions_last_updated_ts?: string | null;
	[key: string]: unknown;
};

export type KalshiGetIncentiveProgramsResponse = {
	incentive_programs?: Array<KalshiIncentiveProgram> | null;
	/** Cursor for pagination to get the next page of results */
	next_cursor?: string | null;
	[key: string]: unknown;
};

export type KalshiGetIncentiveSchedulesResponse = {
	schedules?: Array<KalshiIncentiveSchedule> | null;
	[key: string]: unknown;
};

export type KalshiGetIntraExchangeInstanceTransferResponse = {
	transfer?: KalshiIntraExchangeInstanceTransfer | null;
	[key: string]: unknown;
};

export type KalshiGetIntraExchangeInstanceTransfersResponse = {
	transfers?: Array<KalshiIntraExchangeInstanceTransfer> | null;
	/** Cursor for the next page of results. Omitted when there are no further pages. */
	cursor?: string | null;
	[key: string]: unknown;
};

export type KalshiGetLiveDataResponse = {
	live_data?: KalshiLiveData | null;
	[key: string]: unknown;
};

export type KalshiGetLiveDatasResponse = {
	live_datas?: Array<KalshiLiveData> | null;
	[key: string]: unknown;
};

export type KalshiGetMarketCandlesticksHistoricalResponse = {
	/** Unique identifier for the market. */
	ticker?: string | null;
	/** Array of candlestick data points for the specified time range. */
	candlesticks?: Array<KalshiMarketCandlestickHistorical> | null;
	[key: string]: unknown;
};

export type KalshiGetMarketCandlesticksResponse = {
	/** Unique identifier for the market. */
	ticker?: string | null;
	/** Array of candlestick data points for the specified time range. */
	candlesticks?: Array<KalshiMarketCandlestick> | null;
	[key: string]: unknown;
};

export type KalshiGetMarketOrderbookResponse = {
	/** Orderbook with fixed-point contract counts (fp) in all price levels. */
	orderbook_fp?: KalshiOrderbookCountFp | null;
	[key: string]: unknown;
};

export type KalshiGetMarketOrderbooksResponse = {
	orderbooks?: Array<KalshiMarketOrderbookFp> | null;
	[key: string]: unknown;
};

export type KalshiGetMarketResponse = {
	market?: KalshiMarket | null;
	[key: string]: unknown;
};

export type KalshiGetMarketsResponse = {
	markets?: Array<KalshiMarket> | null;
	cursor?: string | null;
	[key: string]: unknown;
};

export type KalshiGetMilestoneResponse = {
	/** The milestone data. */
	milestone?: KalshiMilestone | null;
	[key: string]: unknown;
};

export type KalshiGetMilestonesResponse = {
	/** List of milestones. */
	milestones?: Array<KalshiMilestone> | null;
	/** Cursor for pagination. */
	cursor?: string | null;
	[key: string]: unknown;
};

export type KalshiGetMultivariateEventCollectionResponse = {
	/** The multivariate event collection. */
	multivariate_contract?: KalshiMultivariateEventCollection | null;
	[key: string]: unknown;
};

export type KalshiGetMultivariateEventCollectionsResponse = {
	/** List of multivariate event collections. */
	multivariate_contracts?: Array<KalshiMultivariateEventCollection> | null;
	/** The Cursor represents a pointer to the next page of records in the pagination. Use the value returned here in the cursor query parameter for this end-point to get the next page containing limit records. An empty value of this field indicates there is no next page. */
	cursor?: string | null;
	[key: string]: unknown;
};

export type KalshiGetMultivariateEventsResponse = {
	/** Array of multivariate events matching the query criteria. */
	events?: Array<KalshiEventData> | null;
	/** Pagination cursor for the next page. Empty if there are no more results. */
	cursor?: string | null;
	[key: string]: unknown;
};

export type KalshiGetOrderGroupResponse = {
	/** Whether auto-cancel is enabled for this order group */
	is_auto_cancel_enabled?: boolean | null;
	/** String representation of the current maximum contracts allowed over a rolling 15-second window. */
	contracts_limit_fp?: KalshiFixedPointCount | null;
	/** List of order IDs that belong to this order group */
	orders?: Array<string> | null;
	exchange_index?: KalshiExchangeIndex | null;
	[key: string]: unknown;
};

export type KalshiGetOrderGroupsResponse = {
	order_groups?: Array<KalshiOrderGroup> | null;
	[key: string]: unknown;
};

export type KalshiGetOrderQueuePositionResponse = {
	/** The number of preceding shares before the order in the queue. */
	queue_position_fp?: KalshiFixedPointCount | null;
	[key: string]: unknown;
};

export type KalshiGetOrderQueuePositionsResponse = {
	/** Queue positions for all matching orders */
	queue_positions?: Array<KalshiOrderQueuePosition> | null;
	[key: string]: unknown;
};

export type KalshiGetOrderResponse = {
	order?: KalshiOrder | null;
	[key: string]: unknown;
};

export type KalshiGetOrdersResponse = {
	orders?: Array<KalshiOrder> | null;
	cursor?: string | null;
	[key: string]: unknown;
};

export type KalshiGetPortfolioRestingOrderTotalValueResponse = {
	/** DEPRECATED: Total value of resting orders in cents, rounded down to a whole cent. Use `total_resting_order_value_dollars` instead. */
	total_resting_order_value?: number | null;
	/** Total value of resting orders as a fixed-point dollar string. */
	total_resting_order_value_dollars?: KalshiFixedPointDollars | null;
	/** Total value of resting orders broken down by exchange index, with each balance expressed as a fixed-point dollar string. */
	resting_order_value_breakdown?: Array<KalshiIndexedBalance> | null;
	[key: string]: unknown;
};

export type KalshiGetPositionsResponse = {
	/** The Cursor represents a pointer to the next page of records in the pagination. Use the value returned here in the cursor query parameter for this end-point to get the next page containing limit records. An empty value of this field indicates there is no next page. */
	cursor?: string | null;
	/** List of market positions */
	market_positions?: Array<KalshiMarketPosition> | null;
	/** List of event positions */
	event_positions?: Array<KalshiEventPosition> | null;
	[key: string]: unknown;
};

export type KalshiGetQuoteResponse = {
	/** The details of the requested quote */
	quote?: KalshiQuote | null;
	[key: string]: unknown;
};

export type KalshiGetQuotesResponse = {
	/** List of quotes matching the query criteria */
	quotes?: Array<KalshiQuote> | null;
	/** Cursor for pagination to get the next page of results */
	cursor?: string | null;
	[key: string]: unknown;
};

export type KalshiGetRFQResponse = {
	/** The details of the requested RFQ */
	rfq?: KalshiRFQ | null;
	[key: string]: unknown;
};

export type KalshiGetRFQsResponse = {
	/** List of RFQs matching the query criteria */
	rfqs?: Array<KalshiRFQ> | null;
	/** Cursor for pagination to get the next page of results */
	cursor?: string | null;
	[key: string]: unknown;
};

export type KalshiGetSeriesFeeChangesResponse = {
	series_fee_change_arr?: Array<KalshiSeriesFeeChange> | null;
	[key: string]: unknown;
};

export type KalshiGetSeriesListResponse = {
	series?: Array<KalshiSeries> | null;
	[key: string]: unknown;
};

export type KalshiGetSeriesResponse = {
	series?: KalshiSeries | null;
	[key: string]: unknown;
};

export type KalshiGetSettlementsResponse = {
	settlements?: Array<KalshiSettlement> | null;
	cursor?: string | null;
	[key: string]: unknown;
};

export type KalshiGetStructuredTargetResponse = {
	structured_target?: KalshiStructuredTarget | null;
	[key: string]: unknown;
};

export type KalshiGetStructuredTargetsResponse = {
	structured_targets?: Array<KalshiStructuredTarget> | null;
	/** Pagination cursor for the next page. Empty if there are no more results. */
	cursor?: string | null;
	[key: string]: unknown;
};

export type KalshiGetSubaccountBalancesResponse = {
	subaccount_balances?: Array<KalshiSubaccountBalance> | null;
	[key: string]: unknown;
};

export type KalshiGetSubaccountNettingResponse = {
	netting_configs?: Array<KalshiSubaccountNettingConfig> | null;
	[key: string]: unknown;
};

export type KalshiGetSubaccountTransfersResponse = {
	transfers?: Array<KalshiSubaccountTransfer> | null;
	/** Cursor for the next page of results. */
	cursor?: string | null;
	[key: string]: unknown;
};

export type KalshiGetTagsForSeriesCategoriesResponse = {
	/** Mapping of series categories to their associated tags */
	tags_by_categories?: Record<string, Array<string> | null> | null;
	[key: string]: unknown;
};

export type KalshiGetTargetBalanceAllocationResponse = {
	allocations?: Array<KalshiTargetBalanceAllocation> | null;
	resting_margin_reservation?: KalshiRestingMarginReservation | null;
	[key: string]: unknown;
};

export type KalshiGetTradesResponse = {
	trades?: Array<KalshiTrade> | null;
	cursor?: string | null;
	[key: string]: unknown;
};

export type KalshiGetUserDataTimestampResponse = {
	/** Timestamp when user data was last updated. */
	as_of_time?: string | null;
	[key: string]: unknown;
};

export type KalshiGetWeatherIndexCalibrationsResponse = {
	/** Index city ID. */
	city?: string | null;
	/** Always `celsius` — offsets and the city reference are Celsius quantities from the index methodology (the published index value itself is Fahrenheit). */
	units?: string | null;
	/** Configuration records, ascending by effective time. */
	calibrations?: Array<KalshiWeatherIndexCalibration> | null;
	[key: string]: unknown;
};

export type KalshiGetWeatherIndexResponse = {
	/** Index city ID. */
	city?: string | null;
	/** Index configuration version of the newest returned point (e.g. `miami-temperature-v1.0`). Empty when no points matched the window. */
	config_version?: string | null;
	/** Always `fahrenheit`. */
	units?: string | null;
	timeseries?: Array<KalshiWeatherIndexPoint> | null;
	[key: string]: unknown;
};

export type KalshiGetWeatherPointAvailabilityResponse = {
	/** Whether weather point markets can be created at all. */
	enabled?: boolean | null;
	/** The NOAA MRMS domains a location may lie in. */
	domains?: Array<KalshiWeatherPointDomain> | null;
	/** The variables on offer and where. A variable left out can't be created. */
	variables?: Array<KalshiWeatherPointVariableAvailability> | null;
	/** How many local calendar days a new market's window may touch. 2 means a window may cross midnight into the next day (`end_date` on the create request); anything less means it must start and end on one day. Every offered variable follows it. */
	max_window_days?: number | null;
	/** The longest window that crosses midnight, in hours. A window within one day can be the whole day, which lasts 25 hours when clocks go back. */
	max_window_hours?: number | null;
	[key: string]: unknown;
};

export type KalshiGetWithdrawalsResponse = {
	withdrawals?: Array<KalshiWithdrawal> | null;
	cursor?: string | null;
	[key: string]: unknown;
};

export type KalshiIncentiveProgram = {
	/** Unique identifier for the incentive program */
	id?: string | null;
	/** The unique identifier of the market associated with this incentive program */
	market_id?: string | null;
	/** The ticker symbol of the market associated with this incentive program */
	market_ticker?: string | null;
	/** The series of the market associated with this incentive program */
	series_ticker?: string | null;
	/** The event of the market associated with this incentive program; empty for a perpetual */
	event_ticker?: string | null;
	/** Type of incentive program */
	incentive_type?: string | null;
	/** Plain text description of the incentive program */
	incentive_description?: string | null;
	/** Start date of the incentive program */
	start_date?: string | null;
	/** End date of the incentive program */
	end_date?: string | null;
	/** Total reward for the period in centi-cents */
	period_reward?: number | null;
	/** Whether the incentive has been paid out */
	paid_out?: boolean | null;
	/** Discount factor in basis points (optional) */
	discount_factor_bps?: number | null;
	/** String representation of the target size for the incentive program (optional) */
	target_size_fp?: KalshiFixedPointCount | null;
	/** Maximum reward per account in centi-cents (optional) */
	max_reward_per_account?: number | null;
	[key: string]: unknown;
};

export type KalshiIncentiveSchedule = {
	/** The series the schedule covers */
	series_ticker?: string | null;
	/** The series' title */
	series_title?: string | null;
	/** The series' category */
	series_category?: string | null;
	/** The one event of the series the schedule covers; empty when it covers the whole series */
	event_ticker?: string | null;
	/** The event's title; empty when the schedule covers the whole series */
	event_title?: string | null;
	/** Type of the incentives the schedule creates */
	incentive_type?: string | null;
	/** The job that publishes the schedule. With the series, event and type, it identifies the schedule. */
	source?: string | null;
	/** What each market earns per window, in centi-cents, as period_reward is on an incentive program */
	reward?: number | null;
	/** Days per window; 0 rewards each market once, up to its close */
	window_days?: number | null;
	/** Discount factor in basis points (liquidity only) */
	discount_factor_bps?: number | null;
	/** String representation of the target size (liquidity only) */
	target_size_fp?: KalshiFixedPointCount | null;
	/** When the schedule stops (exclusive); null when it has no end */
	ends?: string | null;
	/** Plain text description of the schedule */
	description?: string | null;
	/** A promise that every market the schedule covers, including markets listed later, gets these terms window after window, from posted_ts until ends. When false the schedule is anticipated, not promised. */
	all_markets?: boolean | null;
	/** When the schedule was first published on its current terms */
	posted_ts?: string | null;
	/** When the schedule was last published */
	updated_ts?: string | null;
	[key: string]: unknown;
};

export type KalshiIndexedBalance = {
	exchange_index?: KalshiExchangeIndex | null;
	balance?: KalshiFixedPointDollars | null;
	[key: string]: unknown;
};

export type KalshiIntraExchangeInstanceTransfer = {
	/** Unique transfer id */
	transfer_id?: string | null;
	/** The client_transfer_id provided when the transfer was created. Omitted if none was provided. */
	client_transfer_id?: string | null;
	/** Source exchange instance */
	source?: KalshiExchangeInstance | null;
	/** Destination exchange instance */
	destination?: KalshiExchangeInstance | null;
	/** Source exchange shard index */
	source_exchange_shard?: number | null;
	/** Destination exchange shard index */
	destination_exchange_shard?: number | null;
	/** Transfer amount in dollars */
	amount?: KalshiFixedPointDollars | null;
	status?: KalshiIntraExchangeInstanceTransferStatus | null;
	/** Unix timestamp when the transfer was created */
	created_ts?: number | null;
	[key: string]: unknown;
};

export type KalshiIntraExchangeInstanceTransferResponse = {
	/** The ID of the transfer that was created */
	transfer_id?: string | null;
	[key: string]: unknown;
};

/** Transfer status. */
export type KalshiIntraExchangeInstanceTransferStatus = string;

export type KalshiListFCMSubtradersResponse = {
	subtraders?: Array<KalshiFCMSubtrader> | null;
	[key: string]: unknown;
};

export type KalshiLiveData = {
	/** Type of live data */
	type?: string | null;
	/** Live data details as a flexible object */
	details?: Record<string, KalshiJsonValue> | null;
	/** Milestone ID */
	milestone_id?: string | null;
	[key: string]: unknown;
};

export type KalshiMaintenanceWindow = {
	/** Start date and time of the maintenance window. */
	start_datetime?: string | null;
	/** End date and time of the maintenance window. */
	end_datetime?: string | null;
	[key: string]: unknown;
};

export type KalshiMarket = {
	ticker?: string | null;
	event_ticker?: string | null;
	/** Identifies the type of market */
	market_type?: string | null;
	title?: string | null;
	subtitle?: string | null;
	/** Shortened title for the yes side of this market */
	yes_sub_title?: string | null;
	/** Deprecated. Use `yes_sub_title` instead. Equal to `yes_sub_title` on every market created since September 2024. */
	no_sub_title?: string | null;
	created_time?: string | null;
	/** Time of the last non-trading metadata update. */
	updated_time?: string | null;
	open_time?: string | null;
	close_time?: string | null;
	/** Time when this market is expected to expire. Never later than `latest_expiration_time`. */
	expected_expiration_time?: string | null;
	/** Latest possible time for this market to expire */
	latest_expiration_time?: string | null;
	/** The amount of time after determination that the market settles */
	settlement_timer_seconds?: number | null;
	/** The current status of the market in its lifecycle. */
	status?: string | null;
	/** Price for the highest YES buy offer on this market in dollars */
	yes_bid_dollars?: KalshiFixedPointDollars | null;
	/** Total contract size of orders to buy YES at the best bid price (fixed-point count string). */
	yes_bid_size_fp?: KalshiFixedPointCount | null;
	/** Price for the lowest YES sell offer on this market in dollars */
	yes_ask_dollars?: KalshiFixedPointDollars | null;
	/** Total contract size of orders to sell YES at the best ask price (fixed-point count string). */
	yes_ask_size_fp?: KalshiFixedPointCount | null;
	/** Price for the highest NO buy offer on this market in dollars */
	no_bid_dollars?: KalshiFixedPointDollars | null;
	/** Price for the lowest NO sell offer on this market in dollars */
	no_ask_dollars?: KalshiFixedPointDollars | null;
	/** Price for the last traded YES contract on this market in dollars */
	last_price_dollars?: KalshiFixedPointDollars | null;
	/** String representation of the market volume in contracts */
	volume_fp?: KalshiFixedPointCount | null;
	/** String representation of the 24h market volume in contracts */
	volume_24h_fp?: KalshiFixedPointCount | null;
	result?: string | null;
	can_close_early?: boolean | null;
	/** String representation of the number of contracts bought on this market disconsidering netting */
	open_interest_fp?: KalshiFixedPointCount | null;
	/** The total value of a single contract at settlement in dollars */
	notional_value_dollars?: KalshiFixedPointDollars | null;
	/** Price for the highest YES buy offer on this market a day ago in dollars */
	previous_yes_bid_dollars?: KalshiFixedPointDollars | null;
	/** Price for the lowest YES sell offer on this market a day ago in dollars */
	previous_yes_ask_dollars?: KalshiFixedPointDollars | null;
	/** Price for the last traded YES contract on this market a day ago in dollars */
	previous_price_dollars?: KalshiFixedPointDollars | null;
	/** The settlement value of the YES/LONG side of the contract in dollars. Only filled after determination */
	settlement_value_dollars?: KalshiFixedPointDollars | null;
	/** Timestamp when the market was settled. Only filled for settled markets */
	settlement_ts?: string | null;
	/** Which settlement bounds apply to this market. default means the market has no settlement bounds */
	settlement_bounds_type?: string | null;
	/** The lowest value the YES/LONG side of the contract can settle at in dollars. Only filled when settlement_bounds_type is floor */
	settlement_floor_dollars?: KalshiFixedPointDollars | null;
	/** The value that was considered for the settlement */
	expiration_value?: string | null;
	/** The recorded datetime when the underlying event occurred, if available */
	occurrence_datetime?: string | null;
	/** Time when this market's fee waiver expires */
	fee_waiver_expiration_time?: string | null;
	/** The condition under which the market can close early */
	early_close_condition?: string | null;
	/** Strike type defines how the market strike is defined and evaluated */
	strike_type?: string | null;
	/** Minimum expiration value that leads to a YES settlement */
	floor_strike?: number | null;
	/** Maximum expiration value that leads to a YES settlement */
	cap_strike?: number | null;
	/** Mapping from expiration values to settlement values */
	functional_strike?: string | null;
	/** Expiration value for each target that leads to a YES settlement */
	custom_strike?: Record<string, KalshiJsonValue> | null;
	/** A plain language description of the most important market terms */
	rules_primary?: string | null;
	/** A plain language description of secondary market terms */
	rules_secondary?: string | null;
	/** The ticker of the multivariate event collection */
	mve_collection_ticker?: string | null;
	mve_selected_legs?: Array<KalshiMveSelectedLeg> | null;
	/** For a combo market (`mve_collection_ticker` is set), the number of selected legs that may lose while the market still resolves Yes. `0` is a standard combo, in which every selected leg must win. The value is a property of the collection and never changes. Present on every combo market and… */
	allowed_leg_misses?: number | null;
	primary_participant_key?: string | null;
	/** Price level structure for this market, defining price ranges and tick sizes */
	price_level_structure?: string | null;
	/** Valid price ranges for orders on this market */
	price_ranges?: Array<KalshiPriceRange> | null;
	/** If true, the market may be removed after determination if there is no activity on it */
	is_provisional?: boolean | null;
	exchange_index?: KalshiExchangeIndex | null;
	[key: string]: unknown;
};

export type KalshiMarketCandlestick = {
	/** Unix timestamp for the inclusive end of the candlestick period. */
	end_period_ts?: number | null;
	/** Open, high, low, close (OHLC) data for YES buy offers on the market during the candlestick period. */
	yes_bid?: KalshiBidAskDistribution | null;
	/** Open, high, low, close (OHLC) data for YES sell offers on the market during the candlestick period. */
	yes_ask?: KalshiBidAskDistribution | null;
	/** Open, high, low, close (OHLC) and more data for trade YES contract prices on the market during the candlestick period. */
	price?: KalshiPriceDistribution | null;
	/** String representation of the number of contracts bought on the market during the candlestick period. */
	volume_fp?: KalshiFixedPointCount | null;
	/** String representation of the number of contracts bought on the market by end of the candlestick period (end_period_ts). */
	open_interest_fp?: KalshiFixedPointCount | null;
	[key: string]: unknown;
};

export type KalshiMarketCandlestickHistorical = {
	/** Unix timestamp for the inclusive end of the candlestick period. */
	end_period_ts?: number | null;
	/** Open, high, low, close (OHLC) data for YES buy offers on the market during the candlestick period. */
	yes_bid?: KalshiBidAskDistributionHistorical | null;
	/** Open, high, low, close (OHLC) data for YES sell offers on the market during the candlestick period. */
	yes_ask?: KalshiBidAskDistributionHistorical | null;
	/** Open, high, low, close (OHLC) and more data for trade YES contract prices on the market during the candlestick period. */
	price?: KalshiPriceDistributionHistorical | null;
	/** String representation of the number of contracts bought on the market during the candlestick period. */
	volume?: KalshiFixedPointCount | null;
	/** String representation of the number of contracts bought on the market by end of the candlestick period (end_period_ts). */
	open_interest?: KalshiFixedPointCount | null;
	[key: string]: unknown;
};

export type KalshiMarketCandlesticksResponse = {
	/** Market ticker string (e.g., 'INXD-24JAN01'). */
	market_ticker?: string | null;
	/** Array of candlestick data points for the market. Includes an initial data point at the start timestamp when available. */
	candlesticks?: Array<KalshiMarketCandlestick> | null;
	[key: string]: unknown;
};

export type KalshiMarketMetadata = {
	/** The ticker of the market. */
	market_ticker?: string | null;
	/** A path to an image that represents this market. */
	image_url?: string | null;
	/** The color code for the market. */
	color_code?: string | null;
	[key: string]: unknown;
};

export type KalshiMarketOrderbookFp = {
	ticker?: string | null;
	orderbook_fp?: KalshiOrderbookCountFp | null;
	[key: string]: unknown;
};

export type KalshiMarketPosition = {
	/** Unique identifier for the market */
	ticker?: string | null;
	exchange_index?: KalshiExchangeIndex | null;
	/** Total spent trading this market in dollars, including past trades; not the remaining position's cost or value. */
	total_traded_dollars?: KalshiFixedPointDollars | null;
	/** Signed net contracts as a fixed-point string: positive for YES, negative for NO, zero for no net position. */
	position_fp?: KalshiFixedPointCount | null;
	/** Cost basis of the remaining position in dollars, excluding fees; not current market value or realized loss. */
	market_exposure_dollars?: KalshiFixedPointDollars | null;
	/** Locked in profit and loss, in dollars, before fees. Fees are reported separately in `fees_paid_dollars`. */
	realized_pnl_dollars?: KalshiFixedPointDollars | null;
	/** Fees paid on fill orders, in dollars */
	fees_paid_dollars?: KalshiFixedPointDollars | null;
	/** Last time the position is updated */
	last_updated_ts?: string | null;
	/** Whether netting applies to this position's event. Set at the subaccount's first order in the event. */
	netting_enabled?: boolean | null;
	[key: string]: unknown;
};

export type KalshiMilestone = {
	/** Unique identifier for the milestone. */
	id?: string | null;
	/** Category of the milestone. E.g. Sports, Elections, Esports, Crypto. */
	category?: string | null;
	/** Type of the milestone. E.g. football_game, basketball_game, soccer_tournament_multi_leg, baseball_game, hockey_match, golf_tournament, political_race. */
	type?: string | null;
	/** Start date of the milestone. */
	start_date?: string | null;
	/** End date of the milestone, if any. */
	end_date?: string | null;
	/** List of event tickers related to this milestone. */
	related_event_tickers?: Array<string> | null;
	/** Title of the milestone. */
	title?: string | null;
	/** Notification message for the milestone. */
	notification_message?: string | null;
	/** Source id of milestone if available. */
	source_id?: string | null;
	/** Source ids of milestone if available. */
	source_ids?: Record<string, string> | null;
	/** Additional details about the milestone. `details.status`, when present, is maintained by a periodic background job. It lags the game's live state and may be stale or inaccurate, for example remaining `live` after the game ends. For game status, prefer live data, which is updated far more often:… */
	details?: Record<string, KalshiJsonValue> | null;
	/** List of event tickers directly related to the outcome of this milestone. */
	primary_event_tickers?: Array<string> | null;
	/** Last time this structured target was updated. */
	last_updated_ts?: string | null;
	[key: string]: unknown;
};

export type KalshiMultivariateEventCollection = {
	/** Unique identifier for the collection. */
	collection_ticker?: string | null;
	/** Series associated with the collection. Events produced in the collection will be associated with this series. */
	series_ticker?: string | null;
	/** Exchange index inherited from the collection's series. */
	exchange_index?: KalshiExchangeIndex | null;
	/** Title of the collection. */
	title?: string | null;
	/** Short description of the collection. */
	description?: string | null;
	/** The open date of the collection. Before this time, the collection cannot be interacted with. */
	open_date?: string | null;
	/** The close date of the collection. After this time, the collection cannot be interacted with. */
	close_date?: string | null;
	/** List of events with their individual configuration. */
	associated_events?: Array<KalshiAssociatedEvent> | null;
	/** [DEPRECATED - Use associated_events instead] A list of events associated with the collection. Markets in these events can be passed as inputs to the Create endpoint. */
	associated_event_tickers?: Array<string> | null;
	/** Legacy field. Always false. */
	is_ordered?: boolean | null;
	/** [DEPRECATED - Use associated_events instead] Whether the collection accepts multiple markets from the same event passed into Create. */
	is_single_market_per_event?: boolean | null;
	/** [DEPRECATED - Use associated_events instead] Whether the collection requires that only the market side of 'yes' may be used. */
	is_all_yes?: boolean | null;
	/** The minimum number of markets that must be passed into Create (inclusive). */
	size_min?: number | null;
	/** The maximum number of markets that must be passed into Create (inclusive). */
	size_max?: number | null;
	/** A functional description of the collection describing how inputs affect the output. */
	functional_description?: string | null;
	/** Price level structure used for new markets created in this collection. Existing markets may differ; use the market's price_level_structure and price_ranges for its current pricing. */
	price_level_structure?: string | null;
	/** Price bands and tick sizes in fixed-point dollars for new markets created in this collection. Use these ranges to determine valid prices rather than hardcoding the structure name. */
	price_ranges?: Array<KalshiPriceRange> | null;
	/** The number of selected legs that may lose while a combo from this collection still pays Yes. `0` is a standard combo, in which every selected leg must win. With `1`, a combo of N legs pays Yes when at least N-1 legs win. Set when the collection is created and never changes; every market and RFQ… */
	allowed_leg_misses?: number | null;
	[key: string]: unknown;
};

export type KalshiMveSelectedLeg = {
	/** Unique identifier for the selected event */
	event_ticker?: string | null;
	/** Unique identifier for the selected market */
	market_ticker?: string | null;
	/** The side of the selected market */
	side?: string | null;
	/** The settlement value of the YES/LONG side of the contract in dollars. Only filled after determination */
	yes_settlement_value_dollars?: KalshiFixedPointDollars | null;
	[key: string]: unknown;
};

export type KalshiOrder = {
	order_id?: string | null;
	/** Unique identifier for users */
	user_id?: string | null;
	client_order_id?: string | null;
	ticker?: string | null;
	/** Deprecated. Use `outcome_side` (or `book_side`) instead. See [Order direction](/getting_started/order_direction). This field will not be removed before May 14, 2026. */
	side?: string | null;
	/** Deprecated. Use `outcome_side` (or `book_side`) instead. See [Order direction](/getting_started/order_direction). This field will not be removed before May 14, 2026. */
	action?: string | null;
	/** The outcome side this order is positioned for. buy-yes and sell-no produce 'yes'; buy-no and sell-yes produce 'no'. `outcome_side` describes directional exposure only; it does not change the order's price. An order at price `p` with `outcome_side=no` is matched by an order at the same price `p`… */
	outcome_side?: string | null;
	/** Same directional bit as outcome_side in book vocabulary. 'bid' is equivalent to outcome_side 'yes'; 'ask' is equivalent to outcome_side 'no'. `outcome_side` and `book_side` will become the canonical way to determine order direction. The legacy `action`, `side`, and `is_yes` fields will be… */
	book_side?: KalshiBookSide | null;
	type?: string | null;
	status?: KalshiOrderStatus | null;
	/** The yes price for this order in fixed-point dollars */
	yes_price_dollars?: KalshiFixedPointDollars | null;
	/** The no price for this order in fixed-point dollars */
	no_price_dollars?: KalshiFixedPointDollars | null;
	/** String representation of the number of contracts that have been filled */
	fill_count_fp?: KalshiFixedPointCount | null;
	/** String representation of the remaining contracts for this order */
	remaining_count_fp?: KalshiFixedPointCount | null;
	/** String representation of the initial size of the order (contract units) */
	initial_count_fp?: KalshiFixedPointCount | null;
	/** The cost of filled taker orders in dollars */
	taker_fill_cost_dollars?: KalshiFixedPointDollars | null;
	/** The cost of filled maker orders in dollars */
	maker_fill_cost_dollars?: KalshiFixedPointDollars | null;
	/** Fees paid on filled taker contracts, in dollars */
	taker_fees_dollars?: KalshiFixedPointDollars | null;
	/** Fees paid on filled maker contracts, in dollars */
	maker_fees_dollars?: KalshiFixedPointDollars | null;
	expiration_time?: string | null;
	created_time?: string | null;
	/** The last update to an order (modify, cancel, fill) */
	last_update_time?: string | null;
	self_trade_prevention_type?: KalshiSelfTradePreventionType | null;
	/** The order group this order is part of */
	order_group_id?: string | null;
	/** If this flag is set to true, the order will be canceled if the order is open and trading on the exchange is paused for any reason. */
	cancel_order_on_pause?: boolean | null;
	/** Subaccount number (0 for primary, 1-63 for subaccounts). */
	subaccount_number?: number | null;
	exchange_index?: KalshiExchangeIndex | null;
	[key: string]: unknown;
};

export type KalshiOrderGroup = {
	/** Unique identifier for the order group */
	id?: string | null;
	/** String representation of the current maximum contracts allowed over a rolling 15-second window. */
	contracts_limit_fp?: KalshiFixedPointCount | null;
	/** Whether auto-cancel is enabled for this order group */
	is_auto_cancel_enabled?: boolean | null;
	exchange_index?: KalshiExchangeIndex | null;
	[key: string]: unknown;
};

export type KalshiOrderQueuePosition = {
	/** The order ID */
	order_id?: string | null;
	/** The market ticker */
	market_ticker?: string | null;
	/** The number of preceding shares before the order in the queue. */
	queue_position_fp?: KalshiFixedPointCount | null;
	[key: string]: unknown;
};

/** The status of an order */
export type KalshiOrderStatus = string;

/** Orderbook with fixed-point contract counts (fp) in all dollar price levels. */
export type KalshiOrderbookCountFp = {
	yes_dollars?: Array<KalshiPriceLevelDollarsCountFp> | null;
	no_dollars?: Array<KalshiPriceLevelDollarsCountFp> | null;
	[key: string]: unknown;
};

/** Outcome side. */
export type KalshiOutcomeSide = string;

export type KalshiPercentilePoint = {
	/** The percentile value (0-9999). */
	percentile?: number | null;
	/** The raw numerical forecast value. */
	raw_numerical_forecast?: number | null;
	/** The processed numerical forecast value. */
	numerical_forecast?: number | null;
	/** The human-readable formatted forecast value. */
	formatted_forecast?: string | null;
	[key: string]: unknown;
};

/** Play-by-play data organized by period. */
export type KalshiPlayByPlay = {
	periods?: Array<{
		events?: Array<Record<string, KalshiJsonValue>> | null;
		[key: string]: unknown;
	}> | null;
	[key: string]: unknown;
};

export type KalshiPriceDistribution = {
	/** First traded YES contract price on the market during the candlestick period (in dollars). May be null if there was no trade during the period. */
	open_dollars?: KalshiFixedPointDollars | null;
	/** Lowest traded YES contract price on the market during the candlestick period (in dollars). May be null if there was no trade during the period. */
	low_dollars?: KalshiFixedPointDollars | null;
	/** Highest traded YES contract price on the market during the candlestick period (in dollars). May be null if there was no trade during the period. */
	high_dollars?: KalshiFixedPointDollars | null;
	/** Last traded YES contract price on the market during the candlestick period (in dollars). May be null if there was no trade during the period. */
	close_dollars?: KalshiFixedPointDollars | null;
	/** Mean traded YES contract price on the market during the candlestick period (in dollars). May be null if there was no trade during the period. */
	mean_dollars?: KalshiFixedPointDollars | null;
	/** Last traded YES contract price on the market before the candlestick period (in dollars). May be null if there were no trades before the period. */
	previous_dollars?: KalshiFixedPointDollars | null;
	/** Minimum close price of any market during the candlestick period (in dollars). */
	min_dollars?: KalshiFixedPointDollars | null;
	/** Maximum close price of any market during the candlestick period (in dollars). */
	max_dollars?: KalshiFixedPointDollars | null;
	[key: string]: unknown;
};

export type KalshiPriceDistributionHistorical = {
	/** Price of the first trade during the candlestick period (in dollars). Null if no trades occurred. */
	open?: KalshiFixedPointDollars | null;
	/** Lowest trade price during the candlestick period (in dollars). Null if no trades occurred. */
	low?: KalshiFixedPointDollars | null;
	/** Highest trade price during the candlestick period (in dollars). Null if no trades occurred. */
	high?: KalshiFixedPointDollars | null;
	/** Price of the last trade during the candlestick period (in dollars). Null if no trades occurred. */
	close?: KalshiFixedPointDollars | null;
	/** Volume-weighted average price during the candlestick period (in dollars). Null if no trades occurred. */
	mean?: KalshiFixedPointDollars | null;
	/** Close price from the previous candlestick period (in dollars). Null if this is the first candlestick or no prior trade exists. */
	previous?: KalshiFixedPointDollars | null;
	[key: string]: unknown;
};

/** Price level in dollars represented as [dollars_string, fp] where dollars_string is like "0.1500" and fp is a FixedPointCount string (fixed-point contract count). The second element is the contract quantity (not price). */
export type KalshiPriceLevelDollarsCountFp = Array<string>;

export type KalshiPriceRange = {
	/** Starting price for this range in dollars */
	start?: string | null;
	/** Ending price for this range in dollars */
	end?: string | null;
	/** Price step/tick size for this range in dollars */
	step?: string | null;
	[key: string]: unknown;
};

export type KalshiProposeBlockTradeResponse = {
	/** The ID of the newly created block trade proposal */
	block_trade_proposal_id?: string | null;
	[key: string]: unknown;
};

export type KalshiQuote = {
	/** UUID of the quote. Preserve the exact returned string. */
	id?: string | null;
	/** UUID of the RFQ this quote is responding to. */
	rfq_id?: string | null;
	/** Public communications ID of the quote creator */
	creator_id?: string | null;
	/** Public communications ID of the RFQ creator (pseudonymous). When obscure_creator_id is enabled, other users receive the shared placeholder "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855" (SHA-256 of empty input). The creator sees their normal ID. After this quote executes… */
	rfq_creator_id?: string | null;
	/** The ticker of the market this quote is for */
	market_ticker?: string | null;
	/** String representation of the number of contracts in the quote */
	contracts_fp?: KalshiFixedPointCount | null;
	/** Bid price for YES contracts, in dollars */
	yes_bid_dollars?: KalshiFixedPointDollars | null;
	/** Bid price for NO contracts, in dollars */
	no_bid_dollars?: KalshiFixedPointDollars | null;
	/** Timestamp when the quote was created */
	created_ts?: string | null;
	/** Timestamp when the quote was last updated */
	updated_ts?: string | null;
	/** Current status of the quote */
	status?: string | null;
	/** The side that was accepted (yes or no) */
	accepted_side?: string | null;
	/** Timestamp when the quote was accepted */
	accepted_ts?: string | null;
	/** Timestamp when the quote was confirmed */
	confirmed_ts?: string | null;
	/** Timestamp when the quote was executed */
	executed_ts?: string | null;
	/** Timestamp when the quote was cancelled */
	cancelled_ts?: string | null;
	/** Whether to rest the remainder of the quote after execution */
	rest_remainder?: boolean | null;
	/** Whether the quote creator's order is post-only (visible when the caller is the quote creator) */
	post_only?: boolean | null;
	/** Reason for quote cancellation if cancelled */
	cancellation_reason?: string | null;
	/** User ID of the quote creator (private field) */
	creator_user_id?: string | null;
	/** User ID of the RFQ creator (private field) */
	rfq_creator_user_id?: string | null;
	/** Total value requested in the RFQ in dollars */
	rfq_target_cost_dollars?: KalshiFixedPointDollars | null;
	/** True when the RFQ's target cost is principal-only and the contracts-offered sizes were computed without reserving taker fees (fees are charged on top of the target cost). */
	target_cost_excludes_fees?: boolean | null;
	/** Order ID for the RFQ creator (private field) */
	rfq_creator_order_id?: string | null;
	/** Order ID for the quote creator (private field) */
	creator_order_id?: string | null;
	/** Subaccount number of the quote creator (visible when the caller is the quote creator) */
	creator_subaccount?: number | null;
	/** Subaccount number of the RFQ creator (visible when the caller is the RFQ creator) */
	rfq_creator_subaccount?: number | null;
	/** Number of YES contracts offered in the quote (fixed-point) */
	yes_contracts_fp?: KalshiFixedPointCount | null;
	/** Number of NO contracts offered in the quote (fixed-point) */
	no_contracts_fp?: KalshiFixedPointCount | null;
	[key: string]: unknown;
};

export type KalshiRFQ = {
	/** UUID of the RFQ. Preserve the exact returned string. */
	id?: string | null;
	/** Public communications ID of the RFQ creator (pseudonymous). When obscure_creator_id is enabled, other users receive the shared placeholder "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855" (SHA-256 of empty input). The creator sees their normal ID. After successful quote… */
	creator_id?: string | null;
	/** The ticker of the market this RFQ is for */
	market_ticker?: string | null;
	/** String representation of the number of contracts requested in the RFQ */
	contracts_fp?: KalshiFixedPointCount | null;
	/** Total value of the RFQ in dollars */
	target_cost_dollars?: KalshiFixedPointDollars | null;
	/** True when the target cost is principal-only and quote sizes are computed without reserving taker fees (fees are charged on top). */
	target_cost_excludes_fees?: boolean | null;
	/** Current status of the RFQ (open, closed) */
	status?: string | null;
	/** Timestamp when the RFQ was created */
	created_ts?: string | null;
	/** Ticker of the MVE collection this market belongs to */
	mve_collection_ticker?: string | null;
	/** Selected legs for the MVE collection */
	mve_selected_legs?: Array<KalshiMveSelectedLeg> | null;
	/** For an RFQ on a combo (`mve_collection_ticker` is set), the number of selected legs that may lose while the combo still pays Yes. `0` is a standard combo, in which every selected leg must win. With `1`, a combo of N legs pays Yes when at least N-1 legs win. The value is a property of the… */
	allowed_leg_misses?: number | null;
	/** Whether to rest the remainder of the RFQ after execution */
	rest_remainder?: boolean | null;
	/** Reason for RFQ cancellation if cancelled */
	cancellation_reason?: string | null;
	/** User ID of the RFQ creator (private field) */
	creator_user_id?: string | null;
	/** Subaccount number of the RFQ creator (visible when the caller is the RFQ creator) */
	creator_subaccount?: number | null;
	/** Timestamp when the RFQ was cancelled */
	cancelled_ts?: string | null;
	/** Timestamp when the RFQ was last updated */
	updated_ts?: string | null;
	/** Identifier of the RFQ batch this RFQ is a child of. Omitted for an RFQ outside a batch. A child can be quoted like a single RFQ, with the differences described in [Request for Quote](/getting_started/rfqs#rfq-batch-children). */
	rfq_batch_id?: string | null;
	[key: string]: unknown;
};

/** Collateral an automatic rebalance leaves behind for resting orders. `none` reserves no collateral for resting orders. `max` reserves the largest single market-side commitment. `sum` reserves the summed margin of every resting order. */
export type KalshiRestingMarginReservation = string;

export type KalshiSchedule = {
	/** The standard operating hours of the exchange. All times are expressed in ET. Outside of these times trading will be unavailable. */
	standard_hours?: Array<KalshiWeeklySchedule> | null;
	/** Scheduled maintenance windows, during which the exchange may be unavailable. */
	maintenance_windows?: Array<KalshiMaintenanceWindow> | null;
	[key: string]: unknown;
};

export type KalshiScopeList = {
	/** List of scopes */
	scopes?: Array<string> | null;
	[key: string]: unknown;
};

export type KalshiSearchConcertsResponse = {
	concerts?: Array<KalshiConcert> | null;
	[key: string]: unknown;
};

/** The self-trade prevention type for orders. `taker_at_cross` cancels the taker order when it would trade against another order from the same user; execution stops and any partial fills already matched are executed. `maker` cancels the resting maker order and continues matching. */
export type KalshiSelfTradePreventionType = string;

export type KalshiSeries = {
	/** Ticker that identifies this series. */
	ticker?: string | null;
	/** Description of the frequency of the series. There is no fixed value set here, but will be something human-readable like weekly, daily, one-off. */
	frequency?: string | null;
	/** Title describing the series. For full context use you should use this field with the title field of the events belonging to this series. */
	title?: string | null;
	/** Category is the primary category of this series. */
	category?: string | null;
	/** Categories is the list of discovery categories for this series. The `category` filter on Get Series List matches any entry in this list. May be empty. */
	categories?: Array<string> | null;
	/** Tags specifies the subjects that this series relates to, multiple series from different categories can have the same tags. */
	tags?: Array<string> | null;
	/** SettlementSources specifies the official sources used for the determination of markets within the series. Methodology is defined in the rulebook. */
	settlement_sources?: Array<KalshiSettlementSource> | null;
	/** ContractUrl provides a direct link to the original filing of the contract which underlies the series. */
	contract_url?: string | null;
	/** ContractTermsUrl is the URL to the current terms of the contract underlying the series. */
	contract_terms_url?: string | null;
	/** Internal product metadata of the series. */
	product_metadata?: Record<string, KalshiJsonValue> | null;
	/** FeeType is a string representing the series' fee structure. Fee structures can be found at https://kalshi.com/docs/kalshi-fee-schedule.pdf. 'quadratic' is described by the General Trading Fees Table, 'quadratic_with_maker_fees' is described by the General Trading Fees Table with maker fees… */
	fee_type?: KalshiFeeType | null;
	/** FeeMultiplier is a floating point multiplier applied to the fee calculations. */
	fee_multiplier?: number | null;
	/** AdditionalProhibitions is a list of additional trading prohibitions for this series. */
	additional_prohibitions?: Array<string> | null;
	/** String representation of the total number of contracts traded across all events in this series. */
	volume_fp?: KalshiFixedPointCount | null;
	/** Timestamp of when this series' metadata was last updated. */
	last_updated_ts?: string | null;
	exchange_index?: KalshiExchangeIndex | null;
	[key: string]: unknown;
};

export type KalshiSeriesFeeChange = {
	/** Unique identifier for this fee change */
	id?: string | null;
	/** Series ticker this fee change applies to */
	series_ticker?: string | null;
	/** New fee type for the series */
	fee_type?: KalshiFeeType | null;
	/** New fee multiplier for the series */
	fee_multiplier?: number | null;
	/** Timestamp when this fee change is scheduled to take effect */
	scheduled_ts?: string | null;
	[key: string]: unknown;
};

export type KalshiSettlement = {
	/** The ticker symbol of the market that was settled. */
	ticker?: string | null;
	exchange_index?: KalshiExchangeIndex | null;
	/** The event ticker symbol of the market that was settled. */
	event_ticker?: string | null;
	/** The outcome of the market settlement. 'yes' = market resolved to YES, 'no' = market resolved to NO, 'scalar' = scalar market settled at a specific value. */
	market_result?: string | null;
	/** String representation of the number of YES contracts owned at the time of settlement. */
	yes_count_fp?: KalshiFixedPointCount | null;
	/** Total cost basis of all YES contracts in fixed-point dollars. */
	yes_total_cost_dollars?: KalshiFixedPointDollars | null;
	/** String representation of the number of NO contracts owned at the time of settlement. */
	no_count_fp?: KalshiFixedPointCount | null;
	/** Total cost basis of all NO contracts in fixed-point dollars. */
	no_total_cost_dollars?: KalshiFixedPointDollars | null;
	/** DEPRECATED: Total revenue earned from this settlement in cents, rounded down to a whole cent. Use `revenue_dollars` instead. */
	revenue?: number | null;
	/** Total payout for this position after any settlement rounding fee, in fixed-point dollars. Exact where `revenue` drops a fraction of a cent. Always returned; not listed as required so that a client generated from this spec still reads responses from a server that predates the field. */
	revenue_dollars?: KalshiFixedPointDollars | null;
	/** Timestamp when the market was settled and payouts were processed. */
	settled_time?: string | null;
	/** Total fees paid in fixed point dollars. */
	fee_cost?: KalshiFixedPointDollars | null;
	/** DEPRECATED: Payout of a single yes contract in cents, rounded down to a whole cent. Use `value_dollars` instead. */
	value?: number | null;
	/** Exact payout of a single yes contract in fixed-point dollars. A scalar market can pay a fraction of a cent, which `value` drops. Omitted, like `value`, when the market has no recorded settlement value, which is not the same as a payout of `"0.0000"`. */
	value_dollars?: KalshiFixedPointDollars | null;
	[key: string]: unknown;
};

export type KalshiSettlementSource = {
	/** Name of the settlement source */
	name?: string | null;
	/** URL to the settlement source */
	url?: string | null;
	[key: string]: unknown;
};

export type KalshiSportFilterDetails = {
	/** List of scopes available for this sport */
	scopes?: Array<string> | null;
	/** Mapping of competitions to their scope lists */
	competitions?: Record<string, KalshiScopeList> | null;
	[key: string]: unknown;
};

export type KalshiStructuredTarget = {
	/** Unique identifier for the structured target. */
	id?: string | null;
	/** Name of the structured target. */
	name?: string | null;
	/** Type of the structured target. */
	type?: string | null;
	/** Additional details about the structured target. Contains flexible JSON data specific to the target type. */
	details?: Record<string, KalshiJsonValue> | null;
	/** External source identifier for the structured target, if available (e.g., third-party data provider ID). */
	source_id?: string | null;
	/** Source ids of structured target if available. */
	source_ids?: Record<string, string> | null;
	/** Timestamp when this structured target was last updated. */
	last_updated_ts?: string | null;
	[key: string]: unknown;
};

export type KalshiSubaccountBalance = {
	/** Subaccount number (0 for primary, 1-63 for subaccounts). */
	subaccount_number?: number | null;
	/** Exchange index the balance is held on. */
	exchange_index?: number | null;
	/** Balance in dollars. */
	balance?: KalshiFixedPointDollars | null;
	/** Unix timestamp of last balance update. */
	updated_ts?: number | null;
	[key: string]: unknown;
};

export type KalshiSubaccountNettingConfig = {
	/** Subaccount number (0 for primary, 1-63 for subaccounts). */
	subaccount_number?: number | null;
	/** Whether netting is enabled for this subaccount. */
	enabled?: boolean | null;
	/** Exchange index of the subaccount. */
	exchange_index?: number | null;
	[key: string]: unknown;
};

export type KalshiSubaccountTransfer = {
	/** Unique identifier for this transfer. */
	transfer_id?: string | null;
	/** Source subaccount number (0 for primary, 1-63 for subaccounts). */
	from_subaccount?: number | null;
	/** Destination subaccount number (0 for primary, 1-63 for subaccounts). */
	to_subaccount?: number | null;
	/** Cash transfer amount in cents. */
	amount_cents?: number | null;
	/** Unix timestamp when the transfer was created. */
	created_ts?: number | null;
	/** Exchange index the transfer was applied on. */
	exchange_index?: number | null;
	[key: string]: unknown;
};

export type KalshiTargetBalanceAllocation = {
	/** Exchange index that receives this percentage of sweepable balance */
	exchange_index?: number | null;
	/** Target percentage of sweepable balance for the exchange index */
	percent?: number | null;
	[key: string]: unknown;
};

export type KalshiTrade = {
	/** Unique identifier for this trade */
	trade_id?: string | null;
	/** Unique identifier for the market */
	ticker?: string | null;
	/** String representation of the number of contracts bought or sold in this trade */
	count_fp?: KalshiFixedPointCount | null;
	/** Yes price for this trade in dollars */
	yes_price_dollars?: KalshiFixedPointDollars | null;
	/** No price for this trade in dollars */
	no_price_dollars?: KalshiFixedPointDollars | null;
	/** Deprecated. Use `taker_outcome_side` (or `taker_book_side`) instead. See [Order direction](/getting_started/order_direction). This field will not be removed before May 14, 2026. */
	taker_side?: string | null;
	/** The outcome side the taker is positioned for. buy-yes and sell-no produce 'yes'; buy-no and sell-yes produce 'no'. `taker_outcome_side` describes directional exposure only; it does not change the trade's price. A trade at price `p` with `taker_outcome_side=no` is matched against the maker at the… */
	taker_outcome_side?: string | null;
	/** Same directional bit as taker_outcome_side in book vocabulary. 'bid' is equivalent to taker_outcome_side 'yes'; 'ask' is equivalent to taker_outcome_side 'no'. `taker_outcome_side` and `taker_book_side` will become the canonical way to determine trade direction. The legacy `taker_side` field… */
	taker_book_side?: KalshiBookSide | null;
	/** Timestamp when this trade was executed */
	created_time?: string | null;
	/** True if this trade was matched off-book as a block trade (e.g. via RFQ / negotiated block proposal); false for trades that filled on the standard order book. */
	is_block_trade?: boolean | null;
	[key: string]: unknown;
};

export type KalshiUpdateFCMSubtraderBlockedCategoriesResponse = {
	/** The subtrader's full resulting blocked set, sorted ascending. */
	categories?: Array<string> | null;
	[key: string]: unknown;
};

export type KalshiWeatherIndexCalibration = {
	/** Configuration version (e.g. `miami-temperature-v1.0-cal-20260831`). Index points report the version they were computed under in their `config_version` field. */
	config_version?: string | null;
	/** When the record was published, unix milliseconds UTC. */
	published_at_ms?: number | null;
	/** The record governs event minutes at or after this time (unix milliseconds UTC), until superseded by the next record. */
	effective_at_ms?: number | null;
	/** Why the configuration changed. */
	change_reason?: string | null;
	/** Start of the trailing observation window the offsets were estimated from. Absent on records not derived from a calibration window (the launch configuration). */
	calibration_window_start_ms?: number | null;
	/** End of the calibration window (exclusive). */
	calibration_window_end_ms?: number | null;
	/** City reference B_c in Celsius: the weight-dot-offset sum over all configured member stations. */
	city_reference_c?: number | null;
	/** Configured member stations, in configuration order. */
	stations?: Array<KalshiWeatherIndexCalibrationStation> | null;
	[key: string]: unknown;
};

export type KalshiWeatherIndexCalibrationStation = {
	/** Member station ID (e.g. `KMIA1M`). */
	station_id?: string | null;
	/** Base weight (weights sum to 1.0 across members). */
	weight?: number | null;
	/** Station offset in Celsius (positive = station normally runs warmer than its peers). */
	offset_c?: number | null;
	/** Weekly-calibration disposition, present only on weekly calibration records: `updated ...` with the residual count, target, and applied adjustment, or `insufficient ...` when the prior offset was retained. */
	update_note?: string | null;
	[key: string]: unknown;
};

export type KalshiWeatherIndexPoint = {
	/** Event minute, unix milliseconds UTC. */
	t?: number | null;
	/** Published index value, Fahrenheit rounded to 0.01. Absent on `incomplete` points, which have no canonical value yet. */
	v?: number | null;
	/** `normal` (every member contributed its exact-minute primary observation) or `degraded` (a member was absent, fallback-fed, or substituted by quality control; the value is equally settlement-eligible). With `detailed=true`, trailing minutes still inside their receipt deadline are additionally… */
	status?: string | null;
	/** Number of accepted member stations backing the point. Absent on `incomplete` points. */
	contributors?: number | null;
	/** Present only on points produced by the labelled historical backfill that seeds a city's series for the period before it went live. `synoptic_latency` means the receipt-deadline test used `observation_time + Synoptic ingest latency` in place of Kalshi's local receipt clock. Absent on canonical… */
	receipt_basis?: string | null;
	/** Per-station audit readings (only with `detailed=true`), sorted by station ID — every configured member's reported value and QC disposition before incorporation into the index. */
	stations?: Array<KalshiWeatherIndexStationReading> | null;
	[key: string]: unknown;
};

export type KalshiWeatherIndexStationReading = {
	/** Member station (e.g. `KMIA1M`) or its official fallback ID. */
	station_id?: string | null;
	/** Disposition: `ok` (accepted), `missing` (no eligible observation), `late` (received after the deadline; diagnostic only), a QC rejection (`range`, `rate_spatial`, `extreme`), or `pending` (raw reading on an `incomplete` minute, not yet quality-controlled). */
	code?: string | null;
	/** `hf_asos` (exact-minute primary) or `metar` (carried-forward official observation). Absent when no reading was available. */
	source?: string | null;
	/** Raw reported temperature in Fahrenheit (unrounded — only the published index value carries output rounding). Absent for `missing` members. */
	temp_f?: number | null;
	/** Observation time for carried-forward fallbacks (differs from the event minute). Absent for exact-minute primaries. */
	obs_time_ms?: number | null;
	/** Local wire-receipt time backing the eligibility deadline. */
	received_at_ms?: number | null;
	/** Why the primary observation was passed over when a fallback was selected instead. */
	primary_code?: string | null;
	[key: string]: unknown;
};

export type KalshiWeatherPointDomain = {
	/** Domain name, such as `conus`. */
	name?: string | null;
	/** Northernmost grid cell center, in degrees latitude. */
	north?: number | null;
	/** Southernmost grid cell center, in degrees latitude. */
	south?: number | null;
	/** Westernmost grid cell center, in degrees longitude. */
	west?: number | null;
	/** Easternmost grid cell center, in degrees longitude. */
	east?: number | null;
	[key: string]: unknown;
};

/** What a weather point market measures over its window, and the unit and allowed range of its thresholds: - `precip_hours`: number of whole hours with at least 0.01 inch of precipitation. Whole hours, 0 to the length of the window. - `precip_total`: total precipitation. Hundredths of an inch, 0 to… */
export type KalshiWeatherPointVariable = string;

export type KalshiWeatherPointVariableAvailability = {
	variable?: KalshiWeatherPointVariable | null;
	/** Names of the domains new markets of this variable may be created in. */
	domains?: Array<string> | null;
	[key: string]: unknown;
};

export type KalshiWeeklySchedule = {
	/** Start date and time for when this weekly schedule is effective. */
	start_time?: string | null;
	/** End date and time for when this weekly schedule is no longer effective. */
	end_time?: string | null;
	/** Trading hours for Monday. May contain multiple sessions. */
	monday?: Array<KalshiDailySchedule> | null;
	/** Trading hours for Tuesday. May contain multiple sessions. */
	tuesday?: Array<KalshiDailySchedule> | null;
	/** Trading hours for Wednesday. May contain multiple sessions. */
	wednesday?: Array<KalshiDailySchedule> | null;
	/** Trading hours for Thursday. May contain multiple sessions. */
	thursday?: Array<KalshiDailySchedule> | null;
	/** Trading hours for Friday. May contain multiple sessions. */
	friday?: Array<KalshiDailySchedule> | null;
	/** Trading hours for Saturday. May contain multiple sessions. */
	saturday?: Array<KalshiDailySchedule> | null;
	/** Trading hours for Sunday. May contain multiple sessions. */
	sunday?: Array<KalshiDailySchedule> | null;
	[key: string]: unknown;
};

export type KalshiWithdrawal = {
	/** Unique identifier for the withdrawal. */
	id?: string | null;
	/** Current status of the withdrawal. 'applied' means funds have been deducted from balance. */
	status?: string | null;
	/** Payment type used for the withdrawal. */
	type?: string | null;
	/** Withdrawal amount in cents. */
	amount_cents?: number | null;
	/** Fee charged for the withdrawal in cents. */
	fee_cents?: number | null;
	/** Unix timestamp of when the withdrawal was created. */
	created_ts?: number | null;
	/** Unix timestamp of when the withdrawal was finalized (applied, failed, or returned). */
	finalized_ts?: number | null;
	[key: string]: unknown;
};

export type KalshiOperationInputs = {
	'account.apiUsageLevelProgress': Record<string, never>;
	'account.endpointCosts': Record<string, never>;
	'account.limits': Record<string, never>;
	'account.upgradeApiUsageLevel': Record<string, never>;
	'apiKeys.create': {
		/** Name for the API key. This helps identify the key's purpose */
		name: string;
		/** RSA or Ed25519 public key in PEM format (`-----BEGIN PUBLIC KEY-----`). This will be used to verify signatures on API requests - RSA-PSS with SHA-256 for RSA keys, Ed25519 for Ed25519 keys */
		public_key: string;
		/** List of scopes to grant to the API key. If the broad `write` parent scope is included, `read` must also be included. Child scopes may be granted without the broad parent scope. Defaults to full access (`read`, `write`) if not provided. */
		scopes?: Array<KalshiApiKeyScopeInput>;
		/** If set, restricts the API key to a single sub-account (0-63) that you own. A restricted key may only read and trade on that sub-account; it cannot act on other sub-accounts, transfer funds between sub-accounts, or create sub-accounts. Omit to leave the key unrestricted. Mutually exclusive with… */
		subaccount?: number;
		/** FCM members only. If set, binds the API key to a single FCM subtrader that you own, spelled {your_user_id}_{suffix} with a suffix of 1-16 case-sensitive ASCII alphanumeric characters. The subtrader must already exist. A bound key is the institution's trading credential for that subtrader - FIX… */
		fcm_subtrader_id?: string;
	};
	'apiKeys.delete': {
		/** API key ID to delete */
		api_key: string;
	};
	'apiKeys.generate': {
		/** Name for the API key. This helps identify the key's purpose */
		name: string;
		key_type?: KalshiApiKeyTypeInput;
		/** List of scopes to grant to the API key. If the broad `write` parent scope is included, `read` must also be included. Child scopes may be granted without the broad parent scope. Defaults to full access (`read`, `write`) if not provided. */
		scopes?: Array<KalshiApiKeyScopeInput>;
		/** If set, restricts the API key to a single sub-account (0-63) that you own. A restricted key may only read and trade on that sub-account; it cannot act on other sub-accounts, transfer funds between sub-accounts, or create sub-accounts. Omit to leave the key unrestricted. Mutually exclusive with… */
		subaccount?: number;
		/** FCM members only. If set, binds the API key to a single FCM subtrader that you own, spelled {your_user_id}_{suffix} with a suffix of 1-16 case-sensitive ASCII alphanumeric characters. The subtrader must already exist. A bound key is the institution's trading credential for that subtrader - FIX… */
		fcm_subtrader_id?: string;
	};
	'apiKeys.list': {
		/** Return only API keys bound to this FCM subtrader. Spelled {your_user_id}_{suffix}; only FCM members hold bound keys. Omit to return every key. */
		fcm_subtrader_id?: string;
	};
	'communications.blockTrades.accept': {
		/** Block trade proposal ID */
		block_trade_proposal_id: string;
		/** Subtrader ID to book your side onto. It may differ from the one the proposal named. Omit both this and subaccount to keep the proposal's. Provide either this or subaccount, not both. */
		subtrader_id?: string;
		/** User-managed subaccount number to book your side onto (0 for primary, 1-63 for numbered subaccounts). It may differ from the one the proposal named. Omit both this and subtrader_id to keep the proposal's. Provide either this or subtrader_id, not both. */
		subaccount?: number;
	};
	'communications.blockTrades.cancel': {
		/** Block trade proposal ID */
		block_trade_proposal_id: string;
	};
	'communications.blockTrades.list': {
		/** Pagination cursor. Use the cursor value returned from the previous response to get the next page of results. Leave empty for the first page. */
		cursor?: string;
		/** Filter by market ticker */
		market_ticker?: string;
		/** Parameter to specify the number of results per page. Defaults to 100. */
		limit?: number;
		/** Filter block trade proposals by status */
		status?: string;
	};
	'communications.blockTrades.propose': {
		/** User ID of the buyer */
		buyer_user_id: string;
		/** Subtrader ID of the buyer. Provide either this or buyer_subaccount, not both. */
		buyer_subtrader_id?: string;
		/** User-managed subaccount number of the buyer (0 for primary, 1-63 for numbered subaccounts). Provide either this or buyer_subtrader_id, not both. */
		buyer_subaccount?: number;
		/** User ID of the seller */
		seller_user_id: string;
		/** Subtrader ID of the seller. Provide either this or seller_subaccount, not both. */
		seller_subtrader_id?: string;
		/** User-managed subaccount number of the seller (0 for primary, 1-63 for numbered subaccounts). Provide either this or seller_subtrader_id, not both. */
		seller_subaccount?: number;
		/** The ticker of the market for this block trade */
		market_ticker: string;
		/** Price in centi-cents */
		price_centi_cents: number;
		/** Number of contracts in centicounts */
		centicount: number;
		/** The maker side of the trade */
		maker_side: 'yes' | 'no';
		/** Expiration time of the proposal */
		expiration_ts: string;
	};
	'communications.blockTrades.reject': {
		/** Block trade proposal ID */
		block_trade_proposal_id: string;
	};
	'communications.id': Record<string, never>;
	'communications.quotes.create': {
		/** The UUID of the RFQ to quote on. Pass the RFQ ID unchanged; malformed IDs return HTTP 400. */
		rfq_id: string;
		/** The bid price for YES contracts, in dollars */
		yes_bid: KalshiFixedPointDollarsInput;
		/** The bid price for NO contracts, in dollars */
		no_bid: KalshiFixedPointDollarsInput;
		/** Whether to rest the remainder of the quote after execution */
		rest_remainder: boolean;
		/** If true, the quote creator's resting order will be cancelled rather than crossed if it would take liquidity. Defaults to false. */
		post_only?: boolean;
		/** Optional subaccount number to place the quote under (0 for primary, 1-63 for subaccounts) */
		subaccount?: number;
		/** The `allowed_leg_misses` of the RFQ, as you priced it. Required when that value is above `0`: a quote on a combo that allows leg misses is rejected with `allowed_leg_misses_required` unless it states the same value, and with `allowed_leg_misses_mismatch` if it states another. Optional otherwise;… */
		allowed_leg_misses?: number;
	};
	'communications.quotes.list': {
		/** Pagination cursor. Use the cursor value returned from the previous response to get the next page of results. Leave empty for the first page. */
		cursor?: string;
		/** Restricts the response to quotes last updated after a timestamp, formatted as a Unix Timestamp */
		min_ts?: number;
		/** Restricts the response to quotes last updated before a timestamp, formatted as a Unix Timestamp */
		max_ts?: number;
		/** Parameter to specify the number of results per page. Defaults to 500. */
		limit?: number;
		/** Filter quotes by status */
		status?: string;
		/** Filter quotes by quote creator user ID */
		quote_creator_user_id?: string;
		/** Filter for quotes created by the authenticated user. */
		user_filter?: KalshiUserFilterInput;
		/** Filter for quotes responding to RFQs created by the authenticated user. */
		rfq_user_filter?: KalshiUserFilterInput;
		/** Filter quotes by RFQ creator user ID */
		rfq_creator_user_id?: string;
		/** Filter quotes by RFQ creator subtrader ID (FCM members only) */
		rfq_creator_subtrader_id?: string;
		/** Filter quotes by RFQ UUID. Pass the RFQ ID unchanged; malformed IDs return HTTP 400. */
		rfq_id?: string;
	};
	'communications.rfqs.create': {
		/** The ticker of the market for which to create an RFQ */
		market_ticker: string;
		/** Whole-contract count for the RFQ. Use contracts_fp for partial contract values; if both are provided, they must match. */
		contracts?: number;
		/** Fixed-point number of contracts for the RFQ. Supports partial contracts in 0.01-contract increments; if contracts is also provided, both values must match. */
		contracts_fp?: KalshiFixedPointCountInput | null;
		/** DEPRECATED: The target cost for the RFQ in centi-cents. Use target_cost_dollars instead. */
		target_cost_centi_cents?: number;
		/** The target cost for the RFQ in dollars */
		target_cost_dollars?: KalshiFixedPointDollarsInput;
		/** Sizes quotes against the target cost as principal only (contracts = target cost / price), with your taker fees charged on top of the target cost. By default (false) the target cost caps principal plus Kalshi fees, and quote sizes are reduced to make room for the fees. Only valid together with a… */
		target_cost_excludes_fees?: boolean;
		/** Replace the RFQ creator's public communications ID with a shared empty-input SHA-256 hash for other users. Applies to RFQ responses and broadcasts, and to quotes before successful execution. Successful execution reveals the normal ID in subsequent RFQ responses and in the executed quote.… */
		obscure_creator_id?: boolean;
		/** Whether to rest the remainder of the RFQ after execution */
		rest_remainder: boolean;
		/** Whether to close your older open RFQs to make room for this one. When true, the oldest open RFQs on the subaccount are closed, on any market, until at most two remain open including this one. An RFQ with a confirmed quote, or with an accepted quote still inside its confirmation window, is never… */
		replace_existing?: boolean;
		/** The subtrader to create the RFQ for (FCM members only) */
		subtrader_id?: string;
		/** The subaccount number to create the RFQ for (direct members only; 0 for primary, 1-63 for subaccounts) */
		subaccount?: number;
	};
	'communications.rfqs.delete': {
		/** RFQ UUID returned when the RFQ was created. Pass it unchanged; malformed IDs return HTTP 400. */
		rfq_id: string;
	};
	'communications.rfqs.get': {
		/** RFQ UUID returned when the RFQ was created. Pass it unchanged; malformed IDs return HTTP 400. */
		rfq_id: string;
	};
	'communications.rfqs.list': {
		/** Pagination cursor. Use the cursor value returned from the previous response to get the next page of results. Leave empty for the first page. */
		cursor?: string;
		/** Event ticker to filter by. Only a single event ticker is supported. */
		event_ticker?: string;
		/** Filter by market ticker */
		market_ticker?: string;
		/** Subaccount number (0 for primary, 1-63 for subaccounts). If omitted, defaults to all subaccounts. */
		subaccount?: number;
		/** Parameter to specify the number of results per page. Defaults to 100. */
		limit?: number;
		/** Filter RFQs by status */
		status?: string;
		/** Filter RFQs by creator user UUID. Use user_filter=self for the authenticated user. */
		creator_user_id?: string;
		user_filter?: KalshiUserFilterInput;
	};
	'communications.rfqs.quotes.accept': {
		/** RFQ UUID returned when the RFQ was created. Pass it unchanged; malformed IDs return HTTP 400. */
		rfq_id: string;
		/** Quote UUID. Pass the ID exactly as received when the quote was created; malformed IDs return HTTP 400. */
		quote_id: string;
		/** The side of the quote to accept (yes or no) */
		accepted_side: 'yes' | 'no';
	};
	'communications.rfqs.quotes.confirm': {
		/** RFQ UUID returned when the RFQ was created. Pass it unchanged; malformed IDs return HTTP 400. */
		rfq_id: string;
		/** Quote UUID. Pass the ID exactly as received when the quote was created; malformed IDs return HTTP 400. */
		quote_id: string;
	};
	'communications.rfqs.quotes.delete': {
		/** RFQ UUID returned when the RFQ was created. Pass it unchanged; malformed IDs return HTTP 400. */
		rfq_id: string;
		/** Quote UUID. Pass the ID exactly as received when the quote was created; malformed IDs return HTTP 400. */
		quote_id: string;
	};
	'communications.rfqs.quotes.get': {
		/** RFQ UUID returned when the RFQ was created. Pass it unchanged; malformed IDs return HTTP 400. */
		rfq_id: string;
		/** Quote UUID. Pass the ID exactly as received when the quote was created; malformed IDs return HTTP 400. */
		quote_id: string;
	};
	'customMarkets.concertCancellation.availability': {
		/** Count shows from this venue-local date, as YYYY-MM-DD. Omitted counts from today. */
		date_from?: string;
		/** Count shows up to this venue-local date, inclusive, as YYYY-MM-DD. Omitted for no end. */
		date_to?: string;
	};
	'customMarkets.concertCancellation.concerts': {
		/** One of the metros from `GET /concert_cancellation_markets/availability`, such as `jambase:1`. */
		metro_id: string;
		/** List shows from this venue-local date, as YYYY-MM-DD. Omitted, or a date that has passed, lists from today. Pages count from it. */
		date_from?: string;
		/** List shows up to this venue-local date, inclusive, as YYYY-MM-DD. Must not be before `date_from`. Omitted for no end. */
		date_to?: string;
		/** Page to return, starting at 1. */
		page?: number;
	};
	'customMarkets.concertCancellation.create': {
		/** The show, as `jambase:`, from the concert listing or search. */
		jambase_event_id: string;
		/** The venue-local date the show is scheduled for, as YYYY-MM-DD. It must match the show's current listing. */
		scheduled_date: string;
		cover: KalshiConcertCoverInput;
	};
	'customMarkets.concertCancellation.searchConcerts': {
		/** The name to search for, or part of one. 2 to 80 characters; some searches need at least 3. */
		q: string;
	};
	'customMarkets.weatherPoint.availability': Record<string, never>;
	'customMarkets.weatherPoint.create': {
		/** Latitude of the location in degrees. */
		latitude: number;
		/** Longitude of the location in degrees. */
		longitude: number;
		variable: KalshiWeatherPointVariableInput;
		/** How the measured value is compared to the thresholds: `greater` settles Yes strictly above `floor_value`, `less` strictly below `cap_value`, and `between` from `floor_value` to `cap_value` inclusive. */
		strike_type: 'greater' | 'less' | 'between';
		/** Lower threshold, in the variable's unit. Required for `greater` and `between`, and must be left out for `less`. For `precip_hours` with `greater` it must be below the number of hours in the window. */
		floor_value?: number;
		/** Upper threshold, in the variable's unit. Required for `less` and `between`, and must be left out for `greater`. For the precipitation variables with `less` it must be above 0. For `between` it must not be below `floor_value`. */
		cap_value?: number;
		/** Local calendar date the window starts on, as YYYY-MM-DD in `timezone`. */
		date: string;
		/** Local calendar date the window ends on, as YYYY-MM-DD in `timezone`. Leave it out, or repeat `date`, for a window within one day. Set it to the day after `date` for a window that crosses midnight in `timezone`; `end_hour` is then read on this date, and the window is at most 24 hours long. Any… */
		end_date?: string;
		/** First local hour of the window (0-23). */
		start_hour: number;
		/** Local hour the window ends at, exclusive (1-24). Within one day it must be after `start_hour`; 24 is the following midnight, so 0 to 24 is the whole day. With `end_date` the day after `date` it is an hour of that day and must not be after `start_hour`, so 23 to 3 is 11pm to 3am and 8 to 8 is 24… */
		end_hour: number;
		/** IANA time zone that `date`, `end_date` and the hours are read in. It only says which span of time they mean, and needn't be the location's; the market's title and rules are written in the location's own time zone, whatever is sent here. The window must start and end on whole UTC hours, so zones… */
		timezone: string;
	};
	'events.candlesticks': {
		/** The event ticker */
		ticker: string;
		/** The series ticker */
		series_ticker: string;
		/** Start timestamp for the range */
		start_ts: number;
		/** End timestamp for the range */
		end_ts: number;
		/** Specifies the length of each candlestick period, in minutes. Must be one minute, one hour, or one day. */
		period_interval: 1 | 60 | 1440;
	};
	'events.feeChanges': {
		event_ticker?: string;
		/** Number of results per page. Defaults to 100. */
		limit?: number;
		/** Pagination cursor. Use the cursor value returned from the previous response to get the next page of results. Leave empty for the first page. */
		cursor?: string;
	};
	'events.forecastPercentileHistory': {
		/** The event ticker */
		ticker: string;
		/** The series ticker */
		series_ticker: string;
		/** Array of percentile values to retrieve (0-9999, max 10 values) */
		percentiles: Array<number>;
		/** Start timestamp for the range */
		start_ts: number;
		/** End timestamp for the range */
		end_ts: number;
		/** Specifies the length of each forecast period, in minutes. 0 for 5-second intervals, or 1, 60, or 1440 for minute-based intervals. */
		period_interval: 0 | 1 | 60 | 1440;
	};
	'events.get': {
		/** Event ticker */
		event_ticker: string;
		/** Return event metadata without loading child markets. Use GET /markets with event_ticker, limit and cursor for bounded market pages. Cannot be combined with with_nested_markets=true. */
		exclude_markets?: boolean;
		/** If true, markets are included within the event object. If false (default), markets are returned as a separate top-level field in the response. Historical markets settled before the historical cutoff will not be included. */
		with_nested_markets?: boolean;
	};
	'events.list': {
		/** Parameter to specify the number of results per page. Defaults to 200. Maximum value is 200. */
		limit?: number;
		/** Parameter to specify the pagination cursor. Use the cursor value returned from the previous response to get the next page of results. Leave empty for the first page. */
		cursor?: string;
		/** Parameter to specify if nested markets should be included in the response. When true, each event will include a 'markets' field containing a list of Market objects associated with that event. Historical markets settled before the historical cutoff will not be included. */
		with_nested_markets?: boolean;
		/** If true, includes related milestones as a field alongside events. */
		with_milestones?: boolean;
		/** Filter by event status. Possible values are 'unopened', 'open', 'closed', 'settled'. Leave empty to return events with any status. */
		status?: 'unopened' | 'open' | 'closed' | 'settled' | '';
		/** Filter by series ticker */
		series_ticker?: string;
		/** Filter by specific event tickers. Comma-separated list of event tickers to retrieve. */
		tickers?: string;
		/** Filter events with at least one market with close timestamp greater than this Unix timestamp (in seconds). */
		min_close_ts?: number;
		/** Filter events with metadata updated after this Unix timestamp (in seconds). Use this to efficiently poll for changes. */
		min_updated_ts?: number;
	};
	'events.listMultivariate': {
		/** Number of results per page. Defaults to 100. Maximum value is 200. */
		limit?: number;
		/** Pagination cursor. Use the cursor value returned from the previous response to get the next page of results. */
		cursor?: string;
		/** Filter by series ticker */
		series_ticker?: string;
		/** Filter events by collection ticker. Returns only multivariate events belonging to the specified collection. Cannot be used together with series_ticker. */
		collection_ticker?: string;
		/** Filter by specific event tickers. Comma-separated list of event tickers to retrieve. */
		tickers?: string;
		/** Parameter to specify if nested markets should be included in the response. When true, each event will include a 'markets' field containing a list of Market objects associated with that event. */
		with_nested_markets?: boolean;
	};
	'events.metadata': {
		/** Event ticker */
		event_ticker: string;
	};
	'exchange.schedule': Record<string, never>;
	'exchange.status': Record<string, never>;
	'exchange.userDataTimestamp': Record<string, never>;
	'fcm.fills': {
		/** Filter items after this Unix timestamp */
		min_ts?: number;
		/** Filter items before this Unix timestamp */
		max_ts?: number;
		/** Pagination cursor. Use the cursor value returned from the previous response to get the next page of results. Leave empty for the first page. */
		cursor?: string;
	};
	'fcm.orders': {
		/** Restricts the response to orders for a specific subtrader (FCM members only). Required unless client_order_ids is supplied. For an API key bound to a subtrader, defaults to the bound subtrader when omitted and must equal it when supplied. */
		subtrader_id?: string;
		/** Client order IDs to filter by, as a comma-separated list (maximum 100). Only orders created within the last 24 hours are searched, and a min_ts earlier than that is raised to 24 hours ago. Client order IDs are only unique within a subtrader among live and recent orders, so a single ID can match… */
		client_order_ids?: string;
		/** Pagination cursor. Use the cursor value returned from the previous response to get the next page of results. Leave empty for the first page. */
		cursor?: string;
		/** Event ticker to filter by. Only a single event ticker is supported. */
		event_ticker?: string;
		/** Filter by market ticker */
		ticker?: string;
		/** Restricts the response to orders after a timestamp, formatted as a Unix Timestamp */
		min_ts?: number;
		/** Restricts the response to orders before a timestamp, formatted as a Unix Timestamp */
		max_ts?: number;
		/** Restricts the response to orders that have a certain status */
		status?: 'resting' | 'canceled' | 'executed';
		/** Parameter to specify the number of results per page. Defaults to 100 */
		limit?: number;
	};
	'fcm.positions.list': {
		/** Restricts the response to positions for a specific subtrader (FCM members only). Required unless the API key is bound to a subtrader, in which case it defaults to the bound subtrader when omitted and must equal it when supplied. */
		subtrader_id?: string;
		/** Ticker of desired positions */
		ticker?: string;
		/** Event ticker of desired positions */
		event_ticker?: string;
		/** Restricts the positions to those with any of following fields with non-zero values, as a comma separated list */
		count_filter?: string;
		/** Settlement status of the markets to return. Defaults to unsettled */
		settlement_status?: 'all' | 'unsettled' | 'settled';
		/** Parameter to specify the number of results per page. Defaults to 100 */
		limit?: number;
		/** The Cursor represents a pointer to the next page of records in the pagination */
		cursor?: string;
	};
	'fcm.positions.transfer': {
		/** Full id of the FCM subtrader giving up the position, as returned by `GET /fcm/subtraders`. */
		source_subtrader_id: string;
		/** Subtrader under your error account that receives the position, `{error_account_id}_{suffix}` with a 1-16 character alphanumeric suffix. Created if it does not exist. */
		target_subtrader_id: string;
		/** Ticker of the market whose position is moved. */
		market_ticker: string;
		/** Contracts to move, in centicounts (contracts x 100). Positive moves YES, negative moves NO. Must be a non-zero whole number of contracts, e.g. 1000 for 10 YES or -500 for 5 NO. */
		position_centicount: number;
		/** YES price per contract in centicents (cents x 100), in whole cents, even when moving NO. For example, 4500 is 45 cents. */
		price_centicents: number;
	};
	'fcm.subtraders.blockedCategories.get': {
		/** The subtrader whose blocked categories should be returned. Must belong to the requesting FCM. */
		subtrader_id: string;
	};
	'fcm.subtraders.blockedCategories.update': {
		/** The subtrader whose blocked categories should be updated. Must belong to the requesting FCM. */
		subtrader_id: string;
		/** A single event category to add to or remove from the blocked set, 1-100 characters (e.g. "Politics"). */
		category: string;
		/** True adds the category to the blocked set; false removes it. Removing a category that is not blocked is a no-op. */
		blocked: boolean;
	};
	'fcm.subtraders.create': {
		/** Suffix for the new subtrader, 1-16 case-sensitive ASCII alphanumeric characters ([A-Za-z0-9]). The full subtrader id becomes {your_account_id}_{suffix}. */
		subtrader_suffix: string;
	};
	'fcm.subtraders.dailyCap.delete': {
		/** The subtrader whose daily cap should be removed. Must belong to the requesting FCM. */
		subtrader_id: string;
	};
	'fcm.subtraders.dailyCap.get': {
		/** The subtrader whose daily cap should be returned. Must belong to the requesting FCM. Required unless the API key is bound to a subtrader, in which case it defaults to the bound subtrader when omitted and must equal it when supplied. */
		subtrader_id?: string;
	};
	'fcm.subtraders.dailyCap.update': {
		/** The subtrader whose daily cap should be set. Must belong to the requesting FCM. */
		subtrader_id: string;
		limit: KalshiFixedPointDollarsInput;
	};
	'fcm.subtraders.list': Record<string, never>;
	'historical.cutoff': Record<string, never>;
	'historical.fills': {
		/** Filter by market ticker. Accepts a comma-separated list of up to 100 market tickers. */
		ticker?: string;
		/** Filter items after this Unix timestamp */
		min_ts?: number;
		/** Filter items before this Unix timestamp */
		max_ts?: number;
		/** Number of results per page. Defaults to 100. */
		limit?: number;
		/** Pagination cursor. Use the cursor value returned from the previous response to get the next page of results. Leave empty for the first page. */
		cursor?: string;
		/** Subaccount number (0 for primary, 1-63 for subaccounts). If omitted, defaults to all subaccounts. */
		subaccount?: number;
	};
	'historical.markets.candlesticks': {
		/** Market ticker - unique identifier for the specific market */
		ticker: string;
		/** Start timestamp (Unix timestamp). Candlesticks will include those ending on or after this time. */
		start_ts: number;
		/** End timestamp (Unix timestamp). Candlesticks will include those ending on or before this time. */
		end_ts: number;
		/** Time period length of each candlestick in minutes. Valid values are 1 (1 minute), 60 (1 hour), or 1440 (1 day). */
		period_interval: 1 | 60 | 1440;
	};
	'historical.markets.get': {
		/** Market ticker */
		ticker: string;
	};
	'historical.markets.list': {
		/** Number of results per page. Defaults to 100. Maximum value is 1000. */
		limit?: number;
		/** Pagination cursor. Use the cursor value returned from the previous response to get the next page of results. Leave empty for the first page. */
		cursor?: string;
		/** Filter by specific market tickers. Comma-separated list of market tickers to retrieve. */
		tickers?: string;
		/** Event ticker to filter by. Only a single event ticker is supported. */
		event_ticker?: string;
		/** Filter by series ticker */
		series_ticker?: string;
		/** Filter by multivariate events (combos). By default, MVE markets are included. */
		mve_filter?: 'exclude' | null;
	};
	'historical.orders': {
		/** Filter by market ticker */
		ticker?: string;
		/** Filter items after this Unix timestamp */
		min_ts?: number;
		/** Filter items before this Unix timestamp */
		max_ts?: number;
		/** Number of results per page. Defaults to 100. */
		limit?: number;
		/** Pagination cursor. Use the cursor value returned from the previous response to get the next page of results. Leave empty for the first page. */
		cursor?: string;
		/** Subaccount number (0 for primary, 1-63 for subaccounts). If omitted, defaults to all subaccounts. */
		subaccount?: number;
	};
	'historical.positions': {
		/** Filter by market ticker */
		ticker?: string;
		/** Event ticker to filter by. Only a single event ticker is supported. */
		event_ticker?: string;
		/** Subaccount number (0 for primary, 1-63 for subaccounts). Defaults to 0. Subaccount-restricted API keys default to their locked subaccount and must omit this parameter or pass their locked subaccount. */
		subaccount?: number;
		/** Number of results per page. Defaults to 100. */
		limit?: number;
		/** Pagination cursor. Use the cursor value returned from the previous response to get the next page of results. Leave empty for the first page. */
		cursor?: string;
	};
	'historical.trades': {
		/** Filter by market ticker */
		ticker?: string;
		/** Filter items after this Unix timestamp */
		min_ts?: number;
		/** Filter items before this Unix timestamp */
		max_ts?: number;
		/** Number of results per page. Defaults to 100. Maximum value is 1000. */
		limit?: number;
		/** Pagination cursor. Use the cursor value returned from the previous response to get the next page of results. Leave empty for the first page. */
		cursor?: string;
		/** Filter trades by whether they are block trades. Omit to return all trades. Set to `true` to return only block trades. Set to `false` to return only non-block trades. */
		is_block_trade?: boolean;
	};
	'incentives.dlpPrograms': Record<string, never>;
	'incentives.programs': {
		/** Status filter. Can be "all", "active", "upcoming", "closed", or "paid_out". Default is "all". */
		status?: 'all' | 'active' | 'upcoming' | 'closed' | 'paid_out';
		/** Type filter. Can be "all", "liquidity", "volume", "margin_maker_volume", or "margin_taker_volume". Default is "all". */
		type?:
			| 'all'
			| 'liquidity'
			| 'volume'
			| 'margin_maker_volume'
			| 'margin_taker_volume';
		/** Filter by exact incentive description. */
		incentive_description?: string;
		/** Filter to one series' incentives. */
		series_ticker?: string;
		/** Filter to one event's incentives. A perpetual's incentives belong to no event. */
		event_ticker?: string;
		/** Number of results per page. Defaults to 100. Maximum value is 10000. */
		limit?: number;
		/** Cursor for pagination */
		cursor?: string;
	};
	'incentives.schedules': Record<string, never>;
	'liveData.batch': {
		/** Array of milestone IDs */
		milestone_ids: Array<string>;
		/** When true, includes player-level statistics in the live data response. Supported for Pro Football, Pro Basketball, and College Men's Basketball milestones that have player ID mappings configured. Has no effect for other sports or milestones without player mappings. */
		include_player_stats?: boolean;
	};
	'liveData.event': {
		/** Event ticker */
		event_ticker: string;
		/** Optional chart range hint (e.g. `15min`, `1h`, `1d`). When the underlying live data type supports it, restricts the returned timeseries to the requested window. */
		range?: string;
	};
	'liveData.gameStats': {
		/** Milestone ID */
		milestone_id: string;
	};
	'liveData.get': {
		/** Type of live data */
		type: string;
		/** Milestone ID */
		milestone_id: string;
		/** When true, includes player-level statistics in the live data response. Supported for Pro Football, Pro Basketball, and College Men's Basketball milestones that have player ID mappings configured. Has no effect for other sports or milestones without player mappings. */
		include_player_stats?: boolean;
	};
	'liveData.getByMilestone': {
		/** Milestone ID */
		milestone_id: string;
		/** When true, includes player-level statistics in the live data response. Supported for Pro Football, Pro Basketball, and College Men's Basketball milestones that have player ID mappings configured. Has no effect for other sports or milestones without player mappings. */
		include_player_stats?: boolean;
	};
	'liveData.weather': {
		/** Index city ID (e.g. `miami`) */
		city: string;
		/** Window start, unix milliseconds (inclusive). Defaults to `to` minus 24 hours. Must be paired with `to` unless `last_sec` is used. */
		from?: number;
		/** Window end, unix milliseconds (inclusive). Defaults to now. */
		to?: number;
		/** Trailing window in seconds; equivalent to `from=now-last_sec`, `to=now`. Mutually exclusive with `from`/`to`. */
		last_sec?: number;
		/** Include per-station audit readings on every point. */
		detailed?: boolean;
	};
	'liveData.weatherCalibrations': {
		/** Index city ID (e.g. `miami`) */
		city: string;
	};
	'markets.batchCandlesticks': {
		/** Comma-separated list of market tickers (maximum 100) */
		market_tickers: string;
		/** Start timestamp in Unix seconds */
		start_ts: number;
		/** End timestamp in Unix seconds */
		end_ts: number;
		/** Candlestick period interval in minutes */
		period_interval: number;
		/** If true, prepends the latest candlestick available before the start_ts. This synthetic candlestick is created by: 1. Finding the most recent real candlestick before start_ts 2. Projecting it forward to the first period boundary (calculated as the next period interval after start_ts) 3. Setting… */
		include_latest_before_start?: boolean;
	};
	'markets.candlesticks': {
		/** Series ticker - the series that contains the target market */
		series_ticker: string;
		/** Market ticker - unique identifier for the specific market */
		ticker: string;
		/** Start timestamp (Unix timestamp). Candlesticks will include those ending on or after this time. */
		start_ts: number;
		/** End timestamp (Unix timestamp). Candlesticks will include those ending on or before this time. */
		end_ts: number;
		/** Time period length of each candlestick in minutes. Valid values are 1 (1 minute), 60 (1 hour), or 1440 (1 day). */
		period_interval: 1 | 60 | 1440;
		/** If true, prepends the latest candlestick available before the start_ts. This synthetic candlestick is created by: 1. Finding the most recent real candlestick before start_ts 2. Projecting it forward to the first period boundary (calculated as the next period interval after start_ts) 3. Setting… */
		include_latest_before_start?: boolean;
	};
	'markets.get': {
		/** Market ticker */
		ticker: string;
	};
	'markets.list': {
		/** Number of results per page. Defaults to 100. Maximum value is 1000. */
		limit?: number;
		/** Pagination cursor. Use the cursor value returned from the previous response to get the next page of results. Leave empty for the first page. */
		cursor?: string;
		/** Event ticker to filter by. Only a single event ticker is supported. */
		event_ticker?: string;
		/** Filter by series ticker */
		series_ticker?: string;
		/** Filter items that created after this Unix timestamp */
		min_created_ts?: number;
		/** Filter items that created before this Unix timestamp */
		max_created_ts?: number;
		/** Return markets with metadata updated later than this Unix timestamp (in seconds). Tracks non-trading changes only. May be combined with max_updated_ts and mve_filter=exclude. May also be combined with series_ticker, which requires mve_filter=exclude. Incompatible with other filters. */
		min_updated_ts?: number;
		/** Return markets with metadata updated at or before this Unix timestamp (in seconds). Tracks non-trading changes only. May be combined with min_updated_ts and mve_filter=exclude. May also be combined with series_ticker, which requires mve_filter=exclude. Incompatible with other filters. */
		max_updated_ts?: number;
		/** Filter items that close before this Unix timestamp */
		max_close_ts?: number;
		/** Filter items that close after this Unix timestamp */
		min_close_ts?: number;
		/** Filter items that settled after this Unix timestamp */
		min_settled_ts?: number;
		/** Filter items that settled before this Unix timestamp */
		max_settled_ts?: number;
		/** Filter by market status. Leave empty to return markets with any status. */
		status?: 'unopened' | 'open' | 'paused' | 'closed' | 'settled' | '';
		/** Filter by specific market tickers. Comma-separated list of market tickers to retrieve. */
		tickers?: string;
		/** Filter by multivariate events (combos). 'only' returns only multivariate events, 'exclude' excludes multivariate events. */
		mve_filter?: 'only' | 'exclude';
	};
	'markets.orderbook': {
		/** Market ticker */
		ticker: string;
		/** Number of price levels to return per side, counted from the best bid. Omit it or pass 0 for all levels; pass 1-100 for a specific depth. Values below 0 or above 100 are rejected with 400. */
		depth?: number;
	};
	'markets.orderbooks': {
		/** List of market tickers to fetch orderbooks for */
		tickers: Array<string>;
	};
	'markets.trades': {
		/** Number of results per page. Defaults to 100. Maximum value is 1000. */
		limit?: number;
		/** Pagination cursor. Use the cursor value returned from the previous response to get the next page of results. Leave empty for the first page. */
		cursor?: string;
		/** Filter by market ticker */
		ticker?: string;
		/** Filter items after this Unix timestamp */
		min_ts?: number;
		/** Filter items before this Unix timestamp */
		max_ts?: number;
		/** Filter trades by whether they are block trades. Omit to return all trades. Set to `true` to return only block trades. Set to `false` to return only non-block trades. */
		is_block_trade?: boolean;
	};
	'milestones.get': {
		/** Milestone ID */
		milestone_id: string;
	};
	'milestones.list': {
		/** Number of milestones to return per page */
		limit: number;
		/** Minimum start date to filter milestones. Format RFC3339 timestamp */
		minimum_start_date?: string;
		/** Filter by milestone category. E.g. Sports, Elections, Esports, Crypto. */
		category?: string;
		/** Filter by competition. E.g. Pro Football, Pro Basketball (M), Pro Baseball, Pro Hockey, College Football. */
		competition?: string;
		/** Filter by source id */
		source_id?: string;
		/** Filter by milestone type. E.g. football_game, basketball_game, soccer_tournament_multi_leg, baseball_game, hockey_match, political_race. */
		type?: string;
		/** Filter by related event ticker */
		related_event_ticker?: string;
		/** Pagination cursor. Use the cursor value returned from the previous response to get the next page of results */
		cursor?: string;
		/** Filter milestones with metadata updated after this Unix timestamp (in seconds). Use this to efficiently poll for changes. */
		min_updated_ts?: number;
	};
	'multivariateCollections.createMarket': {
		/** Collection ticker */
		collection_ticker: string;
		/** List of selected markets that act as parameters to determine which market is created. */
		selected_markets: Array<KalshiTickerPairInput>;
		/** Whether to include the market payload in the response. */
		with_market_payload?: boolean;
	};
	'multivariateCollections.get': {
		/** Collection ticker */
		collection_ticker: string;
	};
	'multivariateCollections.list': {
		/** Only return collections of a certain status. Can be unopened, open, or closed. */
		status?: 'unopened' | 'open' | 'closed';
		/** Only return collections associated with a particular event ticker. */
		associated_event_ticker?: string;
		/** Only return collections with a particular series ticker. */
		series_ticker?: string;
		/** Specify the maximum number of results. */
		limit?: number;
		/** The Cursor represents a pointer to the next page of records in the pagination. This optional parameter, when filled, should be filled with the cursor string returned in a previous request to this end-point. */
		cursor?: string;
	};
	'orderGroups.create': {
		/** Optional subaccount number to use for this order group (0 for primary, 1-63 for subaccounts). Subaccount-restricted API keys must omit this field or pass their locked subaccount. */
		subaccount?: number;
		/** Specifies the maximum number of contracts that can be matched within this group over a rolling 15-second window. Whole contracts only. Provide contracts_limit or contracts_limit_fp; if both provided they must match. */
		contracts_limit?: number;
		/** String representation of the maximum number of contracts that can be matched within this group over a rolling 15-second window. Provide contracts_limit or contracts_limit_fp; if both provided they must match. */
		contracts_limit_fp?: KalshiFixedPointCountInput | null;
		/** Identifier for an exchange shard. Defaults to 0. */
		exchange_index?: KalshiExchangeIndexInput;
	};
	'orderGroups.delete': {
		/** Order group ID */
		order_group_id: string;
		/** Subaccount number (0 for primary, 1-63 for subaccounts). Defaults to 0. Subaccount-restricted API keys default to their locked subaccount and must omit this parameter or pass their locked subaccount. */
		subaccount?: number;
		/** Identifier for an exchange shard. Defaults to 0. */
		exchange_index?: KalshiExchangeIndexInput;
	};
	'orderGroups.get': {
		/** Order group ID */
		order_group_id: string;
		/** Subaccount number (0 for primary, 1-63 for subaccounts). If omitted, defaults to all subaccounts. */
		subaccount?: number;
	};
	'orderGroups.list': {
		/** Subaccount number (0 for primary, 1-63 for subaccounts). If omitted, defaults to all subaccounts. */
		subaccount?: number;
	};
	'orderGroups.reset': {
		/** Order group ID */
		order_group_id: string;
		/** Subaccount number (0 for primary, 1-63 for subaccounts). Defaults to 0. Subaccount-restricted API keys default to their locked subaccount and must omit this parameter or pass their locked subaccount. */
		subaccount?: number;
		/** Identifier for an exchange shard. Defaults to 0. */
		exchange_index?: KalshiExchangeIndexInput;
	};
	'orderGroups.trigger': {
		/** Order group ID */
		order_group_id: string;
		/** Subaccount number (0 for primary, 1-63 for subaccounts). Defaults to 0. Subaccount-restricted API keys default to their locked subaccount and must omit this parameter or pass their locked subaccount. */
		subaccount?: number;
		/** Identifier for an exchange shard. Defaults to 0. */
		exchange_index?: KalshiExchangeIndexInput;
	};
	'orderGroups.updateLimit': {
		/** Order group ID */
		order_group_id: string;
		/** Subaccount number (0 for primary, 1-63 for subaccounts). Defaults to 0. Subaccount-restricted API keys default to their locked subaccount and must omit this parameter or pass their locked subaccount. */
		subaccount?: number;
		/** Identifier for an exchange shard. Defaults to 0. */
		exchange_index?: KalshiExchangeIndexInput;
		/** New maximum number of contracts that can be matched within this group over a rolling 15-second window. Whole contracts only. Provide contracts_limit or contracts_limit_fp; if both provided they must match. */
		contracts_limit?: number;
		/** String representation of the new maximum number of contracts that can be matched within this group over a rolling 15-second window. Provide contracts_limit or contracts_limit_fp; if both provided they must match. */
		contracts_limit_fp?: KalshiFixedPointCountInput | null;
	};
	'orders.amend': {
		/** Order ID */
		order_id: string;
		/** Subaccount number (0 for primary, 1-63 for subaccounts). Defaults to 0. Subaccount-restricted API keys default to their locked subaccount and must omit this parameter or pass their locked subaccount. */
		subaccount?: number;
		/** Market ticker */
		ticker: string;
		/** Side of the order */
		side: KalshiBookSideInput;
		/** New limit price in fixed-point dollars. Omit to keep the resting price. Event markets reject an explicit "0.0000", which requests a price change. */
		price?: KalshiFixedPointDollarsInput;
		/** Updated total/max fillable count for the order. Set this to the order's already filled count plus the desired resting remaining count after the amend. */
		count: KalshiFixedPointCountInput;
		/** The original client-specified order ID to be amended */
		client_order_id?: string;
		/** The new client-specified order ID after amendment */
		updated_client_order_id?: string;
		/** New Unix expiration timestamp in seconds. Omit to preserve the current expiry, or use 0 to remove it (good-till-canceled). A nonzero expiry must be in the future. For an expiry-only amendment, omit the price and send the current total quantity to preserve queue position. */
		expiration_time?: number;
		/** Exchange shard index. If omitted, auto-routes when ticker is provided; otherwise defaults to 0. Use -1 to require auto-routing by ticker. */
		exchange_index?: KalshiExchangeIndexInput;
	};
	'orders.batchCancel': {
		/** An array of orders to cancel, each optionally specifying a subaccount. */
		orders: Array<{
			/** Order ID to cancel. */
			order_id: string;
			/** Optional subaccount number to use for this cancellation (0 for primary, 1-63 for subaccounts). Subaccount-restricted API keys must omit this field or pass their locked subaccount. */
			subaccount?: number;
			/** Exchange shard index. If omitted, auto-routes when market_ticker is provided; otherwise defaults to 0. Use -1 to require auto-routing. The market_ticker field is required for auto-routing. */
			exchange_index?: KalshiExchangeIndexInput;
			/** Market ticker. Required for auto-routing when exchange_index is omitted or -1. */
			market_ticker?: string;
		}>;
	};
	'orders.batchCreate': {
		orders: Array<KalshiCreateOrderV2RequestInput>;
	};
	'orders.cancel': {
		/** Order ID */
		order_id: string;
		/** Subaccount number (0 for primary, 1-63 for subaccounts). Defaults to 0. Subaccount-restricted API keys default to their locked subaccount and must omit this parameter or pass their locked subaccount. */
		subaccount?: number;
		/** Exchange shard index. If omitted, auto-routes when market_ticker is provided; otherwise defaults to 0. Use -1 to require auto-routing. The market_ticker parameter is required for auto-routing. */
		exchange_index?: KalshiExchangeIndexInput;
		/** Market ticker. Required for auto-routing when exchange_index is omitted or -1. */
		market_ticker: string;
	};
	'orders.cancelAll': {
		/** Subaccount number (0 for primary, 1-63 for subaccounts). If omitted, defaults to all subaccounts. */
		subaccount?: number;
	};
	'orders.create': {
		ticker: string;
		/** Optional client-assigned ID, up to 64 characters from letters, digits and `_ - : + = /`. It must be unique per subaccount on the market's exchange shard while the order is open. See [Order Errors](/getting_started/order_errors#client-order-ids). */
		client_order_id?: string;
		side: KalshiBookSideInput;
		/** String representation of the order quantity in contracts. */
		count: KalshiFixedPointCountInput;
		/** Price for the order in fixed-point dollars. */
		price: KalshiFixedPointDollarsInput;
		/** Optional Unix timestamp in seconds for when the order expires. To place an expiring order, set `time_in_force` to `good_till_canceled` and provide this `expiration_time`. `GTT` is an internal execution type and is not a valid API value for `time_in_force`. The `immediate_or_cancel` time-in-force… */
		expiration_time?: number;
		/** Specifies how long the order remains active. Use `good_till_canceled` with `expiration_time` for an order that should rest until a specific expiration time; without `expiration_time`, `good_till_canceled` is a true good-till-canceled order. `GTT` is not a valid API value. */
		time_in_force:
			| 'fill_or_kill'
			| 'good_till_canceled'
			| 'immediate_or_cancel';
		post_only?: boolean;
		self_trade_prevention_type?: KalshiSelfTradePreventionTypeInput;
		/** If this flag is set to true, the order will be canceled if the order is open and trading on the exchange is paused for any reason. */
		cancel_order_on_pause?: boolean;
		/** Specifies whether the order place count should be capped by the member's current position. Orders with reduce_only set to true will be rejected unless time_in_force is immediate_or_cancel. */
		reduce_only?: boolean;
		/** The subaccount number to use for this order. 0 is the primary subaccount. Subaccount-restricted API keys must omit this field or pass their locked subaccount. */
		subaccount?: number;
		/** The order group this order is part of */
		order_group_id?: string;
		/** Exchange shard index. If omitted, auto-routes when ticker is provided; otherwise defaults to 0. Use -1 to require auto-routing by ticker. */
		exchange_index?: KalshiExchangeIndexInput;
	};
	'orders.decrease': {
		/** Order ID */
		order_id: string;
		/** Subaccount number (0 for primary, 1-63 for subaccounts). Defaults to 0. Subaccount-restricted API keys default to their locked subaccount and must omit this parameter or pass their locked subaccount. */
		subaccount?: number;
		/** String representation of the number of contracts to reduce by. Exactly one of `reduce_by` or `reduce_to` must be provided. */
		reduce_by?: KalshiFixedPointCountInput | null;
		/** String representation of the number of contracts to reduce to. Exactly one of `reduce_by` or `reduce_to` must be provided. */
		reduce_to?: KalshiFixedPointCountInput | null;
		/** Exchange shard index. If omitted, auto-routes when market_ticker is provided; otherwise defaults to 0. Use -1 to require auto-routing by market ticker. */
		exchange_index?: KalshiExchangeIndexInput;
		/** Market ticker used for auto-routing when exchange_index is omitted or -1. */
		market_ticker?: string;
	};
	'orders.get': {
		/** Order ID */
		order_id: string;
	};
	'orders.list': {
		/** Filter by market ticker */
		ticker?: string;
		/** Event tickers to filter by, as a comma-separated list (maximum 100). Events with no markets return no orders. */
		event_ticker?: string;
		/** Filter items after this Unix timestamp */
		min_ts?: number;
		/** Filter items before this Unix timestamp */
		max_ts?: number;
		/** Filter by status. Possible values depend on the endpoint. */
		status?: string;
		/** Number of results per page. Defaults to 100. */
		limit?: number;
		/** Pagination cursor. Use the cursor value returned from the previous response to get the next page of results. Leave empty for the first page. */
		cursor?: string;
		/** Subaccount number (0 for primary, 1-63 for subaccounts). If omitted, defaults to all subaccounts. */
		subaccount?: number;
		/** Filter results by exchange shard. Omit to return results from all exchange shards. */
		exchange_index?: number;
	};
	'orders.queuePosition': {
		/** Order ID */
		order_id: string;
	};
	'orders.queuePositions': {
		/** Comma-separated list of market tickers to filter by */
		market_tickers?: string;
		/** Event ticker to filter by */
		event_ticker?: string;
		/** Subaccount number (0 for primary, 1-63 for subaccounts). Defaults to 0. Subaccount-restricted API keys default to their locked subaccount and must omit this parameter or pass their locked subaccount. */
		subaccount?: number;
	};
	'portfolio.balance': {
		/** Subaccount number (0 for primary, 1-63 for subaccounts). Defaults to 0. Subaccount-restricted API keys default to their locked subaccount and must omit this parameter or pass their locked subaccount. */
		subaccount?: number;
		/** Exchange index used to scope the balance and portfolio value. If omitted, both include all exchange indexes. */
		exchange_index?: KalshiExchangeIndexInput;
	};
	'portfolio.creditHistory': {
		/** Number of results per page. Defaults to 100. */
		limit?: number;
		/** Pagination cursor. Use the cursor value returned from the previous response to get the next page of results. Leave empty for the first page. */
		cursor?: string;
		/** Filter items after this Unix timestamp */
		min_ts?: number;
		/** Filter items before this Unix timestamp */
		max_ts?: number;
	};
	'portfolio.deposits': {
		/** Number of results per page. Defaults to 100. Maximum value is 500. */
		limit?: number;
		/** Pagination cursor. Use the cursor value returned from the previous response to get the next page of results. Leave empty for the first page. */
		cursor?: string;
	};
	'portfolio.fills': {
		/** Filter by market ticker. Accepts a comma-separated list of up to 100 market tickers. */
		ticker?: string;
		/** Filter by order ID */
		order_id?: string;
		/** Filter items after this Unix timestamp */
		min_ts?: number;
		/** Filter items before this Unix timestamp */
		max_ts?: number;
		/** Number of results per page. Defaults to 100. */
		limit?: number;
		/** Pagination cursor. Use the cursor value returned from the previous response to get the next page of results. Leave empty for the first page. */
		cursor?: string;
		/** Subaccount number (0 for primary, 1-63 for subaccounts). If omitted, defaults to all subaccounts. */
		subaccount?: number;
		/** Filter results by exchange shard. Omit to return results from all exchange shards. */
		exchange_index?: number;
	};
	'portfolio.positions': {
		/** Cursor returned by the previous page. Keep filters and sort_by unchanged while paginating. */
		cursor?: string;
		/** Parameter to specify the number of results per page. Defaults to 100. */
		limit?: number;
		/** Comma-separated filters combined with OR: `position` (non-zero net contracts), `total_traded` (any contracts traded, including fully exited positions). Omit for no count filter. */
		count_filter?: string;
		/** Filters settlement state, not trading status: `unsettled` (default), `settled` (not yet archived), or `all` (both live states). */
		settlement_status?: 'unsettled' | 'settled' | 'all';
		/** Order event groups by ticker ascending. Omit to use the default ordering. */
		sort_by?: 'event_ticker';
		/** Filter by market ticker */
		ticker?: string;
		/** Event ticker to filter by. Only a single event ticker is supported. */
		event_ticker?: string;
		/** Subaccount number (0 for primary, 1-63 for subaccounts). Defaults to 0. Subaccount-restricted API keys default to their locked subaccount and must omit this parameter or pass their locked subaccount. */
		subaccount?: number;
		/** Filter results by exchange shard. Omit to return results from all exchange shards. */
		exchange_index?: number;
	};
	'portfolio.restingOrderValue': Record<string, never>;
	'portfolio.settlements': {
		/** Number of results per page. Defaults to 100. */
		limit?: number;
		/** Pagination cursor. Use the cursor value returned from the previous response to get the next page of results. Leave empty for the first page. */
		cursor?: string;
		/** Filter by market ticker */
		ticker?: string;
		/** Event ticker to filter by. Only a single event ticker is supported. */
		event_ticker?: string;
		/** Filter items after this Unix timestamp */
		min_ts?: number;
		/** Filter items before this Unix timestamp */
		max_ts?: number;
		/** Subaccount number (0 for primary, 1-63 for subaccounts). If omitted, defaults to all subaccounts. */
		subaccount?: number;
	};
	'portfolio.subaccounts.balances': Record<string, never>;
	'portfolio.subaccounts.create': {
		/** Identifier for an exchange shard. Defaults to 0 if unspecified. */
		exchange_index?: KalshiExchangeIndexInput;
	};
	'portfolio.subaccounts.getNetting': Record<string, never>;
	'portfolio.subaccounts.listTransfers': {
		/** Number of results per page. Defaults to 100. */
		limit?: number;
		/** Pagination cursor. Use the cursor value returned from the previous response to get the next page of results. Leave empty for the first page. */
		cursor?: string;
	};
	'portfolio.subaccounts.transfer': {
		/** Unique client-provided transfer ID for idempotency. */
		client_transfer_id: string;
		/** Source subaccount number (0 for primary, 1-63 for numbered subaccounts). */
		from_subaccount: number;
		/** Destination subaccount number (0 for primary, 1-63 for numbered subaccounts). */
		to_subaccount: number;
		/** Amount to transfer in cents. */
		amount_cents: number;
		/** Identifier for an exchange shard. Defaults to 0 if unspecified. */
		exchange_index?: KalshiExchangeIndexInput;
	};
	'portfolio.subaccounts.updateNetting': {
		/** Subaccount number (0 for primary, 1-63 for subaccounts). */
		subaccount_number: number;
		/** Whether netting is enabled for this subaccount. */
		enabled: boolean;
	};
	'portfolio.targetAllocation.get': Record<string, never>;
	'portfolio.targetAllocation.set': {
		allocations: Array<KalshiTargetBalanceAllocationInputInput>;
		/** Defaults to `sum` when omitted. */
		resting_margin_reservation?: KalshiRestingMarginReservationInput;
	};
	'portfolio.transfers.create': {
		/** Client ID for duplicate prevention. Reuse only to retry the same request: if a transfer from the same source exchange instance and shard was already accepted with this ID, the request returns 409 and creates no new transfer. The returned transfer_id is always generated by Kalshi. Only supported… */
		client_transfer_id?: string;
		/** The source exchange instance */
		source: KalshiExchangeInstanceInput;
		/** The destination exchange instance */
		destination: KalshiExchangeInstanceInput;
		/** The amount to transfer in centicents */
		amount: number;
		/** Source exchange shard index (default 0) */
		source_exchange_shard?: number;
		/** Destination exchange shard index (default 0) */
		destination_exchange_shard?: number;
		/** Source subaccount number (default 0 for the primary account). Only supported for event contract to event contract transfers. */
		source_subaccount?: number;
		/** Destination subaccount number (default 0 for the primary account). Only supported for event contract to event contract transfers. */
		destination_subaccount?: number;
	};
	'portfolio.transfers.get': {
		/** Transfer id returned by creation endpoint */
		transfer_id: string;
	};
	'portfolio.transfers.list': {
		/** Number of results per page. Defaults to 100. Maximum value is 500. */
		limit?: number;
		/** Pagination cursor. Use the cursor value returned from the previous response to get the next page of results. Leave empty for the first page. */
		cursor?: string;
	};
	'portfolio.withdrawals': {
		/** Number of results per page. Defaults to 100. Maximum value is 500. */
		limit?: number;
		/** Pagination cursor. Use the cursor value returned from the previous response to get the next page of results. Leave empty for the first page. */
		cursor?: string;
	};
	'search.filtersBySport': Record<string, never>;
	'search.tagsByCategories': Record<string, never>;
	'series.feeChanges': {
		series_ticker?: string;
		show_historical?: boolean;
	};
	'series.get': {
		/** The ticker of the series to retrieve */
		series_ticker: string;
		/** If true, includes the total volume traded across all events in this series. */
		include_volume?: boolean;
	};
	'series.list': {
		/** Return series whose `categories` list contains this value. A series can have more than one discovery category, so the `category` field of a returned series (its primary category) may differ from the filter value. Matching is exact and case-sensitive. */
		category?: string;
		tags?: string;
		include_product_metadata?: boolean;
		/** If true, includes the total volume traded across all events in each series. */
		include_volume?: boolean;
		/** Filter series with metadata updated after this Unix timestamp (in seconds). Use this to efficiently poll for changes. */
		min_updated_ts?: number;
	};
	'structuredTargets.get': {
		/** Structured target ID */
		structured_target_id: string;
	};
	'structuredTargets.list': {
		/** Filter by specific structured target IDs. Pass multiple IDs by repeating the parameter (e.g. `?ids=uuid1&ids=uuid2`). */
		ids?: Array<string>;
		/** Filter by structured target type */
		type?: string;
		/** Filter by competition. Matches against the league, conference, division, or tour in the structured target details, or any entry in the details leagues array. */
		competition?: string;
		/** Number of items per page (min 1, max 2000, default 100) */
		page_size?: number;
		/** Pagination cursor */
		cursor?: string;
	};
};

export type KalshiOperationOutputs = {
	'account.apiUsageLevelProgress': KalshiGetAccountApiUsageLevelVolumeProgressResponse;
	'account.endpointCosts': KalshiGetAccountEndpointCostsResponse;
	'account.limits': KalshiGetAccountApiLimitsResponse;
	'account.upgradeApiUsageLevel': {
		/** Kalshi accepted the call; it answered with no body. */
		success: true;
	};
	'apiKeys.create': KalshiCreateApiKeyResponse;
	'apiKeys.delete': {
		/** Kalshi accepted the call; it answered with no body. */
		success: true;
	};
	'apiKeys.generate': KalshiGenerateApiKeyResponse;
	'apiKeys.list': KalshiGetApiKeysResponse;
	'communications.blockTrades.accept': {
		/** Kalshi accepted the call; it answered with no body. */
		success: true;
	};
	'communications.blockTrades.cancel': {
		/** Kalshi accepted the call; it answered with no body. */
		success: true;
	};
	'communications.blockTrades.list': KalshiGetBlockTradeProposalsResponse;
	'communications.blockTrades.propose': KalshiProposeBlockTradeResponse;
	'communications.blockTrades.reject': {
		/** Kalshi accepted the call; it answered with no body. */
		success: true;
	};
	'communications.id': KalshiGetCommunicationsIDResponse;
	'communications.quotes.create': KalshiCreateQuoteResponse;
	'communications.quotes.list': KalshiGetQuotesResponse;
	'communications.rfqs.create': KalshiCreateRFQResponse;
	'communications.rfqs.delete': {
		/** Kalshi accepted the call; it answered with no body. */
		success: true;
	};
	'communications.rfqs.get': KalshiGetRFQResponse;
	'communications.rfqs.list': KalshiGetRFQsResponse;
	'communications.rfqs.quotes.accept': {
		/** Kalshi accepted the call; it answered with no body. */
		success: true;
	};
	'communications.rfqs.quotes.confirm': {
		/** Kalshi accepted the call; it answered with no body. */
		success: true;
	};
	'communications.rfqs.quotes.delete': {
		/** Kalshi accepted the call; it answered with no body. */
		success: true;
	};
	'communications.rfqs.quotes.get': KalshiGetQuoteResponse;
	'customMarkets.concertCancellation.availability': KalshiGetConcertCancellationAvailabilityResponse;
	'customMarkets.concertCancellation.concerts': KalshiGetConcertsResponse;
	'customMarkets.concertCancellation.create': KalshiCreateConcertCancellationMarketResponse;
	'customMarkets.concertCancellation.searchConcerts': KalshiSearchConcertsResponse;
	'customMarkets.weatherPoint.availability': KalshiGetWeatherPointAvailabilityResponse;
	'customMarkets.weatherPoint.create': KalshiCreateWeatherPointMarketResponse;
	'events.candlesticks': KalshiGetEventCandlesticksResponse;
	'events.feeChanges': KalshiGetEventFeeChangesResponse;
	'events.forecastPercentileHistory': KalshiGetEventForecastPercentilesHistoryResponse;
	'events.get': KalshiGetEventResponse;
	'events.list': KalshiGetEventsResponse;
	'events.listMultivariate': KalshiGetMultivariateEventsResponse;
	'events.metadata': KalshiGetEventMetadataResponse;
	'exchange.schedule': KalshiGetExchangeScheduleResponse;
	'exchange.status': KalshiExchangeStatus;
	'exchange.userDataTimestamp': KalshiGetUserDataTimestampResponse;
	'fcm.fills': KalshiGetFcmFillsResponse;
	'fcm.orders': KalshiGetOrdersResponse;
	'fcm.positions.list': KalshiGetPositionsResponse;
	'fcm.positions.transfer': KalshiCreateFCMPositionTransferResponse;
	'fcm.subtraders.blockedCategories.get': KalshiGetFCMSubtraderBlockedCategoriesResponse;
	'fcm.subtraders.blockedCategories.update': KalshiUpdateFCMSubtraderBlockedCategoriesResponse;
	'fcm.subtraders.create': KalshiCreateFCMSubtraderResponse;
	'fcm.subtraders.dailyCap.delete':
		| KalshiEmptyResponse
		| {
				/** Kalshi accepted the call; it answered with no body. */ success: true;
		  };
	'fcm.subtraders.dailyCap.get': KalshiGetFCMEventContractDailyCapResponse;
	'fcm.subtraders.dailyCap.update':
		| KalshiEmptyResponse
		| {
				/** Kalshi accepted the call; it answered with no body. */ success: true;
		  };
	'fcm.subtraders.list': KalshiListFCMSubtradersResponse;
	'historical.cutoff': KalshiGetHistoricalCutoffResponse;
	'historical.fills': KalshiGetFillsResponse;
	'historical.markets.candlesticks': KalshiGetMarketCandlesticksHistoricalResponse;
	'historical.markets.get': KalshiGetMarketResponse;
	'historical.markets.list': KalshiGetMarketsResponse;
	'historical.orders': KalshiGetOrdersResponse;
	'historical.positions': KalshiGetPositionsResponse;
	'historical.trades': KalshiGetTradesResponse;
	'incentives.dlpPrograms': KalshiGetDlpProgramsResponse;
	'incentives.programs': KalshiGetIncentiveProgramsResponse;
	'incentives.schedules': KalshiGetIncentiveSchedulesResponse;
	'liveData.batch': KalshiGetLiveDatasResponse;
	'liveData.event': KalshiGetEventLiveDataResponse;
	'liveData.gameStats': KalshiGetGameStatsResponse;
	'liveData.get': KalshiGetLiveDataResponse;
	'liveData.getByMilestone': KalshiGetLiveDataResponse;
	'liveData.weather': KalshiGetWeatherIndexResponse;
	'liveData.weatherCalibrations': KalshiGetWeatherIndexCalibrationsResponse;
	'markets.batchCandlesticks': KalshiBatchGetMarketCandlesticksResponse;
	'markets.candlesticks': KalshiGetMarketCandlesticksResponse;
	'markets.get': KalshiGetMarketResponse;
	'markets.list': KalshiGetMarketsResponse;
	'markets.orderbook': KalshiGetMarketOrderbookResponse;
	'markets.orderbooks': KalshiGetMarketOrderbooksResponse;
	'markets.trades': KalshiGetTradesResponse;
	'milestones.get': KalshiGetMilestoneResponse;
	'milestones.list': KalshiGetMilestonesResponse;
	'multivariateCollections.createMarket': KalshiCreateMarketInMultivariateEventCollectionResponse;
	'multivariateCollections.get': KalshiGetMultivariateEventCollectionResponse;
	'multivariateCollections.list': KalshiGetMultivariateEventCollectionsResponse;
	'orderGroups.create': KalshiCreateOrderGroupResponse;
	'orderGroups.delete':
		| KalshiEmptyResponse
		| {
				/** Kalshi accepted the call; it answered with no body. */ success: true;
		  };
	'orderGroups.get': KalshiGetOrderGroupResponse;
	'orderGroups.list': KalshiGetOrderGroupsResponse;
	'orderGroups.reset':
		| KalshiEmptyResponse
		| {
				/** Kalshi accepted the call; it answered with no body. */ success: true;
		  };
	'orderGroups.trigger':
		| KalshiEmptyResponse
		| {
				/** Kalshi accepted the call; it answered with no body. */ success: true;
		  };
	'orderGroups.updateLimit':
		| KalshiEmptyResponse
		| {
				/** Kalshi accepted the call; it answered with no body. */ success: true;
		  };
	'orders.amend': KalshiAmendOrderV2Response;
	'orders.batchCancel': KalshiBatchCancelOrdersV2Response;
	'orders.batchCreate': KalshiBatchCreateOrdersV2Response;
	'orders.cancel': KalshiCancelOrderV2Response;
	'orders.cancelAll': {
		/** Kalshi accepted the call; it answered with no body. */
		success: true;
	};
	'orders.create': KalshiCreateOrderV2Response;
	'orders.decrease': KalshiDecreaseOrderV2Response;
	'orders.get': KalshiGetOrderResponse;
	'orders.list': KalshiGetOrdersResponse;
	'orders.queuePosition': KalshiGetOrderQueuePositionResponse;
	'orders.queuePositions': KalshiGetOrderQueuePositionsResponse;
	'portfolio.balance': KalshiGetBalanceResponse;
	'portfolio.creditHistory': KalshiGetCreditHistoryResponse;
	'portfolio.deposits': KalshiGetDepositsResponse;
	'portfolio.fills': KalshiGetFillsResponse;
	'portfolio.positions': KalshiGetPositionsResponse;
	'portfolio.restingOrderValue': KalshiGetPortfolioRestingOrderTotalValueResponse;
	'portfolio.settlements': KalshiGetSettlementsResponse;
	'portfolio.subaccounts.balances': KalshiGetSubaccountBalancesResponse;
	'portfolio.subaccounts.create': KalshiCreateSubaccountResponse;
	'portfolio.subaccounts.getNetting': KalshiGetSubaccountNettingResponse;
	'portfolio.subaccounts.listTransfers': KalshiGetSubaccountTransfersResponse;
	'portfolio.subaccounts.transfer': KalshiApplySubaccountTransferResponse;
	'portfolio.subaccounts.updateNetting': {
		/** Kalshi accepted the call; it answered with no body. */
		success: true;
	};
	'portfolio.targetAllocation.get': KalshiGetTargetBalanceAllocationResponse;
	'portfolio.targetAllocation.set':
		| KalshiEmptyResponse
		| {
				/** Kalshi accepted the call; it answered with no body. */ success: true;
		  };
	'portfolio.transfers.create': KalshiIntraExchangeInstanceTransferResponse;
	'portfolio.transfers.get': KalshiGetIntraExchangeInstanceTransferResponse;
	'portfolio.transfers.list': KalshiGetIntraExchangeInstanceTransfersResponse;
	'portfolio.withdrawals': KalshiGetWithdrawalsResponse;
	'search.filtersBySport': KalshiGetFiltersBySportsResponse;
	'search.tagsByCategories': KalshiGetTagsForSeriesCategoriesResponse;
	'series.feeChanges': KalshiGetSeriesFeeChangesResponse;
	'series.get': KalshiGetSeriesResponse;
	'series.list': KalshiGetSeriesListResponse;
	'structuredTargets.get': KalshiGetStructuredTargetResponse;
	'structuredTargets.list': KalshiGetStructuredTargetsResponse;
};
