import { createCorsair } from 'corsair/core';
import { firstbase } from './index';

const key = process.env.FIRSTBASE_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Firstbase live tests. Set FIRSTBASE_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Firstbase live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [firstbase({ key })] });
		const result = await corsair.firstbase.api.regions.list({});
		expect(result.data).toBeDefined();
	});
});
