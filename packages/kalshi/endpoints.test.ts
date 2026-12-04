// Per .github/PLUGIN_PR_RULES.md (R2): how operations build their requests,
// for the routes 0.1.x had and the ones this release adds. schema.test.ts and
// manifest.test.ts cover every operation's schemas.
import crypto from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import type { KalshiContext } from '.';
import { serializeKalshiCredentials } from './client';
import { createKalshiOperation } from './endpoints/operations';

jest.mock('corsair/http', () => {
	class ApiError extends Error {
		status: number;
		// `unknown`: whatever JSON the provider answered with.
		body: unknown;
		constructor(status: number, body: unknown, message: string) {
			super(message);
			this.name = 'ApiError';
			this.status = status;
			this.body = body;
		}
	}
	return { request: jest.fn(), ApiError };
});

jest.mock('corsair/core', () => {
	const actual =
		jest.requireActual<typeof import('corsair/core')>('corsair/core');
	return { ...actual, logEventFromContext: jest.fn() };
});

import { logEventFromContext } from 'corsair/core';
import { ApiError, request } from 'corsair/http';

const mockRequest = request as jest.MockedFunction<typeof request>;
const mockLog = logEventFromContext as jest.MockedFunction<
	typeof logEventFromContext
>;

const rsa = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
const key = serializeKalshiCredentials({
	keyId: 'test-key-id',
	privateKey: rsa.privateKey
		.export({ type: 'pkcs8', format: 'pem' })
		.toString(),
	environment: 'demo',
});
const ctx = (k: string | undefined = key) =>
	({ key: k }) as unknown as KalshiContext;
const MARKET = 'KXNBAGAME-26DEC06LACMIN-MIN';
const ORDER = {
	ticker: MARKET,
	side: 'bid' as const,
	count: '10.00',
	price: '0.5600',
	time_in_force: 'good_till_canceled' as const,
};

// `unknown` index: the request mock's arguments are core's config and options.
function call(n = 0) {
	const [config, options] = mockRequest.mock.calls[n] as unknown as [
		{ BASE: string; HEADERS: Record<string, string> },
		{
			method: string;
			url: string;
			query?: Record<string, unknown>;
			body?: unknown;
			responseType?: string;
		},
	];
	return { config, options };
}

beforeEach(() => {
	mockRequest.mockReset();
	mockLog.mockReset();
});

describe('orders', () => {
	it('places an order on the shard the caller names, with taker_at_cross filled in', async () => {
		mockRequest.mockResolvedValue({
			order_id: 'o-1',
			fill_count: '0.00',
			remaining_count: '10.00',
			ts_ms: 1,
		});
		const out = await createKalshiOperation('orders.create')(ctx(), {
			...ORDER,
			exchange_index: 3,
		});
		expect(out).toMatchObject({ order_id: 'o-1' });
		const { config, options } = call();
		expect(options.method).toBe('POST');
		expect(options.url).toBe('/portfolio/events/orders');
		expect(options.body).toEqual({
			...ORDER,
			exchange_index: 3,
			self_trade_prevention_type: 'taker_at_cross',
		});
		expect(config.HEADERS['KALSHI-ACCESS-KEY']).toBe('test-key-id');
		expect(config.BASE).toContain('demo');
		expect(mockLog).toHaveBeenCalledWith(
			expect.anything(),
			'kalshi.orders.create',
			{ operationId: 'orders.create' },
			'completed',
		);
	});

	it("lets Kalshi's insufficient_balance refusal through as core's ApiError, body and all", async () => {
		const body = {
			error: { code: 'insufficient_balance', message: 'insufficient balance' },
		};
		// The mock's constructor is (status, body, message); see jest.mock above.
		const MockApiError = ApiError as unknown as new (
			status: number,
			// `unknown`: the provider's JSON body.
			body: unknown,
			message: string,
		) => Error;
		mockRequest.mockRejectedValue(new MockApiError(400, body, 'Bad Request'));
		const error = await createKalshiOperation('orders.create')(
			ctx(),
			ORDER,
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status: 400, body });
	});

	it('cancels on the shard of the market it names', async () => {
		mockRequest.mockResolvedValue({
			order_id: 'o-1',
			reduced_by: '10',
			ts_ms: 1,
		});
		await createKalshiOperation('orders.cancel')(ctx(), {
			order_id: 'o 1',
			market_ticker: MARKET,
		});
		const { options } = call();
		expect(options.method).toBe('DELETE');
		expect(options.url).toBe('/portfolio/events/orders/o%201');
		expect(options.query).toEqual({ market_ticker: MARKET });
		expect(options.body).toBeUndefined();
	});

	it('sends amend fields in the body and the subaccount in the query', async () => {
		mockRequest.mockResolvedValue({ order_id: 'o-1', ts_ms: 1 });
		await createKalshiOperation('orders.amend')(ctx(), {
			order_id: 'o-1',
			subaccount: 2,
			ticker: MARKET,
			side: 'bid',
			price: '0.5800',
			count: '10.00',
		});
		const { options } = call();
		expect(options.url).toBe('/portfolio/events/orders/o-1/amend');
		expect(options.query).toEqual({ subaccount: 2 });
		expect(options.body).toEqual({
			ticker: MARKET,
			side: 'bid',
			price: '0.5800',
			count: '10.00',
		});
	});

	it('batch-cancels with a JSON body on DELETE', async () => {
		mockRequest.mockResolvedValue({ orders: [] });
		await createKalshiOperation('orders.batchCancel')(ctx(), {
			orders: [{ order_id: 'o-1', market_ticker: MARKET }],
		});
		const { options } = call();
		expect(options.method).toBe('DELETE');
		expect(options.url).toBe('/portfolio/events/orders/batched');
		expect(options.body).toEqual({
			orders: [{ order_id: 'o-1', market_ticker: MARKET }],
		});
	});

	it('refuses an order with a malformed price before calling Kalshi', async () => {
		await expect(
			createKalshiOperation('orders.create')(ctx(), { ...ORDER, price: '56c' }),
		).rejects.toThrow(/Invalid input for kalshi orders\.create: price/);
		expect(mockRequest).not.toHaveBeenCalled();
	});
});

describe('shard funding', () => {
	it('moves cash between shards in centicents', async () => {
		mockRequest.mockResolvedValue({ transfer_id: 't-1' });
		const out = await createKalshiOperation('portfolio.transfers.create')(
			ctx(),
			{
				source: 'event_contract',
				destination: 'event_contract',
				amount: 250000,
				source_exchange_shard: 0,
				destination_exchange_shard: 3,
			},
		);
		expect(out).toEqual({ transfer_id: 't-1' });
		const { options } = call();
		expect(options.method).toBe('POST');
		expect(options.url).toBe('/portfolio/intra_exchange_instance_transfer');
		expect(options.body).toEqual({
			source: 'event_contract',
			destination: 'event_contract',
			amount: 250000,
			source_exchange_shard: 0,
			destination_exchange_shard: 3,
		});
	});

	it("reads one transfer's status", async () => {
		mockRequest.mockResolvedValue({
			transfer: { transfer_id: 't-1', status: 'complete', amount: '25.00' },
		});
		const out = await createKalshiOperation('portfolio.transfers.get')(ctx(), {
			transfer_id: 't-1',
		});
		expect(call().options.url).toBe(
			'/portfolio/intra_exchange_instance_transfers/t-1',
		);
		expect(out).toMatchObject({ transfer: { status: 'complete' } });
	});

	it('sets a target allocation across shards', async () => {
		mockRequest.mockResolvedValue({});
		await createKalshiOperation('portfolio.targetAllocation.set')(ctx(), {
			allocations: [
				{ exchange_index: 0, percent: 60 },
				{ exchange_index: 3, percent: 40 },
			],
		});
		const { options } = call();
		expect(options.url).toBe('/portfolio/target_balance_allocation');
		expect(options.body).toEqual({
			allocations: [
				{ exchange_index: 0, percent: 60 },
				{ exchange_index: 3, percent: 40 },
			],
		});
	});

	it("reads one shard's balance, with the per-shard breakdown", async () => {
		mockRequest.mockResolvedValue({
			balance: 1000,
			balance_breakdown: [
				{ exchange_index: 0, balance: '10.00' },
				{ exchange_index: 3, balance: '0.00' },
			],
			updated_ts: 1,
		});
		const out = await createKalshiOperation('portfolio.balance')(ctx(), {
			exchange_index: 3,
		});
		expect(call().options.query).toEqual({ exchange_index: 3 });
		expect(out).toMatchObject({
			balance_breakdown: [{ exchange_index: 0 }, { exchange_index: 3 }],
		});
	});
});

describe('empty answers', () => {
	it('reads a route documented as {} that answers with no body as success', async () => {
		mockRequest.mockResolvedValue({ bytes: new Uint8Array(0) });
		const out = await createKalshiOperation('orderGroups.updateLimit')(ctx(), {
			order_group_id: 'g-1',
			contracts_limit: 10,
		});
		expect(out).toEqual({ success: true });
		expect(call().options.responseType).toBe('binary');
	});
});

describe('fcm', () => {
	it('moves a position between FCM subtraders with the body fields as sent', async () => {
		mockRequest.mockResolvedValue({ position_transfer_id: 'pt-1' });
		const input = {
			source_subtrader_id: 'acct_trader1',
			target_subtrader_id: 'acct_error_fix1',
			market_ticker: MARKET,
			position_centicount: -500,
			price_centicents: 5600,
		};
		const out = await createKalshiOperation('fcm.positions.transfer')(
			ctx(),
			input,
		);
		expect(out).toEqual({ position_transfer_id: 'pt-1' });
		const { options } = call();
		expect(options.method).toBe('POST');
		expect(options.url).toBe('/fcm/positions/transfers');
		expect(options.body).toEqual(input);
		await expect(
			createKalshiOperation('fcm.positions.transfer')(ctx(), {
				...input,
				price_centicents: 10001,
			}),
		).rejects.toThrow(/price_centicents/);
	});
});

describe('auth', () => {
	it('reads market data without a key, unsigned', async () => {
		mockRequest.mockResolvedValue({ markets: [], cursor: '' });
		await createKalshiOperation('markets.list')(
			ctx(JSON.stringify({ environment: 'production' })),
			{ limit: 1 },
		);
		const { config, options } = call();
		expect(config.HEADERS['KALSHI-ACCESS-KEY']).toBeUndefined();
		expect(config.BASE).toBe('https://external-api.kalshi.com/trade-api/v2');
		expect(options.query).toEqual({ limit: 1 });
	});

	it('raises AuthMissingError for an account call without a key', async () => {
		await expect(
			createKalshiOperation('portfolio.balance')(
				ctx(JSON.stringify({ environment: 'production' })),
				{},
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('repeats list query values as Kalshi reads them (tickers=a&tickers=b)', async () => {
		mockRequest.mockResolvedValue({ orderbooks: [] });
		await createKalshiOperation('markets.orderbooks')(ctx(), {
			tickers: [MARKET, 'KXNBAGAME-26DEC06LACMIN-LAC'],
		});
		expect(call().options.query).toEqual({
			tickers: [MARKET, 'KXNBAGAME-26DEC06LACMIN-LAC'],
		});
	});
});

describe('responses', () => {
	it("refuses a body that doesn't match the documented shape", async () => {
		mockRequest.mockResolvedValue({ markets: 'not a list' });
		await expect(
			createKalshiOperation('markets.list')(ctx(), {}),
		).rejects.toThrow(/did not match its documented schema/);
	});
});
