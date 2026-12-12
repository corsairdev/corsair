import { createCorsair } from 'corsair/core';
import { espocrm } from './index';

const key = process.env.ESPOCRM_API_KEY;
const baseUrl = process.env.ESPOCRM_BASE_URL;

if (!key || !baseUrl)
	process.stderr.write(
		'Skipping EspoCRM live tests. Set ESPOCRM_API_KEY and ESPOCRM_BASE_URL to enable them.\n',
	);

(key && baseUrl ? describe : describe.skip)('EspoCRM live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [espocrm({ key, baseUrl })] });
		const result = await corsair.espocrm.api.accounts.list({ maxSize: 1 });
		expect(result.list).toBeDefined();
	});
});
