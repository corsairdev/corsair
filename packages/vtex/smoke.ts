import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { vtex } from './index';
export async function smoke(
	key: string,
	appKey: string,
	accountName: string,
	environment: string,
) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'vtex');
		const { vtex: account } = createCorsair({
			plugins: [vtex()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_app_key(appKey);
		await account.keys.set_account_name(accountName);
		await account.keys.set_environment(environment);
		await account.api.catalog.getBrandList({});
	} finally {
		cleanup();
	}
}
