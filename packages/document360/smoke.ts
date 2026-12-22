import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { document360 } from './index';

export async function smoke(values: { key: string; region: string }) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'document360');
		const { document360: account } = createCorsair({
			plugins: [document360()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(values.key);
		await account.keys.set_region(values.region);
		const result = await account.api.teams.getAllTeamAccounts({
			query: { skip: 1, take: 1 },
		});
		if (result === undefined) throw new Error('Missing Document360 response');
	} finally {
		cleanup();
	}
}
