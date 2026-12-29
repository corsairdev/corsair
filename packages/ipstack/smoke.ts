import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { ipstack } from './index';
export async function smoke(key: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'ipstack');
		const { ipstack: account } = createCorsair({
			plugins: [ipstack()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		return await account.api.addresses.lookup({
			ip: '192.0.2.1',
			language: 'en',
		});
	} finally {
		cleanup();
	}
}
