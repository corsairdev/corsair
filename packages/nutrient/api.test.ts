import { createCorsair } from 'corsair/core';
import { nutrient } from './index';

const key = process.env.NUTRIENT_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Nutrient live tests. Set NUTRIENT_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Nutrient live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [nutrient({ key })] });
		const result = await corsair.nutrient.api.account.getUsage({
			product: 'processor',
		});
		expect(result.usage).toBeDefined();
	});
});
