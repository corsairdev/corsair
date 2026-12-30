import { createCorsair } from 'corsair/core';
import { scrapfly } from './index';

const key = process.env.SCRAPFLY_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Scrapfly live tests. Set SCRAPFLY_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Scrapfly live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [scrapfly({ key })] });
		const result = await corsair.scrapfly.api.account.get({});
		expect(result.account).toBeDefined();
	});
});
