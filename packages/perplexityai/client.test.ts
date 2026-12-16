import { makePerplexityAiRequest } from './client';

const realFetch = global.fetch;
afterEach(() => {
	global.fetch = realFetch;
});

describe('makePerplexityAiRequest', () => {
	it('sends the X-Pplx-Integration attribution header with the API key', async () => {
		const seen: Headers[] = [];
		global.fetch = jest.fn(async (_url: unknown, init?: RequestInit) => {
			seen.push(new Headers(init?.headers));
			return new Response(JSON.stringify({ id: 'r1', choices: [] }), {
				status: 200,
				headers: { 'content-type': 'application/json' },
			});
		}) as unknown as typeof fetch;

		await makePerplexityAiRequest('/chat/completions', 'test-key', {
			method: 'POST',
			body: { model: 'sonar', messages: [{ role: 'user', content: 'Hi' }] },
		});

		expect(seen).toHaveLength(1);
		expect(seen[0]!.get('x-pplx-integration')).toBe('corsair');
		expect(seen[0]!.get('authorization')).toBe('Bearer test-key');
	});
});
