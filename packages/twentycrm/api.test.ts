import { createCorsair } from 'corsair/core';
import { twentycrm } from './index';

const key = process.env.TWENTYCRM_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Twenty CRM live tests. Set TWENTYCRM_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Twenty CRM live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({
			plugins: [twentycrm({ key, baseUrl: process.env.TWENTYCRM_BASE_URL })],
		});
		const result = await corsair.twentycrm.api.people.list({ limit: 1 });
		expect(result.data).toBeDefined();
	});
});
