import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { duffel } from './index';

const key = process.env.DUFFEL_API_KEY?.trim();
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping Duffel live read. Set DUFFEL_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks the account with a read',
	async () => {
		if (!key) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'duffel');
			const account = createCorsair({
				plugins: [duffel()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).duffel;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			expect(
				await account.api.airlines.getAirlines({ limit: 1 }),
			).toBeDefined();
		} finally {
			cleanup();
		}
	},
	135000,
);
