import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { unkey } from './index';

const key = process.env.UNKEY_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Unkey live tests. Set UNKEY_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Unkey live API', () => {
	it('verifies the configured Unkey account', async () => {
		if (!key) throw new Error('Missing Unkey test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'unkey');
			const { unkey: account } = createCorsair({
				plugins: [unkey()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			await account.api.projects.list({ limit: 5 });
		} finally {
			cleanup();
		}
	}, 35_000);
});
