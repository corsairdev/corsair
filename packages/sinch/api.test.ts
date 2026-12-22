import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { sinch } from './index';

const key = process.env.SINCH_API_KEY?.trim();
const clientId = process.env.SINCH_CLIENT_ID?.trim();
const projectId = process.env.SINCH_PROJECT_ID?.trim();
const region = process.env.SINCH_REGION?.trim();
const planId = process.env.SINCH_PLAN_ID?.trim();
const smsToken = process.env.SINCH_SMS_TOKEN?.trim();
const applicationId = process.env.SINCH_APPLICATION_ID?.trim();
const applicationSecret = process.env.SINCH_APPLICATION_SECRET?.trim();
const smsRegion = process.env.SINCH_SMS_REGION?.trim();
const enabled = key && clientId && projectId && region;
if (!enabled)
	process.stderr.write(
		'Skipping Sinch live read. Set SINCH_API_KEY and SINCH_CLIENT_ID and SINCH_PROJECT_ID and SINCH_REGION to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks the account with a read',
	async () => {
		if (!(key && clientId && projectId && region))
			throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'sinch');
			const account = createCorsair({
				plugins: [sinch()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).sinch;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			await account.keys.set_client_id(clientId);
			await account.keys.set_project_id(projectId);
			await account.keys.set_region(region);

			expect(await account.api.apps.list({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
