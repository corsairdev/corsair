import { langbase } from './index';

const key = process.env.LANGBASE_API_KEY;
if (!key) console.warn('LANGBASE_API_KEY is unset. Live calls are skipped.');

(key ? describe : describe.skip)('langbase live', () => {
	it('lists models', async () => {
		if (!key) throw new Error('missing Langbase key');
		const plugin = langbase({ authType: 'api_key', key });
		const list = plugin.endpoints?.models.list;
		if (!list) throw new Error('missing models.list');
		const result = await list({ key } as never, {});
		expect(Array.isArray(result.models)).toBe(true);
	});
});
