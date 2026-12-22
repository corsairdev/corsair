import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { heap } from './index';

export async function smoke(
	values: { key: string; region: string; deletionKey: string },
	id: string,
) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'heap');
		const { heap: account } = createCorsair({
			plugins: [heap()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(values.key);
		await account.keys.set_region(values.region);
		await account.keys.set_deletion_key(values.deletionKey);
		const result = await account.api.privacy.status({ id });
		if (result === undefined) throw new Error('Missing Heap response');
	} finally {
		cleanup();
	}
}
