import { createCorsair } from 'corsair/core';
import { idealpostcodes } from './index';

const key = process.env.IDEALPOSTCODES_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Ideal Postcodes live tests. Set IDEALPOSTCODES_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Ideal Postcodes live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [idealpostcodes({ key })] });
		const result = await corsair.idealpostcodes.api.postcodes.lookup({
			postcode: 'SW1A2AA',
			page: 0,
		});
		expect(result.result).toBeDefined();
	});
});
