import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { govee } from './index';
export async function smoke(api_key: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'govee');
		const { govee: account } = createCorsair({
			plugins: [govee()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(api_key);
		return await account.api.devices.list({});
	} finally {
		cleanup();
	}
}
