import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();

/** A comma would be read as two symbols. */
const symbol = () =>
	z.string().regex(/^[A-Za-z0-9.\/^:$_-]{1,32}$/, 'Give one symbol');
const symbols = () => z.array(symbol()).min(1);
/** Such as AAPL261218C00125000: symbol, day, C or P, and the strike price. */
const optionSymbol = z
	.string()
	.regex(
		/^[A-Z0-9]{1,6}\d{6}[CP]\d{8}$/,
		'Give an option symbol, such as AAPL261218C00125000',
	);
const quantity = z.number().int().min(1).max(10_000_000);
const money = z.number().positive();
const price = z.number().min(0);
const minute = z
	.string()
	.regex(
		/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/,
		'Give a day and time, such as 2026-12-01 09:30',
	)
	.refine(
		(value) =>
			z.iso.datetime({ local: true }).safeParse(value.replace(' ', 'T'))
				.success,
		'There is no such time',
	);
const optionSide = z.enum([
	'buy_to_open',
	'buy_to_close',
	'sell_to_open',
	'sell_to_close',
]);
const optionLeg = () =>
	z.strictObject({ option_symbol: optionSymbol, side: optionSide, quantity });

type Prices = { type?: string; price?: number; stop?: number };
/** A price that the type has no use for is a mistake too, so it is refused. */
const priced = ({ type, price: limit, stop }: Prices) =>
	(limit !== undefined) === (type === 'limit' || type === 'stop_limit') &&
	(stop !== undefined) === (type === 'stop' || type === 'stop_limit');
const PRICES =
	'limit needs price, stop needs stop, stop_limit needs both, market takes neither';
const NET =
	'debit and credit need a price above 0, even needs price 0, market takes none';
const netPriced = ({ type, price: net }: Prices) =>
	type === 'market'
		? net === undefined
		: net !== undefined && (type === 'even' ? net === 0 : net > 0);
/** Tradier: no market orders with gtc, and only limit orders before and after the market. */
const timed = ({ type, duration }: { type?: string; duration?: string }) =>
	!(type === 'market' && duration === 'gtc') &&
	!((duration === 'pre' || duration === 'post') && type !== 'limit');
const TIMES = 'A market order needs day. pre and post take only a limit order';

type Leg = { symbol: string; option_symbol?: string; type: string };
const orderLeg = <const T extends readonly [string, ...string[]]>(types: T) =>
	z
		.strictObject({
			symbol: symbol(),
			option_symbol: optionSymbol.optional(),
			side: z.enum([
				'buy',
				'buy_to_cover',
				'sell',
				'sell_short',
				...optionSide.options,
			]),
			quantity,
			type: z.enum(types),
			price: money.optional(),
			stop: money.optional(),
		})
		.refine(priced, PRICES)
		.refine(
			(one) =>
				(one.option_symbol !== undefined) ===
				optionSide.safeParse(one.side).success,
			'An option needs option_symbol and a side to open or close, a stock neither',
		);
const waiting = () => orderLeg(['limit', 'stop', 'stop_limit']);
/** Two orders where one cancels the other, by the rules in the reference. */
const pair = (a: Leg, b: Leg) =>
	a.type !== b.type &&
	(a.option_symbol && b.option_symbol
		? a.option_symbol === b.option_symbol
		: Boolean(a.option_symbol || b.option_symbol) || a.symbol === b.symbol);
const PAIR =
	'The two orders that cancel each other need the same symbol and different types';
const ocoLegs = z
	.tuple([waiting(), waiting()])
	.refine(([a, b]) => pair(a, b), PAIR);
const otoLegs = z.tuple([
	waiting(),
	orderLeg(['market', 'limit', 'stop', 'stop_limit']),
]);
const otocoLegs = z
	.tuple([waiting(), waiting(), waiting()])
	.refine(([, a, b]) => pair(a, b), PAIR);

export const tradierEndpointInputSchemas = {
	'account.getProfile': z.strictObject({}),
	'account.getBalances': z.strictObject({
		account_id: segment.describe('Account number, from account.getProfile'),
	}),
	'account.listBalanceHistory': z.strictObject({
		account_id: segment.describe('Account number, from account.getProfile'),
		period: z
			.enum(['WEEK', 'MONTH', 'YEAR', 'YEAR_5', 'YEAR_10', 'YTD', 'ALL'])
			.describe('How far back'),
	}),
	'account.listHistory': z
		.strictObject({
			account_id: segment.describe('Account number, from account.getProfile'),
			page: z.number().int().min(1).optional().describe('Page, from 1'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Events on a page, 25 if left out'),
			type: z
				.enum([
					'trade',
					'option',
					'ach',
					'wire',
					'dividend',
					'fee',
					'tax',
					'journal',
					'check',
					'transfer',
					'adjustment',
				])
				.optional()
				.describe('Kind of event'),
			start: z.iso.date().optional().describe('First day'),
			end: z.iso.date().optional().describe('Last day'),
			symbol: symbol().optional().describe('Only this symbol'),
			exact_match: z.boolean().optional().describe('Match the symbol exactly'),
		})
		.refine(
			(value) => !value.start || !value.end || value.start <= value.end,
			'end is before start',
		),
	'account.listGainLoss': z.strictObject({
		account_id: segment.describe('Account number, from account.getProfile'),
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		limit: z.number().int().min(1).optional().describe('Positions on a page'),
		sortBy: z
			.enum(['closedate', 'opendate', 'symbol', 'gainloss'])
			.optional()
			.describe('Sort by'),
		sort: z.enum(['asc', 'desc']).optional().describe('Order'),
	}),
	'positions.list': z.strictObject({
		account_id: segment.describe('Account number, from account.getProfile'),
	}),
	'positionGroups.list': z.strictObject({
		account_id: segment.describe('Account number, from account.getProfile'),
	}),
	'positionGroups.create': z.strictObject({
		account_id: segment.describe('Account number, from account.getProfile'),
		label: z.string().min(1).describe('Name of the group'),
		symbols: symbols().describe('Symbols in the group'),
	}),
	'positionGroups.update': z.strictObject({
		account_id: segment.describe('Account number, from account.getProfile'),
		position_group_id: z
			.number()
			.int()
			.positive()
			.describe('Position group ID, from positionGroups.list'),
		label: z.string().min(1).describe('Name of the group'),
		symbols: symbols().describe('All symbols the group keeps'),
	}),
	'positionGroups.delete': z.strictObject({
		account_id: segment.describe('Account number, from account.getProfile'),
		position_group_id: z
			.number()
			.int()
			.positive()
			.describe('Position group ID, from positionGroups.list'),
	}),
	'orders.list': z.strictObject({
		account_id: segment.describe('Account number, from account.getProfile'),
		status: z
			.array(
				z.enum([
					'pending',
					'open',
					'partially_filled',
					'filled',
					'rejected',
					'expired',
					'cancelled',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'Only these. The filter is spelled cancelled, the status in the answer canceled',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Orders on a page, 25 if left out'),
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		includeTags: z.boolean().optional().describe('Also the tags'),
	}),
	'orders.previewEquity': z
		.strictObject({
			account_id: segment.describe('Account number, from account.getProfile'),
			symbol: symbol().describe('Symbol, such as AAPL'),
			side: z
				.enum(['buy', 'buy_to_cover', 'sell', 'sell_short'])
				.describe(
					'buy and sell are for a long position, sell_short opens and buy_to_cover closes a short one',
				),
			quantity: quantity.describe('Number of shares, whole ones'),
			type: z
				.enum(['market', 'limit', 'stop', 'stop_limit'])
				.describe('Type of order'),
			duration: z
				.enum(['day', 'gtc', 'pre', 'post'])
				.describe(
					'How long the order stays: day ends today, gtc stays until canceled, pre and post are for the sessions before and after the market and take only a limit order',
				),
			price: money
				.optional()
				.describe('Limit price in dollars. Needed for limit and stop_limit'),
			stop: money
				.optional()
				.describe('Stop price in dollars. Needed for stop and stop_limit'),
			tag: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe(
					'A label of your own. It helps to find the order again after a lost answer',
				),
		})
		.refine(priced, PRICES)
		.refine(timed, TIMES),
	'orders.placeEquity': z
		.strictObject({
			account_id: segment.describe('Account number, from account.getProfile'),
			symbol: symbol().describe('Symbol, such as AAPL'),
			side: z
				.enum(['buy', 'buy_to_cover', 'sell', 'sell_short'])
				.describe(
					'buy and sell are for a long position, sell_short opens and buy_to_cover closes a short one',
				),
			quantity: quantity.describe('Number of shares, whole ones'),
			type: z
				.enum(['market', 'limit', 'stop', 'stop_limit'])
				.describe('Type of order'),
			duration: z
				.enum(['day', 'gtc', 'pre', 'post'])
				.describe(
					'How long the order stays: day ends today, gtc stays until canceled, pre and post are for the sessions before and after the market and take only a limit order',
				),
			price: money
				.optional()
				.describe('Limit price in dollars. Needed for limit and stop_limit'),
			stop: money
				.optional()
				.describe('Stop price in dollars. Needed for stop and stop_limit'),
			tag: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe(
					'A label of your own. It helps to find the order again after a lost answer',
				),
		})
		.refine(priced, PRICES)
		.refine(timed, TIMES),
	'orders.previewOption': z
		.strictObject({
			account_id: segment.describe('Account number, from account.getProfile'),
			symbol: symbol().describe(
				'Symbol of the stock or index under the option',
			),
			option_symbol: optionSymbol.describe(
				'Option symbol, from options.listChain',
			),
			side: z
				.enum(['buy_to_open', 'buy_to_close', 'sell_to_open', 'sell_to_close'])
				.describe('Open or close, buy or sell'),
			quantity: quantity.describe(
				'Number of contracts. One is usually for 100 shares',
			),
			type: z
				.enum(['market', 'limit', 'stop', 'stop_limit'])
				.describe('Type of order'),
			duration: z
				.enum(['day', 'gtc'])
				.describe(
					'How long the order stays: day ends today, gtc stays until canceled',
				),
			price: money
				.optional()
				.describe('Limit price in dollars. Needed for limit and stop_limit'),
			stop: money
				.optional()
				.describe('Stop price in dollars. Needed for stop and stop_limit'),
			tag: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe(
					'A label of your own. It helps to find the order again after a lost answer',
				),
		})
		.refine(priced, PRICES)
		.refine(timed, TIMES),
	'orders.placeOption': z
		.strictObject({
			account_id: segment.describe('Account number, from account.getProfile'),
			symbol: symbol().describe(
				'Symbol of the stock or index under the option',
			),
			option_symbol: optionSymbol.describe(
				'Option symbol, from options.listChain',
			),
			side: z
				.enum(['buy_to_open', 'buy_to_close', 'sell_to_open', 'sell_to_close'])
				.describe('Open or close, buy or sell'),
			quantity: quantity.describe(
				'Number of contracts. One is usually for 100 shares',
			),
			type: z
				.enum(['market', 'limit', 'stop', 'stop_limit'])
				.describe('Type of order'),
			duration: z
				.enum(['day', 'gtc'])
				.describe(
					'How long the order stays: day ends today, gtc stays until canceled',
				),
			price: money
				.optional()
				.describe('Limit price in dollars. Needed for limit and stop_limit'),
			stop: money
				.optional()
				.describe('Stop price in dollars. Needed for stop and stop_limit'),
			tag: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe(
					'A label of your own. It helps to find the order again after a lost answer',
				),
		})
		.refine(priced, PRICES)
		.refine(timed, TIMES),
	'orders.previewMultileg': z
		.strictObject({
			account_id: segment.describe('Account number, from account.getProfile'),
			symbol: symbol().describe(
				'Symbol of the stock or index under the option',
			),
			type: z
				.enum(['market', 'debit', 'credit', 'even'])
				.describe(
					'debit pays the net price, credit receives it, even has none',
				),
			duration: z
				.enum(['day', 'gtc'])
				.describe(
					'How long the order stays: day ends today, gtc stays until canceled',
				),
			price: price
				.optional()
				.describe(
					'Net price in dollars of one set of all legs together, not of a leg. Needed for debit, credit and even; 0 for even',
				),
			legs: z.array(optionLeg()).min(2).max(4).describe('The options'),
			tag: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe(
					'A label of your own. It helps to find the order again after a lost answer',
				),
		})
		.refine(netPriced, NET)
		.refine(timed, TIMES),
	'orders.placeMultileg': z
		.strictObject({
			account_id: segment.describe('Account number, from account.getProfile'),
			symbol: symbol().describe(
				'Symbol of the stock or index under the option',
			),
			type: z
				.enum(['market', 'debit', 'credit', 'even'])
				.describe(
					'debit pays the net price, credit receives it, even has none',
				),
			duration: z
				.enum(['day', 'gtc'])
				.describe(
					'How long the order stays: day ends today, gtc stays until canceled',
				),
			price: price
				.optional()
				.describe(
					'Net price in dollars of one set of all legs together, not of a leg. Needed for debit, credit and even; 0 for even',
				),
			legs: z.array(optionLeg()).min(2).max(4).describe('The options'),
			tag: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe(
					'A label of your own. It helps to find the order again after a lost answer',
				),
		})
		.refine(netPriced, NET)
		.refine(timed, TIMES),
	'orders.previewCombo': z
		.strictObject({
			account_id: segment.describe('Account number, from account.getProfile'),
			symbol: symbol().describe('Symbol of the stock and under the options'),
			type: z
				.enum(['market', 'debit', 'credit', 'even'])
				.describe(
					'debit pays the net price, credit receives it, even has none',
				),
			duration: z
				.enum(['day', 'gtc'])
				.describe(
					'How long the order stays: day ends today, gtc stays until canceled',
				),
			price: price
				.optional()
				.describe(
					'Net price in dollars of one set of all legs together, not of a leg. Needed for debit, credit and even; 0 for even',
				),
			equity: z
				.strictObject({
					side: z.enum(['buy', 'buy_to_cover', 'sell', 'sell_short']),
					quantity,
				})
				.describe('The shares'),
			options: z.array(optionLeg()).min(1).max(2).describe('The options'),
			tag: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe(
					'A label of your own. It helps to find the order again after a lost answer',
				),
		})
		.refine(netPriced, NET)
		.refine(timed, TIMES),
	'orders.placeCombo': z
		.strictObject({
			account_id: segment.describe('Account number, from account.getProfile'),
			symbol: symbol().describe('Symbol of the stock and under the options'),
			type: z
				.enum(['market', 'debit', 'credit', 'even'])
				.describe(
					'debit pays the net price, credit receives it, even has none',
				),
			duration: z
				.enum(['day', 'gtc'])
				.describe(
					'How long the order stays: day ends today, gtc stays until canceled',
				),
			price: price
				.optional()
				.describe(
					'Net price in dollars of one set of all legs together, not of a leg. Needed for debit, credit and even; 0 for even',
				),
			equity: z
				.strictObject({
					side: z.enum(['buy', 'buy_to_cover', 'sell', 'sell_short']),
					quantity,
				})
				.describe('The shares'),
			options: z.array(optionLeg()).min(1).max(2).describe('The options'),
			tag: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe(
					'A label of your own. It helps to find the order again after a lost answer',
				),
		})
		.refine(netPriced, NET)
		.refine(timed, TIMES),
	'orders.previewOco': z.strictObject({
		account_id: segment.describe('Account number, from account.getProfile'),
		duration: z
			.enum(['day', 'gtc'])
			.describe(
				'How long the order stays: day ends today, gtc stays until canceled',
			),
		legs: ocoLegs.describe(
			'The two orders. They need the same symbol and different types',
		),
		tag: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe(
				'A label of your own. It helps to find the order again after a lost answer',
			),
	}),
	'orders.placeOco': z.strictObject({
		account_id: segment.describe('Account number, from account.getProfile'),
		duration: z
			.enum(['day', 'gtc'])
			.describe(
				'How long the order stays: day ends today, gtc stays until canceled',
			),
		legs: ocoLegs.describe(
			'The two orders. They need the same symbol and different types',
		),
		tag: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe(
				'A label of your own. It helps to find the order again after a lost answer',
			),
	}),
	'orders.previewOto': z
		.strictObject({
			account_id: segment.describe('Account number, from account.getProfile'),
			duration: z
				.enum(['day', 'gtc'])
				.describe(
					'How long the order stays: day ends today, gtc stays until canceled',
				),
			legs: otoLegs.describe(
				'The first order, then the one that follows. Only the second can be a market order, and only with day',
			),
			tag: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe(
					'A label of your own. It helps to find the order again after a lost answer',
				),
		})
		.refine(
			(value) =>
				value.legs.every(({ type }) =>
					timed({ type, duration: value.duration }),
				),
			TIMES,
		),
	'orders.placeOto': z
		.strictObject({
			account_id: segment.describe('Account number, from account.getProfile'),
			duration: z
				.enum(['day', 'gtc'])
				.describe(
					'How long the order stays: day ends today, gtc stays until canceled',
				),
			legs: otoLegs.describe(
				'The first order, then the one that follows. Only the second can be a market order, and only with day',
			),
			tag: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe(
					'A label of your own. It helps to find the order again after a lost answer',
				),
		})
		.refine(
			(value) =>
				value.legs.every(({ type }) =>
					timed({ type, duration: value.duration }),
				),
			TIMES,
		),
	'orders.previewOtoco': z.strictObject({
		account_id: segment.describe('Account number, from account.getProfile'),
		duration: z
			.enum(['day', 'gtc'])
			.describe(
				'How long the order stays: day ends today, gtc stays until canceled',
			),
		legs: otocoLegs.describe(
			'The first order, then the two that follow it. Those two need the same symbol and different types',
		),
		tag: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe(
				'A label of your own. It helps to find the order again after a lost answer',
			),
	}),
	'orders.placeOtoco': z.strictObject({
		account_id: segment.describe('Account number, from account.getProfile'),
		duration: z
			.enum(['day', 'gtc'])
			.describe(
				'How long the order stays: day ends today, gtc stays until canceled',
			),
		legs: otocoLegs.describe(
			'The first order, then the two that follow it. Those two need the same symbol and different types',
		),
		tag: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe(
				'A label of your own. It helps to find the order again after a lost answer',
			),
	}),
	'orders.get': z.strictObject({
		account_id: segment.describe('Account number, from account.getProfile'),
		order_id: z
			.number()
			.int()
			.positive()
			.describe('Order ID, from orders.list'),
		includeTags: z.boolean().optional().describe('Also the tag'),
	}),
	'orders.change': z
		.strictObject({
			account_id: segment.describe('Account number, from account.getProfile'),
			order_id: z
				.number()
				.int()
				.positive()
				.describe('Order ID, from orders.list'),
			type: z
				.enum(['market', 'limit', 'stop', 'stop_limit', 'debit', 'credit'])
				.optional()
				.describe('New type'),
			duration: z
				.enum(['day', 'gtc', 'pre', 'post'])
				.optional()
				.describe(
					'How long the order stays: day ends today, gtc stays until canceled, pre and post are for the sessions before and after the market and take only a limit order',
				),
			price: money.optional().describe('New limit price in dollars'),
			stop: money.optional().describe('New stop price in dollars'),
			tag: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe(
					'A label of your own. It helps to find the order again after a lost answer',
				),
		})
		.refine(
			(value) =>
				[value.type, value.duration, value.price, value.stop, value.tag].some(
					(one) => one !== undefined,
				),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				value.type === undefined ||
				(value.type === 'debit' || value.type === 'credit'
					? value.price !== undefined && value.stop === undefined
					: priced(value)),
			PRICES,
		)
		.refine((value) => value.type === undefined || timed(value), TIMES),
	'orders.cancel': z.strictObject({
		account_id: segment.describe('Account number, from account.getProfile'),
		order_id: z
			.number()
			.int()
			.positive()
			.describe('Order ID, from orders.list'),
	}),
	'quotes.list': z.strictObject({
		symbols: symbols().describe('Symbols, also of options'),
		greeks: z.boolean().optional().describe('Also the greeks of options'),
		includeLotSize: z.boolean().optional().describe('Also the lot size'),
	}),
	'quotes.listMany': z.strictObject({
		symbols: symbols().describe('Symbols, also of options'),
		greeks: z.boolean().optional().describe('Also the greeks of options'),
		includeLotSize: z.boolean().optional().describe('Also the lot size'),
	}),
	'options.listChain': z.strictObject({
		symbol: symbol().describe('Symbol of the stock or index under the option'),
		expiration: z.iso
			.date()
			.describe(
				'Expiration day, from options.listExpirations. For another day Tradier answers with an empty list',
			),
		greeks: z
			.boolean()
			.optional()
			.describe('Also the greeks and implied volatility'),
	}),
	'options.listStrikes': z.strictObject({
		symbol: symbol().describe('Symbol of the stock or index under the option'),
		expiration: z.iso
			.date()
			.describe(
				'Expiration day, from options.listExpirations. For another day Tradier answers with an empty list',
			),
	}),
	'options.listExpirations': z.strictObject({
		symbol: symbol().describe('Symbol of the stock or index under the option'),
		includeAllRoots: z
			.boolean()
			.optional()
			.describe('Also other option roots, such as SPXW for SPX'),
		strikes: z
			.boolean()
			.optional()
			.describe('Also the strike prices of each day'),
		contractSize: z.boolean().optional().describe('Also the contract size'),
		expirationType: z
			.boolean()
			.optional()
			.describe('Also the kind, such as weeklys'),
	}),
	'options.lookupSymbols': z.strictObject({
		underlying: symbol().describe(
			'Symbol of the stock or index under the option',
		),
	}),
	'prices.listHistory': z
		.strictObject({
			symbol: symbol().describe('Symbol of a stock, index or option'),
			interval: z
				.enum(['daily', 'weekly', 'monthly'])
				.optional()
				.describe('One row for each'),
			start: z.iso.date().optional().describe('First day'),
			end: z.iso.date().optional().describe('Last day'),
		})
		.refine(
			(value) => !value.start || !value.end || value.start <= value.end,
			'end is before start',
		),
	'prices.listTimeSales': z
		.strictObject({
			symbol: symbol().describe('Symbol of a stock, index or option'),
			interval: z
				.enum(['1min', '5min', '15min', 'tick'])
				.describe('One row for each'),
			start: minute.optional().describe('From, such as 2026-12-01 09:30'),
			end: minute.optional().describe('Until, such as 2026-12-01 16:00'),
			session_filter: z
				.enum(['open', 'all'])
				.optional()
				.describe('open leaves out the sessions before and after the market'),
		})
		.refine(
			(value) => !value.start || !value.end || value.start <= value.end,
			'end is before start',
		),
	'securities.search': z.strictObject({
		q: z.string().min(1).describe('Name or symbol'),
		indexes: z.boolean().optional().describe('Also indices'),
	}),
	'securities.lookup': z.strictObject({
		q: z.string().min(1).describe('Name or symbol'),
		exchanges: z
			.array(z.string().regex(/^[A-Z]$/))
			.min(1)
			.optional()
			.describe('Exchange codes: Q is NASDAQ, N is NYSE'),
		types: z
			.array(z.enum(['stock', 'etf', 'index']))
			.min(1)
			.optional()
			.describe('Types'),
	}),
	'securities.listEasyToBorrow': z.strictObject({}),
	'market.getClock': z.strictObject({}),
	'market.getCalendar': z.strictObject({
		month: z.number().int().min(1).max(12).optional().describe('Month'),
		year: z.number().int().min(2000).max(2100).optional().describe('Year'),
	}),
	'watchlists.list': z.strictObject({}),
	'watchlists.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		symbols: symbols().optional().describe('Symbols in the list'),
	}),
	'watchlists.get': z.strictObject({
		watchlist_id: segment.describe(
			'Watchlist ID, from watchlists.list. Not its public_id',
		),
	}),
	'watchlists.update': z.strictObject({
		watchlist_id: segment.describe(
			'Watchlist ID, from watchlists.list. Not its public_id',
		),
		name: z.string().min(1).describe('Name'),
		symbols: symbols().optional().describe('All symbols the list keeps'),
	}),
	'watchlists.delete': z.strictObject({
		watchlist_id: segment.describe(
			'Watchlist ID, from watchlists.list. Not its public_id',
		),
	}),
	'watchlists.addSymbols': z.strictObject({
		watchlist_id: segment.describe(
			'Watchlist ID, from watchlists.list. Not its public_id',
		),
		symbols: symbols().describe('Symbols to add'),
	}),
	'watchlists.removeSymbol': z.strictObject({
		watchlist_id: segment.describe(
			'Watchlist ID, from watchlists.list. Not its public_id',
		),
		symbol: segment.describe('Symbol to remove'),
	}),
};

export const tradierEndpointOutputSchemas = {
	'account.getProfile': z.looseObject({
		profile: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				account: z
					.array(
						z.looseObject({
							account_number: text.nullish(),
							classification: text.nullish(),
							date_created: text.nullish(),
							day_trader: flag.nullish(),
							option_level: count.nullish(),
							status: text.nullish(),
							type: text.nullish(),
							last_update_date: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullable(),
	}),
	'account.getBalances': z.looseObject({
		balances: z
			.looseObject({
				option_short_value: count.nullish(),
				total_equity: count.nullish(),
				account_number: text.nullish(),
				account_type: text.nullish(),
				close_pl: count.nullish(),
				current_requirement: count.nullish(),
				equity: count.nullish(),
				long_market_value: count.nullish(),
				market_value: count.nullish(),
				open_pl: count.nullish(),
				option_long_value: count.nullish(),
				option_requirement: count.nullish(),
				pending_orders_count: count.nullish(),
				short_market_value: count.nullish(),
				stock_long_value: count.nullish(),
				total_cash: count.nullish(),
				uncleared_funds: count.nullish(),
				pending_cash: count.nullish(),
				margin: z
					.looseObject({
						fed_call: count.nullish(),
						maintenance_call: count.nullish(),
						option_buying_power: count.nullish(),
						stock_buying_power: count.nullish(),
						stock_short_value: count.nullish(),
						sweep: count.nullish(),
					})
					.nullish(),
				cash: z
					.looseObject({
						cash_available: count.nullish(),
						sweep: count.nullish(),
						unsettled_funds: count.nullish(),
					})
					.nullish(),
				pdt: z
					.looseObject({
						fed_call: count.nullish(),
						maintenance_call: count.nullish(),
						option_buying_power: count.nullish(),
						stock_buying_power: count.nullish(),
						stock_short_value: count.nullish(),
					})
					.nullish(),
			})
			.nullable(),
	}),
	'account.listBalanceHistory': z.looseObject({
		historical_balances: z.looseObject({
			balances: z
				.looseObject({
					balance: z
						.array(
							z.looseObject({ date: text.nullish(), value: count.nullish() }),
						)
						.nullish(),
				})
				.nullish(),
			delta: count.nullish(),
			delta_percent: count.nullish(),
		}),
	}),
	'account.listHistory': z.looseObject({
		history: z
			.looseObject({
				event: z
					.array(
						z.looseObject({
							date: text.nullish(),
							type: text.nullish(),
							symbol: text.nullish(),
							quantity: count.nullish(),
							price: count.nullish(),
							amount: count.nullish(),
							description: text.nullish(),
							commission: count.nullish(),
						}),
					)
					.nullish(),
			})
			.nullable(),
	}),
	'account.listGainLoss': z.looseObject({
		gainloss: z
			.looseObject({
				closed_position: z
					.array(
						z.looseObject({
							close_date: text.nullish(),
							cost: count.nullish(),
							gain_loss: count.nullish(),
							gain_loss_percent: count.nullish(),
							open_date: text.nullish(),
							proceeds: count.nullish(),
							quantity: count.nullish(),
							symbol: text.nullish(),
							term: count.nullish(),
						}),
					)
					.nullish(),
			})
			.nullable(),
	}),
	'positions.list': z.looseObject({
		positions: z
			.looseObject({
				position: z
					.array(
						z.looseObject({
							cost_basis: count.nullish(),
							date_acquired: text.nullish(),
							id: count.nullish(),
							quantity: count.nullish(),
							symbol: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullable(),
	}),
	'positionGroups.list': z.looseObject({
		'position-groups': z
			.array(
				z.looseObject({
					id: count.nullish(),
					label: text.nullish(),
					symbols: z.array(text).nullish(),
				}),
			)
			.nullable(),
	}),
	'positionGroups.create': z.looseObject({
		'position-groups': z
			.array(
				z.looseObject({
					id: count.nullish(),
					label: text.nullish(),
					symbols: z.array(text).nullish(),
				}),
			)
			.nullable(),
	}),
	'positionGroups.update': z.looseObject({
		'position-group': z
			.looseObject({
				id: count.nullish(),
				label: text.nullish(),
				symbols: z.array(text).nullish(),
				items: z
					.looseObject({
						item: z
							.array(
								z.looseObject({ symbol: text.nullish(), id: text.nullish() }),
							)
							.nullish(),
					})
					.nullish(),
			})
			.nullable(),
	}),
	'positionGroups.delete': z.looseObject({ message: text }),
	'orders.list': z.looseObject({
		orders: z
			.looseObject({
				order: z
					.array(
						z.looseObject({
							id: count.nullish(),
							type: text.nullish(),
							symbol: text.nullish(),
							side: text.nullish(),
							quantity: count.nullish(),
							status: text.nullish(),
							duration: text.nullish(),
							avg_fill_price: count.nullish(),
							exec_quantity: count.nullish(),
							create_date: text.nullish(),
							transaction_date: text.nullish(),
							class: text.nullish(),
							last_fill_price: count.nullish(),
							last_fill_quantity: count.nullish(),
							remaining_quantity: count.nullish(),
							option_symbol: text.nullish(),
							price: count.nullish(),
							num_legs: count.nullish(),
							strategy: text.nullish(),
							leg: z
								.array(
									z.looseObject({
										id: count.nullish(),
										type: text.nullish(),
										symbol: text.nullish(),
										side: text.nullish(),
										quantity: count.nullish(),
										status: text.nullish(),
										duration: text.nullish(),
										price: count.nullish(),
										avg_fill_price: count.nullish(),
										exec_quantity: count.nullish(),
										last_fill_price: count.nullish(),
										last_fill_quantity: count.nullish(),
										remaining_quantity: count.nullish(),
										create_date: text.nullish(),
										transaction_date: text.nullish(),
										class: text.nullish(),
										option_symbol: text.nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
			})
			.nullable(),
	}),
	'orders.previewEquity': z.looseObject({
		order: z
			.looseObject({
				status: text.nullish(),
				commission: count.nullish(),
				cost: count.nullish(),
				fees: count.nullish(),
				symbol: text.nullish(),
				quantity: count.nullish(),
				side: text.nullish(),
				type: text.nullish(),
				duration: text.nullish(),
				result: flag.nullish(),
				order_cost: count.nullish(),
				margin_change: count.nullish(),
				request_date: text.nullish(),
				extended_hours: flag.nullish(),
				strategy: text.nullish(),
				day_trades: count.nullish(),
				class: text.nullish(),
			})
			.nullable(),
	}),
	'orders.placeEquity': z.looseObject({
		order: z
			.looseObject({
				id: count.nullish(),
				type: text.nullish(),
				symbol: text.nullish(),
				side: text.nullish(),
				quantity: count.nullish(),
				status: text.nullish(),
				duration: text.nullish(),
				avg_fill_price: count.nullish(),
				exec_quantity: count.nullish(),
				create_date: text.nullish(),
				transaction_date: text.nullish(),
				class: text.nullish(),
				last_fill_price: count.nullish(),
				last_fill_quantity: count.nullish(),
				remaining_quantity: count.nullish(),
				option_symbol: text.nullish(),
				price: count.nullish(),
				num_legs: count.nullish(),
				strategy: text.nullish(),
				leg: z
					.array(
						z.looseObject({
							id: count.nullish(),
							type: text.nullish(),
							symbol: text.nullish(),
							side: text.nullish(),
							quantity: count.nullish(),
							status: text.nullish(),
							duration: text.nullish(),
							price: count.nullish(),
							avg_fill_price: count.nullish(),
							exec_quantity: count.nullish(),
							last_fill_price: count.nullish(),
							last_fill_quantity: count.nullish(),
							remaining_quantity: count.nullish(),
							create_date: text.nullish(),
							transaction_date: text.nullish(),
							class: text.nullish(),
							option_symbol: text.nullish(),
						}),
					)
					.nullish(),
				tag: text.nullish(),
			})
			.nullable(),
	}),
	'orders.previewOption': z.looseObject({
		order: z
			.looseObject({
				status: text.nullish(),
				commission: count.nullish(),
				cost: count.nullish(),
				fees: count.nullish(),
				symbol: text.nullish(),
				quantity: count.nullish(),
				side: text.nullish(),
				type: text.nullish(),
				duration: text.nullish(),
				result: flag.nullish(),
				order_cost: count.nullish(),
				margin_change: count.nullish(),
				request_date: text.nullish(),
				extended_hours: flag.nullish(),
				strategy: text.nullish(),
				day_trades: count.nullish(),
				class: text.nullish(),
			})
			.nullable(),
	}),
	'orders.placeOption': z.looseObject({
		order: z
			.looseObject({
				id: count.nullish(),
				type: text.nullish(),
				symbol: text.nullish(),
				side: text.nullish(),
				quantity: count.nullish(),
				status: text.nullish(),
				duration: text.nullish(),
				avg_fill_price: count.nullish(),
				exec_quantity: count.nullish(),
				create_date: text.nullish(),
				transaction_date: text.nullish(),
				class: text.nullish(),
				last_fill_price: count.nullish(),
				last_fill_quantity: count.nullish(),
				remaining_quantity: count.nullish(),
				option_symbol: text.nullish(),
				price: count.nullish(),
				num_legs: count.nullish(),
				strategy: text.nullish(),
				leg: z
					.array(
						z.looseObject({
							id: count.nullish(),
							type: text.nullish(),
							symbol: text.nullish(),
							side: text.nullish(),
							quantity: count.nullish(),
							status: text.nullish(),
							duration: text.nullish(),
							price: count.nullish(),
							avg_fill_price: count.nullish(),
							exec_quantity: count.nullish(),
							last_fill_price: count.nullish(),
							last_fill_quantity: count.nullish(),
							remaining_quantity: count.nullish(),
							create_date: text.nullish(),
							transaction_date: text.nullish(),
							class: text.nullish(),
							option_symbol: text.nullish(),
						}),
					)
					.nullish(),
				tag: text.nullish(),
			})
			.nullable(),
	}),
	'orders.previewMultileg': z.looseObject({
		order: z
			.looseObject({
				status: text.nullish(),
				commission: count.nullish(),
				cost: count.nullish(),
				fees: count.nullish(),
				symbol: text.nullish(),
				quantity: count.nullish(),
				side: text.nullish(),
				type: text.nullish(),
				duration: text.nullish(),
				result: flag.nullish(),
				order_cost: count.nullish(),
				margin_change: count.nullish(),
				request_date: text.nullish(),
				extended_hours: flag.nullish(),
				strategy: text.nullish(),
				day_trades: count.nullish(),
				class: text.nullish(),
			})
			.nullable(),
	}),
	'orders.placeMultileg': z.looseObject({
		order: z
			.looseObject({
				id: count.nullish(),
				type: text.nullish(),
				symbol: text.nullish(),
				side: text.nullish(),
				quantity: count.nullish(),
				status: text.nullish(),
				duration: text.nullish(),
				avg_fill_price: count.nullish(),
				exec_quantity: count.nullish(),
				create_date: text.nullish(),
				transaction_date: text.nullish(),
				class: text.nullish(),
				last_fill_price: count.nullish(),
				last_fill_quantity: count.nullish(),
				remaining_quantity: count.nullish(),
				option_symbol: text.nullish(),
				price: count.nullish(),
				num_legs: count.nullish(),
				strategy: text.nullish(),
				leg: z
					.array(
						z.looseObject({
							id: count.nullish(),
							type: text.nullish(),
							symbol: text.nullish(),
							side: text.nullish(),
							quantity: count.nullish(),
							status: text.nullish(),
							duration: text.nullish(),
							price: count.nullish(),
							avg_fill_price: count.nullish(),
							exec_quantity: count.nullish(),
							last_fill_price: count.nullish(),
							last_fill_quantity: count.nullish(),
							remaining_quantity: count.nullish(),
							create_date: text.nullish(),
							transaction_date: text.nullish(),
							class: text.nullish(),
							option_symbol: text.nullish(),
						}),
					)
					.nullish(),
				tag: text.nullish(),
			})
			.nullable(),
	}),
	'orders.previewCombo': z.looseObject({
		order: z
			.looseObject({
				status: text.nullish(),
				commission: count.nullish(),
				cost: count.nullish(),
				fees: count.nullish(),
				symbol: text.nullish(),
				quantity: count.nullish(),
				side: text.nullish(),
				type: text.nullish(),
				duration: text.nullish(),
				result: flag.nullish(),
				order_cost: count.nullish(),
				margin_change: count.nullish(),
				request_date: text.nullish(),
				extended_hours: flag.nullish(),
				strategy: text.nullish(),
				day_trades: count.nullish(),
				class: text.nullish(),
			})
			.nullable(),
	}),
	'orders.placeCombo': z.looseObject({
		order: z
			.looseObject({
				id: count.nullish(),
				type: text.nullish(),
				symbol: text.nullish(),
				side: text.nullish(),
				quantity: count.nullish(),
				status: text.nullish(),
				duration: text.nullish(),
				avg_fill_price: count.nullish(),
				exec_quantity: count.nullish(),
				create_date: text.nullish(),
				transaction_date: text.nullish(),
				class: text.nullish(),
				last_fill_price: count.nullish(),
				last_fill_quantity: count.nullish(),
				remaining_quantity: count.nullish(),
				option_symbol: text.nullish(),
				price: count.nullish(),
				num_legs: count.nullish(),
				strategy: text.nullish(),
				leg: z
					.array(
						z.looseObject({
							id: count.nullish(),
							type: text.nullish(),
							symbol: text.nullish(),
							side: text.nullish(),
							quantity: count.nullish(),
							status: text.nullish(),
							duration: text.nullish(),
							price: count.nullish(),
							avg_fill_price: count.nullish(),
							exec_quantity: count.nullish(),
							last_fill_price: count.nullish(),
							last_fill_quantity: count.nullish(),
							remaining_quantity: count.nullish(),
							create_date: text.nullish(),
							transaction_date: text.nullish(),
							class: text.nullish(),
							option_symbol: text.nullish(),
						}),
					)
					.nullish(),
				tag: text.nullish(),
			})
			.nullable(),
	}),
	'orders.previewOco': z.looseObject({
		order: z
			.looseObject({
				status: text.nullish(),
				commission: count.nullish(),
				cost: count.nullish(),
				fees: count.nullish(),
				symbol: text.nullish(),
				quantity: count.nullish(),
				side: text.nullish(),
				type: text.nullish(),
				duration: text.nullish(),
				result: flag.nullish(),
				order_cost: count.nullish(),
				margin_change: count.nullish(),
				request_date: text.nullish(),
				extended_hours: flag.nullish(),
				strategy: text.nullish(),
				day_trades: count.nullish(),
				class: text.nullish(),
			})
			.nullable(),
	}),
	'orders.placeOco': z.looseObject({
		order: z
			.looseObject({
				id: count.nullish(),
				type: text.nullish(),
				symbol: text.nullish(),
				side: text.nullish(),
				quantity: count.nullish(),
				status: text.nullish(),
				duration: text.nullish(),
				avg_fill_price: count.nullish(),
				exec_quantity: count.nullish(),
				create_date: text.nullish(),
				transaction_date: text.nullish(),
				class: text.nullish(),
				last_fill_price: count.nullish(),
				last_fill_quantity: count.nullish(),
				remaining_quantity: count.nullish(),
				option_symbol: text.nullish(),
				price: count.nullish(),
				num_legs: count.nullish(),
				strategy: text.nullish(),
				leg: z
					.array(
						z.looseObject({
							id: count.nullish(),
							type: text.nullish(),
							symbol: text.nullish(),
							side: text.nullish(),
							quantity: count.nullish(),
							status: text.nullish(),
							duration: text.nullish(),
							price: count.nullish(),
							avg_fill_price: count.nullish(),
							exec_quantity: count.nullish(),
							last_fill_price: count.nullish(),
							last_fill_quantity: count.nullish(),
							remaining_quantity: count.nullish(),
							create_date: text.nullish(),
							transaction_date: text.nullish(),
							class: text.nullish(),
							option_symbol: text.nullish(),
						}),
					)
					.nullish(),
				tag: text.nullish(),
			})
			.nullable(),
	}),
	'orders.previewOto': z.looseObject({
		order: z
			.looseObject({
				status: text.nullish(),
				commission: count.nullish(),
				cost: count.nullish(),
				fees: count.nullish(),
				symbol: text.nullish(),
				quantity: count.nullish(),
				side: text.nullish(),
				type: text.nullish(),
				duration: text.nullish(),
				result: flag.nullish(),
				order_cost: count.nullish(),
				margin_change: count.nullish(),
				request_date: text.nullish(),
				extended_hours: flag.nullish(),
				strategy: text.nullish(),
				day_trades: count.nullish(),
				class: text.nullish(),
			})
			.nullable(),
	}),
	'orders.placeOto': z.looseObject({
		order: z
			.looseObject({
				id: count.nullish(),
				type: text.nullish(),
				symbol: text.nullish(),
				side: text.nullish(),
				quantity: count.nullish(),
				status: text.nullish(),
				duration: text.nullish(),
				avg_fill_price: count.nullish(),
				exec_quantity: count.nullish(),
				create_date: text.nullish(),
				transaction_date: text.nullish(),
				class: text.nullish(),
				last_fill_price: count.nullish(),
				last_fill_quantity: count.nullish(),
				remaining_quantity: count.nullish(),
				option_symbol: text.nullish(),
				price: count.nullish(),
				num_legs: count.nullish(),
				strategy: text.nullish(),
				leg: z
					.array(
						z.looseObject({
							id: count.nullish(),
							type: text.nullish(),
							symbol: text.nullish(),
							side: text.nullish(),
							quantity: count.nullish(),
							status: text.nullish(),
							duration: text.nullish(),
							price: count.nullish(),
							avg_fill_price: count.nullish(),
							exec_quantity: count.nullish(),
							last_fill_price: count.nullish(),
							last_fill_quantity: count.nullish(),
							remaining_quantity: count.nullish(),
							create_date: text.nullish(),
							transaction_date: text.nullish(),
							class: text.nullish(),
							option_symbol: text.nullish(),
						}),
					)
					.nullish(),
				tag: text.nullish(),
			})
			.nullable(),
	}),
	'orders.previewOtoco': z.looseObject({
		order: z
			.looseObject({
				status: text.nullish(),
				commission: count.nullish(),
				cost: count.nullish(),
				fees: count.nullish(),
				symbol: text.nullish(),
				quantity: count.nullish(),
				side: text.nullish(),
				type: text.nullish(),
				duration: text.nullish(),
				result: flag.nullish(),
				order_cost: count.nullish(),
				margin_change: count.nullish(),
				request_date: text.nullish(),
				extended_hours: flag.nullish(),
				strategy: text.nullish(),
				day_trades: count.nullish(),
				class: text.nullish(),
			})
			.nullable(),
	}),
	'orders.placeOtoco': z.looseObject({
		order: z
			.looseObject({
				id: count.nullish(),
				type: text.nullish(),
				symbol: text.nullish(),
				side: text.nullish(),
				quantity: count.nullish(),
				status: text.nullish(),
				duration: text.nullish(),
				avg_fill_price: count.nullish(),
				exec_quantity: count.nullish(),
				create_date: text.nullish(),
				transaction_date: text.nullish(),
				class: text.nullish(),
				last_fill_price: count.nullish(),
				last_fill_quantity: count.nullish(),
				remaining_quantity: count.nullish(),
				option_symbol: text.nullish(),
				price: count.nullish(),
				num_legs: count.nullish(),
				strategy: text.nullish(),
				leg: z
					.array(
						z.looseObject({
							id: count.nullish(),
							type: text.nullish(),
							symbol: text.nullish(),
							side: text.nullish(),
							quantity: count.nullish(),
							status: text.nullish(),
							duration: text.nullish(),
							price: count.nullish(),
							avg_fill_price: count.nullish(),
							exec_quantity: count.nullish(),
							last_fill_price: count.nullish(),
							last_fill_quantity: count.nullish(),
							remaining_quantity: count.nullish(),
							create_date: text.nullish(),
							transaction_date: text.nullish(),
							class: text.nullish(),
							option_symbol: text.nullish(),
						}),
					)
					.nullish(),
				tag: text.nullish(),
			})
			.nullable(),
	}),
	'orders.get': z.looseObject({
		order: z
			.looseObject({
				id: count.nullish(),
				type: text.nullish(),
				symbol: text.nullish(),
				side: text.nullish(),
				quantity: count.nullish(),
				status: text.nullish(),
				duration: text.nullish(),
				avg_fill_price: count.nullish(),
				exec_quantity: count.nullish(),
				create_date: text.nullish(),
				transaction_date: text.nullish(),
				class: text.nullish(),
				last_fill_price: count.nullish(),
				last_fill_quantity: count.nullish(),
				remaining_quantity: count.nullish(),
				option_symbol: text.nullish(),
				price: count.nullish(),
				num_legs: count.nullish(),
				strategy: text.nullish(),
				leg: z
					.array(
						z.looseObject({
							id: count.nullish(),
							type: text.nullish(),
							symbol: text.nullish(),
							side: text.nullish(),
							quantity: count.nullish(),
							status: text.nullish(),
							duration: text.nullish(),
							price: count.nullish(),
							avg_fill_price: count.nullish(),
							exec_quantity: count.nullish(),
							last_fill_price: count.nullish(),
							last_fill_quantity: count.nullish(),
							remaining_quantity: count.nullish(),
							create_date: text.nullish(),
							transaction_date: text.nullish(),
							class: text.nullish(),
							option_symbol: text.nullish(),
						}),
					)
					.nullish(),
				tag: text.nullish(),
			})
			.nullable(),
	}),
	'orders.change': z.looseObject({
		order: z
			.looseObject({
				id: count.nullish(),
				type: text.nullish(),
				symbol: text.nullish(),
				side: text.nullish(),
				quantity: count.nullish(),
				status: text.nullish(),
				duration: text.nullish(),
				avg_fill_price: count.nullish(),
				exec_quantity: count.nullish(),
				create_date: text.nullish(),
				transaction_date: text.nullish(),
				class: text.nullish(),
				last_fill_price: count.nullish(),
				last_fill_quantity: count.nullish(),
				remaining_quantity: count.nullish(),
				option_symbol: text.nullish(),
				price: count.nullish(),
				num_legs: count.nullish(),
				strategy: text.nullish(),
				leg: z
					.array(
						z.looseObject({
							id: count.nullish(),
							type: text.nullish(),
							symbol: text.nullish(),
							side: text.nullish(),
							quantity: count.nullish(),
							status: text.nullish(),
							duration: text.nullish(),
							price: count.nullish(),
							avg_fill_price: count.nullish(),
							exec_quantity: count.nullish(),
							last_fill_price: count.nullish(),
							last_fill_quantity: count.nullish(),
							remaining_quantity: count.nullish(),
							create_date: text.nullish(),
							transaction_date: text.nullish(),
							class: text.nullish(),
							option_symbol: text.nullish(),
						}),
					)
					.nullish(),
				tag: text.nullish(),
			})
			.nullable(),
	}),
	'orders.cancel': z.looseObject({
		order: z
			.looseObject({ id: count.nullish(), status: text.nullish() })
			.nullable(),
	}),
	'quotes.list': z.looseObject({
		quotes: z
			.looseObject({
				quote: z
					.array(
						z.looseObject({
							symbol: text.nullish(),
							description: text.nullish(),
							exch: text.nullish(),
							type: text.nullish(),
							last: count.nullish(),
							change: count.nullish(),
							volume: count.nullish(),
							open: count.nullish(),
							high: count.nullish(),
							low: count.nullish(),
							close: count.nullish(),
							bid: count.nullish(),
							ask: count.nullish(),
							change_percentage: count.nullish(),
							average_volume: count.nullish(),
							last_volume: count.nullish(),
							trade_date: count.nullish(),
							prevclose: count.nullish(),
							week_52_high: count.nullish(),
							week_52_low: count.nullish(),
							bidsize: count.nullish(),
							bidexch: text.nullish(),
							bid_date: count.nullish(),
							asksize: count.nullish(),
							askexch: text.nullish(),
							ask_date: count.nullish(),
							root_symbols: text.nullish(),
							lot_size: count.nullish(),
						}),
					)
					.nullish(),
			})
			.nullable(),
	}),
	'quotes.listMany': z.looseObject({
		quotes: z
			.looseObject({
				quote: z
					.array(
						z.looseObject({
							symbol: text.nullish(),
							description: text.nullish(),
							exch: text.nullish(),
							type: text.nullish(),
							last: count.nullish(),
							change: count.nullish(),
							volume: count.nullish(),
							open: count.nullish(),
							high: count.nullish(),
							low: count.nullish(),
							close: count.nullish(),
							bid: count.nullish(),
							ask: count.nullish(),
							change_percentage: count.nullish(),
							average_volume: count.nullish(),
							last_volume: count.nullish(),
							trade_date: count.nullish(),
							prevclose: count.nullish(),
							week_52_high: count.nullish(),
							week_52_low: count.nullish(),
							bidsize: count.nullish(),
							bidexch: text.nullish(),
							bid_date: count.nullish(),
							asksize: count.nullish(),
							askexch: text.nullish(),
							ask_date: count.nullish(),
							root_symbols: text.nullish(),
							lot_size: count.nullish(),
						}),
					)
					.nullish(),
			})
			.nullable(),
	}),
	'options.listChain': z.looseObject({
		options: z
			.looseObject({
				option: z
					.array(
						z.looseObject({
							symbol: text.nullish(),
							description: text.nullish(),
							exch: text.nullish(),
							type: text.nullish(),
							last: count.nullish(),
							change: count.nullish(),
							volume: count.nullish(),
							open: count.nullish(),
							high: count.nullish(),
							low: count.nullish(),
							close: count.nullish(),
							bid: count.nullish(),
							ask: count.nullish(),
							change_percentage: count.nullish(),
							average_volume: count.nullish(),
							last_volume: count.nullish(),
							trade_date: count.nullish(),
							prevclose: count.nullish(),
							week_52_high: count.nullish(),
							week_52_low: count.nullish(),
							bidsize: count.nullish(),
							bidexch: text.nullish(),
							bid_date: count.nullish(),
							asksize: count.nullish(),
							askexch: text.nullish(),
							ask_date: count.nullish(),
							open_interest: count.nullish(),
							contract_size: count.nullish(),
							expiration_date: text.nullish(),
							expiration_type: text.nullish(),
							option_type: text.nullish(),
							root_symbol: text.nullish(),
							underlying: text.nullish(),
							strike: count.nullish(),
							lot_size: count.nullish(),
							greeks: z
								.looseObject({
									delta: count.nullish(),
									gamma: count.nullish(),
									theta: count.nullish(),
									vega: count.nullish(),
									rho: count.nullish(),
									phi: count.nullish(),
									bid_iv: count.nullish(),
									mid_iv: count.nullish(),
									ask_iv: count.nullish(),
									smv_vol: count.nullish(),
									updated_at: text.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.nullable(),
	}),
	'options.listStrikes': z.looseObject({
		strikes: z.looseObject({ strike: z.array(count).nullish() }).nullable(),
	}),
	'options.listExpirations': z.looseObject({
		expirations: z
			.looseObject({
				expiration: z
					.array(
						z.looseObject({
							date: text.nullish(),
							contract_size: count.nullish(),
							expiration_type: text.nullish(),
							strikes: z
								.looseObject({ strike: z.array(count).nullish() })
								.nullish(),
						}),
					)
					.nullish(),
			})
			.nullable(),
	}),
	'options.lookupSymbols': z.looseObject({
		options: z
			.looseObject({
				option: z
					.array(
						z.looseObject({
							symbol: text.nullish(),
							rootsymbol: text.nullish(),
							strike: count.nullish(),
							date: text.nullish(),
							type: text.nullish(),
							description: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullable(),
	}),
	'prices.listHistory': z.looseObject({
		history: z
			.looseObject({
				day: z
					.array(
						z.looseObject({
							date: text.nullish(),
							open: count.nullish(),
							high: count.nullish(),
							low: count.nullish(),
							close: count.nullish(),
							volume: count.nullish(),
						}),
					)
					.nullish(),
				symbol: text.nullish(),
			})
			.nullable(),
	}),
	'prices.listTimeSales': z.looseObject({
		series: z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							time: text.nullish(),
							timestamp: count.nullish(),
							price: count.nullish(),
							open: count.nullish(),
							high: count.nullish(),
							low: count.nullish(),
							close: count.nullish(),
							volume: count.nullish(),
							vwap: count.nullish(),
						}),
					)
					.nullish(),
			})
			.nullable(),
	}),
	'securities.search': z.looseObject({
		securities: z
			.looseObject({
				security: z
					.array(
						z.looseObject({
							symbol: text.nullish(),
							exchange: text.nullish(),
							type: text.nullish(),
							description: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullable(),
	}),
	'securities.lookup': z.looseObject({
		securities: z
			.looseObject({
				security: z
					.array(
						z.looseObject({
							symbol: text.nullish(),
							exchange: text.nullish(),
							type: text.nullish(),
							description: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullable(),
	}),
	'securities.listEasyToBorrow': z.looseObject({
		securities: z
			.looseObject({
				security: z
					.array(
						z.looseObject({
							symbol: text.nullish(),
							exchange: text.nullish(),
							type: text.nullish(),
							description: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullable(),
	}),
	'market.getClock': z.looseObject({
		clock: z.looseObject({
			date: text.nullish(),
			description: text.nullish(),
			state: text.nullish(),
			timestamp: count.nullish(),
			next_state: text.nullish(),
			next_change: text.nullish(),
		}),
	}),
	'market.getCalendar': z.looseObject({
		calendar: z.looseObject({
			days: z
				.looseObject({
					day: z
						.array(
							z.looseObject({
								date: text.nullish(),
								status: text.nullish(),
								description: text.nullish(),
								premarket: z
									.looseObject({ start: text.nullish(), end: text.nullish() })
									.nullish(),
								open: z
									.looseObject({ start: text.nullish(), end: text.nullish() })
									.nullish(),
								postmarket: z
									.looseObject({ start: text.nullish(), end: text.nullish() })
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			month: count.nullish(),
			year: count.nullish(),
		}),
	}),
	'watchlists.list': z.looseObject({
		watchlists: z
			.looseObject({
				watchlist: z
					.array(
						z.looseObject({
							name: text.nullish(),
							id: text.nullish(),
							public_id: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullable(),
	}),
	'watchlists.create': z.looseObject({
		watchlist: z.looseObject({
			name: text.nullish(),
			id: text.nullish(),
			public_id: text.nullish(),
			items: z
				.looseObject({
					item: z
						.array(
							z.looseObject({ symbol: text.nullish(), id: text.nullish() }),
						)
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'watchlists.get': z.looseObject({
		watchlist: z.looseObject({
			name: text.nullish(),
			id: text.nullish(),
			public_id: text.nullish(),
			items: z
				.looseObject({
					item: z
						.array(
							z.looseObject({ symbol: text.nullish(), id: text.nullish() }),
						)
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'watchlists.update': z.looseObject({
		watchlist: z.looseObject({
			name: text.nullish(),
			id: text.nullish(),
			public_id: text.nullish(),
			items: z
				.looseObject({
					item: z
						.array(
							z.looseObject({ symbol: text.nullish(), id: text.nullish() }),
						)
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'watchlists.delete': z.looseObject({
		watchlists: z
			.looseObject({
				watchlist: z
					.array(
						z.looseObject({
							name: text.nullish(),
							id: text.nullish(),
							public_id: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullable(),
	}),
	'watchlists.addSymbols': z.looseObject({
		watchlist: z.looseObject({
			name: text.nullish(),
			id: text.nullish(),
			public_id: text.nullish(),
			items: z
				.looseObject({
					item: z
						.array(
							z.looseObject({ symbol: text.nullish(), id: text.nullish() }),
						)
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'watchlists.removeSymbol': z.looseObject({
		watchlist: z.looseObject({
			name: text.nullish(),
			id: text.nullish(),
			public_id: text.nullish(),
			items: z
				.looseObject({
					item: z
						.array(
							z.looseObject({ symbol: text.nullish(), id: text.nullish() }),
						)
						.nullish(),
				})
				.nullish(),
		}),
	}),
};
