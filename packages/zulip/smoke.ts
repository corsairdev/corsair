import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { zulip } from './index';
export async function smoke(key: string, secret: string, baseUrl: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'zulip');
		const { zulip: account } = createCorsair({
			plugins: [zulip()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_api_secret(secret);
		await account.keys.set_base_url(baseUrl);
		return await account.api.users.getOwnUser({});
	} finally {
		cleanup();
	}
}
