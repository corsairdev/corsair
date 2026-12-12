import { createCorsair } from 'corsair/core';
import { millionphones } from './index';

const key = process.env.MILLIONPHONES_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping MillionPhones live tests. Set MILLIONPHONES_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('MillionPhones live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [millionphones({ key })] });
		const result = await corsair.millionphones.api.credits.getBalance({});
		expect(result.remaining).toBeDefined();
	});
});
