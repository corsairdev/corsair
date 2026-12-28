import type { PerplexityAiContext } from './index';
import { perplexityai } from './index';

// Reads from Perplexity's real API. Needs a key with API credits; one run costs about a cent.
const key = process.env.PERPLEXITY_API_KEY;
if (!key) {
	console.warn(
		'Skipping Perplexity live tests: PERPLEXITY_API_KEY is not set.',
	);
}
const live = key ? describe : describe.skip;

const plugin = perplexityai({ key });
// A context with only what these reads use: the key.
const ctx = {
	key: key ?? '',
	endpoints: {},
	options: { authType: 'api_key' },
	$getAccountId: async () => 'live',
	db: {},
} as unknown as PerplexityAiContext;

live('Perplexity API', () => {
	it('lists models, the free call that tests a key', async () => {
		const models = await plugin.endpoints!.models.list(ctx, {});
		expect(models.data?.length).toBeGreaterThan(0);
	});

	it('refuses a wrong key with a 401', async () => {
		await expect(
			plugin.endpoints!.models.list({ ...ctx, key: 'pplx-wrong' }, {}),
		).rejects.toMatchObject({ status: 401 });
	});

	it('searches the web', async () => {
		const found = await plugin.endpoints!.search.web(ctx, {
			query: 'Perplexity Search API',
			max_results: 2,
			search_type: 'fast',
		});
		expect(found.results?.[0]?.url).toMatch(/^https?:/);
	});

	it('reads a page', async () => {
		const read = await plugin.endpoints!.context.fetch(ctx, {
			urls: ['https://example.com'],
			formats: ['markdown'],
		});
		expect(JSON.stringify(read.results)).toContain('Example Domain');
	});

	it('answers a question', async () => {
		const answer = await plugin.endpoints!.agent.ask(ctx, {
			input: 'What is the capital of France? One word.',
			effort: 'fast',
		});
		expect(answer.status).toBe('completed');
		expect(JSON.stringify(answer.output)).toContain('Paris');
	});
});
