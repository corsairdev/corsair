import { logEventFromContext } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { ZerodhaContext, ZerodhaEndpoints } from '..';
import type { Change, KiteReply, KiteTool } from '../client';
import { callKite, refused, ZerodhaUnconfirmedError } from '../client';
import type { AlertAttribute, AlertOperator } from '../condition';
import { currentValue, holds, quoteNames } from '../condition';
import type {
	ZerodhaEndpointInputs,
	ZerodhaEndpointOutputs,
	ZerodhaOperation,
} from './types';
import { ZerodhaEndpointInputSchemas } from './types';

// unknown in this file: replies of Kite's server, checked before use.

type Call = (
	tool: KiteTool,
	args: Record<string, unknown>,
	change?: Change,
) => Promise<KiteReply>;

/** Event history keeps what was called, and none of the owner's holdings or orders. */
function event(input: object): Record<string, unknown> {
	return Object.fromEntries(
		Object.entries(input).filter(([key]) => key === 'from' || key === 'limit'),
	);
}

function operation<K extends ZerodhaOperation>(
	name: K,
	run: (call: Call, input: ZerodhaEndpointInputs[K]) => Promise<KiteReply>,
): ZerodhaEndpoints[K] {
	const endpoint = async (
		ctx: ZerodhaContext,
		raw: ZerodhaEndpointInputs[K],
	): Promise<ZerodhaEndpointOutputs[K]> => {
		const input = ZerodhaEndpointInputSchemas[name].parse(
			raw ?? {},
		) as ZerodhaEndpointInputs[K];
		const reply = await run(
			(tool, args, change) => callKite(ctx.key, tool, args, change),
			input,
		);
		await logEventFromContext(
			ctx,
			`zerodha.${name}`,
			event(input as object),
			'completed',
		);
		// Safe: `run` has checked the parts the output type requires.
		return reply as ZerodhaEndpointOutputs[K];
	};
	return endpoint as ZerodhaEndpoints[K];
}

const isObject = (value: unknown): value is Record<string, unknown> =>
	typeof value === 'object' && value !== null && !Array.isArray(value);

/** A reply without the part it is about is no answer. Only the part is named. */
function missing(part: string): never {
	throw refused(502, `Kite's answer had no ${part}.`);
}

/** Kite writes an empty list as null in some replies. */
function withList(reply: KiteReply, part = 'data'): KiteReply {
	if (!(part in reply)) missing(part);
	const rows = reply[part] ?? [];
	return Array.isArray(rows) ? { ...reply, [part]: rows } : missing(part);
}

/**
 * A read that a change depends on. When it fails the change was not sent, and the
 * error has to say so with a 4xx, or core counts the owner's approval as used.
 */
async function firstRead(read: Promise<KiteReply>): Promise<KiteReply> {
	try {
		return await read;
	} catch (error) {
		if (error instanceof ApiError && error.status >= 500)
			throw refused(424, `${error.message} Nothing was done.`);
		throw error;
	}
}

const page = ({ from, limit }: { from?: number; limit?: number }) => ({
	...(from === undefined ? {} : { from }),
	...(limit === undefined ? {} : { limit }),
});

// ── Account and portfolio ───────────────────────────────────────────────────

export const accountProfile = operation('account.profile', async (call) => {
	const reply = await call('portfolio', { mode: 'profile' });
	return typeof reply.user_id === 'string' ? reply : missing('user_id');
});

export const accountMargins = operation('account.margins', async (call) => {
	const reply = await call('portfolio', { mode: 'margins' });
	return isObject(reply.equity) || isObject(reply.commodity)
		? reply
		: missing('funds');
});

export const accountSession = operation('account.session', async (call) => {
	// The session ID stays out: Kite's own pages are addressed by it.
	const { session_id: _, ...reply } = await call('session', { mode: 'status' });
	return typeof reply.status === 'string' ? reply : missing('status');
});

export const portfolioHoldings = operation(
	'portfolio.holdings',
	async (call, { compact, ...rest }) =>
		withList(
			await call('portfolio', {
				mode: 'holdings',
				type: compact ? 'compact' : 'full',
				...page(rest),
			}),
		),
);

export const portfolioHoldingsSummary = operation(
	'portfolio.holdingsSummary',
	async (call) => {
		const reply = await call('portfolio', {
			mode: 'holdings',
			type: 'summary',
		});
		return typeof reply.current_value === 'number'
			? reply
			: missing('current_value');
	},
);

export const portfolioPositions = operation(
	'portfolio.positions',
	async (call, input) =>
		withList(await call('portfolio', { mode: 'positions', ...page(input) })),
);

export const portfolioMutualFunds = operation(
	'portfolio.mutualFunds',
	async (call) => withList(await call('mutual_funds', { mode: 'holdings' })),
);

// ── Orders ──────────────────────────────────────────────────────────────────

export const ordersList = operation('orders.list', async (call, input) =>
	withList(await call('orders', { mode: 'list', ...page(input) })),
);

export const ordersHistory = operation('orders.history', async (call, input) =>
	withList(await call('orders', { mode: 'history', ...input })),
);

export const ordersTrades = operation('orders.trades', async (call, input) =>
	withList(await call('orders', { mode: 'trades', ...input })),
);

export const ordersAllTrades = operation(
	'orders.allTrades',
	async (call, input) =>
		withList(await call('orders', { mode: 'all_trades', ...page(input) })),
);

const ORDER: Change = { lookAt: 'orders.list' };

const idIn = (reply: unknown): string | undefined =>
	isObject(reply) && typeof reply.order_id === 'string' && reply.order_id
		? reply.order_id
		: undefined;

/** Whether the request went out, or waits for the owner on Kite's page. */
function submission(reply: KiteReply): KiteReply {
	if (idIn(reply)) return { ...reply, submitted: true };
	if (
		reply.status === 'approval_required' &&
		typeof reply.approval_url === 'string'
	)
		return {
			...reply,
			submitted: false,
			message:
				'Nothing was sent yet. Give approval_url to the owner: they sign in to Kite there and approve it within 5 minutes. Do not repeat the call. Read the outcome with orders.approvalStatus.',
		};
	throw new ZerodhaUnconfirmedError(ORDER);
}

export const ordersPlace = operation('orders.place', async (call, input) => {
	const unlimited =
		input.order_type === 'MARKET' || input.order_type === 'SL-M';
	return submission(
		await call(
			'orders',
			{
				mode: 'place',
				variety: 'regular',
				// Exchanges refuse these two types without a limit on the price.
				...(unlimited ? { market_protection: -1 } : {}),
				...input,
			},
			ORDER,
		),
	);
});

export const ordersModify = operation('orders.modify', async (call, input) =>
	submission(
		await call(
			'orders',
			{ mode: 'modify', variety: 'regular', ...input },
			ORDER,
		),
	),
);

export const ordersCancel = operation('orders.cancel', async (call, input) =>
	submission(
		await call(
			'orders',
			{ mode: 'cancel', variety: 'regular', ...input },
			ORDER,
		),
	),
);

const OUTCOME: Record<string, string> = {
	approval_required: 'The owner has not decided yet. Nothing was sent.',
	approved_for_later:
		'The owner saved an approval for exactly this order. Nothing was sent. Place it only when they ask for it.',
	submitting: 'Kite is sending it. Do not repeat the order.',
	submitted:
		'Kite took the request. It may still be rejected or stay open: read orders.history.',
	declined:
		'The owner declined. Nothing was sent. Do not ask again by yourself.',
	expired: 'The approval ran out after 5 minutes. Nothing was sent.',
	failed:
		'Kite did not confirm the request. Check orders.list before you try again.',
};

export const ordersApprovalStatus = operation(
	'orders.approvalStatus',
	async (call, input) => {
		const { result, ...reply } = await call('orders', {
			mode: 'approval_status',
			...input,
		});
		if (typeof reply.status !== 'string') return missing('status');
		// `result` is the tool answer of the order itself.
		const order_id = idIn(isObject(result) ? result.structuredContent : {});
		return {
			...reply,
			submitted: reply.status === 'submitted',
			...(order_id ? { order_id } : {}),
			message: OUTCOME[reply.status] ?? reply.message,
		};
	},
);

export const ordersPermissions = operation(
	'orders.permissions',
	async (call) => {
		const reply = await call('orders', { mode: 'permissions' });
		return typeof reply.future_orders_allowed === 'boolean'
			? reply
			: missing('future_orders_allowed');
	},
);

// ── GTT: orders that Kite sends when a price is reached ─────────────────────

const GTT: Change = { lookAt: 'gtt.list' };

/**
 * Kite decides from `last_price` whether a trigger waits for a rise or a fall. A
 * wrong one can send the order at once, so it is read here and not asked for.
 */
async function lastPrice(
	call: Call,
	{ exchange, tradingsymbol }: { exchange: string; tradingsymbol: string },
): Promise<number> {
	const name = `${exchange}:${tradingsymbol}`;
	const { data } = await firstRead(
		call('market', { mode: 'ltp', instruments: [name] }),
	);
	const quote = isObject(data) ? data[name] : undefined;
	const price = isObject(quote) ? quote.last_price : undefined;
	if (typeof price !== 'number' || !(price > 0))
		throw refused(
			400,
			`Kite has no current price for ${name}, so the trigger cannot be checked. Nothing was done.`,
		);
	return price;
}

type Single = ZerodhaEndpointInputs['gtt.place'];
type TwoLeg = ZerodhaEndpointInputs['gtt.placeTwoLeg'];

async function singleTrigger(call: Call, input: Single) {
	const last_price = await lastPrice(call, input);
	if (last_price === input.trigger_value)
		throw refused(
			400,
			`The price is at the trigger now (${last_price}), so the order would go out at once. Nothing was done.`,
		);
	return { ...input, trigger_type: 'single', last_price };
}

async function twoLegTrigger(call: Call, { upper, lower, ...order }: TwoLeg) {
	const last_price = await lastPrice(call, order);
	if (!(lower.trigger_value < last_price && last_price < upper.trigger_value))
		throw refused(
			400,
			`The price is ${last_price} now. It has to lie between the lower and the upper trigger, or an order would go out at once. Nothing was done.`,
		);
	return {
		...order,
		trigger_type: 'two-leg',
		last_price,
		upper_trigger_value: upper.trigger_value,
		upper_limit_price: upper.limit_price,
		upper_quantity: upper.quantity,
		lower_trigger_value: lower.trigger_value,
		lower_limit_price: lower.limit_price,
		lower_quantity: lower.quantity,
	};
}

/** Kite answers each change with the trigger's ID, and for one that exists with the same ID. */
function triggered(reply: KiteReply, expected?: number): KiteReply {
	const id = reply.trigger_id;
	if (
		typeof id !== 'number' ||
		id <= 0 ||
		(expected !== undefined && id !== expected)
	)
		throw new ZerodhaUnconfirmedError(GTT);
	return reply;
}

export const gttList = operation('gtt.list', async (call, input) =>
	withList(await call('gtt', { mode: 'list', ...page(input) })),
);

export const gttPlace = operation('gtt.place', async (call, input) =>
	triggered(
		await call(
			'gtt',
			{ mode: 'place', ...(await singleTrigger(call, input)) },
			GTT,
		),
	),
);

export const gttPlaceTwoLeg = operation(
	'gtt.placeTwoLeg',
	async (call, input) =>
		triggered(
			await call(
				'gtt',
				{ mode: 'place', ...(await twoLegTrigger(call, input)) },
				GTT,
			),
		),
);

export const gttModify = operation('gtt.modify', async (call, input) =>
	triggered(
		await call(
			'gtt',
			{ mode: 'modify', ...(await singleTrigger(call, input)) },
			GTT,
		),
		input.trigger_id,
	),
);

export const gttModifyTwoLeg = operation(
	'gtt.modifyTwoLeg',
	async (call, input) =>
		triggered(
			await call(
				'gtt',
				{ mode: 'modify', ...(await twoLegTrigger(call, input)) },
				GTT,
			),
			input.trigger_id,
		),
);

export const gttDelete = operation('gtt.delete', async (call, input) =>
	triggered(
		await call('gtt', { mode: 'delete', ...input }, GTT),
		input.trigger_id,
	),
);

// ── Alerts ──────────────────────────────────────────────────────────────────

const ALERT: Change = { lookAt: 'alerts.list' };

type SimpleAlert = ZerodhaEndpointInputs['alerts.create'];
type OrderAlert = ZerodhaEndpointInputs['alerts.createWithOrders'];

const condition = (input: SimpleAlert) => ({
	name: input.name,
	lhs_exchange: input.lhs_exchange,
	lhs_tradingsymbol: input.lhs_tradingsymbol,
	lhs_attribute: input.lhs_attribute ?? 'LastTradedPrice',
	operator: input.operator,
	...(input.rhs_constant !== undefined
		? { rhs_type: 'constant', rhs_constant: input.rhs_constant }
		: {
				rhs_type: 'instrument',
				rhs_exchange: input.rhs_exchange,
				rhs_tradingsymbol: input.rhs_tradingsymbol,
				rhs_attribute: input.rhs_attribute ?? 'LastTradedPrice',
			}),
});

/** Refuses an alert whose orders would go out as soon as it is saved. */
async function notTrueYet(call: Call, input: OrderAlert): Promise<void> {
	const attribute: AlertAttribute = input.lhs_attribute ?? 'LastTradedPrice';
	const operator: AlertOperator = input.operator;
	const { data } = await firstRead(
		call('market', {
			mode: 'quote',
			instruments: quoteNames(input.lhs_exchange, input.lhs_tradingsymbol),
		}),
	);
	const quote = isObject(data) ? Object.values(data).find(isObject) : undefined;
	const value = quote && currentValue(attribute, input.lhs_exchange, quote);
	if (value === undefined)
		throw refused(
			400,
			`Kite does not say what ${attribute} is now, so the orders might go out at once. Nothing was done.`,
		);
	if (holds(value, operator, input.rhs_constant))
		throw refused(
			400,
			`The condition is already true: ${attribute} is ${Number(value.toFixed(4))} now. The orders would go out at once. Nothing was done.`,
		);
}

/** The orders as Kite's alerts take them. */
function basket({ name, orders }: OrderAlert): string {
	return JSON.stringify({
		name,
		type: 'alert',
		tags: [],
		items: orders.map((order, index) => ({
			type: 'insert',
			tradingsymbol: order.tradingsymbol,
			exchange: order.exchange,
			// Kite keeps the order of a list by rising weights.
			weight: (index + 1) * 10_000,
			params: {
				transaction_type: order.transaction_type,
				product: order.product,
				order_type: order.order_type,
				validity: order.validity ?? 'DAY',
				validity_ttl: order.validity_ttl ?? 1,
				quantity: order.quantity,
				price: order.price ?? 0,
				trigger_price: order.trigger_price ?? 0,
				disclosed_quantity: 0,
				last_price: 0,
				variety: 'regular',
				tags: [],
				squareoff: 0,
				stoploss: 0,
				trailing_stoploss: 0,
				iceberg_legs: 0,
				market_protection: order.order_type === 'MARKET' ? -1 : 0,
			},
		})),
	});
}

function saved(reply: KiteReply, type: string, uuid?: string): KiteReply {
	const { alert } = reply;
	if (
		!isObject(alert) ||
		typeof alert.uuid !== 'string' ||
		!alert.uuid ||
		(uuid !== undefined && alert.uuid !== uuid) ||
		alert.type !== type
	)
		throw new ZerodhaUnconfirmedError(ALERT);
	return reply;
}

export const alertsList = operation('alerts.list', async (call, input) =>
	withList(await call('alerts', { mode: 'get', ...input }), 'alerts'),
);

export const alertsGet = operation(
	'alerts.get',
	async (call, { uuid, history }) => {
		const reply = await call('alerts', {
			mode: 'get',
			uuids: [uuid],
			...(history ? { history } : {}),
		});
		return isObject(reply.alert) ? reply : missing('alert');
	},
);

export const alertsCreate = operation('alerts.create', async (call, input) =>
	saved(
		await call(
			'alerts',
			{ mode: 'create', alert_type: 'simple', ...condition(input) },
			ALERT,
		),
		'simple',
	),
);

export const alertsCreateWithOrders = operation(
	'alerts.createWithOrders',
	async (call, input) => {
		await notTrueYet(call, input);
		return saved(
			await call(
				'alerts',
				{
					mode: 'create',
					alert_type: 'ato',
					...condition(input),
					basket: basket(input),
				},
				ALERT,
			),
			'ato',
		);
	},
);

export const alertsModify = operation('alerts.modify', async (call, input) => {
	// Saving it without orders would drop them, and nobody was asked about that.
	const { alert } = await firstRead(
		call('alerts', { mode: 'get', uuids: [input.uuid] }),
	);
	if (!isObject(alert))
		throw refused(424, 'Kite did not show the alert. Nothing was done.');
	if (alert.type !== 'simple')
		throw refused(
			400,
			'This alert places orders. Change it with alerts.modifyWithOrders. Nothing was done.',
		);
	return saved(
		await call(
			'alerts',
			{
				mode: 'modify',
				uuids: [input.uuid],
				alert_type: 'simple',
				...condition(input),
			},
			ALERT,
		),
		'simple',
		input.uuid,
	);
});

export const alertsModifyWithOrders = operation(
	'alerts.modifyWithOrders',
	async (call, input) => {
		await notTrueYet(call, input);
		return saved(
			await call(
				'alerts',
				{
					mode: 'modify',
					uuids: [input.uuid],
					alert_type: 'ato',
					...condition(input),
					basket: basket(input),
				},
				ALERT,
			),
			'ato',
			input.uuid,
		);
	},
);

export const alertsDelete = operation('alerts.delete', async (call, input) => {
	const reply = await call('alerts', { mode: 'delete', ...input }, ALERT);
	if (reply.success !== true) throw new ZerodhaUnconfirmedError(ALERT);
	return reply;
});

// ── Market data ─────────────────────────────────────────────────────────────

const quotes = (reply: KiteReply) =>
	isObject(reply.data) ? reply : missing('data');

export const marketQuote = operation('market.quote', async (call, input) =>
	quotes(await call('market', { mode: 'quote', ...input })),
);

export const marketLastPrice = operation(
	'market.lastPrice',
	async (call, input) =>
		quotes(await call('market', { mode: 'ltp', ...input })),
);

export const marketOhlc = operation('market.ohlc', async (call, input) =>
	quotes(await call('market', { mode: 'ohlc', ...input })),
);

export const marketHistorical = operation(
	'market.historical',
	async (call, input) =>
		withList(await call('market', { mode: 'historical', ...input })),
);

export const marketSearch = operation(
	'market.search',
	async (call, { full, ...input }) =>
		withList(
			await call('market', {
				mode: 'search',
				verbosity: full ? 'full' : 'compact',
				...input,
			}),
		),
);

export const marketOptionChain = operation(
	'market.optionChain',
	async (call, input) => {
		const reply = await call('market', { mode: 'option_chain', ...input });
		return isObject(reply.data) && Array.isArray(reply.data.strikes)
			? reply
			: missing('strikes');
	},
);
