import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { voyage } from './index';

// A call on Corsair's key, through the path customers use: createCorsair with
// Hub configured. Core asks Hub for the key itself and never runs the plugin's
// keyBuilder, so this checks what Hub is asked, what the provider receives, and
// what usage goes back to Hub for a per-unit price.

const HUB_URL = 'https://hub.test';
const PROVIDER = 'https://api.voyageai.com/';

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
			body = { api_key: 'voyage-hub-minted-key', expires_in: 300, ...hubExtra };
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
	await createIntegrationAndAccount(testDb.db, 'voyage', 'default');
	const corsair = createCorsair({
		plugins: [voyage({ authType: 'managed_pricing' })],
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

describe('voyage on managed pricing', () => {
	it('asks Hub for a key for the operation and sends that key to the provider', async () => {
		const net = mockNetwork({
			object: 'list',
			data: [{ object: 'embedding', embedding: [0.1, 0.2], index: 0 }],
			model: 'voyage-3.5',
			usage: { total_tokens: 4 },
		});
		const { corsair, testDb } = await createClient();
		try {
			await corsair.voyage.api.embed.create({
				model: 'voyage-3.5',
				input: 'hello world',
			});
			const hub = net.toHub();
			expect(hub).toHaveLength(1);
			expect(hub[0]?.body).toEqual(
				expect.objectContaining({
					plugin: 'voyage',
					operation: 'embed.create',
				}),
			);
			const calls = net.toProvider();
			expect(calls).toHaveLength(1);
			expect(calls[0]?.headers.get('authorization')).toBe(
				'Bearer voyage-hub-minted-key',
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('asks Hub per operation, so each op is priced on its own', async () => {
		const net = mockNetwork({});
		const { corsair, testDb } = await createClient();
		try {
			await corsair.voyage.api.rerank
				.create({ model: 'rerank-2.5', query: 'q', documents: ['a'] })
				.catch(() => undefined);
			expect(net.toHub()[0]?.body).toEqual(
				expect.objectContaining({
					plugin: 'voyage',
					operation: 'rerank.create',
				}),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('reports what the call used when Hub prices it per unit', async () => {
		const net = mockNetwork(
			{
				object: 'list',
				data: [{ object: 'embedding', embedding: [0.1, 0.2], index: 0 }],
				model: 'voyage-3.5',
				usage: { total_tokens: 4 },
			},
			{ usage_path: 'tokens' },
		);
		const { corsair, testDb } = await createClient();
		try {
			await corsair.voyage.api.embed.create({
				model: 'voyage-3.5',
				input: 'hello world',
			});
			const outcomes = net.outcomes();
			expect(outcomes).toHaveLength(1);
			expect(outcomes[0]?.body).toEqual(
				expect.objectContaining({
					outcome: 'succeeded',
					usage: { units: 4 },
				}),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('reports a malformed reply as failed, so Hub gives the charge back', async () => {
		const net = mockNetwork({});
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.voyage.api.embed.create({
					model: 'voyage-3.5',
					input: 'hello world',
				}),
			).rejects.toThrow();
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'failed' }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses an explicit key together with managed_pricing', () => {
		expect(() =>
			voyage({ authType: 'managed_pricing', key: 'own-key' }),
		).toThrow(/managed_pricing/);
	});
});
