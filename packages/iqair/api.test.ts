import { createCorsair } from 'corsair/core';
import { iqair } from './index';

const key = process.env.IQAIR_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping IQAir live tests. Set IQAIR_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('IQAir live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [iqair({ key })] });
		const result = await corsair.iqair.api.cities.get({
			city: 'Los Angeles',
			state: 'California',
			country: 'USA',
		});
		expect(result.data).toBeDefined();
	});
});
