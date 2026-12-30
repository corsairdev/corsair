import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mrscraper } from './index';

// A call on Corsair's key, through the path customers use: createCorsair with
// Hub configured. Core asks Hub for the key itself and never runs the plugin's
// keyBuilder, so this checks what Hub is asked, what MrScraper receives, and
// what usage goes back to Hub for a per-token price.

const HUB_URL = 'https://hub.test';
const SCRAPER_API = 'https://api.mrscraper.com/';
const PLATFORM_API = 'https://api.app.mrscraper.com/';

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
				api_key: 'mrscraper-hub-minted-key',
				expires_in: 300,
				...hubExtra,
			};
		} else if (url.endsWith('/managed-pricing/job-kinds')) {
			body = { kinds: [] };
		} else if (url.startsWith(SCRAPER_API) || url.startsWith(PLATFORM_API)) {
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
		toProvider: () =>
			sent.filter(
				(s) => s.url.startsWith(SCRAPER_API) || s.url.startsWith(PLATFORM_API),
			),
	};
}

async function createClient() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'mrscraper', 'default');
	const corsair = createCorsair({
		plugins: [mrscraper({ authType: 'managed_pricing' })],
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

const MARKDOWN_REPLY = {
	code: 200,
	markdown: '# Books to Scrape',
	token_usage: 7,
	runtime: 4.2,
};

beforeEach(() => {
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	// Hub config starts core's connect loop, which warns about workflows.
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('mrscraper on managed pricing', () => {
	it('asks Hub for a key for the operation and sends that key to MrScraper', async () => {
		const net = mockNetwork(MARKDOWN_REPLY);
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.mrscraper.api.scrape.markdown({
				url: 'https://books.toscrape.com',
			});
			expect(result.token_usage).toBe(7);
			const hub = net.toHub();
			expect(hub).toHaveLength(1);
			expect(hub[0]?.body).toEqual(
				expect.objectContaining({
					plugin: 'mrscraper',
					operation: 'scrape.markdown',
				}),
			);
			const calls = net.toProvider();
			expect(calls).toHaveLength(1);
			expect(calls[0]?.headers.get('x-api-token')).toBe(
				'mrscraper-hub-minted-key',
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('reports the tokens a scrape used when Hub prices it per token', async () => {
		const net = mockNetwork(MARKDOWN_REPLY, { usage_path: 'token_usage' });
		const { corsair, testDb } = await createClient();
		try {
			await corsair.mrscraper.api.scrape.markdown({
				url: 'https://books.toscrape.com',
			});
			const outcomes = net.outcomes();
			expect(outcomes).toHaveLength(1);
			expect(outcomes[0]?.body).toEqual(
				expect.objectContaining({
					outcome: 'succeeded',
					usage: { units: 7 },
				}),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it("doesn't save the scrape on Corsair's MrScraper account", async () => {
		const net = mockNetwork(MARKDOWN_REPLY);
		const { corsair, testDb } = await createClient();
		try {
			await corsair.mrscraper.api.scrape.json({
				url: 'https://books.toscrape.com',
				prompt: 'list the book titles',
				saveResult: true,
			});
			const url = new URL(net.toProvider()[0]?.url ?? '');
			expect(url.searchParams.get('saveResult')).toBe('false');
		} finally {
			testDb.cleanup();
		}
	});

	it("doesn't save a raw HTML fetch, which MrScraper saves by default", async () => {
		const net = mockNetwork('<html>books</html>');
		const { corsair, testDb } = await createClient();
		try {
			await corsair.mrscraper.api.scrape.fetch({
				url: 'https://books.toscrape.com',
			});
			const url = new URL(net.toProvider()[0]?.url ?? '');
			expect(url.searchParams.get('saveResult')).toBe('false');
			expect(url.searchParams.get('html')).toBe('true');
		} finally {
			testDb.cleanup();
		}
	});

	it('reports a malformed reply as failed, so Hub gives the charge back', async () => {
		const net = mockNetwork({ markdown: 'no code field' });
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.mrscraper.api.scrape.markdown({
					url: 'https://books.toscrape.com',
				}),
			).rejects.toThrow();
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'failed' }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it.each([
		['account.get', (c: Client) => c.mrscraper.api.account.get({})],
		['results.list', (c: Client) => c.mrscraper.api.results.list({})],
		[
			'analytics.proxyBandwidth',
			(c: Client) =>
				c.mrscraper.api.analytics.proxyBandwidth({
					startDate: '2026-12-01',
					endDate: '2026-12-12',
				}),
		],
		[
			'scrapers.aiRerun',
			(c: Client) =>
				c.mrscraper.api.scrapers.aiRerun({
					scraperId: '3f2504e0-4f89-41d3-9a0c-0305e82c3301',
					url: 'https://books.toscrape.com',
				}),
		],
	])('refuses %s, which uses the account behind the key', async (id, run) => {
		const net = mockNetwork({ data: { id: 'acc-1' } });
		const { corsair, testDb } = await createClient();
		try {
			await expect(run(corsair)).rejects.toThrow(
				new RegExp(`${id.replace('.', '\\.')} uses the MrScraper account`),
			);
			expect(net.toProvider()).toHaveLength(0);
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'failed' }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses an explicit key together with managed_pricing', () => {
		expect(() =>
			mrscraper({ authType: 'managed_pricing', key: 'own-key' }),
		).toThrow(/managed_pricing/);
	});
});

type Client = Awaited<ReturnType<typeof createClient>>['corsair'];
