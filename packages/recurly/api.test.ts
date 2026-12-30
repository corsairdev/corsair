import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { recurly } from './index';

const key = process.env.RECURLY_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Recurly live tests. Set RECURLY_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Recurly live API', () => {
	it('verifies the configured Recurly account', async () => {
		if (!key) throw new Error('Missing Recurly test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'recurly');
			const { recurly: account } = createCorsair({
				plugins: [recurly()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			await account.keys.set_environment(
				process.env.RECURLY_ENVIRONMENT || 'us',
			);
			const result = await account.api.plan.listPlans({ limit: 1 });
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	}, 190_000);
});
