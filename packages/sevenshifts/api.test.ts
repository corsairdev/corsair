import { createCorsair } from 'corsair/core';
import { sevenshifts } from './index';

const key = process.env.SEVENSHIFTS_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping 7shifts live tests. Set SEVENSHIFTS_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('7shifts live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [sevenshifts({ key })] });
		const result = await corsair.sevenshifts.api.companies.list({});
		expect(result.data).toBeDefined();
	});
});
