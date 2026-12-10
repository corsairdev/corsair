// Literal requests and responses for BILL's v3 API: routes, bodies and fields from the
// developer.bill.com API reference (the OpenAPI block on each reference page) and its
// "Get started with BILL OAuth", "API sessions and keys", "Errors", "API rate limits" and
// "Webhook API general rules" pages. This is a build-only batch: no BILL account was used,
// so the payloads are the documented shapes, trimmed to the fields each test reads.
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createBillcomOperation } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { BillcomContext } from './index';
import { billcom } from './index';

const CLIENT_ID = 'devapp-7f3c2a91d7e4';
const CLIENT_SECRET = 'cs-4b7e1d9c2a6f8053e1d7a9b2';
const ACCESS_TOKEN = 'at-9d2e7c4b1a6f3e8d5c0b7a42';
const DEV_KEY = '01ZKQWRXTLPJM4DEVKEY8Q2';
const ORG_ID = '00802DEVKGROHKDIY4zy';
const VENDOR_ID = '00901ZTKAMYJXLRP3gd4';
const SUBSCRIPTION_ID = 'f6d06930-e3e2-4509-be37-4dbda29efc6a';

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

/** Answers every call with the next reply ([status, JSON body]). */
function respond(replies: Array<[number, unknown]>) {
	let call = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const request = input instanceof Request ? input : undefined;
		sent.push({
			url: String(request?.url ?? input),
			method: String(init?.method ?? request?.method ?? 'GET'),
			headers: new Headers(init?.headers ?? request?.headers),
			body: init?.body,
		});
		const [status, body] = replies[Math.min(call++, replies.length - 1)] ?? [
			200,
			undefined,
		];
		if (body === undefined) return new Response(null, { status });
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		});
	});
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

// `unknown` because the key builder is read off the plugin object without its generics.
type KeyBuilder = (ctx: unknown, source: string) => Promise<string>;
const keyBuilder = billcom().keyBuilder as unknown as KeyBuilder;

type Stored = Partial<
	Record<
		| 'api_key'
		| 'client_id'
		| 'environment'
		| 'dev_key'
		| 'username'
		| 'password'
		| 'organization_id'
		| 'webhook_signature',
		string
	>
>;

/** Stored account values, readable and (for webhook_signature) writable. */
function keysOf(stored: Stored) {
	const get = (name: keyof Stored) => async () => stored[name] ?? null;
	return {
		get_api_key: get('api_key'),
		get_client_id: get('client_id'),
		get_environment: get('environment'),
		get_dev_key: get('dev_key'),
		get_username: get('username'),
		get_password: get('password'),
		get_organization_id: get('organization_id'),
		get_spend_api_token: async () => null,
		get_webhook_signature: get('webhook_signature'),
		set_webhook_signature: async (value: string) => {
			stored.webhook_signature = value;
		},
	};
}

function context(
	key: string,
	keys = keysOf({}),
	tenantId?: string,
	options: Record<string, string> = {},
): BillcomContext {
	return {
		key,
		keys,
		options,
		...(tenantId ? { tenantId } : {}),
		db: {},
		$getAccountId: async () => '',
	} as unknown as BillcomContext;
}

// A bill as the "List bills" reference page's schema lists it, trimmed.
const BILL = {
	id: '00n01JNHWMHHHZIJ0e27',
	vendorId: VENDOR_ID,
	vendorName: 'Northwind Office Supply',
	invoice: { invoiceNumber: 'INV-20871', invoiceDate: '2026-11-28' },
	dueDate: '2026-12-28',
	amount: 1250.5,
	dueAmount: 1250.5,
	paymentStatus: 'UNPAID',
	approvalStatus: 'UNASSIGNED',
	archived: false,
};

describe('OAuth client credentials (Get started with BILL OAuth)', () => {
	it('mints a sandbox token from the stored client and lists bills a page at a time', async () => {
		respond([
			[
				200,
				{ access_token: ACCESS_TOKEN, token_type: 'Bearer', expires_in: 3600 },
			],
			[200, { nextPage: 'MjA=', results: [BILL] }],
			[200, { prevPage: 'MA==', results: [] }],
		]);
		const keys = keysOf({
			api_key: CLIENT_SECRET,
			client_id: CLIENT_ID,
			environment: 'sandbox',
		});
		const key = await keyBuilder(
			{ tenantId: 'oauth-list', meteredOperationId: 'bills.list', keys },
			'endpoint',
		);
		expect(sent[0]?.url).toBe('https://auth.stage.bill.com/authx/token');
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.headers.get('content-type')).toBe(
			'application/x-www-form-urlencoded',
		);
		expect(String(sent[0]?.body)).toBe(
			`grant_type=client_credentials&client_id=${CLIENT_ID}&client_secret=${CLIENT_SECRET}`,
		);

		const list = createBillcomOperation('bills.list');
		const first = await list(context(key), { max: 1 });
		expect(sent[1]?.method).toBe('GET');
		expect(sent[1]?.url).toBe(
			'https://gateway.stage.bill.com/connect/v3/bills?max=1',
		);
		expect(sent[1]?.headers.get('authorization')).toBe(
			`Bearer ${ACCESS_TOKEN}`,
		);
		expect(sent[1]?.headers.get('sessionid')).toBeNull();
		expect(first.nextPage).toBe('MjA=');
		expect(first.results?.[0]?.id).toBe(BILL.id);

		const second = await list(context(key), { max: 1, page: first.nextPage });
		expect(sent[2]?.url).toBe(
			'https://gateway.stage.bill.com/connect/v3/bills?max=1&page=MjA%3D',
		);
		expect(second.results).toEqual([]);

		// The token lasts an hour: the next call reuses it.
		await keyBuilder(
			{ tenantId: 'oauth-list', meteredOperationId: 'bills.get', keys },
			'endpoint',
		);
		expect(sent).toHaveLength(3);
	});

	it('asks the account to connect again when BILL refuses the client, with its reason', async () => {
		// The token endpoint's documented 401 body (POST /authx/token reference).
		respond([
			[
				401,
				{ message: 'AUTHX-102 invalid_client, details=Client is invalid.' },
			],
		]);
		const refused = keyBuilder(
			{
				tenantId: 'oauth-refused',
				meteredOperationId: 'vendors.list',
				keys: keysOf({ api_key: 'cs-revoked', client_id: CLIENT_ID }),
			},
			'endpoint',
		);
		await expect(refused).rejects.toBeInstanceOf(AuthMissingError);
		await expect(refused).rejects.toThrow(
			'HTTP 401: AUTHX-102 invalid_client, details=Client is invalid.',
		);
		expect(sent[0]?.url).toBe('https://auth.bill.com/authx/token');
	});
});

describe('writes and deletes', () => {
	it('creates a vendor credit with the documented body', async () => {
		respond([
			[
				200,
				{
					id: 'vcr01ZKQWRXTLPJM5t7f',
					vendorId: VENDOR_ID,
					referenceNumber: 'VC-1042',
					creditDate: '2026-12-01',
					amount: 125.5,
					appliedAmount: 0,
					archived: false,
				},
			],
		]);
		const credit = await createBillcomOperation('vendorCredits.create')(
			context(ACCESS_TOKEN),
			{
				vendorId: VENDOR_ID,
				referenceNumber: 'VC-1042',
				creditDate: '2026-12-01',
				vendorCreditLineItems: [
					{ amount: 125.5, description: 'Returned toner cartridges' },
				],
			},
		);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			'https://gateway.prod.bill.com/connect/v3/vendor-credits',
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			vendorId: VENDOR_ID,
			referenceNumber: 'VC-1042',
			creditDate: '2026-12-01',
			vendorCreditLineItems: [
				{ amount: 125.5, description: 'Returned toner cartridges' },
			],
		});
		expect(credit.id).toBe('vcr01ZKQWRXTLPJM5t7f');
	});

	it('deletes a webhook subscription and drops its stored security key', async () => {
		respond([
			[200, { sessionId: 'sess-del-1', organizationId: ORG_ID }],
			[200, undefined],
		]);
		const stored: Stored = {
			dev_key: DEV_KEY,
			username: 'ap@harborcoffee.co',
			password: 'correct horse battery',
			organization_id: ORG_ID,
			webhook_signature: `${SUBSCRIPTION_ID}=key-a 0b6f2c1e-7d4a-4c9e-9f3b-5a8e1d2c4b70=key-b`,
		};
		const keys = keysOf(stored);
		const key = await keyBuilder(
			{
				tenantId: 'delete-sub',
				meteredOperationId: 'webhookSubscriptions.delete',
				keys,
			},
			'endpoint',
		);
		const answer = await createBillcomOperation('webhookSubscriptions.delete')(
			context(key, keys),
			{ subscriptionId: SUBSCRIPTION_ID },
		);
		expect(sent[1]?.method).toBe('DELETE');
		expect(sent[1]?.url).toBe(
			`https://gateway.prod.bill.com/connect-events/v3/subscriptions/${SUBSCRIPTION_ID}`,
		);
		expect(answer).toEqual({ success: true });
		expect(stored.webhook_signature).toBe(
			'0b6f2c1e-7d4a-4c9e-9f3b-5a8e1d2c4b70=key-b',
		);
	});
});

describe('developer-key sessions (webhooks API)', () => {
	it('signs in, sends devKey and sessionId, and signs in again once after BDC_1109', async () => {
		respond([
			[
				200,
				{
					sessionId: 'sess-1',
					organizationId: ORG_ID,
					userId: '00601QZKWRXTLPJM8s1e',
				},
			],
			[
				401,
				[
					{
						timestamp: '2026-12-25T00:00:00.000+00:00',
						code: 'BDC_1109',
						severity: 'ERROR',
						category: 'DOWNSTREAM',
						message: 'Session is invalid.  Please log in.',
					},
				],
			],
			[200, { sessionId: 'sess-2', organizationId: ORG_ID }],
			[200, { results: [] }],
		]);
		const keys = keysOf({
			dev_key: DEV_KEY,
			username: 'ap@harborcoffee.co',
			password: 'correct horse battery',
			organization_id: ORG_ID,
		});
		const key = await keyBuilder(
			{
				tenantId: 'session-renew',
				meteredOperationId: 'webhookSubscriptions.list',
				keys,
			},
			'endpoint',
		);
		expect(sent[0]?.url).toBe('https://gateway.prod.bill.com/connect/v3/login');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			username: 'ap@harborcoffee.co',
			password: 'correct horse battery',
			organizationId: ORG_ID,
			devKey: DEV_KEY,
		});

		const list = await createBillcomOperation('webhookSubscriptions.list')(
			context(key, keys),
			{},
		);
		expect(sent[1]?.url).toBe(
			'https://gateway.prod.bill.com/connect-events/v3/subscriptions',
		);
		expect(sent[1]?.headers.get('devkey')).toBe(DEV_KEY);
		expect(sent[1]?.headers.get('sessionid')).toBe('sess-1');
		expect(sent[1]?.headers.get('authorization')).toBeNull();
		expect(sent[2]?.url).toBe('https://gateway.prod.bill.com/connect/v3/login');
		expect(sent[3]?.headers.get('sessionid')).toBe('sess-2');
		expect(list.results).toEqual([]);
		expect(sent).toHaveLength(4);
	});

	it('asks for the sign-in values when the webhooks API has only OAuth', async () => {
		await expect(
			keyBuilder(
				{
					tenantId: 'events-no-session',
					meteredOperationId: 'webhookEvents.listTypes',
					keys: keysOf({ api_key: CLIENT_SECRET, client_id: CLIENT_ID }),
				},
				'endpoint',
			),
		).rejects.toThrow('dev_key, username, password and organization_id');
	});

	it('stores the one-time securityKey and sends a UUID4 idempotency key', async () => {
		respond([
			[200, { sessionId: 'sess-create', organizationId: ORG_ID }],
			[
				200,
				{
					id: SUBSCRIPTION_ID,
					name: 'Bill events',
					organizationId: ORG_ID,
					status: { enabled: true, actor: 'CLIENT' },
					events: [{ type: 'bill.created', version: '1' }],
					notificationUrl: 'https://hooks.corsair.dev/billcom',
					createdTime: '2026-12-10T23:25:27.127+00:00',
					securityKey: 'sk-one-time-8c2f4e6a1b3d',
				},
			],
		]);
		const stored: Stored = {
			dev_key: DEV_KEY,
			username: 'ap@harborcoffee.co',
			password: 'correct horse battery',
			organization_id: ORG_ID,
			webhook_signature: 'hand-set-key',
		};
		const keys = keysOf(stored);
		const key = await keyBuilder(
			{
				tenantId: 'create-sub',
				meteredOperationId: 'webhookSubscriptions.create',
				keys,
			},
			'endpoint',
		);
		const answer = await createBillcomOperation('webhookSubscriptions.create')(
			context(key, keys),
			{
				name: 'Bill events',
				status: { enabled: true },
				events: [{ type: 'bill.created', version: '1' }],
				notificationUrl: 'https://hooks.corsair.dev/billcom',
			},
		);
		expect(sent[1]?.method).toBe('POST');
		expect(sent[1]?.headers.get('x-idempotent-key')).toMatch(
			/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
		);
		expect(answer).not.toHaveProperty('securityKey');
		expect(answer.securityKeyStored).toBe(true);
		expect(stored.webhook_signature).toBe(
			`hand-set-key ${SUBSCRIPTION_ID}=sk-one-time-8c2f4e6a1b3d`,
		);
	});
});

describe('errors and limits (Errors, API rate limits)', () => {
	const hourly = [
		{
			timestamp: '2026-12-25T00:00:00.000+00:00',
			code: 'BDC_1144',
			severity: 'ERROR',
			category: 'DOWNSTREAM',
			message: 'Max number of allowed requests per hour reached: 20000.',
		},
	];

	it('names the BDC code and never retries the hourly limit', async () => {
		respond([[429, hourly]]);
		const error = await createBillcomOperation('vendors.get')(
			context(ACCESS_TOKEN),
			{ vendorId: VENDOR_ID },
		).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toBe(
			'BILL 429: BDC_1144: Max number of allowed requests per hour reached: 20000.',
		);
		expect((error as ApiError).message).not.toContain(ACCESS_TOKEN);
		expect(sent).toHaveLength(1);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error as ApiError)).toBe(true);
	});

	it('retries a fourth concurrent call (BDC_1322) after a second', async () => {
		respond([
			[
				400,
				[
					{
						timestamp: '2026-12-25T00:00:00.000+00:00',
						code: 'BDC_1322',
						severity: 'ERROR',
						category: 'DOWNSTREAM',
						message:
							'Max number of concurrent requests per organization reached.',
					},
				],
			],
			[
				200,
				{ id: VENDOR_ID, name: 'Northwind Office Supply', archived: false },
			],
		]);
		const started = Date.now();
		const vendor = await createBillcomOperation('vendors.get')(
			context(ACCESS_TOKEN),
			{ vendorId: VENDOR_ID },
		);
		expect(Date.now() - started).toBeGreaterThanOrEqual(900);
		expect(sent).toHaveLength(2);
		expect(vendor.id).toBe(VENDOR_ID);
	});
});

describe('masking (rule 15)', () => {
	it("masks a vendor's bank account and routing numbers to the last 4", async () => {
		respond([
			[
				200,
				{
					nameOnAccount: 'Northwind Office Supply LLC',
					accountNumber: '111222333',
					routingNumber: '074000010',
					type: 'CHECKING',
					ownerType: 'BUSINESS',
				},
			],
		]);
		const account = await createBillcomOperation('vendorBankAccounts.get')(
			context(ACCESS_TOKEN),
			{ vendorId: VENDOR_ID },
		);
		expect(account.accountNumber).toBe('****2333');
		expect(account.routingNumber).toBe('****0010');
		expect(account.nameOnAccount).toBe('Northwind Office Supply LLC');
	});
});

describe('tenants (rule 13)', () => {
	it('uses the baseUrl option for the default tenant only', async () => {
		respond([
			[200, { results: [] }],
			[200, { results: [] }],
		]);
		const list = createBillcomOperation('bills.list');
		const options = { baseUrl: 'https://bill-proxy.harborcoffee.co' };
		await list(context(ACCESS_TOKEN, keysOf({}), undefined, options), {});
		await list(context(ACCESS_TOKEN, keysOf({}), 'acme', options), {});
		expect(sent[0]?.url).toBe(
			'https://bill-proxy.harborcoffee.co/connect/v3/bills',
		);
		expect(sent[1]?.url).toBe('https://gateway.prod.bill.com/connect/v3/bills');
	});
});
