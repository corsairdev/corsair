import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { printify } from './index';

const key = process.env.PRINTIFY_ACCESS_TOKEN;

if (!key)
	process.stderr.write(
		'Skipping Printify live tests. Set PRINTIFY_ACCESS_TOKEN to enable them.\n',
	);

(key ? describe : describe.skip)('Printify live API', () => {
	it('verifies the configured Printify account', async () => {
		if (!key) throw new Error('Missing Printify test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'printify');
			const { printify: account } = createCorsair({
				plugins: [printify()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			const result = await account.api.shops.list({});
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	}, 190_000);
});
