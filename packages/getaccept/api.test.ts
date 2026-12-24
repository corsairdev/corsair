import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { getaccept } from './index';

const key = process.env.GETACCEPT_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping live GetAccept check. Set GETACCEPT_ACCESS_TOKEN to enable it.\n',
	);
(key ? it : it.skip)('checks a stored token on a free read', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'getaccept', 'default');
		const client = createCorsair({
			plugins: [getaccept({ authType: 'oauth_2' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		const account = client.getaccept;
		await account.keys.issue_new_dek();
		await account.keys.set_access_token(key!);
		await account.keys.set_expires_at(String(Date.now() + 3600000));
		expect(await account.api.account.test({})).toBeDefined();
	} finally {
		db.cleanup();
	}
});
