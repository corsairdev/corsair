import { createCorsair } from 'corsair/core';
import { circleso } from './index';

const key = process.env.CIRCLESO_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Circle live tests. Set CIRCLESO_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Circle live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [circleso({ key })] });
		const result = await corsair.circleso.api.spaces.list({ per_page: 1 });
		expect(result.records).toBeDefined();
	});
});
