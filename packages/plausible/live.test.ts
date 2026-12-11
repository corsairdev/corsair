import { plausible } from './index';

const key = process.env.PLAUSIBLE_API_KEY;
if (!key) console.warn('PLAUSIBLE_API_KEY is unset. Live calls are skipped.');

(key ? describe : describe.skip)('plausible live', () => {
	it('lists sites', async () => {
		if (!key) throw new Error('missing Plausible key');
		const plugin = plausible({ authType: 'api_key', key });
		const list = plugin.endpoints?.sites.list;
		if (!list) throw new Error('missing sites.list');
		const result = await list({ key } as never, {});
		expect(Array.isArray(result.sites)).toBe(true);
	});
});
