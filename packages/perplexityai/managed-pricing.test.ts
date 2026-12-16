import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { errorHandlers } from './error-handlers';
import { perplexityai } from './index';

// A call on Corsair's key, through the path customers use: createCorsair with
// Hub configured. Core asks Hub for the key itself and never runs the plugin's
// keyBuilder, so this checks what Hub is asked, what Perplexity receives, and
// what cost goes back to Hub for a per-dollar price.

const HUB_URL = 'https://hub.test';
const PROVIDER = 'https://api.perplexity.ai/';

// `unknown` because request bodies are parsed JSON, read with matchers.
type Sent = { url: string; body: Record<string, unknown>; headers: Headers };

// `unknown` because each test answers the provider call with its own JSON shape.
type ProviderReply = {
	status?: number;
	body: unknown;
	headers?: Record<string, string>;
};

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
			body = { api_key: 'pplx-hub-minted-key', expires_in: 300, ...hubExtra };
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
	await createIntegrationAndAccount(testDb.db, 'perplexityai', 'default');
	const corsair = createCorsair({
		plugins: [perplexityai({ authType: 'managed_pricing' })],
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

// The shape of a Sonar answer, cost block included (Perplexity's sample
// response for sonar-pro).
const COMPLETION = {
	id: 'cmpl-1',
	model: 'sonar-pro',
	object: 'chat.completion',
	created: 1765500000,
	choices: [
		{
			index: 0,
			finish_reason: 'stop',
			message: {
				role: 'assistant',
				content: 'Corsair is an integration layer.',
			},
		},
	],
	usage: {
		prompt_tokens: 12,
		completion_tokens: 315,
		total_tokens: 327,
		search_context_size: 'low',
		cost: {
			input_tokens_cost: 0.00004,
			output_tokens_cost: 0.00473,
			request_cost: 0.006,
			total_cost: 0.01077,
		},
	},
	citations: ['https://corsair.dev/'],
};

const ask = {
	messages: [{ role: 'user' as const, content: 'What is Corsair?' }],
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

describe('perplexityai on managed pricing', () => {
	it('asks Hub for a key for the operation and sends that key to Perplexity', async () => {
		const net = mockNetwork({ body: COMPLETION });
		const { corsair, testDb } = await createClient();
		try {
			await corsair.perplexityai.api.chat.completions({
				model: 'sonar-pro',
				...ask,
			});
			const hub = net.toHub();
			expect(hub).toHaveLength(1);
			expect(hub[0]?.body).toEqual(
				expect.objectContaining({
					plugin: 'perplexityai',
					operation: 'chat.completions',
				}),
			);
			const calls = net.toProvider();
			expect(calls).toHaveLength(1);
			expect(calls[0]?.url).toBe(`${PROVIDER}chat/completions`);
			expect(calls[0]?.headers.get('authorization')).toBe(
				'Bearer pplx-hub-minted-key',
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('keeps usage.cost.total_cost in the result and reports it when Hub prices per dollar', async () => {
		const net = mockNetwork(
			{ body: COMPLETION },
			{ usage_path: 'usage.cost.total_cost' },
		);
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.perplexityai.api.chat.completions({
				model: 'sonar',
				...ask,
			});
			expect(result.usage?.cost?.total_cost).toBe(0.01077);
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({
					outcome: 'succeeded',
					usage: { units: 0.01077 },
				}),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it.each([
		[
			'sonar-deep-research',
			{ model: 'sonar-deep-research' },
			/isn't available/,
		],
		[
			'a model outside the list',
			{ model: 'openai/gpt-6-luna' },
			/isn't available/,
		],
		['streaming', { model: 'sonar', stream: true }, /stream/],
	])(
		'refuses %s before calling Perplexity, and Hub gives the charge back',
		async (_name, extra, message) => {
			const net = mockNetwork({ body: COMPLETION });
			const { corsair, testDb } = await createClient();
			try {
				await expect(
					corsair.perplexityai.api.chat.completions({ ...ask, ...extra }),
				).rejects.toThrow(message);
				expect(net.toProvider()).toHaveLength(0);
				expect(net.outcomes()[0]?.body).toEqual(
					expect.objectContaining({ outcome: 'failed' }),
				);
			} finally {
				testDb.cleanup();
			}
		},
	);

	it('does not retry a spent balance and keeps Perplexity’s reason without the key', async () => {
		const net = mockNetwork({
			status: 429,
			body: {
				error: {
					message:
						'You exceeded your current quota for key pplx-hub-minted-key; email api@perplexity.ai',
					type: 'insufficient_quota for pplx-hub-minted-key',
					code: '429 pplx-hub-minted-key',
				},
			},
		});
		const { corsair, testDb } = await createClient();
		try {
			// `unknown` because a rejected promise can hold any value; it is checked
			// with toBeInstanceOf(Error) before its message is read.
			const error = await corsair.perplexityai.api.chat
				.completions({ model: 'sonar', ...ask })
				.catch((e: unknown) => e);
			expect(error).toBeInstanceOf(Error);
			const message = (error as Error).message;
			expect(message).toMatch(/429/);
			expect(message).toMatch(/quota/);
			expect(message).not.toContain('pplx-hub-minted-key');
			expect(message).not.toContain('api@perplexity.ai');
			expect(JSON.stringify(error)).not.toContain('pplx-hub-minted-key');
			expect(net.toProvider()).toHaveLength(1);
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'failed' }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('runs any model on the customer’s own key', async () => {
		const net = mockNetwork({ body: COMPLETION });
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'perplexityai', 'default');
		const corsair = createCorsair({
			plugins: [perplexityai({ key: 'pplx-own-key' })],
			database: testDb.db,
			kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
		});
		try {
			await corsair.perplexityai.api.chat.completions({
				model: 'sonar-deep-research',
				...ask,
			});
			expect(net.toHub()).toHaveLength(0);
			const call = net.toProvider()[0];
			expect(call?.headers.get('authorization')).toBe('Bearer pplx-own-key');
			expect(call?.body.model).toBe('sonar-deep-research');
		} finally {
			testDb.cleanup();
		}
	});

	it('retries an ordinary 429 after Retry-After, then succeeds', async () => {
		const net = mockNetwork([
			{
				status: 429,
				body: {
					error: { message: 'Too many requests', type: 'rate_limit_exceeded' },
				},
				headers: { 'retry-after': '1' },
			},
			{ body: COMPLETION },
		]);
		const { corsair, testDb } = await createClient();
		try {
			await corsair.perplexityai.api.chat.completions({
				model: 'sonar',
				...ask,
			});
			expect(net.toProvider()).toHaveLength(2);
			expect(net.toHub()).toHaveLength(1);
		} finally {
			testDb.cleanup();
		}
	});

	it('stops retrying a 429 that persists after three retries', async () => {
		const net = mockNetwork({
			status: 429,
			body: {
				error: { message: 'Too many requests', type: 'rate_limit_exceeded' },
			},
			headers: { 'retry-after': '1' },
		});
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.perplexityai.api.chat.completions({ model: 'sonar', ...ask }),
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
		mockNetwork({ status: 400, body: { error: { message: LONG_EMAILS } } });
		const { corsair, testDb } = await createClient();
		try {
			const message = await corsair.perplexityai.api.chat
				.completions({ model: 'sonar', ...ask })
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
			perplexityai({ authType: 'managed_pricing', key: 'own-key' }),
		).toThrow(/managed_pricing/);
	});
});

describe('perplexityai error handlers', () => {
	function apiError(status: number, body: unknown, retryAfter?: number) {
		return new ApiError(
			{ method: 'POST', url: '/chat/completions' },
			{
				url: 'https://api.perplexity.ai/chat/completions',
				ok: false,
				status,
				statusText: '',
				body,
			},
			`Perplexity HTTP ${status}`,
			{ retryAfter },
		);
	}

	it('waits as long as Retry-After asks before retrying a 429', async () => {
		const error = apiError(
			429,
			{ error: { message: 'Too many requests' } },
			2000,
		);
		expect(errorHandlers.QUOTA_EXCEEDED_ERROR.match(error)).toBe(false);
		await expect(
			errorHandlers.RATE_LIMIT_ERROR.handler(error),
		).resolves.toEqual({
			maxRetries: 3,
			headersRetryAfterMs: 2000,
		});
	});

	it.each([
		['after the 300-character cut', 400],
		['after the scan limit, where the whole message is dropped', 1001],
	])('still sees a quota notice %s', async (_where, padding) => {
		const net = mockNetwork({
			status: 429,
			body: {
				error: {
					// No type or code: the quota notice in the message is the only
					// signal, so the 1,001 row checks that spent_quota alone keeps
					// the body.
					message: `${'x'.repeat(padding)} monthly quota exhausted`,
				},
			},
			headers: { 'retry-after': '1' },
		});
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.perplexityai.api.chat.completions({ model: 'sonar', ...ask }),
			).rejects.toThrow(/429/);
			expect(net.toProvider()).toHaveLength(1);
		} finally {
			testDb.cleanup();
		}
	});

	it('never retries a 402', async () => {
		const error = apiError(402, { error: { message: 'Payment required' } });
		expect(errorHandlers.QUOTA_EXCEEDED_ERROR.match(error)).toBe(true);
		await expect(errorHandlers.QUOTA_EXCEEDED_ERROR.handler()).resolves.toEqual(
			{ maxRetries: 0 },
		);
	});
});
