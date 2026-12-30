import { createCorsair } from 'corsair/core';
import { seranking } from './index';

const key = process.env.SERANKING_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping SE Ranking live tests. Set SERANKING_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('SE Ranking live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [seranking({ key })] });
		const result = await corsair.seranking.api.account.getSubscription({});
		expect(result.subscription_info).toBeDefined();
	});
});
