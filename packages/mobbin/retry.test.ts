import { createCorsair } from 'corsair/core';
import { mobbin } from './index';

// Retries through the real path, createCorsair -> binder -> request(), with
// fetch mocked. Mobbin allows 60 requests per 60 seconds per workspace and
// answers 429 with Retry-After; core's request() waits and retries it.

const PROVIDER = 'https://api.mobbin.com/';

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
		return (
			responses.shift() ??
			answer(500, { error: { code: 'internal', message: 'no more answers' } })
		);
	});
	return calls;
}

beforeEach(() => {
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
	jest.spyOn(console, 'error').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.restoreAllMocks();
});

const input = { query: 'login screen', platform: 'ios' } as const;

describe('mobbin retries', () => {
	it('retries a 429 and returns the answer that follows', async () => {
		const calls = mockProvider([
			answer(429, {
				error: { code: 'rate_limited', message: 'Rate limit exceeded' },
			}),
			answer(200, { screens: [] }),
		]);
		const corsair = createCorsair({ plugins: [mobbin({ key: 'test-key' })] });
		await expect(corsair.mobbin.api.screens.search(input)).resolves.toEqual({
			screens: [],
		});
		expect(calls).toHaveLength(2);
	});

	it('sends a plan refusal (403) once', async () => {
		const calls = mockProvider([
			answer(403, {
				error: {
					code: 'forbidden',
					message: 'Team or Enterprise plan required',
				},
			}),
		]);
		const corsair = createCorsair({ plugins: [mobbin({ key: 'test-key' })] });
		await expect(
			corsair.mobbin.api.screens.search(input),
		).rejects.toMatchObject({
			status: 403,
			message: expect.stringContaining('Team or Enterprise plan required'),
		});
		expect(calls).toHaveLength(1);
	});

	it('sends a bad key (401) once', async () => {
		const calls = mockProvider([
			answer(401, {
				error: { code: 'unauthorized', message: 'Invalid API key' },
			}),
		]);
		const corsair = createCorsair({ plugins: [mobbin({ key: 'test-key' })] });
		await expect(
			corsair.mobbin.api.screens.search(input),
		).rejects.toMatchObject({ status: 401 });
		expect(calls).toHaveLength(1);
	});
});
