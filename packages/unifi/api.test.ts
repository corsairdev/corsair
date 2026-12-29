import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { unifi } from './index';

const key = process.env.UNIFI_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping UniFi live tests. Set UNIFI_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('UniFi live API', () => {
	it('verifies the configured UniFi account', async () => {
		if (!key) throw new Error('Missing UniFi test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'unifi');
			const { unifi: account } = createCorsair({
				plugins: [unifi()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			await expect(account.api.site.listHosts({})).resolves.toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
