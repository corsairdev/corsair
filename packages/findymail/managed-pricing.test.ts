import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { findymail } from './index';

// A call on Corsair's Findymail account, through the path customers use:
// createCorsair with Hub configured. Core asks Hub for the key itself and never
// runs the plugin's keyBuilder, so this checks what Hub is asked, what
// Findymail receives, and what Hub is told about usage and misses.

const HUB_URL = 'https://hub.test';
const PROVIDER = 'https://app.findymail.com/';

// `unknown` because request bodies are parsed JSON, read with matchers.
type Sent = { url: string; body: Record<string, unknown>; headers: Headers };

// `unknown` because each test answers the provider call with its own JSON.
function mockNetwork(
	providerReply: unknown,
	hubExtra: Record<string, unknown> = {},
	providerStatus = 200,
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
		let status = 200;
		if (url.endsWith('/managed-pricing/credentials')) {
			body = { api_key: 'fm-hub-minted-key', expires_in: 300, ...hubExtra };
		} else if (url.endsWith('/managed-pricing/job-kinds')) {
			body = { kinds: [] };
		} else if (url.startsWith(PROVIDER)) {
			body = providerReply;
			status = providerStatus;
		}
		return new Response(JSON.stringify(body), {
			status,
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
	await createIntegrationAndAccount(testDb.db, 'findymail', 'default');
	const corsair = createCorsair({
		plugins: [findymail({ authType: 'managed_pricing' })],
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

describe('findymail on managed pricing', () => {
	it('asks Hub for a key for the operation and sends that key to Findymail', async () => {
		const net = mockNetwork({
			contact: {
				name: 'Jane Doe',
				domain: 'acme.test',
				email: 'jane@acme.test',
			},
		});
		const { corsair, testDb } = await createClient();
		try {
			await corsair.findymail.api.search.name({
				name: 'Jane Doe',
				domain: 'acme.test',
			});
			expect(net.toHub()[0]?.body).toEqual(
				expect.objectContaining({
					plugin: 'findymail',
					operation: 'search.name',
				}),
			);
			const calls = net.toProvider();
			expect(calls).toHaveLength(1);
			expect(calls[0]?.url).toBe(`${PROVIDER}api/search/name`);
			expect(calls[0]?.headers.get('authorization')).toBe(
				'Bearer fm-hub-minted-key',
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('reports the credits a lookalike search used, for a per-credit price', async () => {
		const net = mockNetwork(
			{ companies: [{ domain: 'a.test' }], total: 21, credits_used: 3 },
			{ usage_path: 'credits_used' },
		);
		const { corsair, testDb } = await createClient();
		try {
			await corsair.findymail.api.intellimatch.lookalikes({
				seed: 'acme.test',
			});
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'succeeded', usage: { units: 3 } }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('gives the charge back for a technology lookup that found nothing', async () => {
		// Findymail's documented "No results (no credit charged)" answer.
		const net = mockNetwork(
			{ domain: 'unknown-domain.test', technologies: [] },
			{ failed_when: { path: 'technologies', empty: true } },
		);
		const { corsair, testDb } = await createClient();
		try {
			await corsair.findymail.api.technologies.lookup({
				domain: 'unknown-domain.test',
			});
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'failed' }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('gives the charge back for a company Findymail does not know (404)', async () => {
		const net = mockNetwork({ message: 'Not Found' }, {}, 404);
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.findymail.api.search.company({ domain: 'unknown.test' }),
			).rejects.toThrow();
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'failed' }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it("refuses what can't run on a shared account, before Findymail is called", async () => {
		const net = mockNetwork({});
		const { corsair, testDb } = await createClient();
		try {
			const api = corsair.findymail.api;
			await expect(api.usage.credits({})).rejects.toThrow(/managed_pricing/);
			await expect(api.lists.list({})).rejects.toThrow(/managed_pricing/);
			await expect(api.contacts.list({ id: 1 })).rejects.toThrow(
				/managed_pricing/,
			);
			await expect(api.monitors.list({})).rejects.toThrow(/managed_pricing/);
			await expect(api.intellimatch.status({ hash: 'abc' })).rejects.toThrow(
				/managed_pricing/,
			);
			await expect(
				api.search.name({
					name: 'Jane Doe',
					domain: 'acme.test',
					webhook_url: 'https://hooks.example/fm',
				}),
			).rejects.toThrow(/webhook_url/);
			await expect(
				api.search.reverseEmail({
					email: 'jane@acme.test',
					with_profile: true,
				}),
			).rejects.toThrow(/with_profile/);
			await expect(
				api.search.employees({
					website: 'acme.test',
					job_titles: ['CEO'],
					count: 3,
				}),
			).rejects.toThrow(/count/);
			expect(net.toProvider()).toHaveLength(0);
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses an explicit key together with managed_pricing', () => {
		expect(() =>
			findymail({ authType: 'managed_pricing', key: 'own-key' }),
		).toThrow(/managed_pricing/);
	});
});
