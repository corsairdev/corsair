import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { hackmd } from './index';

const key = process.env.HACKMD_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Hackmd live tests. Set HACKMD_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Hackmd live API', () => {
	it('verifies the configured Hackmd account', async () => {
		if (!key) throw new Error('Missing Hackmd test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'hackmd');
			const { hackmd: account } = createCorsair({
				plugins: [hackmd()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			await account.api.account.me({});
		} finally {
			cleanup();
		}
	}, 35_000);
});
