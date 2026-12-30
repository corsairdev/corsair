import { createCorsair } from 'corsair/core';
import { coingecko } from './index';

const key = process.env.COINGECKO_DEMO_API_KEY;
const enabled =
	process.env.COINGECKO_DEMO_API_KEY || process.env.COINGECKO_LIVE === '1';
if (!enabled)
	console.warn(
		'Skipping coingecko live checks. Set COINGECKO_DEMO_API_KEY or COINGECKO_LIVE=1 to run them.',
	);
(enabled ? describe : describe.skip)('coingecko live', () => {
	it('reads from the provider through createCorsair', async () => {
		const api = createCorsair({ plugins: [coingecko({ key })] }).coingecko.api;
		expect(await api.server.ping({})).toHaveProperty('gecko_says');
		const price = await api.prices.simple({
			ids: 'bitcoin',
			vs_currencies: 'usd',
		});
		expect(price).toHaveProperty('bitcoin.usd', expect.any(Number));
	});
});
