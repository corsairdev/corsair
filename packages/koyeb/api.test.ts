import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { koyeb } from './index';

const key = process.env.KOYEB_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Koyeb live tests. Set KOYEB_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Koyeb live API', () => {
	it('verifies the configured Koyeb account', async () => {
		if (!key) throw new Error('Missing Koyeb test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'koyeb');
			const { koyeb: account } = createCorsair({
				plugins: [koyeb()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			await expect(
				account.api.apps.list({ limit: '1', offset: '1' }),
			).resolves.toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
