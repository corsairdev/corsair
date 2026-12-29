import { createCorsair } from 'corsair/core';
import { spider } from './index';

const key = process.env.SPIDER_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Spider live tests. Set SPIDER_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Spider live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [spider({ key })] });
		const result = await corsair.spider.api.credits.get({});
		expect(result.data).toBeDefined();
	});
});
