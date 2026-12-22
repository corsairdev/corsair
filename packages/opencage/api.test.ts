import { createCorsair } from 'corsair/core';
import { opencage } from './index';

const key = process.env.OPENCAGE_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping OpenCage live tests. Set OPENCAGE_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('OpenCage live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [opencage({ key })] });
		const result = await corsair.opencage.api.geocoding.lookup({
			q: 'Rua Cafel\u00e2ndia, Carapicu\u00edba, Brasil',
			limit: 1,
			no_record: 1,
		});
		expect(result.results).toBeDefined();
	});
});
