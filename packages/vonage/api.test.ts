import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { vonage } from './index';

const key = process.env.VONAGE_API_KEY?.trim();
const apiId = process.env.VONAGE_API_ID?.trim();
const applicationId = process.env.VONAGE_APPLICATION_ID?.trim();
const privateKey = process.env.VONAGE_PRIVATE_KEY?.trim();
const enabled = key && apiId;
if (!enabled)
	process.stderr.write(
		'Skipping Vonage live read. Set VONAGE_API_KEY and VONAGE_API_ID to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks the account with a read',
	async () => {
		if (!(key && apiId)) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'vonage');
			const account = createCorsair({
				plugins: [vonage()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).vonage;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			await account.keys.set_api_id(apiId);

			expect(await account.api.account.balance({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
