import { createCorsair } from 'corsair/core';
import { adafruitio } from './index';

const key = process.env.ADAFRUITIO_API_KEY;
const username = process.env.ADAFRUITIO_USERNAME;

if (!key || !username)
	process.stderr.write(
		'Skipping Adafruit IO live tests. Set ADAFRUITIO_API_KEY and ADAFRUITIO_USERNAME to enable them.\n',
	);

(key && username ? describe : describe.skip)('Adafruit IO live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [adafruitio({ key, username })] });
		const result = await corsair.adafruitio.api.account.get({});
		expect(result).toHaveProperty('username', username);
	});
});
