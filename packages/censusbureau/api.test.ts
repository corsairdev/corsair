import { createCorsair } from 'corsair/core';
import { censusbureau } from './index';

const key = process.env.CENSUSBUREAU_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping US Census Bureau live tests. Set CENSUSBUREAU_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('US Census Bureau live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [censusbureau({ key })] });
		const result = await corsair.censusbureau.api.datasets.query({
			dataset: '2024/acs/acs5',
			get: 'NAME,B01001_001E',
			for: 'state:06',
		});
		expect(Array.isArray(result) && result.length > 0).toBe(true);
	});
});
