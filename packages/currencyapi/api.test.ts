import { createCorsair } from 'corsair/core';
import { currencyapi } from './index';

const key = process.env.CURRENCYAPI_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping currencyapi live tests. Set CURRENCYAPI_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('currencyapi live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [currencyapi({ key })] });
		const result = await corsair.currencyapi.api.rates.getLatest({
			base_currency: 'USD',
			currencies: ['EUR', 'GBP'],
		});
		expect('data' in result && result.data !== undefined).toBe(true);
	});
});
