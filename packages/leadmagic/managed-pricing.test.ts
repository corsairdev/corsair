import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { leadmagicOperations } from './endpoints/manifest';
import { leadmagic } from './index';
import {
	isAccountOperation,
	isRefusedOnManagedPricing,
} from './managed-pricing';

// A call on Corsair's key, through the path customers use: createCorsair with
// Hub configured. Core asks Hub for the key itself and never runs the plugin's
// keyBuilder, so this checks what Hub is asked, what LeadMagic receives, and
// what usage goes back to Hub for a per-credit price.

const HUB_URL = 'https://hub.test';
const PROVIDER = 'https://api.leadmagic.io/';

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
				api_key: 'leadmagic-hub-minted-key',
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
	await createIntegrationAndAccount(testDb.db, 'leadmagic', 'default');
	const corsair = createCorsair({
		plugins: [leadmagic({ authType: 'managed_pricing' })],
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

const found = {
	email: 'alex@example.com',
	status: 'valid',
	credits_consumed: 1,
	message: 'Email found',
};

beforeEach(() => {
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	// Hub config starts core's connect loop, which warns about workflows.
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('leadmagic on managed pricing', () => {
	it('asks Hub for a key for the operation and sends that key to LeadMagic', async () => {
		const net = mockNetwork(found);
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.leadmagic.api.people.findWorkEmail({
				first_name: 'Alex',
				last_name: 'Doe',
				domain: 'example.com',
			});
			expect(result).toEqual(expect.objectContaining({ credits_consumed: 1 }));
			const hub = net.toHub();
			expect(hub).toHaveLength(1);
			expect(hub[0]?.body).toEqual(
				expect.objectContaining({
					plugin: 'leadmagic',
					operation: 'people.findWorkEmail',
				}),
			);
			const calls = net.toProvider();
			expect(calls).toHaveLength(1);
			expect(calls[0]?.url).toBe(`${PROVIDER}v1/people/email-finder`);
			expect(calls[0]?.headers.get('x-api-key')).toBe(
				'leadmagic-hub-minted-key',
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('reports the credits LeadMagic consumed when Hub prices per credit', async () => {
		const net = mockNetwork(
			{ ...found, credits_consumed: 5 },
			{ usage_path: 'credits_consumed' },
		);
		const { corsair, testDb } = await createClient();
		try {
			await corsair.leadmagic.api.people.mobileFinder({
				profile_url: 'https://www.linkedin.com/in/alex',
			});
			const outcomes = net.outcomes();
			expect(outcomes).toHaveLength(1);
			expect(outcomes[0]?.body).toEqual(
				expect.objectContaining({
					outcome: 'succeeded',
					usage: { units: 5 },
				}),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('reports a miss as zero credits used', async () => {
		const net = mockNetwork(
			{ email: null, status: 'not_found', credits_consumed: 0 },
			{ usage_path: 'credits_consumed' },
		);
		const { corsair, testDb } = await createClient();
		try {
			await corsair.leadmagic.api.people.findWorkEmail({
				first_name: 'Alex',
				last_name: 'Doe',
				domain: 'example.com',
			});
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ usage: { units: 0 } }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses a workspace operation without calling LeadMagic, and gives the charge back', async () => {
		const net = mockNetwork({ credits: 15432.5 });
		const { corsair, testDb } = await createClient();
		try {
			await expect(corsair.leadmagic.api.credits.get({})).rejects.toThrow(
				/managed_pricing/,
			);
			expect(net.toProvider()).toHaveLength(0);
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'failed' }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses every workspace, batch and bulk operation, and no lookup', () => {
		const refused = leadmagicOperations
			.map((operation) => operation.id)
			.filter(isAccountOperation);
		expect(refused).toEqual(
			expect.arrayContaining([
				'credits.get',
				'analytics.getUsage',
				'budgets.create',
				'batches.submit',
				'bulkJobs.list',
				'clients.list',
				'clientWebhooks.create',
				'campaigns.getMetrics',
				'providers.create',
				'suppressionLists.list',
			]),
		);
		for (const id of refused) {
			expect(id).toMatch(
				/^(analytics|batches|budgets|bulkJobs|campaigns|clientWebhooks|clients|credits|providers|suppressionLists)\./,
			);
		}
		expect(refused).toHaveLength(50);
	});

	it('refuses jobs.exportSearch, whose CSV result carries no credits to meter', async () => {
		expect(isRefusedOnManagedPricing('jobs.exportSearch')).toBe(true);
		expect(isRefusedOnManagedPricing('jobs.search')).toBe(false);
		const net = mockNetwork({});
		const { corsair, testDb } = await createClient();
		try {
			await expect(corsair.leadmagic.api.jobs.exportSearch({})).rejects.toThrow(
				/can't be billed/,
			);
			expect(net.toProvider()).toHaveLength(0);
		} finally {
			testDb.cleanup();
		}
	});
});
