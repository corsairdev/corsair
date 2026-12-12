import { createCorsair } from 'corsair/core';
import { datalegion } from './index';

const key = process.env.DATALEGION_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Data Legion live tests. Set DATALEGION_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Data Legion live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [datalegion({ key })] });
		const result = await corsair.datalegion.api.credits.getBalance({});
		expect(result.contracts).toBeDefined();
	});
});
