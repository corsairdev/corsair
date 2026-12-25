import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { evernote } from './index';
export async function smoke(access_token: string, client_id: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'evernote');
		const sdk = createCorsair({
			plugins: [evernote()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await sdk.keys.evernote.issue_new_dek();
		await sdk.keys.evernote.set_client_id(client_id);
		const account = sdk.evernote;
		await account.keys.issue_new_dek();
		await account.keys.set_access_token(access_token);
		return await account.api.notebooks.search({ defaultOnly: true });
	} finally {
		cleanup();
	}
}
