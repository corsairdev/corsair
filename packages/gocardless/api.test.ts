import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { gocardless } from './index';

const key = process.env.GOCARDLESS_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping GoCardless live tests. Set GOCARDLESS_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('GoCardless live API', () => {
	it('verifies the configured GoCardless account', async () => {
		if (!key) throw new Error('Missing GoCardless test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'gocardless');
			const { gocardless: account } = createCorsair({
				plugins: [gocardless()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			await account.keys.set_environment(
				process.env.GOCARDLESS_ENVIRONMENT || 'live',
			);
			const result = await account.api.payment.list({ limit: 1 });
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	}, 190_000);
});
