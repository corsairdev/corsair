import { createCorsair } from 'corsair/core';
import { postgridverify } from './index';

const key = process.env.POSTGRIDVERIFY_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping PostGrid Verify live tests. Set POSTGRIDVERIFY_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('PostGrid Verify live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [postgridverify({ key })] });
		const result = await corsair.postgridverify.api.usage.get({});
		expect(result.data).toBeDefined();
	});
});
