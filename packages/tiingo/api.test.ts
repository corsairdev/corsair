import { createCorsair } from 'corsair/core';
import { tiingo } from './index';

const key = process.env.TIINGO_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Tiingo live tests. Set TIINGO_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Tiingo live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [tiingo({ key })] });
		const result = await corsair.tiingo.api.daily.getTicker({ ticker: 'aapl' });
		expect(result.ticker).toBeDefined();
	});
});
