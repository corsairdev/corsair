import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { orderdesk } from './index';

const key = process.env.ORDERDESK_API_KEY;
const storeId = process.env.ORDERDESK_STORE_ID;
if (!key || !storeId)
	process.stderr.write(
		'Skipping Order Desk live tests. Set ORDERDESK_STORE_ID and ORDERDESK_API_KEY to enable them.\n',
	);

(key && storeId ? describe : describe.skip)('Order Desk live API', () => {
	it('verifies the configured Order Desk account', async () => {
		if (!key || !storeId)
			throw new Error('Missing Order Desk test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'orderdesk');
			const { orderdesk: account } = createCorsair({
				plugins: [orderdesk()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_store_id(storeId);
			await account.keys.set_api_key(key);
			const result = await account.api.store.verify({});
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	}, 190_000);
});
