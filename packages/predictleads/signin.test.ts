import { AuthMissingError, createCorsair } from 'corsair/core';
import { predictleads } from './index';
import type { AuthType, Sent } from './signin-test-support';
import {
	accountDatabase,
	bearer,
	FRESH,
	hub,
	kek,
	mockVendor,
	STORED,
	saveCredentials,
} from './signin-test-support';

const TOKEN_URL = 'https://oauth.predictleads.com/token';
const FOLLOW = { company_id_or_domain: 'example.org' };

let cleanup: (() => void) | undefined;

async function connect(
	authType: Exclude<AuthType, 'oauth_2'>,
	reply: (sent: Sent) => Response,
) {
	const testDb = await accountDatabase('predictleads');
	cleanup = () => testDb.cleanup();
	const corsair = createCorsair({
		plugins: [
			predictleads({
				authType,
				// Neither the pair nor the proxy in the options may touch a sign-in.
				...(authType === 'api_key'
					? {}
					: {
							key: 'options-key',
							apiToken: 'options-token',
							baseUrl: 'https://proxy.test',
							authMode: 'client_credentials',
						}),
				permissions: { mode: 'open' },
			}),
		],
		database: testDb.db,
		kek,
		hub,
	});
	const { keys } = corsair.predictleads;
	await saveCredentials(corsair.keys.predictleads, keys, authType);
	if (authType === 'api_key') {
		// Only an API key account has this setter.
		await (
			keys as unknown as { set_api_token: (value: string) => Promise<void> }
		).set_api_token('stored-token');
	}
	return { api: corsair.predictleads.api, ...mockVendor(TOKEN_URL, reply) };
}

afterEach(() => {
	jest.restoreAllMocks();
	cleanup?.();
	cleanup = undefined;
});

const failure = (type: string, status: number) => () =>
	Response.json({ error: { type, message: 'no' } }, { status });
const refused = failure('unauthorized', 401);
const denied = failure('forbidden', 403);
const followed = () => Response.json({ success: { message: 'Followed' } });
const whenFresh = (reply: () => Response) => (request: Sent) =>
	bearer(request) === `Bearer ${FRESH}` ? reply() : refused();
const keyHeaders = (sent: Sent) => [
	sent.headers.get('x-api-key'),
	sent.headers.get('x-api-token'),
];

it('keeps the API key as the default and describes the PredictLeads sign-in', () => {
	expect(predictleads().options?.authType).toBe('api_key');
	expect(predictleads().oauthConfig).toEqual({
		providerName: 'PredictLeads',
		authUrl: 'https://oauth.predictleads.com/authorization',
		tokenUrl: TOKEN_URL,
		scopes: ['openid', 'api__read', 'api__write'],
		// The site its REST API is on, not the MCP server.
		authParams: { resource: 'https://predictleads.com' },
		requiresRegisteredRedirect: true,
		pkce: true,
	});
});

describe('signed in', () => {
	it('sends one Bearer token, no key headers, and only to PredictLeads', async () => {
		const { api, sent, renewals } = await connect('managed', followed);
		await api.companies.follow(FOLLOW);
		expect(sent.map(bearer)).toEqual([`Bearer ${STORED.token}`]);
		expect(sent.map(keyHeaders)).toEqual([[null, null]]);
		expect(sent[0]?.url).toBe(
			'https://predictleads.com/api/v3/companies/example.org/follow',
		);
		expect(renewals).toHaveLength(0);
	});

	it('renews once on a 401 and repeats only that write', async () => {
		const { api, sent, renewals } = await connect(
			'managed',
			whenFresh(followed),
		);
		await api.companies.follow(FOLLOW);
		expect(sent.map(bearer)).toEqual([
			`Bearer ${STORED.token}`,
			`Bearer ${FRESH}`,
		]);
		expect(sent.map(({ method }) => method)).toEqual(['POST', 'POST']);
		expect(sent[1]?.url).toBe(sent[0]?.url);
		expect(renewals.map(({ url }) => url)).toEqual([
			'https://hub.test/oauth/refresh',
		]);
	});

	it('stops after a second 401, for reads and writes', async () => {
		const { api, sent, renewals } = await connect('managed', refused);
		await expect(api.companies.follow(FOLLOW)).rejects.toMatchObject({
			status: 401,
		});
		expect(sent).toHaveLength(2);
		await expect(api.account.getUsage({})).rejects.toMatchObject({
			status: 401,
		});
		expect(sent).toHaveLength(4);
		expect(renewals).toHaveLength(2);
	});

	it('explains a refusal, sends it once and keeps the token out of the error', async () => {
		const { api, sent } = await connect('managed', () =>
			Response.json(
				{ error: { type: 'forbidden', message: `no ${STORED.token}` } },
				{ status: 403 },
			),
		);
		const error = await api.companies
			.follow(FOLLOW)
			// `unknown` because a rejection can be anything; the next lines check it.
			.catch((caught: unknown) => caught as Error);
		expect(error).toMatchObject({ status: 403 });
		expect(String(error)).toMatch(/connect with a PredictLeads API key/);
		expect(String(error)).not.toContain(STORED.token);
		expect(sent).toHaveLength(1);
	});
});

it('sends a stored key and token as before, never renews them and adds no hint', async () => {
	const { api, sent, renewals } = await connect('api_key', (request) =>
		request.method === 'POST' ? denied() : refused(),
	);
	await expect(api.account.getUsage({})).rejects.toMatchObject({ status: 401 });
	const error = await api.companies
		.follow(FOLLOW)
		// `unknown` because a rejection can be anything; the next line reads its text.
		.catch((caught: unknown) => caught as Error);
	expect(String(error)).not.toContain('Sign in');
	expect(sent.map(keyHeaders)).toEqual([
		[STORED.key, 'stored-token'],
		[STORED.key, 'stored-token'],
	]);
	expect(sent.map(bearer)).toEqual([null, null]);
	expect(renewals).toHaveLength(0);
});

it('asks to connect when a sign-in has no token, even with a key in the options', async () => {
	const ctx = {
		authType: 'managed',
		tenantId: 'default',
		hub,
		keys: {
			get_access_token: async () => null,
			get_refresh_token: async () => null,
			get_expires_at: async () => null,
			get_api_key: async () => STORED.key,
			get_api_token: async () => 'stored-token',
		},
	};
	await expect(
		// The fake context only has the fields the key builder and core read.
		predictleads({
			authType: 'managed',
			key: 'options-key',
			apiToken: 'options-token',
		}).keyBuilder?.(ctx as never, 'endpoint'),
	).rejects.toBeInstanceOf(AuthMissingError);
});

it('checks webhooks with the signing token either way', async () => {
	for (const authType of ['api_key', 'managed'] as const) {
		const ctx = {
			authType,
			keys: { get_webhook_signature: async () => 'signing-token' },
		};
		await expect(
			// The fake context only has the field a webhook reads.
			predictleads({ authType }).keyBuilder?.(ctx as never, 'webhook'),
		).resolves.toBe('signing-token');
	}
});

it('asks to connect an account nobody has connected yet', async () => {
	const authType = 'managed';
	const testDb = await accountDatabase('predictleads');
	cleanup = () => testDb.cleanup();
	const { sent } = mockVendor(TOKEN_URL, () => Response.json({}));
	const corsair = createCorsair({
		plugins: [predictleads({ authType, permissions: { mode: 'open' } })],
		database: testDb.db,
		kek,
		hub,
	});
	await expect(
		corsair.predictleads.api.account.getUsage({}),
	).rejects.toBeInstanceOf(AuthMissingError);
	expect(sent).toHaveLength(0);
});
