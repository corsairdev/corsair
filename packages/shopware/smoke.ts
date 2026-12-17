import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { shopware } from './index';
export async function smoke(key: string, clientId: string, shopUrl: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'shopware');
		const { shopware: account } = createCorsair({
			plugins: [shopware()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_client_id(clientId);
		await account.keys.set_shop_url(shopUrl);
		await account.api.product.list({ limit: 1, page: 1 });
	} finally {
		cleanup();
	}
}
