import { createCorsair } from 'corsair/core';
import { coinranking } from './index';

const key = process.env.COINRANKING_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Coinranking live tests. Set COINRANKING_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Coinranking live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [coinranking({ key })] });
		const result = await corsair.coinranking.api.coins.list({
			symbols: ['BTC'],
			limit: 1,
		});
		expect(result.data?.coins?.[0]?.symbol).toBe('BTC');
	});
});
