import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { aiven } from './index';

const key = process.env.AIVEN_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Aiven live tests. Set AIVEN_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Aiven live API', () => {
	it('verifies the configured Aiven account', async () => {
		if (!key) throw new Error('Missing Aiven test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'aiven');
			const { aiven: account } = createCorsair({
				plugins: [aiven()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			await expect(account.api.organizations.list({})).resolves.toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
