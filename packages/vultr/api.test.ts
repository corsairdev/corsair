import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { vultr } from './index';

const key = process.env.VULTR_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Vultr live tests. Set VULTR_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Vultr live API', () => {
	it('verifies the configured Vultr account', async () => {
		if (!key) throw new Error('Missing Vultr test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'vultr');
			const { vultr: account } = createCorsair({
				plugins: [vultr()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			await expect(account.api.account.get({})).resolves.toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
