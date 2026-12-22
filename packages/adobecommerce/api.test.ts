import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { adobecommerce } from './index';

const key = process.env.ADOBECOMMERCE_API_KEY?.trim();
const baseUrl = process.env.ADOBECOMMERCE_BASE_URL?.trim();
const consumerKey = process.env.ADOBECOMMERCE_CONSUMER_KEY?.trim();
const consumerSecret = process.env.ADOBECOMMERCE_CONSUMER_SECRET?.trim();
const tokenSecret = process.env.ADOBECOMMERCE_TOKEN_SECRET?.trim();
const storeCode = process.env.ADOBECOMMERCE_STORE_CODE?.trim();
const enabled = key && baseUrl;
if (!enabled)
	process.stderr.write(
		'Skipping Adobe Commerce live read. Set ADOBECOMMERCE_API_KEY and ADOBECOMMERCE_BASE_URL to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks the account with a read',
	async () => {
		if (!(key && baseUrl)) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'adobecommerce');
			const account = createCorsair({
				plugins: [adobecommerce()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).adobecommerce;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			await account.keys.set_base_url(baseUrl);
			if (consumerKey) await account.keys.set_consumer_key(consumerKey);
			if (consumerSecret)
				await account.keys.set_consumer_secret(consumerSecret);
			if (tokenSecret) await account.keys.set_token_secret(tokenSecret);
			if (storeCode) await account.keys.set_store_code(storeCode);

			expect(
				await account.api.products.list({ 'searchCriteria[pageSize]': 1 }),
			).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
