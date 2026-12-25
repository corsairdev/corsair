import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { toodledo } from './index';

const key = process.env.TOODLEDO_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping live Toodledo check. Set TOODLEDO_ACCESS_TOKEN to enable it.\n',
	);
(key ? it : it.skip)('checks a stored token on a free read', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'toodledo', 'default');
		const client = createCorsair({
			plugins: [toodledo({ authType: 'oauth_2' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		// Core reads the app's client ID and secret first. A fresh token needs neither.
		const app = client.keys.toodledo;
		await app.issue_new_dek();
		await app.set_client_id('unused');
		await app.set_client_secret('unused');
		const account = client.toodledo;
		await account.keys.issue_new_dek();
		await account.keys.set_access_token(key!);
		await account.keys.set_expires_at(String(Date.now() + 3600000));
		expect(await account.api.account.get({})).toBeDefined();
	} finally {
		db.cleanup();
	}
});
