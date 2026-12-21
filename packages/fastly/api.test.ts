import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { fastly } from './index';

const key = process.env.FASTLY_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Fastly live tests. Set FASTLY_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Fastly live API', () => {
	it('verifies the configured Fastly account', async () => {
		if (!key) throw new Error('Missing Fastly test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'fastly');
			const { fastly: account } = createCorsair({
				plugins: [fastly()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			await expect(
				account.api.service.listServices({ page: 1, per_page: 1 }),
			).resolves.toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
