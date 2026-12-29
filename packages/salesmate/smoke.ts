import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { salesmate } from './index';

export async function smoke(values: {
	key: string;
	linkName: string;
	sessionToken: string;
}) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'salesmate');
		const { salesmate: account } = createCorsair({
			plugins: [salesmate()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(values.key);
		await account.keys.set_link_name(values.linkName);
		await account.keys.set_session_token(values.sessionToken);
		const result = await account.api.user.getActiveUsers({
			query: { status: 'active' },
		});
		if (result === undefined) throw new Error('Missing Salesmate response');
	} finally {
		cleanup();
	}
}
