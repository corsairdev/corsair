import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { crawl4ai } from './index';

// A call on Corsair's key, through the path customers use: createCorsair with
// Hub configured. Core asks Hub for the key itself and never runs the plugin's
// keyBuilder, so this checks what Hub is asked, what Crawl4AI Cloud receives,
// what usage goes back to Hub for a per-credit price, and that server.* never
// sends Corsair's key anywhere.

const HUB_URL = 'https://hub.test';
const CLOUD = 'https://api.crawl4ai.com/';
const HUB_ORIGIN = new URL(HUB_URL).origin;
const CLOUD_ORIGIN = new URL(CLOUD).origin;

// Compare whole origins: a prefix check would also match https://hub.test.evil.com.
function originOf(url: string): string {
	return new URL(url).origin;
}

// `unknown` because request bodies are parsed JSON, read with matchers.
type Sent = { url: string; body: Record<string, unknown>; headers: Headers };

// A cloud.scrape answer as the Cloud sends it (shape seen in Crawl4AI's docs:
// every run carries what it cost as usage.credits).
const SCRAPE_REPLY = {
	tool: 'scrape',
	request_id: 'req_1',
	took_ms: 312,
	usage: { credits: 0.1 },
	data: { ok: true, markdown: '# Example Domain', content_hash: 'h1' },
};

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
				api_key: 'crawl4ai-hub-minted-key',
				expires_in: 300,
				...hubExtra,
			};
		} else if (url.endsWith('/managed-pricing/job-kinds')) {
			body = { kinds: [] };
		} else if (originOf(url) === CLOUD_ORIGIN) {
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
		toCloud: () => sent.filter((s) => originOf(s.url) === CLOUD_ORIGIN),
		// Anything that is neither Hub nor the Cloud: a server address.
		elsewhere: () =>
			sent.filter(
				(s) =>
					originOf(s.url) !== HUB_ORIGIN && originOf(s.url) !== CLOUD_ORIGIN,
			),
		withKey: () =>
			sent.filter(
				(s) =>
					s.headers.get('authorization') === 'Bearer crawl4ai-hub-minted-key',
			),
	};
}

async function createClient() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'crawl4ai', 'default');
	const corsair = createCorsair({
		plugins: [crawl4ai({ authType: 'managed_pricing' })],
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

describe('crawl4ai on managed pricing', () => {
	it('asks Hub for a key for the operation and sends that key to the Cloud', async () => {
		const net = mockNetwork(SCRAPE_REPLY);
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.crawl4ai.api.cloud.scrape({
				url: 'https://example.com',
				format: 'md',
			});
			// The cost stays in the result, for Hub's meter.
			expect(result.usage?.credits).toBe(0.1);
			const hub = net.toHub();
			expect(hub).toHaveLength(1);
			expect(hub[0]?.body).toEqual(
				expect.objectContaining({
					plugin: 'crawl4ai',
					operation: 'cloud.scrape',
				}),
			);
			const calls = net.toCloud();
			expect(calls).toHaveLength(1);
			expect(calls[0]?.url).toBe('https://api.crawl4ai.com/tools/scrape');
			expect(calls[0]?.headers.get('authorization')).toBe(
				'Bearer crawl4ai-hub-minted-key',
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('asks Hub per operation, so each op is priced on its own', async () => {
		const net = mockNetwork({
			...SCRAPE_REPLY,
			tool: 'serp',
			usage: { credits: 1.12 },
			rows: [],
			data: {},
		});
		const { corsair, testDb } = await createClient();
		try {
			await corsair.crawl4ai.api.cloud.serp({ q: 'rust web crawler' });
			expect(net.toHub()[0]?.body).toEqual(
				expect.objectContaining({
					plugin: 'crawl4ai',
					operation: 'cloud.serp',
				}),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('reports the Crawl4AI credits a run cost when Hub prices it per credit', async () => {
		const net = mockNetwork(
			{ ...SCRAPE_REPLY, usage: { credits: 0.8 } },
			{ usage_path: 'usage.credits' },
		);
		const { corsair, testDb } = await createClient();
		try {
			await corsair.crawl4ai.api.cloud.scrape({ url: 'https://example.com' });
			const outcomes = net.outcomes();
			expect(outcomes).toHaveLength(1);
			expect(outcomes[0]?.body).toEqual(
				expect.objectContaining({
					outcome: 'succeeded',
					usage: { units: 0.8 },
				}),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses a server operation and sends Corsair key nowhere, even if Hub hands one out', async () => {
		const net = mockNetwork({ success: true, markdown: '# hi' });
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.crawl4ai.api.server.markdown({ url: 'https://example.com' }),
			).rejects.toThrow(/server\.\* operations call your own Crawl4AI server/);
			expect(net.toCloud()).toHaveLength(0);
			expect(net.elsewhere()).toHaveLength(0);
			// Only Hub saw the key, in its own answer: no request carried it.
			expect(net.withKey()).toHaveLength(0);
			// The call is reported failed, so Hub gives any charge back.
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'failed' }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('reports a malformed reply as failed, so Hub gives the charge back', async () => {
		const net = mockNetwork({ usage: 'not an object' });
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.crawl4ai.api.cloud.scrape({ url: 'https://example.com' }),
			).rejects.toThrow();
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'failed' }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses an explicit key or server URL together with managed_pricing', () => {
		expect(() =>
			crawl4ai({ authType: 'managed_pricing', key: 'own-key' }),
		).toThrow(/managed_pricing/);
		expect(() =>
			crawl4ai({
				authType: 'managed_pricing',
				serverUrl: 'http://localhost:11235',
			}),
		).toThrow(/serverUrl/);
	});
});
