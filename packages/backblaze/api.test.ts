import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { backblaze } from './index';

const key = process.env.BACKBLAZE_API_KEY;
const keyId = process.env.BACKBLAZE_KEY_ID;
if (!key || !keyId)
	process.stderr.write(
		'Skipping Backblaze B2 live tests. Set BACKBLAZE_API_KEY and BACKBLAZE_KEY_ID to enable them.\n',
	);

(key && keyId ? describe : describe.skip)('Backblaze B2 live API', () => {
	it('verifies the configured Backblaze B2 account', async () => {
		if (!key || !keyId)
			throw new Error('Missing Backblaze B2 test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'backblaze');
			const { backblaze: account } = createCorsair({
				plugins: [backblaze()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_key_id(keyId);
			await account.keys.set_api_key(key);
			await expect(
				account.api.buckets.list({ body: {} }),
			).resolves.toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
