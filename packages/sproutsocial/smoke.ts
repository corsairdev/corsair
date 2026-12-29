import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { sproutsocial } from './index';

export async function smoke(values: {
	key: string;
	customerId: string;
	clientId: string;
}) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'sproutsocial');
		const { sproutsocial: account } = createCorsair({
			plugins: [sproutsocial()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(values.key);
		await account.keys.set_customer_id(values.customerId);
		await account.keys.set_client_id(values.clientId);
		const result = await account.api.metadata.customers({});
		if (result === undefined) throw new Error('Missing SproutSocial response');
	} finally {
		cleanup();
	}
}
