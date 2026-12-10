// Literal wire tests for Alpaca (rule 1, Y13): method, URL, headers and body
// written out by hand from the Trading API and Market Data API references
// (docs.alpaca.markets/us/reference), answers from the specs' examples and
// error schemas (`Error`: { code, message }).
import type { ApiError } from 'corsair/http';
import { retryAfterHeaderMs } from './client';
import { createAlpacaOperation } from './endpoints';
import { alpacaEndpointMeta } from './endpoints/catalog';
import type { AlpacaLandedWrite } from './endpoints/operation-types';
import type { AlpacaContext } from './index';
import { alpaca } from './index';

const KEY_ID = 'PKMOCKKEYID0001';
const SECRET = 'mock-alpaca-secret-key';

function context(
	options: {
		tenantId?: string;
		environment?: 'paper' | 'live';
		stored?: string | null;
	} = {},
): AlpacaContext {
	return {
		key: `${KEY_ID}:${SECRET}`,
		tenantId: options.tenantId,
		options: options.environment ? { environment: options.environment } : {},
		keys: { get_environment: async () => options.stored ?? null },
		db: {},
		$getAccountId: async () => '',
	} as unknown as AlpacaContext;
}

type Sent = { url: string; init: RequestInit };

/** Queues answers on top of jest-setup.ts's reject-by-default fetch; returns what was sent. */
function reply(
	...answers: {
		status?: number;
		body?: unknown;
		headers?: Record<string, string>;
	}[]
): Sent[] {
	const sent: Sent[] = [];
	const spy = jest.mocked(globalThis.fetch);
	for (const answer of answers) {
		spy.mockImplementationOnce(async (input, init) => {
			sent.push({ url: String(input), init: init ?? {} });
			return new Response(
				answer.body === undefined ? null : JSON.stringify(answer.body),
				{
					status: answer.status ?? 200,
					headers: { 'content-type': 'application/json', ...answer.headers },
				},
			);
		});
	}
	return sent;
}

const header = (sent: Sent | undefined, name: string) =>
	(sent?.init.headers as Record<string, string> | undefined)?.[name];

/** A write's documented answer; fails when it came back as the landed-write fallback (Y90). */
function documented<T>(result: T | AlpacaLandedWrite): T {
	if (
		typeof result === 'object' &&
		result !== null &&
		('schemaMismatch' in result || ('success' in result && 'status' in result))
	) {
		throw new Error(
			`expected the documented answer, got ${JSON.stringify(result)}`,
		);
	}
	return result as T;
}

const ORDER = {
	id: '61e69015-8549-4bfd-b9c3-01e75843f47d',
	client_order_id: 'eb9e2aaa-f71a-4f51-b5b4-52a6c565dad4',
	symbol: 'AAPL',
	qty: '2',
	side: 'buy',
	type: 'limit',
	time_in_force: 'day',
	limit_price: '150',
	status: 'accepted',
};

describe('wire', () => {
	it('places an order on the paper host with the key headers and the documented body', async () => {
		const sent = reply({ body: ORDER });
		const result = await createAlpacaOperation('orders.create')(context(), {
			symbol: 'AAPL',
			qty: '2',
			side: 'buy',
			type: 'limit',
			time_in_force: 'day',
			limit_price: '150',
		});
		expect(sent[0]?.url).toBe('https://paper-api.alpaca.markets/v2/orders');
		expect(sent[0]?.init.method).toBe('POST');
		expect(header(sent[0], 'APCA-API-KEY-ID')).toBe(KEY_ID);
		expect(header(sent[0], 'APCA-API-SECRET-KEY')).toBe(SECRET);
		expect(JSON.parse(String(sent[0]?.init.body))).toEqual({
			symbol: 'AAPL',
			qty: '2',
			side: 'buy',
			type: 'limit',
			time_in_force: 'day',
			limit_price: '150',
		});
		expect(documented(result).id).toBe(ORDER.id);
	});

	it('uses the live host for an account stored as live, and the option for the default tenant', async () => {
		const sent = reply({ body: [] }, { body: [] }, { body: [] });
		await createAlpacaOperation('positions.list')(
			context({ tenantId: 'acme', stored: 'live' }),
			{},
		);
		await createAlpacaOperation('positions.list')(
			context({ environment: 'live' }),
			{},
		);
		// A named tenant's option is ignored; unset means paper.
		await createAlpacaOperation('positions.list')(
			context({ tenantId: 'acme', environment: 'live' }),
			{},
		);
		expect(sent.map((entry) => entry.url)).toEqual([
			'https://api.alpaca.markets/v2/positions',
			'https://api.alpaca.markets/v2/positions',
			'https://paper-api.alpaca.markets/v2/positions',
		]);
	});

	it('reads market data from data.alpaca.markets whatever the environment', async () => {
		const sent = reply({
			body: {
				quotes: {
					AAPL: { ap: 150.1, as: 1, bp: 150, bs: 2, t: '2026-12-09T20:59:59Z' },
				},
			},
		});
		await createAlpacaOperation('stocks.latestQuotes')(
			context({ environment: 'live' }),
			{
				symbols: 'AAPL,MSFT',
				feed: 'iex',
			},
		);
		expect(sent[0]?.url).toBe(
			'https://data.alpaca.markets/v2/stocks/quotes/latest?symbols=AAPL%2CMSFT&feed=iex',
		);
		expect(header(sent[0], 'APCA-API-KEY-ID')).toBe(KEY_ID);
	});

	it('sends Idempotency-Key as a header, not in the body', async () => {
		const sent = reply({
			body: { id: 'loc_1', symbol: 'GME', qty: 100, status: 'pending' },
		});
		await createAlpacaOperation('locates.create')(
			context({ environment: 'live' }),
			{
				idempotency_key: 'locate-2026-12-10-gme',
				symbol: 'GME',
				qty: 100,
			} as never,
		);
		expect(sent[0]?.url).toBe('https://api.alpaca.markets/v1/locates');
		expect(header(sent[0], 'Idempotency-Key')).toBe('locate-2026-12-10-gme');
		expect(JSON.parse(String(sent[0]?.init.body))).toEqual({
			symbol: 'GME',
			qty: 100,
		});
	});

	it('renames a watchlist by name: the query picks it, new_name goes out as the body name (Y99)', async () => {
		const sent = reply({
			body: { id: '3174d6df-7726-44b4-a5bd-7fda5ae6e009', name: 'Big tech' },
		});
		await createAlpacaOperation('watchlists.updateByName')(context(), {
			name: 'Tech stocks',
			new_name: 'Big tech',
			symbols: ['AAPL', 'MSFT'],
		});
		expect(sent[0]?.init.method).toBe('PUT');
		expect(sent[0]?.url).toBe(
			'https://paper-api.alpaca.markets/v2/watchlists:by_name?name=Tech%20stocks',
		);
		expect(JSON.parse(String(sent[0]?.init.body))).toEqual({
			name: 'Big tech',
			symbols: ['AAPL', 'MSFT'],
		});
	});

	it('answers close-all with one result per position (HTTP 207)', async () => {
		const sent = reply({
			status: 207,
			body: [
				{ symbol: 'AAPL', status: 200, body: ORDER },
				{
					symbol: 'TSLA',
					status: 403,
					body: {
						code: 40310000,
						message: 'insufficient qty available for order',
					},
				},
			],
		});
		const result = await createAlpacaOperation('positions.closeAll')(
			context(),
			{
				cancel_orders: true,
			},
		);
		expect(sent[0]?.init.method).toBe('DELETE');
		expect(sent[0]?.url).toBe(
			'https://paper-api.alpaca.markets/v2/positions?cancel_orders=true',
		);
		expect(Array.isArray(documented(result))).toBe(true);
	});

	it('returns a company logo as a file', async () => {
		const png = Uint8Array.from([
			0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
		]);
		jest.mocked(globalThis.fetch).mockImplementationOnce(
			async () =>
				new Response(png, {
					status: 200,
					headers: { 'content-type': 'image/png' },
				}),
		);
		const file = await createAlpacaOperation('logos.get')(context(), {
			symbol: 'AAPL',
		});
		expect(file).toMatchObject({ contentType: 'image/png', byteLength: 8 });
	});
});

describe('errors (Y10, Y49, Y51, Y91)', () => {
	it("keeps Alpaca's reason and code, and the symbol and amounts the order quoted", async () => {
		reply({
			status: 403,
			body: {
				code: 40310000,
				message:
					'insufficient qty available for order (requested: 150, available: 20)',
			},
		});
		const error = (await createAlpacaOperation('orders.create')(context(), {
			symbol: 'AAPL',
			qty: '150',
			side: 'sell',
			type: 'market',
			time_in_force: 'day',
			client_order_id: 'rebalance-acme-2026-12-10',
		}).catch((caught) => caught)) as ApiError;
		expect(error.status).toBe(403);
		expect(error.message).toBe(
			'Alpaca 403: insufficient qty available for order (requested: 150, available: 20) (40310000)',
		);
		expect(JSON.stringify(error)).not.toContain(SECRET);
	});

	it('scrubs the client order id it sent, and survives an empty string (Y91)', async () => {
		reply({
			status: 422,
			body: {
				code: 42210000,
				message: 'client_order_id rebalance-acme-2026-12-10 must be unique',
			},
		});
		const error = (await createAlpacaOperation('orders.create')(context(), {
			symbol: 'AAPL',
			qty: '1',
			side: 'buy',
			type: 'market',
			time_in_force: 'day',
			client_order_id: 'rebalance-acme-2026-12-10',
		}).catch((caught) => caught)) as ApiError;
		expect(error.message).toBe(
			'Alpaca 422: client_order_id [REDACTED] must be unique (42210000)',
		);
		reply({
			status: 422,
			body: { code: 42210000, message: 'invalid client_order_id' },
		});
		const empty = (await createAlpacaOperation('orders.create')(context(), {
			symbol: 'AAPL',
			qty: '1',
			side: 'buy',
			type: 'market',
			time_in_force: 'day',
			client_order_id: '',
		}).catch((caught) => caught)) as ApiError;
		expect(empty.message).toBe(
			'Alpaca 422: invalid client_order_id (42210000)',
		);
	});

	it('reads a travel rule error body (error_code)', async () => {
		reply({
			status: 422,
			body: {
				error_code: 'BENEFICIARY_NAME_REQUIRED',
				message: "Please provide the beneficiary's name.",
			},
		});
		await expect(
			createAlpacaOperation('whitelistedAddresses.updateTravelRule')(
				context(),
				{
					whitelisted_address_id: 'c5bd4b4e-8f0a-4c1a-9d3e-1f2a3b4c5d6e',
					travel_rule_info: {
						beneficiary_is_self_hosted: true,
						beneficiary_given_name: 'Jane',
					},
				} as never,
			),
		).rejects.toThrow(
			"Alpaca 422: Please provide the beneficiary's name. (BENEFICIARY_NAME_REQUIRED)",
		);
	});

	it('refuses an unknown key and an invalid side before any request (Y36, Y47)', async () => {
		await expect(
			createAlpacaOperation('orders.create')(context(), {
				symbol: 'AAPL',
				qty: '1',
				side: 'buy',
				type: 'market',
				time_in_force: 'day',
				quantity: '1',
			} as never),
		).rejects.toThrow(/unknown field quantity; this operation takes /);
		await expect(
			createAlpacaOperation('orders.create')(context(), {
				symbol: 'AAPL',
				qty: '1',
				side: 'hold',
				type: 'market',
				time_in_force: 'day',
			} as never),
		).rejects.toThrow(/side: Invalid option: expected one of "buy"\|"sell"/);
	});
});

describe('retries (Y61, Y64, Y67, Y72)', () => {
	it('waits for X-RateLimit-Reset on a 429 read, and never replays a 503 order', async () => {
		jest.spyOn(Date, 'now').mockReturnValue(1_796_875_000_000);
		const sent = reply(
			{
				status: 429,
				body: { message: 'too many requests.' },
				headers: { 'x-ratelimit-reset': '1796875000' },
			},
			{ body: { id: 'acct', status: 'ACTIVE' } },
		);
		await createAlpacaOperation('account.get')(context(), {});
		expect(sent).toHaveLength(2);
		const once = reply({
			status: 503,
			body: { message: 'service unavailable' },
			headers: { 'retry-after': '0' },
		});
		await expect(
			createAlpacaOperation('orders.create')(context(), {
				symbol: 'AAPL',
				qty: '1',
				side: 'buy',
				type: 'market',
				time_in_force: 'day',
			}),
		).rejects.toMatchObject({ status: 503 });
		expect(once).toHaveLength(1);
		expect(retryAfterHeaderMs('1796875030')).toBe(30_000);
	});
});

describe('landed writes (Y90)', () => {
	it('reports a 2xx order whose body is not the documented shape as done', async () => {
		reply({ body: 'accepted' });
		const result = await createAlpacaOperation('orders.create')(context(), {
			symbol: 'AAPL',
			qty: '1',
			side: 'buy',
			type: 'market',
			time_in_force: 'day',
		});
		expect(result).toEqual({ success: true, status: 200, body: 'accepted' });
	});
});

describe('plugin', () => {
	it('rates every money-moving and settings call destructive', () => {
		const destructive = Object.entries(alpacaEndpointMeta)
			.filter(([, meta]) => meta.riskLevel === 'destructive')
			.map(([id]) => id)
			.sort();
		expect(destructive).toEqual([
			'accountConfigurations.update',
			'locates.create',
			'orders.cancel',
			'orders.cancelAll',
			'orders.create',
			'orders.replace',
			'positions.close',
			'positions.closeAll',
			'positions.doNotExercise',
			'positions.exercise',
			'tokenization.mint',
			'watchlists.delete',
			'watchlists.deleteByName',
			'watchlists.removeAsset',
			'watchlists.update',
			'watchlists.updateByName',
			'whitelistedAddresses.create',
			'whitelistedAddresses.delete',
			'whitelistedAddresses.updateTravelRule',
		]);
		expect(alpacaEndpointMeta['stocks.bars'].riskLevel).toBe('read');
	});

	it('uses the key, secret and environment options for the default tenant only (X54)', async () => {
		const keyBuilder = alpaca({ key: 'PKDEFAULT', secret: 'default-secret' })
			.keyBuilder as (ctx: unknown, source: string) => Promise<string>;
		await expect(keyBuilder({ tenantId: 'default' }, 'endpoint')).resolves.toBe(
			'PKDEFAULT:default-secret',
		);
		await expect(
			keyBuilder(
				{
					tenantId: 'acme',
					keys: {
						get_api_key: async () => 'PKACME',
						get_api_secret: async () => 'acme-secret',
					},
				},
				'endpoint',
			),
		).resolves.toBe('PKACME:acme-secret');
		await expect(
			keyBuilder(
				{
					tenantId: 'acme',
					keys: {
						get_api_key: async () => 'PKACME',
						get_api_secret: async () => null,
					},
				},
				'endpoint',
			),
		).rejects.toThrow();
		const noSecret = alpaca({ key: 'PKDEFAULT' })
			.keyBuilder as typeof keyBuilder;
		await expect(
			noSecret({ tenantId: 'default' }, 'endpoint'),
		).rejects.toThrow();
	});
});
