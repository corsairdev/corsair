import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { shipbob } from './index';

const key = process.env.SHIPBOB_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping ShipBob live tests. Set SHIPBOB_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('ShipBob live API', () => {
	it('verifies the configured ShipBob account', async () => {
		if (!key) throw new Error('Missing ShipBob test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'shipbob');
			const { shipbob: account } = createCorsair({
				plugins: [shipbob()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			const result = await account.api.channels.list({});
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	}, 190_000);
});
