import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { hetzner } from './index';

const key = process.env.HETZNER_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Hetzner Cloud live tests. Set HETZNER_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Hetzner Cloud live API', () => {
	it('verifies the configured Hetzner Cloud account', async () => {
		if (!key) throw new Error('Missing Hetzner Cloud test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'hetzner');
			const { hetzner: account } = createCorsair({
				plugins: [hetzner()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			await expect(
				account.api.servers.list({ page: 1, per_page: 1 }),
			).resolves.toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
