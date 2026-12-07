import { createCorsair } from 'corsair/core';
import { bigcommerce } from './index';

const key = process.env.BIGCOMMERCE_API_TOKEN;
const storeHash = process.env.BIGCOMMERCE_STORE_HASH;
const live = key && storeHash ? describe : describe.skip;

if (!key || !storeHash) {
	it('reports why the live API cases are skipped', () => {
		console.warn(
			'Skipping BigCommerce live tests. Set BIGCOMMERCE_API_TOKEN and BIGCOMMERCE_STORE_HASH.',
		);
	});
}

live('BigCommerce store API', () => {
	const api = createCorsair({ plugins: [bigcommerce({ key, storeHash })] })
		.bigcommerce.api;

	it('reads the connected store', async () => {
		await expect(api.store.getStoreInformation({})).resolves.toEqual(
			expect.any(Object),
		);
	});

	it('lists the first product page', async () => {
		await expect(api.products.list({ page: 1, limit: 1 })).resolves.toEqual(
			expect.objectContaining({ data: expect.any(Array) }),
		);
	});
});
