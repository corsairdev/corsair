import { createCorsair } from 'corsair/core';
import { anrok } from './index';

const key = process.env.ANROK_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Anrok live tests. Set ANROK_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Anrok live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [anrok({ key })] });
		const result = await corsair.anrok.api.products.list({});
		expect(result).toHaveProperty('products');
	});
});
