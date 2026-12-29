// Y65: each route's credential, through the real key builder with every credential kind
// stored. Sources: the reference pages of "Get list of enterprise organizations" ("This
// endpoint requires an `Authorization` bearer token. It does not accept `sessionId` and
// `devKey`"), the Spend & Expense notification payload pages ("When you create a subscription
// (`POST v3/subscriptions`) for a Spend & Expense event, the Spend & Expense `apiToken` header
// value is required") and "Work with BILL webhooks" (its Spend & Expense request, word for
// word). The two health checks document no credential and answer 200 without one.
import { AuthMissingError } from 'corsair/core';
import { createBillcomOperation } from './endpoints';
import type { BillcomContext } from './index';
import { billcom } from './index';

const ACCESS_TOKEN = 'at-minted-6e1f9b3d7a';
const SESSION_ID = 'sess-signed-in-2b7d9f';
const DEV_KEY = '01ZKQWRXTLPJM4DEVKEY8Q2';
const SPEND_TOKEN = 'se-token-8a3c5e7f1d';
const ORG_ID = '00802DEVKGROHKDIY4zy';
const TOKEN_URL = 'https://auth.bill.com/authx/token';
const LOGIN_URL = 'https://gateway.prod.bill.com/connect/v3/login';

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];
let tokensMinted = 0;
let signIns = 0;

/**
 * The token endpoint and the sign-in answer for themselves (counted apart);
 * every other call gets the next reply.
 */
function respond(replies: Array<[number, unknown]>) {
	let call = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const url = String(input);
		if (url === TOKEN_URL) {
			tokensMinted += 1;
			return Response.json({
				access_token: `${ACCESS_TOKEN}-${tokensMinted}`,
				token_type: 'Bearer',
				expires_in: 3600,
			});
		}
		if (url === LOGIN_URL) {
			signIns += 1;
			return Response.json({ sessionId: SESSION_ID, organizationId: ORG_ID });
		}
		sent.push({
			url,
			method: String(init?.method ?? 'GET'),
			headers: new Headers(init?.headers),
			body: init?.body,
		});
		const [status, body] = replies[Math.min(call++, replies.length - 1)] ?? [
			200,
			{},
		];
		return Response.json(body, { status });
	});
}

beforeEach(() => {
	sent = [];
	tokensMinted = 0;
	signIns = 0;
});
afterEach(() => jest.restoreAllMocks());

// `unknown` because the key builder is read off the plugin object without its generics.
type KeyBuilder = (ctx: unknown, source: string) => Promise<string>;
const keyBuilder = billcom().keyBuilder as unknown as KeyBuilder;

type Stored = Record<string, string>;
const EVERYTHING: Stored = {
	environment: 'production',
	client_id: 'devapp-7f3c2a91d7e4',
	api_key: 'cs-4b7e1d9c2a6f8053e1d7a9b2',
	dev_key: DEV_KEY,
	username: 'contact@paperlessband.org',
	password: 'correct horse battery',
	organization_id: ORG_ID,
	spend_api_token: SPEND_TOKEN,
};

function keysOf(stored: Stored) {
	const get = (name: string) => async () => stored[name] ?? null;
	return {
		get_api_key: get('api_key'),
		get_client_id: get('client_id'),
		get_environment: get('environment'),
		get_dev_key: get('dev_key'),
		get_username: get('username'),
		get_password: get('password'),
		get_organization_id: get('organization_id'),
		get_spend_api_token: get('spend_api_token'),
		get_webhook_signature: get('webhook_signature'),
		set_webhook_signature: async (value: string) => {
			stored.webhook_signature = value;
		},
	};
}

/** A call made the way core makes it: the key builder first, then the operation. */
async function call(
	id: Parameters<typeof createBillcomOperation>[0],
	input: unknown,
	stored: Stored,
	tenantId: string,
) {
	const keys = keysOf(stored);
	const key = await keyBuilder(
		{ tenantId, keys, meteredOperationId: id },
		'endpoint',
	);
	const ctx = {
		key,
		keys,
		tenantId,
		options: {},
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as BillcomContext;
	return createBillcomOperation(id)(ctx, input as never);
}

function auth(headers: Headers | undefined) {
	return {
		authorization: headers?.get('authorization') ?? undefined,
		sessionId: headers?.get('sessionid') ?? undefined,
		devKey: headers?.get('devkey') ?? undefined,
		apiToken: headers?.get('apitoken') ?? undefined,
	};
}

describe('credentials per route (Y65), every credential kind stored', () => {
	it('lists enterprise organizations with the Bearer token and no session', async () => {
		respond([[200, { results: [] }]]);
		await call(
			'session.listEnterpriseOrganizations',
			{},
			{ ...EVERYTHING },
			'enterprise',
		);
		expect(sent[0]?.url).toBe(
			'https://gateway.prod.bill.com/connect/v3/login/enterprise-organizations',
		);
		expect(auth(sent[0]?.headers)).toEqual({
			authorization: `Bearer ${ACCESS_TOKEN}-1`,
			sessionId: undefined,
			devKey: undefined,
			apiToken: undefined,
		});
		expect(signIns).toBe(0);
	});

	it('subscribes to Spend & Expense events with the apiToken only, without signing in', async () => {
		respond([
			[
				200,
				{
					id: 'f6d06930-e3e2-4509-be37-4dbda29efc6a',
					name: 'Bill management',
					status: { enabled: true },
					events: [{ type: 'spend.transaction.updated', version: '1' }],
					notificationUrl: 'https://example.com/billmanagement',
					securityKey: 'sk-one-time-3e9b1d7f',
				},
			],
		]);
		const stored = { ...EVERYTHING };
		// "Work with BILL webhooks", Subscribe to Spend & Expense API events.
		const answer = await call(
			'webhookSubscriptions.create',
			{
				name: 'Bill management',
				status: { enabled: true },
				events: [{ type: 'spend.transaction.updated', version: '1' }],
				notificationUrl: 'https://example.com/billmanagement',
			},
			stored,
			'spend-create',
		);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			'https://gateway.prod.bill.com/connect-events/v3/subscriptions',
		);
		expect(auth(sent[0]?.headers)).toEqual({
			authorization: undefined,
			sessionId: undefined,
			devKey: undefined,
			apiToken: SPEND_TOKEN,
		});
		expect(signIns).toBe(0);
		expect(tokensMinted).toBe(0);
		expect(answer).toMatchObject({ securityKeyStored: true });
	});

	it('subscribes to AP/AR events with the developer-key session', async () => {
		respond([
			[
				200,
				{
					id: 'f6d06930-e3e2-4509-be37-4dbda29efc6b',
					name: 'Bill events',
					status: { enabled: true },
					events: [{ type: 'bill.created', version: '1' }],
					notificationUrl: 'https://example.com/billmanagement',
					securityKey: 'sk-one-time-5a2c8e',
				},
			],
		]);
		await call(
			'webhookSubscriptions.create',
			{
				name: 'Bill events',
				status: { enabled: true },
				events: [{ type: 'bill.created', version: '1' }],
				notificationUrl: 'https://example.com/billmanagement',
			},
			{ ...EVERYTHING },
			'apar-create',
		);
		expect(auth(sent[0]?.headers)).toEqual({
			authorization: undefined,
			sessionId: SESSION_ID,
			devKey: DEV_KEY,
			apiToken: undefined,
		});
		expect(signIns).toBe(1);
	});

	it('takes `product` on routes whose body names no events, and never sends it', async () => {
		respond([[200, { results: [] }]]);
		await call(
			'webhookSubscriptions.list',
			{ product: 'spend', max: 20 },
			{ ...EVERYTHING },
			'spend-list',
		);
		const url = new URL(String(sent[0]?.url));
		expect(url.pathname).toBe('/connect-events/v3/subscriptions');
		expect(url.searchParams.has('product')).toBe(false);
		expect(url.searchParams.get('max')).toBe('20');
		expect(auth(sent[0]?.headers).apiToken).toBe(SPEND_TOKEN);
		expect(signIns).toBe(0);
	});

	it('refuses a subscription that mixes Spend & Expense and AP/AR events before calling BILL', async () => {
		respond([[200, {}]]);
		await expect(
			call(
				'webhookSubscriptions.create',
				{
					name: 'Everything',
					status: { enabled: true },
					events: [
						{ type: 'bill.created', version: '1' },
						{ type: 'spend.transaction.updated', version: '1' },
					],
					notificationUrl: 'https://example.com/billmanagement',
				},
				{ ...EVERYTHING },
				'mixed',
			),
		).rejects.toThrow('not both');
		expect(sent).toHaveLength(0);
		expect(signIns).toBe(0);
	});

	it('asks for the Spend & Expense token when only a sign-in is stored', async () => {
		respond([[200, {}]]);
		const { spend_api_token: _token, ...signInOnly } = EVERYTHING;
		const failure = call(
			'webhookSubscriptions.list',
			{ product: 'spend' },
			signInOnly,
			'no-spend-token',
		);
		await expect(failure).rejects.toBeInstanceOf(AuthMissingError);
		await expect(failure).rejects.toThrow('spend_api_token');
		expect(sent).toHaveLength(0);
	});

	it('calls the health checks with no credential and mints nothing', async () => {
		respond([
			[200, { status: 'ok' }],
			[
				200,
				{
					appId: 'connect-events/v3',
					appEnv: 'appstage',
					appVersion: 'latest',
					bdcRegion: 'us',
				},
			],
		]);
		await call('health.check', {}, {}, 'health');
		await call('health.checkWebhooks', {}, {}, 'health');
		expect(sent.map((request) => new URL(request.url).pathname)).toEqual([
			'/connect/v3/health',
			'/connect-events/v3/health',
		]);
		for (const request of sent) {
			expect(auth(request.headers)).toEqual({
				authorization: undefined,
				sessionId: undefined,
				devKey: undefined,
				apiToken: undefined,
			});
		}
		expect(tokensMinted + signIns).toBe(0);
	});

	it('mints a new token after BILL refuses one with 401 (Y63)', async () => {
		respond([
			[401, { message: 'Unauthorized' }],
			[200, { results: [] }],
		]);
		const stored = { ...EVERYTHING };
		await expect(
			call('bills.list', { max: 20 }, stored, 'revoked'),
		).rejects.toThrow('BILL 401: Unauthorized');
		await call('bills.list', { max: 20 }, stored, 'revoked');
		expect(tokensMinted).toBe(2);
		expect(auth(sent[1]?.headers).authorization).toBe(
			`Bearer ${ACCESS_TOKEN}-2`,
		);
	});
});
