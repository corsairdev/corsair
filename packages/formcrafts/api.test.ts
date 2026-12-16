import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { formcrafts } from './index';

const key = process.env.FORMCRAFTS_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Formcrafts live tests. Set FORMCRAFTS_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Formcrafts live API', () => {
	it('verifies the configured Formcrafts account', async () => {
		if (!key) throw new Error('Missing Formcrafts test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'formcrafts');
			const { formcrafts: account } = createCorsair({
				plugins: [formcrafts()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			const result = await account.api.workspaces.list({
				limit: 5,
				after: '2024-02-01',
			});
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
