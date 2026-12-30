import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { marketo } from './index';

export async function smoke(values: {
	key: string;
	clientId: string;
	munchkinId: string;
}) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'marketo');
		const { marketo: account } = createCorsair({
			plugins: [marketo()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(values.key);
		await account.keys.set_client_id(values.clientId);
		await account.keys.set_munchkin_id(values.munchkinId);
		const result = await account.api.usage.getDailyUsage({});
		if (result === undefined) throw new Error('Missing Marketo response');
	} finally {
		cleanup();
	}
}
