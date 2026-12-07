import { createCorsair } from 'corsair/core';
import { finnhub } from './index';

const key = process.env.FINNHUB_API_KEY;

if (!key)
	console.warn(
		'Skipping Finnhub live tests. Set FINNHUB_API_KEY to enable them.',
	);

(key ? describe : describe.skip)('Finnhub live API', () => {
	it('returns a documented c field', async () => {
		const corsair = createCorsair({ plugins: [finnhub({ key })] });
		const result = await corsair.finnhub.api.stocks.getQuote({
			symbol: 'AAPL',
		});
		expect(result.c).toBeDefined();
	});
});
