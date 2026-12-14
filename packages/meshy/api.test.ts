import { createCorsair } from 'corsair/core';
import { meshy } from './index';

const key = process.env.MESHY_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Meshy live tests. Set MESHY_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Meshy live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [meshy({ key })] });
		const result = await corsair.meshy.api.tasks.list({ page_size: 10 });
		expect(result.data).toBeDefined();
	});
});
