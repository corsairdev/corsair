import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { airwallex } from './index';

const key = process.env.AIRWALLEX_API_KEY;

if (!process.env.AIRWALLEX_CLIENT_ID || !key)
	process.stderr.write(
		'Skipping Airwallex live tests. Set AIRWALLEX_API_KEY and AIRWALLEX_CLIENT_ID to enable them.\n',
	);

(process.env.AIRWALLEX_CLIENT_ID && key ? describe : describe.skip)(
	'Airwallex live API',
	() => {
		it('verifies the configured Airwallex account', async () => {
			if (!process.env.AIRWALLEX_CLIENT_ID || !key)
				throw new Error('Missing Airwallex test credentials');
			const { db, cleanup } = createTestDatabase();
			try {
				await createIntegrationAndAccount(db, 'airwallex');
				const { airwallex: account } = createCorsair({
					plugins: [airwallex()],
					database: db,
					kek: randomBytes(32).toString('base64'),
				});
				await account.keys.issue_new_dek();

				await account.keys.set_api_key(key);
				await account.keys.set_environment(
					process.env.AIRWALLEX_ENVIRONMENT || 'live',
				);
				await account.keys.set_client_id(process.env.AIRWALLEX_CLIENT_ID);
				const result = await account.api.balances.listCurrent({});
				expect(result).toBeDefined();
			} finally {
				cleanup();
			}
		}, 190_000);
	},
);
