import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { devto } from './index';

const key = process.env.DEVTO_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Devto live tests. Set DEVTO_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Devto live API', () => {
	it('verifies the configured Devto account', async () => {
		if (!key) throw new Error('Missing Devto test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'devto');
			const { devto: account } = createCorsair({
				plugins: [devto()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			await account.api.users.me({});
		} finally {
			cleanup();
		}
	}, 35_000);
});
