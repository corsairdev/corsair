import { cohere } from './index';

const key = process.env.COHERE_API_KEY;
if (!key) console.warn('COHERE_API_KEY is unset. Live calls are skipped.');

(key ? describe : describe.skip)('cohere live', () => {
	it('embeds a sentence', async () => {
		const plugin = cohere({ authType: 'api_key', key });
		const embed = plugin.endpoints?.embed.create;
		if (!embed) throw new Error('missing embed.create');
		const result = await embed({ key } as never, {
			model: 'embed-v4.0',
			input_type: 'search_query',
			texts: ['hello'],
		});
		expect(Array.isArray(result.embeddings)).toBe(true);
	});
});
