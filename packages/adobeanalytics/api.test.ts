import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { adobeanalytics } from './index';

const key = process.env.ADOBEANALYTICS_ACCESS_TOKEN;
// Adobe wants the ID of the app that issued the token on every call.
const clientId = process.env.ADOBEANALYTICS_CLIENT_ID;
if (!key || !clientId)
	process.stderr.write(
		'Skipping live Adobe Analytics check. Set ADOBEANALYTICS_ACCESS_TOKEN and ADOBEANALYTICS_CLIENT_ID to enable it.\n',
	);
(key && clientId ? it : it.skip)(
	'checks a stored token on a free read',
	async () => {
		const db = createTestDatabase();
		try {
			await createIntegrationAndAccount(db.db, 'adobeanalytics', 'default');
			const client = createCorsair({
				plugins: [adobeanalytics({ authType: 'oauth_2' })],
				database: db.db,
				kek: randomBytes(32).toString('base64'),
			});
			// Core reads the app's client ID and secret first. A fresh token needs no secret.
			const app = client.keys.adobeanalytics;
			await app.issue_new_dek();
			await app.set_client_id(clientId!);
			await app.set_client_secret('unused');
			const account = client.adobeanalytics;
			await account.keys.issue_new_dek();
			await account.keys.set_access_token(key!);
			await account.keys.set_expires_at(String(Date.now() + 3600000));
			expect(await account.api.account.listCompanies({})).toBeDefined();
		} finally {
			db.cleanup();
		}
	},
);
