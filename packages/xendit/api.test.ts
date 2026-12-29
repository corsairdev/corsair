import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { xendit } from './index';

const key = process.env.XENDIT_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Xendit live tests. Set XENDIT_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Xendit live API', () => {
	it('verifies the configured Xendit account', async () => {
		if (!key) throw new Error('Missing Xendit test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'xendit');
			const { xendit: account } = createCorsair({
				plugins: [xendit()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			const result = await account.api.balances.getBalance({});
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	}, 190_000);
});
