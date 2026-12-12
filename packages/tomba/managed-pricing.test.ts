import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { tomba } from './index';

// A call on Corsair's Tomba account, through the path customers use:
// createCorsair with Hub configured. Core asks Hub for the key itself and never
// runs the plugin's keyBuilder, so this checks what Hub is asked, what Tomba
// receives, and what Hub is told when a lookup finds nothing.

const HUB_URL = 'https://hub.test';
const PROVIDER = 'https://api.tomba.io/v1/';
// Hub holds Tomba's key and secret together, as the JSON ctx.key carries.
const HUB_KEY = JSON.stringify({ apiKey: 'ta_hub', apiSecret: 'ts_hub' });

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
			body = { api_key: HUB_KEY, expires_in: 300, ...hubExtra };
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
	await createIntegrationAndAccount(testDb.db, 'tomba', 'default');
	const corsair = createCorsair({
		plugins: [tomba({ authType: 'managed_pricing' })],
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

const FOUND = {
	data: {
		email: 'jane@stripe.com',
		first_name: 'Jane',
		last_name: 'Doe',
		score: 99,
		verification: { date: '2026-09-08T00:00:00+02:00', status: 'valid' },
		sources: [],
	},
};

// What Tomba answers when it finds no address (seen live 2026-12-12): HTTP 200,
// every field null, score 0. Tomba charges nothing for it.
const MISS = {
	data: {
		email: null,
		first_name: null,
		last_name: null,
		score: 0,
		sources: null,
	},
};

const MISS_RULE = { failed_when: { path: 'data.score', equals: 0 } };

beforeEach(() => {
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	// Hub config starts core's connect loop, which warns about workflows.
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('tomba on managed pricing', () => {
	it('asks Hub for a key for the operation and sends its key and secret to Tomba', async () => {
		const net = mockNetwork(FOUND);
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.tomba.api.finder.email({
				domain: 'stripe.com',
				first_name: 'Jane',
				last_name: 'Doe',
			});
			expect(result.data.email).toBe('jane@stripe.com');
			const hub = net.toHub();
			expect(hub).toHaveLength(1);
			expect(hub[0]?.body).toEqual(
				expect.objectContaining({ plugin: 'tomba', operation: 'finder.email' }),
			);
			const calls = net.toProvider();
			expect(calls).toHaveLength(1);
			expect(calls[0]?.headers.get('x-tomba-key')).toBe('ta_hub');
			expect(calls[0]?.headers.get('x-tomba-secret')).toBe('ts_hub');
		} finally {
			testDb.cleanup();
		}
	});

	it('gives the charge back for a lookup that found nothing, and still returns it', async () => {
		const net = mockNetwork(MISS, MISS_RULE);
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.tomba.api.finder.email({
				domain: 'stripe.com',
				full_name: 'Nobody Here',
			});
			expect(result.data.email).toBeNull();
			expect(net.outcomes()).toHaveLength(1);
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'failed' }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('keeps the charge for a lookup that found an address', async () => {
		const net = mockNetwork(FOUND, MISS_RULE);
		const { corsair, testDb } = await createClient();
		try {
			await corsair.tomba.api.finder.email({
				domain: 'stripe.com',
				full_name: 'Jane Doe',
			});
			const failed = net.outcomes().filter((o) => o.body.outcome === 'failed');
			expect(failed).toHaveLength(0);
		} finally {
			testDb.cleanup();
		}
	});

	it('reads a domain with no similar companies as an empty list, and gives the charge back', async () => {
		// Seen live: a miss answers `data: null` and `meta.total: 0`.
		const net = mockNetwork(
			{ data: null, meta: { total: 0, pageSize: 25, current: 1 } },
			{ failed_when: { path: 'data', empty: true } },
		);
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.tomba.api.domain.similar({
				domain: 'example.test',
			});
			expect(result.data).toEqual([]);
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'failed' }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it("refuses the account reads: they show Corsair's account, not the caller's", async () => {
		const net = mockNetwork({ data: { credits: {} } });
		const { corsair, testDb } = await createClient();
		try {
			await expect(corsair.tomba.api.account.get({})).rejects.toThrow(
				/managed_pricing/,
			);
			await expect(corsair.tomba.api.account.rateLimits({})).rejects.toThrow(
				/managed_pricing/,
			);
			expect(net.toProvider()).toHaveLength(0);
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses options that cost more than one flat price covers', async () => {
		const net = mockNetwork(FOUND);
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.tomba.api.finder.email({
					domain: 'stripe.com',
					full_name: 'Jane Doe',
					enrich_mobile: true,
				}),
			).rejects.toThrow(/enrich_mobile/);
			await expect(
				corsair.tomba.api.finder.domainSearch({
					domain: 'stripe.com',
					limit: 50,
				}),
			).rejects.toThrow(/limit/);
			await expect(
				corsair.tomba.api.domain.similar({ domain: 'stripe.com', limit: 20 }),
			).rejects.toThrow(/limit/);
			await expect(
				corsair.tomba.api.finder.linkedin({
					url: 'https://www.linkedin.com/in/jane',
					full: true,
				}),
			).rejects.toThrow(/full/);
			expect(net.toProvider()).toHaveLength(0);
		} finally {
			testDb.cleanup();
		}
	});

	it('runs a domain search of up to 10 rows', async () => {
		const net = mockNetwork({
			data: { organization: null, emails: [] },
			meta: { total: 0 },
		});
		const { corsair, testDb } = await createClient();
		try {
			await corsair.tomba.api.finder.domainSearch({
				domain: 'stripe.com',
				limit: 10,
			});
			expect(net.toProvider()).toHaveLength(1);
			expect(net.toProvider()[0]?.url).toContain('limit=10');
		} finally {
			testDb.cleanup();
		}
	});

	it('sends limit 10 when a page-limited route leaves it out, so the flat price covers it', async () => {
		const net = mockNetwork({
			data: [],
			meta: { total: 0 },
		});
		const { corsair, testDb } = await createClient();
		try {
			await corsair.tomba.api.domain.similar({ domain: 'stripe.com' });
			await corsair.tomba.api.finder
				.domainSearch({ domain: 'stripe.com' })
				.catch(() => undefined);
			const urls = net.toProvider().map((call) => call.url);
			expect(urls).toHaveLength(2);
			for (const url of urls) expect(url).toContain('limit=10');
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses an explicit key or secret together with managed_pricing', () => {
		expect(() => tomba({ authType: 'managed_pricing', key: 'own' })).toThrow(
			/managed_pricing/,
		);
		expect(() =>
			tomba({ authType: 'managed_pricing', apiSecret: 'own' }),
		).toThrow(/managed_pricing/);
	});
});
