import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { recruitcrm } from './index';

const key = process.env.RECRUITCRM_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Recruit CRM live tests. Set RECRUITCRM_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Recruit CRM live API', () => {
	it('verifies the configured Recruit CRM account', async () => {
		if (!key) throw new Error('Missing Recruit CRM test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'recruitcrm');
			const { recruitcrm: account } = createCorsair({
				plugins: [recruitcrm()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			const result = await account.api.jobs.list({ page: 1 });
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
