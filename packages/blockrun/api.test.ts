import { createCorsair } from 'corsair/core';
import { blockrun } from './index';

const key = process.env.BLOCKRUN_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping BlockRun live tests. Set BLOCKRUN_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('BlockRun live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [blockrun({ key })] });
		const result = await corsair.blockrun.api.billing.getCredits({});
		expect(result.remaining_usd).toBeDefined();
	});
});
