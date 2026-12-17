import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { orb } from './index';

const key = process.env.ORB_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Orb live tests. Set ORB_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Orb live API', () => {
	it('verifies the configured Orb account', async () => {
		if (!key) throw new Error('Missing Orb test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'orb');
			const { orb: account } = createCorsair({
				plugins: [orb()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			const result = await account.api.availability.ping({});
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	}, 190_000);
});
