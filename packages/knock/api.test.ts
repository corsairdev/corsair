import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { knock } from './index';

const key = process.env.KNOCK_API_KEY?.trim();
const region = process.env.KNOCK_REGION?.trim();
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping Knock live read. Set KNOCK_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks the account with a read',
	async () => {
		if (!key) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'knock');
			const account = createCorsair({
				plugins: [knock()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).knock;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			if (region) await account.keys.set_region(region);

			expect(await account.api.users.list({ page_size: 1 })).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
