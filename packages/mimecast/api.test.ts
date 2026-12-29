import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mimecast } from './index';

const key = process.env.MIMECAST_CLIENT_ID && process.env.MIMECAST_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Mimecast live tests. Set MIMECAST_API_KEY and MIMECAST_CLIENT_ID to enable them.\n',
	);

(key ? describe : describe.skip)('Mimecast live API', () => {
	it('returns documented data', async () => {
		if (!key) throw new Error('Missing test API key');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'mimecast');
			const { mimecast: account } = createCorsair({
				plugins: [mimecast()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			if (process.env.MIMECAST_CLIENT_ID)
				await account.keys.set_client_id(process.env.MIMECAST_CLIENT_ID!);
			const result = await account.api.account.get({});
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	});
});
