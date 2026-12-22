import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { sendcloud } from './index';
export async function smoke(key: string, publicKey: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'sendcloud');
		const { sendcloud: account } = createCorsair({
			plugins: [sendcloud()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_public_key(publicKey);
		await account.api.organization.get({});
	} finally {
		cleanup();
	}
}
