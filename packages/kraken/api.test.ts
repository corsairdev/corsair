import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { kraken } from './index';

const key = process.env.KRAKEN_API_KEY;
const privateKey = process.env.KRAKEN_PRIVATE_KEY;
if (!key || !privateKey)
	process.stderr.write(
		'Skipping Kraken live tests. Set KRAKEN_API_KEY and KRAKEN_PRIVATE_KEY to enable them.\n',
	);

(key && privateKey ? describe : describe.skip)('Kraken live API', () => {
	it('verifies the configured Kraken account', async () => {
		if (!key || !privateKey) throw new Error('Missing Kraken test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'kraken');
			const { kraken: account } = createCorsair({
				plugins: [kraken()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_private_key(privateKey);
			await account.keys.set_api_key(key);
			await expect(account.api.access.check({})).resolves.toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
