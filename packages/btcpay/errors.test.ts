// BTCPay Server's documented error bodies and what reaches the caller. Shapes from the Greenfield
// API (https://docs.btcpayserver.org/API/Greenfield/v1/): ProblemDetails `{ code, message }` for
// 400/401/403/404/409 and ValidationProblemDetails, a list of `{ path, message }`, for 422. Codes
// are the documented ones (`invoice-not-found`, `missing-permission`, `could-not-find-route`,
// `duplicate-destination`); message texts are illustrative. Build-only: no server answered these.
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createBtcpayOperation } from './endpoints';
import type { BtcpayContext } from './index';

const KEY = 'b7c2e9a41d0f3c58e6a1b9d24f7c0e3a5b8d1f46';
const SERVER = 'https://pay.ridgelinecoffee.com';
const STORE = '9CiNzKoANXxmk5ayZngSXrHTiVvvgCrwrpFQd4m2K776';

function contextWith(server: string | null = SERVER): BtcpayContext {
	return {
		key: KEY,
		options: {},
		keys: {
			get_api_key: async () => KEY,
			get_server_url: async () => server,
		},
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as BtcpayContext;
}

type Sent = {
	url: string;
	method: string;
	headers: Record<string, string>;
	body: string;
};
let sent: Sent[] = [];

// `unknown` because each case answers its own documented JSON body.
function answers(...replies: [number, unknown][]) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		sent.push({
			url: String(input),
			method: String(init?.method),
			headers,
			body: String(init?.body),
		});
		const [status, body] = replies[
			Math.min(sent.length, replies.length) - 1
		] ?? [500, {}];
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json; charset=utf-8' },
		});
	});
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

// `unknown` because the inputs differ per operation.
async function run(id: string, input: unknown, ctx = contextWith()) {
	return createBtcpayOperation(
		id as Parameters<typeof createBtcpayOperation>[0],
	)(ctx, input as never);
}

// `unknown` because the inputs differ per operation.
async function failure(id: string, input: unknown): Promise<ApiError> {
	const error = await run(id, input).catch((caught: unknown) => caught);
	if (!(error instanceof ApiError)) throw new Error(`${id} did not fail`);
	return error;
}

describe("BTCPay Server's documented errors", () => {
	it('reads a 422 validation list: each field with its reason', async () => {
		const body = [
			{ path: 'amount', message: 'Amount should be greater than 0' },
			{ path: 'currency', message: 'Currency is not supported by this store' },
		];
		answers([422, body]);
		const error = await failure('invoices.create', {
			storeId: STORE,
			amount: '-1',
			currency: 'ZZZ',
		});
		expect(error.status).toBe(422);
		expect(error.message).toBe(
			'BTCPay Server 422: amount: Amount should be greater than 0; currency: Currency is not supported by this store',
		);
		expect(error.body).toEqual(body);
		// The call went to the account's server with its key.
		expect(sent[0]?.url).toBe(`${SERVER}/api/v1/stores/${STORE}/invoices`);
		expect(sent[0]?.headers.authorization).toBe(`token ${KEY}`);
	});

	it.each([
		[
			'invoices.get',
			{ invoiceId: 'Bt8hZyTyVNr7oWyuN9bm6a' },
			404,
			{ code: 'invoice-not-found', message: 'The invoice was not found' },
			'BTCPay Server 404: The invoice was not found (invoice-not-found)',
		],
		[
			'invoices.get',
			{ invoiceId: 'Bt8hZyTyVNr7oWyuN9bm6a' },
			403,
			{
				code: 'missing-permission',
				message:
					'Insufficient API Permissions. Please use an API key with permission "btcpay.store.canviewinvoices"',
			},
			'BTCPay Server 403: Insufficient API Permissions. Please use an API key with permission "btcpay.store.canviewinvoices" (missing-permission)',
		],
		[
			'apiKeys.getCurrent',
			{},
			401,
			{ code: 'unauthenticated', message: 'Authentication is required' },
			'BTCPay Server 401: Authentication is required (unauthenticated)',
		],
		[
			'storeLightning.payInvoice',
			{ storeId: STORE, cryptoCode: 'BTC', BOLT11: 'lnbc1pvjluezpp5qqqsyq' },
			400,
			{
				code: 'could-not-find-route',
				message: 'Impossible to find a route to the peer',
			},
			'BTCPay Server 400: Impossible to find a route to the peer (could-not-find-route)',
		],
		[
			'payouts.create',
			{
				storeId: STORE,
				destination: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
				amount: '0.001',
				payoutMethodId: 'BTC-CHAIN',
			},
			400,
			{
				code: 'duplicate-destination',
				message: 'This destination is already in use by another payout',
			},
			'BTCPay Server 400: This destination is already in use by another payout (duplicate-destination)',
		],
	])(
		'%s answers its documented error and keeps the reason and its code',
		async (id, input, status, body, message) => {
			answers([status, body]);
			const error = await failure(id, input);
			expect(error.status).toBe(status);
			expect(error.message).toBe(message);
		},
	);

	it('never carries the key or the request in an error', async () => {
		answers([
			404,
			{ code: 'invoice-not-found', message: 'The invoice was not found' },
		]);
		const error = await failure('invoices.get', {
			invoiceId: 'Bt8hZyTyVNr7oWyuN9bm6a',
		});
		expect(JSON.stringify(error)).not.toContain(KEY);
		expect(JSON.stringify(error.request ?? {})).not.toContain(KEY);
	});

	it('asks the tenant to connect when the account has no server URL', async () => {
		answers([200, {}]);
		await expect(
			run(
				'invoices.get',
				{ invoiceId: 'Bt8hZyTyVNr7oWyuN9bm6a' },
				contextWith(null),
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(sent).toEqual([]);
	});
});

describe('secrets in answers', () => {
	it("leaves a new webhook's signing secret out", async () => {
		answers([
			200,
			{
				id: 'Fy9b1VS5WKnmGu5xpT67pL',
				enabled: true,
				automaticRedelivery: true,
				url: 'https://hooks.ridgelinecoffee.com/btcpay',
				authorizedEvents: { everything: true },
				secret: 'whsec-9f8e7d6c5b4a',
			},
		]);
		const answer = await run('webhooks.create', {
			storeId: STORE,
			url: 'https://hooks.ridgelinecoffee.com/btcpay',
			secret: 'whsec-9f8e7d6c5b4a',
		});
		expect(JSON.stringify(answer)).not.toContain('whsec-9f8e7d6c5b4a');
		expect(answer).toMatchObject({ id: 'Fy9b1VS5WKnmGu5xpT67pL' });
	});

	it("leaves a Lightning node's connection string out of payment method config", async () => {
		answers([
			200,
			{
				paymentMethodId: 'BTC-LN',
				enabled: true,
				config: {
					connectionString:
						'type=lnd-rest;server=https://lnd.internal:8080/;macaroon=0201036c6e64',
					internalNodeRef: null,
				},
			},
		]);
		const answer = await run('paymentMethods.get', {
			storeId: STORE,
			paymentMethodId: 'BTC-LN',
			includeConfig: true,
		});
		expect(JSON.stringify(answer)).not.toContain('macaroon');
		expect(answer).toMatchObject({ paymentMethodId: 'BTC-LN', enabled: true });
	});

	it("keeps a new key's value but never the current key's", async () => {
		const key = {
			apiKey: 'f0e1d2c3b4a5968778695a4b3c2d1e0f12345678',
			label: 'Agent',
			permissions: ['btcpay.store.canviewinvoices'],
		};
		answers([200, key], [200, key]);
		await expect(
			run('apiKeys.create', { label: 'Agent' }),
		).resolves.toMatchObject({
			apiKey: key.apiKey,
		});
		const current = await run('apiKeys.getCurrent', {});
		expect(JSON.stringify(current)).not.toContain(key.apiKey);
	});

	it("leaves a store invitation's token and link out", async () => {
		answers([
			200,
			{
				token: 'inv-3a9f1c',
				link: 'https://pay.ridgelinecoffee.com/invitation/inv-3a9f1c',
				emailSent: true,
			},
		]);
		const answer = await run('storeUsers.resendInvitation', {
			storeId: STORE,
			idOrEmail: 'maya@ridgelinecoffee.com',
		});
		expect(JSON.stringify(answer)).not.toContain('inv-3a9f1c');
	});

	it("leaves a new user's invitation URL out", async () => {
		answers([
			200,
			{
				id: 'b3f9a2c1-5d6e-4f70-8a9b-0c1d2e3f4a5b',
				email: 'maya@ridgelinecoffee.com',
				invitationUrl:
					'https://pay.ridgelinecoffee.com/register?code=sets-the-password',
			},
		]);
		const answer = await run('users.create', {
			email: 'maya@ridgelinecoffee.com',
		});
		expect(JSON.stringify(answer)).not.toContain('sets-the-password');
	});
});
