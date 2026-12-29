import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { kajabi } from './index';

export async function smoke(values: { key: string; clientId: string }) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'kajabi');
		const { kajabi: account } = createCorsair({
			plugins: [kajabi()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(values.key);
		await account.keys.set_client_id(values.clientId);
		const result = await account.api.me.myUserProfile({});
		if (result === undefined) throw new Error('Missing Kajabi response');
	} finally {
		cleanup();
	}
}
