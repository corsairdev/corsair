import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { memberful } from './index';

const key = process.env.MEMBERFUL_API_KEY;
const account = process.env.MEMBERFUL_ACCOUNT;
const enabled = key && account;
if (!enabled)
	process.stderr.write(
		'Skipping live Memberful read. Set MEMBERFUL_API_KEY, MEMBERFUL_ACCOUNT to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a stored account with the read-only connection check',
	async () => {
		if (!(key && account)) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'memberful');
			const { memberful: connection } = createCorsair({
				plugins: [memberful()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await connection.keys.issue_new_dek();
			await connection.keys.set_api_key(key);
			await connection.keys.set_account(account);
			expect(await connection.api.plans.list({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
