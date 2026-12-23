import { createCorsair } from 'corsair/core';
import { yelp } from './index';

const key = process.env.YELP_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Yelp live tests. Set YELP_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Yelp Places live API', () => {
	it('returns the categories supported in en_US', async () => {
		const corsair = createCorsair({ plugins: [yelp({ key })] });
		const result = await corsair.yelp.api.categories.list({ locale: 'en_US' });
		expect(result.categories).toEqual(expect.any(Array));
	});
});
