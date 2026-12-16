import { createCorsair } from 'corsair/core';
import { holded } from './index';

const key = process.env.HOLDED_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Holded live tests. Set HOLDED_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Holded live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [holded({ key })] });
		const result = await corsair.holded.api.products.list({});
		expect('items' in result && Array.isArray(result.items)).toBe(true);
	});
});
