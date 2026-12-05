import { jina } from './index';

const key = process.env.JINA_API_KEY;
if (!key) console.warn('JINA_API_KEY is unset. Live calls are skipped.');

(key ? describe : describe.skip)('jina live', () => {
	it('lists models', async () => {
		const plugin = jina({ authType: 'api_key', key });
		const list = plugin.endpoints?.models.list;
		if (!list) throw new Error('missing models.list');
		const result = await list({ key } as never, {});
		expect(Array.isArray(result.models)).toBe(true);
	});
});
