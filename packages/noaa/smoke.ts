import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { noaa } from './index';
export async function smoke(key: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'noaa');
		const { noaa: account } = createCorsair({
			plugins: [noaa()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		return await account.api.datasets.list({
			datatypeid: 'TOBS',
			limit: 25,
			offset: 1,
		});
	} finally {
		cleanup();
	}
}
