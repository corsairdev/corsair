import { createCorsair } from 'corsair/core';
import { jina } from './index';

// Retries through the real path, createCorsair -> binder -> request(), with
// fetch mocked. Core's transport treats every 429 as retryable, so the
// plugin's error handlers own the retry; these tests prove a spent allowance
// is sent once and a plain 429 is retried.

const PROVIDER = 'https://r.jina.ai/';

// `unknown` because each answer is the provider's own JSON shape.
function answer(status: number, body: unknown) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json', 'retry-after': '0' },
	});
}

function mockProvider(responses: Response[]) {
	const calls: string[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
		const url = String(input instanceof Request ? input.url : input);
		if (url.startsWith(PROVIDER)) calls.push(url);
		return responses.shift() ?? answer(500, { message: 'no more answers' });
	});
	return calls;
}

beforeEach(() => {
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('jina 429 retries', () => {
	it('sends a spent allowance once, with its reason', async () => {
		const calls = mockProvider([
			answer(429, {
				message: 'Insufficient balance: top up your token balance.',
			}),
		]);
		const corsair = createCorsair({ plugins: [jina({ key: 'test-key' })] });
		await expect(
			corsair.jina.api.reader.read({ url: 'https://example.com' }),
		).rejects.toMatchObject({ status: 429 });
		expect(calls).toHaveLength(1);
	});

	it('retries a plain 429 and returns the answer that follows', async () => {
		const calls = mockProvider([
			answer(429, { message: 'Too many requests' }),
			answer(200, {
				code: 200,
				status: 20000,
				data: {
					title: 'Example',
					url: 'https://example.com/',
					content: 'Hello',
					usage: { tokens: 1451 },
				},
				meta: { usage: { tokens: 1451 } },
			}),
		]);
		const corsair = createCorsair({ plugins: [jina({ key: 'test-key' })] });
		await expect(
			corsair.jina.api.reader.read({ url: 'https://example.com' }),
		).resolves.toBeDefined();
		expect(calls).toHaveLength(2);
	});
});
