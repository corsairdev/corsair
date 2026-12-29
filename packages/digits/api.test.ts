import { createCorsair } from 'corsair/core';
import { digits } from './index';

const key = process.env.DIGITS_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Digits live tests. Set DIGITS_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Digits live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [digits({ key })] });
		const result = await corsair.digits.api.organization.get({});
		expect(result.id).toBeDefined();
	});
});
