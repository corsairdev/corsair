import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { zuora } from './index';

const key = process.env.ZUORA_API_KEY;

if (!process.env.ZUORA_CLIENT_ID || !key)
	process.stderr.write(
		'Skipping Zuora live tests. Set ZUORA_API_KEY and ZUORA_CLIENT_ID to enable them.\n',
	);

(process.env.ZUORA_CLIENT_ID && key ? describe : describe.skip)(
	'Zuora live API',
	() => {
		it('verifies the configured Zuora account', async () => {
			if (!process.env.ZUORA_CLIENT_ID || !key)
				throw new Error('Missing Zuora test credentials');
			const { db, cleanup } = createTestDatabase();
			try {
				await createIntegrationAndAccount(db, 'zuora');
				const { zuora: account } = createCorsair({
					plugins: [zuora()],
					database: db,
					kek: randomBytes(32).toString('base64'),
				});
				await account.keys.issue_new_dek();

				await account.keys.set_api_key(key);
				await account.keys.set_environment(
					process.env.ZUORA_ENVIRONMENT || 'rest.zuora.com',
				);
				await account.keys.set_client_id(process.env.ZUORA_CLIENT_ID);
				const result = await account.api.catalog.getCatalog({
					page: 1,
					pageSize: 1,
				});
				expect(result).toBeDefined();
			} finally {
				cleanup();
			}
		}, 190_000);
	},
);
