import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { insightly } from './index';

export async function smoke(values: { key: string; pod: string }) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'insightly');
		const { insightly: account } = createCorsair({
			plugins: [insightly()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(values.key);
		await account.keys.set_pod(values.pod);
		const result = await account.api.users.getUserMe({});
		if (result === undefined) throw new Error('Missing Insightly response');
	} finally {
		cleanup();
	}
}
