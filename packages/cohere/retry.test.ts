import { createCorsair } from 'corsair/core';
import { cohere } from './index';

// Retries through the real path, createCorsair -> binder -> request(), with
// fetch mocked. Core's transport treats every 429 as retryable, so the
// plugin's error handlers own the retry; these tests prove a spent allowance
// is sent once and a plain 429 is retried.

const PROVIDER = 'https://api.cohere.com/';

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

describe('cohere 429 retries', () => {
	it.each([
		'You are using a Trial key, which is limited to 1000 API calls / month.',
		'Insufficient credits',
	])('sends a spent allowance once: %s', async (message) => {
		const calls = mockProvider([answer(429, { message })]);
		const corsair = createCorsair({ plugins: [cohere({ key: 'test-key' })] });
		await expect(
			corsair.cohere.api.embed.create({
				model: 'embed-v4.0',
				input_type: 'search_query',
				texts: ['hello', 'world'],
			}),
		).rejects.toMatchObject({ status: 429 });
		expect(calls).toHaveLength(1);
	});

	it.each([
		'Too many requests',
		'You are using a Trial key, which is limited to 40 API calls / minute.',
	])('retries a temporary 429: %s', async (message) => {
		const calls = mockProvider([
			answer(429, { message }),
			answer(200, {
				id: 'e1',
				embeddings: { float: [[0.1], [0.2]] },
				meta: { billed_units: { input_tokens: 2 } },
			}),
		]);
		const corsair = createCorsair({ plugins: [cohere({ key: 'test-key' })] });
		await expect(
			corsair.cohere.api.embed.create({
				model: 'embed-v4.0',
				input_type: 'search_query',
				texts: ['hello', 'world'],
			}),
		).resolves.toBeDefined();
		expect(calls).toHaveLength(2);
	});
});
