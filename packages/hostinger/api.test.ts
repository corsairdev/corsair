import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { hostinger } from './index';

const key = process.env.HOSTINGER_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Hostinger live tests. Set HOSTINGER_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Hostinger live API', () => {
	it('verifies the configured Hostinger account', async () => {
		if (!key) throw new Error('Missing Hostinger test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'hostinger');
			const { hostinger: account } = createCorsair({
				plugins: [hostinger()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			await expect(account.api.vps.list({})).resolves.toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
