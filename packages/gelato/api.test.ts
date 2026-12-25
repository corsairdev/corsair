import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { gelato } from './index';

const key = process.env.GELATO_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Gelato live tests. Set GELATO_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Gelato live API', () => {
	it('verifies the configured Gelato account', async () => {
		if (!key) throw new Error('Missing Gelato test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'gelato');
			const { gelato: account } = createCorsair({
				plugins: [gelato()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			const result = await account.api.catalogs.list({});
			expect(result.data.length).toBeGreaterThan(0);
			const { productAttributes } = await account.api.catalogs.get({
				uid: 'posters',
			});
			expect(productAttributes.length).toBeGreaterThan(0);
			for (const { values } of productAttributes)
				expect(Array.isArray(values)).toBe(true);
			const { products } = await account.api.products.search({
				uid: 'wallpaper',
				body: { limit: 20 },
			});
			expect(products.length).toBeGreaterThan(0);
			const { stores } = await account.api.stores.list({});
			expect(Array.isArray(stores)).toBe(true);
			let checked = false;
			for (const { id } of stores) {
				if (!id) throw new Error('A store came without an id');
				const page = await account.api.stores.listProducts({
					storeId: id,
					limit: 5,
				});
				const [found] = page.products;
				if (!found) continue;
				await expect(
					account.api.stores.getProduct({ storeId: id, productId: found.id }),
				).resolves.toMatchObject({ id: found.id });
				checked = true;
				break;
			}
			if (!checked)
				process.stderr.write(
					'Skipping the store product checks. This account has no store with products.\n',
				);
		} finally {
			cleanup();
		}
	}, 190_000);
});
