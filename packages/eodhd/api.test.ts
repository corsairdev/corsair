import { createCorsair } from 'corsair/core';
import { eodhd } from './index';

const key = process.env.EODHD_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping EODHD live tests. Set EODHD_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('EODHD live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [eodhd({ key })] });
		const result = await corsair.eodhd.api.prices.getEod({
			ticker: 'AAPL.US',
			from: '2026-08-03',
			to: '2026-08-07',
		});
		expect(Array.isArray(result) && result.length > 0).toBe(true);
	});
});
