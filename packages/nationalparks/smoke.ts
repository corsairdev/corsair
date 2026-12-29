import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { nationalparks } from './index';
export async function smoke(key: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'nationalparks');
		const { nationalparks: account } = createCorsair({
			plugins: [nationalparks()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		return await account.api.parks.list({
			stateCode: 'ME',
			q: 'Acadia',
			start: 0,
			limit: 5,
		});
	} finally {
		cleanup();
	}
}
