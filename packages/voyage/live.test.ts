import { voyage } from './index';

const key = process.env.VOYAGE_API_KEY;
if (!key) console.warn('VOYAGE_API_KEY is unset. Live calls are skipped.');

(key ? describe : describe.skip)('voyage live', () => {
	it('embeds a sentence', async () => {
		const plugin = voyage({ authType: 'api_key', key });
		const embed = plugin.endpoints?.embed.create;
		if (!embed) throw new Error('missing embed.create');
		const result = await embed({ key } as never, {
			model: 'voyage-4',
			input: 'hello',
		});
		expect(Array.isArray(result.embeddings)).toBe(true);
	});
});
