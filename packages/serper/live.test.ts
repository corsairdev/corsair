import { serper } from './index';

const key = process.env.SERPER_API_KEY;
if (!key) console.warn('SERPER_API_KEY is unset. Live calls are skipped.');

(key ? describe : describe.skip)('serper live', () => {
	it('searches the web', async () => {
		const plugin = serper({ authType: 'api_key', key });
		const search = plugin.endpoints?.web.search;
		if (!search) throw new Error('missing web search');
		const result = await search({ key } as never, { q: 'corsair' });
		expect(Array.isArray(result.results)).toBe(true);
	});
});
