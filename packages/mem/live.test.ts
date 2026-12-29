import { mem } from './index';

const key = process.env.MEM_API_KEY;
if (!key) console.warn('MEM_API_KEY is unset. Live calls are skipped.');

(key ? describe : describe.skip)('mem live', () => {
	it('lists notes', async () => {
		if (!key) throw new Error('missing Mem key');
		const plugin = mem({ authType: 'api_key', key });
		const list = plugin.endpoints?.notes.list;
		if (!list) throw new Error('missing notes.list');
		const result = await list({ key } as never, {});
		expect(Array.isArray(result.notes)).toBe(true);
	});
});
