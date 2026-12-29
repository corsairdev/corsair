import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { searchapi } from './index';

// A call on Corsair's key, through the path customers use: createCorsair with
// Hub configured. Core asks Hub for the key itself and never runs the plugin's
// keyBuilder, so this checks what Hub is asked, what the provider receives, and
// what usage goes back to Hub for a per-unit price.

const HUB_URL = 'https://hub.test';
const PROVIDER = 'https://www.searchapi.io/';

// `unknown` because request bodies are parsed JSON, read with matchers.
type Sent = { url: string; body: Record<string, unknown>; headers: Headers };

// `unknown` because each test answers the provider call with its own JSON shape.
function mockNetwork(
	providerReply: unknown,
	hubExtra: Record<string, unknown> = {},
) {
	const sent: Sent[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const url = String(input instanceof Request ? input.url : input);
		const raw = init?.body;
		sent.push({
			url,
			body: typeof raw === 'string' && raw ? JSON.parse(raw) : {},
			headers: new Headers(init?.headers),
		});
		// `unknown` because each route answers its own JSON shape.
		let body: unknown = {};
		if (url.endsWith('/managed-pricing/credentials')) {
			body = {
				api_key: 'searchapi-hub-minted-key',
				expires_in: 300,
				...hubExtra,
			};
		} else if (url.endsWith('/managed-pricing/job-kinds')) {
			body = { kinds: [] };
		} else if (url.startsWith(PROVIDER)) {
			body = providerReply;
		}
		return new Response(JSON.stringify(body), {
			status: 200,
			headers: { 'content-type': 'application/json' },
		});
	});
	return {
		toHub: () =>
			sent.filter((s) => s.url.endsWith('/managed-pricing/credentials')),
		outcomes: () =>
			sent.filter((s) => s.url.endsWith('/managed-pricing/usage/outcome')),
		toProvider: () => sent.filter((s) => s.url.startsWith(PROVIDER)),
	};
}

async function createClient() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'searchapi', 'default');
	const corsair = createCorsair({
		plugins: [searchapi({ authType: 'managed_pricing' })],
		database: testDb.db,
		kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
		hub: {
			projectApiKey: 'ck_dev_test',
			signingSecret: 'signing-secret',
			apiUrl: HUB_URL,
			// A ck_dev_ key would otherwise start the dev tunnel, whose
			// background retries outlive the test.
			tunnel: false,
		},
	});
	return { corsair, testDb };
}

beforeEach(() => {
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	// Hub config starts core's connect loop, which warns about workflows.
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.restoreAllMocks();
});

const reply = {
	search_metadata: { id: 'search_1', status: 'Success' },
	search_parameters: { engine: 'google', q: 'coffee' },
	organic_results: [
		{ position: 1, title: 'Coffee', link: 'https://example.com' },
	],
};

describe('searchapi with no key saved', () => {
	it('finds engines, and asks for a key only when a search runs', async () => {
		const net = mockNetwork(reply);
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'searchapi', 'default');
		const corsair = createCorsair({
			plugins: [searchapi()],
			database: testDb.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		try {
			const { engines } = await corsair.searchapi.api.engines.list({
				search: 'google flights',
			});
			expect(engines[0]?.id).toBe('google_flights');
			const { engine } = await corsair.searchapi.api.engines.get({
				engine: 'google_flights',
			});
			expect(engine.params.length).toBeGreaterThan(0);
			await expect(
				corsair.searchapi.api.searches.run({ engine: 'google', q: 'coffee' }),
			).rejects.toThrow();
			expect(net.toProvider()).toHaveLength(0);
		} finally {
			testDb.cleanup();
		}
	});
});

describe('searchapi on managed pricing', () => {
	it('asks Hub for a key for the operation and sends that key in the header', async () => {
		const net = mockNetwork(reply);
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.searchapi.api.searches.run({
				engine: 'google',
				q: 'coffee',
			});
			expect(result.results[0]?.title).toBe('Coffee');
			const hub = net.toHub();
			expect(hub).toHaveLength(1);
			expect(hub[0]?.body).toEqual(
				expect.objectContaining({
					plugin: 'searchapi',
					operation: 'searches.run',
				}),
			);
			const calls = net.toProvider();
			expect(calls).toHaveLength(1);
			expect(calls[0]?.headers.get('authorization')).toBe(
				'Bearer searchapi-hub-minted-key',
			);
			expect(calls[0]?.url).not.toContain('minted-key');
		} finally {
			testDb.cleanup();
		}
	});

	it('reports a malformed reply as failed, so Hub gives the charge back', async () => {
		const net = mockNetwork({});
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.searchapi.api.searches.run({ engine: 'google', q: 'coffee' }),
			).rejects.toThrow();
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'failed' }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('looks an engine up without calling SearchAPI', async () => {
		const net = mockNetwork({});
		const { corsair, testDb } = await createClient();
		try {
			const { engines } = await corsair.searchapi.api.engines.list({
				search: 'tiktok comments',
			});
			expect(engines[0]?.id).toBe('tiktok_comments');
			expect(net.toProvider()).toHaveLength(0);
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses an explicit key together with managed_pricing', () => {
		expect(() =>
			searchapi({ authType: 'managed_pricing', key: 'own-key' }),
		).toThrow(/managed_pricing/);
	});
});
