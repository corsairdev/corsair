import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { teable } from './index';

const key = process.env.TEABLE_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping live Teable check. Set TEABLE_ACCESS_TOKEN to enable it.\n',
	);
(key ? it : it.skip)('checks a stored token on a free read', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'teable', 'default');
		const client = createCorsair({
			plugins: [teable({ authType: 'oauth_2' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		// Core reads the app's client ID and secret first. A fresh token needs neither.
		const app = client.keys.teable;
		await app.issue_new_dek();
		await app.set_client_id('unused');
		await app.set_client_secret('unused');
		const account = client.teable;
		await account.keys.issue_new_dek();
		await account.keys.set_access_token(key!);
		await account.keys.set_expires_at(String(Date.now() + 3600000));
		expect(await account.api.account.get({})).toBeDefined();
	} finally {
		db.cleanup();
	}
});
