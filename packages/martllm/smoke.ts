import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { martllm } from './index';

/** Reads the balance through a temporary stored account: free, and needs a working key. */
export async function smoke(key: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'martllm');
		const { martllm: account } = createCorsair({
			plugins: [martllm()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		return await account.api.account.balance({});
	} finally {
		cleanup();
	}
}
