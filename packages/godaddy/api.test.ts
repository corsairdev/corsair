import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { godaddy } from './index';

const key = process.env.GODADDY_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping GoDaddy live tests. Set GODADDY_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('GoDaddy live API', () => {
	it('verifies the configured GoDaddy account', async () => {
		if (!key) throw new Error('Missing GoDaddy test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'godaddy');
			const { godaddy: account } = createCorsair({
				plugins: [godaddy()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			await expect(
				account.api.domains.list({ pageSize: 1 }),
			).resolves.toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
