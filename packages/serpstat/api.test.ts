import { createCorsair } from 'corsair/core';
import { serpstat } from './index';

const key = process.env.SERPSTAT_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Serpstat live tests. Set SERPSTAT_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Serpstat live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [serpstat({ key })] });
		const result = await corsair.serpstat.api.credits.getStats({});
		expect(result.data).toBeDefined();
	});
});
