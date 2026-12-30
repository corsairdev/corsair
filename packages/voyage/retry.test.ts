import { createCorsair } from 'corsair/core';
import { voyage } from './index';

// Retries through the real path, createCorsair -> binder -> request(), with
// fetch mocked. Core's transport treats every 429 as retryable, so the
// plugin's error handlers own the retry; these tests prove a spent allowance
// is sent once and a plain 429 is retried.

const PROVIDER = 'https://api.voyageai.com/';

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

describe('voyage 429 retries', () => {
	it('sends a spent allowance once, with its reason', async () => {
		const calls = mockProvider([
			answer(429, {
				message: 'Monthly token quota exhausted for this organization.',
			}),
		]);
		const corsair = createCorsair({ plugins: [voyage({ key: 'test-key' })] });
		await expect(
			corsair.voyage.api.embed.create({
				model: 'voyage-3.5',
				input: 'hello world',
			}),
		).rejects.toMatchObject({ status: 429 });
		expect(calls).toHaveLength(1);
	});

	it('retries a plain 429 and returns the answer that follows', async () => {
		const calls = mockProvider([
			answer(429, { message: 'Too many requests' }),
			answer(200, {
				object: 'list',
				data: [{ object: 'embedding', embedding: [0.1, 0.2], index: 0 }],
				model: 'voyage-3.5',
				usage: { total_tokens: 4 },
			}),
		]);
		const corsair = createCorsair({ plugins: [voyage({ key: 'test-key' })] });
		await expect(
			corsair.voyage.api.embed.create({
				model: 'voyage-3.5',
				input: 'hello world',
			}),
		).resolves.toBeDefined();
		expect(calls).toHaveLength(2);
	});
});
