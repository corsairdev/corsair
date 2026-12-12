import { createCorsair } from 'corsair/core';
import { meistertask } from './index';

const key = process.env.MEISTERTASK_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping MeisterTask live tests. Set MEISTERTASK_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('MeisterTask live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [meistertask({ key })] });
		const result = await corsair.meistertask.api.projects.list({
			status: 'active',
			page: 1,
			items: 2,
		});
		expect('items' in result && Array.isArray(result.items)).toBe(true);
	});
});
