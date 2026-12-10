// Literal requests and responses for BILL's v3 API: routes, bodies and fields from the
// developer.bill.com API reference (the OpenAPI block on each reference page) and its
// "Get started with BILL OAuth", "API sessions and keys", "Errors", "API rate limits" and
// "Webhook API general rules" pages. This is a build-only batch: no BILL account was used,
// so the payloads are the documented shapes, trimmed to the fields each test reads.
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { isSecretKey } from './client';
import { createBillcomOperation } from './endpoints';
import { billcomEndpointMeta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import type { BillcomContext } from './index';
import { billcom } from './index';
import { BILLCOM_TOO_DEEP, maskBillcomBankDetails } from './mask';
import {
	parseBillcomSigningKeys,
	withBillcomSigningKey,
} from './webhooks/keys';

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
	vendorName: 'Happy Music Supplies',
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

	it('redacts the client secret before cutting a long reason (CodeRabbit tipalti auth.ts:122)', async () => {
		// The secret starts at character 290, across the 300-character cap.
		respond([
			[
				401,
				{
					message: `AUTHX-102 invalid_client, details=${'x'.repeat(255)} cs-cut-secret-4b7e1d9c refused`,
				},
			],
		]);
		const refused = keyBuilder(
			{
				tenantId: 'oauth-cut',
				meteredOperationId: 'vendors.list',
				keys: keysOf({
					api_key: 'cs-cut-secret-4b7e1d9c',
					client_id: CLIENT_ID,
				}),
			},
			'endpoint',
		).catch((caught: unknown) => caught);
		const message = String(((await refused) as Error).message);
		expect(message).toContain('[REDACTED]');
		expect(message).not.toContain('cs-cut-sec');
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
			username: 'ap@example.com',
			password: 'correct horse battery',
			organization_id: ORG_ID,
			webhook_signature: withBillcomSigningKey(
				withBillcomSigningKey('', SUBSCRIPTION_ID, 'key-a'),
				'0b6f2c1e-7d4a-4c9e-9f3b-5a8e1d2c4b70',
				'key-b',
			),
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
		expect(parseBillcomSigningKeys(stored.webhook_signature)).toEqual({
			bySubscription: new Map([
				['0b6f2c1e-7d4a-4c9e-9f3b-5a8e1d2c4b70', 'key-b'],
			]),
			any: [],
		});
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
			username: 'ap@example.com',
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
		// The key builder can't see the events, so it signs in for nothing: the
		// operation does, once it knows which product the call is for (Y65).
		expect(JSON.parse(key)).toEqual({
			environment: 'production',
			deferred: true,
		});
		expect(sent).toHaveLength(0);

		const list = await createBillcomOperation('webhookSubscriptions.list')(
			context(key, keys, 'session-renew'),
			{},
		);
		expect(sent[0]?.url).toBe('https://gateway.prod.bill.com/connect/v3/login');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			username: 'ap@example.com',
			password: 'correct horse battery',
			organizationId: ORG_ID,
			devKey: DEV_KEY,
		});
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
					notificationUrl: 'https://example.com/billmanagement',
					createdTime: '2026-12-10T23:25:27.127+00:00',
					securityKey: 'sk-one-time-8c2f4e6a1b3d',
				},
			],
		]);
		const stored: Stored = {
			dev_key: DEV_KEY,
			username: 'ap@example.com',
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
			context(key, keys, 'create-sub'),
			{
				name: 'Bill events',
				status: { enabled: true },
				events: [{ type: 'bill.created', version: '1' }],
				notificationUrl: 'https://example.com/billmanagement',
			},
		);
		expect(sent[1]?.method).toBe('POST');
		expect(sent[1]?.headers.get('x-idempotent-key')).toMatch(
			/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
		);
		expect(answer).not.toHaveProperty('securityKey');
		expect(answer.securityKeyStored).toBe(true);
		// Y70: the key that went out comes back, so a retry can reuse it.
		expect(answer.idempotencyKey).toBe(
			sent[1]?.headers.get('x-idempotent-key'),
		);
		expect(parseBillcomSigningKeys(stored.webhook_signature)).toEqual({
			bySubscription: new Map([[SUBSCRIPTION_ID, 'sk-one-time-8c2f4e6a1b3d']]),
			any: ['hand-set-key'],
		});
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

	it('masks bank numbers in an error body the call never sent (CodeRabbit client.ts:802)', async () => {
		respond([
			[
				400,
				[
					{
						timestamp: '2026-12-25T00:00:00.000+00:00',
						code: 'BDC_1000',
						severity: 'ERROR',
						category: 'DOWNSTREAM',
						message: 'Bank account is not valid.',
						accountNumber: '111222333',
						bankAccount: {
							routingNumber: '021000021',
							accountNumber: '333222111',
						},
					},
				],
			],
		]);
		const error = await createBillcomOperation('vendors.get')(
			context(ACCESS_TOKEN),
			{ vendorId: VENDOR_ID },
		).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		const body = JSON.stringify((error as ApiError).body);
		expect(body).not.toContain('111222333');
		expect(body).not.toContain('333222111');
		expect(body).not.toContain('021000021');
		expect(body).toContain('****2333');
		expect(body).toContain('BDC_1000');
		expect((error as ApiError).message).toBe(
			'BILL 400: BDC_1000: Bank account is not valid.',
		);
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
			[200, { id: VENDOR_ID, name: 'Happy Music Supplies', archived: false }],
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
					nameOnAccount: 'Happy Music Supplies LLC',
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
		expect(account.nameOnAccount).toBe('Happy Music Supplies LLC');
	});

	it("masks the company owner's date of birth and tax ID whole (Y100)", async () => {
		respond([
			[
				200,
				{
					id: '00802TQPTZAEQBDS5v84',
					name: 'Happy Music Supplies',
					taxId: '987654321',
					companyOwner: {
						firstName: 'Dana',
						lastName: 'Rivera',
						dateOfBirth: '1984-07-19',
					},
				},
			],
		]);
		const organization = await createBillcomOperation('organizations.get')(
			context(ACCESS_TOKEN),
			{ organizationId: '00802TQPTZAEQBDS5v84' },
		);
		const owner = organization.companyOwner as Record<string, unknown>;
		expect(owner.dateOfBirth).toBe('****');
		expect(owner.firstName).toBe('Dana');
		expect(organization.taxId).toBe('****4321');
		expect(JSON.stringify(organization)).not.toContain('1984');
	});

	it('leaves out a value nested past the depth limit instead of passing it through', () => {
		let nested: Record<string, unknown> = { taxId: '987654321' };
		for (let level = 0; level < 20; level++) nested = { inner: nested };
		const masked = JSON.stringify(maskBillcomBankDetails(nested));
		expect(masked).not.toContain('987654321');
		expect(masked).toContain(BILLCOM_TOO_DEEP);
	});
});

describe('tenants (rule 13)', () => {
	it('uses the baseUrl option for the default tenant only', async () => {
		respond([
			[200, { results: [] }],
			[200, { results: [] }],
		]);
		const list = createBillcomOperation('bills.list');
		const options = { baseUrl: 'https://bill-proxy.example.com' };
		await list(context(ACCESS_TOKEN, keysOf({}), undefined, options), {});
		await list(context(ACCESS_TOKEN, keysOf({}), 'acme', options), {});
		expect(sent[0]?.url).toBe(
			'https://bill-proxy.example.com/connect/v3/bills',
		);
		expect(sent[1]?.url).toBe('https://gateway.prod.bill.com/connect/v3/bills');
	});
});

/** The error a call fails with; a call that succeeds fails the test. */
async function failure(call: Promise<unknown>): Promise<Error> {
	try {
		await call;
	} catch (caught) {
		return caught as Error;
	}
	throw new Error('expected the call to fail');
}

describe('review 3 rules (Y43, Y47, Y49, Y50, Y54)', () => {
	it('fails closed when a test sends a call it did not queue (Y43)', async () => {
		const error = await failure(
			createBillcomOperation('vendors.get')(context(ACCESS_TOKEN), {
				vendorId: VENDOR_ID,
			}),
		);
		expect(error.message).toContain('unmocked fetch');
	});

	it("keeps zod's reason for a wrong type (Y47)", async () => {
		const error = await failure(
			createBillcomOperation('bills.list')(context(ACCESS_TOKEN), {
				max: 'twenty',
			} as never),
		);
		expect(error.message).toContain('max: Invalid input: expected number');
		expect(error.message).not.toContain('twenty');
		expect(sent).toHaveLength(0);
	});

	it('names the fields a nested object takes when a key is unknown (Y47)', async () => {
		const error = await failure(
			createBillcomOperation('vendors.create')(context(ACCESS_TOKEN), {
				name: 'Happy Music Supplies',
				address: {
					line1: '12 Pier Rd',
					city: 'Portland',
					zipOrPostalCode: '04101',
					country: 'US',
					suite: 'Dana Okafor',
				},
			} as never),
		);
		expect(error.message).toContain(
			'address: 1 unknown field; this object takes line1, line2, city, stateOrProvince, zipOrPostalCode, country',
		);
		expect(error.message).not.toContain('Dana Okafor');
		expect(error.message).not.toContain('suite');
	});

	it('keeps the enum and sort values BILL quotes back (Y49)', async () => {
		respond([
			[
				400,
				[
					{
						timestamp: '2026-12-25T00:00:00.000+00:00',
						code: 'BDC_1001',
						severity: 'ERROR',
						category: 'DOWNSTREAM',
						message:
							'accountType BUSINESS is not allowed for vendor Happy Music Supplies',
					},
				],
			],
		]);
		const error = await failure(
			createBillcomOperation('vendors.create')(context(ACCESS_TOKEN), {
				name: 'Happy Music Supplies',
				accountType: 'BUSINESS',
				address: {
					line1: '12 Pier Rd',
					city: 'Portland',
					zipOrPostalCode: '04101',
					country: 'US',
				},
			}),
		);
		expect(error.message).toContain('accountType BUSINESS is not allowed');
		expect(error.message).not.toContain('Happy Music Supplies');

		sent = [];
		respond([
			[
				400,
				[
					{
						timestamp: '2026-12-25T00:00:00.000+00:00',
						code: 'BDC_1001',
						severity: 'ERROR',
						category: 'DOWNSTREAM',
						message: 'Invalid sort dueDate:asc',
					},
				],
			],
		]);
		const sortError = await failure(
			createBillcomOperation('bills.list')(context(ACCESS_TOKEN), {
				sort: 'dueDate:asc',
			}),
		);
		expect(sortError.message).toContain('Invalid sort dueDate:asc');
	});

	it('strips signing parameters from links in answers, except the links it gates (Y50, Y54)', async () => {
		const signed =
			'https://bill-statements.s3.amazonaws.com/0S0/statement.pdf?X-Amz-Signature=abc&X-Amz-Credential=def';
		respond([
			[
				200,
				{
					id: '0dc01JNHWMHHHZIJ0e27',
					name: 'invoice-1042.pdf',
					createdTime: '2026-12-01T17:04:11.000+00:00',
					downloadLink: signed,
					numOfPages: 1,
					scanStatus: 'COMPLETE',
				},
			],
			[
				200,
				{
					id: '0S001JNHWMHHHZIJ0e27',
					invoiceNumber: 'BS-2026-11',
					invoiceDate: '2026-12-01',
					description: 'BILL subscription, November 2026',
					billingPeriod: { startDate: '2026-11-01', endDate: '2026-11-30' },
					paymentStatus: 'PAID',
					amount: 79,
					downloadLink: { pdf: signed, csv: signed.replace('.pdf', '.csv') },
				},
			],
			[200, { downloadLink: signed }],
		]);
		const document = await createBillcomOperation('documents.get')(
			context(ACCESS_TOKEN),
			{ documentId: '0dc01JNHWMHHHZIJ0e27' },
		);
		expect(document.downloadLink).toBe(
			'https://bill-statements.s3.amazonaws.com/0S0/statement.pdf',
		);
		expect(JSON.stringify(document)).not.toContain('X-Amz');
		// Y54: the statement's links are the only way to its files, so they stay
		// whole and the read needs approval, like the export link.
		const statement = await createBillcomOperation('billingStatements.get')(
			context(ACCESS_TOKEN),
			{ organizationId: ORG_ID, billingStatementId: '0S001JNHWMHHHZIJ0e27' },
		);
		expect(statement.downloadLink?.pdf).toBe(signed);
		expect(billcomEndpointMeta['billingStatements.get'].riskLevel).toBe(
			'destructive',
		);
		const exported = await createBillcomOperation('exports.getDownloadLink')(
			context(ACCESS_TOKEN),
			{ exportId: 4012 },
		);
		expect(exported.downloadLink).toBe(signed);
	});
});

describe('review 4 rules (Y44, Y50, Y51, Y54-Y56, Y64, Y66)', () => {
	// "Vendor created notification payloads", word for word.
	const VENDOR_CREATED = {
		metadata: {
			eventId: '625947c4-8e6b-48f0-ae72-ea9c9375ec27',
			subscriptionId: 'f6d06930-e3e2-4509-be37-4dbda29efc6i',
			organizationId: '00802DEVKGROHKDIY4zyx',
			eventType: 'vendor.created',
			version: '1',
		},
		vendor: {
			id: '00902BILKFECNEV2oji1',
			name: 'Happy Music Supplies',
			shortName: 'Happy',
			archived: false,
			email: 'info@happymusicsupplies.org',
			phone: '9876543210',
			networkStatus: 'NOT_CONNECTED',
			accountNumber: 987000654,
			address: {
				line1: '123 Main St',
				line2: 'Suite 200',
				city: 'San Jose',
				stateOrProvince: 'CA',
				zipOrPostalCode: '95002',
				country: 'US',
			},
			paymentInformation: {
				payeeName: 'Happy Music Supplies',
				email: 'info@happymusicsupplies.org',
				payByType: 'CHECK',
				virtualCard: { status: 'UNKNOWN' },
			},
			additionalInfo: {
				taxId: '9998887777',
				taxIdType: 'SSN',
				track1099: true,
				leadTimeInDays: 10,
				combinePayments: true,
				companyName: 'Happy Music Supplies',
			},
			recurringPayments: false,
			billCurrency: 'USD',
			balance: { amount: 0 },
			autoPay: { enabled: false },
			createdTime: '2026-12-15T22:53:15.127+00:00',
			updatedTime: '2026-12-15T22:53:15.127+00:00',
		},
	};
	// "Bank account notification payloads", bank-account.created, word for word.
	const BANK_ACCOUNT_CREATED = {
		metadata: {
			eventId: '625947c4-8e6b-48f0-ae72-ea9c9375ec27',
			subscriptionId: 'f6d06930-e3e2-4509-be37-4dbda29efc6i',
			organizationId: '00802DEVKGROHKDIY4zyx',
			eventType: 'bank-account.created',
			version: '1',
		},
		'bank-account': {
			id: 'bac01123ABC456DEF789',
			archived: true,
			accountNumber: '*****2333',
			nameOnAccount: 'Noodle Soupsmith',
			routingNumber: '074000010',
			bankName: 'Chase',
			status: 'PENDING',
			createdBy: '00602NNWYXSZQYLTa41g',
			type: 'CHECKING',
			ownerType: 'BUSINESS',
			createdTime: '2026-12-16T23:15:23.127+00:00',
			updatedTime: '2026-12-16T23:15:23.127+00:00',
			default: { payables: false, receivables: false },
		},
	};

	it('masks tax IDs and routing numbers inside event-log payload strings (Y44, Y66)', async () => {
		respond([
			[200, { sessionId: 'sess-events', organizationId: ORG_ID }],
			[
				200,
				{
					results: [
						{
							id: VENDOR_CREATED.metadata.eventId,
							type: 'vendor.created',
							version: '1',
							subscriptionId: SUBSCRIPTION_ID,
							// "The payload is JSON escaped and presented as a string."
							payload: JSON.stringify(VENDOR_CREATED),
							createdTime: '2026-12-15T22:53:16.000+00:00',
						},
						{
							id: '625947c4-8e6b-48f0-ae72-ea9c9375ec28',
							type: 'bank-account.created',
							version: '1',
							subscriptionId: SUBSCRIPTION_ID,
							payload: JSON.stringify(BANK_ACCOUNT_CREATED),
							createdTime: '2026-12-16T23:15:24.000+00:00',
						},
					],
				},
			],
		]);
		const keys = keysOf({
			dev_key: DEV_KEY,
			username: 'contact@paperlessband.org',
			password: 'correct horse battery',
			organization_id: ORG_ID,
		});
		const key = await keyBuilder(
			{ tenantId: 'event-log', meteredOperationId: 'webhookEvents.list', keys },
			'endpoint',
		);
		const answer = await createBillcomOperation('webhookEvents.list')(
			context(key, keys, 'event-log'),
			{ subscriptionId: SUBSCRIPTION_ID },
		);
		const text = JSON.stringify(answer);
		expect(text).not.toContain('9998887777');
		expect(text).not.toContain('074000010');
		const [vendor, bank] = (answer.results ?? []).map((event) =>
			JSON.parse(String(event.payload)),
		);
		expect(vendor.vendor.additionalInfo).toMatchObject({
			taxId: '****7777',
			taxIdType: 'SSN',
		});
		expect(bank['bank-account'].routingNumber).toBe('****0010');
		expect(bank['bank-account'].accountNumber).toBe('****2333');
	});

	it("keeps the gateway's code and reads a message that is itself JSON (Y51)", async () => {
		respond([
			[
				403,
				[
					{
						code: 'FORBIDDEN',
						severity: 'ERROR',
						category: 'DOWNSTREAM',
						message:
							'{"message":"Forbidden","logref":null,"path":null,"_links":{"self":{"href":"/connect/v3/login/enterprise-organizations"}}}',
					},
				],
			],
		]);
		const failure = createBillcomOperation(
			'session.listEnterpriseOrganizations',
		)(context(ACCESS_TOKEN), {});
		await expect(failure).rejects.toThrow('BILL 403: FORBIDDEN: Forbidden');
		await expect(failure).rejects.not.toThrow('_links');
	});

	it('strips `code` and `secret` from a subscription receiver URL (Y50)', async () => {
		respond([
			[200, { sessionId: 'sess-sub', organizationId: ORG_ID }],
			[
				200,
				{
					id: SUBSCRIPTION_ID,
					name: 'Bill events',
					status: { enabled: true },
					events: [{ type: 'bill.created', version: '1' }],
					notificationUrl:
						'https://example.com/billmanagement?code=fn-key-9c1d7e&secret=rcv-3a8f&view=full',
				},
			],
		]);
		const keys = keysOf({
			dev_key: DEV_KEY,
			username: 'contact@paperlessband.org',
			password: 'correct horse battery',
			organization_id: ORG_ID,
		});
		const key = await keyBuilder(
			{
				tenantId: 'receiver-url',
				meteredOperationId: 'webhookSubscriptions.get',
				keys,
			},
			'endpoint',
		);
		const subscription = await createBillcomOperation(
			'webhookSubscriptions.get',
		)(context(key, keys, 'receiver-url'), { subscriptionId: SUBSCRIPTION_ID });
		expect(subscription.notificationUrl).toBe(
			'https://example.com/billmanagement?view=full',
		);
	});

	it('gives up once the retries would wait more than 60 s in all (Y64)', async () => {
		jest.useFakeTimers({
			doNotFake: ['nextTick', 'setImmediate', 'queueMicrotask'],
		});
		try {
			let calls = 0;
			jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
				calls += 1;
				return new Response(JSON.stringify({ message: 'Too Many Requests' }), {
					status: 429,
					headers: { 'content-type': 'application/json', 'retry-after': '40' },
				});
			});
			const failure = createBillcomOperation('vendors.get')(
				context(ACCESS_TOKEN),
				{ vendorId: VENDOR_ID },
			);
			failure.catch(() => undefined);
			await jest.advanceTimersByTimeAsync(40_000);
			await expect(failure).rejects.toThrow('BILL 429');
			// 40 s waited once; a second 40 s wait would pass 60 s in all.
			expect(calls).toBe(2);
		} finally {
			jest.useRealTimers();
		}
	});

	it('rates sign-ins, unrestorable archives and the invoice PDF upload by their effect', () => {
		const level = (id: string): { riskLevel: string; irreversible?: boolean } =>
			billcomEndpointMeta[id as keyof typeof billcomEndpointMeta];
		for (const id of [
			'customerContacts.create',
			'customerContacts.update',
			'customerContacts.archive',
			'customerContacts.restore',
			'attachments.uploadForInvoice',
		]) {
			expect([id, level(id).riskLevel]).toEqual([id, 'destructive']);
		}
		for (const id of [
			'vendorCredits.archive',
			'vendorCredits.archiveMany',
			'customerBankAccounts.archive',
		]) {
			expect([id, level(id).riskLevel, level(id).irreversible]).toEqual([
				id,
				'destructive',
				true,
			]);
		}
		// Y73: a PUT drops every line item left out; the rule PATCH replaces its lists in full.
		for (const id of [
			'creditMemos.replace',
			'creditMemos.replaceMany',
			'vendorCredits.replace',
			'vendorCredits.replaceMany',
			'spend.customFieldRules.update',
		]) {
			expect([id, level(id).riskLevel]).toEqual([id, 'destructive']);
		}
		// Y56: a download that returns the file is a read.
		expect(level('attachments.download').riskLevel).toBe('read');
		expect(level('documents.download').riskLevel).toBe('read');
	});
});

describe('echo scrub (Y78, Y79)', () => {
	it('matches secret keys on whole words only (Y78)', () => {
		for (const key of [
			'password',
			'accountNumber',
			'routing_number',
			'apiKey',
			'access_token',
			'otp_code',
			'phone',
			'contactEmail',
			'devKey',
		]) {
			expect([key, isSecretKey(key)]).toEqual([key, true]);
		}
		for (const key of [
			'max_tokens',
			'pageNumber',
			'country_code',
			'keyword',
			'invoiceNumber',
			'max',
			'photo',
		]) {
			expect([key, isSecretKey(key)]).toEqual([key, false]);
		}
	});

	it('keeps every word of the reason except the vendor name it sent (Y79)', async () => {
		// `US` is sent too and is a word of BILL's sentence, as is `Band` inside the name:
		// only the vendor name itself may go.
		respond([
			[
				400,
				[
					{
						timestamp: '2026-12-10T23:25:27.127+00:00',
						code: 'BDC_1001',
						severity: 'ERROR',
						category: 'DOWNSTREAM',
						message:
							'Vendor Paperless Band in US is missing a valid zipOrPostalCode',
					},
				],
			],
		]);
		const error = await failure(
			createBillcomOperation('vendors.create')(context(ACCESS_TOKEN), {
				name: 'Paperless Band',
				accountType: 'BUSINESS',
				address: {
					line1: '12 Pier Rd',
					city: 'Portland',
					zipOrPostalCode: '0',
					country: 'US',
				},
			}),
		);
		expect(error.message).toBe(
			'BILL 400: BDC_1001: Vendor [REDACTED] in US is missing a valid zipOrPostalCode',
		);
	});
});

describe('idempotency keys (Y70)', () => {
	const stored: Stored = {
		dev_key: DEV_KEY,
		username: 'ap@example.com',
		password: 'correct horse battery',
		organization_id: ORG_ID,
	};

	async function create(tenantId: string, idempotencyKey?: string) {
		const keys = keysOf({ ...stored });
		const key = await keyBuilder(
			{ tenantId, meteredOperationId: 'webhookSubscriptions.create', keys },
			'endpoint',
		);
		return createBillcomOperation('webhookSubscriptions.create')(
			context(key, keys, tenantId),
			{
				name: 'Bill events',
				status: { enabled: true },
				events: [{ type: 'bill.created', version: '1' }],
				notificationUrl: 'https://example.com/billmanagement',
				...(idempotencyKey ? { idempotencyKey } : {}),
			},
		);
	}

	it('names the key it sent when BILL answers 500, and sends no second create', async () => {
		respond([
			[200, { sessionId: 'sess-idem', organizationId: ORG_ID }],
			[
				500,
				[
					{
						timestamp: '2026-12-10T23:25:27.127+00:00',
						code: 'BDC_1001',
						severity: 'ERROR',
						category: 'DOWNSTREAM',
						message: 'Unexpected error',
					},
				],
			],
		]);
		const error = await create('idem-500').catch((e: unknown) => e);
		expect(error).toBeInstanceOf(Error);
		const sentKey = sent[1]?.headers.get('x-idempotent-key');
		expect(sentKey).toMatch(/^[0-9a-f-]{36}$/);
		expect((error as Error).message).toContain('BDC_1001: Unexpected error');
		expect((error as Error).message).toContain(`idempotencyKey ${sentKey}`);
		// A POST is never resent on a 5xx (Y61): sign-in plus one create.
		expect(sent).toHaveLength(2);
	});

	it('sends a key the caller gives unchanged and returns it', async () => {
		const given = '4f9c2b7e-1d3a-4e8b-9c6f-2a7d5e1b3c90';
		respond([
			[200, { sessionId: 'sess-given', organizationId: ORG_ID }],
			[
				200,
				{
					id: SUBSCRIPTION_ID,
					name: 'Bill events',
					organizationId: ORG_ID,
					status: { enabled: true, actor: 'CLIENT' },
					events: [{ type: 'bill.created', version: '1' }],
					notificationUrl: 'https://example.com/billmanagement',
					createdTime: '2026-12-10T23:25:27.127+00:00',
					securityKey: 'sk-one-time-1a2b3c4d5e6f',
				},
			],
		]);
		const answer = await create('idem-given', given);
		expect(sent[1]?.headers.get('x-idempotent-key')).toBe(given);
		expect(answer.idempotencyKey).toBe(given);
	});

	it('refuses a key that is not a UUID4, and names no key when nothing was sent', async () => {
		respond([[200, { sessionId: 'sess-not-uuid', organizationId: ORG_ID }]]);
		const error = await create('idem-not-uuid', 'retry-1').catch(
			(e: unknown) => e,
		);
		expect(error).toBeInstanceOf(Error);
		expect((error as Error).message).toContain('Invalid input for billcom');
		expect((error as Error).message).toContain('idempotencyKey');
		expect((error as Error).message).not.toContain('retry-1');
		expect((error as Error).message).not.toContain('if BILL got the call');
		// The key builder signed in; the create itself never went out.
		expect(sent.map((request) => request.url)).not.toContain(
			'https://gateway.prod.bill.com/connect-events/v3/subscriptions',
		);
	});
});

describe('two instances on one tenant name (CodeRabbit auth.ts:340)', () => {
	it('renews only the sign-in the refused call used', async () => {
		const SHARED = 'shared-tenant-y6';
		const signInA = keysOf({
			dev_key: DEV_KEY,
			username: 'ap@example.com',
			password: 'correct horse battery',
			organization_id: ORG_ID,
		});
		const signInB = keysOf({
			dev_key: DEV_KEY,
			username: 'ar@example.com',
			password: 'another horse battery',
			organization_id: ORG_ID,
		});
		const deferred = JSON.stringify({
			environment: 'production',
			deferred: true,
		});
		const list = createBillcomOperation('webhookSubscriptions.list');
		respond([
			[200, { sessionId: 'sess-a1', organizationId: ORG_ID }],
			[200, { results: [] }],
			[200, { sessionId: 'sess-b1', organizationId: ORG_ID }],
			[200, { results: [] }],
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
			[200, { sessionId: 'sess-a2', organizationId: ORG_ID }],
			[200, { results: [] }],
		]);
		await list(context(deferred, signInA, SHARED), {});
		await list(context(deferred, signInB, SHARED), {});
		await list(context(deferred, signInA, SHARED), {});
		// A's third call reuses A's session; when BILL refuses it, A signs in
		// again as A, never taking B's session.
		expect(sent.map((request) => request.headers.get('sessionid'))).toEqual([
			null,
			'sess-a1',
			null,
			'sess-b1',
			'sess-a1',
			null,
			'sess-a2',
		]);
		expect(JSON.parse(String(sent[5]?.body)).username).toBe('ap@example.com');
	});
});

describe('subscription signing keys (CodeRabbit operations.ts:553)', () => {
	it('drops a securityKey nested anywhere in an answer or event', () => {
		const masked = maskBillcomBankDetails({
			id: SUBSCRIPTION_ID,
			data: {
				subscription: { securityKey: 'sk-nested-9f8e7d', name: 'Bill events' },
			},
			items: [{ securityKey: 'sk-in-list-1a2b3c' }],
		});
		const text = JSON.stringify(masked);
		expect(text).not.toContain('sk-nested');
		expect(text).not.toContain('sk-in-list');
		expect(text).toContain('Bill events');
	});

	it('drops a securityKey inside a receipt (CodeRabbit mask.ts:83)', () => {
		const text = JSON.stringify(
			maskBillcomBankDetails({
				receipts: [
					{
						uuid: 'rcpt-1042',
						filename: 'receipt-1042.png',
						url: 'https://uploads.example.com/receipt-1042.png?X-Amz-Signature=abc',
						securityKey: 'sk-receipt-1a2b3c',
					},
				],
			}),
		);
		expect(text).not.toContain('sk-receipt');
		expect(text).not.toContain('X-Amz-Signature');
		expect(text).toContain('receipt-1042.png');
	});
});

describe('attachment and document downloads (Y54, Y55)', () => {
	const ATTACHMENT_ID = 'att01HQZKXWTRLPJM7b2c';
	const LINK = `https://gateway.prod.bill.com/connect/AttachDownload?id=${ATTACHMENT_ID}`;
	const PDF = new TextEncoder().encode('%PDF-1.7 W-9 Paperless Band');

	/** The attachment record ("Documents and attachments"), then `file` for the link. */
	function serve(downloadLink: string, file: Response) {
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
			sent.push({
				url: String(input),
				method: String(init?.method ?? 'GET'),
				headers: new Headers(init?.headers),
				body: init?.body,
			});
			if (sent.length === 1) {
				return Response.json({
					id: ATTACHMENT_ID,
					name: 'w9-paperless-band.pdf',
					createdTime: '2026-12-16T23:19:20.000+00:00',
					downloadLink,
				});
			}
			return file;
		});
	}

	it('reads the attachment, fetches its link with the credential and returns the file', async () => {
		serve(
			LINK,
			new Response(PDF, {
				status: 200,
				headers: { 'content-type': 'application/pdf' },
			}),
		);
		const file = await createBillcomOperation('attachments.download')(
			context(ACCESS_TOKEN),
			{ attachmentId: ATTACHMENT_ID },
		);
		expect(sent.map((request) => request.url)).toEqual([
			`https://gateway.prod.bill.com/connect/v3/attachments/${ATTACHMENT_ID}`,
			LINK,
		]);
		expect(sent[1]?.headers.get('authorization')).toBe(
			`Bearer ${ACCESS_TOKEN}`,
		);
		expect(file).toMatchObject({
			contentType: 'application/pdf',
			byteLength: PDF.byteLength,
			filename: 'w9-paperless-band.pdf',
			contentBase64: Buffer.from(PDF).toString('base64'),
		});
	});

	it('never sends the credential to a link outside bill.com', async () => {
		serve('https://files.example.net/w9.pdf', new Response(PDF));
		await expect(
			createBillcomOperation('attachments.download')(context(ACCESS_TOKEN), {
				attachmentId: ATTACHMENT_ID,
			}),
		).rejects.toThrow('not an https bill.com address');
		expect(sent).toHaveLength(1);
	});

	it.each([
		[403, "BILL refused the attachment's downloadLink (HTTP 403)"],
		[404, "BILL answered 404 for the attachment's downloadLink"],
		[500, "BILL answered HTTP 500 for the attachment's downloadLink"],
	])('keeps the reason of a %i (Y55)', async (status, reason) => {
		serve(LINK, new Response('nope', { status }));
		await expect(
			createBillcomOperation('attachments.download')(context(ACCESS_TOKEN), {
				attachmentId: ATTACHMENT_ID,
			}),
		).rejects.toThrow(reason);
	});

	it('refuses a file over 25 MiB without reading it (Y55)', async () => {
		serve(
			LINK,
			new Response(PDF, {
				status: 200,
				headers: { 'content-length': String(30 * 1024 * 1024) },
			}),
		);
		await expect(
			createBillcomOperation('attachments.download')(context(ACCESS_TOKEN), {
				attachmentId: ATTACHMENT_ID,
			}),
		).rejects.toThrow('over the 25 MiB download limit');
	});

	it('says a document still being processed has no link yet', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () =>
				Response.json({ id: '0du01QWZKRXTLPJM5j7d', name: 'invoice-1042.pdf' }),
			);
		await expect(
			createBillcomOperation('documents.download')(context(ACCESS_TOKEN), {
				documentId: '0du01QWZKRXTLPJM5j7d',
			}),
		).rejects.toThrow('has none yet');
	});
});
