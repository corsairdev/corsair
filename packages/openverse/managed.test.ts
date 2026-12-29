import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { openverse } from './index';

// Calls on Corsair's Openverse application, through the path customers use:
// createCorsair with Hub configured. Core asks Hub for the key itself and never
// runs the plugin's keyBuilder.
const HUB = 'https://hub.test';
const API = 'https://api.openverse.org/v1/';
const id = 'c9506407-6291-47b6-9faf-30906bd41a87';
type Sent = { url: string; body: string; headers: Headers };

function mockNetwork(
	hubKey = JSON.stringify({ clientId: 'app', clientSecret: 'app-secret' }),
) {
	const sent: Sent[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const url = String(input instanceof Request ? input.url : input);
		sent.push({
			url,
			body: String(init?.body ?? ''),
			headers: new Headers(init?.headers),
		});
		let body: object = {};
		if (url.endsWith('/managed-pricing/credentials'))
			body = { api_key: hubKey, expires_in: 300 };
		else if (url.endsWith('/managed-pricing/job-kinds')) body = { kinds: [] };
		else if (url === API + 'auth_tokens/token/')
			body = {
				access_token: 'shared-token',
				token_type: 'Bearer',
				expires_in: 3600,
			};
		else if (url === API + 'images/stats/') body = [];
		return new Response(JSON.stringify(body), {
			headers: { 'content-type': 'application/json' },
		});
	});
	const to = (prefix: string) => sent.filter((s) => s.url.startsWith(prefix));
	return {
		hub: () => to(HUB + '/').filter((s) => s.url.endsWith('/credentials')),
		tokens: () => to(API + 'auth_tokens/'),
		calls: () => to(API).filter((s) => !s.url.includes('auth_tokens')),
	};
}

async function client() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'openverse', 'default');
	return createCorsair({
		plugins: [openverse({ authType: 'managed_pricing' })],
		database: testDb.db,
		kek: '0123456789abcdef0123456789abcdef',
		hub: {
			projectApiKey: 'ck_dev_test',
			signingSecret: 'signing-secret',
			apiUrl: HUB,
			tunnel: false,
		},
	}).openverse.api;
}

beforeEach(() => {
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});
afterEach(() => jest.restoreAllMocks());

it("runs on Corsair's application, one Hub key per call and one token for all", async () => {
	const net = mockNetwork();
	const api = await client();
	await api.images.sources({});
	await api.images.sources({});
	expect(net.hub().map((s) => JSON.parse(s.body))).toEqual([
		expect.objectContaining({
			plugin: 'openverse',
			operation: 'images.sources',
		}),
		expect.objectContaining({
			plugin: 'openverse',
			operation: 'images.sources',
		}),
	]);
	expect(net.tokens()).toHaveLength(1);
	expect(net.tokens()[0]?.body).toBe(
		'client_id=app&client_secret=app-secret&grant_type=client_credentials',
	);
	expect(net.calls()).toHaveLength(2);
	for (const call of net.calls()) {
		expect(call.headers.get('authorization')).toBe('Bearer shared-token');
		expect(JSON.stringify([call.url, call.body])).not.toContain('app-secret');
	}
});

it('sends no report and reads no usage as Corsair', async () => {
	const net = mockNetwork();
	const api = await client();
	const problem = { id, reason: 'other', description: 'Wrong title' } as const;
	await expect(api.images.report(problem)).rejects.toThrow(/your own/);
	await expect(api.audio.report(problem)).rejects.toThrow(/your own/);
	await expect(api.account.rateLimit({})).rejects.toThrow(/your own/);
	expect(net.tokens()).toHaveLength(0);
	expect(net.calls()).toHaveLength(0);
});

it.each(['a-bare-secret', '{"clientId":"app"}'])(
	'refuses an incomplete Hub credential without repeating it',
	async (hubKey) => {
		const net = mockNetwork(hubKey);
		const api = await client();
		await expect(api.images.sources({})).rejects.toThrow(
			"Corsair's Openverse credentials are incomplete",
		);
		expect(net.tokens()).toHaveLength(0);
		expect(net.calls()).toHaveLength(0);
	},
);

it('refuses your own credentials beside managed pricing', () => {
	expect(() => openverse({ authType: 'managed_pricing', key: 'mine' })).toThrow(
		/managed_pricing/,
	);
	expect(() =>
		openverse({ authType: 'managed_pricing', clientId: 'mine' }),
	).toThrow(/managed_pricing/);
});
