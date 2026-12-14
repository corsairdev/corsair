import { createCorsair } from 'corsair/core';
import { livestorm } from './index';

const key = process.env.LIVESTORM_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Livestorm live tests. Set LIVESTORM_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Livestorm live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [livestorm({ key })] });
		const result = await corsair.livestorm.api.events.list({});
		expect(result.data).toBeDefined();
	});
});
