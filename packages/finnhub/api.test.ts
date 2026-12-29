import { createCorsair } from 'corsair/core';
import { finnhub } from './index';

const key = process.env.FINNHUB_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Finnhub live tests. Set FINNHUB_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Finnhub live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [finnhub({ key })] });
		const result = await corsair.finnhub.api.stocks.getQuote({
			symbol: 'AAPL',
		});
		expect(result.c).toBeDefined();
	});
});
