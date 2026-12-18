import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { corsairphone } from './index';

// Calls through the path customers use: createCorsair with Hub configured. Hub's key for corsairphone holds both
// providers' keys; this checks which provider is asked when, what each receives, what the caller gets back and
// the credits Hub is told. Provider replies follow the providers' documented responses.

const HUB_URL = 'https://hub.test';
const STANDARD = 'https://api.blitz-api.ai/';
const DEEP = 'https://millionphones.com/';
const HUB_KEY = JSON.stringify({
	primary: 'primary-key',
	fallback: 'fallback-key',
});

type Sent = { url: string; body: Record<string, unknown>; headers: Headers };

// `unknown` because each test answers each provider with its own JSON shape.
function mockNetwork(
	standard: { status?: number; body: unknown },
	deep: { status?: number; body: unknown } = { body: {} },
	hubKey = HUB_KEY,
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
			body = { api_key: hubKey, expires_in: 300, usage_path: 'usage.credits' };
		} else if (url.endsWith('/managed-pricing/job-kinds')) {
			body = { kinds: [] };
		} else if (url.startsWith(STANDARD)) {
			body = standard.body;
			status = standard.status ?? 200;
		} else if (url.startsWith(DEEP)) {
			body = deep.body;
			status = deep.status ?? 200;
		}
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		});
	});
	return {
		standard: () => sent.filter((s) => s.url.startsWith(STANDARD)),
		deep: () => sent.filter((s) => s.url.startsWith(DEEP)),
		outcomes: () =>
			sent.filter((s) => s.url.endsWith('/managed-pricing/usage/outcome')),
	};
}

async function createClient() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'corsairphone', 'default');
	const corsair = createCorsair({
		plugins: [corsairphone()],
		database: testDb.db,
		kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
		hub: {
			projectApiKey: 'ck_dev_test',
			signingSecret: 'signing-secret',
			apiUrl: HUB_URL,
			// A ck_dev_ key would otherwise start the dev tunnel, whose background retries outlive the test.
			tunnel: false,
		},
	});
	return { corsair, testDb };
}

const person = { linkedin_url: 'https://www.linkedin.com/in/jane-doe' };
const standardHit = {
	found: true,
	phone: '+14155550123',
	fair_usage: { records_used: 1, records_remaining: 10, request_id: 'r' },
};
const standardMiss = {
	found: false,
	fair_usage: { records_used: 0, records_remaining: 10, request_id: 'r' },
};

beforeEach(() => {
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	// Hub config starts core's connect loop, which warns about workflows.
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('corsairphone', () => {
	it('stops at the standard search when it finds a number, and bills 5 credits', async () => {
		const net = mockNetwork({ body: standardHit });
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.corsairphone.api.phones.find(person);
			expect(result).toEqual({
				found: true,
				phones: [{ number: '+14155550123', do_not_call: null }],
				search: 'standard',
				usage: { credits: 5 },
			});
			const [call] = net.standard();
			expect(call?.url).toBe(`${STANDARD}v2/enrichment/phone`);
			expect(call?.headers.get('x-api-key')).toBe('primary-key');
			expect(call?.body).toEqual({ person_linkedin_url: person.linkedin_url });
			expect(net.deep()).toHaveLength(0);
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ usage: { units: 5 } }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('falls back to the deep search on a miss, keeps do-not-call flags, and bills 250', async () => {
		const net = mockNetwork(
			{ body: standardMiss },
			{
				body: {
					phone_numbers: ['+14155550123', '+14155550999'],
					phones: [
						{
							number: '+14155550123',
							dnc: { listed: true, registries: ['us-national'] },
						},
						{ number: '+14155550999' },
					],
				},
			},
		);
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.corsairphone.api.phones.find(person);
			expect(result).toEqual({
				found: true,
				phones: [
					{ number: '+14155550123', do_not_call: ['us-national'] },
					{ number: '+14155550999', do_not_call: null },
				],
				search: 'deep',
				usage: { credits: 250 },
			});
			const [call] = net.deep();
			const url = new URL(call?.url ?? '');
			expect(url.pathname).toBe('/v1/phone');
			expect(url.searchParams.get('social_url')).toBe(person.linkedin_url);
			expect(call?.headers.get('x-api-key')).toBe('fallback-key');
		} finally {
			testDb.cleanup();
		}
	});

	it('costs nothing when neither search finds a number', async () => {
		const net = mockNetwork(
			{ status: 404, body: { message: 'not found' } },
			{ body: { phone_numbers: [], phones: [] } },
		);
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.corsairphone.api.phones.find(person);
			expect(result).toEqual({
				found: false,
				phones: [],
				search: null,
				usage: { credits: 0 },
			});
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ usage: { units: 0 } }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('skips the deep search when asked to', async () => {
		const net = mockNetwork({ body: standardMiss });
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.corsairphone.api.phones.find({
				...person,
				deep: false,
			});
			expect(result.found).toBe(false);
			expect(net.deep()).toHaveLength(0);
		} finally {
			testDb.cleanup();
		}
	});

	it('stops at the standard search when the credential has no deep key', async () => {
		const net = mockNetwork(
			{ body: standardMiss },
			{ body: {} },
			JSON.stringify({ primary: 'primary-key' }),
		);
		const { corsair, testDb } = await createClient();
		try {
			await corsair.corsairphone.api.phones.find(person);
			expect(net.deep()).toHaveLength(0);
		} finally {
			testDb.cleanup();
		}
	});

	it("speaks as Corsair Phone in errors, without either provider's name", async () => {
		mockNetwork({
			status: 402,
			body: { message: 'BlitzAPI: Fair Use limit reached.' },
		});
		const { corsair, testDb } = await createClient();
		try {
			const error = (await corsair.corsairphone.api.phones
				.find(person)
				.catch((e: unknown) => e)) as Error & { url?: string };
			expect(error.message).toMatch(/^Corsair Phone HTTP 402/);
			expect(
				JSON.stringify({ message: error.message, url: error.url }),
			).not.toMatch(/blitz|millionphones/i);
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses a credential that is not set up for both providers, without calling one', async () => {
		const net = mockNetwork({ body: standardHit }, { body: {} }, 'a-plain-key');
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.corsairphone.api.phones.find(person),
			).rejects.toThrow(/not set up correctly/);
			expect(net.standard()).toHaveLength(0);
		} finally {
			testDb.cleanup();
		}
	});
});
