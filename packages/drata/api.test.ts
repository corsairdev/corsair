import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { drata } from './index';

const key = process.env.DRATA_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Drata live tests. Set DRATA_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Drata live API', () => {
	it('returns documented data', async () => {
		if (!key) throw new Error('Missing test API key');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'drata');
			const { drata: account } = createCorsair({
				plugins: [drata()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			if (process.env.DRATA_REGION)
				await account.keys.set_region(process.env.DRATA_REGION!);
			if (process.env.DRATA_CLIENT_ID)
				await account.keys.set_client_id(process.env.DRATA_CLIENT_ID!);
			if (process.env.DRATA_SCOPE)
				await account.keys.set_scope(process.env.DRATA_SCOPE!);
			const result = await account.api.workspaces.list({ size: 1 });
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	});
});
