import { createCorsair } from 'corsair/core';
import { financialdatasets } from './index';

const key = process.env.FINANCIALDATASETS_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Financial Datasets live tests. Set FINANCIALDATASETS_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Financial Datasets live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [financialdatasets({ key })] });
		const result = await corsair.financialdatasets.api.prices.getSnapshot({
			ticker: 'AAPL',
		});
		expect(result?.snapshot?.ticker).toBe('AAPL');
		expect(typeof result?.snapshot?.price).toBe('number');
	});
});
