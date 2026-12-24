import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { seventeentrack } from './index';

const key = process.env.SEVENTEENTRACK_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping 17TRACK live tests. Set SEVENTEENTRACK_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('17TRACK live API', () => {
	it('verifies the configured 17TRACK account', async () => {
		if (!key) throw new Error('Missing 17TRACK test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'seventeentrack');
			const { seventeentrack: account } = createCorsair({
				plugins: [seventeentrack()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			await expect(account.api.account.getQuota({})).resolves.toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
