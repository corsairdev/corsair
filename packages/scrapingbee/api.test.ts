import { createCorsair } from 'corsair/core';
import { scrapingbee } from './index';

const key = process.env.SCRAPINGBEE_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping ScrapingBee live tests. Set SCRAPINGBEE_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('ScrapingBee live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [scrapingbee({ key })] });
		const result = await corsair.scrapingbee.api.usage.get({});
		expect(result.max_api_credit).toBeDefined();
	});
});
