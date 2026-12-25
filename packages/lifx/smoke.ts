import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { lifx } from './index';
export async function smoke(api_key: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'lifx');
		const { lifx: account } = createCorsair({
			plugins: [lifx()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(api_key);
		return await account.api.lights.list({});
	} finally {
		cleanup();
	}
}
