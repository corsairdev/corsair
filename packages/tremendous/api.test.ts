import { createCorsair } from 'corsair/core';
import { tremendous } from './index';

const key = process.env.TREMENDOUS_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Tremendous live tests. Set TREMENDOUS_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Tremendous live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [tremendous({ key })] });
		const result = await corsair.tremendous.api.products.list({});
		expect(result).toHaveProperty('products');
	});
});
