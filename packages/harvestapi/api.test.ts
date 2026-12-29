import { createCorsair } from 'corsair/core';
import { harvestapi } from './index';

const key = process.env.HARVESTAPI_API_KEY;
const live = process.env.HARVESTAPI_LIVE === '1' && key;
if (!live)
	process.stderr.write(
		'Skipping HarvestAPI live tests. Set HARVESTAPI_LIVE=1 and HARVESTAPI_API_KEY to enable them.\n',
	);

(live ? describe : describe.skip)('HarvestAPI live API', () => {
	it('returns company data for a documented slug', async () => {
		const corsair = createCorsair({ plugins: [harvestapi({ key })] });
		const result = await corsair.harvestapi.api.companies.get({
			query: 'google',
		});
		expect(result.element).toBeTruthy();
	});
});
