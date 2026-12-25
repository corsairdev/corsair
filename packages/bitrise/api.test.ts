import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { bitrise } from './index';

const key = process.env.BITRISE_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Bitrise live tests. Set BITRISE_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Bitrise live API', () => {
	it('verifies the configured Bitrise account', async () => {
		if (!key) throw new Error('Missing Bitrise test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'bitrise');
			const { bitrise: account } = createCorsair({
				plugins: [bitrise()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			await expect(account.api.apps.list({})).resolves.toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
