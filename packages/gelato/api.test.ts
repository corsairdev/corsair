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
		} finally {
			cleanup();
		}
	}, 190_000);
});
