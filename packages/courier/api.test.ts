import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { courier } from './index';

const key = process.env.COURIER_API_KEY?.trim();
const region = process.env.COURIER_REGION?.trim();
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping Courier live read. Set COURIER_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks the account with a read',
	async () => {
		if (!key) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'courier');
			const account = createCorsair({
				plugins: [courier()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).courier;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			if (region) await account.keys.set_region(region);

			expect(await account.api.messages.list({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
