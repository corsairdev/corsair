import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { appcues } from './index';

const key = process.env.APPCUES_API_KEY;
const apiSecret = process.env.APPCUES_API_SECRET;
const accountId = process.env.APPCUES_ACCOUNT_ID;
const region = process.env.APPCUES_REGION;
const enabled = key && apiSecret && accountId && region;
if (!enabled)
	process.stderr.write(
		'Skipping live Appcues read. Set APPCUES_API_KEY, APPCUES_API_SECRET, APPCUES_ACCOUNT_ID, APPCUES_REGION to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a stored account with the read-only connection check',
	async () => {
		if (!(key && apiSecret && accountId && region))
			throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'appcues');
			const { appcues: connection } = createCorsair({
				plugins: [appcues()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await connection.keys.issue_new_dek();
			await connection.keys.set_api_key(key);
			await connection.keys.set_api_secret(apiSecret);
			await connection.keys.set_account_id(accountId);
			await connection.keys.set_region(region);
			expect(await connection.api.flows.list({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
