import { createCorsair } from 'corsair/core';
import { litmos } from './index';

const key = process.env.LITMOS_API_KEY;
const hint = process.env.LITMOS_REGION;
const region = hint === 'eu' || hint === 'au' ? hint : 'us';

if (!key)
	process.stderr.write(
		'Skipping Litmos live tests. Set LITMOS_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Litmos live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [litmos({ key, region })] });
		const result = await corsair.litmos.api.users.list({ limit: 1 });
		expect(Array.isArray(result)).toBe(true);
	});
});
