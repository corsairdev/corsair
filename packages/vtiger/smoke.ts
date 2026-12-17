import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { vtiger } from './index';

export async function smoke(values: {
	key: string;
	username: string;
	instanceUrl: string;
}) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'vtiger');
		const { vtiger: account } = createCorsair({
			plugins: [vtiger()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(values.key);
		await account.keys.set_username(values.username);
		await account.keys.set_instance_url(values.instanceUrl);
		const result = await account.api.account.me({});
		if (result === undefined) throw new Error('Missing Vtiger response');
	} finally {
		cleanup();
	}
}
