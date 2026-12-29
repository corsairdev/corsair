import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { BRIGHTDATA_MANAGED_ZONES } from './client';
import { brightdata } from './index';

// A call on Corsair's key, through the path customers use: createCorsair with
// Hub configured. Core asks Hub for the key itself and never runs the plugin's
// keyBuilder, so this checks what Hub is asked, what Bright Data receives
// (Corsair's key and Corsair's zone), and what Hub hears back.

const HUB_URL = 'https://hub.test';
const PROVIDER = 'https://api.brightdata.com/';

// `unknown` because request bodies are parsed JSON, read with matchers.
type Sent = { url: string; body: Record<string, unknown>; headers: Headers };

// `unknown` because each test answers the provider call with its own shape.
function mockNetwork(providerReply: unknown, providerStatus = 200) {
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
			body = { api_key: 'brightdata-hub-minted-key', expires_in: 300 };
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
	await createIntegrationAndAccount(testDb.db, 'brightdata', 'default');
	const corsair = createCorsair({
		plugins: [brightdata({ authType: 'managed_pricing' })],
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

const UNLOCKER_REPLY = {
	status_code: 200,
	headers: { 'content-type': 'text/html' },
	body: '<html>ok</html>',
};

beforeEach(() => {
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	// Hub config starts core's connect loop, which warns about workflows.
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('brightdata on managed pricing', () => {
	it("asks Hub for a webUnlocker key and sends it through Corsair's unlocker zone", async () => {
		const net = mockNetwork(UNLOCKER_REPLY);
		const { corsair, testDb } = await createClient();
		try {
			await corsair.brightdata.api.webUnlocker({
				url: 'https://example.com',
				format: 'json',
			});
			const hub = net.toHub();
			expect(hub).toHaveLength(1);
			expect(hub[0]?.body).toEqual(
				expect.objectContaining({
					plugin: 'brightdata',
					operation: 'webUnlocker',
				}),
			);
			const calls = net.toProvider();
			expect(calls).toHaveLength(1);
			expect(calls[0]?.headers.get('authorization')).toBe(
				'Bearer brightdata-hub-minted-key',
			);
			expect(calls[0]?.body).toEqual(
				expect.objectContaining({
					zone: BRIGHTDATA_MANAGED_ZONES.unlocker,
					url: 'https://example.com',
				}),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it("ignores a caller's zone, so a request can't reach another Corsair zone", async () => {
		const net = mockNetwork({ organic: [{ title: 'Corsair' }] });
		const { corsair, testDb } = await createClient();
		try {
			await corsair.brightdata.api.serpSearch({
				q_keywords: 'corsair',
				zone: 'residential_premium',
			});
			expect(net.toHub()[0]?.body).toEqual(
				expect.objectContaining({ operation: 'serpSearch' }),
			);
			expect(net.toProvider()[0]?.body).toEqual(
				expect.objectContaining({ zone: BRIGHTDATA_MANAGED_ZONES.serp }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('reports a refused request as failed, so Hub gives the charge back', async () => {
		const net = mockNetwork({ error: 'Access denied: zone_not_found' }, 403);
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.brightdata.api.webUnlocker({ url: 'https://example.com' }),
			).rejects.toThrow(/zone_not_found/);
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'failed' }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it("refuses listWebUnlockerZones, which lists Corsair's own zones", async () => {
		const net = mockNetwork([{ name: 'corsair_unlocker', type: 'unblocker' }]);
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.brightdata.api.listWebUnlockerZones({}),
			).rejects.toThrow(/isn't available with authType 'managed_pricing'/);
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
			brightdata({ authType: 'managed_pricing', key: 'own-key' }),
		).toThrow(/managed_pricing/);
	});
});
