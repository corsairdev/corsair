import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { blitzapi } from './index';
import API_FIXTURES from './wire-fixtures.json';

// A call on Corsair's key, through the path customers use: createCorsair with
// Hub configured. Core asks Hub for the key itself and never runs the plugin's
// keyBuilder, so this checks what Hub is asked, what BlitzAPI receives, and
// what usage goes back to Hub for a per-record price.

const HUB_URL = 'https://hub.test';
const PROVIDER = 'https://api.blitz-api.ai/';

// `unknown` because request bodies are parsed JSON, read with matchers.
type Sent = { url: string; body: Record<string, unknown>; headers: Headers };

// `unknown` because each test answers the provider call with its own JSON shape.
function mockNetwork(
	providerReply: unknown,
	hubExtra: Record<string, unknown> = {},
	providerStatus = 200,
) {
	const sent: Sent[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const url = String(
			input instanceof Request
				? input.url
				: input instanceof URL
					? input
					: input,
		);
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
			body = {
				api_key: 'blitz-hub-minted-key',
				expires_in: 300,
				...hubExtra,
			};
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
	await createIntegrationAndAccount(testDb.db, 'blitzapi', 'default');
	const corsair = createCorsair({
		plugins: [blitzapi({ authType: 'managed_pricing' })],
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

const person = { person_linkedin_url: 'https://www.linkedin.com/in/alex' };

beforeEach(() => {
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	// Hub config starts core's connect loop, which warns about workflows.
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('blitzapi on managed pricing', () => {
	it('asks Hub for a key for the operation and sends that key to BlitzAPI', async () => {
		const net = mockNetwork(API_FIXTURES['people.findWorkEmail']);
		const { corsair, testDb } = await createClient();
		try {
			await corsair.blitzapi.api.people.findWorkEmail(person);
			const hub = net.toHub();
			expect(hub).toHaveLength(1);
			expect(hub[0]?.body).toEqual(
				expect.objectContaining({
					plugin: 'blitzapi',
					operation: 'people.findWorkEmail',
				}),
			);
			const calls = net.toProvider();
			expect(calls).toHaveLength(1);
			expect(calls[0]?.url).toBe(`${PROVIDER}v2/enrichment/email`);
			expect(calls[0]?.headers.get('x-api-key')).toBe('blitz-hub-minted-key');
		} finally {
			testDb.cleanup();
		}
	});

	it('keeps records_used but hides Corsair’s record balance', async () => {
		mockNetwork(API_FIXTURES['search.findPeople']);
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.blitzapi.api.search.findPeople({
				company: { employee_range: ['11-50'] },
				max_results: 10,
			});
			expect(result.fair_usage).toEqual({
				records_used: 3,
				request_id: '019bae09-0055-7441-b2ea-16086e499219',
			});
		} finally {
			testDb.cleanup();
		}
	});

	it('reports the records a call used when Hub prices per record', async () => {
		const net = mockNetwork(API_FIXTURES['search.findCompanies'], {
			usage_path: 'fair_usage.records_used',
		});
		const { corsair, testDb } = await createClient();
		try {
			await corsair.blitzapi.api.search.findCompanies({
				company: { keywords: { include: ['Tech'], exclude: [] } },
				max_results: 10,
			});
			const outcomes = net.outcomes();
			expect(outcomes).toHaveLength(1);
			expect(outcomes[0]?.body).toEqual(
				expect.objectContaining({
					outcome: 'succeeded',
					usage: { units: 10 },
				}),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses the account operations without calling BlitzAPI', async () => {
		const net = mockNetwork(API_FIXTURES['account.getKeyInfo']);
		const { corsair, testDb } = await createClient();
		try {
			await expect(corsair.blitzapi.api.account.getKeyInfo({})).rejects.toThrow(
				/managed_pricing/,
			);
			await expect(
				corsair.blitzapi.api.feedback.send({
					subject: 'x',
					message: 'y',
					contact: 'jane@example.com',
				}),
			).rejects.toThrow(/managed_pricing/);
			expect(net.toProvider()).toHaveLength(0);
		} finally {
			testDb.cleanup();
		}
	});

	it('leaves Corsair’s balance and reset date out of a 402', async () => {
		mockNetwork(
			{
				success: false,
				message: 'Fair Use limit reached.',
				fair_usage: {
					records_used: 0,
					records_remaining: 0,
					next_reset_at: '2026-09-29T10:25:23.155Z',
					rate_limit: { requests_per_second: 10, remaining_this_second: 9 },
					request_id: 'req-1',
				},
			},
			{},
			402,
		);
		const { corsair, testDb } = await createClient();
		try {
			const error = await corsair.blitzapi.api.people
				.findWorkEmail(person)
				.catch((e: unknown) => e);
			expect(error).toMatchObject({
				status: 402,
				body: {
					message: 'Fair Use limit reached.',
					fair_usage: { records_used: 0, request_id: 'req-1' },
				},
			});
			expect(String((error as Error).message)).not.toContain('resets at');
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses an explicit key together with managed_pricing', () => {
		expect(() =>
			blitzapi({ authType: 'managed_pricing', key: 'own-key' }),
		).toThrow(/managed_pricing/);
	});
});
