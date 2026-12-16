import { createCorsair } from 'corsair/core';
import { fullenrich } from './index';

const key = process.env.FULLENRICH_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping FullEnrich live tests. Set FULLENRICH_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('FullEnrich live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [fullenrich({ key })] });
		const result = await corsair.fullenrich.api.account.getCredits({});
		expect(result.balance).toBeDefined();
	});
});
