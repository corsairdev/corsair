import { ApiError } from 'corsair/http';
import type { ZerodhaContext, ZerodhaEndpointInputs } from './index';
import {
	ZerodhaUnconfirmedError,
	zerodha,
	zerodhaEndpointMeta,
	zerodhaEndpointSchemas,
} from './index';
// Answers of Zerodha's own server (github.com/zerodha/kite-mcp-server) to these
// calls, run with the sample data that comes with it. Long lists are cut.
import recorded from './test-data/replies.json';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(),
}));

type Operation = keyof typeof zerodhaEndpointSchemas;
type Sent = { tool: string; args: Record<string, unknown> };
type Recorded = keyof typeof recorded;

const sent: Sent[] = [];
const headers: Headers[] = [];
let answer: (call: Sent) => Response;

/** As Kite sends it: one event in a stream. */
const stream = (message: object) =>
	new Response(
		`event: message\ndata: ${JSON.stringify({ jsonrpc: '2.0', id: 1, ...message })}\n\n`,
		{ headers: { 'content-type': 'text/event-stream' } },
	);
const reply = (name: Recorded) => stream({ result: recorded[name] });
const structured = (structuredContent: object) =>
	stream({ result: { content: [], structuredContent } });
const failure = (text: string) =>
	stream({ result: { isError: true, content: [{ type: 'text', text }] } });

const realFetch = globalThis.fetch;
beforeEach(() => {
	sent.length = 0;
	headers.length = 0;
	answer = ({ tool, args }) => reply(`${tool} ${args.mode}` as Recorded);
	globalThis.fetch = (async (url: string, init: RequestInit) => {
		// The real Request refuses what a mock would let pass.
		const request = new Request(url, init);
		expect(request.url).toBe('https://mcp.kite.trade/mcp');
		headers.push(request.headers);
		const { params } = (await request.json()) as {
			params: { name: string; arguments: Record<string, unknown> };
		};
		const call = { tool: params.name, args: params.arguments };
		sent.push(call);
		return answer(call);
	}) as typeof fetch;
});
afterAll(() => {
	globalThis.fetch = realFetch;
});

// Only the key is used: history is mocked.
const ctx = { key: 'token-1' } as unknown as ZerodhaContext;
const endpoints = zerodha().endpoints as unknown as Record<
	string,
	Record<string, (ctx: ZerodhaContext, input: object) => Promise<object>>
>;
async function run<K extends Operation>(
	operation: K,
	input: ZerodhaEndpointInputs[K],
) {
	const [group, name] = operation.split('.') as [string, string];
	const output = await endpoints[group]![name]!(ctx, input);
	return zerodhaEndpointSchemas[operation].output.parse(output) as Record<
		string,
		unknown
	>;
}
const changes = () =>
	sent.filter(({ tool, args }) => {
		const reading = ['get', 'list', 'quote', 'ltp', 'approval_status'];
		return tool !== 'market' && !reading.includes(String(args.mode));
	});

const order = {
	exchange: 'NSE',
	tradingsymbol: 'INFY',
	transaction_type: 'BUY',
	quantity: 1,
	product: 'CNC',
	order_type: 'LIMIT',
	price: 1500,
} as const;
// The sample price is 1074.35, and the sample quote has 1412.95.
const gtt = {
	exchange: 'NSE',
	tradingsymbol: 'INFY',
	transaction_type: 'SELL',
	product: 'CNC',
} as const;
const leg = (trigger_value: number) => ({
	trigger_value,
	limit_price: trigger_value - 1,
	quantity: 1,
});
const alert = {
	name: 'Infosys',
	lhs_exchange: 'NSE',
	lhs_tradingsymbol: 'INFY',
	operator: '>=',
} as const;
const uuid = '550e8400-e29b-41d4-a716-446655440000';

describe('reads', () => {
	const order_id = '171229000724687';
	const instruments = ['NSE:INFY'];
	it.each<[Operation, object, string, object]>([
		['account.profile', {}, 'portfolio', { mode: 'profile' }],
		['account.margins', {}, 'portfolio', { mode: 'margins' }],
		['account.session', {}, 'session', { mode: 'status' }],
		[
			'portfolio.holdings',
			{ limit: 5 },
			'portfolio',
			{ mode: 'holdings', type: 'full', limit: 5 },
		],
		[
			'portfolio.holdings',
			{ compact: true },
			'portfolio',
			{ mode: 'holdings', type: 'compact' },
		],
		[
			'portfolio.positions',
			{ from: 2 },
			'portfolio',
			{ mode: 'positions', from: 2 },
		],
		['portfolio.mutualFunds', {}, 'mutual_funds', { mode: 'holdings' }],
		['orders.list', {}, 'orders', { mode: 'list' }],
		['orders.history', { order_id }, 'orders', { mode: 'history', order_id }],
		['orders.trades', { order_id }, 'orders', { mode: 'trades', order_id }],
		['orders.allTrades', {}, 'orders', { mode: 'all_trades' }],
		['orders.permissions', {}, 'orders', { mode: 'permissions' }],
		['gtt.list', {}, 'gtt', { mode: 'list' }],
		['alerts.list', { type: 'ato' }, 'alerts', { mode: 'get', type: 'ato' }],
		['market.quote', { instruments }, 'market', { mode: 'quote', instruments }],
		[
			'market.lastPrice',
			{ instruments },
			'market',
			{ mode: 'ltp', instruments },
		],
		['market.ohlc', { instruments }, 'market', { mode: 'ohlc', instruments }],
		[
			'market.historical',
			{
				instrument_token: 408065,
				interval: 'day',
				from_date: '2026-12-01',
				to_date: '2026-12-31',
			},
			'market',
			{
				mode: 'historical',
				instrument_token: 408065,
				interval: 'day',
				from_date: '2026-12-01',
				to_date: '2026-12-31',
			},
		],
		[
			'market.search',
			{ query: 'INFY', full: true },
			'market',
			{ mode: 'search', verbosity: 'full', query: 'INFY' },
		],
		[
			'market.optionChain',
			{ underlying: 'NIFTY' },
			'market',
			{ mode: 'option_chain', underlying: 'NIFTY' },
		],
	])('%s %j', async (operation, input, tool, args) => {
		await run(operation, input as never);
		expect(sent).toEqual([{ tool, args }]);
		expect(headers[0]!.get('authorization')).toBe('Bearer token-1');
		expect(headers[0]!.get('mcp-protocol-version')).toBe('2026-07-28');
	});

	it('reads the summary of holdings', async () => {
		answer = () => reply('portfolio summary');
		await expect(run('portfolio.holdingsSummary', {})).resolves.toHaveProperty(
			'current_value',
		);
	});

	it('reads one alert with its history', async () => {
		answer = () => reply('alerts one');
		const one = await run('alerts.get', { uuid, history: true });
		expect(one.history).toEqual(expect.any(Array));
		expect(sent[0]!.args).toEqual({
			mode: 'get',
			uuids: [uuid],
			history: true,
		});
	});

	it('keeps the session ID to itself', async () => {
		expect(recorded['session status'].structuredContent).toHaveProperty(
			'session_id',
		);
		expect(await run('account.session', {})).not.toHaveProperty('session_id');
	});

	it('takes an empty list that Kite writes as null, and not a reply without one', async () => {
		answer = () => structured({ data: null });
		await expect(run('orders.history', { order_id: '1' })).resolves.toEqual({
			data: [],
		});
		answer = () => structured({});
		await expect(run('orders.list', {})).rejects.toMatchObject({ status: 502 });
	});

	it('does not refuse a row with fields in another form', async () => {
		answer = () => structured({ data: [{ quantity: '1', new_field: {} }] });
		const [group, name] = ['portfolio', 'holdings'];
		await expect(endpoints[group]![name]!(ctx, {})).resolves.toEqual({
			data: [{ quantity: '1', new_field: {} }],
		});
	});
});

describe('orders', () => {
	beforeEach(() => {
		answer = () => reply('orders approval_required');
	});

	it('says that nothing was sent while the owner has not approved', async () => {
		await expect(run('orders.place', order)).resolves.toMatchObject({
			submitted: false,
			status: 'approval_required',
			approval_url: 'https://mcp.kite.trade/order-approvals/a1b2c3',
			message: expect.stringContaining('Nothing was sent yet'),
		});
		expect(sent).toEqual([
			{ tool: 'orders', args: { mode: 'place', variety: 'regular', ...order } },
		]);
	});

	it('gives the order ID once Kite took it', async () => {
		answer = () => reply('orders submitted');
		await expect(
			run('orders.approvalStatus', { approval_id: 'a1b2c3' }),
		).resolves.toMatchObject({
			submitted: true,
			status: 'submitted',
			order_id: '151220000000000',
		});
		answer = () => structured({ order_id: '7' });
		await expect(run('orders.place', order)).resolves.toMatchObject({
			submitted: true,
			order_id: '7',
		});
	});

	it.each([
		'declined',
		'expired',
		'approved_for_later',
		'failed',
		'submitting',
	])('does not call %s submitted', async (status) => {
		answer = () => structured({ status, result: null });
		await expect(
			run('orders.approvalStatus', { approval_id: 'a1b2c3' }),
		).resolves.toMatchObject({ submitted: false, status });
	});

	it('asks for a price limit on market orders, unless told otherwise', async () => {
		const { price: _, ...rest } = order;
		await run('orders.place', { ...rest, order_type: 'MARKET' });
		await run('orders.place', {
			...rest,
			order_type: 'SL-M',
			trigger_price: 1400,
			market_protection: 3,
		});
		expect(sent.map(({ args }) => args.market_protection)).toEqual([-1, 3]);
	});

	it('sends a change and a cancellation with the variety', async () => {
		const order_id = '171229000724687';
		await run('orders.modify', { order_id, order_type: 'LIMIT', price: 1400 });
		await run('orders.cancel', { order_id, variety: 'amo' });
		expect(sent.map(({ args }) => args)).toEqual([
			{
				mode: 'modify',
				variety: 'regular',
				order_id,
				order_type: 'LIMIT',
				price: 1400,
			},
			{ mode: 'cancel', variety: 'amo', order_id },
		]);
	});

	it.each<[string, object]>([
		['a limit order without a price', { price: undefined }],
		['a market order with a price', { order_type: 'MARKET' }],
		['a stop-loss without a trigger', { order_type: 'SL' }],
		['a trigger on a limit order', { trigger_price: 1400 }],
		['a misspelt field', { triggerPrice: 1400 }],
		['half a share', { quantity: 0.5 }],
		['no shares', { quantity: 0 }],
		['a price of 0', { price: 0 }],
		['TTL without minutes', { validity: 'TTL' }],
		['minutes without TTL', { validity_ttl: 5 }],
		['an iceberg without legs', { variety: 'iceberg' }],
		[
			'an iceberg without the size of a leg',
			{ variety: 'iceberg', iceberg_legs: 2 },
		],
		['legs on a regular order', { iceberg_legs: 2 }],
		['a leg size on a regular order', { iceberg_quantity: 1 }],
		['protection on a limit order', { market_protection: 3 }],
		[
			'protection of -2',
			{ order_type: 'MARKET', price: undefined, market_protection: -2 },
		],
		['a label with spaces', { tag: 'my tag' }],
	])('refuses %s and sends nothing', async (_, change) => {
		await expect(
			run('orders.place', { ...order, ...change } as never),
		).rejects.toThrow();
		expect(sent).toEqual([]);
	});

	it('takes a whole iceberg, and a disclosed quantity of 0', async () => {
		const iceberg = {
			variety: 'iceberg',
			iceberg_legs: 2,
			iceberg_quantity: 1,
			disclosed_quantity: 0,
		} as const;
		await run('orders.place', { ...order, quantity: 2, ...iceberg });
		await run('orders.modify', {
			order_id: '1',
			order_type: 'LIMIT',
			disclosed_quantity: 0,
		});
		expect(sent[0]!.args).toMatchObject(iceberg);
		expect(sent[1]!.args).toMatchObject({ disclosed_quantity: 0 });
	});

	it('refuses an order ID that is a path', async () => {
		await expect(run('orders.cancel', { order_id: '../1' })).rejects.toThrow();
		expect(sent).toEqual([]);
	});
});

describe('GTT triggers', () => {
	beforeEach(() => {
		answer = ({ tool }) =>
			tool === 'market' ? reply('market ltp') : reply('gtt place');
	});
	const trigger_id = recorded['gtt place'].structuredContent.trigger_id;

	it('takes the current price from Kite', async () => {
		await run('gtt.place', { ...gtt, ...leg(900) });
		await run('gtt.placeTwoLeg', { ...gtt, upper: leg(1200), lower: leg(900) });
		expect(changes().map(({ args }) => args)).toEqual([
			{
				mode: 'place',
				...gtt,
				...leg(900),
				trigger_type: 'single',
				last_price: 1074.35,
			},
			{
				mode: 'place',
				...gtt,
				trigger_type: 'two-leg',
				last_price: 1074.35,
				upper_trigger_value: 1200,
				upper_limit_price: 1199,
				upper_quantity: 1,
				lower_trigger_value: 900,
				lower_limit_price: 899,
				lower_quantity: 1,
			},
		]);
	});

	it('does not let the caller give the price', async () => {
		await expect(
			run('gtt.place', { ...gtt, ...leg(900), last_price: 1 } as never),
		).rejects.toThrow();
		expect(sent).toEqual([]);
	});

	it.each([
		['both above', 1200, 1100],
		['both below', 1000, 900],
		['the wrong way round', 900, 1200],
		['at the price', 1074.35, 900],
	])('refuses two legs %s', async (_, upper, lower) => {
		await expect(
			run('gtt.placeTwoLeg', { ...gtt, upper: leg(upper), lower: leg(lower) }),
		).rejects.toMatchObject({ status: 400 });
		expect(changes()).toEqual([]);
	});

	it('refuses a trigger at the current price', async () => {
		await expect(
			run('gtt.place', { ...gtt, ...leg(1074.35) }),
		).rejects.toMatchObject({ status: 400 });
		expect(changes()).toEqual([]);
	});

	it('sends nothing when the price is unknown', async () => {
		answer = () => reply('market missing');
		await expect(
			run('gtt.place', { ...gtt, ...leg(900) }),
		).rejects.toMatchObject({ status: 400 });
		// A server fault before the change is no reason to use up an approval.
		answer = () => new Response('', { status: 500 });
		await expect(
			run('gtt.place', { ...gtt, ...leg(900) }),
		).rejects.toMatchObject({
			status: 424,
			message: expect.stringContaining('Nothing was done'),
		});
		expect(changes()).toEqual([]);
	});

	it('changes and deletes the trigger it was asked to', async () => {
		await run('gtt.modify', { trigger_id, ...gtt, ...leg(900) });
		await run('gtt.modifyTwoLeg', {
			trigger_id,
			...gtt,
			upper: leg(1200),
			lower: leg(900),
		});
		await run('gtt.delete', { trigger_id });
		expect(changes().map(({ args }) => [args.mode, args.trigger_id])).toEqual([
			['modify', trigger_id],
			['modify', trigger_id],
			['delete', trigger_id],
		]);
		// Another ID in the answer proves nothing about this trigger.
		await expect(
			run('gtt.delete', { trigger_id: trigger_id + 1 }),
		).rejects.toBeInstanceOf(ZerodhaUnconfirmedError);
	});
});

describe('alerts', () => {
	const saved = (type: string) => ({ alert: { uuid, type } });
	const orders = [order];
	let stored: string;
	beforeEach(() => {
		stored = 'simple';
		answer = ({ tool, args }) => {
			if (tool === 'market') return reply('market quote');
			if (args.mode === 'get') return structured(saved(stored));
			return args.mode === 'delete'
				? reply('alerts delete')
				: structured(saved(String(args.alert_type)));
		};
	});

	it('creates one that only notifies', async () => {
		answer = () => reply('alerts create');
		await run('alerts.create', { ...alert, rhs_constant: 1400 });
		expect(sent).toEqual([
			{
				tool: 'alerts',
				args: {
					mode: 'create',
					alert_type: 'simple',
					...alert,
					lhs_attribute: 'LastTradedPrice',
					rhs_type: 'constant',
					rhs_constant: 1400,
				},
			},
		]);
	});

	it('compares with another instrument', async () => {
		await run('alerts.create', {
			...alert,
			rhs_exchange: 'BSE',
			rhs_tradingsymbol: 'INFY',
		});
		expect(sent[0]!.args).toMatchObject({
			rhs_type: 'instrument',
			rhs_exchange: 'BSE',
			rhs_tradingsymbol: 'INFY',
			rhs_attribute: 'LastTradedPrice',
		});
	});

	it.each([
		{},
		{ rhs_constant: 1, rhs_exchange: 'BSE', rhs_tradingsymbol: 'INFY' },
		{ rhs_constant: 1, rhs_attribute: 'OpenPrice' as const },
		{ rhs_exchange: 'BSE' },
	])('refuses a condition with the right side %j', async (right) => {
		await expect(
			run('alerts.create', { ...alert, ...right }),
		).rejects.toThrow();
		expect(sent).toEqual([]);
	});

	it('saves orders while the condition is not true', async () => {
		await run('alerts.createWithOrders', {
			...alert,
			rhs_constant: 1500,
			orders: [order, { ...order, order_type: 'MARKET', price: undefined }],
		});
		const [{ args }] = changes() as [Sent];
		expect(args).toMatchObject({ mode: 'create', alert_type: 'ato' });
		expect(JSON.parse(String(args.basket))).toMatchObject({
			type: 'alert',
			items: [
				{
					tradingsymbol: 'INFY',
					exchange: 'NSE',
					weight: 10_000,
					params: {
						transaction_type: 'BUY',
						quantity: 1,
						price: 1500,
						market_protection: 0,
					},
				},
				{ weight: 20_000, params: { price: 0, market_protection: -1 } },
			],
		});
	});

	it.each(['alerts.createWithOrders', 'alerts.modifyWithOrders'] as const)(
		'%s sends nothing when the orders would go out at once',
		async (operation) => {
			const input = { ...alert, rhs_constant: 1400, orders, uuid };
			const { uuid: _, ...create } = input;
			await expect(
				run(
					operation,
					(operation === 'alerts.createWithOrders' ? create : input) as never,
				),
			).rejects.toMatchObject({
				status: 400,
				message: expect.stringContaining('already true'),
			});
			expect(changes()).toEqual([]);
		},
	);

	it('sends nothing when the condition cannot be checked', async () => {
		await expect(
			run('alerts.createWithOrders', {
				...alert,
				lhs_exchange: 'INDICES',
				lhs_tradingsymbol: 'NIFTY 50',
				lhs_attribute: 'VolumeTraded',
				rhs_constant: 1,
				orders,
			}),
		).rejects.toMatchObject({ status: 400 });
		expect(sent[0]!.args.instruments).toEqual(['NSE:NIFTY 50', 'BSE:NIFTY 50']);
		expect(changes()).toEqual([]);
	});

	it.each<[string, object]>([
		['NRML on NSE', { product: 'NRML' }],
		['CNC on NFO', { exchange: 'NFO' }],
		[
			'TTL on BFO',
			{ exchange: 'BFO', product: 'NRML', validity: 'TTL', validity_ttl: 5 },
		],
		['an unknown field', { stoploss: 5 }],
	])('refuses an order with %s', async (_, change) => {
		await expect(
			run('alerts.createWithOrders', {
				...alert,
				rhs_constant: 1500,
				orders: [{ ...order, ...change }],
			} as never),
		).rejects.toThrow();
		expect(sent).toEqual([]);
	});

	it('does not drop the orders of an alert by changing it', async () => {
		await run('alerts.modify', { ...alert, rhs_constant: 1500, uuid });
		expect(changes()).toHaveLength(1);
		stored = 'ato';
		await expect(
			run('alerts.modify', { ...alert, rhs_constant: 1500, uuid }),
		).rejects.toMatchObject({
			status: 400,
			message: expect.stringContaining('alerts.modifyWithOrders'),
		});
		expect(changes()).toHaveLength(1);
	});

	it('deletes', async () => {
		await run('alerts.delete', { uuids: [uuid] });
		expect(sent[0]!.args).toEqual({ mode: 'delete', uuids: [uuid] });
	});
});

describe('when it fails', () => {
	it('asks for a new sign-in after Kite ended it', async () => {
		answer = () => reply('signed out');
		const ended = { status: 401, message: expect.stringContaining('Connect') };
		await expect(run('portfolio.holdings', {})).rejects.toMatchObject(ended);
		await expect(run('orders.place', order)).rejects.toMatchObject(ended);
		answer = () => new Response('invalid token\n', { status: 401 });
		await expect(run('orders.place', order)).rejects.toMatchObject(ended);
	});

	it.each<[string, () => Response]>([
		['a server fault', () => new Response('', { status: 502 })],
		['an unreadable answer', () => new Response('<html>')],
		['an answer without an outcome', () => structured({ status: 'odd' })],
		[
			'a protocol error',
			() => stream({ error: { code: -32603, message: 'x' } }),
		],
		[
			"Kite's refusal",
			() => failure('Kite API failed to place order: Insufficient funds.'),
		],
		[
			'a dropped connection',
			() => {
				throw new TypeError('fetch failed');
			},
		],
	])('sends an order once after %s, and says where to look', async (_, how) => {
		answer = how;
		const error = await run('orders.place', order).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ZerodhaUnconfirmedError);
		// A status would say that it may be sent again, or that nothing ran.
		expect(error).not.toHaveProperty('status');
		expect((error as Error).message).toContain('Check orders.list');
		expect(sent).toHaveLength(1);
	});

	it("passes on Kite's reason, without addresses", async () => {
		answer = () =>
			failure(
				'Kite API failed to place order: Insufficient funds. See https://api.kite.trade/orders?x=1',
			);
		const error = (await run('orders.place', order).catch(
			(e: unknown) => e,
		)) as ZerodhaUnconfirmedError;
		expect(error.message).toContain('Insufficient funds');
		expect(error.message).not.toContain('http');
		expect(error.message.length).toBeLessThan(200);
		expect(error.body.error.message).toBe(error.message);
	});

	it.each([
		"parameter 'quantity': must be an integer in the supported range",
		'Trade approval failed [busy]: Too many order approvals. Finish an existing request before starting another; no transaction was executed.',
	])('gives the approval back when nothing was sent: %s', async (text) => {
		answer = () => failure(text);
		await expect(run('orders.place', order)).rejects.toMatchObject({
			status: 400,
		});
	});

	it('never shows the order or the token in an error', async () => {
		for (const status of [400, 404, 500]) {
			answer = () => new Response('{}', { status });
			const error = await run('orders.place', order).catch((e: unknown) => e);
			const shown = JSON.stringify(error, Object.getOwnPropertyNames(error));
			expect(shown).not.toMatch(/token-1|INFY/);
		}
	});

	it('says that an instrument is unknown', async () => {
		answer = () => reply('market missing');
		const error = await run('market.lastPrice', {
			instruments: ['NSE:NOPE'],
		}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({
			status: 400,
			message: expect.stringMatching(/^No market data found/),
		});
	});
});

describe("an answer that lacks what it's about", () => {
	const at = { ...gtt, ...leg(900) };
	const twoLeg = { ...gtt, upper: leg(1200), lower: leg(900) };
	const withOrders = { ...alert, rhs_constant: 1500, orders: [order] };
	const instruments = ['NSE:INFY'];
	const inputs: { [K in Operation]: ZerodhaEndpointInputs[K] } = {
		'account.profile': {},
		'account.margins': {},
		'account.session': {},
		'portfolio.holdings': {},
		'portfolio.holdingsSummary': {},
		'portfolio.positions': {},
		'portfolio.mutualFunds': {},
		'orders.list': {},
		'orders.history': { order_id: '1' },
		'orders.trades': { order_id: '1' },
		'orders.allTrades': {},
		'orders.place': order,
		'orders.modify': { order_id: '1', order_type: 'LIMIT', price: 1 },
		'orders.cancel': { order_id: '1' },
		'orders.approvalStatus': { approval_id: 'a1b2c3' },
		'orders.permissions': {},
		'gtt.list': {},
		'gtt.place': at,
		'gtt.placeTwoLeg': twoLeg,
		'gtt.modify': { trigger_id: 1, ...at },
		'gtt.modifyTwoLeg': { trigger_id: 1, ...twoLeg },
		'gtt.delete': { trigger_id: 1 },
		'alerts.list': {},
		'alerts.get': { uuid },
		'alerts.create': { ...alert, rhs_constant: 1500 },
		'alerts.createWithOrders': withOrders,
		'alerts.modify': { ...alert, rhs_constant: 1500, uuid },
		'alerts.modifyWithOrders': { ...withOrders, uuid },
		'alerts.delete': { uuids: [uuid] },
		'market.quote': { instruments },
		'market.lastPrice': { instruments },
		'market.ohlc': { instruments },
		'market.historical': {
			instrument_token: 408065,
			interval: 'day',
			from_date: '2026-12-01',
			to_date: '2026-12-31',
		},
		'market.search': { query: 'INFY' },
		'market.optionChain': { underlying: 'NIFTY' },
	};

	it.each(Object.keys(inputs) as Operation[])('%s', async (operation) => {
		const reading = zerodhaEndpointMeta[operation].riskLevel === 'read';
		// What a change reads first is there. Only its own answer is empty.
		answer = ({ tool, args }) => {
			if (!reading && tool === 'market')
				return reply(`market ${args.mode}` as Recorded);
			if (!reading && args.mode === 'get')
				return structured({ alert: { uuid, type: 'simple' } });
			return structured({});
		};
		const error = await run(operation, inputs[operation]).catch(
			(e: unknown) => e,
		);
		if (reading)
			expect(error).toMatchObject({
				status: 502,
				message: expect.stringMatching(/^Kite's answer had no [a-z_]+\.$/),
			});
		else {
			expect(error).toBeInstanceOf(ZerodhaUnconfirmedError);
			expect(changes()).toHaveLength(1);
		}
	});

	it('names the part inside an answer, and not what Kite sent', async () => {
		answer = () => structured({ data: { underlying_name: 'NIFTY' } });
		await expect(
			run('market.optionChain', { underlying: 'NIFTY' }),
		).rejects.toMatchObject({ message: "Kite's answer had no data.strikes." });
	});

	it('keeps a quote with a field in another form', async () => {
		const data = { 'NSE:INFY': { last_price: '1', ohlc: { open: '1' } } };
		answer = () => structured({ data });
		const quote = endpoints.market!.quote!;
		await expect(quote(ctx, { instruments })).resolves.toEqual({ data });
	});
});

describe('what an approval is asked for', () => {
	it('marks everything that can move money, and only that', () => {
		const destructive = Object.entries(zerodhaEndpointMeta)
			.filter(([, { riskLevel }]) => riskLevel === 'destructive')
			.map(([name]) => name);
		expect(destructive).toEqual([
			'orders.place',
			'orders.modify',
			'orders.cancel',
			'gtt.place',
			'gtt.placeTwoLeg',
			'gtt.modify',
			'gtt.modifyTwoLeg',
			'gtt.delete',
			'alerts.createWithOrders',
			'alerts.modifyWithOrders',
			'alerts.delete',
		]);
	});

	it('parses an input that was parsed already', () => {
		const { input } = zerodhaEndpointSchemas['orders.place'];
		expect(input.parse(input.parse(order))).toEqual(order);
	});
});
