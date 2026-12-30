import { createCorsair } from 'corsair/core';
import { anymailfinder } from './index';

const key = process.env.ANYMAILFINDER_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Anymail Finder live tests. Set ANYMAILFINDER_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Anymail Finder live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [anymailfinder({ key })] });
		const result = await corsair.anymailfinder.api.account.getCredits({});
		expect(result.credits_left).toBeDefined();
	});
});
