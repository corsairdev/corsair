import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { phoneburner } from './index';

const key = process.env.PHONEBURNER_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping live PhoneBurner check. Set PHONEBURNER_ACCESS_TOKEN to enable it.\n',
	);
(key ? it : it.skip)('checks a stored token on a free read', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'phoneburner', 'default');
		const client = createCorsair({
			plugins: [phoneburner({ authType: 'oauth_2' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		// Core reads the app's client ID and secret first. A fresh token needs neither.
		const app = client.keys.phoneburner;
		await app.issue_new_dek();
		await app.set_client_id('unused');
		await app.set_client_secret('unused');
		const account = client.phoneburner;
		await account.keys.issue_new_dek();
		await account.keys.set_access_token(key!);
		await account.keys.set_expires_at(String(Date.now() + 3600000));
		expect(await account.api.members.getCurrent({})).toBeDefined();
	} finally {
		db.cleanup();
	}
});
