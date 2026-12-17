import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { crowdstrike } from './index';
export async function smoke(key: string, clientId: string, region: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'crowdstrike');
		const { crowdstrike: account } = createCorsair({
			plugins: [crowdstrike()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_client_id(clientId);
		await account.keys.set_region(region);
		await account.api.hosts.list({ limit: 2 });
	} finally {
		cleanup();
	}
}
