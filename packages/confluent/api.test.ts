import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { confluent } from './index';

const key = process.env.CONFLUENT_API_KEY;

if (!key || !process.env.CONFLUENT_API_SECRET)
	process.stderr.write(
		'Skipping Confluent Cloud live tests. Set CONFLUENT_API_KEY to enable them.\n',
	);

(key && process.env.CONFLUENT_API_SECRET ? describe : describe.skip)(
	'Confluent Cloud live API',
	() => {
		it('verifies the configured Confluent Cloud account', async () => {
			if (!key || !process.env.CONFLUENT_API_SECRET)
				throw new Error('Missing Confluent Cloud test credentials');
			const { db, cleanup } = createTestDatabase();
			try {
				await createIntegrationAndAccount(db, 'confluent');
				const { confluent: account } = createCorsair({
					plugins: [confluent()],
					database: db,
					kek: randomBytes(32).toString('base64'),
				});
				await account.keys.issue_new_dek();

				await account.keys.set_api_key(key);
				await account.keys.set_api_secret(
					process.env.CONFLUENT_API_SECRET ?? '',
				);
				await expect(account.api.environments.list({})).resolves.toBeDefined();
			} finally {
				cleanup();
			}
		}, 35_000);
	},
);
