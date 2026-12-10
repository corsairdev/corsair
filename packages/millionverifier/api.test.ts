import { createCorsair } from 'corsair/core';
import { millionverifier } from './index';

const key = process.env.MILLIONVERIFIER_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping MillionVerifier live tests. Set MILLIONVERIFIER_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('MillionVerifier live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [millionverifier({ key })] });
		const result = await corsair.millionverifier.api.account.getCredits({});
		expect(result.credits).toBeDefined();
	});
});
