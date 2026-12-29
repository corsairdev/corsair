import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { scaleway } from './index';

const key = process.env.SCALEWAY_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Scaleway live tests. Set SCALEWAY_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Scaleway live API', () => {
	it('verifies the configured Scaleway account', async () => {
		if (!key) throw new Error('Missing Scaleway test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'scaleway');
			const { scaleway: account } = createCorsair({
				plugins: [scaleway()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			await expect(
				account.api.servers.list({ zone: 'fr-par-1', per_page: 1, page: 1 }),
			).resolves.toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
