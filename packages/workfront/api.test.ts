import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { workfront } from './index';

const key = process.env.WORKFRONT_ACCESS_TOKEN;
const domain = process.env.WORKFRONT_DOMAIN;
if (!key || !domain)
	process.stderr.write(
		'Skipping live Adobe Workfront check. Set WORKFRONT_ACCESS_TOKEN and WORKFRONT_DOMAIN to enable it.\n',
	);
(key && domain ? it : it.skip)(
	'checks a stored token on a free read',
	async () => {
		const db = createTestDatabase();
		try {
			await createIntegrationAndAccount(db.db, 'workfront', 'default');
			const client = createCorsair({
				plugins: [workfront({ authType: 'oauth_2' })],
				database: db.db,
				kek: randomBytes(32).toString('base64'),
			});
			// Core reads the app's client ID and secret first. A fresh token needs neither.
			const app = client.keys.workfront;
			await app.issue_new_dek();
			await app.set_client_id('unused');
			await app.set_client_secret('unused');
			const account = client.workfront;
			await account.keys.issue_new_dek();
			await account.keys.set_domain(domain!);
			await account.keys.set_access_token(key!);
			await account.keys.set_expires_at(String(Date.now() + 3600000));
			expect(
				await account.api.users.getMe({ fields: ['emailAddr', 'title'] }),
			).toBeDefined();
		} finally {
			db.cleanup();
		}
	},
);
