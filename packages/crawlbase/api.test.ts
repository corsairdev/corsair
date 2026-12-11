import { createCorsair } from 'corsair/core';
import { crawlbase } from './index';

const key = process.env.CRAWLBASE_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Crawlbase live tests. Set CRAWLBASE_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Crawlbase live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [crawlbase({ key })] });
		const result = await corsair.crawlbase.api.storage.count({});
		expect(result.totalCount).toBeDefined();
	});
});
