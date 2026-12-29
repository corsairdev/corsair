import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { gotomeeting } from './index';

const appId = process.env.GOTOMEETING_CLIENT_ID;
const secret = process.env.GOTOMEETING_CLIENT_SECRET;
const key = appId && secret && process.env.GOTOMEETING_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping live GoToMeeting test. Set GOTOMEETING_CLIENT_ID, GOTOMEETING_CLIENT_SECRET and GOTOMEETING_ACCESS_TOKEN to enable it.\n',
	);
(key ? it : it.skip)(
	'checks identity.me using a stored credential',
	async () => {
		if (!key) throw new Error('Missing GoToMeeting credential');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'gotomeeting');
			const client = createCorsair({
				plugins: [gotomeeting()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			const account = client.gotomeeting;
			await client.keys.gotomeeting.issue_new_dek();
			await client.keys.gotomeeting.set_client_id(appId!);
			await client.keys.gotomeeting.set_client_secret(secret!);
			await account.keys.issue_new_dek();
			await account.keys.set_access_token(key);
			await account.keys.set_expires_at(String(Date.now() + 3600000));
			expect(await account.api.identity.me({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
);
