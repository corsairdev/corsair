import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { cashfree } from './index';

const key = process.env.CASHFREE_API_KEY;

if (!process.env.CASHFREE_CLIENT_ID || !key)
	process.stderr.write(
		'Skipping Cashfree live tests. Set CASHFREE_API_KEY and CASHFREE_CLIENT_ID to enable them.\n',
	);

(process.env.CASHFREE_CLIENT_ID && key ? describe : describe.skip)(
	'Cashfree live API',
	() => {
		it('verifies the configured Cashfree account', async () => {
			if (!process.env.CASHFREE_CLIENT_ID || !key)
				throw new Error('Missing Cashfree test credentials');
			const { db, cleanup } = createTestDatabase();
			try {
				await createIntegrationAndAccount(db, 'cashfree');
				const { cashfree: account } = createCorsair({
					plugins: [cashfree()],
					database: db,
					kek: randomBytes(32).toString('base64'),
				});
				await account.keys.issue_new_dek();

				await account.keys.set_api_key(key);
				await account.keys.set_environment(
					process.env.CASHFREE_ENVIRONMENT || 'live',
				);
				await account.keys.set_client_id(process.env.CASHFREE_CLIENT_ID);
				const result = await account.api.downtime.fetchActiveEcosystemDowntimes(
					{ 'x-api-version': '2026-01-01' },
				);
				expect(result).toBeDefined();
			} finally {
				cleanup();
			}
		}, 190_000);
	},
);
