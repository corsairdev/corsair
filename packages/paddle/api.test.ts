import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { paddle } from './index';

const key = process.env.PADDLE_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Paddle live tests. Set PADDLE_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Paddle live API', () => {
	it('verifies the configured Paddle account', async () => {
		if (!key) throw new Error('Missing Paddle test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'paddle');
			const { paddle: account } = createCorsair({
				plugins: [paddle()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			await account.keys.set_environment(
				process.env.PADDLE_ENVIRONMENT || 'live',
			);
			const result = await account.api.products.list({ per_page: 1 });
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	}, 190_000);
});
