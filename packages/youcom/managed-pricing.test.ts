import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { LIVECRAWL_REFUSED } from './endpoints/yousearch';
import { youcom } from './index';

// A call on Corsair's key, through the path customers use: createCorsair with
// Hub configured. Core asks Hub for the key itself and never runs the plugin's
// keyBuilder, so this checks what Hub is asked and what You.com receives.

const HUB_URL = 'https://hub.test';
const PROVIDER = 'https://ydc-index.io/';

// `unknown` because request bodies are parsed JSON, read with matchers.
type Sent = { url: string; body: Record<string, unknown>; headers: Headers };

// `unknown` because each test answers the provider call with its own JSON shape.
type ProviderReply = {
	status?: number;
	body: unknown;
	headers?: Record<string, string>;
};

function mockNetwork(providerReply: ProviderReply | ProviderReply[]) {
	const sent: Sent[] = [];
	let providerCalls = 0;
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
		let headers: Record<string, string> = {};
		if (url.endsWith('/managed-pricing/credentials')) {
			body = { api_key: 'ydc-hub-minted-key', expires_in: 300 };
		} else if (url.endsWith('/managed-pricing/job-kinds')) {
			body = { kinds: [] };
		} else if (url.startsWith(PROVIDER)) {
			const replies = Array.isArray(providerReply)
				? providerReply
				: [providerReply];
			const reply =
				replies[Math.min(providerCalls, replies.length - 1)] ?? replies[0];
			providerCalls += 1;
			body = reply?.body;
			status = reply?.status ?? 200;
			headers = reply?.headers ?? {};
		}
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json', ...headers },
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

async function createClient(options: Parameters<typeof youcom>[0]) {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'youcom', 'default');
	const managed = options?.authType === 'managed_pricing';
	const corsair = createCorsair({
		plugins: [youcom(options)],
		database: testDb.db,
		kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
		...(managed
			? {
					hub: {
						projectApiKey: 'ck_dev_test',
						signingSecret: 'signing-secret',
						apiUrl: HUB_URL,
						// A ck_dev_ key would otherwise start the dev tunnel, whose
						// background retries outlive the test.
						tunnel: false,
					},
				}
			: {}),
	});
	return { corsair, testDb };
}

const SEARCH_REPLY = {
	results: {
		web: [
			{
				url: 'https://corsair.dev/',
				title: 'Corsair',
				description: 'Integrations for agents',
				snippets: ['Integrations for agents'],
			},
		],
		news: [],
	},
	metadata: {
		search_uuid: '942ccbdd-7705-4d9c-9d37-4ef386658e90',
		query: 'corsair',
		latency: 0.4,
	},
};

beforeEach(() => {
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	// Hub config starts core's connect loop, which warns about workflows.
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
	jest.spyOn(console, 'error').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('youcom on managed pricing', () => {
	it('asks Hub for a key for the operation and sends that key to You.com', async () => {
		const net = mockNetwork({ body: SEARCH_REPLY });
		const { corsair, testDb } = await createClient({
			authType: 'managed_pricing',
		});
		try {
			const result = await corsair.youcom.api.yousearch.youSearch({
				query: 'corsair',
				count: 5,
			});
			expect(result.results.web).toHaveLength(1);
			const hub = net.toHub();
			expect(hub).toHaveLength(1);
			expect(hub[0]?.body).toEqual(
				expect.objectContaining({
					plugin: 'youcom',
					operation: 'yousearch.youSearch',
				}),
			);
			const calls = net.toProvider();
			expect(calls).toHaveLength(1);
			expect(calls[0]?.url).toContain(`${PROVIDER}v1/search?`);
			expect(calls[0]?.headers.get('x-api-key')).toBe('ydc-hub-minted-key');
			expect(net.outcomes()).toHaveLength(0);
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses livecrawl on Corsair’s key before calling You.com, and Hub gives the charge back', async () => {
		const net = mockNetwork({ body: SEARCH_REPLY });
		const { corsair, testDb } = await createClient({
			authType: 'managed_pricing',
		});
		try {
			await expect(
				corsair.youcom.api.yousearch.youSearch({
					query: 'corsair',
					livecrawl: 'all',
				}),
			).rejects.toThrow(LIVECRAWL_REFUSED);
			expect(net.toProvider()).toHaveLength(0);
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'failed' }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('does not retry a 402 and keeps You.com’s reason without the key', async () => {
		const net = mockNetwork({
			status: 402,
			body: {
				message:
					'Payment required: add credits. Contact api@you.com about ydc-hub-minted-key',
				limit: 2000,
				used: 2000,
				upgrade_url: 'https://you.com/platform/upgrade',
			},
		});
		const { corsair, testDb } = await createClient({
			authType: 'managed_pricing',
		});
		try {
			// `unknown` because a rejected promise can hold any value; it is checked
			// with toBeInstanceOf(Error) before its message is read.
			const error = await corsair.youcom.api.yousearch
				.youSearch({ query: 'corsair' })
				.catch((e: unknown) => e);
			expect(error).toBeInstanceOf(Error);
			const message = (error as Error).message;
			expect(message).toMatch(/402/);
			expect(message).toMatch(/Payment required/);
			expect(message).not.toContain('ydc-hub-minted-key');
			expect(message).not.toContain('api@you.com');
			expect(net.toProvider()).toHaveLength(1);
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'failed' }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('still allows livecrawl on the customer’s own key', async () => {
		const net = mockNetwork({ body: SEARCH_REPLY });
		const { corsair, testDb } = await createClient({ key: 'ydc-own-key' });
		try {
			await corsair.youcom.api.yousearch.youSearch({
				query: 'corsair',
				livecrawl: 'web',
			});
			expect(net.toHub()).toHaveLength(0);
			const call = net.toProvider()[0];
			expect(call?.headers.get('x-api-key')).toBe('ydc-own-key');
			expect(call?.url).toContain('livecrawl=web');
		} finally {
			testDb.cleanup();
		}
	});

	it('retries an ordinary 429 after Retry-After, then succeeds', async () => {
		const net = mockNetwork([
			{
				status: 429,
				body: { message: 'Too many requests' },
				headers: { 'retry-after': '1' },
			},
			{ body: SEARCH_REPLY },
		]);
		const { corsair, testDb } = await createClient({
			authType: 'managed_pricing',
		});
		try {
			await corsair.youcom.api.yousearch.youSearch({ query: 'corsair' });
			expect(net.toProvider()).toHaveLength(2);
			expect(net.toHub()).toHaveLength(1);
		} finally {
			testDb.cleanup();
		}
	});

	it('leaves no part of an email in a long error reason', async () => {
		// Emails early on shrink when replaced, which pulls text from past the
		// scan limit into the 300-character message.
		const LONG_EMAILS = `${`${'a'.repeat(60)}@example.com `.repeat(13)}${' '.repeat(30)}private.customer@example.com`;
		mockNetwork({ status: 400, body: { message: LONG_EMAILS } });
		const { corsair, testDb } = await createClient({
			authType: 'managed_pricing',
		});
		try {
			const message = await corsair.youcom.api.yousearch
				.youSearch({ query: 'corsair' })
				.then(
					() => '',
					(e: Error) => e.message,
				);
			expect(message).toMatch(/400/);
			expect(message).not.toMatch(/example\.com|private|@/);
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses an explicit key together with managed_pricing', () => {
		expect(() =>
			youcom({ authType: 'managed_pricing', key: 'own-key' }),
		).toThrow(/managed_pricing/);
	});
});
