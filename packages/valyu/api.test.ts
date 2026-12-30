import { createCorsair } from 'corsair/core';
import { valyu } from './index';

const key = process.env.VALYU_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Valyu live tests. Set VALYU_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Valyu live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [valyu({ key })] });
		const result = await corsair.valyu.api.datasources.listCategories({});
		expect(result.categories).toBeDefined();
	});
});
