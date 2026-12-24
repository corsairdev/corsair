import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mathpix } from './index';
export async function smoke(api_key: string, app_id: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'mathpix');
		const { mathpix: account } = createCorsair({
			plugins: [mathpix()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(api_key);
		await account.keys.set_app_id(app_id);
		return await account.api.usage.get({
			group_by: 'usage_type',
			timespan: 'month',
		});
	} finally {
		cleanup();
	}
}
