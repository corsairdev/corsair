import { createCorsair } from 'corsair/core';
import { fundmomentum } from './index';

const key = process.env.FUNDMOMENTUM_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Fund Momentum live tests. Set FUNDMOMENTUM_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Fund Momentum live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [fundmomentum({ key })] });
		const result = await corsair.fundmomentum.api.funds.search({
			stage: 'seed',
			country: 'Germany',
			max_credits: 5,
		});
		expect(result._meta).toBeDefined();
	});
});
