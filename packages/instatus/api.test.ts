import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { instatus } from './index';

const key = process.env.INSTATUS_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Instatus live tests. Set INSTATUS_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Instatus live API', () => {
	it('verifies the configured Instatus account', async () => {
		if (!key) throw new Error('Missing Instatus test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'instatus');
			const { instatus: account } = createCorsair({
				plugins: [instatus()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			await account.api.pages.list({ page: 1, per_page: 5 });
		} finally {
			cleanup();
		}
	}, 35_000);
});
