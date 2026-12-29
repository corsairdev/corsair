import { createCorsair } from 'corsair/core';
import { siteleaf } from './index';

const key = process.env.SITELEAF_API_KEY;
const apiSecret = process.env.SITELEAF_API_SECRET;

if (!key || !apiSecret)
	process.stderr.write(
		'Skipping Siteleaf live tests. Set SITELEAF_API_KEY and SITELEAF_API_SECRET to enable them.\n',
	);

(key && apiSecret ? describe : describe.skip)('Siteleaf live API', () => {
	it('lists the authorized sites', async () => {
		const client = createCorsair({ plugins: [siteleaf({ key, apiSecret })] });
		await expect(
			client.siteleaf.api.sites.list({ per_page: 1 }),
		).resolves.toHaveProperty('data');
	});
});
