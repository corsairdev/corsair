import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { errorHandlers } from './error-handlers';
import { tavily } from './index';

// A call on Corsair's key, through the path customers use: createCorsair with
// Hub configured. Core asks Hub for the key itself and never runs the plugin's
// keyBuilder, so this checks what Hub is asked, what Tavily receives, and what
// usage goes back to Hub for a per-credit price.

const HUB_URL = 'https://hub.test';
const PROVIDER = 'https://api.tavily.com/';

// `unknown` because request bodies are parsed JSON, read with matchers.
type Sent = { url: string; body: Record<string, unknown>; headers: Headers };

// `unknown` because each test answers the provider call with its own JSON shape.
type ProviderReply = {
	status?: number;
	body: unknown;
	headers?: Record<string, string>;
};

// `unknown` because each test answers the provider call with its own JSON shape.
function mockNetwork(
	providerReply: ProviderReply | ProviderReply[],
	hubExtra: Record<string, unknown> = {},
) {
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
			body = { api_key: 'tvly-hub-minted-key', expires_in: 300, ...hubExtra };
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

async function createClient() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'tavily', 'default');
	const corsair = createCorsair({
		plugins: [tavily({ authType: 'managed_pricing' })],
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

const SEARCH_REPLY = {
	query: 'corsair',
	images: [],
	results: [
		{
			title: 'Corsair',
			url: 'https://corsair.dev/',
			content: 'Integrations for agents',
			score: 0.9,
		},
	],
	response_time: 0.8,
	usage: { credits: 2 },
	request_id: 'req-1',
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

describe('tavily on managed pricing', () => {
	it('asks Hub for a key for the operation and sends that key to Tavily', async () => {
		const net = mockNetwork({ body: SEARCH_REPLY });
		const { corsair, testDb } = await createClient();
		try {
			await corsair.tavily.api.search.search({
				query: 'corsair',
				search_depth: 'advanced',
			});
			const hub = net.toHub();
			expect(hub).toHaveLength(1);
			expect(hub[0]?.body).toEqual(
				expect.objectContaining({
					plugin: 'tavily',
					operation: 'search.search',
				}),
			);
			const calls = net.toProvider();
			expect(calls).toHaveLength(1);
			expect(calls[0]?.url).toBe(`${PROVIDER}search`);
			expect(calls[0]?.headers.get('authorization')).toBe(
				'Bearer tvly-hub-minted-key',
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('always asks Tavily for usage, even when the caller turned it off', async () => {
		const net = mockNetwork({
			body: {
				base_url: 'https://corsair.dev',
				results: ['https://corsair.dev/a'],
				response_time: 1,
				usage: { credits: 1 },
			},
		});
		const { corsair, testDb } = await createClient();
		try {
			await corsair.tavily.api.map.map({
				url: 'https://corsair.dev',
				include_usage: false,
			});
			expect(net.toProvider()[0]?.body).toEqual(
				expect.objectContaining({ include_usage: true }),
			);
			expect(net.toHub()[0]?.body).toEqual(
				expect.objectContaining({ operation: 'map.map' }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it.each([
		['extract.extract', 'extract'],
		['crawl.crawl', 'crawl'],
	] as const)(
		'%s asks Hub for its own operation and sends include_usage',
		async (operation, path) => {
			const net = mockNetwork({
				body: {
					base_url: 'https://corsair.dev',
					results: [{ url: 'https://corsair.dev/', raw_content: '# Corsair' }],
					failed_results: [],
					response_time: 1,
					usage: { credits: 3 },
				},
			});
			const { corsair, testDb } = await createClient();
			try {
				if (path === 'extract') {
					await corsair.tavily.api.extract.extract({
						urls: ['https://corsair.dev/'],
					});
				} else {
					await corsair.tavily.api.crawl.crawl({ url: 'https://corsair.dev' });
				}
				expect(net.toHub()[0]?.body).toEqual(
					expect.objectContaining({ plugin: 'tavily', operation }),
				);
				expect(net.toProvider()[0]?.url).toBe(`${PROVIDER}${path}`);
				expect(net.toProvider()[0]?.body).toEqual(
					expect.objectContaining({ include_usage: true }),
				);
			} finally {
				testDb.cleanup();
			}
		},
	);

	it('reports the Tavily credits the call used when Hub prices it per credit', async () => {
		const net = mockNetwork(
			{ body: SEARCH_REPLY },
			{ usage_path: 'usage.credits' },
		);
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.tavily.api.search.search({
				query: 'corsair',
			});
			expect(result.usage).toEqual({ credits: 2 });
			const outcomes = net.outcomes();
			expect(outcomes).toHaveLength(1);
			expect(outcomes[0]?.body).toEqual(
				expect.objectContaining({
					outcome: 'succeeded',
					usage: { units: 2 },
				}),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('does not retry a spent allowance (432) and keeps Tavily’s reason', async () => {
		const net = mockNetwork({
			status: 432,
			body: {
				detail: {
					error:
						"This request exceeds your plan's set usage limit. Please upgrade your plan or contact support@tavily.com",
				},
			},
		});
		const { corsair, testDb } = await createClient();
		try {
			// `unknown` because a rejected promise can hold any value; it is checked
			// with toBeInstanceOf(Error) before its message is read.
			const error = await corsair.tavily.api.search
				.search({ query: 'corsair' })
				.catch((e: unknown) => e);
			expect(error).toBeInstanceOf(Error);
			const message = (error as Error).message;
			expect(message).toMatch(/432/);
			expect(message).toMatch(/usage limit/);
			expect(message).not.toContain('tvly-hub-minted-key');
			expect(message).not.toContain('support@tavily.com');
			expect(net.toProvider()).toHaveLength(1);
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'failed' }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('leaves include_usage to the caller on their own key', async () => {
		const net = mockNetwork({ body: SEARCH_REPLY });
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'tavily', 'default');
		const corsair = createCorsair({
			plugins: [tavily({ key: 'tvly-own-key' })],
			database: testDb.db,
			kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
		});
		try {
			await corsair.tavily.api.search.search({ query: 'corsair' });
			expect(net.toHub()).toHaveLength(0);
			const call = net.toProvider()[0];
			expect(call?.headers.get('authorization')).toBe('Bearer tvly-own-key');
			expect(call?.body.include_usage).not.toBe(true);
		} finally {
			testDb.cleanup();
		}
	});

	it('retries an ordinary 429 after Retry-After, then succeeds', async () => {
		const net = mockNetwork([
			{
				status: 429,
				body: { detail: { error: 'Rate limit exceeded' } },
				headers: { 'retry-after': '1' },
			},
			{ body: SEARCH_REPLY },
		]);
		const { corsair, testDb } = await createClient();
		try {
			await corsair.tavily.api.search.search({ query: 'corsair' });
			expect(net.toProvider()).toHaveLength(2);
			expect(net.toHub()).toHaveLength(1);
		} finally {
			testDb.cleanup();
		}
	});

	it('stops retrying a 429 that persists after three retries', async () => {
		const net = mockNetwork({
			status: 429,
			body: { detail: { error: 'Rate limit exceeded' } },
			headers: { 'retry-after': '1' },
		});
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.tavily.api.search.search({ query: 'corsair' }),
			).rejects.toThrow(/429/);
			expect(net.toProvider()).toHaveLength(4);
		} finally {
			testDb.cleanup();
		}
	});

	it('leaves no part of an email in a long error reason', async () => {
		// Emails early on shrink when replaced, which pulls text from past the
		// scan limit into the 300-character message.
		const LONG_EMAILS = `${`${'a'.repeat(60)}@example.com `.repeat(13)}${' '.repeat(30)}private.customer@example.com`;
		mockNetwork({ status: 400, body: { detail: { error: LONG_EMAILS } } });
		const { corsair, testDb } = await createClient();
		try {
			const message = await corsair.tavily.api.search
				.search({ query: 'corsair' })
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
			tavily({ authType: 'managed_pricing', key: 'own-key' }),
		).toThrow(/managed_pricing/);
	});
});

describe('tavily error handlers', () => {
	function apiError(status: number, retryAfter?: number) {
		return new ApiError(
			{ method: 'POST', url: '/search' },
			{
				url: 'https://api.tavily.com/search',
				ok: false,
				status,
				statusText: '',
				body: { detail: { error: 'x' } },
			},
			`Tavily HTTP ${status}`,
			{ retryAfter },
		);
	}

	it('waits as long as Retry-After asks before retrying a 429', async () => {
		await expect(
			errorHandlers.RATE_LIMIT_ERROR.handler(apiError(429, 2000)),
		).resolves.toEqual({ maxRetries: 3, headersRetryAfterMs: 2000 });
	});

	it.each([432, 433])(
		'never retries a %i (credits or pay-as-you-go limit used up)',
		async (status) => {
			expect(errorHandlers.QUOTA_EXCEEDED_ERROR.match(apiError(status))).toBe(
				true,
			);
			await expect(
				errorHandlers.QUOTA_EXCEEDED_ERROR.handler(),
			).resolves.toEqual({
				maxRetries: 0,
			});
		},
	);
});
