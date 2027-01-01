import { z } from 'zod';
import { ALERT_ATTRIBUTES, ALERT_OPERATORS } from '../condition';

// Field names are Kite's own, as in its API docs (https://kite.trade/docs/connect/v3).
// Replies are loose: Kite may add fields, and only the part an operation rests on
// has to be there.

// A field Kite doesn't know is refused: a misspelt trigger_price must not be dropped.
const fields = <T extends z.ZodRawShape>(shape: T) => z.object(shape).strict();

const count = (max = 2_147_483_647) => z.number().int().min(1).max(max);
const amount = z.number().positive();
const disclosed = z
	.number()
	.int()
	.min(0)
	.max(2_147_483_647)
	.describe('How much of the quantity the market sees.');

const page = {
	from: z
		.number()
		.int()
		.min(0)
		.max(2_147_483_647)
		.optional()
		.describe('How many rows to skip. Default 0.'),
	limit: count(500).optional().describe('Rows to return. Default 100.'),
};

const exchange = z
	.enum(['NSE', 'BSE', 'NFO', 'BFO', 'MCX'])
	.describe(
		'NSE or BSE for shares, NFO or BFO for futures and options, MCX for commodities.',
	);
const tradingsymbol = z
	.string()
	.trim()
	.min(1)
	.max(200)
	.describe('Kite trading symbol, such as INFY. Find it with market.search.');
const side = z.enum(['BUY', 'SELL']);
const product = z
	.enum(['CNC', 'MIS', 'NRML', 'MTF'])
	.describe(
		'CNC: shares to keep. MIS: intraday, squared off the same day. NRML: futures and options held overnight. MTF: shares bought on margin funding, which costs interest.',
	);
const quantity = count().describe(
	'Units, not lots. For futures and options multiply lots by lot_size from market.search.',
);
const orderId = z
	.string()
	.regex(/^[A-Za-z0-9_-]{1,200}$/, 'An order ID has letters and digits only')
	.describe('From orders.list.');
const variety = z
	.enum(['regular', 'amo', 'co', 'iceberg', 'auction'])
	.describe(
		'regular during market hours, amo for an order placed after the market closes, co for a cover order.',
	);
const marketProtection = z
	.number()
	.refine((n) => n === -1 || (n >= 0 && n <= 100), 'Use -1, or 0 to 100')
	.describe(
		'For MARKET and SL-M: how far from the last price it may fill, in percent. -1 lets Kite choose. 0 means no limit, which exchanges mostly refuse. Default -1.',
	);

type OrderShape = {
	order_type?: string;
	price?: number;
	trigger_price?: number;
	market_protection?: number;
	validity?: string;
	validity_ttl?: number;
	variety?: string;
	iceberg_legs?: number;
	iceberg_quantity?: number;
};

/** Values an order type needs, and ones it would ignore: those are a mistake in the order. */
function checkOrder(
	order: OrderShape,
	ctx: z.RefinementCtx,
	isNew: boolean,
): void {
	const say = (path: string, message: string) =>
		ctx.addIssue({ code: 'custom', path: [path], message });
	const type = order.order_type;
	const limited = type === 'LIMIT' || type === 'SL';
	const triggered = type === 'SL' || type === 'SL-M';
	if (limited && isNew && order.price === undefined)
		say('price', `A ${type} order needs a price`);
	if (!limited && order.price !== undefined)
		say('price', `A ${type} order takes no price. Use LIMIT or SL`);
	if (triggered && isNew && order.trigger_price === undefined)
		say('trigger_price', `A ${type} order needs a trigger_price`);
	if (!triggered && order.trigger_price !== undefined && order.variety !== 'co')
		say('trigger_price', `A ${type} order takes no trigger_price`);
	if (limited && order.market_protection !== undefined)
		say('market_protection', 'Only MARKET and SL-M orders take it');
	if ((order.validity === 'TTL') !== (order.validity_ttl !== undefined))
		say('validity_ttl', 'Give it with validity TTL, and only then');
	for (const part of ['iceberg_legs', 'iceberg_quantity'] as const)
		if (isNew && (order.variety === 'iceberg') !== (order[part] !== undefined))
			say(part, 'Give it with variety iceberg, and only then');
}

const PlaceOrderInput = fields({
	exchange,
	tradingsymbol,
	transaction_type: side,
	quantity,
	product,
	order_type: z
		.enum(['MARKET', 'LIMIT', 'SL', 'SL-M'])
		.describe(
			'LIMIT fills at price or better. SL becomes a LIMIT order at trigger_price, SL-M a MARKET order.',
		),
	price: amount.optional().describe('Limit price, for LIMIT and SL.'),
	trigger_price: amount.optional().describe('For SL and SL-M.'),
	variety: variety.optional().describe('Default regular.'),
	validity: z
		.enum(['DAY', 'IOC', 'TTL'])
		.optional()
		.describe(
			'DAY (default), IOC: fill at once or cancel, TTL: for validity_ttl minutes.',
		),
	validity_ttl: count(1440).optional().describe('Minutes, with TTL.'),
	market_protection: marketProtection.optional(),
	disclosed_quantity: disclosed.optional(),
	iceberg_legs: count(50).optional(),
	iceberg_quantity: count().optional().describe('Quantity of each leg.'),
	autoslice: z
		.boolean()
		.optional()
		.describe(
			'Split a quantity above the exchange freeze limit into several orders.',
		),
	tag: z
		.string()
		.regex(/^[A-Za-z0-9]{1,20}$/, 'Up to 20 letters and digits')
		.optional()
		.describe('Your own label.'),
}).superRefine((order, ctx) => checkOrder(order, ctx, true));

const ModifyOrderInput = fields({
	order_id: orderId,
	variety: variety
		.optional()
		.describe("The order's own variety, from orders.list. Default regular."),
	order_type: z
		.enum(['MARKET', 'LIMIT', 'SL', 'SL-M'])
		.describe('The type it has after the change. Kite always needs it.'),
	quantity: quantity.optional(),
	price: amount.optional(),
	trigger_price: amount.optional(),
	validity: z.enum(['DAY', 'IOC', 'TTL']).optional(),
	validity_ttl: count(1440).optional(),
	disclosed_quantity: disclosed.optional(),
}).superRefine((order, ctx) => checkOrder(order, ctx, false));

const gttOrder = {
	exchange,
	tradingsymbol,
	transaction_type: side,
	product,
};
const leg = (when: string) =>
	fields({
		trigger_value: amount.describe(
			`Kite sends the order when the price reaches this. ${when}`,
		),
		limit_price: amount.describe('Limit price of the order it sends.'),
		quantity,
	});
const single = {
	...gttOrder,
	...leg('Above or below the current price.').shape,
};
const twoLeg = {
	...gttOrder,
	upper: leg('Above the current price, usually the target.'),
	lower: leg('Below the current price, usually the stop-loss.'),
};
const triggerId = count().describe('From gtt.list.');

const uuid = z
	.string()
	.regex(/^[A-Za-z0-9_-]{8,200}$/, 'An alert ID is the uuid from alerts.list')
	.describe('From alerts.list.');
const alertName = z.string().trim().min(1).max(100);
const attribute = z.enum(ALERT_ATTRIBUTES);
const condition = {
	name: alertName,
	lhs_exchange: z
		.string()
		.trim()
		.min(1)
		.max(20)
		.describe('Exchange of the watched instrument. INDICES for an index.'),
	lhs_tradingsymbol: tradingsymbol.describe(
		'The watched instrument, such as INFY or NIFTY 50.',
	),
	lhs_attribute: attribute
		.optional()
		.describe('What to watch. Default LastTradedPrice.'),
	operator: z.enum(ALERT_OPERATORS),
};
const simpleAlert = fields({
	...condition,
	rhs_constant: z
		.number()
		.optional()
		.describe('Compare with this value. Give this or the rhs_ instrument.'),
	rhs_exchange: z.string().trim().min(1).max(20).optional(),
	rhs_tradingsymbol: tradingsymbol
		.optional()
		.describe('Compare with another instrument instead.'),
	rhs_attribute: attribute.optional().describe('Default LastTradedPrice.'),
});
const oneRightSide = (
	alert: z.infer<typeof simpleAlert>,
	ctx: z.RefinementCtx,
) => {
	const other =
		alert.rhs_exchange !== undefined && alert.rhs_tradingsymbol !== undefined;
	const part =
		alert.rhs_exchange ?? alert.rhs_tradingsymbol ?? alert.rhs_attribute;
	if (
		(alert.rhs_constant !== undefined) === (part !== undefined) ||
		(part && !other)
	)
		ctx.addIssue({
			code: 'custom',
			path: ['rhs_constant'],
			message:
				'Give rhs_constant, or both rhs_exchange and rhs_tradingsymbol, not a mix',
		});
};

const AlertOrder = fields({
	exchange: z.enum(['NSE', 'BSE', 'NFO', 'BFO']),
	tradingsymbol,
	transaction_type: side,
	quantity,
	product: z
		.enum(['CNC', 'MIS', 'NRML'])
		.describe('CNC or MIS on NSE and BSE. NRML or MIS on NFO and BFO.'),
	order_type: z.enum(['MARKET', 'LIMIT', 'SL']),
	price: amount.optional().describe('For LIMIT and SL.'),
	trigger_price: amount.optional().describe('For SL.'),
	validity: z
		.enum(['DAY', 'IOC', 'TTL'])
		.optional()
		.describe('Default DAY. TTL is not available on BFO.'),
	validity_ttl: count(180).optional().describe('Minutes, with TTL.'),
}).superRefine((order, ctx) => {
	checkOrder(order, ctx, true);
	const shares = order.exchange === 'NSE' || order.exchange === 'BSE';
	if (order.product === (shares ? 'NRML' : 'CNC'))
		ctx.addIssue({
			code: 'custom',
			path: ['product'],
			message: `${order.product} is not available on ${order.exchange}`,
		});
	if (order.exchange === 'BFO' && order.validity === 'TTL')
		ctx.addIssue({
			code: 'custom',
			path: ['validity'],
			message: 'TTL is not available on BFO',
		});
});
const orderAlert = {
	...condition,
	lhs_exchange: z
		.enum(['NSE', 'BSE', 'NFO', 'BFO', 'INDICES'])
		.describe('Exchange of the watched instrument. INDICES for an index.'),
	rhs_constant: z.number().describe('The value to compare with.'),
	orders: z
		.array(AlertOrder)
		.min(1)
		.max(20)
		.describe('Kite sends these, in this order, when the condition is met.'),
};

const instruments = z
	.array(
		z
			.string()
			.trim()
			.regex(/^[A-Z]+:.+$/, 'Write it as EXCHANGE:SYMBOL, such as NSE:INFY'),
	)
	.min(1)
	.max(500)
	.describe('As EXCHANGE:SYMBOL, such as NSE:INFY or NSE:NIFTY 50.');
const day = z
	.string()
	.regex(
		/^\d{4}-\d{2}-\d{2}(?: \d{2}:\d{2}:\d{2})?$/,
		'Write it as YYYY-MM-DD or YYYY-MM-DD HH:MM:SS',
	);

const nothing = fields({});

export const ZerodhaEndpointInputSchemas = {
	'account.profile': nothing,
	'account.margins': nothing,
	'account.session': nothing,
	'portfolio.holdings': fields({
		...page,
		compact: z
			.boolean()
			.optional()
			.describe('Only symbols and quantities, for a long list.'),
	}),
	'portfolio.holdingsSummary': nothing,
	'portfolio.positions': fields(page),
	'portfolio.mutualFunds': nothing,
	'orders.list': fields(page),
	'orders.history': fields({ order_id: orderId }),
	'orders.trades': fields({ order_id: orderId }),
	'orders.allTrades': fields(page),
	'orders.place': PlaceOrderInput,
	'orders.modify': ModifyOrderInput,
	'orders.cancel': fields({
		order_id: orderId,
		variety: variety
			.optional()
			.describe("The order's own variety, from orders.list. Default regular."),
	}),
	'orders.approvalStatus': fields({
		approval_id: z
			.string()
			.regex(/^[A-Za-z0-9_-]{1,64}$/)
			.describe('From orders.place, orders.modify or orders.cancel.'),
	}),
	'orders.permissions': nothing,
	'gtt.list': fields(page),
	'gtt.place': fields(single),
	'gtt.placeTwoLeg': fields(twoLeg),
	'gtt.modify': fields({ trigger_id: triggerId, ...single }),
	'gtt.modifyTwoLeg': fields({ trigger_id: triggerId, ...twoLeg }),
	'gtt.delete': fields({ trigger_id: triggerId }),
	'alerts.list': fields({
		status: z.enum(['enabled', 'disabled', 'deleted']).optional(),
		type: z
			.enum(['simple', 'ato'])
			.optional()
			.describe('ato: alerts that place orders.'),
	}),
	'alerts.get': fields({
		uuid,
		history: z
			.boolean()
			.optional()
			.describe('Also return when it was triggered.'),
	}),
	'alerts.create': simpleAlert.superRefine(oneRightSide),
	'alerts.createWithOrders': fields(orderAlert),
	'alerts.modify': simpleAlert.extend({ uuid }).superRefine(oneRightSide),
	'alerts.modifyWithOrders': fields({ uuid, ...orderAlert }),
	'alerts.delete': fields({ uuids: z.array(uuid).min(1).max(100) }),
	'market.quote': fields({ instruments }),
	'market.lastPrice': fields({ instruments }),
	'market.ohlc': fields({ instruments }),
	'market.historical': fields({
		instrument_token: count(4_294_967_295).describe('From market.search.'),
		interval: z.enum([
			'minute',
			'3minute',
			'5minute',
			'10minute',
			'15minute',
			'30minute',
			'60minute',
			'day',
		]),
		from_date: day.describe('In India time. A date alone is its start.'),
		to_date: day.describe('In India time. A date alone is its end.'),
		continuous: z
			.boolean()
			.optional()
			.describe('Join the contracts of a future into one series.'),
		oi: z.boolean().optional().describe('Add open interest.'),
	}),
	'market.search': fields({
		query: z
			.string()
			.trim()
			.min(1)
			.max(200)
			.describe('Such as INFY or Infosys.'),
		filter_on: z
			.enum(['id', 'name', 'isin', 'tradingsymbol', 'underlying'])
			.optional()
			.describe(
				'Where to look. Default id, which is EXCHANGE:SYMBOL. Use name for a company name, underlying for its futures and options.',
			),
		full: z
			.boolean()
			.optional()
			.describe('All details, such as tick size, strike and expiry.'),
		include_live_quote: z.boolean().optional(),
		...page,
	}),
	'market.optionChain': fields({
		underlying: z
			.string()
			.trim()
			.min(1)
			.max(200)
			.describe('Such as NIFTY, BANKNIFTY, SENSEX or RELIANCE.'),
		exchange: z.enum(['NFO', 'BFO']).optional().describe('Default NFO.'),
		expiry: z
			.string()
			.regex(/^\d{4}-\d{2}-\d{2}$/)
			.optional()
			.describe('YYYY-MM-DD. Default: the next expiry.'),
		snapshot: z
			.string()
			.min(1)
			.max(80)
			.optional()
			.describe('meta.catalog_revision of the first page, for the next pages.'),
		...page,
	}),
} as const;

const text = z.string().nullish();
const num = z.number().nullish();
const flag = z.boolean().nullish();
const texts = z.array(z.string()).nullish();
const row = <T extends z.ZodRawShape>(shape: T) => z.object(shape).loose();

const Pagination = row({
	from: num,
	limit: num,
	total: num,
	has_more: flag,
	returned: num,
});
const list = <T extends z.ZodTypeAny>(item: T) =>
	row({ data: z.array(item), pagination: Pagination.optional() });

const Segment = row({
	enabled: flag,
	net: num.describe('Cash available for trading.'),
	available: row({
		cash: num,
		live_balance: num,
		opening_balance: num,
		intraday_payin: num,
		adhoc_margin: num,
		collateral: num,
	}).nullish(),
	utilised: row({
		debits: num,
		span: num,
		exposure: num,
		option_premium: num,
		holding_sales: num,
		m2m_realised: num,
		m2m_unrealised: num,
		delivery: num,
		payout: num,
	}).nullish(),
});
const Holding = row({
	tradingsymbol: text,
	exchange: text,
	instrument_token: num,
	isin: text,
	product: text,
	quantity: num.describe('Settled and free to sell.'),
	t1_quantity: num.describe('Bought, not settled yet. Count it too.'),
	used_quantity: num.describe('Sold today.'),
	collateral_quantity: num.describe('Pledged. Count it too.'),
	average_price: num,
	last_price: num,
	close_price: num,
	pnl: num,
	day_change: num,
	day_change_percentage: num,
});
const Position = row({
	view: text.describe(
		'net is what is open now, day is what was traded today. Never add the two.',
	),
	tradingsymbol: text,
	exchange: text,
	instrument_token: num,
	product: text,
	quantity: num.describe('Negative when sold short.'),
	overnight_quantity: num,
	multiplier: num,
	average_price: num,
	last_price: num,
	close_price: num,
	value: num,
	pnl: num,
	m2m: num,
	realised: num,
	unrealised: num,
	buy_quantity: num,
	sell_quantity: num,
});
const Order = row({
	order_id: text,
	exchange_order_id: text,
	parent_order_id: text,
	status: text.describe(
		'COMPLETE, OPEN, REJECTED, CANCELLED or a step on the way.',
	),
	status_message: text.describe('Why it was rejected or cancelled.'),
	order_timestamp: text,
	exchange_timestamp: text,
	variety: text,
	exchange: text,
	tradingsymbol: text,
	transaction_type: text,
	order_type: text,
	product: text,
	validity: text,
	quantity: num,
	filled_quantity: num,
	pending_quantity: num,
	cancelled_quantity: num,
	price: num,
	trigger_price: num,
	average_price: num,
	tag: text,
});
const Trade = row({
	trade_id: text,
	order_id: text,
	exchange_order_id: text,
	exchange: text,
	tradingsymbol: text,
	transaction_type: text,
	product: text,
	quantity: num,
	average_price: num,
	fill_timestamp: text,
	exchange_timestamp: text,
});
const Gtt = row({
	id: num.describe('The trigger_id of the other gtt operations.'),
	type: text.describe('single or two-leg.'),
	status: text,
	created_at: text,
	updated_at: text,
	expires_at: text,
	condition: row({
		exchange: text,
		tradingsymbol: text,
		last_price: num.describe('The price when it was made, not now.'),
		trigger_values: z.array(z.number()).nullish(),
	}).nullish(),
	orders: z.array(Order).nullish(),
});
const Alert = row({
	uuid: text,
	name: text,
	type: text.describe('simple, or ato when it places orders.'),
	status: text,
	disabled_reason: text,
	lhs_exchange: text,
	lhs_tradingsymbol: text,
	lhs_attribute: text,
	operator: text,
	rhs_type: text,
	rhs_constant: num,
	rhs_exchange: text,
	rhs_tradingsymbol: text,
	rhs_attribute: text,
	alert_count: num.describe('How often it was triggered.'),
	created_at: text,
	updated_at: text,
});
const Ohlc = row({ open: num, high: num, low: num, close: num });
const Instrument = row({
	id: text.describe('EXCHANGE:SYMBOL, for market.quote.'),
	instrument_token: num.describe('For market.historical.'),
	tradingsymbol: text,
	exchange: text,
	name: text,
	instrument_type: text,
	segment: text,
	lot_size: num,
	active: flag,
});
const byInstrument = <T extends z.ZodTypeAny>(item: T) =>
	row({
		data: z.record(z.string(), item),
		meta: row({
			missing_instruments: texts.describe('Asked for, and not found.'),
		}).nullish(),
	});

/** An order is sent to the exchange only after the owner approves it on Kite's page. */
const Submission = row({
	submitted: z
		.boolean()
		.describe(
			'true: Kite took the request. It may still be rejected or stay open, so read orders.history. false: nothing was sent.',
		),
	order_id: text,
	status: text,
	approval_url: text.describe(
		'Give this link to the owner. They sign in to Kite there and approve or decline within 5 minutes. Never open it for them.',
	),
	approval_id: text.describe('For orders.approvalStatus.'),
	expires_at: text,
	message: text,
});
const Triggered = row({ trigger_id: z.number() });
const OneAlert = row({
	alert: Alert,
	history: z.array(row({ created_at: text, condition: text })).nullish(),
});

export const ZerodhaEndpointOutputSchemas = {
	'account.profile': row({
		user_id: z.string(),
		user_name: text,
		email: text,
		broker: text,
		user_type: text,
		exchanges: texts,
		products: texts,
		order_types: texts,
	}),
	'account.margins': row({
		equity: Segment.nullish(),
		commodity: Segment.nullish(),
	}),
	'account.session': row({
		status: z.string(),
		authenticated: flag,
		created_at: text,
		expires_at: text.describe('When this connection ends, 7 days at most.'),
		kite_session_expires_at: text.describe(
			'When the access behind it runs out, the next morning. With refresh_available Kite renews it by itself.',
		),
		kite_session_expired: flag,
		refresh_available: flag,
	}),
	'portfolio.holdings': list(Holding),
	'portfolio.holdingsSummary': row({
		invested_amount: num,
		current_value: z.number(),
		total_pnl: num,
		total_pnl_percent: num,
		today_pnl: num,
		today_pnl_percent: num,
	}),
	'portfolio.positions': list(Position),
	'portfolio.mutualFunds': list(
		row({
			folio: text,
			fund: text,
			tradingsymbol: text,
			quantity: num,
			average_price: num,
			last_price: num,
			last_price_date: text,
			pnl: num,
		}),
	),
	'orders.list': list(Order),
	'orders.history': list(Order),
	'orders.trades': list(Trade),
	'orders.allTrades': list(Trade),
	'orders.place': Submission,
	'orders.modify': Submission,
	'orders.cancel': Submission,
	'orders.approvalStatus': row({
		approval_id: text,
		status: z
			.string()
			.describe(
				'approval_required: waiting for the owner. approved_for_later: saved, nothing was sent. submitting, submitted, declined, expired. failed: look at orders.list first.',
			),
		submitted: z.boolean(),
		order_id: text,
		message: text,
		expires_at: text,
		future_orders_allowed: flag,
	}),
	'orders.permissions': row({
		future_orders_allowed: z
			.boolean()
			.describe('true: Kite no longer asks the owner about each order.'),
		saved_order_approvals: num,
		permissions_url: text.describe('Where the owner can take this back.'),
		message: text,
	}),
	'gtt.list': list(Gtt),
	'gtt.place': Triggered,
	'gtt.placeTwoLeg': Triggered,
	'gtt.modify': Triggered,
	'gtt.modifyTwoLeg': Triggered,
	'gtt.delete': Triggered,
	'alerts.list': row({ alerts: z.array(Alert) }),
	'alerts.get': OneAlert,
	'alerts.create': OneAlert,
	'alerts.createWithOrders': OneAlert,
	'alerts.modify': OneAlert,
	'alerts.modifyWithOrders': OneAlert,
	'alerts.delete': row({
		success: z.boolean(),
		deleted_uuids: texts,
		deleted_count: num,
	}),
	'market.quote': byInstrument(
		row({
			instrument_token: num,
			timestamp: text,
			last_trade_time: text,
			last_price: num,
			last_quantity: num,
			average_price: num,
			volume: num,
			buy_quantity: num,
			sell_quantity: num,
			net_change: num,
			lower_circuit_limit: num,
			upper_circuit_limit: num,
			oi: num,
			ohlc: Ohlc.nullish(),
		}),
	),
	'market.lastPrice': byInstrument(
		row({ instrument_token: num, last_price: num }),
	),
	'market.ohlc': byInstrument(
		row({ instrument_token: num, last_price: num, ohlc: Ohlc.nullish() }),
	),
	'market.historical': list(
		row({
			date: text,
			open: num,
			high: num,
			low: num,
			close: num,
			volume: num,
			oi: num,
		}),
	),
	'market.search': list(Instrument),
	'market.optionChain': row({
		data: row({
			underlying_name: text,
			expiry: text,
			expiries: texts,
			underlying: Instrument.nullish(),
			future: Instrument.nullish(),
			strikes: z.array(
				row({
					strike: num,
					call: Instrument.nullish(),
					put: Instrument.nullish(),
				}),
			),
		}),
		pagination: Pagination.nullish(),
		meta: row({ catalog_revision: text, total_strikes: num }).nullish(),
	}),
} as const;

export type ZerodhaOperation = keyof typeof ZerodhaEndpointInputSchemas;
export type ZerodhaEndpointInputs = {
	[K in ZerodhaOperation]: z.input<(typeof ZerodhaEndpointInputSchemas)[K]>;
};
export type ZerodhaEndpointOutputs = {
	[K in ZerodhaOperation]: z.output<(typeof ZerodhaEndpointOutputSchemas)[K]>;
};
