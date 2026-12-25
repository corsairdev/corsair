import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { intervalsicu } from './index';
export async function smoke(access_token: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'intervalsicu');
		const { intervalsicu: account } = createCorsair({
			plugins: [intervalsicu()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_access_token(access_token);
		return await account.api.athletes.get({ id: '0' });
	} finally {
		cleanup();
	}
}
