import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { aftership } from './index';

const key = process.env.AFTERSHIP_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping AfterShip live tests. Set AFTERSHIP_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('AfterShip live API', () => {
	it('verifies the configured AfterShip account', async () => {
		if (!key) throw new Error('Missing AfterShip test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'aftership');
			const { aftership: account } = createCorsair({
				plugins: [aftership()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			const result = await account.api.couriers.list({});
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	}, 190_000);
});
