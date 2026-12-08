import { createCorsair } from 'corsair/core';
import { ebay } from './index';

const key = process.env.EBAY_ACCESS_TOKEN;
const live = key ? describe : describe.skip;
if (!key) {
	process.stderr.write('Skipping eBay live tests. Set EBAY_ACCESS_TOKEN.\n');
}
live('eBay sandbox seller', () => {
	it('lists sandbox seller orders', async () => {
		const { api } = createCorsair({
			plugins: [ebay({ key, sandbox: true })],
		}).ebay;
		await expect(api.orders.list({ limit: '1' })).resolves.toEqual(
			expect.any(Object),
		);
	});
});
