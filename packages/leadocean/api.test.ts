import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { leadocean } from './index';

const key = process.env.LEADOCEAN_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping LeadOcean live tests. Set LEADOCEAN_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('LeadOcean live API', () => {
	it('returns documented data', async () => {
		if (!key) throw new Error('Missing test API key');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'leadocean');
			const { leadocean: account } = createCorsair({
				plugins: [leadocean()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			const result = await account.api.account.get({});
			expect(result.success).toBeDefined();
		} finally {
			cleanup();
		}
	});
});
